---
name: roblox-shorts-handsfree-tanglish
description: Hands-free pipeline for viral 9:16 Roblox horror-suspense Tanglish shorts (Remotion/Three.js, free expressive TTS, pro camera + face-pack directing). Step 1 concept selection (3 concepts, user picks, lock script/story.json), Step 2 build + GitHub Actions render, Step 3 5-minute monitor/auto-fix loop with frame audits and error-correction patches. Use for any "In this town..." Roblox short, render, patch, or QA task.
---

# Roblox Tanglish Shorts — Hands-Free Pipeline (3 Steps)

Repo: `https://github.com/ashasan555/Roblox-231` (public, free Actions minutes). Engine: Remotion + Three.js in `code/`. This file is the operating spec — do not invent a different pipeline.

## 0. Non-negotiables (distilled from all past chats)

- **User picks the concept/script. Agent does everything else hands-free** after the Step-1 lock: build, voice, SFX, timing, lip sync, gates, render, QA, patches, delivery. If user says "sleep / don't ask / fix automatically", keep going and report when done.
- **100% free only.** No paid TTS/API plans/credits/assets/services, never enable billing. Free/pro-pack reference assets are allowed. Keys live only as GitHub Actions secrets (`FISH_API_KEY`, `GEMINI_API_KEY`) — never commit keys; rotate any exposed key.
- **No previews.** Go straight from gates to direct full `1080×1920`.
- **Duration caps:** new tight cuts target **42–48s, strictly <55s** (hard cap when user sets one). If the user supplies their own voice, duration follows their recording — report the actual.
- **Only necessary GitHub runs:** before dispatching, `gh run list` and cancel duplicate/old queued runs; keep only the latest intended run.
- **Monitor every 5 minutes** on long renders (Step 3); fix failures automatically; notify on completion/failure.
- **Give finished videos in chat when done:** embed the final MP4 in the completion reply itself (not only a path/link) + copy under `/sdcard/Download/`. Applies to every version.
- **Explanations to user in English.** Video speech is vernacular spoken Tamil; captions Romanized Tanglish (§5).

## 1. Patterns distilled from past chats, logs & project files

- **Camera:** hard cut every ~1–1.5s; camera moves on (almost) every shot; close/low hero faces; high-angle prop inserts; wide establishing shots; never two adjacent shots at the same angle; subjects huge and centered (thumbnail test); moving subjects drift out of fixed `pos:` close-ups (widen or path-midpoint subject); sitting subjects need sitting head-heights; bowed/slump poses hide faces from high cameras.
- **Clipping/rigging:** cameras entering vehicles/geometry (bus flank, shelter roof, seat backs) produce dark-blue voids that batch gates miss (custom meshes aren't in gate solids) — compute camera pos vs vehicle travel box per shot and verify with extracted frames. Arm-through-head and torso-blocking happen on tight grab poses — audit the exact grab frames.
- **Lighting/hotspots:** dead FaceKey fill (lookup by *take* name via `setupAt(t).shot`, never beat name) caused hours of black faces; shelter spots ~2.6–2.8 (not 3.0+) avoid sign/bench blowout; headlight cones need aimed SpotLight targets added to the scene, not bare spotlights.
- **Tanglish voiceover/TTS:** Fish free tier 403s on scope → automatic expressive edge-tts fallback (per-clause prosody: whisper/caps/quote/ellipsis/gasp/pause modulation). User-supplied ElevenLabs tracks must drive the timeline (DP-align segments→script units, rebuild captions from real segment spans; whole-beat proportional captions were off by up to 1.21s). Never atempo-stretch a user's voice to fit an old timeline.
- **POV consistency:** first-person narrator ("Naan ...") must stay first-person in every beat when specified — no third-person narrator verbs ("Krishnan sonnaan/ezhuthaan").
- **Subtitles:** Romanized Tanglish, white bold with outline, lower-middle safe zone, 1–2 words per caption chunk (max 4), never covering faces (gates CAPT checks).
- **Pacing/duration:** hook lands in 3–4s with NO twist spoiler (mark/imprint hidden until final reveal); one clear temptation beat; twist at ~85% + held callback; hard <55s cap when set; word budget ≈2.2 words/s (45s ≈ 95–110 words).
- **GitHub render/patch:** 6 parallel chunks (full) / 4 (preview); patch ranges ≤200 frames (`patch.yml`, timeout 60m); render job timeout **180m**, stitch **30m** (v7 chunks died at 1h0m, v9 stitch died at 15m — timeouts surface as `cancelled` + annotation "exceeded the maximum execution time"); prepared bundle / chunk / patch artifacts by name; local stitch from chunk artifacts is the fallback when CI stitch dies.

## 2. STEP 1 — Description & concept selection (STOP AND WAIT)

Before any code or rendering:

1. Generate **exactly 3 concise, high-retention concepts**, each with: hook line (rule ≤12 words, `Intha oorla/ulagathula/idathula...`), core rule + price, one-picture late twist, target duration (<50s; default 42–48s), character list (Krishnan = purple-hoodie `kid` rig; Kulla Kadhir = yellow rocket-tee `leo` rig; + guests), POV (state it; default first-person "Naan Krishnan"), emotion/genre (vary per concept).
2. **Stop and wait for the user to pick one (or tweak it).** No building/rendering before the lock. If the user delegates ("pick the best yourself"), pick the strongest hook, say so in one line, proceed.
3. On lock, freeze: final description, `script.txt` (Romanized), `voice_text.txt` (Tamil + loanwords + `<whisper>/<gasp>/<short pause>` tags), `voice_meta.json` (styles, `edgeProsody`, `sfx` cues), and `story.json` in the video folder (beats with exact camera framing + lighting cues + SFX tags + QA checklist).

## 3. STEP 2 — Final build & render

Build order: repo/files → script artifacts → scene (`set.tsx`/`stage.ts`/`takes.ts`, self-generated props) → voice+timing (`auto_voice.py` in CI prepare, or prebaked `public/<id>/voice.mp3`+`bed.mp3`) → gates (must pass) → full render → audit/patch (Step 3 + §11).

Pre-flight (from `code/`, must print `GATES: PASS hard=0`):

```bash
VIDEO=<id> ./node_modules/.bin/tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts
python3 -m py_compile src/engine/tools/auto_voice.py   # only if you edited it
```

Commit + dispatch (full):

```bash
git add <paths>
git commit -m "<id>: <what changed> [skip ci]"
git push origin main
gh run list --limit 5          # cancel duplicates first: gh run cancel <old_run_id>
gh workflow run render.yml --ref main -f video=<id> -f size=full -f look=lite -f chunks=6
```

**Timeline-alignment trap (v11 lesson):** `patch.yml` has no auto_voice step — it renders with the **committed** `timeline.ts`. If that file is a bootstrap estimate while the master used the CI-regenerated timeline, every patch clip is time-shifted by the beat-boundary delta (clips contain the wrong beats). Always commit the real prepared bundle (`timeline.ts`/`mouth.ts`/`audio.ts` + `voice.mp3`/`bed.mp3` from the run's `prepared-*` artifact) before patching, and verify one patch frame against the master at the same timestamp after the first patch render.

Patch-only dispatch (defective ranges, ≤200 frames each):

```bash
gh workflow run patch.yml --ref main -f video=<id> -f ranges='["0-199","200-399"]'
```

Deliverables per video (`code/src/videos/<id>/`): `script.txt`, `voice_text.txt`, `voice_meta.json`, `story.json`, `set.tsx`, `stage.ts`, `takes.ts`, `cuts.ts`, `timeline.ts`+`mouth.ts`+`audio.ts` (generated), `look.ts`, `solids.ts`; assets under `code/public/<id>/`; final MP4 in chat + `/sdcard/Download/`.

## 4. STEP 3 — GitHub render monitor & auto-fix loop (every 5 minutes)

Run this loop (background shell) immediately after dispatch; report step + elapsed on each check:

```bash
RUN=<run_id>
for i in $(seq 1 40); do
  S=$(gh run view $RUN --json status,conclusion --jq '"\(.status) \(.conclusion // "-")"' 2>/dev/null)
  echo "[$(date -u +%H:%M:%S)] check $i: $S"
  case "$S" in completed*) echo "RUN_FINISHED $S"; gh run view $RUN --json conclusion,url --jq '"conclusion=\(.conclusion) url=\(.url)"'; break;; esac
  sleep 300
done
```

On failure/warning — triage in order: (1) read logs: `gh run view <id> --log-failed`; job annotations: `gh api repos/ashasan555/Roblox-231/actions/runs/<id>/jobs?per_page=20` → `gh api repos/ashasan555/Roblox-231/check-runs/<job_id>/annotations`. (2) Root-cause → minimal targeted patch (don't break working parts) → re-run gates locally → commit `[skip ci]` → re-trigger (`gh run rerun <id> --failed` for stitch-only failures, else fresh dispatch). (3) Resume the 5-min loop until green with a downloadable artifact.

Known failure signatures:
- **Job timeout** ("exceeded the maximum execution time", run shows `cancelled`): render chunks 180m / patch 60m / stitch 30m in workflow YAML. If stitch dies but all chunks succeeded, download chunk artifacts (`chunk-<i>-<run_id>`) and stitch locally (concat `-c copy` → voice+bed mix with `-t <voice_dur>` cap → mux `-shortest`).
- **Fish 403 scope / Gemini 429:** automatic edge-tts fallback — never upgrade plans or enable billing.
- **Gates fail in prepare:** read the gate kind — `CAMIN` under-floor = radius↑ + low `el` (raise subject center instead); `ROBLOX unknown face` = bad face spec (use raw `Eyes+Mouth[+Decal]` combo); `CAMFACE` = camera <0.5m from a head in view.
- **Download aborts:** retry `gh run download` (network is flaky on Android).

On success: download (`gh run download <id> --name <video>-<ver>-full --dir out/<dir>`), ffprobe verify (1080×1920, 30fps, expected frames, AAC), frame-audit (§11), deliver in chat.

## 5. Script & story rules

- First-person POV when specified: narrator verbs stay first-person ("Naan ... izhudhen/kathinen/paathen"); Kadhir may act in third person. Hook formula: Subject + Stakes + Simple + Super-clear (Kallaway 4 S's); open/close loops; **hold the biggest reveal for the final 3–5s**; no twist-spoiler visuals in the hook (e.g. face-mark opacity 0 in hook beat, faint ≤0.2 in price beat, full only at twist).
- Tighten the middle: one temptation beat, no repetitive dialogue. Boarding/location continuity: bus pulls up → door opens → cut INSIDE (seats/foggy glass/strip light) → seated after, never standing in the shelter again. Twist: POV through wet glass to the mark (glow + bass boom), cut back to seated companion confused/unsettled (serious faces, no smile/blush decals that contradict the line), lights dim, hold ≥1.5s on the final chill line.
- Engagement: indirect only (debate prompts, friend callouts, replay clues, Part-2 teasers) — never "like/comment/subscribe".
- Every video is new: new rule, names, cast twist, places/theme seed. Never re-skin a previous concept by renaming; vary the antagonist/entity per story.
- Characters: Krishnan (`kid`, purple hoodie), Kulla Kadhir (`leo`, yellow rocket tee/red shorts); vary guests/antagonists per story. Word budget ≈2.2 w/s; beats = sentences, not paragraphs.
- **Storyboard first (screenplay direction):** plan the pictures before cutting shots to words — order: (1) place + blocking per beat, (2) the one picture each line needs, (3) shots per clause/word with subject+face+pose per shot, (4) props that must be in frame. The line decides the face, pose, and framing; a viewer who "sees good animation but understands nothing" means the storyboard failed. Test every beat sound-off.
- **Escalation patterns:** lists of three = one cut per item, each tighter/bigger than the last; when a line names a sign/thing, the next shot IS that thing (sign payoff); a new place/viewpoint at least every beat group in tight cuts (every 5–8s in long-form); genre pacing — horror holds shots/faces longer, action/comedy cut faster.

## 6. Voice, SFX & captions

- **Free only.** Fish connector: `engine:"fish"`, `fishModel:"s3-pro-free"` (NEVER paid `s3-pro`), `fishReferenceId`, secret `FISH_API_KEY`. Gemini free fallback chain → edge-tts. Edge-tts expressive per-clause prosody is mandatory (never flat): per-beat `edgeProsody` `[rate,pitch,vol]` in `voice_meta.json`, modulated per clause for whisper/caps-shouts/quotes/ellipses/gasp/pause. Tags in `voice_text.txt`: `<whisper>...</whisper>`, `<gasp>`, `<short pause>` (stripped from captions). `speed 1.18–1.25`, `pitch 1.0`, never `asetrate`.
- **User-supplied voice:** give one clean copy-paste paragraph (Tamil, tags removed) + per-beat directions. On return: silencedetect (`noise=-42dB:d=0.22`) → DP-align segments↔script units (moves 1u↔1s, 1u↔2–3s, 2–3u↔1s; cost = chars/s deviation vs the recording's own rate) → loudnorm whole track (`I=-15:TP=-1.5:LRA=11`) → remap bed beat-by-beat (trim/loop-extend) → rebuild `mouth.ts` (pure-python RMS replica of `mouth.py`) and `timeline.ts` WORDS from **real segment spans** (whole-beat proportional timing was off up to 1.21s) + CAPS algorithm. Commit voice/bed/mouth/timeline together.
- **SFX:** procedural kinds in `auto_voice.render_sfx_wav`: `rain, thunder, boom, knock, gasp, drip, whoosh, heartbeat, horn, brake` (+ creak/fan_stop). Cues in `voice_meta.json` per beat (`{"sfx":"thunder","offset":4.6,"vol":0.8}`). Every visible action gets its synced sound (grab+thunder, horn+brake on arrival, bass boom on reveal). Levels: bed ≈ −18…−16 dB mean, limiter ceiling ≈ −0.9 dB; narration never drowned; one sound per newly appearing thing, whoosh only on place changes. **Filter-expression traps (v11 crash):** ffmpeg volume expressions must not contain a ternary `:` (breaks option parsing — use `(1-exp(-18*t))` attack shapes instead) and `bandpass=f=` does not eval per-frame (use a static band + volume envelope). Always render-test any new/changed SFX kind locally (`render_sfx_wav('horn', …)`) before dispatching.
- **Captions:** Romanized Tanglish, English loanwords kept English, white bold + black outline, lower-middle safe zone, 1–2 words per chunk (max 4), word timings from real speech segments (above), lip-sync windows beat-fraction based (`cutAt(t)` name+u) — never absolute-second offsets.
- **Music:** comedy-horror twists use a two-act soundtrack — horror drone cuts dead-silent on the trigger, then a pure-Python stdlib copyright-free bouncy groove (marimba/pizzicato) under action SFX.

## 7. Camera directing (Antigravity pro-pack grammar — mandatory)

Source: `library/pro-pack/DIRECTING.md`, `library/pro-pack/lib/blocky/camera.js`. One shot per 3–5 words (~1–1.5s, min 0.6s); unique take names (`hook_1`…) with absolute `at` from `span(beat)` fractions (`t0Of` uses `keys[0].at` for sub-takes). LENS `ECU 32–35° / CU 35° / MCU 40° / MS 48° / FS ~55° / WS 62°`; `settle [0.06,0.28]` on every cut; `push 1.12–1.28` on ~40% of shots; arc/crane/pan so no two adjacent shots share an angle; `KICKS` on impacts, `roll ≤5°` on hits only (never two in a row), `WHIPS`/`FLASHES` at major turns. Storyboard establish→cause→result→reaction→insert; half the shots faceless (props/hands/feet).

- **Clarity:** subject large, centered, identifiable in <1s (thumbnail test); heroes low (`el -6..-10`); prop inserts high (`el 18..36`); ≥1 wide shot per beat group; head radii that don't cramp: standing kid head r≈0.34, Kadhir r≈0.30, body centers raised (kid y0.95 / Kadhir y0.75) instead of widening radius (low cameras go under-floor — gates CAMIN catches it).
- **Moving subjects:** never fixed-`pos:` CU on walkers/runners (they drift out) — MS/MCU wider or path-midpoint subject; sitting subjects use sitting head heights (kid sit head y≈1.12, Kadhir y≈0.85).
- **Smart facing:** zero backs-to-camera (`ry: Math.PI` forbidden); runners/talkers keep faces 3/4 to camera (`ry ±0.35..0.55`); bowed/slump poses + high cameras hide faces — use upright rest pose + low camera for intros.
- **Vehicle-geometry safety:** compute camera position per escape/boarding shot vs the bus travel box (bus length on X, flank z≈11.3, door world x = busX−1.7). Keep cameras south of the flank (z ≤10.9) or outside the body x-range ±0.4m at that moment; side-front azimuths (30–62°) for door shots. Gates don't model custom bus meshes — verify with extracted frames.
- `camera.near = 0.12`.
- **Movement vocabulary (every shot moves):** default slow creep-in 3–10% (`settle`+`push`); punch-in 15%+ on the payoff word (~1 in 10 shots); pull-out reveal ~1 in 10 ("cut back to…"); small pans whose direction flips between shots; arc/crane to vary angle; whip-pan only on place/beat turns; locked-off only as a deliberate choice. Conversations: over-the-shoulder framing (`over: "<listener>"`) + dedicated ~0.5s reaction shots; power/authority figure shot low; papers/screens/signs top-down or square-on inserts; a reach/grab/slap between two people reads from the **profile side** (choose the side away from walls — a lens pushed through a wall lands elsewhere and the readability check flags who blocks whom). Everything the shot names (people + things) stays whole in frame: widen/back off until it fits, never crop a named subject to force a close-up.
- **Measured reference (upstream OG channel, 0.9–3.3M-view shorts):** cuts every 0.8–1.2s sustained (longest shot 2.7s); nearly every shot creeps in 3–10% (1-in-10 punches in 15%+, 1-in-10 pulls out); small pans flip direction between shots; roll 2–9° on ~1/3 of shots; conversations over-the-shoulder; authority/power figure low angle; papers/screens top-down inserts; reactions get their own ~0.5s shot. Match the energy, not the exact numbers — Tamil narration runs ~2–2.2 words/s (their 4 w/s is English), and our horror grammar keeps roll for hits only.
- **Ricks measured grammar (calmer long-form reference, `references/03_CAMERA_GRAMMAR.md`):** average shot ~4s in that style (edit only at place/time/punchline; whip only to hide a staging change); travel between people *on the word* (push-in on speaker, pull-back+arc to next), move length 0.6–1.0s with velocity peak at ~40%; continuous creep/drift 10–40% of frame width/sec. Use for held/calmer beats; horror shorts keep the faster 1–1.5s cadence above.

## 8. Faces, animation & poses

- **Pro face pack (mandatory):** source `/sdcard/Download/roblox-shorts-v3.8.zip` → `template/faces/`; runtime `code/public/pro-pack/faces/` (182 PNGs + catalog); regenerate `code/src/engine/chars/facepack.ts` from `code/` with `python3 src/engine/tools/gen_facepack.py`. Specs: `"identity:emotion"` (classic/wide/sleepy/sharp/cute/brow × 13) or raw `"Eyes+Mouth[+Decal]"` (e.g. `Scared+yellingsad+TearDrop` — use raw when identity+decal combos don't resolve; gates validate via `resolveFace`). `RobloxP.face` + valid `expr` (`REXPR`) both set; faces swap every 0.4–1.5s on cuts/emotional words (`faceAt` helper), listeners get reaction faces, never frozen >2s.
- **Poses:** distinct per beat (tired slouch = rest pose + sleepy face, urgent `grab_latch` wrist-pull, `recoil` alarm, `run`, seated `sitFix`); easing snap/quick/smooth; subtle loops only (no stiff idle bounce); audit grab frames for arm-through-head/torso-blocking (partner face must stay readable or the grip must read clearly).
- **Shape signatures (from `references/04_SHAPE_GUIDE.md`, measured on Ricks Clips):** every character gets a distinct silhouette family (egg/square-jaw/pear/bean/round heads; trapezoid/A-line/barrel torsos) — two neighbours in a shot should not share the same head family. Heads are eggs with jaws, never circles (superellipse 2.0–2.8, h:w 0.97–1.08); outlines are brush-weighted (thick bottom-right ~2× the top edge, never uniform vector lines); brows/eyes tapers carry expression; asymmetry budget ≤3 cues per character (stiff/symmetric characters read as authority). For cut-out style work, follow that guide's measured numbers (line weights as % of head width); for our 3D rigs, apply the principle: distinct silhouette + outfit per character, checked at equal head size in lineups.

### Character models & placement

- **Model specs (consistent cast):** Krishnan = `kid` rig (~1.54 m, purple hoodie; standing head centre y≈1.27, seated y≈1.12; face identities `sleepy`/`sharp`). Kulla Kadhir = `leo` rig (~1.15 m, yellow rocket tee + red shorts; standing head y≈0.92, seated y≈0.85; identities `cute`/`wide`). New characters: define once in `story.json` (preset, scale 0.4–1.4, hex skin/hair/top/pants colours, top kind + ≤6-char text, hair style, wear items) and reuse the identical look in every later video — a recurring cast with fixed outfits/habits is a retention asset. Camera subjects must use each rig's real head/body heights (wrong radii = cramped crops or under-floor cameras).
- **Placement/blocking:** give every character a position mark per beat; blocking carries across beats in a place until a move key changes it. Two standing side-by-side: ≥0.9 m apart (prefer ≥1.2 m for two-shots; tight pair spacing only with 3/4 facing). Contact actions (grab, lean, sit) need partners within reach (~0.65 m for a wrist-grab) and the contact pose to match (`grab_latch`, sit `sitFix` on the cushion top y≈0.53). Feet grounded at y=0 (gates FLOOR); nobody floats, sinks, or stands inside furniture/props.
- **Facing:** default smart facing — leave unset and turn talker+listener three-quarters to each other with faces still to camera; explicit facing only when the story demands it (looking out a window, exiting a door). Walk/run paths are lerped marks with matching stride — never teleport a character between beats.
- **Extras/crowd:** background people at clear marks outside hero sightlines (world-beat crowd pattern), frozen reactions acceptable; never hand-place extras inside a camera subject cone or on top of props.

## 9. Sets, props, bus & interior (all self-generated)

Build every model procedurally in `set.tsx` (Three.js geometry + canvas textures) — never rely only on reference files. Proven inventory: shelter (dripping-eave roof, glass back, flicker tube, timetable, route-sign pole, bin), bench (cast-iron legs/armrests, bolt heads, slat back, puddle + face-mark texture composed via `drawFacePack`), **bus** (length on travel axis X, front −X, warm-lit windows both sides, windshield+wipers, canvas destination board, mirrors, bumpers, hubbed wheels, tail lights, sliding door `dx = door*0.55`, headlights = disc + rim + additive glow sprite + volumetric cone + 2 aimed SpotLights with an added target object), **interior** (seat+headrests, foggy streaked glass via canvas destination-out drips, dimmable ceiling strip light, grab poles; drop seat back during twist POV for the sightline), rain (thin 0.008 bars, 0.22 rad slant, layered opacity + ground ripples + seat splash rings).

## 10. Lighting

- `FaceKey` fill is load-bearing: lookup by current take (`setupAt(t).shot`), placed camera-side of the subject, intensity ~3.0–3.4, distance 5, decay ~1.6. Beat-name lookup silently disables it (the v7 black-face bug).
- Shelter point ~2.8 / spot ~2.6 (sign/bench hotspots blow out above that); thunder/flicker lights only on their beats; warm bus headlights vs blue night is the contrast axis; callback dimming = interior strip 1→0.45 across the beat. Sky note: engine `rbxnight` sky reads bright dusk-blue in wides — shared look across videos, accept as overcast dusk (don't fork the global look for one video).
- **Light tiers & checks (from `references/08_PREMIUM_LIGHT.md`):** Lite = premium light+colour only (whole-frame sun shadows, darker mids, soft roll-off, no milky glow, colours don't burn); Full adds per-frame sun-following face shading. Principles that transfer to our rigs: shadows must cover the whole frame (reference ~23% of frame in shade vs 8% for character-only shadow boxes — the lit middle is the stage, bottom of frame falls into shade); only real lights glow (selective bloom — no white halo on merely-bright surfaces, sign text stays readable, brick stays brick-red); face shade must follow the sun relative to camera every frame (a painted crescent looks fake in motion) and be warm-grey, never purple. After every light change: compare ~20 frames vs reference (day and sunset separately), check close-ups, crowds (purple halves = AO on faces), left-facing characters (shading missing = mirrored-copy bug), signs (readable?), sidewalks (blown white?) — and render the same shot before/after side by side.

## 11. QA gate, frame audit & error-correction patches

Gates are necessary, not sufficient (they check subject points, miss voids/drift/darkness). Before "done":
1. Extract frames from the **finished MP4**: contact sheet every 2–3s + full-res at every suspect timestamp + splice seams. Actually look at them.
2. Score the 9 aspects per scene: framing/headroom · face visibility · animation liveliness · props/sound-off clarity · lighting/bloom · camera pacing · background/geometry integrity · audio/SFX sync · continuity/technical (ffprobe 1080×1920/30fps/exact frames/AAC).
3. Run detectors: `blackdetect=d=0.25:pix_th=0.08`, `freezedetect`, per-second luma (`signalstats` YAVG) — clean detectors ≠ clean visuals; near-black voids (luma 33–48) are framing defects.
4. List every defect with timestamp (judge mode: what would a harsh reviewer pause on?). Fix via error-correction patches only (≤200-frame ranges, `patch.yml`), keep verified-good segments untouched, re-audit fixed frames + seams, repeat until clean. If the user asks "full render after this patch": finish patch → assemble patched safety version → full render → audit → patches. Deliver only verified-clean cuts, in chat.
5. **Never disable gates/checks or edit the engine to force a render through** — change the story, shot, or subject instead. **Say what you checked:** frame audits verify stills, not motion or sound — report exactly which timestamps/frames were verified vs what still needs a watch-with-sound check (e.g. perceived lip-sync).

## 12. GitHub Actions reference

- `render.yml` (full): `prepare` (auto_voice if no prebaked `voice.mp3`+`bed.mp3`, gates, TOTAL=ceil(VOICE_END×30), bundle) → `render` matrix chunks (6 full / 4 preview, **timeout 180m**, per-chunk ffprobe frame verify) → `stitch` (**timeout 30m**: concat copy, voice+bed mix, sheet, artifact `<video>-<ver>-full`).
- `patch.yml`: matrix over frame-range strings, silent renders, timeout 60m, artifacts `patch-<video>-<range>-<run_id>`.
- Push workflow-file changes separately if scope is missing; `[skip ci]` on fix commits to avoid duplicate runs; one active intended run at a time.
- Local stitch fallback (stitch died, chunks fine): download `chunk-<i>-<run_id>` artifacts → concat list `-c copy` → mix voice+bed (`amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95`, **always cap with `-t <voice_dur>`** — apad+longest is infinite) → mux `-c copy -shortest -movflags +faststart` → ffprobe verify frame sum.

## 13. Checklists

**Concept lock:** ☐ 3 concepts presented, user picked/tweaked ☐ POV/duration/characters locked ☐ script + voice cues + SFX + camera/lighting plan in `story.json`.
**Pre-render:** ☐ gates PASS hard=0 ☐ no twist spoiler in hook ☐ first-person (if specified) ☐ captions 1–2 words, safe zone ☐ bus/vehicle cameras computed clear ☐ only one active run.
**Pre-delivery:** ☐ ffprobe specs ☐ frame audit all flagged timestamps + seams ☐ detectors clean ☐ duration within cap ☐ video posted in chat + `/sdcard/Download/` ☐ report lists fixes + any accepted minors honestly.

## 14. Android execution notes

Android (AntiGem Linux), no sudo; prefer GitHub Actions for heavy renders; local ffmpeg work (stitch/QA) is fine; pip installs may fail (numpy build) — avoid local TTS/whisper deps, use CI or pure-python fallbacks; long jobs run in background with 5-min checks; never store secrets in code/memory files.

## 15. Source references in this kit

- `references/HANDSFREE_TANGLISH_PIPELINE.md` (locked baseline), `references/roblox/R1–R7`, `references/06_CHECKS.md`
- `code/src/engine/tools/auto_voice.py` (+ horn/brake SFX), `mouth.py`, `gen_facepack.py`; `code/src/engine/chars/facepack.ts`
- `.github/workflows/render.yml`, `.github/workflows/patch.yml`
- `library/pro-pack/DIRECTING.md`, `library/pro-pack/lib/blocky/camera.js`, `library/pro-pack/faces/catalog.json`
- AntiGem memory: `~/.antigem/memory/projects/projects-3808ef38/video-script-workflow.md`

## 16. Two-Stage Audio-First ElevenLabs Pipeline (MAIN DEFAULT, locked 2026-12-24)

Supersedes TTS-first flow for episodes. Full rule: kit-root `workflow.md`.
- **No built-in TTS for masters.** Voice = user-uploaded `audio/vo_tamil.mp3` (+ `[T1]..[Tn]` timestamps) only. Free-TTS renders only when user explicitly asks for a labelled draft.
- **Stage 0:** install/check ffmpeg/ffprobe, python3+Pillow+numpy, Noto Sans Tamil Bold → `assets/fonts/`; record actual results, never fabricate logs.
- **Stage 1:** reusable folders `assets/midnight_tea_kadai/{env,props,characters,overlays}`, `audio/`, `renders/qa/`; build procedural assets once; emit `renders/qa/stage1_qa_sheet.png`.
- **HARD GATE:** after Stage 1 QA sheet, STOP and ask for `vo_tamil.mp3` + timestamps. No Stage 2 render until audio is present.
- **Stage 2:** `sequence_duration = len(vo_tamil.mp3) + 2.0s` (ffprobe); camera near 0.03m, EV -1.2 locked; word-for-word caption sync to the uploaded VO; SFX mix per cue; automated QA with ACTUAL measured values; export `renders/midnight_tea_kadai_part1.mp4` + stage2 contact sheet; embed in chat + copy to `/sdcard/Download/`.
