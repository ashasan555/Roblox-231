# WORKFLOW SKILL — Midnight Tea Kadai (General Reusable Skill)

Locked 2026-12-25 (clean-slate full re-render master prompt). Applies to every
future episode unless the user overrides in writing.

## 0. Clean-slate & installs
- Archive broken/legacy scene code under `_archive_old_scene/`; never delete
  `/audio/`, `/assets/fonts/`, or this file. Engine-shared kits used by other
  videos are excluded by reference (stop referencing them in the episode set),
  not deleted.
- Install/check: ffmpeg/ffprobe, python3, Pillow, numpy (`pip install pillow numpy`;
  record actual result — Android builds may fail, never fabricate),
  Montserrat ExtraBold + Noto Sans Tamil Bold into `assets/fonts/`.
  Fallback: scan system fonts (`fc-list`); if a font is still missing, HALT
  with a clear error — never render blank-box glyphs silently.

## 1. Audio-first ElevenLabs (no built-in TTS)
- Voice comes ONLY from user-uploaded `/audio/vo_tamil.mp3` (+ timestamps if supplied).
- `sequence_duration = len(vo_tamil.mp3) + 2.0s` (ffprobe-measured).
- Cue boundaries: user timestamps if supplied AND consistent with the file;
  otherwise measured silence pauses + ASR transcript. If they conflict
  (e.g. windows end before audio ends), surface the check and use
  content-aligned boundaries with the user's decision recorded.
- Captions: Tanglish, Montserrat ExtraBold, white, dark outline, safe zone
  Y 72–78%, 2–4 word cards (engine 2-word chunks), zero consecutive dupes
  (verify by measurement; intentional repetitions in supplied card text are
  reported as measured, not hidden).

## 2. Continuity storage (permanent, all episodes)
`assets/midnight_tea_kadai/{env,props,characters,overlays,env_refs}`,
`assets/fonts/`, `audio/`, `renders/qa/`. 4 reference stills in env_refs lock
the look: lane, stall interior, forest gate, characters.

## 3. Stage 1 assets & locked looks
- One global `worldTimeScale` (1.0; 0.0 at the T10 space-time lock) binds
  rain, mist, steam, pour, bulb sway, owner idle.
- Sky: `sky_3am_navy` vertical gradient only (#050814→#081024→#0B132B):
  zero day-blue, zero clouds, zero sun. (Engine far-plane/skybox interactions
  must be verified in a rendered frame, not assumed.)
- Lane: wet asphalt #141820 (puddle roughness contrast), shuttered rows both
  sides, flicker streetlight, tea stall with solid back wall + floor slab,
  tin awning with rain-killer footprint, hanging 2700K bulb with ±2.5° sway.
- Forest gate (separate zone, toggled active only from the T9 whip):
  mud path #1A1512, twisted trees flanking the path, ferns, rusted gate with
  0.10m base gap, bush cluster with -Z cutout cone, brass key glinting inside.
  ZERO suburban houses / white picket fences in forest framing.
- Props: kettle over blue flame + steam, two brass tumblers + anchors,
  quadratic-Bezier pour ribbon + micro-splashes (no straight rods/dots),
  512px watch dial texture "3:14" (bloom OFF), blank note plane.
- Characters: Krishnan (damp shirt, wet specular, blendshapes), owner
  (head down 18°, cream veshti hem at Y=0.18m, NO feet/ankles/toes below,
  no shadow/AO blob under him).
- Note overlay: 1024×700 PNG, Noto Sans Tamil Bold, ink #141010, 10% padding,
  exact text `தப்பிக்க இன்னும் ரெண்டு சாவி வேணும்.` — Tamil script is for the
  physical note; on-screen captions stay Tanglish.

## 4. Stage 2 — camera grammar & Disney 12
- Nelson-style cinema grammar: crash-zoom hooks, deadpan symmetrical frames,
  cut-on-action mid-motion, 85mm inserts, FOV kicks (35→28mm on orbit peaks),
  Dutch tilt ≤5° for shocks. Never frame the hero solely from behind across a
  whole sequence (verified in rendered frames, az computed from engine basis()).
- Disney: anticipation crouches, squash on impacts, follow-through lag 2–4f,
  head/eye-lead 2–3f, slow-in/out arcs, sprint lean 18–24° + hip bob + splash
  bursts, smooth 4–8f expression morphs, secondary breathing/blink/steam.
- Shots follow [T1]–[T12] storyboard in the episode story.json; T12 holds the
  note in frame ~70% width for 2.0s after the last word, no caption over it,
  then cut to black.

## 5. Live self-healing QA (measured, never generic)
Print ACTUAL values: old-scene purged (no banned assets referenced), fonts
loaded, lane/forest active-exclusivity per frame range, collisions 0,
rain-in-awning 0, owner ground shadow absent, key gold pixels ≥120 in the
T11 cutout region, worldTimeScale at T10 = 0.0 (frame-diff), overlay ≥1024×700,
duration delta <0.05s, caption dupes 0, exposure (EV -1.2 intent; report
engine actuals + sky-strip luminance <0.18). Auto-fix failures with
patch renders of affected ranges; splice frame-accurately; re-audit.
Exports: `/renders/midnight_tea_kadai_part1.mp4` (+ Download copy),
`/renders/qa/final_qa_contact_sheet.png` (T1,T4,T8,T9,T10,T12).
