#!/usr/bin/env python3
"""
《天凉好个秋》专业级配音同句 A/B 对比脚本骨架（豆包大模型语音合成 Seed-TTS vs MiniMax Speech HD）

严格脱敏规范：
- 仅从环境变量读取凭据（绝不硬编码任何 Key/Token）：
  - 豆包语音：DOUBAO_TTS_APPID + DOUBAO_TTS_TOKEN（火山引擎语音控制台获取）
  - MiniMax Speech HD：MINIMAX_API_KEY（MiniMax 开放平台获取）
- 失败绝不自动重试；支持 --dry-run 零费用自检。
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import urllib.request
import uuid
from pathlib import Path

AUDITION_LINE = (
    "这支磨圆了棱角的红木签，我攒了二十年。"
    "那年半溪镇的秋风还没凉透，母亲在灶房里蒸着供糕，"
    "我却把一支下下签，别在了袖口里。"
)

OUT_DIR = Path(r"E:\tianliang-assets\ep01\voice_pro_ab")


def run_doubao(out_mp3: Path, voice_type: str = "zh_male_wenrouxiaoge_mars_bigtts") -> dict:
    appid = os.environ.get("DOUBAO_TTS_APPID", "").strip()
    token = os.environ.get("DOUBAO_TTS_TOKEN", "").strip()
    if not appid or not token:
        return {"ok": False, "provider": "doubao_seed_tts", "error": "MISSING_ENV: DOUBAO_TTS_APPID / DOUBAO_TTS_TOKEN"}

    payload = {
        "app": {"appid": appid, "token": token, "cluster": "volcano_tts"},
        "user": {"uid": "tianliang_ep01"},
        "audio": {"voice_type": voice_type, "encoding": "mp3", "speed_ratio": 0.92, "volume_ratio": 1.0, "pitch_ratio": 1.0},
        "request": {"reqid": str(uuid.uuid4()), "text": AUDITION_LINE, "text_type": "plain", "operation": "query"},
    }
    req = urllib.request.Request(
        "https://openspeech.bytedance.com/api/v1/tts",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer;{token}"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        body = json.loads(resp.read().decode("utf-8"))
    if body.get("code") != 3000:
        return {"ok": False, "provider": "doubao_seed_tts", "response": body}
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    out_mp3.write_bytes(base64.b64decode(body["data"]))
    chars = len(AUDITION_LINE)
    return {
        "ok": True,
        "provider": "doubao_seed_tts",
        "file": str(out_mp3),
        "chars": chars,
        "estimated_cost_cny": round(chars / 10000 * 5.0, 4),
    }


def run_minimax(out_mp3: Path, model: str = "speech-02-hd", voice_id: str = "male-qn-qingse") -> dict:
    api_key = os.environ.get("MINIMAX_API_KEY", "").strip()
    if not api_key:
        return {"ok": False, "provider": "minimax_speech_hd", "error": "MISSING_ENV: MINIMAX_API_KEY"}

    payload = {
        "model": model,
        "text": AUDITION_LINE,
        "stream": False,
        "voice_setting": {"voice_id": voice_id, "speed": 0.92, "vol": 1.0, "pitch": 0, "emotion": "calm"},
        "audio_setting": {"sample_rate": 32000, "bitrate": 128000, "format": "mp3", "channel": 1},
    }
    req = urllib.request.Request(
        "https://api.minimaxi.com/v1/t2a_v2",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        body = json.loads(resp.read().decode("utf-8"))
    audio_hex = body.get("data", {}).get("audio", "")
    if not audio_hex:
        return {"ok": False, "provider": "minimax_speech_hd", "response": body}
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    out_mp3.write_bytes(bytes.fromhex(audio_hex))
    chars = len(AUDITION_LINE) * 2  # 中文按2字符计
    return {
        "ok": True,
        "provider": "minimax_speech_hd",
        "file": str(out_mp3),
        "chars_billed_est": chars,
        "estimated_cost_cny": round(chars / 10000 * 3.5, 4),
    }


def main():
    parser = argparse.ArgumentParser(description="豆包 Seed-TTS 与 MiniMax Speech HD 同句专业配音对比脚本")
    parser.add_argument("--dry-run", action="store_true", help="零费用自检")
    parser.add_argument("--execute", action="store_true", help="发起真实合成（需配置环境变量）")
    args = parser.parse_args()

    if not args.execute or args.dry_run:
        print(json.dumps({
            "dry_run": True,
            "audition_line": AUDITION_LINE,
            "char_count": len(AUDITION_LINE),
            "doubao_est_cny": round(len(AUDITION_LINE) / 10000 * 5.0, 4),
            "minimax_est_cny": round(len(AUDITION_LINE) * 2 / 10000 * 3.5, 4),
            "out_doubao": str(OUT_DIR / "ab_01_doubao_seed_tts.mp3"),
            "out_minimax": str(OUT_DIR / "ab_02_minimax_speech_hd.mp3"),
        }, ensure_ascii=False, indent=2))
        return

    r1 = run_doubao(OUT_DIR / "ab_01_doubao_seed_tts.mp3")
    r2 = run_minimax(OUT_DIR / "ab_02_minimax_speech_hd.mp3")
    print(json.dumps([r1, r2], ensure_ascii=False, indent=2))
    if not (r1.get("ok") and r2.get("ok")):
        sys.exit(1)


if __name__ == "__main__":
    main()
