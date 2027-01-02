---
name: santhosh-roblox-tanglish-video-skill
description: Santhosh Roblox Tanglish Video Skill — unified, flawless 3-Step production skill for OpenCode and Claude Code to build viral 9:16 Roblox Tamil/Tanglish animated shorts (Remotion + Three.js + Disney-12/anim.ts + 182-PNG Pro Face Pack + 382 Roblox HD Faces + IK leg-switch running + Pleasing D-minor Horror Score & SFX + ElevenLabs Audio-First Sync + ACES/EV lighting + 2-render CI ceiling + -c:v copy audio mastering).
---

# Santhosh Roblox Tanglish Video Skill (Unified OpenCode + Claude Code Pipeline)

Repository: `https://github.com/ashasan555/Roblox-231` (public = unlimited free GitHub Actions minutes).  
Engine: Remotion + Three.js in `code/`. Local workspace: `animated-shorts-work/animated-shorts-kit/`.

---

## 0. Non-Negotiable Core Rules (Merged from Antigravity `07–09` + OpenCode `10–13`)

- **Role Split (OpenCode First · Antigravity Single-Blow QA):**
  - **OpenCode builds first:** script concepts -> ElevenLabs script handoff -> self-authored multi-part props (`set.tsx`) -> Disney-12 animations (`stage.ts`) -> viral camera takes (`takes.ts`) -> `timeline.ts` / `mouth.ts` / `gates.ts` -> direct CI render & monitoring.
  - **Antigravity handles post-render perfection:** single-blow full error diagnosis, targeted camera/prop/animation/caption repairs, and skill upgrades.
- **STRICT 2-RENDER MAXIMUM WORKFLOW (Zero Wasted Runs!):**
  - Every video MUST finish in **at most 2 cloud renders total**:
    1. **Render #1 (`render.yml`, `chunks=6`, `size=full`, `look=lite`):** Dispatched ONLY after passing all pre-flight Python math/geometry checks (`0` occluded cameras/props, `|ry-az| <= 50°`, `8–14 m` hero lane), verbatim audio check, and `gates.ts` (`PASS hard=0`). **100% shippable if 0 defects found!**
    2. **Render #2 (FINAL Consolidated Pass — ONLY if needed):** Fix EVERY visual, audio, caption, prop, animation, and camera defect found across the ENTIRE Render #1 `1.5 s` contact sheet + `qa_audio.mp3` in **one single consolidated commit** (`patch.yml` if isolated `<=200`-frame windows; clean `render.yml` if global/caption/sky). Never drip 1 bug per patch run!
- **3-Step Contract (Strict Order):**
  1. **Step 1 — Script & Concept Lock:** Pitch/draft and **show the full script** to the user first; lock choice before any rendering.
  2. **Step 2 — ElevenLabs Audio-Tagged Script Handoff + Think-First Full Build & Dispatch (`Render #1`):** ALWAYS output the copy-paste Tamil VO script **with inline ElevenLabs v3/v4 `[audio tags]`** first (wait for `vo_tamil.mp3` if user VO), run the **Pre-Flight Think-Check** (`solveFit` geometry math, landmark spacing `8–14 m`, Disney-12, multi-part props, dark-ink Face Pack, verbatim `WORDS`, `gates.ts` `hard=0`), commit ALL files together (`timeline.ts`, `mouth.ts`, `voice.mp3`, `bed.mp3`, `VERSION` single-line clean), and trigger **6 chunks** (`chunks=6`, NEVER `18–20` chunks!).
  3. **Step 3 — Full-Timeline Audit & Single-Blow Finish (`Render #2` max):** Watch `gh run view` until complete, inspect the **ENTIRE `1.5 s` contact sheet + cut stills + `qa_audio.mp3` listening check** (NEVER rely on 4 sample PNGs!), fix all remaining issues in **1 consolidated final pass** if any exist, then deliver **both the finished MP4 (`/sdcard/Download/` + chat embed) and verified contact sheet**.
- **100% Free Only:** Zero paid cloud plans, paid TTS tiers (`s3-pro` forbidden; `s3-pro-free` or Gemini free fallback → expressive `edge-tts`), or paid assets. Secrets stay only in GitHub Actions Secrets (`GEMINI_API_KEY`, `FISH_API_KEY`) — never commit keys; rotate any exposed key.
- **No Previews:** Always skip `540×960` / `10s` previews and go straight to full **`1080×1920`, `30 fps`**.
- **Language:** Always reply/explain to the user in **English** (even if they speak Tamil). Video speech = **vernacular colloquial Tamil** (never formal/bookish *thūya* Tamil); on-screen captions = **Romanized Tanglish** keeping common English words in English; in-world physical notes/plaques = **Noto Sans Tamil Bold** PNG (`1024×700`).
- **Recurring Cast & Antagonist Variety:**
  - **`Krishnan`** = purple-hoodie rig (`kid`, ~`1.54 m`, standing head `y≈1.27`, seated `y≈1.12`, face identities `sleepy`/`sharp`).
  - **`Kulla Kadhir`** = small yellow rocket-tee / red shorts rig (`leo`, ~`1.15 m`, standing head `y≈0.92`, seated `y≈0.85`, face identities `cute`/`wide`).
  - Bring in **supporting characters** (Maya, Sam, Nina, Watchman, Tea Master, etc.) with distinct outfits/silhouettes.
  - **Vary ghosts/antagonists per story** — never repeat the exact same faceless trope.
- **Subtle Indirect Engagement (Zero Begging):** Never say *"like, comment, subscribe"*. Close with debate questions, relatable friend callouts, hidden visual replay clues (`DOSA #3`), or Part-2 teasers (`BIRIYANI PEI?`).

---

## 1. STEP 1 — Script Generation & Concept Lock (Show First, Wait for Lock)

1. When brainstorming, present **3–5 distinct concepts** spanning varied genres/emotions (**Comedy, Wholesome, Crush/Relatable, Mystery, Horror, Weird Town Rule**). Each pitch includes:
   - **Rule (`≤12` words)** opening naturally (`"Intha oorula..."`, `"Intha ulagathula..."`, `"Intha idathula..."` — NEVER `"in this oorla"`).
   - **Stakes / price**, **relatable/weak hero**, **one-picture late twist** held until the final `3–5 s`, cast list, POV (default first-person `"Naan Krishnan"`), and target runtime (`42–48 s`, `<55 s` tight cap unless a longer Part-1 episode is requested).
2. **Retention Architecture (`@KallawayMarketing` 4 S's + `@Seo.Bros` Open/Close Loops + YouTube Analytics):**
   - **First 3 s (`4 S's` + Title Prop, Zero Cliché Banners):** Open Frame `0` directly on the exact hook object named in the narration/title (e.g., plane peeking inside a hoodie pocket seam). Use tight action + short, crisp synchronized captions — **NEVER render cliché `"1 WEIRD RULE IN THIS TOWN!"` `HOOK_BANNER` pills** (omit `HOOK_BANNER` in `timeline.ts`).
   - **Open & Close Loop Chain + 44 s False-Safety Flip:** Support `55–90+ s` rich storytelling (beats `46–48 s` drop-off!) by chaining loops: every answered question immediately triggers a sharper *"Wait, what?!"* anomaly. Plant a **False-Safety Win around `42–45 s`** right before flipping back into peak dread!
   - **Tamil Cinema Horror-Comedy Rhythm:** Combine *Santhanam*-style sarcastic counter-punching, *Vadivelu*-style arrogant-coward instant U-turns & ghost bargaining, and *Yogi Babu*-style mundane priority clashes (e.g. worrying about ruined biryani).
   - **Mobile Packaging & Loop Ending:** Output a front-loaded `<=48`-char mobile title + `3–4` focused hashtags (`#tamilhorror #tamilcomedy #robloxtamil #horrorshorts`). End `0.2–0.4 s` after the last word (grammatically looping into Frame `0`), preferring a self-contained twist unless an episode explicitly asks for Part 1/2.
3. **Show the Full Script & Storyboard Plan (`script.txt` + `story.json`):** Present both Romanized Tanglish and spoken Tamil beats clearly to the user and **stop/wait for the user's pick or tweaks** (unless the user explicitly says *"pick yourself"*).

---

## 2. STEP 2 — ElevenLabs Script + Premium 3D Build & Direct Full Render

### A. ElevenLabs Audio-Tagged Copy-Paste Script & Audio-First Timing (Default Master Mode)
1. **ALWAYS Output the ElevenLabs Script WITH Inline Audio Tags BEFORE rendering:** Print **one copy-paste colloquial Tamil narration block containing inline ElevenLabs v3/v4 Audio Tags** in lowercase square brackets (`[deadpan]`, `[cheerfully]`, `[sarcastic]`, `[light chuckle]`, `[whispers]`, `[nervous]`, `[sad]`, `[sighs]`, `[gasps]`, `[warmly]`, `[happily]`, `[laughs]`, `[pauses]`, `[excited]`) placed directly at each emotional, tonal, or pacing shift—paired with natural punctuation (`...`, `—`)—unless the user explicitly requests a tagless version for older v2 models. Use this every single time so the user can paste it straight into ElevenLabs v3/v4 to generate `audio/vo_tamil.mp3`.
   - *Hard Gate:* Wait for the user's uploaded `vo_tamil.mp3` (+ timestamps if provided) before launching the Stage-2 master render — **unless** the user explicitly asks for an autonomous free-TTS draft (`auto_voice.py` using Gemini 3.8 Flash TTS `Charon`/`Puck` with `speechMetadata.style` + `<whisper>/<gasp>/<short pause>` → `edge-tts` expressive per-clause fallback).
2. **Lock Timeline to Real Voice Duration (Zero Drift):**
   - Measure `len(vo_tamil.mp3)` with `ffprobe`; set **`sequence_duration = len(vo_tamil.mp3) + 2.0 s`** (for ending hold/fade). Never `atempo`-stretch a user's voice!
   - Detect pauses via `ffmpeg silencedetect=noise=-35dB:d=0.14` + ASR / **actual audio listening** to verify EVERY spoken word verbatim (`WORDS` in `timeline.ts` must NEVER paraphrase or omit spoken words like *"paal oru mani neramaa kothikkudhu"*!). Normalize raw `voice.mp3` (`ffmpeg -af loudnorm=I=-16:TP=-1.5:LRA=11`) BEFORE `mouth.ts` / render so dialogue sits cleanly at `-16..-15 dB` over `-18 dB` SFX/bed. Use pure-Python `array`/`math` RMS fallback for `mouth.ts` if `numpy` is unavailable on Termux.
   - If user-provided timestamps conflict with actual file duration, surface the measured bounds and align cleanly to actual audio content.

### B. Premium Animation, Bone-Mapped Locomotion, PBR Textural Depth & Pro Face Pack
- **Mute-Proof Animation Framework (`code/src/engine/chars/anim_framework.ts` + `roblox.tsx` + `anim.ts`):**
  1. **Use `locomotion(dist, active, mode)` & `anim_framework.ts` Beats:** Never write raw `stride` without `walk`! Import `locomotion` (`'walk' | 'run' | 'sprint' | 'backpedal'`), **`scareBeat`**, **`cowardHideBeat`**, **`mockPointBeat`**, **`pressActionBeat`**, **`throwActionBeat`**, **`glanceThreatBeat`**, and **`MUTE_FACES`** from `../../engine/chars/anim_framework` so every run automatically switches legs (`walk = ±dist / stepLen`) and every scare, mock, hide, press, and throw reads clearly **even with sound OFF** (never idle background hand-waving!).
  2. **Disney's 12 Principles (`anim.ts`):** Anticipation crouches (`drop: 0.22–0.35`, `ease: 'quick'`), expressive `armL`/`armR` snap overshoot (`ease: 'snap'`), `2–4` frame torso-to-head follow-through lag, panic chest heave (`loop: 'breathe_panic'`), backward terror glances (`head: [0, -60, 0]`), and secondary steam/pendulum/flame/ripple motion driven by one global **`worldTimeScale`** (`0` on freeze beats).
  3. **Custom Movement & Rig Extension:** Whenever a story introduces a new creature or bespoke action not already in `anim.ts`, author custom multi-bone joint hierarchies and bespoke keyframe/IK motion tracks directly in `anim.ts`/`set.tsx`.
- **382 Roblox HD Faces + 182-PNG Pro Face Pack (`code/public/pro-pack/hd/` & `faces/`, catalog in `references/HD_FACES_CATALOG.md`):**
  - Generate/sync `facepack.ts` via `python3 code/src/engine/tools/gen_facepack.py`.
  - **Prefer Expressive `hd:<slug>` Faces for Varied Beat-by-Beat Emotions:** Use authentic HD Roblox faces (`hd:fearless`, `hd:happy_d_face`, `hd:suspicious`, `hd:nervous`, `hd:anime_surprise`, `hd:aghast`, `hd:sweat_it_out`, `hd:zomg`, `hd:anguished`, `hd:classic_scared_noob`, `hd:uh_oh`, `hd:joyous_surprise`, `hd:thinking`, `hd:shocked`, `hd:overjoyed_smile`, `hd:friendly_smile`, `hd:super_happy_joy`, `hd:frightful`, `hd:smug`, etc. — see `references/HD_FACES_CATALOG.md` for all 382 slugs) OR Pro Pack modular specs (`wide`, `brow`, `sharp`, `sleepy`, `cute`; **NEVER `classic:calm`** white-eye placeholder!).
  - **CRITICAL VARIETY RULE:** NEVER lock a character on `'wide:worried'` across an entire video! Swap expressions every **`0.4–1.8 s`** to match each spoken beat (determination -> suspicion -> shock -> sweat -> panic -> relief -> joy), call `preloadHdFaces([...])` at module scope in `stage.ts` for any custom `hd:` slugs, and set **`blink: false`** on shock/terror/`hd:` peak frames.
- **Self-Authored Custom Objects & PBR Textural Depth (`set.tsx`):**
  - **Generate Any Missing Object Procedurally:** Never limit scripts to existing resource-pack props—author any needed custom 3D object procedurally in Three.js (`Padlock`, cracked `Watch315`, rolling shutter slats, keys, stone stalkers, lanterns) with multi-part silhouettes (brackets, cages, beveled shafts, caps, halos).
  - **Mandatory PBR Textural Depth (`CanvasTexture` `map` + `bumpMap` + `roughnessMap`):** Never leave hero props, roads, walls, or foliage as flat uniform untextured color boxes—paint procedural grain/weathering/rust/plaster/asphalt/wood-plank/fabric/stone-crack `CanvasTexture` maps (`anisotropy=8`) with `bumpScale` & `roughnessMap` contrast so lights, rain wet speculars, and Golden Hour rays catch surface micro-detail for a film-grade look.
  - **Landmark Spacing (`>= 8–14 m`):** Never place destination fences/gates/doors only `2–3 m` from the starting landmark! Leave **`8–14 m`** of open, unobstructed lane between primary encounter zones, keep streetlamps/trees on outer kerbs (`z <= 7.6` or `z >= 14.5`) clear of camera & sprint corridors, and hide full lower legs (`thigh`+`shin`+`foot`) when `noFeet: true`.
- **Placement & Blocking:** Standing partners ≥`0.9–1.2 m` apart; grounded feet at `y=0` (`sitFix` on cushions `y≈0.53`); `walk`/`run` smoothly lerped with matching `stride`. Check tight grab poses so arms never pass through heads.

### C. Viral Roblox Camera Directing, 3D Continuity & Mandatory Geometry Math
- **Viral Roblox Shorts Camera Grammar (`engine/camera/camera.ts`):**
  - **Multi-Key Continuous Moves Inside `Take.keys` (Never Flat Static Holds!):** Chain 2+ `K(...)` keys inside hero `Take` objects using `move: 'arc' | 'dolly' | 'pullpush' | 'whip' | 'pan'`:
    - **`move: 'dolly'`** (`dur: 0.8–1.5`) tracking right ahead of/beside a sprinting character down long `8–14 m` streets.
    - **`move: 'arc'`** (`az` orbit `±25–65°`, `crane: ±6–10°`) wrapping hero reveals (hovering veshti, boiling kettle, cornered reactions).
    - **`move: 'pullpush'`** (`bump: 0.35–0.60`) viral breath-in pull before snapping onto a shock twist.
    - **`move: 'whip'`** (`dur: 0.25–0.35, blur: 9`) linking gaze -> reveal -> reaction smoothly without disorienting static cuts.
  - **Pacing, Callbacks & Tight Shock/Reveal Framing (`0–3 s` + Climax):** On sequel/callback openings, **lead with a wide world-revealing shot (`WS`)** establishing the landmark you just named (*"when you say Tea Kadai, show the Tea Kadai"*), then tighten cleanly. **On every shock reaction & twist reveal (`watch`, `key`, ghost freeze, horrified face), push smoothly into a tight `CU`/`ECU`** (`fov: 24–32`, `push: 1.24–1.40`) — never leave reveals in distant medium shots. Switch angle/scale/FOV (`24°..56°`) every **`1.0–1.5 s`**; add `settle: [0.06, 0.24]`, `KICKS`, and `roll: ±4–5°` on impact/scare peaks only (never consecutive tilted shots).
  - **ZERO backs-to-camera & `ROBLOX(f)` Target Rule:** Verify mathematically `|ry - az| <= 50°` for hero shots so characters never face away from camera. NEVER write `'char:kid'`/`'arms:kid'` in `takes.ts` unless `stage(f).people` is populated — Roblox scenes use `ROBLOX(f)`, so target explicit synchronized `pos:x,y,z,r` anchors (moving multi-key anchors along sprint curves!). Tall `shadow` head CUs target **`y=1.62–1.88, r=0.58–0.68`**. Macro latch/watch/prop ECUs move characters clear so hair/legs never occlude props.
- **Continuity & Worldbuilding Rules:**
  - **Real 3D space behind every opened door:** Never leave a blank panel behind an opened door—render the real hallway, porch, staircase, yard, or street.
  - **Weather & climate continuity:** Rain (`0.008` bars, `0.22 rad` slant, puddles/ripples, zero rain inside roofs/awnings!), mist, sky, and wet speculars must stay consistent across connected interior, doorway, and exterior cuts.
  - **Fresh streets & zone isolation:** Remove `Suburb` completely (`LaneRows` + ground) on isolated alley/forest episodes so stray suburban houses/fences never leak into forest/gate frames (toggle zones cleanly on whip pans). Vary camera angles, sidewalks, alleys, and props on reused streets.
- **Mandatory Pre-Push Math Check (Prevents `9+` Waste Patch Loops!):**
  Compute exact camera coordinates using the engine's actual `basis()` + `solveFit` (`d = r / (hw * tan(fov/2) * 9/16)`) in Python against ALL room walls (`z >= 20.0` closing walls), vehicle travel boxes (bus flank/headlights), stall counters/posts, trees/bushes (`-Z` key cutout regions), and `night sky_3am` far-plane (`renderOrder` + sky-strip luminance `<0.18`). Verify **`0` cameras out-of-bounds or occluded**.

### D. Captions, Fonts, Lighting & Loud Multi-Layer SFX
- **Fonts & Captions (No Tofu Boxes & Zero `PIL` Vowel Scrambling!):** Bundle **Montserrat ExtraBold** (Tanglish captions: white bold + dark outline, safe zone `Y 72–78%`, 1–2 words/chunk max 4, `0` consecutive dupes) and **Noto Sans Tamil Bold**. Because Termux `PIL` lacks `libraqm`/HarfBuzz (corrupting Tamil vowel glyphs), ALWAYS render in-world Tamil notes/signs directly inside Chromium `CanvasTexture` (`Video.tsx` preloads `'Noto Sans Tamil'` before frame 0!) sized generously inside borders (`78px / 68px` centered on `1024×700`, safe margin >=`45 px`), captionless over the final `>= 2.0 s` note hold.
- **Rain & Lens Clarity:** Keep rain bars delicate (`0.004` width, opacity `0.24–0.36`) and exclude awning footprints so thick rain streaks never slice dials or faces.
- **Lighting & ACES Look:** Exposure **`EV -1.2`**, `camera.near = 0.03–0.12`. `FaceKey` lookup MUST use current take name (`setupAt(t).shot`, never beat name!). Cap spot/porch lights (`2.2–2.8`) to prevent white bloom/hotspot blowouts; add cool rim lights behind dark `shadow` rigs; use procedural `CanvasTexture` surfaces + quadratic-Bezier pours + micro-splashes on hero props/food.
- **Voice & Audio Mix, Scary Score, Tension Risers & `-c:v copy` Remux:**
  - **20 ms Island + Micro-Slice Verification:** Measure speech islands (`-35 dB`), listen directly to short 2–8 s micro-slices to map EVERY word timestamp verbatim in `timeline.ts`, build pause-safe `CAPS` (`gap <= 0.14 s` max, never bridging pauses), and verify synced captions on finished renders with exact `-ss <timestamp>` frame extracts (never only `1.5 s` grid midpoints).
  - **Pleasing Original Horror Tune + Action/Shock SFX (`bed.mp3`):** Never use flat sine drones or harsh dissonant buzzing (avoid sustained minor-second `D3`+`D#3` collisions, harsh `55|120 ms` comb echo, or screeching static risers!). Compose a **genuinely pleasing, original non-copyright dark D-harmonic-minor horror tune** using warm felt-piano / music-box ostinatos (`Dm -> Bb -> Gm -> A`) + deep consonant cello pads (`lowpass=f=3600`, lush cathedral echo `41|73|113 ms`) + smooth chase tympani thuds (`52 Hz`), shifting smoothly into **uplifting D-Major (`D -> G -> A -> D`)** on Golden Hour dawn endings! Layer **warm chord-swell tension risers**, **punchy shock stings + sub-booms** (`48 Hz` + `hit.wav`), **per-action story SFX**, and **dead-silent time-freeze cutouts** (`tape_stop`). Master `bed.mp3` (`-16..-13 dB`), mix over `voice.mp3` using `sidechaincompress=threshold=0.04:ratio=3.5:attack=15:release=180` + `alimiter=limit=0.95` (ffmpeg expressions free of `:` ternary syntax!), listen to 3+ mix slices by ear (`opening`, `climax`, `ending`), and commit updated `bed.mp3` with `[skip ci]`.
  - **Zero Re-Render Audio Upgrades:** Once visuals & captions pass, NEVER waste a 40-min CI video render for music/SFX tweaks—apply `-c:v copy` lossless remux in ~2 seconds locally and keep `[skip ci]` synced in git.

### E. Pre-Flight Gates & Cloud Dispatch
```bash
cd code/
python3 src/engine/tools/hooks_audit.py src/videos/<id>/set.tsx   # must print OK (React #300 hook-order guard)
VIDEO=<id> ./node_modules/.bin/tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts
```
Must print **`GATES: PASS hard=0`**. Check `gh run list` and cancel duplicate queued runs, commit all Stage-2 files **including real `timeline.ts`, `mouth.ts`, `audio.ts`, `voice.mp3`, and `bed.mp3`** (critical so `patch.yml` stays 100% frame-aligned!), push, and launch direct full render:
```bash
gh workflow run render.yml --ref main -f video=<id> -f size=full -f look=lite -f chunks=6
```
*(Workflow timeouts: `render` chunks `180m`, `stitch` `30m`, `patch` `60m`.)*

---

## 3. STEP 3 — Continuous Verification, Auto-Retry Patch Loop & Final Delivery

1. **Active 5-Minute Monitor Loop (Until Complete):**
   - Check status every 5 minutes (`gh run view <run_id>` or scheduled wakeups on Android).
   - If any chunk/prepare/stitch fails: read `gh run view <id> --log-failed` + job annotations → diagnose exact error → minimal fix + re-run `gates.ts` → commit `[skip ci]` → re-trigger cleanly (or if `stitch` timed out after all chunks passed, download `chunk-*` artifacts and stitch locally with `ffmpeg -c copy` + `-t <voice_dur>` capped audio mix).
2. **Download & Run Automated Signal Detectors (`ffprobe` + `ffmpeg`):**
   - Verify **`1080×1920`, `30 fps`, H.264, valid AAC**, exact frame count (`duration` matches `len(vo)+2.0s` within `<0.05 s`).
   - Run `blackdetect=d=0.25:pix_th=0.08`, `freezedetect`, per-second luma (`signalstats` YAVG — catch `33–48` near-black camera-inside-wall voids!), and check duplicate captions = `0`.
   - If audio/captions drift appears, cross-correlate MP4 audio against `voice.mp3` (`lag = 0 ms` proves mux is clean and `WORDS` needs micro-slice re-timing).
3. **Extract & Actually Inspect Frames + Final Mixed Audio (Visual 9-Aspect + Ear Audit):**
   - Extract full `1.5 s` contact sheet (`qa_sheet.jpg`) **plus exact `-ss <ts>` frame stills** right on key spoken words (`eriyudhu`, reveal screams, key/note holds) + extract final audio slices (`opening`, `climax`, `ending`) and **listen end-to-end** (`read_file`). Inspect EVERY panel across:
     1. Framing & headroom · 2. Face visibility & pro-pack expressions · 3. Disney/anim motion · 4. Sound-OFF props/notes/Tamil legibility · 5. ACES lighting/bloom/sky luma · 6. Pacing/cuts · 7. Geometry/no-feet/no-suburb leaks/open-door depth/weather match · 8. Audio/SFX/music punch & caption lock · 9. Continuity/duration.
   - If visuals & captions are 100% clean and only music/SFX need punch, synthesize/master `bed.mp3`, remux locally onto the MP4 with `ffmpeg -c:v copy` (sidechain-ducked `voice.mp3`), verify `volumedetect` (`-15..-13 dB`) + listen by ear, and commit `bed.mp3` `[skip ci]` instead of re-rendering!
4. **Patch-Retry Loop (Repeat Until Zero Defects):**
   - Never waste a full re-render for localized fixes! Group defective frame ranges (`<=200` frames each) and dispatch **`.github/workflows/patch.yml`**:
     ```bash
     gh workflow run patch.yml --ref main -f video=<id> -f ranges='["0-199","804-953"]'
     ```
   - Visually inspect every downloaded patch clip FIRST (`select=eq(n,...)`).
   - Splice cleanly into the master MP4 using **fast `90 kHz` MPEG-TS stream copy** (`ffmpeg -c copy -bsf:v h264_mp4toannexb` or `patch_video.sh` — NEVER slow multi-pass phone re-encode; preserve untouched frames & audio exact!).
   - Extract patched frames + splice seams from the stitched MP4 and inspect again. **Repeat Step 3 until 0 defects remain.**
5. **Final Delivery (Video + Frames):**
   - Copy verified MP4 to **`/sdcard/Download/<name>.mp4`** and save final master in `renders/`.
   - Post **both** in your reply: embedded playable MP4 (`![Final Video](/abs/path/video.mp4)`) **and** verified frame contact sheet (`![QA Frames](/abs/path/qa_sheet.jpg)`), plus honest measured `ffprobe`/detector metrics and a list of all patches applied.

---

## 4. Forensic Audit & Self-Improving Skill Playbook (How to Build, Analyze & Fix Errors)

Whenever building a new short, inspecting a finished render, or executing a single-blow repair (`07–13+`), follow this exact diagnostic & creation method across **Camera**, **Animation**, **Props**, **Lighting/Captions**, and **Audio**, and **append every newly discovered fix back into all `SKILL.md` copies**:

### A. Prop Generation & Management Method (`set.tsx`)
- **How to Generate:** Author procedural multi-part Three.js groups cleanly in `set.tsx` (never bare single primitives, never paid assets). Every hero prop needs a readable silhouette + practical light source:
  - *Streetlights:* Fluted cast-iron base + post on outer kerb (`z <= 7.6` or `z >= 14.5`, NEVER inside the sprint path!) + bracket arm + 4-strut iron cage + conical cap + glowing frosted amber glass cylinder + additive glow halo + wet-floor `pointLight`.
  - *Stoves/Kettles/Food:* Tank + perforated burner + emissive blue ring + orange flame + flanged kettle cylinder + domed lid + knob + angled spout + side C-handle + rising translucent steam spheres.
  - *Keys/Notes/Watches & Morph Transitions:* Beveled metallic torus + shaft + teeth (`metalness >= 0.85` + glint `pointLight`); `CanvasTexture` watch dials aligned cleanly to raised wrist world coordinates; `Noto Sans Tamil` parchment notes rendered directly inside Chromium Canvas. When one object breaks/transforms into another (e.g., watch shattering into Key #3), **unmount/hide the broken object (`t < breakT`)** at the exact shatter flash so the emerging prop cleanly replaces it in place.
- **How to Manage:** Keep hero zones spaced **`8–14 m`** apart (`x=0` stall vs `x=-11.5..-12.5` gate); keep `ForestZone`/`LaneRows` walls (`z = 3.8..20.5+`) well outside every camera bounding box; move characters away before floor macro shots so sneakers/hair never occlude props.

### B. Viral Camera & Animation Approach (`takes.ts` + `stage.ts`)
- **Camera Creation:** Never use flat single-key static holds. Use `camera.ts` multi-key `Take.keys`: chain `move: 'dolly'` (sprint tracking), `move: 'arc'` (reveal orbit), `move: 'pullpush'` (twist snap), and `move: 'whip'` (blur link) + `KICKS` + horror `roll` (`<= 5°`, never back-to-back). Enforce `|wrapDeg(ry) - az| <= 50°` and run Python `solveFit` camera bounds checks BEFORE pushing.
- **Animation Creation:** Map **Disney's 12 Principles** onto `evalAnim`: anticipation crouch (`drop: 0.25`) before bursts, `20–26°` sprint lean + hip bob, `ease: 'snap'` arm/jump overshoot, `2–4f` torso-to-head settle lag, backward terror glances mid-run, `blink: false` on terror climaxes, and global `worldTimeScale = 0` on freeze twists.

### C. Forensic Render Inspection & Error-Fix Cookbook
1. **Automate First:** `ffprobe` (resolution/fps/duration) -> `blackdetect=d=0.25:pix_th=0.06` -> `freezedetect=n=-60dB:d=3.0` -> `volumedetect` (`mean_volume -16..-14 dB`).
2. **Inspect Every Frame & Audio Track Visually/Aurally:** Render a `1.5 s` interval contact sheet + full-res close-up stills + extract `qa_audio.mp3` and **listen** end-to-end. Check for pillars behind sprites, tight typography borders, white-eye placeholders, leg protrusion on floating ghosts, and paraphrased caption drift.
3. **Apply Consolidated Single-Blow Repairs:**

| Symptom Found in Audit | Root Cause Check | Exact Fix Pattern |
| :--- | :--- | :--- |
| **Pitch-black shots** | `solveFit` `d = r/(hw*tan(fov/2)*9/16)` pushed camera behind `LaneRows` walls (`z>=17.5`) or tree clusters | Widen `LaneRows` (`z = 3.8..20.5+`), move trees clear of sightline corridor, tighten `r`/`fov`, run Python `basis()` bounds check on every `K(...)` before push |
| **Back-of-head shots** | Character `ry` and camera `az` differ by `> 100°` | Enforce `|wrapDeg(ry) - az| <= 50°` in Python pre-check; swing camera or character eyeline (`atan2(dx, dz)`) toward active partner |
| **White glowing alien eyes / blinked horror reaction** | Used `classic:calm` (`eyes-Normal.png` white `#fff`) or `blink: true` caught a 1-frame shut-eye on climax | Replace ALL `classic:calm` with dark-ink Pro Face Pack specs (`wide`, `brow`, `sharp`, `sleepy`, `cute`) and force `blink: false` on terror/climax beats |
| **Trousers/legs poking out of hovering veshti (`noFeet`)** | Only hid `shin`/`foot`, leaving wide trousers `thigh`+pocket poking through narrow veshti cylinder, or stall post behind skirt | Hide **`rig.thigh[i]` + `shin[i]` + `foot[i]`** when `noFeet: true`, widen skirt cylinder (`0.40..0.44`), shift hover spot `+0.6 m` clear of background posts, add ground spill light |
| **Corrupted Tamil ligatures or clipped margins** | `PIL` rendered PNG without HarfBuzz (`raqm: False`) or `80px` touched border | Render text natively inside Chromium `2D CanvasTexture` with preloaded `'Noto Sans Tamil'` webfont at `78px`/`68px` |
| **Flat static tripod / cramped `2 m` sprint** | Single-key `Take` holds + destination gate placed only `2–4 m` away + streetlamp post placed in sprint path (`z=10.35`) | Space hero landmarks **`8–14 m`** apart, keep streetlamp poles on kerb (`z <= 7.6`), use multi-key `move: 'dolly' | 'arc' | 'pullpush' | 'whip'` + Disney anticipation crouches & `24°` forward sprint lean |
| **Bare cylinder/cone lantern or stove** | Single primitive lacked silhouette/glow cues | Build multi-part assembly (bracket + 4-strut iron cage + conical hood + emissive amber glass + glow halo + wet-floor `pointLight`) |
| **Caption drift or paraphrased words** | Hand-edited `WORDS` omitted phrases vs actual `voice.mp3` | Extract `qa_audio.mp3`, **listen end-to-end**, re-time `WORDS` verbatim via `20 ms` islands + 2–8 s micro-slices, verify with exact `-ss <ts>` caption stills |
| **CI bundle dies in ~2 min on ALL chunks (`Expected ")" but found "]"`, `gates PASS` locally)** | `gates.ts` never imports `set.tsx`, so a JSX syntax typo in `set.tsx` escapes `gates.ts` and only fails Remotion esbuild in CI | **Always run a local `tsx` parse probe on `set.tsx`**: create a temporary 2-line `.ts` file inside `code/` importing `./src/videos/<id>/set`, run `./node_modules/.bin/tsx --tsconfig src/videos/<id>/tsconfig.json _probe.ts`, delete `_probe.ts`, and verify exit `0` before commit/dispatch |
| **Low-angle camera sinks under floor (`CAMIN`) or clips partition/east wall (`OCCL`)** | High `r` (`0.85–0.96`) + `el: -18°` pushes `cam.y < 0.05` (`d ~ 5m`), or `az > 80°` exceeds `x < 7.4` | Raise `anchor.y` (`1.30–1.35`), tighten `r` (`0.46–0.68`) + `fov` (`50–54`), cap low-angle `el` at `-11°..-14°` (`cam.y >= 0.45 m`), and print exact `cam=(x,y,z)` bounds via `camAt(rt)` before pushing |
| **Smiling / goofy face on horror climax (`hd:nowai`, `hd:know_it_all_grin`)** | Trusted face slug name without visually checking `code/public/pro-pack/hd/<slug>.png` | Visually inspect unfamiliar `hd:` PNGs first! Use `hd:crying`, `hd:crybaby`, `hd:aghast`, `hd:not_again`, `hd:d` for terror, `hd:grr`/`hd:drill_sergeant` for shouting, `hd:yum` for food |
| **Ghost/twist spoiled early or lingering flashback props** | Antagonist fades in `8s` early or yesterday's broken glasses stay on tiles during tonight's scene | Keep twist monster **`amt = 0`** until the exact reveal word, show empty door on *"not inside!"*, clear flashback props (`t >= nextT`) and switch `TOD` in **seconds** (`[[14.24,'rbxdayin'],[18.161,'rbxnight']]`) right on cue |
| **1–2 frame torso pan on sharp cut (`world_2 -> world_3`)** | Default `camera.ts` `smooth: 5` (±0.17s) slews between head CU and floor macro prop | Add `smooth: 0` on sharp vertical transitions (head -> floor glasses) and align actor unmount cleanly before the cut |
| **Chunk crash at one exact frame, `gates PASS` but CI render dies (minified React #300 “Rendered fewer hooks”; LensBlur `pre.dispose` errors are just cleanup cascade)** | A time-gated `set.tsx` component calls a hook (`useMemo` etc.) **after** a conditional early `return null`; Remotion scrubs frames in one React tree, so hook count changes at the exact frame the component flips visible↔invisible (dissolve/appear transitions are the danger frames) | **All hooks before ANY conditional return in every FC.** Pre-flight: `python3 src/engine/tools/hooks_audit.py src/videos/<id>/set.tsx` must print `OK` (proven on the 14_P2 chunk-3 crash: `KovilNizhal` useMemo-after-return at the dissolve frame) |
| **Frozen statue running (no leg switch / pogo bounce)** | Passed `stride > 0` without `walk` (`cyc = 0` locks legs mid-step) or added fake `Math.abs(Math.sin(...))` Y-bob | Pass `walk: dist / stepLen` (or `-(dist / stepLen)` for backward sprints) + `stepLen` + `run`, omit fake `bobY` & sprint `drop`, keep `loop: 'breathe_panic'` for scared shivering |
| **Monotonous worried face / missing HD expressions** | Repeated `'wide:worried'` everywhere or added custom `hd:` faces without wiring `resolveFace`, `facePackReady`, `drawFacePack`, and `preloadHdFaces` | Extract/map `hd:<slug>` PNGs (`gen_facepack.py` → `facepack.ts`), call `preloadHdFaces([...])` in `stage.ts`, switch `hd:` faces on every emotional beat with `blink: false` |
| **Old prop lingers during break/transform** | Both old broken prop and newly emerged prop stayed visible overlapping | Mount old prop only while `t < breakT`, trigger an additive flash/ring burst at `breakT`, and spawn the new prop at that exact spot |
| **Irritating buzzing background audio** | Sustained minor-second/tritone beating oscillators, sharp pulse clicks, screechy noise risers, and `55\|120 ms` comb echo | Compose warm dark D-minor felt-piano/music-box ostinato (`Dm→Bb→Gm→A`) + consonant cello pad + `52 Hz` chase thuds + `41\|73\|113 ms` cathedral reverb + D-Major Act-2 finale (`bed.mp3`) |
| **Sky sun / backdrop off-screen in 9:16** | Guessed world coordinates without accounting for vertical FOV (`tanx = tany * 9/16`) | Compute exact `basis(az, el)` NDC projections in Python before placing sky/sun/forest landmarks across `WS`/`MS`/`CU` cuts |
| **Flat drone / buried SFX / no climax punch** | Raw `sine` drone or CI `-9 dB` bed attenuation (`volume=0.35`) buried cues without vocal ducking | Build `bed.mp3` with pleasing D-minor horror piano/cello + chord-swell tension risers + climax shock sting/sub-boom + freeze silence; remux via `-c:v copy` with `sidechaincompress` (`[skip ci]`) |

### D. How OpenCode Must Think (Stop Repeating Past `10–13` Session Mistakes!)
Real audit findings from past `OpenCode` builds (`10–13`, where bugs triggered `5–15` renders/patches):
1. **NEVER Band-Aid Video/Captions on the Phone with FFmpeg:** Trying to hide drifting captions via `delogo` + `libass` overlays caused double captions, serif font fallbacks, reversed BGR colors, and infinite `-loop 1` CPU hangs. **ALWAYS fix `timeline.ts` (`WORDS`), `set.tsx` (`CanvasTexture`), and `takes.ts` cleanly in Remotion source BEFORE cloud rendering!**
2. **NEVER Test Only 4 Single PNG Frames:** Checking just `0010/0026/0043/0108` let pitch-black voids at `00:32`, `00:42`, `00:50`, `01:00` and cropped keys slip into shipped MP4s. ALWAYS generate a **full-timeline `1.5 s` contact sheet** covering 100% of the video + **listen to extracted `qa_audio.mp3`** before declaring done.
3. **NEVER Guess Camera Angles or Prop Coordinates Blindly:** Pushing props into bush spheres (`07..13`), landing `solveFit` behind `LaneRows` South walls (`z=13.3/17.5`), placing lamps in the sprint lane (`z=10.35`), or aiming cameras at backs of heads (`|ry - az| > 90°`) happens whenever geometry isn't verified first. Run Python `solveFit` bounds + ray/pole/tree clearance math before EVERY push.
4. **NEVER Split into 18–20 Chunks or Forget Files:** Always use `chunks=6` for full `render.yml`; always commit **real** `timeline.ts`, `mouth.ts`, `voice.mp3`, `bed.mp3`, and trimmed `VERSION` BEFORE triggering CI, and verify delivered MP4 matches your latest commit (`HEAD`).
5. **Think in "One Pass Complete" (`Max 2 Renders`):** Before pressing dispatch on Render #1, ask: *"Did I check every beat's camera math, character facing, landmark distance (8–14m), multi-part lanterns/props, Disney anticipation/follow-through, dark-ink faces, HarfBuzz Tamil text, and verbatim `voice.mp3` timing?"*

- **Voice-Locked Rapid Captions & Multi-Cut Clause Pacing:** Extract exact unmerged `20 ms` energy speech islands (`-35 dB`) AND **verify clause-to-island boundaries by listening to short 4–8 s micro-slices** whenever adjacent sentences lack long silences (never assume how many words fell inside a 1.5 s island — 1 misassigned word shifts every later sentence & `SHOT_REAL` boundary by 2–3.5 s!). Build `CAPS` so **1–2 word cards NEVER bridge silence pauses `> 0.14 s`**, and cut shots every **`1.2–2.5 s`** synced directly to spoken clauses!
- **Strict World/Scene Isolation (Zero Bleed Between Locations):** When a story cuts from Location A (Tea Kadai) to Location B (Forest Gate), **unmount Location A sets cleanly (`!gateScene`) when Location B activates (`gateScene = t >= CUT_T`)** — including `LaneRows`, `TeaStall`, doors, and shifting `Rain`/`Ripples`/`Mist`/`pointLight` center `cx` to Scene B — so the gate NEVER appears behind Location A and Location A NEVER leaks behind Location B!

**Continuous Skill Evolution Rule:** Every time a render audit reveals a new failure mode, camera improvement, Disney timing tweak, or prop upgrade, inherit that exact rule and fix pattern back into this canonical `SKILL.md` AND sync all OpenCode/Claude copies (`projects/.opencode`, `projects/.claude`, `~/.config/opencode`, `~/.claude`, `skills/`, `references/`) before finishing.

---

## 5. End-to-End Proven Execution Workflow (Steps Used on Midnight Tea Kadai Part 2)

Follow this exact operational sequence to keep credit usage minimal, eliminate slow phone CPU bottlenecks, and deliver verified `1080×1920` shorts rapidly:

1. **Voice-First Asset Prep & Two-Act Audio Master (`loudnorm` → `bed.mp3` → Ear Check):**
   - Normalize user VO (`ffmpeg -af loudnorm=I=-16:TP=-1.5:LRA=11`) cleanly into `code/public/<video>/voice.mp3`.
   - Measure `20 ms` islands (`silencedetect=noise=-35dB:d=0.14`) and listen to short slices to lock exact verbatim `WORDS` and `SHOT_REAL` cut boundaries (`TOTAL_FRAMES = ceil((len(vo) + 2.0) * 30)`).
   - Generate original D-harmonic-minor felt-piano/cello horror score + transition into Golden Hour D-Major (`bed.mp3`), pre-mix a preview via `sidechaincompress=threshold=0.04:ratio=3.5:attack=15:release=180:makeup=1.0` + `alimiter=limit=0.95`, and verify 3 mix slices by ear before rendering.
2. **Pre-Flight Visual, Geometry & Asset Verification:**
   - Run `python3 code/src/engine/tools/gen_facepack.py` if adding/updating `pro-pack/hd/` faces (`resolveFace`, `facePackReady`, `drawFacePack`), and list story faces in `preloadHdFaces([...])` inside `stage.ts`.
   - Verify camera bounds, `|ry - az|`, and `9:16` NDC projections (`tanx = tany * 9/16`) via Python (`geom_check.py`), confirm `hooks_audit.py` prints `OK`, and verify `VIDEO=<id> ./node_modules/.bin/tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts` prints **`GATES: PASS hard=0`**.
3. **Clean Git Push (`[skip ci]`) & Parallel CI Render / Patch Dispatch:**
   - Cancel stale/duplicate GH Actions runs first (`gh run list`).
   - Commit all code + public assets (`voice.mp3`, `bed.mp3`, `pro-pack/hd/`) with `[skip ci]` in the commit message (prevents duplicate auto-push runs), then trigger either:
     - Full build: `gh workflow run render.yml --ref main -f video=<id> -f size=full -f look=lite -f chunks=6`
     - Targeted fix pass: split changed frames into parallel `~200–300`-frame ranges and run `gh workflow run patch.yml --ref main -f video=<id> -f ranges='["115-374",...]'`
4. **Credit-Saving OpenCode Monitoring & Device Notification:**
   - On Termux, ALWAYS invoke **`/data/user/0/ai.antigem/files/usr/bin/opencode run '...'`** (wrapped in single quotes — never `~/.opencode/bin/opencode` glibc binary, and never unescaped backticks in double-quoted bash!).
   - Delegate CI polling (retrying on transient GitHub HTTP 504), artifact download (`gh run download`), fast `-c:v copy` splicing, QA frame extraction, and `termux-notification --priority max --sound --vibrate 1000,500,1000` (note: `termux-media-player` also requires Termux:API enabled in AntiGem settings) to OpenCode via a self-contained Python finish script (`finish_*.py`).
5. **Fast Lossless MPEG-TS Splice + `-c:v copy` Audio Master (No Slow Phone Re-Encode!):**
   - Extract any untouched frame gaps in one pass (`-c:v libx264 -preset ultrafast -crf 17 -pix_fmt yuv420p -video_track_timescale 90000`, never deprecated `-vsync`).
   - Convert all untouched segments and downloaded `patch_*.mp4` clips to `.ts` via **`-c:v copy -bsf:v h264_mp4toannexb`**, concatenate via `-f mpegts -i "concat:..." -c:v copy`, confirm exact `nb_frames == TOTAL_FRAMES`, and mux final `voice.mp3` + `bed.mp3` sidechain-ducked mix onto the video via **`-c:v copy`**.
6. **Final Visual & Signal Sign-Off Before Delivery:**
   - Verify `ffprobe` (`1080×1920`, `30 fps`, exact frame count & duration), `blackdetect=d=0.25:pix_th=0.06` (`[]`), and `volumedetect` (`-16..-14 dB`).
   - Inspect the full `1.5 s` contact sheet + consecutive running leg-switch frames + prop-swap/expression stills with `read_file` (use `-fps_mode vfr`, never deprecated `-vsync` on `select=` strips), then copy the verified MP4 to `/sdcard/Download/<name>.mp4` and embed both the MP4 and QA contact sheet directly in chat.

---

## 6. Viral Judge & OpenCode Execution Rules (Distilled from Video 15 & Cleanup)

1. **Hook, Cooking/Action Proof & Sightlines:** Open on the danger rule object (`0–2 s`) instead of static idle wide shots. Never narrate cooking/actions over distant idle characters—place actors right at the stove/prop with active stirring/hand motion (`[-1.38, 0.92, 6.55]`), orient scared gazes toward the threat door, and keep taunting/knocking actors facing the door via an unobstructed side-3/4 angle (`az` clear of walls).
2. **Calmer Camera Rhythm (Avoid "Overdoing"):** Prefer `~22–28` held/gliding beats (`1.6–2.8 s`, `push: 1.04–1.09`, `settle: [0.03, 0.20]`) instead of `40+` `1 s` whip-push cuts, saving `KICKS`, `FLASHES`, and `roll` strictly for real door knocks and reveals.
3. **Dramatic Finale & Clear Cards:** Frame horror climaxes from a safe low angle (`el: -11°..-14°`, `cam.y >= 0.45 m`) keeping ALL protagonists + towering monster cleanly inside frame; place optional Subscribe/Part-2 signs high (`y >= 2.68`) clear of faces and monster silhouettes.
4. **Foley & Ghost-Mimic Audio (`bed.mp3`):** Bake frame-exact wooden knock thuds + latch rattle, `0.25–0.8 s` dead-silent pre-scare drops, and a pitched-down (`0.86x`) bathroom-reverb mimic echo behind duplicate ghost lines directly into `bed.mp3`.
5. **Dual-Check Pre-Flight (`hooks_audit` + `tsx` Probe + `gates` + `camAt`):** Run `hooks_audit.py`, a temporary `tsx` probe importing `set.tsx`, `camAt(rt)` coordinate checks, and `gates.ts` (`PASS hard=0`) before EVERY push.
6. **Post-Render Chat & Storage Hygiene:** After final delivery, distill newly discovered fixes into `SKILL.md` across all mirrors/zips, prune excess completed OpenCode sessions (`opencode session delete <id>`) and stale `~/.local/share/opencode/{shell,snapshot}` files so device storage stays lean.

---

## 7. Reference-Verified Framing & Static Close-Up Rules (From 5 Roblox Story References)

1. **Default Locked Static Cameras (`smooth: 0`, single `S(...)` key):** Avoid sweeping camera `arc`/`dolly`/`pullpush` pans inside small rooms. Cut cleanly on dialogue/reaction beats between locked static tight close-ups (`MCU`/`CU`) and spacious medium/wide establishing frames (`FS`).
2. **Strict `9:16` Headroom, Rule-of-Thirds & Full-Limb Margins:** Center `pos:x,y,z,r` targets cleanly at chest/shoulder height (`y ≈ 0.96–1.28`) using spacious solo radii (`r = 0.70–0.84`, `fov = 50–56`, `MS` / generous `MCU`) and 2-shot radii (`r = 1.05–1.18`, `MS`) so **all shoulders, elbows, hands, caps, bags, and umbrellas fit comfortably inside `nx ∈ [-0.82, +0.82]`** (clear of YouTube/Reels right `15%` buttons), heads sit cleanly in the upper third (`headTopNy ∈ [0.54, 0.78]`, leaving `10–15%` headroom clear of top UI), and lower props/bodies stay above bottom captions (`y = 70%`) & bottom UI (`22%`). Verify mathematically across **all `TOTAL_FRAMES`** (`0` clipped limbs, `0` off-stage photobombs between lens and subject, `0` wall/pole occlusions) BEFORE cloud dispatch!
3. **Flat Readable Sign/Prop Cuts & Two-Shot Spacing:** Keep sticky notes, framed photos, and CTA cards dead-center and unclipped (`noteMaxNx <= 0.78`, `CTA max|nx| <= 0.72`). In two-shots (`FS`), anchor strictly at the live midpoint between both characters (`side-by-side`, never hiding one character behind a pillar or the other actor).
4. **Radian Lock + Intact Walls:** `Roblox` `c.ry` MUST always be passed in **radians** (`deg * Math.PI / 180`; keep `kp.ang`/`dp.ang` directly in radians). Keep every interior camera strictly inside enclosed room bounds (`HouseShell` walls solid, zero cutaway skeleton glitches).
5. **Fast Reference Sampling (`ffmpeg`):** When sampling external multi-hundred-MB MP4 references, ALWAYS pass `-skip_frame nokey` before `-i` (and `-err_detect ignore_err`) so contact-sheet extraction completes in ~3 seconds instead of timing out.

---

## 8. Minecraft-Shader Realism, Lighting, Depth & Visual-Storytelling Mastery (Video 18+ Audit)

*"Lighting is the key"* — every outdoor/town short must match the warm cinematic polish of Minecraft Complementary/BSL Shaders + top viral Roblox Reels:

1. **Minecraft-Shader Warm Side Lighting & Contrast (`look.ts` + `set.tsx`):**
   - Outdoor worlds MUST use **`'roblox'`** (vibrant afternoon warm contrast, `bloomI: 0.42`, `dof: 1.2`, `ink: false`) or night/emotional **`'rbxnight'`**, NEVER flat indoor `'rbxdayin'`!
   - Pair sky lighting with a **low raking warm golden `directionalLight` (`~20°–28°` oblique side sun `[14, 7.5, 5.5]`, `intensity 1.8–2.4`, `#ffcf88`)** casting long sculptural shadows across characters & kerbs, contrasted against cool sky fill (`#6d8ce8`) and warm bounce light.
   - Always illuminate dark/flashback character close-ups with elevated `FaceKey` warm key lighting (`i = 1.9–2.6`, subtle amber `#ffe0aa`) angled off-camera (`~32°`) so faces NEVER look muddy or crushed.
2. **Volumetric Side Sunbeams, Side-Lit Particles & Practical Glow:**
   - Place subtle diagonal **additive volumetric crepuscular sunbeams** aligned to the raking sun vector slanting past apartment corners, balconies, lamps, and market stalls, paired with **glowing side-lit dust/pollen/sparkle particles (`DustMotes`)** drifting through the lit beams plus warm glowing shop/window cones and particle trails on hero flights.
3. **Multi-Layer PBR Textures & True 3D Depth Perception:**
   - Paint layered `CanvasTexture` PBR triplets (`map` + `bumpMap` + `roughnessMap`, `anisotropy=8`) across asphalt, wet puddles (`roughness 0.05, metalness 0.65`), brick, weathered plaster, stained wood, tiles, and paper folds.
   - Separate foreground, midground, and background depth clearly using `LensBlur` camera DOF (`dof: 22–26` on close-ups, `7–9` on wide aerials), warm aerial depth fog, and clean foreground depth dressing (street planters, awnings, scooters) — keeping every pole (`Lamp` z/x) clear of camera sightlines!
4. **Judge-Mode Visual Storytelling & Exact Physics/Props (Zero Mismatches):**
   - **Viral `1M–2M` Single-Shot Pacing & Zero-Photobomb Staging:** Match top viral Roblox Shorts (`R2_DIRECTING.md`: **`50–75` calm locked `S(...)` single-shot cuts across `60–95 s`**, cutting every **`1.1–1.9 s`** on dialogue clauses with gentle `push: 1.03–1.07` & `smooth: 0`, saving rare sweeps for aerial/epic peaks — NO flashy dollies that clip walls or abandon walking characters!). Keep off-beat cast off-stage until their scene (`0` foreground photobombs). Anchor cuts directly onto live moving character positions (`x, z`) so walking subjects stay centered.
   - **Movie Silent-Flashback Grammar (`MEMORY_WINDOWS`):** Every flashback must feel unmistakably like a flashback **even with sound muted**: export `MEMORY_WINDOWS: [number, number][]` in `timeline.ts` (`Video.tsx` smoothly slides in cinema letterbox bars `8.2%` top/bottom + nostalgic sepia/vignette halo glow), trigger soft white dream flashes at entry/exit (`FLASHES`), keep character identity consistent (`dad` stays `dad`!), and contrast the memory's atmosphere (e.g., cold desaturated rain outside vs warm amber shelter under a glowing umbrella).
   - **Hidden Environmental Subtext ("Show, Don't Tell" Props Every Beat):** Treat every frame as visual storytelling so muted viewers understand inner motive & backstory instantly from props alone: waiting character checks wristwatch, office husband carries briefcase + steel tiffin dabba + desk `"MISS YOU"` note, aloof Stone-Heart hero walks past flying neighbor planes with sealed pocket & aloof posture, retiring watchman sits beside cold tea + faded wall photo + stacked packing carton + key rack before quietly picking up his heavy cloth bag alone.
   - **Cast & Prop Parity (`100%` Match):** Match every spoken Tamil word to its exact rig/prop (`husband` -> male office shirt+tie rig, NEVER `mrsgreen`; `bag` -> visibly centered swung bag in hand; `FakeCryPuff` -> puffs out near waist `y=0.45` without obscuring Kadhir's face; `bonkPlaneAt` -> exact `leo` nose `y=0.91`), keep aerial climax swarms rising vertically from lit windows (`y = 2..14 m`), and close on a spacious **2-shot (`MS`, `r=1.05`)** keeping all friends & outer arms inside margins (`nx ∈ [-0.82, +0.82]`).
   - **Pre-Render Pixel Contact Sheet Check (`sheet.yml`):** Before committing to a `6`-chunk master render (`~1h15m`), run `.github/workflows/sheet.yml` (`~3` min) to extract real rendered keyframes across every cut and confirm visually that zero frames are clipped, missing, or off-beat!

---

## 9. 360° Full-Horizon Open Worlds, Indianized Cast & Crisp "Thin" Staging (Video 19–20 Upgrades)

*"Every angle the camera turns, it should look rendered till the horizon — never like a box."*

1. **Full 360° Horizon Open World (Zero Box Walls or Voids):**
   - Extend outdoor ground planes cleanly to **`200 m × 200 m`** (`planeGeometry`), enclosed inside a seamless **`SkyDome` (`r >= 96 m`, `BackSide`)** painted with a twilight/golden gradient + soft cloud bands blending right through the horizon band (`y = 0`) into ground haze.
   - Add a glowing **`HorizonSun` / `Moon` orb + additive corona halo** positioned cleanly on the western/dusk horizon, plus **360° surrounding silhouette rings** (`coastal hills @ 76 m`, `pastel stepped town skyline @ 36 m`, `coconut palms @ 28 m`) so ANY camera orbit, low angle, or whip pan sees genuine horizon depth on all sides.
2. **Video 18+ Shader Depth, Sunbeams & Camera Language Across All Worlds:**
   - Combine `'roblox'` golden-hour contrast with **raking oblique golden `directionalLight` (`~20°`) + cool sky fill + additive crepuscular `SunBeams` + drifting glowing `DustMotes`**, PBR `CanvasTexture` triplets (`map` + `bumpMap` + `roughnessMap`, `anisotropy=8`), and `LensBlur` DOF separation.
   - Keep camera directing crisp & intentional (`S(...)` calm creeping `push: 1.03–1.05`, `smooth: 0`, elevated `+10..+24°` hero angles so counter/table/ground props never disappear, plus rare intentional `dolly`/`arc`/`whip` moves where lanes stay open `>= 2.8 m`!).
3. **Indianized Character Generation (`nair`, `arjun`, + Recurring `kid` & `leo`):**
   - Keep recurring heroes **`Krishnan` (`kid`)** and **`Kulla Kadhir` (`leo`)** recognizable across episodes, while generating authentic **Indianized supporting characters** cleanly in `code/src/engine/chars/roblox.tsx` + `set.tsx`:
     - **`nair`** (Midnight Tea Kadai Tea Master): South Indian complexion, thick Tamil-cinema curled mustache, cream short-sleeve cotton shirt + chest pen pocket, folded white cotton **shoulder *thundu* towel**, and animated checkered blue-white **lungi skirt**.
     - **`arjun`** (Indian Village Schoolboy): compact height (`stud: 0.235`), sky-blue cotton collared Tamil school shirt, navy shorts, white socks + black strap school shoes, and a faded patched blue **school backpack**.
4. **Crisp "Thin" Visual Staging (Avoid Muddy 3D Complexity):**
   - Prefer clean **open-air sunlit plazas/tea stalls + bold unmistakable hand/counter props** (cash notes, brass tea boiler/tumbler, biscuit, hot vada plates, framed photo, broom) paired with rapid `1.2–2.2 s` reaction cuts over cramped multi-room interiors, foreground-blocking veranda pillars, or hard-to-read floor gimmicks (`ActShadow`). Simple open geometry + expressive lighting + crisp `hd:` reaction faces render razor-sharp on Render #1!

---

## 10. Zero-Repeat Logic, Gaze, Horizon & Keyword-Caption Gates (Video 24v3+ Permanent Rules)

Never repeat visual-logic, caption-drift, flat-face, or box-horizon errors—these rules are enforced automatically by `gates.ts` (`STRICT_GATES = true`) and `Video.tsx`:

1. **Physical Staging & Setting Logic (`0` Illogical Locations / `0` Carnival Billboards):**
   - Put cooking/food prep (`cutting onions`) inside a real **enclosed Home Kitchen** (tiled backsplash, counter, gas stove, utensil rack, window looking onto street) — NEVER out on an open road!
   - Put clinic waiting/illness beats inside an **enclosed Clinic Waiting Room** (reception counter, doctor door, medical chart, waiting bench, glass windows looking onto the live town) — NEVER stranded on an open curb!
   - NEVER place huge explanatory story-rule billboards (`"TEARS = GOLD COIN"`) in realistic towns—prove rules visually through real people reacting on screen!
2. **True Multi-Block 360° Town Horizon (`HORIZON_AUDIT`):**
   - Surround streets with **3 concentric rings of multi-story textured blocks, cross-streets, trees, and skyline silhouettes (`HORIZON_BOXES`)** so `36` horizontal rays (`10°` increments) from exterior hero zones hit 100% solid town architecture/trees (`0/36` empty checkerboard voids).
3. **Held-Prop Gaze & Solid-Clearance Math (`PROP_GAZE` + `ROBLOX_CLIP` + `ROBLOX_OCCL`):**
   - When a character inspects a held item (`medical receipt`), verify `dot(headForward, prop - eye) >= 0.50` (`character looks AT the sheet`, filmed 3/4 OTS, NEVER flashing it forward toward lens like a card!).
   - Verify `0` intersections between standing `ROBLOX` limbs/torsos and furniture (`ROBLOX_SOLIDS`), and `0` unpermitted walkers inside active camera cones.
4. **Millisecond Syllable-Valley Caption Lock + Gold-Yellow Keywords (`TIMELINE_SYNC` + `HIGHLIGHTS`):**
   - Split multi-word speech islands at exact `5–10 ms` acoustic energy valleys (verified by short ear clips) and pass `HIGHLIGHTS` in `timeline.ts` so `Video.tsx` renders story-hook/emotional words in bold **gold-yellow (`#ffe14d`)** (`82px` @ 1080p) instead of flat white text.
5. **High-Contrast Expressive Pro-Pack Emotions (`v24+`):**
   - Never reuse plain dot-eye faces across tragic/comedy extremes—use verified `hd:` peaks (`anguished`, `big_sad_eyes`, `crying`, `crybaby`, `nillu_dad_tear`, `ny_teary_healing_smile`, `yum`, `laughing_fun_face`) on reaction holds and `+TearDrops` / `+Blush` Pro-Pack composites (`sadsquint+sadeeeeeeee+TearDrops`, `TearsRedOnion+yellingsad+TearDrops`) on talking lip-sync lines.
