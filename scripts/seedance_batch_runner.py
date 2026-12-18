#!/usr/bin/env python3
"""
《天凉好个秋》第 1 集剩余 12 镜 Seedance 2.5 脱敏批量执行脚本（支持 --dry-run 零费用校验）

安全与成本红线：
1. 默认进入 --dry-run 校验模式，绝不发起任何网络请求；必须显式传入 --execute 且设置环境变量 ARK_API_KEY 才允许真跑。
2. 严禁在代码中硬编码真实 API Key。
3. 失败绝不自动重试（单次提交，遇错即停并记录账本）。
4. 5 秒 720p 按镜 6 实测 108,900 tokens 推算；4 秒 720p（镜 10/11）未实测，dry-run 明确标注 UNMEASURED_4S，绝不估数冒充。
"""

from __future__ import annotations

import argparse
import base64
import datetime as dt
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

from PIL import Image

DEFAULT_MANIFEST = Path(r"E:\tianliang-assets\ep01\ep01_seedance_batch_manifest.json")
API_BASE = "https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks"


def resolve_tier(shot: dict[str, Any], mode: str) -> str:
    if mode == "all-flash":
        return "flash"
    if mode == "all-std":
        return "std"
    return shot["recommended_tier"]


def encode_first_frame_720p_jpeg(path: Path) -> str:
    im = Image.open(path).convert("RGB")
    im = im.resize((1280, 720), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format="JPEG", quality=92)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def run_dry_check(manifest: dict[str, Any], mode: str, only_shots: set[str] | None) -> dict[str, Any]:
    models = manifest["models"]
    out_dir = Path(manifest["output_dir"])
    plan_rows = []
    measured_5s_total = 0.0
    measured_5s_count = 0
    unmeasured_4s_shots = []
    missing_files = []

    for shot in manifest["shots"]:
        sid = shot["shot_id"]
        if only_shots and sid not in only_shots:
            continue
        kf = Path(shot["keyframe_path"])
        exists = kf.exists()
        actual_size = list(Image.open(kf).size) if exists else None
        if not exists:
            missing_files.append(str(kf))

        tier = resolve_tier(shot, mode)
        mcfg = models[tier]
        dur = int(shot["duration_sec"])
        if dur == 5:
            est = float(mcfg["measured_5s_cost_cny"])
            measured_5s_total += est
            measured_5s_count += 1
            cost_label: Any = est
        else:
            unmeasured_4s_shots.append({"shot_id": sid, "duration_sec": dur, "tier": tier})
            cost_label = "UNMEASURED_4S"

        plan_rows.append({
            "shot_id": sid,
            "keyframe_exists": exists,
            "actual_size": actual_size,
            "tier": tier,
            "model_id": mcfg["model_id"],
            "resolution": shot["resolution"],
            "duration_sec": dur,
            "watermark": False,
            "output_mp4": str(out_dir / f"ep01_{sid}_{tier}_{shot['resolution']}_{dur}s.mp4"),
            "cost_cny_from_shot06_basis": cost_label,
            "prompt_len": len(shot["prompt"]),
        })

    return {
        "dry_run": True,
        "network_calls": 0,
        "mode": mode,
        "total_shots": len(plan_rows),
        "missing_files": missing_files,
        "measured_5s_shots_count": measured_5s_count,
        "measured_5s_total_cny": round(measured_5s_total, 4),
        "unmeasured_4s_shots": unmeasured_4s_shots,
        "unmeasured_4s_note": "4秒720p实际completion_tokens尚未实测，未做估数；待真跑后按API返回usage.completion_tokens据实结算。",
        "retry_policy": "no-auto-retry",
        "plan": plan_rows,
    }


def execute_batch(manifest: dict[str, Any], mode: str, only_shots: set[str] | None, ledger_path: Path) -> None:
    api_key = os.environ.get("ARK_API_KEY", "").strip()
    if not api_key:
        raise EnvironmentError("缺少环境变量 ARK_API_KEY，已中止执行。")

    models = manifest["models"]
    out_dir = Path(manifest["output_dir"])
    out_dir.mkdir(parents=True, exist_ok=True)

    for shot in manifest["shots"]:
        sid = shot["shot_id"]
        if only_shots and sid not in only_shots:
            continue
        tier = resolve_tier(shot, mode)
        mcfg = models[tier]
        dur = int(shot["duration_sec"])
        kf = Path(shot["keyframe_path"])
        out_mp4 = out_dir / f"ep01_{sid}_{tier}_{shot['resolution']}_{dur}s.mp4"

        payload = {
            "model": mcfg["model_id"],
            "content": [
                {"type": "image_url", "image_url": {"url": encode_first_frame_720p_jpeg(kf)}, "role": "first_frame"},
                {"type": "text", "text": shot["prompt"]},
            ],
            "resolution": shot["resolution"],
            "duration": dur,
            "watermark": False,
        }
        req = urllib.request.Request(
            API_BASE,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
            method="POST",
        )
        t0 = time.perf_counter()
        # 严格单次提交，失败绝不自动重试
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                task_id = json.loads(resp.read().decode("utf-8"))["id"]
        except urllib.error.HTTPError as e:
            rec = {"timestamp": dt.datetime.now().isoformat(timespec="seconds"), "shot_id": sid, "ok": False, "stage": "create", "status": e.code, "error": e.read().decode("utf-8", errors="replace")[:300]}
            with ledger_path.open("a", encoding="utf-8") as f:
                f.write(json.dumps(rec, ensure_ascii=False) + "\n")
            print(json.dumps(rec, ensure_ascii=False), flush=True)
            sys.exit(1)

        poll_url = f"{API_BASE}/{task_id}"
        while True:
            time.sleep(5)
            preq = urllib.request.Request(poll_url, headers={"Authorization": f"Bearer {api_key}"})
            with urllib.request.urlopen(preq, timeout=30) as resp:
                st = json.loads(resp.read().decode("utf-8"))
            status = st.get("status", "")
            if status == "succeeded":
                vurl = st["content"]["video_url"]
                with urllib.request.urlopen(vurl, timeout=120) as vr:
                    out_mp4.write_bytes(vr.read())
                usage = st.get("usage", {})
                tokens = int(usage.get("completion_tokens") or usage.get("total_tokens") or 0)
                cost = round(tokens / 1_000_000 * float(mcfg["unit_cny_per_m_tokens_no_video_input"]), 4)
                rec = {
                    "timestamp": dt.datetime.now().isoformat(timespec="seconds"),
                    "shot_id": sid,
                    "ok": True,
                    "tier": tier,
                    "model_id": mcfg["model_id"],
                    "task_id": task_id,
                    "duration_sec": dur,
                    "elapsed_sec": round(time.perf_counter() - t0, 2),
                    "usage": usage,
                    "exact_cost_cny": cost,
                    "output_mp4": str(out_mp4),
                }
                with ledger_path.open("a", encoding="utf-8") as f:
                    f.write(json.dumps(rec, ensure_ascii=False) + "\n")
                print(json.dumps(rec, ensure_ascii=False), flush=True)
                break
            if status in ("failed", "cancelled", "expired"):
                rec = {"timestamp": dt.datetime.now().isoformat(timespec="seconds"), "shot_id": sid, "ok": False, "task_id": task_id, "status": status}
                with ledger_path.open("a", encoding="utf-8") as f:
                    f.write(json.dumps(rec, ensure_ascii=False) + "\n")
                print(json.dumps(rec, ensure_ascii=False), flush=True)
                sys.exit(1)


def main() -> None:
    parser = argparse.ArgumentParser(description="Seedance 2.5 第1集剩余12镜批量任务脚本（默认dry-run，0费用）")
    parser.add_argument("--manifest", default=str(DEFAULT_MANIFEST), help="manifest JSON 路径")
    parser.add_argument("--mode", default="mixed", choices=["mixed", "all-flash", "all-std"], help="版本策略一键切换")
    parser.add_argument("--shots", default="", help="可选：逗号分隔指定镜号如 shot01,shot02")
    parser.add_argument("--dry-run", action="store_true", help="零费用校验模式（默认开启）")
    parser.add_argument("--execute", action="store_true", help="显式开启真实API调用（需先获用户拍板与Muse指令）")
    parser.add_argument("--ledger", default=r"E:\tianliang-assets\ep01\seedance_batch_ledger.jsonl", help="逐镜真实费用账本")
    args = parser.parse_args()

    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    only_shots = {s.strip() for s in args.shots.split(",") if s.strip()} if args.shots else None

    if args.execute and not args.dry_run:
        execute_batch(manifest, args.mode, only_shots, Path(args.ledger))
    else:
        summary = run_dry_check(manifest, args.mode, only_shots)
        print(json.dumps(summary, ensure_ascii=False, indent=2))
        if summary["missing_files"]:
            sys.exit(1)


if __name__ == "__main__":
    main()
