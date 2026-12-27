# Video 17 (`17_thatha_rent_3000`) — Screenplay & OpenCode Production Spec

## STRICT EXECUTION STAGE RULE
- **Phase 1 NOW (Stage 1 Pre-Flight ONLY):** Build the COMPLETE 3D World, Multi-Room House (Rooms 1, 2, 3 + Veranda + Street), ALL Procedural Props, Characters, Disney-12 + Mute-Proof Acting, and Camera Directing; verify ALL local gates & spatial math (`hooks_audit.py`, temporary `tsx` `set.tsx` parse probe, `camAt()`/`SOLIDS` bounds, `|ry-az| <= 50°`, `gates.ts => PASS hard=0`).
- **DO NOT dispatch `render.yml` yet and DO NOT use paid TTS!** Leave `audio.ts` `voice=null, bed=null` with provisional `timeline.ts` (`~72s` = `2160` frames) until the user uploads ElevenLabs `vo_tamil.mp3`.
- **Phase 2 AFTER `vo_tamil.mp3` arrives:** Lock real `WORDS` / `SHOT_REAL` / `TOTAL_FRAMES` to exact `vo_tamil.mp3 + 2.0s` (or seamless loop hold), synthesize pleasing D-harmonic-minor comedy-horror + emotional warm chord + D-Major finale `bed.mp3`, run `chunks=6` full CI `render.yml`, monitor every 5 minutes, diagnose & patch in **at most 2 cloud renders total**, and deliver finished MP4 + contact sheet!

---

## Step-by-Step Build Order (Per User Direction)
1. **STEP A — Build the Entire World & Every Custom Prop FIRST (`set.tsx` + `solids.ts`):**
   - **Slightly Old Bachelor House (NOT ruined/collapsed — mildly aged middle-class Tamil house with `CanvasTexture` lime plaster, red-oxide/mosaic floor tiles, wooden beams, weathered doors):**
     - **Exterior Veranda & Gate Lane** (`x: -14..0`, `z: -6..+6`): For House Owner key-throw flashback (`rbxdayin` segment) AND final `"ODRA!!"` sprint escape!
     - **Room 1 — Main Bachelor Hall** (`x: 0..6.5`, `z: -3.5..+3.5`): Front doorway (`x=0`), **Switchboard** on inner wall with glowing toggle + Chromium `Noto Sans Tamil Bold` sticky note **`12 மணிக்கப்புறம் லைட் ஆஃப் பண்ணாதே!`**, rotating **Ceiling Fan**, folding **Cot**, center table with torn foil **Parotta** pieces & **Vibuthi** packet (`விபூதி`) + 3D white ash cloud puff cluster, **Wall Clock** (`11:59 -> 12:00`), and the framed **Black-and-White Thatha Wall Photo** (rigged to blink eyelids & rotate subtly toward the room on cue!).
     - **Room 2 — Mirror & Almirah Bedroom** (`x: 6.5..12.0`, `z: -3.5..+3.5`, open real doorway arch from Room 1): Dusty wooden **Mirror** frame (reflective inner plane + bevel wood frame), wooden **Almirah/Cupboard** with creaking doors, cot + glowing **Bedside Lamp** + **Faded Son Photo**, and a **Broomstick (`Thodappam`)** leaning in the corner.
     - **Room 3 — Side Kitchenette / Storage Alcove** (`x: 4.0..9.5`, `z: 3.5..7.2`, real doorway from Room 1/2): Gas stove/shelf, brass kettle/tumbler, spare trunk so every open interior doorway reveals genuine 3D depth.
   - **Dynamic Camera-Aware Wall Culling (`set.tsx`):** Hide exterior/interior wall slabs cleanly ONLY when the active camera sits outside that wall (`showWest/East/North/South` per `16_midnight_lift_b2`), keeping `SOLIDS` accurate for `gates.ts` (`0 OCCL`, `0 CAMIN`).
   - **Cast Rigs (`stage.ts` + `set.tsx`):**
     - **Krishnan** (`kid`, purple hoodie, varied `hd:` expressions — NEVER locked on worried!).
     - **Kulla Kadhir** (`leo`, yellow rocket-tee, varied `hd:` deadpan/angry/ash-covered expressions + visible white powder smudges after vibuthi hit!).
     - **House Owner** (`dad` in casual shirt + veshti, appears only during Day Flashback!).
     - **Thatha Ghost** (custom elderly ghost rig: white veshti + white beard/hair + thick round **old spectacles** + wooden cane; **NOT** footless so it doesn't repeat Tea Master; floats eerily in cold-blue lighting, walks/sits warmly in amber lighting, **flashes glowing RED eyes + grabs giant Broomstick** on snore climax!).

2. **STEP B — Exact Screenplay & Camera Directions (`takes.ts` + `stage.ts`):**
   - **Beat 1 Opening (`hook` 0.0–2.5s):** Krishnan & Kadhir happily walking through the front veranda doorway into Room 1 (`locomotion(..., 'walk')`, `hd:super_happy_joy`, lively arms).
   - **Beat 1b World-Revealing Shot (`world_house` 2.5–5.5s):** Sweeping wide world-revealing `arc`/`dolly` showcasing the slightly old house interior+veranda + `HOOK_BANNER: "₹3,000 RENT: 12 AM LIGHT OFF PANNAADHA!"`.
   - **Beat 2 Switchboard Side-by-Side + Rapid Tak-Tak-Tak (`switch_look` 5.5–10.0s):**
     - First key (`1.4s`): **Krishnan on the LEFT side of frame**, **Switchboard + Tamil note on the RIGHT side of frame** (side-by-side split composition!).
     - Next 3 rapid `smooth: 0` cuts BEFORE the line ends (`~0.4–0.5s` each — *tak-tak-tak*): Switchboard ECU -> Krishnan nervous face ECU (`hd:sweat_it_out`) -> Switchboard warning note ECU!
   - **Beat 2b Parotta Counter & House Owner Flashback (`flashback_owner` 10.0–18.5s):**
     - Kadhir eating parotta foil (`hd:smug`, deadpan) -> snappy `TOD` switch to **Daylight (`rbxdayin`)** exterior gate (`12.5–16.5s`): House Owner stands afar, **throws the metallic key in an arc**, waves fearfully, and **sprints away down the road** (`locomotion(..., 'sprint')`) -> snaps back cleanly to Room 1 night!
   - **Beat 3 Light Switch OFF & 0:22 Wall Photo Clue (`switch_off` + `clue` 18.5–28.5s):**
     - Kadhir hits switch OFF (`pressActionBeat`), cold blue night plunges in, fan blades spin down to `0` (`worldTimeScale`), and camera frames characters WITH the **Thatha Wall Photo clearly visible behind them blinking & turning its head** (`0:22` visual Easter Egg!).
   - **Beat 4 Vadivelu U-Turn & Vibuthi Backfire (`ghost_vibuthi` 28.5–44.5s):**
     - Krishnan `mockPointBeat` boasting -> Thatha Ghost rises behind Mirror (`CU`/`MS` reveal) -> Krishnan instant `cowardHideBeat` behind Kadhir -> grabs Vibuthi packet, blindly flings white ash puff cloud **straight onto Kadhir's face** (white ash burst particles + Kadhir coughing & `hd:grr` glare)!
   - **Beat 5 Emotional Pivot (`emotion` 44.5–57.5s):**
     - Thatha floats slowly, switches light **BACK ON** (warm amber `TOD`!), sits sadly on cot holding faded son photo -> Krishnan & Kadhir melt (`hd:sad`) -> Kadhir turns ON glowing bedside lamp!
   - **Beat 6 Climax Snap (`climax` 57.5–65.0s):**
     - Thatha smiles warmly -> **RED EYES FLASH + `FLASH` + `roll` tilt + giant Broomstick lunge** -> boys sprint screaming out the veranda door (`locomotion(..., 'sprint')`)!
   - **Beat 7 Outro Engagement & Loop (`cta` 65.0–72.0s):**
     - Peeking terrified at cracked door with crisp top-corner cards (`0:22 WALL CLUE?`, `A: LIGHT OFF vs B: ADJUST`, `LIKE 👍 + COMMENT 💬 + TAG FRIEND`) looping cleanly to Beat 1!

3. **STEP C — Viral Reference & Sound-OFF Check (Mandatory Before Finishing Phase 1):**
   - Audit EVERY shot silently (imagine audio muted!): can a viewer immediately understand (1) cheap ₹3,000 old house warning, (2) owner throwing key & fleeing, (3) Kadhir turning light OFF for bill, (4) wall photo blinking, (5) Krishnan coward hide + vibuthi landing on Kadhir's face, (6) Thatha lonely backstory, (7) snore/broom chase, (8) Like & Comment Option A/B + 0:22 clue?
   - Verify **zero** `OCCL`, **zero** `CAMIN`, **zero** backs-to-camera (`|ry-az| <= 50°`), **zero** frozen legs (`locomotion`), **all React hooks before returns (`hooks_audit.py OK`)**, temporary `tsx` probe on `set.tsx` passes, and `VIDEO=17_thatha_rent_3000 gates.ts` prints **`GATES: PASS hard=0`**.
