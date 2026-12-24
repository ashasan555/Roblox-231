# WORKFLOW — Two-Stage Audio-First ElevenLabs Pipeline (MAIN DEFAULT)

Locked 2026-12-24 by user master prompt. This supersedes the TTS-first flow for
Midnight Tea Kadai episodes (and is the default for future episodes unless the
user explicitly says otherwise).

## Rule 0 — No built-in TTS
Never use built-in/edge/fish TTS for a master render. Voice comes ONLY from the
user-uploaded ElevenLabs file `audio/vo_tamil.mp3` (+ optional stems) with
user timestamps `[T1]..[Tn]`. Free-TTS renders are permitted ONLY as explicitly
labelled drafts when the user asks for them.

## Stage 0 — Setup & auto-install
Check/install: ffmpeg/ffprobe, python3 + Pillow + numpy, Noto Sans Tamil Bold
into `assets/fonts/`. Record ACTUAL results; never fabricate pass logs.

## Stage 1 — Assets (no render of the episode yet)
Reusable folders: `assets/midnight_tea_kadai/{env,props,characters,overlays}`,
`assets/fonts/`, `audio/`, `renders/qa/`. Build/save procedural assets once,
reuse across parts. Produce `renders/qa/stage1_qa_sheet.png`.

### GATE (HARD STOP)
After the Stage 1 QA sheet: STOP and ask the user to upload
`audio/vo_tamil.mp3` + timestamps `[T1]..[Tn]`.
Do NOT proceed to Stage 2 until the audio file is present.

## Stage 2 — Audio-first render & QA
- `sequence_duration = len(vo_tamil.mp3) + 2.0s` (ffprobe-measured).
- Camera near clip 0.03m; exposure locked EV -1.2 (engine grade equivalent).
- Animation/camera keyed word-for-word to the uploaded VO timestamps;
  captions synced to real speech, safe zone, no duplicate consecutive words.
- SFX stems mixed under VO (rain bed, practicals, transients per cue sheet).
- Automated QA prints ACTUAL measured values (collisions, rain-in-awning,
  owner ground shadow, world freeze, overlay resolution, duration delta,
  caption dupes, exposure lock) — never a generic "all passed".
- Exports: `renders/midnight_tea_kadai_part1.mp4` (H.264, 1080x1920, 30fps)
  + `renders/qa/stage2_qa_contact_sheet.png`, video also embedded in chat
  and copied to device Download.
