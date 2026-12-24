#!/usr/bin/env python3
"""Hands-free voice + emotional TTS + timed SFX + bed + timeline + lip-sync builder.
Supports Gemini 3.8 Flash TTS (preferred when GEMINI_API_KEY is set, zero pitch warp!)
with turn-level speechMetadata.style emotion + inline vocal tags (<whisper>, <gasp>, <short pause>),
plus procedural timed SFX (thunder, rain, knock, boom, creak, fan_stop) mixed directly into bed.mp3.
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


def strip_tts_tags(text: str) -> str:
    """Remove inline <whisper>/<gasp>/<short pause> tags for fallback models or captions."""
    return " ".join(re.sub(r"<[^>]+>", "", text).split()).strip()


def ffprobe_dur(path: str) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
        text=True,
    ).strip()
    return float(out)


def synth_gemini_beat(text: str, key: str, model: str, voice_name: str, style: str, out_wav: Path, preferred=None):
    models_to_try = ([preferred[0]] if preferred else []) + [model, "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]
    seen = set()
    models_to_try = [m for m in models_to_try if not (m in seen or seen.add(m))]

    last_err = None
    for m in models_to_try:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={key}"
        # Prefer emotional speechMetadata.style on 3.8+; automatically fall back to plain text if rejected
        attempts_cfg = [True, False] if style else [False]
        if preferred and preferred[0] == m and preferred[1] is False:
            attempts_cfg = [False]
        model_exhausted = False
        for use_style in attempts_cfg:
            if model_exhausted:
                break
            part_obj = {"text": text if use_style else strip_tts_tags(text)}
            if use_style and style:
                part_obj["speechMetadata"] = {"style": style}
            voice_cfg = {"prebuiltVoiceConfig": {"voiceName": voice_name}}
            payload = {
                "contents": [{"role": "user", "parts": [part_obj]}],
                "generationConfig": {
                    "responseModalities": ["AUDIO"],
                    "speechConfig": {"voiceConfig": voice_cfg},
                },
            }
            body = json.dumps(payload).encode("utf-8")
            for attempt in range(2):
                req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
                try:
                    with urllib.request.urlopen(req, timeout=35) as resp:
                        data = json.loads(resp.read().decode("utf-8"))
                    part = data["candidates"][0]["content"]["parts"][0]
                    raw = base64.b64decode(part["inlineData"]["data"])
                    mime = part["inlineData"].get("mimeType", "")
                    raw_path = out_wav.with_suffix(".raw")
                    raw_path.write_bytes(raw)
                    if "wav" in mime.lower() or raw[:4] == b"RIFF":
                        subprocess.check_call(
                            ["ffmpeg", "-v", "error", "-y", "-i", str(raw_path), "-ar", "44100", "-ac", "1", str(out_wav)]
                        )
                    else:
                        subprocess.check_call(
                            ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(raw_path), "-ar", "44100", "-ac", "1", str(out_wav)]
                        )
                    raw_path.unlink(missing_ok=True)
                    return f"{m}{'+style' if use_style else ''}", (m, use_style)
                except urllib.error.HTTPError as e:
                    msg = e.read().decode("utf-8", errors="ignore")[:300]
                    last_err = f"{m} HTTP {e.code}: {msg}"
                    print(f"    ! {last_err}", flush=True)
                    if e.code == 429:
                        if "PerDay" in msg or "RESOURCE_EXHAUSTED" in msg and "retryDelay" not in msg:
                            model_exhausted = True
                            break
                        if attempt == 0:
                            time.sleep(6.0)
                            continue
                        model_exhausted = True
                        break
                    if e.code in (500, 502, 503, 504):
                        time.sleep(2.0 * (attempt + 1))
                        continue
                    break  # e.g. 400/404 -> fall back to plain text / next model
                except Exception as e:
                    last_err = f"{m} {type(e).__name__}: {e}"
                    print(f"    ! {last_err}", flush=True)
                    time.sleep(1.5)
    raise RuntimeError(f"Gemini TTS failed for beat: {last_err}")


def synth_fish_beat(text: str, key: str, model: str, reference_id: str | None, out_wav: Path, latency: str = "balanced", prosody: dict | None = None):
    """Synthesize one beat via Fish Audio TTS API (https://api.fish.audio/v1/tts)."""
    url = "https://api.fish.audio/v1/tts"
    payload = {
        "text": strip_tts_tags(text),
        "format": "mp3",
        "latency": latency,
        "normalize": True,
    }
    if reference_id:
        payload["reference_id"] = reference_id
    if prosody:
        payload["prosody"] = prosody
    body = json.dumps(payload).encode("utf-8")
    last_err = None
    for attempt in range(3):
        req = urllib.request.Request(
            url,
            data=body,
            headers={
                "Authorization": f"Bearer {key}",
                "Content-Type": "application/json",
                "model": model,
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                audio = resp.read()
            if not audio or len(audio) < 256:
                raise RuntimeError("Fish TTS returned empty audio")
            raw = out_wav.with_suffix(".mp3")
            raw.write_bytes(audio)
            subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-ar", "44100", "-ac", "1", str(out_wav)])
            raw.unlink(missing_ok=True)
            return model
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", errors="ignore")[:300]
            last_err = f"fish HTTP {e.code}: {msg}"
            print(f"    ! {last_err}", flush=True)
            if e.code == 429 and attempt < 2:
                time.sleep(4.0 * (attempt + 1))
                continue
            if e.code in (500, 502, 503, 504) and attempt < 2:
                time.sleep(2.0 * (attempt + 1))
                continue
            raise RuntimeError(f"Fish TTS failed: {last_err}")
        except Exception as e:
            last_err = f"fish {type(e).__name__}: {e}"
            print(f"    ! {last_err}", flush=True)
            if attempt < 2:
                time.sleep(1.5)
                continue
            raise RuntimeError(f"Fish TTS failed: {last_err}")
    raise RuntimeError(f"Fish TTS failed: {last_err}")


def render_sfx_wav(kind: str, out_wav: Path, dur: float = 2.5):
    """Synthesize timed horror/story SFX with pure ffmpeg (zero external downloads)."""
    if kind == "knock":
        # Three crisp hollow wooden knocks spaced ~0.36s apart
        flt = (
            "aevalsrc=0.75*sin(2*PI*165*t)*exp(-26*t)+0.4*sin(2*PI*340*t)*exp(-42*t):d=0.18:s=44100[k];"
            "[k]asplit=3[k1][k2][k3];"
            "[k2]adelay=360|360[d2];"
            "[k3]adelay=720|720[d3];"
            "[k1][d2][d3]amix=inputs=3:normalize=0,lowpass=f=900,volume=1.1"
        )
    elif kind == "thunder":
        # Sharp crack + deep rolling sub-bass rumble
        flt = (
            f"anoisesrc=c=brown:r=44100:d={dur:.2f},lowpass=f=220,volume='2.4*exp(-1.25*t)':eval=frame[r];"
            f"anoisesrc=c=white:r=44100:d=0.22,bandpass=f=900:w=700,volume='1.5*exp(-11*t)':eval=frame[c];"
            "[r][c]amix=inputs=2:normalize=0,alimiter=limit=0.95"
        )
    elif kind == "boom":
        # Deep cinematic twist hit / sub-drop
        flt = (
            f"aevalsrc=0.9*sin(2*PI*(95*exp(-2.2*t)+34)*t)*exp(-1.8*t):d={dur:.2f}:s=44100,"
            "lowpass=f=280,alimiter=limit=0.95"
        )
    elif kind == "creak":
        # Low wooden door creak
        flt = (
            "aevalsrc=0.35*sin(2*PI*(210+65*sin(2*PI*4.5*t))*t)*sin(PI*t/0.9):d=0.9:s=44100,"
            "bandpass=f=480:w=260,volume=0.9"
        )
    elif kind == "fan_stop":
        # Ceiling fan hum winding down to dead silence
        flt = (
            "aevalsrc=0.32*sin(2*PI*(110*exp(-1.1*t)+22)*t)*(1-t/2.4):d=2.4:s=44100,"
            "lowpass=f=260,volume=0.8"
        )
    elif kind == "rain":
        # Filtered steady rain shower
        flt = (
            f"anoisesrc=c=pink:r=44100:d={dur:.2f},"
            "highpass=f=450,lowpass=f=3200,volume=0.22,"
            f"afade=t=in:d=0.6,afade=t=out:st={max(0.1, dur - 0.8):.2f}:d=0.8"
        )
    elif kind == "gasp":
        # Sharp involuntary inhale: rising filtered noise with a short cut
        flt = (
            f"anoisesrc=c=white:r=44100:d=0.42,bandpass=f=1250:w=650,"
            "volume='0.45*(t/0.42)*exp(-3.5*(t-0.34)*(t-0.34))':eval=frame,"
            "afade=t=in:d=0.03,afade=t=out:st=0.32:d=0.1"
        )
    elif kind == "drip":
        # Single water drop plink on a wet bench
        flt = (
            "aevalsrc=0.6*sin(2*PI*(1250*exp(-9*t)+420)*t)*exp(-14*t):d=0.28:s=44100,"
            "lowpass=f=2600,adelay=0|0"
        )
    elif kind == "whoosh":
        # Bus headlight / passing vehicle rush
        flt = (
            f"anoisesrc=c=brown:r=44100:d={dur:.2f},"
            "bandpass=f=420:w=380,volume='0.75*sin(PI*t/%.2f)':eval=frame,"
            "afade=t=in:d=0.12" % dur
        )
    elif kind == "heartbeat":
        # Double low thump (dread)
        flt = (
            "aevalsrc=0.75*sin(2*PI*(72*exp(-7*t)+38)*t)*exp(-9*t):d=0.28:s=44100[h1];"
            "[h1]asplit=2[a][b];[b]adelay=260|260[d];"
            "[a][d]amix=inputs=2:normalize=0,lowpass=f=180,volume=0.9"
        )
    elif kind == "clink":
        # Glass clink on marble: bright high ping with a short metallic tail
        flt = (
            "aevalsrc=0.5*sin(2*PI*3150*t)*exp(-16*t)+0.28*sin(2*PI*4750*t)*exp(-22*t):d=0.4:s=44100,"
            "highpass=f=1800,alimiter=limit=0.95"
        )
    elif kind == "sizzle":
        # Ginger-tea sizzle/pour hiss: bright noise burst with slow attack
        flt = (
            f"anoisesrc=c=white:r=44100:d={dur:.2f},highpass=f=2600,lowpass=f=7500,"
            "volume='0.5*(1-exp(-3*t))*exp(-1.2*t)':eval=frame,alimiter=limit=0.95"
        )
    elif kind == "steps":
        # Wet footsteps on stone: repeating lowpassed noise thuds, 2 steps/sec gated by mod envelope
        flt = (
            f"anoisesrc=c=white:r=44100:d={dur:.2f},lowpass=f=750,"
            "volume='0.85*exp(-11*mod(t,0.5))+0.06':eval=frame,alimiter=limit=0.95"
        )
    elif kind == "flare":
        # Kerosene stove flare: noise whoosh swell + crackle
        flt = (
            f"anoisesrc=c=white:r=44100:d={dur:.2f},highpass=f=500,lowpass=f=4500,"
            "volume='0.65*(exp(-6*(t-0.35)^2)+0.35*exp(-2.2*t))':eval=frame,alimiter=limit=0.95"
        )
    elif kind == "clang":
        # Iron gate clang: low metallic partials with long decay
        flt = (
            "aevalsrc=0.5*sin(2*PI*182*t)*exp(-3.2*t)+0.3*sin(2*PI*327*t)*exp(-4.5*t)+0.18*sin(2*PI*521*t)*exp(-6*t):d=1.6:s=44100,"
            "alimiter=limit=0.95"
        )
    elif kind == "sub55":
        # 55 Hz sub-bass drop (T8 reveal)
        flt = (
            "aevalsrc=0.9*sin(2*PI*55*t)*exp(-1.4*t):d=2.5:s=44100,"
            "alimiter=limit=0.95"
        )
    elif kind == "boom45":
        # 45 Hz bass boom (T12 cliffhanger)
        flt = (
            "aevalsrc=0.95*sin(2*PI*45*t)*exp(-1.1*t):d=3.0:s=44100,"
            "alimiter=limit=0.95"
        )
    elif kind == "buzz":
        # Streetlight mains buzz: 120 Hz mains hum + harmonic, steady
        flt = (
            "aevalsrc=0.22*sin(2*PI*120*t)+0.1*sin(2*PI*240*t):d=%.2f:s=44100," % dur
            + "alimiter=limit=0.95"
        )
    elif kind == "horn":
        # Bus horn: dual-tone blast (370 + 440 Hz); smooth attack via (1-exp) — no ternary colon (breaks filter parsing)
        flt = (
            f"aevalsrc=0.55*sin(2*PI*370*t)+0.45*sin(2*PI*440*t)+0.18*sin(2*PI*740*t):d={dur:.2f}:s=44100,"
            "lowpass=f=1800,volume='0.9*(1-exp(-18*t))*exp(-1.1*t)':eval=frame,alimiter=limit=0.95"
        )
    elif kind == "brake":
        # Air-brake hiss: band-passed noise burst decaying as pressure releases (static band: f= expressions don't eval per-frame)
        flt = (
            f"anoisesrc=c=white:r=44100:d={dur:.2f},"
            "bandpass=f=1500:w=900,volume='0.85*exp(-2.2*t)':eval=frame,"
            "afade=t=in:d=0.08,alimiter=limit=0.95"
        )
    else:
        raise ValueError(f"Unknown SFX kind: {kind}")

    subprocess.check_call(
        ["ffmpeg", "-v", "error", "-y", "-filter_complex", flt, "-ar", "44100", "-ac", "1", str(out_wav)]
    )


def mix_bed_and_sfx(base_bed: Path, sfx_events: list, out_mp3: Path, tmp_dir: Path):
    """Overlay timed SFX events [(kind, start_sec, vol, dur), ...] onto ambient bed."""
    if not sfx_events:
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(base_bed), "-c:a", "libmp3lame", "-b:a", "128k", str(out_mp3)])
        return

    inputs = ["-i", str(base_bed)]
    filt_parts = ["[0:a]volume=1.0[base]"]
    mix_labels = ["[base]"]
    for idx, ev in enumerate(sfx_events, start=1):
        kind = ev["sfx"]
        at_ms = max(0, int(round(float(ev["at"]) * 1000)))
        vol = float(ev.get("vol", 0.75))
        dur = float(ev.get("dur", 3.0 if kind in ("thunder", "rain") else 1.8))
        swav = tmp_dir / f"sfx_{idx:02d}_{kind}.wav"
        render_sfx_wav(kind, swav, dur)
        inputs += ["-i", str(swav)]
        lbl = f"[s{idx}]"
        filt_parts.append(f"[{idx}:a]adelay={at_ms}|{at_ms},volume={vol:.2f}{lbl}")
        mix_labels.append(lbl)

    filt = ";".join(filt_parts) + f";{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:normalize=0,alimiter=limit=0.95[out]"
    subprocess.check_call(
        ["ffmpeg", "-v", "error", "-y"] + inputs + ["-filter_complex", filt, "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "128k", str(out_mp3)]
    )


# Free expressive prosody for the always-free edge-tts fallback. Per-beat emotion is
# modulated again per clause (shouts, whispers, quoted dialogue, ALL-CAPS, pauses, gasps)
# so the voice acts the beat instead of reading a flat narration.
EDGE_PROSODY = {
    "hook":     ("-10%", "-14Hz", "+12%"),
    "price":    ("-6%",  "-12Hz",  "+6%"),
    "world":    ("+0%",  "-8Hz",   "+0%"),
    "me":       ("+4%",  "-4Hz",   "+0%"),
    "trigger":  ("+10%", "+4Hz",   "+8%"),
    "refuse":   ("+16%", "+12Hz",  "+25%"),
    "escalate": ("+14%", "+8Hz",   "+16%"),
    "stop":     ("+28%", "+28Hz",  "+55%"),
    "storm":    ("-14%", "-16Hz",  "-30%"),
    "escape":   ("+26%", "+20Hz",  "+42%"),
    "empty":    ("-8%",  "-10Hz",  "-10%"),
    "twist":    ("-12%", "-16Hz",  "-28%"),
    "callback": ("-10%", "-14Hz",  "-18%"),
}
DEFAULT_PROSODY = ("+0%", "+0Hz", "+0%")


def _mod_pct(val: str, delta: int, lo: int = -60, hi: int = 80) -> str:
    m = re.match(r"([+-]?\d+)%", val or "+0%")
    v = max(lo, min(hi, (int(m.group(1)) if m else 0) + delta))
    return f"{'+' if v >= 0 else ''}{v}%"


def _mod_hz(val: str, delta: int, lo: int = -60, hi: int = 60) -> str:
    m = re.match(r"([+-]?\d+)Hz", val or "+0Hz")
    v = max(lo, min(hi, (int(m.group(1)) if m else 0) + delta))
    return f"{'+' if v >= 0 else ''}{v}Hz"


def split_clauses(text: str):
    """Split a beat into performable clauses carrying inline vocal tags.
    Keeps punctuation on its clause; <whisper>/<gasp>/<short pause> become cues."""
    tag_re = r"(<whisper>|</whisper>|<gasp>|<short pause>)"
    chunks = re.split(tag_re, text.strip())
    out, whisper, pending_pause, pending_gasp, pending_quote = [], False, 0.0, False, False
    for ch in chunks:
        ch = ch.strip()
        if not ch:
            continue
        if ch == "<whisper>":
            whisper = True
            continue
        if ch == "</whisper>":
            whisper = False
            continue
        if ch == "<gasp>":
            pending_gasp = True
            continue
        if ch == "<short pause>":
            pending_pause += 0.34
            continue
        # Split on sentence ends and commas, keeping punctuation and quotation marks attached
        for piece in re.findall(r'["“\']?[^,.!?;:]+[,.;:!?]*["”\']*', ch):
            piece = piece.strip()
            if not piece:
                continue
            if piece in ('"', "'", '“', '”'):
                # stray dialogue quote around a tag -> boost the next spoken clause, never synthesize a lone quote
                pending_quote = True
                continue
            quoted = pending_quote or any(q in piece for q in ('"', "'", '“', '”'))
            out.append({"text": piece, "whisper": whisper, "gasp": pending_gasp,
                        "pause": pending_pause, "quoted": quoted})
            pending_gasp, pending_pause, pending_quote = False, 0.0, False
    if pending_gasp or pending_pause:
        out.append({"text": "", "whisper": whisper, "gasp": pending_gasp,
                    "pause": pending_pause, "quoted": pending_quote})
    return out


async def synth_edge_beats(beats, voice: str, rate: str, tmp_dir: Path, styles=None, meta=None):
    """Expressive per-clause edge-tts synthesis: every clause gets its own rate/pitch/volume
    based on the beat's emotion plus inline acting cues, then clauses are stitched into one
    wav per beat so downstream word/sub-shot timing stays exact."""
    import edge_tts

    prof = meta.get("edgeProsody") or {} if meta else {}
    segs = []
    for idx, (shot, text) in enumerate(beats):
        base = tuple(prof.get(shot, EDGE_PROSODY.get(shot, DEFAULT_PROSODY)))
        brate, bpitch, bvol = base[0], base[1], base[2]
        if shot not in prof and rate and rate != "+0%":
            brate = rate
        clauses = split_clauses(text)
        parts, cursors = [], []
        cursor = 0.0
        for ci, cl in enumerate(clauses):
            if cl["gasp"]:
                gwav = tmp_dir / f"gasp_{idx:02d}_{ci}.wav"
                render_sfx_wav("gasp", gwav)
                parts.append(("wav", gwav, 0.35))
                cursor += ffprobe_dur(str(gwav))
            if cl["pause"] > 0:
                pwav = tmp_dir / f"pause_{idx:02d}_{ci}.wav"
                subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i",
                                       "anullsrc=r=44100:cl=mono", "-t", f"{cl['pause']:.3f}", str(pwav)])
                parts.append(("wav", pwav, cl["pause"]))
                cursor += cl["pause"]
            clean = strip_tts_tags(cl["text"])
            if not clean:
                continue
            rate_c, pitch_c, vol_c = brate, bpitch, bvol
            if cl["whisper"]:
                rate_c = _mod_pct(rate_c, -12)
                pitch_c = _mod_hz(pitch_c, -6)
                vol_c = _mod_pct(vol_c, -45, -80, 80)
            if re.search(r"[A-Z]{3,}", clean):
                rate_c = _mod_pct(rate_c, 10)
                pitch_c = _mod_hz(pitch_c, 12)
                vol_c = _mod_pct(vol_c, 28, -80, 120)
            if cl["quoted"] or '"' in clean or "“" in clean or "'" in clean:
                rate_c = _mod_pct(rate_c, 4)
                pitch_c = _mod_hz(pitch_c, 6)
                vol_c = _mod_pct(vol_c, 10, -80, 120)
            if "..." in clean or "…" in clean:
                rate_c = _mod_pct(rate_c, -8)
            if ci > 0:
                # Small clause-to-clause contrast so no two phrases land on the same melody
                rate_c = _mod_pct(rate_c, 3 if ci % 2 else -3)
                pitch_c = _mod_hz(pitch_c, 3 if ci % 2 else -3)
            mp3 = tmp_dir / f"seg_{idx:02d}_{shot}_{ci:02d}.mp3"
            wav = tmp_dir / f"seg_{idx:02d}_{shot}_{ci:02d}.wav"
            await edge_tts.Communicate(clean, voice=voice, rate=rate_c, pitch=pitch_c, volume=vol_c).save(str(mp3))
            subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-ar", "44100", "-ac", "1", str(wav)])
            parts.append(("wav", wav, ffprobe_dur(str(wav))))
            cursor += parts[-1][2]
            if cl["text"].endswith(("...", "…")):
                pw = tmp_dir / f"beatgap_{idx:02d}_{ci}.wav"
                subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i",
                                       "anullsrc=r=44100:cl=mono", "-t", "0.22", str(pw)])
                parts.append(("wav", pw, 0.22))
                cursor += 0.22
        if not parts:
            raise RuntimeError(f"Empty edge-tts synthesis for beat {shot}")
        lst = tmp_dir / f"concat_{idx:02d}_{shot}.txt"
        lst.write_text("".join(f"file '{p[1].resolve()}'\n" for p in parts), encoding="utf-8")
        wav = tmp_dir / f"seg_{idx:02d}_{shot}.wav"
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), str(wav)])
        print(f"  [{idx+1}/{len(beats)}] {shot}: {cursor:.2f}s ({len(clauses)} acting clauses)", flush=True)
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
        "defaultStyle": "Expressive, tense, engaging young Tamil storyteller — dynamic emotion, never flat or robotic.",
        "styles": {},
        "sfx": {},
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
    # If pre-built voice.mp3 + bed.mp3 already exist and SKIP_TTS=1 (or audio.ts points to them), skip re-calling TTS API.
    if os.environ.get("SKIP_TTS") == "1" and (pub_dir / "voice.mp3").exists() and (pub_dir / "bed.mp3").exists():
        print(f"[auto_voice] SKIP_TTS=1 and pre-built voice.mp3 + bed.mp3 exist for {vid}; reusing them.")
        return
    tmp_dir = pub_dir / "_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    fish_key = os.environ.get("FISH_API_KEY", "").strip()
    engine = str(meta.get("engine", "gemini")).lower()
    use_fish = engine == "fish" and bool(fish_key)
    use_gemini = engine == "gemini" and bool(gemini_key)
    styles_map = meta.get("styles") or {}
    default_style = meta.get("defaultStyle", "")

    segs = []
    if use_fish:
        model = meta.get("fishModel", meta.get("model", "s3-pro-free"))
        reference_id = meta.get("fishReferenceId") or meta.get("reference_id")
        latency = meta.get("fishLatency", "balanced")
        prosody = meta.get("fishProsody") or {"speed": float(meta.get("speed", 1.0))}
        print(f"[auto_voice] Synthesizing {len(tts_beats)} beats with Fish Audio TTS ({model})...", flush=True)
        fish_failed = False
        for idx, (shot, text) in enumerate(tts_beats):
            wav = tmp_dir / f"seg_{idx:02d}_{shot}.wav"
            if wav.exists() and wav.stat().st_size > 8192:
                d = ffprobe_dur(str(wav))
                print(f"  [{idx+1}/{len(tts_beats)}] {shot}: {d:.2f}s (cached)", flush=True)
                segs.append((shot, wav, d))
                continue
            try:
                used = synth_fish_beat(text, fish_key, model, reference_id, wav, latency=latency, prosody=prosody)
                d = ffprobe_dur(str(wav))
                print(f"  [{idx+1}/{len(tts_beats)}] {shot}: {d:.2f}s ({used})", flush=True)
                segs.append((shot, wav, d))
                time.sleep(0.8)
            except Exception as err:
                print(f"  [auto_voice] Fish unavailable ({err}); switching to edge-tts fallback!", flush=True)
                fish_failed = True
                break
        if fish_failed:
            voice = meta.get("edgeVoice", "ta-IN-ValluvarNeural")
            segs = asyncio.run(synth_edge_beats(tts_beats, voice, meta.get("rate", "+10%"), tmp_dir, styles=styles_map, meta=meta))
    elif use_gemini:
        model = meta.get("model", "gemini-3.8-flash-tts")
        voice = meta.get("voice", "Charon")
        print(f"[auto_voice] Synthesizing {len(tts_beats)} beats with Gemini TTS ({model} / {voice})...", flush=True)
        preferred = None
        gemini_failed = False
        for idx, (shot, text) in enumerate(tts_beats):
            wav = tmp_dir / f"seg_{idx:02d}_{shot}.wav"
            if wav.exists() and wav.stat().st_size > 8192:
                d = ffprobe_dur(str(wav))
                print(f"  [{idx+1}/{len(tts_beats)}] {shot}: {d:.2f}s (cached)", flush=True)
                segs.append((shot, wav, d))
                continue
            style = styles_map.get(shot, default_style)
            try:
                used, preferred = synth_gemini_beat(text, gemini_key, model, voice, style, wav, preferred=preferred)
                d = ffprobe_dur(str(wav))
                print(f"  [{idx+1}/{len(tts_beats)}] {shot}: {d:.2f}s ({used})", flush=True)
                segs.append((shot, wav, d))
                time.sleep(1.5)
            except Exception as err:
                print(f"  [auto_voice] Gemini unavailable ({err}); switching to edge-tts fallback!", flush=True)
                gemini_failed = True
                break
        if gemini_failed:
            voice = meta.get("edgeVoice", "ta-IN-ValluvarNeural")
            segs = asyncio.run(synth_edge_beats(tts_beats, voice, meta.get("rate", "+10%"), tmp_dir, styles=styles_map, meta=meta))
    else:
        voice = meta.get("edgeVoice", "ta-IN-ValluvarNeural")
        if engine == "fish" and not fish_key:
            print("[auto_voice] FISH_API_KEY not set; falling back to edge-tts...", flush=True)
        elif engine == "gemini" and not gemini_key:
            print("[auto_voice] GEMINI_API_KEY not set; falling back to edge-tts...", flush=True)
        else:
            print(f"[auto_voice] engine={engine}; falling back to edge-tts ({voice})...", flush=True)
        segs = asyncio.run(synth_edge_beats(tts_beats, voice, meta.get("rate", "+10%"), tmp_dir, styles=styles_map, meta=meta))

    pause_sec = float(meta.get("pauseSec", 0.10))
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
    speed = float(meta.get("speed", 1.18))
    voice_mp3 = pub_dir / "voice.mp3"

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

    # Synthesize subtle horror/night ambient bed (-14 dB under voice)
    bed_dur = final_dur + 1.8
    base_bed = tmp_dir / "base_bed.wav"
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
        ["ffmpeg", "-v", "error", "-y", "-filter_complex", filt, "-ar", "44100", "-ac", "1", str(base_bed)]
    )

    # Real frame-by-frame lip sync
    subprocess.check_call(["python3", "src/engine/tools/mouth.py", str(voice_mp3), str(root / "mouth.ts")])

    # Exact timeline.ts aligned to real beat durations
    words = []
    shot_real = {}
    for (shot, cap_text), (_, s0, s1) in zip(cap_beats, beat_raw_spans):
        t0 = round(s0 * scale, 3)
        t1 = round(s1 * scale, 3)
        shot_real[shot] = round(t0, 2)
        toks = strip_tts_tags(cap_text).split()
        total_w = sum(max(1, len(tok)) for tok in toks)
        wt = t0
        for tok in toks:
            wd = (t1 - t0) * (max(1, len(tok)) / total_w)
            words.append([tok, round(wt, 3), round(wt + wd, 3)])
            wt += wd

    # Overlay timed SFX cues mapped by shot name in voice_meta.json "sfx": {"knock": [{"sfx":"knock","offset":0.8,"vol":0.9}]}
    sfx_map = meta.get("sfx") or {}
    sfx_events = []
    for shot, cues in sfx_map.items():
        if shot not in shot_real:
            continue
        base_t = shot_real[shot]
        for cue in (cues if isinstance(cues, list) else [cues]):
            ev = {"sfx": cue} if isinstance(cue, str) else dict(cue)
            ev["at"] = max(0.0, base_t + float(ev.get("offset", 0.0))) if "at" not in ev or not ev.get("absolute") else float(ev["at"])
            sfx_events.append(ev)
    mix_bed_and_sfx(base_bed, sfx_events, bed_mp3, tmp_dir)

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

    used_engine = 'fish' if use_fish else ('gemini' if use_gemini else 'edge-tts')
    print(f"[auto_voice] Done {vid}: engine={used_engine}, {len(shot_real)} shots, {len(words)} words, sfx={len(sfx_events)}, voice={final_dur:.2f}s, total={end_real:.2f}s")


if __name__ == "__main__":
    main()
