# Hands-Free Vernacular Tamil Roblox Shorts Pipeline

Zero-interruption workflow: **the user only picks the script**. Every other step (writing, voice, timing, lip sync, 3D staging, animation, gates, 20-chunk parallel rendering, verification, stitching, and visual QA) runs autonomously.

---

## 1. Script & Story Pitching
When asked for ideas, pitch **exactly 5 concepts**, each with a **different emotion**, one-line premise each:
- **Opening phrase:** Natural spoken Tamil (`"Intha oorula..."`, `"Intha ulagathula..."`, `"Intha idathula..."` — NEVER `"in this oorla"`).
- **Rule (≤ 12 words)** + **price of breaking it** + **weak hero** (wins/flips the twist because of that weakness) + **one-picture twist**.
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
- **Timed procedural SFX (`voice_meta.json` `"sfx"`):** Synced directly to exact beat `SHOT_REAL` timestamps and mixed into `bed.mp3` with pure `ffmpeg` (`alimiter=limit=0.95`):
  - `thunder`, `rain`, `knock` (3 hollow wooden hits), `boom` (twist sub-drop), `creak` (door opening), `fan_stop` (hum winding down).
- **Ambient bed:** Subtle `ffmpeg` horror/night drone + filtered pink noise mixed quietly under the voice (`volume=0.35`, zero bells/beeps/chirps).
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
3. **Real open doorway & zero z-fighting:** Never mount doors/notes flush on `Bedroom`'s solid back wall (`z = -2.20`, skirting `-2.18`). Mount proud (`z = -2.02` local), place raised note/text planes ≥ `0.008 m` apart, and put an **opaque dark stormy night portal + animated rain streaks + floor moonlight spill** behind the door leaf so opening the door never exposes blue wallpaper.
4. **Lighting & bloom caps:**
   - Twist/callback point lights: `intensity 2.6..3.2` (prevents white uniform bloom blowout).
   - Porch mat spotlights (e.g., `world2`): cap at `2.2..2.6` (prevents striped shirt bloom).
   - Torch `pointLight`: cap at `2.4..2.8` pushed `0.45 m` ahead of hands (prevents chest hotspot).
5. **Framing checks learned from v4 17-scene audit:**
   - Ceiling-fan shots (`world1`): aim higher (`y=1.55`, slightly wider `fov`) so the fan is actually visible in frame.
   - Close-up hero shots (`me`): keep slight top headroom (`r=0.58`) so hair isn't clipped.
   - Two-person jump/twist shots (`oneday`, `twist`): stand characters tighter together or shift anchor slightly left (`x=0.28`, `r=0.64`, `fov=54..56`) so neither brother clips off the edges.

---

## 5. Cloud Render Pipeline (`.github/workflows/render.yml`)
1. **`prepare`:** Runs `auto_voice.py` (Gemini TTS + horror bed + `mouth.py` + `timeline.ts` + `audio.ts`), runs `gates.ts` (`hard=0`), computes `TOTAL` frames, uploads `prepared` bundle.
2. **`render` (20 parallel chunks for `full`, 4 for `preview`):** Uses `npm install --no-audit --no-fund` + `npx remotion render --muted --frames="$RANGE"`. Each chunk has `timeout-minutes: 60` and runs an **automated `ffprobe` check** verifying exact frame count & non-zero size before upload.
3. **`stitch`:** Verifies all `N` chunks exist, concatenates with `ffmpeg -c copy`, mixes `voice.mp3` + `bed.mp3` cleanly into AAC `192 kbps`, verifies `FINAL_FRAMES == TOTAL`, builds `sheet.jpg`, and uploads artifacts.
4. **Trigger command:** `gh workflow run render.yml --ref main -f video=<VIDEO_ID> -f size=full -f look=lite -f chunks=20` *(throttle to `4–6` chunks on free private repos to avoid GitHub anti-abuse flags)*.
5. **Always skip previews (User preference, 2026-12-20):** Never build or render 10-second or `540×960` preview renders unless the user explicitly asks — go straight from `gates.ts` to the direct **full `1080×1920`** render.

---

## 6. Final Delivery QA Gate (Mandatory before reporting "done")
1. Download the final MP4 + contact sheet.
2. Run `ffprobe` confirming `1080×1920`, `30 fps`, exact frame count, and AAC audio track.
3. **Listen** to the generated voice track to verify natural Tamil pronunciation & pacing.
4. Extract and **visually inspect every scene** (all-scenes sheet + key twist/door/reveal frames) via `read_file`.
5. If anything is clipped, blown out, flickering, stiff, or wrong — fix, bump `VERSION`, and re-render automatically.
