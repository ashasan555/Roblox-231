# Hands-Free Vernacular Tamil Roblox Shorts Pipeline — **LOCKED `v6` BASELINE**

> **Approved by user (2026-12-21):** **`07_current_cut_knock` (`v6` FULL `1080×1920`, `52` cuts, `anim.ts`, 3D props, dark `shadow`, `62`-cue loud SFX)** is the **LOCKED production baseline** for every future Roblox Tanglish short (`08`, `09`, ...). Build every new video strictly from this spec and continuously improve from here.

Zero-interruption workflow: **the user only picks the script**. Every other step (writing, voice, SFX, timing, lip sync, 3D staging, authored keyframe animation, gates, parallel rendering, verification, stitching, 9-aspect defect audit, and selective scene-patching) runs autonomously.

---

## 1. Script & Story Pitching
When asked for ideas, pitch **exactly 5 concepts**, each with a **different emotion or genre** (e.g., comedy, wholesome, crush/relatable, mystery, horror, or weird town rule), one-line premise each:
- **Opening phrase:** Natural spoken Tamil (`"Intha oorula..."`, `"Intha ulagathula..."`, `"Intha idathula..."` — NEVER `"in this oorla"`).
- **Rule (≤ 12 words)** + **price/catch** + **relatable/weak hero** (**`Krishnan`** for purple hoodie `kid`, **`Kulla Kadhir`** for small `leo`, plus fresh supporting characters!) + **one-picture late twist**.
- **Ghost & antagonist variety (NO repeating the exact same faceless figure every horror short!):** Design a distinct entity per horror/mystery story (e.g., glowing key-ring shadow, floating sari/kurta silhouette, grinning cracked mask, tall raincoat figure, backwards-shadow reflection, or a wholesome/comedy misdirect).
- **Language:** Everyday **vernacular / colloquial spoken Tamil** (NEVER bookish *thūya* Tamil). Captions/`script.txt` use **Romanized Tanglish** keeping common English words in English (`table`, `chair`, `fan`, `door`, `torch`, `slippers`, `current cut`). Voiceover uses `voice_text.txt` (Tamil script + English loanwords). All user chat/explanations stay in **English**.

---

## 2. Viral Hook & Retention Formula (Mandatory)

### A. First 3–5 s Hook — The 4 S's (Kallaway)
Every hook MUST pass all 4 S's:
1. **Subject:** Clear subject in sentence 1 (`"Intha oorula..."` + exact strange rule/object).
2. **Stakes:** Why the viewer must keep watching (scary price / pain point right away).
3. **Simple:** 3rd-grade everyday words only.
4. **Super Clear:** Short, punchy, **active voice** sentences. Zero filler.

### B. Body Suspense — Open & Close Loops (`@seo.bros`)
Every single line must chain curiosity loops:
- **Line 1** opens **Loop 1** (*"Wait, what?"*).
- **Line 2** closes **Loop 1** AND immediately opens a **bigger Loop 2**.
- **Line 3** closes **Loop 2** AND opens **Loop 3**.
- **Hold the biggest reveal/twist until the very last 3–5 seconds** — one undeniable visual twist picture + punchy rule callback.
- Leave no dead beats; fast 1–2 word highlighted captions.

---

## 3. Voice Emotion, Pacing & Timed SFX (`auto_voice.py`)
- **Engine:** **Gemini 3.8 Flash TTS** (`gemini-3.8-flash-tts`, stored `GEMINI_API_KEY` GitHub secret; fallback `gemini-3.1-flash-tts-preview` → `gemini-2.5-flash-preview-tts` → `edge-tts`).
- **Voices:** `Charon` for horror/suspense, `Puck` for lighter/fast stories.
- **Emotion control (NEVER flat):**
  - Set turn-level **`speechMetadata.style`** per beat via `voice_meta.json` `"styles"` (e.g., `"Terrified, breathless whisper"`, `"Urgent warning"`, `"Relieved, laughing softly"`, `"Creeping dread"`). `auto_voice.py` automatically falls back to plain text if an older model rejects it.
  - Inject inline angle-bracket vocal cues inside `voice_text.txt` where natural: `<whisper>`, `<gasp>`, `<sigh>`, `<whimper>`, `<breath>`, `<short pause>`. (Tags are auto-stripped from captions!)
- **Fast Shorts pacing:** `speed: 1.18–1.25`, `pauseSec: 0.08–0.12`, **`pitch: 1.0`** (**ZERO `asetrate` pitch-shifting**, which causes metallic warping!).
- **Loud, Action-Complete SFX (LOCKED `v6` Standard — `mean bed ≈ -16.4 dB`, `final mix ≈ -13.0 dB`, peak `-0.1 dB`):**
  - Old `-25 dB` beds are **too quiet** — SFX MUST punch clearly without drowning out Tamil narration!
  - Layer real studio WAVs (`click`, `snap`, `hit`, `drop`, `pop`, `whoosh-1/2/3`) + procedural `ffmpeg` horror sounds using `amix=normalize=0,volume=0.42,alimiter=limit=0.90`.
  - **Every important visible action gets its own synced sound:** `whoosh` on crash zooms, `tv_off` + `click` on TV snap-blank, `fan_stop` on ceiling fan slowing/stopping, dry `click` on dead doorbell, `knock` on **every exact spoken knock word**, `handle_rattle` on brass handle jiggle, `latch_slide` + metallic `snap` + `click` on bolt unlock/lever turn, `creak` + storm `rain` + air gust on door open, `click` on flashlight switch, heavy `power_cut` thunk on blackout, `mud_squish` on wet slippers/trail, `heartbeat` in pitch dark, `riser` + `boom_heavy` + `hit` + `thunder` on horror reveal & callback.
- **Lip sync:** Auto-generated per frame via `mouth.py`.

---

## 4. Animation, Camera Pacing & Visual Storytelling (Extracted from `roblox-shorts-v3.8`)

### A. Authored Keyframe Animation Framework (`engine/chars/anim.ts`)
- **NEVER stiff or floating:** Every shot gives characters a crisp authored key pose via `evalAnim()` + `applySlide()`, landed right on the stressed word/cut.
- **Mood-driven easing:** `snap` (`0.10 s` + **10% overshoot** for fear/shock/anger/joy), `quick` (`0.20 s`), `smooth` (`0.45 s`), `cut` (`0 s`).
- **35+ crisp gestures:** `shock`, `recoil`, `cover_ears`, `hands_on_head`, `head_grab_point`, `tremble_cower`, `point_door`, `stop_both`, `beg_grab`, `grab_latch`, `shine_torch`, `shine_down`, `laugh_mock`, `shrug`, `creep_monster`, `loom_shadow`, etc.
- **Loops on held poses:** `tremble`, `tremble_torch`, `shake`, `no_head`, `laugh`, `nod`, `breathe_panic`, `creep_sway`, `jitter`, `wave`.
- **Whole-body keys & sequences:** `rise`, `drop`, `slide`, `tilt`, `spin`, `jump`, `knocked_back`, `flinch_step`, `turn_around`, `look_back`, `sneak`.

### B. Shot Pacing, Fast Zooms & ZERO Backs-to-Camera
- **One beat per shot — target `~1.5–2.2 s/shot` (~40–55 cuts per 88 s short), NOT 17 long shots!**
- **Fast crash zoom-ins & zoom-outs:** `camera.ts` now supports direct `push: 1.24–1.46` (crash zoom-in) and `push: 0.72–0.86` (snap zoom-out), paired with punchy `settle: [0.10–0.14, 0.12–0.20]`.
- **ZERO backs-to-camera:** Every character shot MUST show the character's face (front, 3/4 front, or side-profile two-shot). When a character reacts to a door/wall, place the camera on the **door side** looking back at their faces (`az ≈ 162–178°` with subject at `z = 9.75–10.05, r = 0.36–0.38`).
- **Tight Macro ECU on every spoken object/action:** Saying *"latch open"* → **macro ECU right on the brass slide-bolt latch & handle turning**; saying *"TV blank"* → **ECU TV screen snapping black**; saying *"doorbell dead"* → **ECU doorbell with red X**; saying *"slippers"* → **ECU oversized slippers**; saying *"torch"* → **3D flashlight + volumetric cone mounted directly inside the hand**.
- **Sound-OFF Visual Storytelling:** A viewer who knows **zero Tamil** must still understand every beat:
  - Generate custom 3D props & readable canvas textures (`DO NOT OPEN! / KNOCK × 3 = NO`, brass latch, TV, doorbell, volumetric torch, heel+sole footprint trail).
  - Match lighting to the story (`Next morning` = bright golden daylight!).
  - Use dark charcoal `shadow` monster (NOT bright white `icecream`) so horror reveals never blow out white.
  - **Cause → Result → Reaction:** split interactions into separate action/ECU/reaction shots.
  - **Lens FOV:** `ECU/CU = 34–38°`, `MS = 46–56°`, `WS = 60–64°`.
  - **Organic decaying shake + Dutch tilt `≤ 5°` on scares (never two shots in a row).**
  - **Depth precision:** `camera.near = 0.12` (sharp precision without clipping macro latch ECUs).

---

## 5. 3D Staging, Lighting & Anti-Bug Rules (from `07_current_cut_knock` v1–v4 Audit)
1. **Active motion in EVERY shot:** Never leave characters standing stiff — include `walk`, `wave`, `look`, `armBend`, `hands` IK pointing/torch-sweeping/latch-reaching, knock flinches, recoils, breathing/sway, and creeping silhouettes.
2. **Interior 9:16 camera bounds:** `pos:x,y,z,r` treats `r` as a bounding-box radius in `solveFit` (`ASPECT = 9/16`). Keep interior `r` between `0.36..0.64` so cameras stay strictly inside `ROOM` (`x in [-2.6, 2.6], z in [6.8, 12.8]`). Verify mathematically before pushing.
3. **Real open doorway, continuity & fresh street staging:**
   - **Real 3D space behind every open door:** Never leave a blank panel behind an opened door — build the connecting hallway, staircase, backyard, or furnished room with real depth and lighting.
   - **Weather & climate continuity:** Match rain, sky, sunlight, wind, and wet ground cleanly across interior, window, open-door, and exterior cuts.
   - **Fresh streets & angles:** Vary camera azimuth/elevation on reused streets, move characters onto sidewalks, porches, alleys, and corners (NOT dead-center street every time), and pull free/permissive online 3D/texture references when fresh looks help.
4. **Lighting & bloom caps:**
   - Twist/callback point lights: `intensity 2.6..3.2` (prevents white uniform bloom blowout).
   - Porch mat spotlights (e.g., `world2`): cap at `2.2..2.6` (prevents striped shirt bloom).
   - Torch `pointLight`: cap at `2.4..2.8` pushed `0.45 m` ahead of hands (prevents chest hotspot).
5. **Framing & macro-ECU checks learned from `v4` + `v6` 52-cut audits (hit 52/52 on first try!):**
   - Ceiling-fan shots (`world1_fan`, `oneday_fan`): aim higher (`y=2.42..2.45, r=0.58..0.68, fov=48..58`) so blades are cleanly overhead.
   - Close-up hero shots (`me_cu`): keep slight top headroom (`r=0.52..0.58`) so hair isn't clipped.
   - Two-person jump/twist shots (`oneday_jump`, `twist_reveal`): pull slightly wider & shift left (`x=0.22, r=0.74, fov=56`) so BOTH brothers + full dark `shadow` monster fit cleanly inside frame.
   - **Tall `shadow` monster head close-ups (`price_cu`, `twist_face`):** NEVER aim at chest height (`y=1.52, r=0.42` hits the torso!) — always aim at **`y=1.62..1.75, r=0.62..0.68, fov=42`** with a subtle cool rim light behind the void-black head.
   - **Macro latch / prop ECU (`argue_latch`, `open_latch`):** NEVER park the character directly between camera and the latch (hair/head blocks the prop!) — position the character **aside (`x=+1.05, z=7.75`)** reaching sideways in so **100% of the sliding brass bolt + handle + hand** fills the frame.
   - **Exterior street establishing (`world1_street`):** keep `az=0` centered clear of foreground trees/bushes.
   - **Side-profile two-shots (`argue_two`):** check angle mathematically (`az=+90..102°` or door-side `az=162°`) so BOTH faces show — never settle for a shoulder/back.

---

## 5B. Cloud Render Pipeline (`.github/workflows/render.yml`)
1. **`prepare`:** Runs `auto_voice.py` (Gemini TTS + horror bed + `mouth.py` + `timeline.ts` + `audio.ts`), runs `gates.ts` (`hard=0`), computes `TOTAL` frames, uploads `prepared` bundle.
2. **`render` (8 parallel chunks for `full`):** Uses `npm install --no-audit --no-fund` + `npx remotion render --muted --frames="$RANGE"`. Each chunk has `timeout-minutes: 60` and runs an **automated `ffprobe` check** verifying exact frame count & non-zero size before upload.
3. **`stitch`:** Verifies all `N` chunks exist, concatenates with `ffmpeg -c copy`, mixes `voice.mp3` + `bed.mp3` cleanly into AAC `192 kbps`, verifies `FINAL_FRAMES == TOTAL`, builds `sheet.jpg`, and uploads artifacts.
4. **Trigger command:** `gh workflow run render.yml --ref main -f video=<VIDEO_ID> -f size=full -f look=lite -f chunks=8`.
5. **Always skip previews:** Never build or render 10-second or `540×960` preview renders unless explicitly requested — go straight from `gates.ts` to the direct **full `1080×1920`** render.
6. **Quota-efficient chat workflow:** Start a fresh chat per new video (or run `/compact`), check Antigravity usage in `Settings > Models & Usage` or `/usage`, keep Gemini Hydrogen on `Low`/`Medium` for routine checks, or plug in a free Google AI Studio BYOK key under `Settings > Models > API Keys` (personal accounts only).

---

## 6. Final Delivery QA Gate — 9-Aspect Defect Audit & Selective Scene Patching
Before reporting "done", audit **every scene** across all **9 aspects**:
1. **Framing & headroom:** No clipped heads, no cropped brothers on edges, key props fully inside frame.
2. **Face visibility (NO backs):** Characters show front / 3/4 / side-profile faces (never stuck behind a hoodie/head).
3. **Animation & liveliness:** Crisp snap-eased poses (`anim.ts`), wobble loops, zero frozen/stiff statues.
4. **Props & visual storytelling (Sound-OFF):** Readable signs, 3D held props (torch + cone), macro ECUs for spoken objects (latch, handle, TV, fan, doorbell, slippers, footprint trail).
5. **Lighting & bloom:** Zero blown-out white chests/shirts, dark charcoal `shadow` monster, morning = golden daylight / night = moody blue.
6. **Camera pacing & zooms:** ~1.5–2.2 s/shot, real crash zoom-ins/outs (`push: 0.78–1.46`), organic kicks on impacts, Dutch tilt `≤ 5°` (never twice in a row).
7. **Background & geometry integrity:** Zero z-fighting, zero blue wallpaper behind open doors, zero floating/sinking feet, cameras strictly inside room bounds.
8. **Audio & action SFX:** Snappy natural Tamil voice (`pitch: 1.0`, `1.18–1.25×`) + **loud, audible SFX (`mean ≈ -18..-16 dB`)** on **every important action** (latch slide/snap, handle rattle, TV off, fan stop, doorbell dead click, torch click, footsteps/mud, exact knocks, door creak, rain, thunder, twist riser/boom, heartbeat).
9. **Continuity & technical integrity:** `ffprobe` confirms `1080×1920`, `30 fps`, exact frame count, valid AAC track, smooth cuts.

### Fast Selective Scene-Patching (DO NOT re-render the whole video for small fixes!)
When **only a few scenes** fail the 9-aspect audit (instead of re-rendering all 45–60 min):
1. Note the exact defective frame range(s) from `cuts.ts` (`startFrame = Math.round(t0 * 30)`, `endFrame = Math.round(t1 * 30) - 1`).
2. Render **ONLY** those defective frame range(s) (`--frames=START-END`, typically 1–3 min each on GitHub Actions!).
3. Splice each patched clip cleanly right back into the existing master MP4 at exact frame boundaries using `code/src/engine/tools/patch_video.sh` (`ffmpeg` trim + concat + audio re-mux, keeping untouched segments untouched!).
4. Re-inspect ONLY the patched scenes + transition boundaries before delivering.
*(Reserve full re-renders strictly for major whole-video rebuilds, like upgrading 17 shots → 52 cuts.)*
