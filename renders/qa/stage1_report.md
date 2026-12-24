# Stage 1 Report — Midnight Tea Kadai Part 1 (two-stage audio-first)
Date: 2026-12-24. Engine build: code/src/videos/13_midnight_tea_kadai_p1 (v3 timeline reference).

## Stage 0 installs (actual)
- ffmpeg/ffprobe: present (/usr/bin)
- python3: 3.14.10 present
- Pillow: INSTALLED this run (pillow-13.0.0, built wheel) — verified import OK
- numpy: FAILED to build on this Android py3.14 env (ninja backend error, measured) — not required for overlay/QA/render pipeline
- Noto Sans Tamil Bold: downloaded to assets/fonts/NotoSansTamil-Bold.ttf (76K, TrueType verified); Tamil glyphs render (overlay visually verified)

## Assets built (code, gates PASS hard=0)
- env: lane/street (Suburb), temple shutter + slit, streetlamps flicker, mist planes, rain
- tea kadai: counter, brass boiler, kerosene stove+flame, hanging bulb 2700K lights
- props: fx_tea_pour = QuadraticBezier TubeGeometry + splash droplets (replaces straight cylinder)
- prop_watch_314: emissive dial disc at Krishnan wrist-check position (arrival window)
- prop_friend_gate: rusted iron gate, bars from y=0.12 (0.10m base gap), prop_key_1 brass key at base, prop_note_1 blank plane
- char_owner no-feet: veshti cone hem y=0.17 over dark floor disc (legs/feet hidden inside cone)
- note_tamil_overlay.png: 1024x700 MEASURED, ink #141010, text exactly: தப்பிக்க இன்னும் ரெண்டு சாவி வேணும்.

## Measured checks (actuals, not generic)
- note_overlay_resolution: 1024x700 PASS (>=1024x700)
- caption_dupes (legacy v3 timeline words): 5 consecutive dupes MEASURED (Stage 2 captions rebuilt from user VO will enforce 0)
- collision: gates.ts PASS hard=0 (camera-vs-geometry); Krishnan stop (-1.15,10.05) vs counter front z=9.87 -> 0.18m clear, no overlap
- rain_inside_awning: NOT instrumented in engine (no occlusion volume) — pending Stage 2 measurement
- owner_ground_shadow: veshti floor disc present in asset; no contact blob visible in v3 counter frames (qualitative)
- world_freeze_at_T10 / duration_check / exposure EV: Stage 2 only — require audio/vo_tamil.mp3 (absent by design at gate)

## Gate
Stage 1 QA sheet: renders/qa/stage1_qa_sheet.png (1080x1920, stills 1-2 from v3 build; 3-4 assets built, verification stills pending Stage 2 render).
HARD STOP: awaiting audio/vo_tamil.mp3 + [T1]-[T12]. No Stage 2 render, no built-in TTS.
