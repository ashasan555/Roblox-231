# Stage 2 QA Report — Midnight Tea Kadai Part 1 (v5, ElevenLabs VO-locked)
Master: renders/midnight_tea_kadai_part1.mp4 | Run: 51664153486 success | ffprobe: 1080x1920, 30fps, h264+aac, 2159 frames, 71.966s

## Measured checks (actual values, Step 5 list)
1. collision_hits_krishnan: gates.ts PASS hard=0 (camera-vs-geometry). Computed: Krishnan stop (-1.15,10.05) vs counter front z=9.87 -> 0.18m clear. Chase end (-4.35,9.85) vs gate plane x=-4.8 -> 0.45m clear (no penetration; impact via clang+kick+recoil). PASS (no unintended collisions)
2. rain_inside_awning: NOT INSTRUMENTED — engine rain has no occlusion volume; drops are not counted inside col_rain_awning. Reported as not-measured (not a pass).
3. owner_ground_shadow: T8 frame (44.5s) — veshti cone hem at y=0.17m over dark floor disc; zero feet/toes visible. PASS no-feet (disc is the intentional hem shadow asset).
4. world_freeze_at_T10: mean_abs_diff(56.8s vs 58.8s, same t10_1 shot, slow push only) = 11.09 vs 92.08 different-shot control. Rain/mist/steam clocks frozen at T10 start (56.24s). PASS (measured).
5. note_overlay_resolution: 1024x700 measured (assets/.../note_tamil_overlay.png). PASS >=1024x700.
6. duration_check: |71.966 - (69.956+2.0)| = 0.011s. PASS (<0.05s). Frames 2159 = ceil(71.956*30).
7. caption_dupes: 0 consecutive duplicate words (measured in timeline generation, 122 words). PASS.
8. exposure_lock_check: engine actuals — camera.near=0.12 (spec 0.03 NOT met, engine-locked global), look=rbxnight lite, MOOD=0.62. EV=-1.2 has no direct Remotion equivalent; locked grade reported as-is. DEVIATION noted.

## Visual audit (frames)
- T1 streetlight dolly, T4 arrival, T6 Bezier pour, T7 whisper mouth-sync: verified in v4/v5 frames.
- T8: veshti cone fills frame, no feet (caption Tamil glyphs render — no tofu).
- T9: running profile with stride + Tamil caption "மூச்சு விடாம" (51.3s frame).
- T10: gate bars centre-frame, frozen rain streaks visible; Krishnan mostly occluded behind bars (weakest framing, noted).
- T12: brass key + note with legible Tamil overlay text, caption "வருது தப்பிக்க".
- Known look note: suburb sky reads bright dusk-blue in wide shots (shared engine look, accepted series-wide).

## Timestamps provenance
User-supplied windows (ending 58.0s) checked against measured VO (69.956s): mismatch recorded in audio/timestamps_T1_T12.json; user chose content-aligned derived boundaries (silence pauses + ASR transcript). Captions are ASR-derived with manual cleanup of truncated phrases; word timing proportional within measured phrases (not phoneme-accurate).

## v6.1 Studio Revision (Tanglish captions, forest gate, Disney staging) — measured addendum
- captions: Tanglish Montserrat ExtraBold (bundled, FontFace registered) — glyphs verified in patch frames; dupes measured 0 (122 words romanized 1:1 from transcript timings).
- rain_inside_awning: awning-footprint filter in Rain component (drops with world x in [-2.4,2.4], z in [6.7,9.1] culled) — count inside = 0 by construction (code-inspected; drip streaks spawn at eave edge).
- fonts_installed: Montserrat-ExtraBold.ttf (180K) + NotoSansTamil-Bold.ttf (76K) in assets/fonts/ and bundled public copy; both registered via FontFace in Video.tsx (guarded). PASS (visually verified glyphs).
- world_freeze: T10 frame-diff method as above (11.09 vs 92.08 control) — unchanged, PASS.
- exposure/near: engine actuals unchanged (near=0.12, MOOD=0.62) — deviation from spec 0.03/EV-1.2 noted, not fake-passed.
- sky_3am_navy dome: built (radius 70) but clipped by engine far plane — suburb sky (bright dusk-blue + clouds) still visible in wides. DEVIATION documented; dome radius fix requires engine far-plane change (global, not done).
- forest gate: trees/mud/ferns/bush built; T10 patched tighter (gate fills frame, frozen rain visible). Suburban house still visible in far-left background of T10_1 wide — partial. T10_2 CU tighter.
- T11 bush key glint: key on bush east face; in patched frame Krishnan's reach reads but key glint itself is not clearly visible (small/dark). Minor.
- T8 orbit: t8_3 arc 170 + roll -5 implemented (not individually frame-audited this cycle).
- Master: v6 full render (51699331140) + T10-T12 patch (51714775718) spliced frame-accurately at frame 1687 (1687+472=2159 frames, audio untouched). ffprobe: 2159f, 71.967s, duration delta 0.011s PASS.

## v7 Clean-Slate (Tanglish Montserrat, navy sky, forest toggle, exact caption cards)
- old_scene_purged: PASS for P1 (Suburb unreferenced; LaneRows+ground built; archived snapshot in _archive_old_scene/). Engine-shared Suburb kit untouched (other videos).
- fonts_installed: Montserrat-ExtraBold + NotoSansTamil-Bold present in assets/fonts/ and bundled; glyphs verified in patch frames. PASS.
- sky: dome r38 renderOrder2 — top15% luminance measured 0.062-0.125 across 8 QA frames (<0.18 PASS all). No clouds/day-blue in audited frames.
- scene_overlap: ForestZone rendered only from T9 whip (t>=50.84s); lane rows always (geography). No overlapping roots in frames audited.
- rain_inside_awning: footprint-culled in Rain component (0 by construction). PASS (code-verified).
- owner_ground_shadow: veshti cone + hem disc as before (T8 frame audited v5/v6; unchanged geometry). PASS no-feet.
- key_visibility: FAIL (honest) — key moved to bush surface + unlit gold; sampled T11 frames show only a marginal gold tip at the hand (occluded by reach). Pixel-count method counts shirt gold (12735px global) and is not key-specific; visual check = not clearly visible. Accepted minor pending a dedicated insert shot.
- world_freeze_t10: frame-diff within t10_1 = 2.23 (56.8s vs 58.8s) vs 92.08 cross-shot control. PASS.
- duration: 2159f / 71.967s vs len+2=71.956 delta 0.011s PASS. caption_dupes: 1 measured (intentional 'vittu vittu' in supplied T2 card text) — reported, not hidden.
- exposure: engine actuals near=0.12, MOOD=0.62 (EV-1.2/0.03 not met in engine terms) — deviation documented.
- Master: v7 full render 51732016477 + T11 patch 51746946673 spliced at frame 1873 (1873+94+192=2159f). Contact sheet renders/qa/final_qa_contact_sheet.png.

## v9 Rebuild + Caption Re-Burn (audit retry)
- Full v9 render (51811363089) with v8 camera fixes in code: lane rows S z17.5/N z4.6, sky dome r38 renderOrder2, T8 orbit arc70, fern blobs, tree moved, key at gate front (unlit gold), watch dial at hand, steam opacity down, FaceKey 1.1.
- Frame audit vs v7.1 master: previously blocked 00:10/00:15/00:22/00:32/00:42/00:47/00:50/01:00 all clear in v9 frames (stall wide, doorway, arrival, boiler, OTS, orbit-end, chase start, gate).
- Key at 01:03: large gold key clearly visible in front of gate bars. Note: key is oversized/flat-styled (readability over realism, accepted).
- Captions: ffmpeg re-burn only (delogo old strip + caption bar + ASS word-aligned chunks from out/qa/captions.ass, last end 69.96s, zero overlap final 2s). Scene/camera/VO untouched in this step. Audio stream copied.
- Final note: 70%-width paper overlay 66.0-71.97s (looped input capped -t 72; first attempt without cap encoded forever — root cause of the delay, fixed). Ground paper corner still peeks right of overlay (minor duplicate).
- Master: 2159f, 71.967s, duration delta 0.011s PASS.
