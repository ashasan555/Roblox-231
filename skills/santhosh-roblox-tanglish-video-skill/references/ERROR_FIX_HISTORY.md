# Complete Error, User Feedback & Prevention Registry (Videos 05 -> 24)

**Purpose:** Permanent chronological record of every visual, audio, caption, logic, animation, camera, pipeline, and runtime error reported by the user or caught in audit from the first video (`05_night_bus_seat7`) through `24_golden_tears`, **how each was fixed**, and **how it is permanently prevented** in code (`gates.ts`, `Video.tsx`, `roblox.tsx`, `hooks_audit.py`) and `SKILL.md`.

---

## Phase 1: Foundation, Rig Crashes & Render Pipeline (`05_night_bus_seat7` – `09_midnight_dosa`)

1. **Crash on caption format & invalid Roblox expressions/props (`05`, `06`)**
   - *Error:* `CAPS` tuple format mismatch and invalid `expr` strings (`shocked`, `idle`, invalid guard `who`) crashed chunk renders mid-CI (`09d564d`, `7f050b1`).
   - *Fix:* Locked `CAPS` to `[wordIdxA, wordIdxB]` pairs (`afdd391`), added `ROBLOX` spec pre-check (`RWHO`, `REXPR`, `talk` number validation) in `gates.ts` (`ccbb5ad`, `d008160`, `4499801`).
   - *Prevention:* `gates.ts` blocks unknown `who`, `expr`, non-numeric `talk`, or unknown `hd:`/`face` specs (`hard` gate before CI).

2. **Preview waste & slow phone renders (`07`)**
   - *Error:* Preview `10s`/`540p` runs wasted time; 20-chunk `pnpm` CI took >1h and hit workflow issues.
   - *Fix:* Locked **no 10s previews** (direct full `1080×1920`, `30 fps`, `8d16344`), switched `render.yml` to proven `npm`/`npx` and `chunks=6` (`9a20ba3`), added parallel `patch.yml` (`dfd9256`) + `-c:v copy` MPEG-TS splicing instead of slow local phone re-encoding.
   - *Prevention:* `SKILL.md §0, §5`: never dispatch 10s previews; always use `chunks=6` and `patch.yml` for localized fixes.

3. **Camera clipping inside walls/doors, back-of-head shots & bloom blowout (`07`, `08`, `09`)**
   - *Error:* `07` camera clipped out of `ROOM` / collided with toy shelf; `SILENCE` chalkboard text touched 9:16 margins (`08`, `619c5ec`); white shadow-head bleed, door blocking argue 2-shot (`ef8c8ee`, `abe3e18`); flat white bloom on twist.
   - *Fix:* Enforced strict `ROOM` camera bounds checks, raised/centered `SILENCE` text & `SAAPTTU PO DA` note (`1ba9e6f`), textured golden roast dosa (`9d713a4`), and built the locked v6 baseline (`anim.ts`, macro ECUs, 0 backs-to-camera, multi-cue SFX, `760f9f6`, `894402c`).
   - *Prevention:* `gates.ts` `CAMIN` / `OCCL` / `FGBLOCK` + Python `camAt()` bounds verification.

---

## Phase 2: Caption Drift, Tamil Rendering & OpenCode Multi-Render Churn (`10_rain_bench_waiting` – `13_midnight_tea_kadai_p1`)

4. **Formal ("pure") Tamil & repetitive pacing (`10`, `11`, `12`)**
   - *User Feedback:* *"Speeches and captions should be vernacular, not pure Tamil"*; *"In the raining bus-stop script, don't let her sit down; vary pacing."* Also requested free TTS (`s3-pro-free` / Gemini / `edge-tts`) and `<= 2` renders max.
   - *Fix:* Locked everyday colloquial Tamil VO + Romanized Tanglish captions (`SKILL.md §0`), removed paid TTS models (`e5c0369`), calibrated exact duration locking (`len(vo) + 2.0s`), fixed FFmpeg `:` ternary parse bug in horn/brake SFX (`6a8df5b`), and audited bus exterior/interior blocking across `07ce330`–`12b344c`.
   - *Prevention:* `SKILL.md §0, §1`: free-only tooling, colloquial Tamil, indirect engagement closing (never *"like, comment, subscribe"*).

5. **Corrupted Tamil vowel ligatures (`PIL`), Band-Aid phone caption burns & 10–15 patch loops (`11`, `13_p1`)**
   - *User Feedback:* *"Tamil text looks broken (`tofu`/scrambled vowels)"; "Voice isn't synced to video"; "OpenCode took too many renders and repeated mistakes — teach it how to think and only test 4 frames isn't enough!"*
   - *Fix:*
     - Replaced `PIL` Tamil note generation (`raqm=False` vowel corruption) with Chromium `2D CanvasTexture` + registered `Noto Sans Tamil Bold` webfont in `Video.tsx` (`3392897`, `20dd18a`, `5bd27dd`).
     - Banned phone FFmpeg `delogo` + `libass` overlays (`SKILL.md §4D`); derived `WORDS` from `20 ms` energy islands + short audio micro-slices, never bridging `CAPS` across pauses (`fc9f6a8`, `8a4dbb0`).
     - Moved `LaneRows` (`z=17.5`), foliage/keys off bush interiors (`70eedfd`), hid `thigh+shin+foot` when `noFeet: true` (`31d8d80`), isolated Tea Kadai vs Gate sets (`aafa83c`), and composed original D-minor horror music + tension risers (`a204086`).
   - *Prevention:* Full-timeline `1.5 s` contact sheet + `qa_audio.mp3` ear audit + `-ss <ts>` word verification stills (`SKILL.md §3, §4D`).

---

## Phase 3: React Hook Crash, CI Bundle Breaks, Expressive Faces & Framing Headroom (`14_p2` – `17_thatha_rent_3000`)

6. **Chunk crashes (`React #300`) & `set.tsx` syntax typos escaping `gates.ts` (`14_p2`, `15`)**
   - *Error:* `KovilNizhal` called `useMemo` after an early `return null`, crashing chunk 3 at dissolve frame `1566` (`8e86bd1`). `15` had a missing bracket in `set.tsx:455` (`173a435`) that passed `gates.ts` (because `gates.ts` didn't import `set.tsx`) and killed CI bundles!
   - *Fix:* Wrote `code/src/engine/tools/hooks_audit.py` (`a46faa1`) requiring all React hooks above any conditional return, and mandated a temporary local `tsx` import parse probe on `set.tsx` (`b6b1b92`).
   - *Prevention:* Pre-flight checklist requires BOTH `hooks_audit.py` (`OK`) AND `tsx` `set.tsx` import probe (`exit 0`) before every commit.

7. **Dull/wrong expressions (`hd:nowai` smile on horror), pogo-bounce running & harsh SFX (`14_p2`, `15`, `16`, `17`)**
   - *User Feedback:* *"Facial expression is so dull"*; *"Characters are cramped inside the lift — remove the hidden wall toward the camera"*; *"Subscribe/Follow buttons cut off at frame edge"*; *"Horror tune sounds buzzing/irritating."*
   - *Fix:*
     - Visually cataloged `382` `hd:` faces (`HD_FACES_CATALOG.md`, `ffe64ae`) — banned goofy smiles (`hd:nowai`) on horror beats, mandated beat-by-beat swapping (`0.4–1.8s`) + `blink: false`.
     - Built `anim_framework.ts` (`d09f558`) with `locomotion(dist, active, mode)` (matching `walk = dist/stepLen`, zero frozen statue gliding or fake Y pogo bounce) and mute-proof beats (`scareBeat`, `cowardHideBeat`, etc.).
     - Added camera-aware 4th-wall culling (`dbe7cb0`), widened `MS`/`MCU` radii (`r=0.70–1.05`) so elbows/cards fit cleanly in 9:16 NDC margins (`d991353`, `f98ef98`), fixed `deg -> rad` `c.ry` facing (`a3918c2`), and replaced dissonant drones/minor-2nds with warm felt-piano/cello `Dm` + `41|73|113 ms` reverb (`ffe64ae`, `dbe7cb0`).

---

## Phase 4: Viral Hooks, Shaders, 360° Horizon, Indianized Cast & Prop Accuracy (`18` – `22`)

8. **Low-angle hiding planes, flat lighting & missing flashbacks (`18_paper_plane_town`)**
   - *User Feedback:* *"Angles too low so paper planes aren't visible"*; *"Make lighting warm like Minecraft BSL shaders with side sunbeams, dust particles, PBR textures & depth perception"*; *"Copy 1M–2M viral static framing style."*
   - *Fix:* Upgraded `'roblox'` oblique `20–28°` warm key + cool fill + `SunBeams` + `DustMotes` + PBR `CanvasTexture` triplets + `MEMORY_WINDOWS` cinema flashback letterbox/sepia mode in `Video.tsx` + `sheet.yml` pre-flight (`9535704`, `0d429a4`, `d466302`).

9. **360° Box-World Leak, Character Illumination & Prop Staging (`19_nizhal_unmai_town`, `20_kaasu_sellaadha_kadai`, `21_2026_pattaasu_box`)**
   - *User Feedback:*
     - (`19`): *"Every angle camera turns must render till the horizon — ground, sky, sun/moon — not look like a box."*
     - (`20`): *"Generate authentic Indianized Nair (tea shop master) and schoolboy Arjun; make hungry Arjun look slightly dim/suffering not overly bright; move bench perpendicular in front of tea kadai; Young Nair sitting inside chair (fix sitFix); show Krishnan reading slightly larger newspaper held with two hands facing camera; show Kadhir wiping smallest dust parallel to bench in separate shot."*
     - (`21`): *"Nail facial reactions cleanly; show New Year fireworks low-angled wide from behind showing both characters and sky without crowding; WebGL black-tile glitches on f42/f45."*
   - *Fix:*
     - Built `SkyDome` (`r >= 96 m`) + horizon sun/moon + concentric town/palm/hill rings (`b9fdfdf`, `SKILL.md §9`).
     - Added Indianized `nair` & `arjun` rigs (`roblox.tsx`), fixed chair `sitFix`, two-hand front newspaper tilt (`2bb58b0`), perpendicular bench & parallel dust wipe (`fa0a440`, `1ac26b6`).
     - Fixed SwiftShader WebGL NaN **black-tile glitches** (`f42/f45`) by keeping `DustMotes` clear of `camera.near` (`3ad331c`) and clamping specular roughness away from ultra-mirror edge-angle NaNs (`cbcc112`).

10. **Hook Over-Revealing, "Show What You Say", Super-Suits & Speeding Narration (`22_border_power_cut`)**
    - *User Feedback:* *"Speed up narration slightly (~1.18x)"; "Hook reveals too much"; "Close-up to feet when thrown out"; "Give thematic power outfits (fire/silver speed/green strength)"; "Always show on screen what you talk about — smoke->smoke, tea->tea."*
    - *Fix:* `1.18x` voice sync (`995f448`), hero power particle suits, feet/crash/cup wash CUs (`04da7f5`, `d9b8c8a`), symbolic `VOICE_END` fallback in CI (`ee9f437`). (User still judged storyline too childish → drove cinematic screenplay upgrade in `23`.)

---

## Phase 5: Studio Screenplay, Boning, Lip-Sync, Enclosures & Collider Fixes (`23_nillu_white_voice`)

11. **Static 1-key holds, Back-to-Camera, Broken Lip-Sync & Blocky Statue (`23 v1–v2`)**
    - *User Feedback:* *"Analyze both reference videos frame by frame for character boning & movement flows"*; *"Why 32/32 1-key holds & 3s of Aravind's back into void?"*; *"Bedroom characters sit inside bed"*; *"Classroom lacks ceiling/walls so outside castle spires bleed in"*; *"Give real lip-syncing & Dad-son conversation hand-on-shoulder"*; *"Suspense missing when name board / beam falls"*; *"Crowded academy, not 3 kids."*
    - *Fix:*
      - Unwrapped `evalAnim().anim` in `stage.ts` so all multi-key bone keyframes actually executed (`25ab861`), matched same-quadrant bone angles for `Shhh`/whistle/pendant hand signs (`5880f9b`), fixed `sitFix` height above bed top, enclosed 4 classroom walls + ceiling (`595ae81`), built carved stone statue + drone arrival (`2f074b4`), swapped mouth variants on talking specs, and moved crowd walkers clear of aisles (`179f364`).

12. **Finale Character Overlap, Hidden Badge, Pillar Landing on Heads & Quiet Score (`23 v3 -> v3.1`)**
    - *User Feedback:* *"Two characters overlap in final scene and White Voice badge not visible; falling pillar lands on people's heads; music can be louder and better."*
    - *Fix:* Separated finale duo (`x` offset), seated gold `"WHITE VOICE"` badge rim flat on chest crest (`936bcda`), landed pillar cleanly on floor between characters (`47af9b3`), and boosted/enriched mastered score (`47af9b3`).

---

## Phase 6: Visual Storytelling Logic, Gaze, 360° Depth & Zero-Repeat Gates (`24_golden_tears`)

13. **Cropped Headroom, Photobombing Walker & SwiftShader Tile NaN (`24 v1–v2`)**
    - *Audit & Fix:* Fixed `t03` sign headroom, `t06` boy cap crop, `t07–t09` bowl clearance (`c9ad4f7`), hid background walker `akka` behind arch during `t06` (`3436f2a`), softened steel knife `roughness` & nudged `t07` camera to clear WebGL black-tile NaNs at `f469/f472` (`c03d9d3`).

14. **Illogical Road Cooking/Curb Waiting, Backwards Held Paper, Flat Expressions, Giant Signboard, Caption Drift & Bare Ground (`24 v3` Mandate)**
    - *User Critique:*
      - *"Why the fuck is Kadhir cutting onions in the road?! He should be inside a kitchen/house!"*
      - *"Why are Meenu & Arjun waiting outside on a curb instead of inside a clinic?"*
      - *"Kadhir/Arjun turns the medical receipt flat toward the camera — he should be standing LOOKING AT / reading the medical sheet!"*
      - *"Equal sibling heights, low-poly onion sphere, flat weak facial emotions, empty bare checkerboard horizon without town buildings, unnecessary giant rule signboard, and captions out of sync without keyword emphasis!"*
    - *Permanent Code Fixes Implemented (`2027-01-03`):*
      - `Video.tsx`: Added optional `HIGHLIGHTS` keyword matching (`#ffe14d` gold-yellow bold `82*k` px emphasis).
      - `roblox.tsx`: Set distinct sibling proportions (`arjun.stud = 0.268` ~`1.23m`, `meenu.stud = 0.195` ~`0.87m`) and exported `RSPECS`.
      - `gates.ts` (`STRICT_GATES = true`): Added **5 hard pre-flight gates** so these defects can NEVER reach CI again:
        1. `TIMELINE_SYNC` (monotonic non-overlapping syllable-aligned `WORDS`, zero silence-bridging `CAPS`)
        2. `ROBLOX_CLIP` (bounding intersection check against `ROBLOX_SOLIDS` counters/benches/walls)
        3. `ROBLOX_OCCL` (camera->subject sightline photobomb check with `OTS_ALLOW`)
        4. `PROP_GAZE` (`dot(headForward, prop - eye) >= 0.50` ensuring characters look AT held props, never blindly flashing paper at lens)
        5. `HORIZON_AUDIT` (36-ray `360°` sweep from `HORIZON_ORIGINS` against `HORIZON_BOXES` — fails if ANY angle sees an empty void to horizon).
      - `SKILL.md`: Added **Section 10** locking kitchen/clinic interior logic, zero giant rule billboards, `10 ms` acoustic valley word alignment, and expressive Pro-Pack tear/emotion swaps.
    - *In-Progress (`24_golden_tears` v3 Rebuild):* Rewriting `timeline.ts`, `solids.ts`, `stage.ts`, `takes.ts`, `set.tsx`, and bumping `VERSION` to `3` (`Room` kitchen + `Seva Clinic` waiting room + 3-ring 360° town + Arjun reading Rx + `147` `10 ms`-valley `WORDS` + yellow `HIGHLIGHTS`).
