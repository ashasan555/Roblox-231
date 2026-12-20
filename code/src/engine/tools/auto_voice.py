#!/usr/bin/env python3
"""Hands-free voice + bed + timeline + lip-sync builder for animated-shorts-kit.
Supports Gemini 3.8 Flash TTS (preferred when GEMINI_API_KEY is set, zero pitch warp!)
with automatic fallback to edge-tts.
Usage: python3 src/engine/tools/auto_voice.py <VIDEO_ID>
"""
import asyncio
import base64
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path


def parse_beats(text: str):
    """Split text with [shotname] markers into [(shot, spoken_text), ...]."""
    parts = re.split(r"\[(\w+)\]", text.strip())
    beats = []
    i = 1
    while i + 1 < len(parts):
        shot = parts[i].strip()
        spoken = " ".join(parts[i + 1].split()).strip()
        if spoken:
            beats.append((shot, spoken))
        i += 2
    return beats


def ffprobe_dur(path: str) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
        text=True,
    ).strip()
    return float(out)


def synth_gemini_beat(text: str, key: str, model: str, voice_name: str, out_wav: Path):
    models_to_try = [model, "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]
    # Deduplicate keeping order
    seen = set()
    models_to_try = [m for m in models_to_try if not (m in seen or seen.add(m))]

    payload = {
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": voice_name
                    }
                }
            },
        },
    }
    body = json.dumps(payload).encode("utf-8")

    last_err = None
    for m in models_to_try:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={key}"
        for attempt in range(3):
            req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
            try:
                with urllib.request.urlopen(req, timeout=60) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                part = data["candidates"][0]["content"]["parts"][0]
                raw = base64.b64decode(part["inlineData"]["data"])
                mime = part["inlineData"].get("mimeType", "")
                raw_path = out_wav.with_suffix(".raw")
                raw_path.write_bytes(raw)
                # Normalize any returned WAV/PCM to 44.1kHz mono WAV
                if "wav" in mime.lower() or raw[:4] == b"RIFF":
                    subprocess.check_call(
                        ["ffmpeg", "-v", "error", "-y", "-i", str(raw_path), "-ar", "44100", "-ac", "1", str(out_wav)]
                    )
                else:
                    subprocess.check_call(
                        ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(raw_path), "-ar", "44100", "-ac", "1", str(out_wav)]
                    )
                raw_path.unlink(missing_ok=True)
                return m
            except urllib.error.HTTPError as e:
                msg = e.read().decode("utf-8", errors="ignore")[:300]
                last_err = f"{m} HTTP {e.code}: {msg}"
                if e.code in (429, 500, 502, 503, 504):
                    time.sleep(2.5 * (attempt + 1))
                    continue
                break
            except Exception as e:
                last_err = f"{m} {type(e).__name__}: {e}"
                time.sleep(2.0 * (attempt + 1))
    raise RuntimeError(f"Gemini TTS failed for beat: {last_err}")


async def synth_edge_beats(beats, voice: str, rate: str, tmp_dir: Path):
    import edge_tts

    segs = []
    for idx, (shot, text) in enumerate(beats):
        mp3 = tmp_dir / f"seg_{idx:02d}_{shot}.mp3"
        wav = tmp_dir / f"seg_{idx:02d}_{shot}.wav"
        comm = edge_tts.Communicate(text, voice=voice, rate=rate)
        await comm.save(str(mp3))
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-ar", "44100", "-ac", "1", str(wav)])
        segs.append((shot, wav, ffprobe_dur(str(wav))))
    return segs


def main():
    if len(sys.argv) < 2:
        print("usage: auto_voice.py <VIDEO_ID>")
        sys.exit(1)

    vid = sys.argv[1]
    root = Path("src/videos") / vid
    scr_path = root / "script.txt"
    if not scr_path.exists():
        print(f"[auto_voice] No script.txt for {vid}; skipping auto voice.")
        return

    meta = {
        "engine": "gemini",
        "model": "gemini-3.8-flash-tts",
        "voice": "Charon",
        "rate": "+0%",
        "pitch": 1.0,
        "speed": 1.18,
        "bedMood": "night",
        "pauseSec": 0.10,
    }
    meta_path = root / "voice_meta.json"
    if meta_path.exists():
        meta.update(json.loads(meta_path.read_text(encoding="utf-8")))

    cap_beats = parse_beats(scr_path.read_text(encoding="utf-8"))
    tts_path = root / "voice_text.txt"
    tts_beats = parse_beats(tts_path.read_text(encoding="utf-8")) if tts_path.exists() else cap_beats
    if len(tts_beats) != len(cap_beats):
        print(f"[auto_voice] Beat mismatch ({len(tts_beats)} vs {len(cap_beats)}); using script.txt for TTS.")
        tts_beats = cap_beats

    pub_dir = Path("public") / vid
    pub_dir.mkdir(parents=True, exist_ok=True)
    tmp_dir = pub_dir / "_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    use_gemini = meta.get("engine", "gemini") == "gemini" and bool(gemini_key)

    segs = []
    if use_gemini:
        model = meta.get("model", "gemini-3.8-flash-tts")
        voice = meta.get("voice", "Charon")
        print(f"[auto_voice] Synthesizing {len(tts_beats)} beats with Gemini TTS ({model} / {voice})...")
        for idx, (shot, text) in enumerate(tts_beats):
            wav = tmp_dir / f"seg_{idx:02d}_{shot}.wav"
            used = synth_gemini_beat(text, gemini_key, model, voice, wav)
            d = ffprobe_dur(str(wav))
            print(f"  [{idx+1}/{len(tts_beats)}] {shot}: {d:.2f}s ({used})")
            segs.append((shot, wav, d))
            time.sleep(0.35)
    else:
        voice = meta.get("edgeVoice", "ta-IN-ValluvarNeural")
        print(f"[auto_voice] GEMINI_API_KEY not set or engine!=gemini; falling back to edge-tts ({voice})...")
        segs = asyncio.run(synth_edge_beats(tts_beats, voice, meta.get("rate", "+0%"), tmp_dir))

    # Build concat list with natural pause between beats
    pause_sec = float(meta.get("pauseSec", 0.24))
    pause_wav = tmp_dir / "pause.wav"
    subprocess.check_call(
        ["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(pause_sec), str(pause_wav)]
    )
    list_file = tmp_dir / "concat.txt"
    lines = []
    beat_raw_spans = []
    cursor = 0.0
    for idx, (shot, wav, d) in enumerate(segs):
        beat_raw_spans.append((shot, cursor, cursor + d))
        lines.append(f"file '{wav.resolve()}'\n")
        cursor += d
        if idx < len(segs) - 1:
            lines.append(f"file '{pause_wav.resolve()}'\n")
            cursor += pause_sec
    list_file.write_text("".join(lines), encoding="utf-8")

    raw_wav = tmp_dir / "raw_full.wav"
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(list_file), str(raw_wav)])

    pitch = float(meta.get("pitch", 1.0))
    speed = float(meta.get("speed", 1.0))
    voice_mp3 = pub_dir / "voice.mp3"

    # Zero pitch-warp for natural Gemini Tamil voices (pitch==1.0); clean broadcast loudnorm only!
    if abs(pitch - 1.0) < 0.005:
        af = "loudnorm=I=-15:TP=-1.5:LRA=11"
        if abs(speed - 1.0) >= 0.005:
            af = f"atempo={speed:.4f},{af}"
        subprocess.check_call(
            ["ffmpeg", "-v", "error", "-y", "-i", str(raw_wav), "-af", af, "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "192k", str(voice_mp3)]
        )
    else:
        voice_wav = tmp_dir / "voice_fx.wav"
        subprocess.check_call(
            ["bash", "src/engine/tools/voice_roblox.sh", str(raw_wav), str(voice_wav), str(pitch), str(speed)]
        )
        subprocess.check_call(
            ["ffmpeg", "-v", "error", "-y", "-i", str(voice_wav), "-c:a", "libmp3lame", "-b:a", "192k", str(voice_mp3)]
        )

    final_dur = ffprobe_dur(str(voice_mp3))
    if final_dur < 1.0:
        raise RuntimeError(f"Generated voice is unexpectedly short ({final_dur:.2f}s)")
    scale = final_dur / max(0.01, cursor)

    # Subtle horror/night ambient bed (-14 dB under voice, zero jarring bells/beeps)
    bed_dur = final_dur + 1.8
    bed_mp3 = pub_dir / "bed.mp3"
    mood = meta.get("bedMood", "night")
    if mood == "horror":
        filt = (
            f"sine=f=50:d={bed_dur:.2f},volume=0.14[a];"
            f"sine=f=75.5:d={bed_dur:.2f},volume=0.07[b];"
            f"anoisesrc=c=pink:r=44100:d={bed_dur:.2f},lowpass=f=360,highpass=f=85,volume=0.10[c];"
            f"[a][b][c]amix=inputs=3:normalize=0,afade=t=in:d=1.2,afade=t=out:st={max(0.1, bed_dur - 1.5):.2f}:d=1.5"
        )
    else:
        filt = (
            f"sine=f=65:d={bed_dur:.2f},volume=0.10[a];"
            f"anoisesrc=c=pink:r=44100:d={bed_dur:.2f},lowpass=f=420,volume=0.08[b];"
            f"[a][b]amix=inputs=2:normalize=0,afade=t=in:d=1.0,afade=t=out:st={max(0.1, bed_dur - 1.2):.2f}:d=1.2"
        )
    subprocess.check_call(
        ["ffmpeg", "-v", "error", "-y", "-filter_complex", filt, "-c:a", "libmp3lame", "-b:a", "128k", str(bed_mp3)]
    )

    # Real frame-by-frame lip sync
    subprocess.check_call(["python3", "src/engine/tools/mouth.py", str(voice_mp3), str(root / "mouth.ts")])

    # Exact timeline.ts aligned to real Gemini beat durations
    words = []
    shot_real = {}
    for (shot, cap_text), (_, s0, s1) in zip(cap_beats, beat_raw_spans):
        t0 = round(s0 * scale, 3)
        t1 = round(s1 * scale, 3)
        shot_real[shot] = round(t0, 2)
        toks = cap_text.split()
        total_w = sum(max(1, len(tok)) for tok in toks)
        wt = t0
        for tok in toks:
            wd = (t1 - t0) * (max(1, len(tok)) / total_w)
            words.append([tok, round(wt, 3), round(wt + wd, 3)])
            wt += wd

    caps = []
    i = 0
    while i < len(words):
        j = i
        while j + 1 < len(words) and j - i < 1 and not re.search(r"[,.?!;:]$", words[j][0]):
            j += 1
        caps.append([i, j])
        i = j + 1

    end_real = round(final_dur + 1.5, 2)
    J = json.dumps
    tl_src = f"""// AUTO-GENERATED by engine/tools/auto_voice.py from real TTS voice.
export const FPS = 30;
export const TOTAL_FRAMES = {round(end_real * 30)};
export const OLD_TOTAL = TOTAL_FRAMES;
export const WORDS: [string, number, number][] = {J(words)};
export const CAPS: [number, number][] = {J(caps)};
export const SHOT_REAL: Record<string, number> = {J(shot_real)};
export const SHOT_START: Record<string, number> = {J({k: round(v * 30) for k, v in shot_real.items()})};
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = {end_real:.2f};
export const VOICE_END = {final_dur:.3f};
export const WARP: [number, number][] = [[0, 0], [{end_real:.2f}, {end_real:.2f}]];
export const warp = (t: number) => t;
"""
    (root / "timeline.ts").write_text(tl_src, encoding="utf-8")

    (root / "audio.ts").write_text(
        f"// Auto-populated by engine/tools/auto_voice.py\n"
        f"export const AUDIO: {{voice: string | null; bed: string | null}} = {{voice: '{vid}/voice.mp3', bed: '{vid}/bed.mp3'}};\n",
        encoding="utf-8",
    )

    for f in tmp_dir.glob("*"):
        try:
            f.unlink()
        except OSError:
            pass
    try:
        tmp_dir.rmdir()
    except OSError:
        pass

    print(f"[auto_voice] Done {vid}: engine={'gemini' if use_gemini else 'edge-tts'}, {len(shot_real)} shots, {len(words)} words, voice={final_dur:.2f}s, total={end_real:.2f}s")


if __name__ == "__main__":
    main()
