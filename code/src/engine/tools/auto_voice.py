#!/usr/bin/env python3
"""Hands-free voice + bed + timeline + lip-sync builder for animated-shorts-kit.
Runs in GitHub Actions (needs edge-tts, ffmpeg, ffprobe, numpy).
Usage: python3 src/engine/tools/auto_voice.py <VIDEO_ID>
Reads:
  src/videos/<VIDEO_ID>/script.txt       (captions / shot markers, e.g. Tanglish)
  src/videos/<VIDEO_ID>/voice_text.txt   (optional: native script for better TTS pronunciation)
  src/videos/<VIDEO_ID>/voice_meta.json  (optional: {voice, rate, pitch, speed, bedMood})
Writes:
  public/<VIDEO_ID>/voice.mp3
  public/<VIDEO_ID>/bed.mp3
  src/videos/<VIDEO_ID>/mouth.ts
  src/videos/<VIDEO_ID>/timeline.ts
  src/videos/<VIDEO_ID>/audio.ts
"""
import asyncio
import json
import os
import re
import subprocess
import sys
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


async def synth_beats(beats, voice: str, rate: str, tmp_dir: Path):
    import edge_tts

    segs = []
    for idx, (shot, text) in enumerate(beats):
        mp3 = tmp_dir / f"seg_{idx:02d}_{shot}.mp3"
        comm = edge_tts.Communicate(text, voice=voice, rate=rate)
        await comm.save(str(mp3))
        dur = ffprobe_dur(str(mp3))
        segs.append((shot, mp3, dur))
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

    meta = {"voice": "en-US-AndrewNeural", "rate": "+0%", "pitch": 1.36, "speed": 1.25, "bedMood": "night"}
    meta_path = root / "voice_meta.json"
    if meta_path.exists():
        meta.update(json.loads(meta_path.read_text()))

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

    print(f"[auto_voice] Synthesizing {len(tts_beats)} beats with {meta['voice']}...")
    segs = asyncio.run(synth_beats(tts_beats, meta["voice"], meta["rate"], tmp_dir))

    # Build concat list with tiny 0.22s pause between beats for punchy pacing
    pause_wav = tmp_dir / "pause.wav"
    subprocess.check_call(
        ["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "0.22", str(pause_wav)]
    )
    list_file = tmp_dir / "concat.txt"
    lines = []
    beat_raw_spans = []
    cursor = 0.0
    for idx, (shot, mp3, dur) in enumerate(segs):
        wav = tmp_dir / f"seg_{idx:02d}_{shot}.wav"
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-ar", "44100", "-ac", "1", str(wav)])
        d = ffprobe_dur(str(wav))
        beat_raw_spans.append((shot, cursor, cursor + d))
        lines.append(f"file '{wav.resolve()}'\n")
        cursor += d
        if idx < len(segs) - 1:
            lines.append(f"file '{pause_wav.resolve()}'\n")
            cursor += 0.22
    list_file.write_text("".join(lines), encoding="utf-8")

    raw_wav = tmp_dir / "raw_full.wav"
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(list_file), str(raw_wav)])

    # Apply Roblox pitch/speed trick + loudnorm -> voice.mp3
    pitch = float(meta["pitch"])
    speed = float(meta["speed"])
    voice_wav = tmp_dir / "voice_fx.wav"
    subprocess.check_call(
        ["bash", "src/engine/tools/voice_roblox.sh", str(raw_wav), str(voice_wav), str(pitch), str(speed)]
    )
    voice_mp3 = pub_dir / "voice.mp3"
    subprocess.check_call(
        ["ffmpeg", "-v", "error", "-y", "-i", str(voice_wav), "-c:a", "libmp3lame", "-b:a", "160k", str(voice_mp3)]
    )
    final_dur = ffprobe_dur(str(voice_mp3))
    scale = final_dur / max(0.01, cursor)

    # Synthesize subtle horror/night ambient bed (-14 dB under voice, zero annoying bells/beeps)
    bed_dur = final_dur + 1.8
    bed_mp3 = pub_dir / "bed.mp3"
    mood = meta.get("bedMood", "night")
    if mood == "horror":
        filt = (
            f"sine=f=52:d={bed_dur:.2f},volume=0.14[a];"
            f"sine=f=78.5:d={bed_dur:.2f},volume=0.07[b];"
            f"anoisesrc=c=pink:r=44100:d={bed_dur:.2f},lowpass=f=380,highpass=f=90,volume=0.11[c];"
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

    # Build lip-sync mouth.ts from final voice
    subprocess.check_call(["python3", "src/engine/tools/mouth.py", str(voice_mp3), str(root / "mouth.ts")])

    # Build exact timeline.ts from Romanized Tanglish captions scaled to real beat durations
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
    tl_src = f"""// AUTO-GENERATED by engine/tools/auto_voice.py from real neural TTS voice.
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

    # Point audio.ts to real generated files
    (root / "audio.ts").write_text(
        f"// Auto-populated by engine/tools/auto_voice.py\n"
        f"export const AUDIO: {{voice: string | null; bed: string | null}} = {{voice: '{vid}/voice.mp3', bed: '{vid}/bed.mp3'}};\n",
        encoding="utf-8",
    )

    # Clean up temporary intermediate segments
    for f in tmp_dir.glob("*"):
        try:
            f.unlink()
        except OSError:
            pass
    try:
        tmp_dir.rmdir()
    except OSError:
        pass

    print(f"[auto_voice] Done {vid}: {len(shot_real)} shots, {len(words)} words, voice={final_dur:.2f}s, total={end_real:.2f}s")


if __name__ == "__main__":
    main()
