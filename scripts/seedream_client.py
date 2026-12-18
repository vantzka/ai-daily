#!/usr/bin/env python3
"""
火山方舟 Seedream 图像生成 API 脱敏调用脚本骨架（仅标准库，零外部依赖）

核心约束：
1. 仅从环境变量 ARK_API_KEY 读取密钥，严禁在代码中硬编码任何真实 Key。
2. 支持文生图（text-to-image）与图生图/多图参考（image-to-image）。
3. 失败绝不自动重试（单次请求，遇错即停，防止异常重复扣费）。
4. 按火山方舟 2026-12-18 核定官方价格逐张估算并记录成本至 JSONL 账本，内置预算封顶检查（默认 300 元）。
5. 支持 --dry-run 零费用本地自检（不发任何网络请求）。
"""

from __future__ import annotations

import argparse
import base64
import datetime as dt
import json
import mimetypes
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

DEFAULT_API_URL = "https://ark.cn-beijing.volces.com/api/v3/images/generations"
DEFAULT_LEDGER_PATH = Path("seedream_cost_ledger.jsonl")
DEFAULT_BUDGET_CAP_CNY = 300.0

# 火山方舟 2026-12-18 核定官方单价（单位：人民币元）
# 注意：5.5 高于 2.61M 像素档位（如 2K 2816x1584 ≈ 4.46M）按高档像素阶梯参考价估算，最终以费用中心账单为准。
MODEL_PRICING_CNY: dict[str, dict[str, float]] = {
    "doubao-seedream-5-0-flash": {
        "input_per_image": 0.0,
        "output_le_2_61m": 0.12,
        "output_gt_2_61m": 0.12,
    },
    "doubao-seedream-5-5-261028": {
        "input_per_image": 0.05,
        "output_le_2_61m": 0.13,
        "output_gt_2_61m": 0.25,
    },
    "doubao-seedream-5-0-pro": {
        "input_per_image": 0.0,
        "output_le_2_61m": 0.30,
        "output_gt_2_61m": 0.30,
    },
    "doubao-seedream-4-0": {
        "input_per_image": 0.0,
        "output_le_2_61m": 0.20,
        "output_gt_2_61m": 0.20,
    },
}


def parse_pixel_count(size_str: str) -> int | None:
    s = size_str.strip().lower()
    if "x" in s:
        parts = s.split("x", 1)
        if parts[0].isdigit() and parts[1].isdigit():
            return int(parts[0]) * int(parts[1])
    if s == "1k":
        return 1024 * 1024
    if s == "1.5k":
        return 1536 * 1536
    if s == "2k":
        return 2048 * 2048
    return None


def estimate_cost_cny(model: str, input_images: int, output_images: int, size_str: str) -> float:
    pricing = MODEL_PRICING_CNY.get(model)
    if not pricing:
        return 0.0
    pixels = parse_pixel_count(size_str)
    high_res = pixels is not None and pixels > 2_610_000
    out_unit = pricing["output_gt_2_61m"] if high_res else pricing["output_le_2_61m"]
    total = input_images * pricing["input_per_image"] + output_images * out_unit
    return round(total, 4)


def read_ledger_total_cny(ledger_path: Path) -> float:
    if not ledger_path.exists():
        return 0.0
    total = 0.0
    for line in ledger_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            rec = json.loads(line)
            total += float(rec.get("estimated_cost_cny", 0.0))
        except Exception:
            continue
    return round(total, 4)


def append_ledger(ledger_path: Path, record: dict[str, Any]) -> None:
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    with ledger_path.open("a", encoding="utf-8") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")


def encode_ref_image(path: Path) -> str:
    mime, _ = mimetypes.guess_type(str(path))
    mime = mime or "image/png"
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{b64}"


def generate_image(
    *,
    prompt: str,
    output_path: Path,
    model: str = "doubao-seedream-5-5-261028",
    ref_images: list[Path] | None = None,
    size: str = "1536x1536",
    watermark: bool = False,
    api_url: str = DEFAULT_API_URL,
    ledger_path: Path = DEFAULT_LEDGER_PATH,
    budget_cap_cny: float = DEFAULT_BUDGET_CAP_CNY,
    dry_run: bool = False,
) -> dict[str, Any]:
    """单次调用 Seedream 生成 1 张图；失败绝不自动重试，并逐张记录成本。"""
    refs = ref_images or []
    mode = "img2img" if refs else "txt2img"

    spent_before = read_ledger_total_cny(ledger_path)
    est_cost = estimate_cost_cny(model, len(refs), 1, size)
    if spent_before + est_cost > budget_cap_cny:
        raise RuntimeError(
            f"预算超限中止：已累计 ¥{spent_before:.2f} + 本次预估 ¥{est_cost:.2f} > 封顶 ¥{budget_cap_cny:.2f}"
        )

    payload: dict[str, Any] = {
        "model": model,
        "prompt": prompt,
        "size": size,
        "response_format": "b64_json",
        "watermark": watermark,
    }
    if refs:
        for p in refs:
            if not p.exists():
                raise FileNotFoundError(f"参考图不存在：{p}")
        if not dry_run:
            encoded = [encode_ref_image(p) for p in refs]
            payload["image"] = encoded if len(encoded) > 1 else encoded[0]

    if dry_run:
        return {
            "ok": True,
            "dry_run": True,
            "mode": mode,
            "model": model,
            "size": size,
            "input_images": len(refs),
            "output_path": str(output_path),
            "estimated_cost_cny": est_cost,
            "ledger_spent_before_cny": spent_before,
            "budget_cap_cny": budget_cap_cny,
            "retry_policy": "no-auto-retry",
        }

    api_key = os.environ.get("ARK_API_KEY", "").strip()
    if not api_key:
        raise EnvironmentError("未检测到环境变量 ARK_API_KEY，已拒绝发起网络请求。")

    req = urllib.request.Request(
        api_url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )

    t0 = time.perf_counter()
    # 严格单次调用：捕获异常直接返回失败并写账本（失败按 0 元计），绝不自动重试
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err_msg = e.read().decode("utf-8", errors="replace")
        fail_rec = {
            "timestamp": dt.datetime.now().isoformat(timespec="seconds"),
            "ok": False,
            "mode": mode,
            "model": model,
            "size": size,
            "input_images": len(refs),
            "output_images": 0,
            "estimated_cost_cny": 0.0,
            "http_status": e.code,
            "error": err_msg[:300],
            "output_path": str(output_path),
        }
        append_ledger(ledger_path, fail_rec)
        return fail_rec
    except Exception as e:
        fail_rec = {
            "timestamp": dt.datetime.now().isoformat(timespec="seconds"),
            "ok": False,
            "mode": mode,
            "model": model,
            "size": size,
            "input_images": len(refs),
            "output_images": 0,
            "estimated_cost_cny": 0.0,
            "error": str(e)[:300],
            "output_path": str(output_path),
        }
        append_ledger(ledger_path, fail_rec)
        return fail_rec

    elapsed = round(time.perf_counter() - t0, 2)
    item = body["data"][0]
    returned_size = item.get("size") or size
    actual_est_cost = estimate_cost_cny(model, len(refs), 1, returned_size)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    if item.get("b64_json"):
        output_path.write_bytes(base64.b64decode(item["b64_json"]))
    elif item.get("url"):
        with urllib.request.urlopen(item["url"], timeout=60) as r:
            output_path.write_bytes(r.read())
    else:
        raise RuntimeError("接口返回成功但缺少图像数据字段（b64_json/url）。")

    ok_rec = {
        "timestamp": dt.datetime.now().isoformat(timespec="seconds"),
        "ok": True,
        "mode": mode,
        "model": body.get("model", model),
        "size_requested": size,
        "size_returned": returned_size,
        "input_images": len(refs),
        "output_images": 1,
        "usage": body.get("usage", {}),
        "elapsed_sec": elapsed,
        "estimated_cost_cny": actual_est_cost,
        "cumulative_cost_cny": round(spent_before + actual_est_cost, 4),
        "output_path": str(output_path),
    }
    append_ledger(ledger_path, ok_rec)
    return ok_rec


def main() -> None:
    parser = argparse.ArgumentParser(description="火山方舟 Seedream 脱敏调用脚本骨架（失败不重试、逐张记成本）")
    parser.add_argument("--model", default="doubao-seedream-5-5-261028", choices=list(MODEL_PRICING_CNY.keys()))
    parser.add_argument("--prompt", required=True, help="生图提示词")
    parser.add_argument("--ref", action="append", default=[], help="参考图路径（可多次传参，支持图生图/多图参考）")
    parser.add_argument("--size", default="1536x1536", help="输出尺寸（如 1536x1536 属 <=2.61M 档，或 2K）")
    parser.add_argument("--out", required=True, help="输出图片路径")
    parser.add_argument("--ledger", default=str(DEFAULT_LEDGER_PATH), help="逐张成本账本 JSONL 路径")
    parser.add_argument("--budget-cap-cny", type=float, default=DEFAULT_BUDGET_CAP_CNY, help="累计预算封顶（默认 300 元）")
    parser.add_argument("--dry-run", action="store_true", help="零费用本地自检，不读取密钥、不发网络请求")
    args = parser.parse_args()

    res = generate_image(
        prompt=args.prompt,
        output_path=Path(args.out),
        model=args.model,
        ref_images=[Path(p) for p in args.ref],
        size=args.size,
        ledger_path=Path(args.ledger),
        budget_cap_cny=args.budget_cap_cny,
        dry_run=args.dry_run,
    )
    print(json.dumps(res, ensure_ascii=False, indent=2))
    if not res.get("ok"):
        sys.exit(1)


if __name__ == "__main__":
    main()
