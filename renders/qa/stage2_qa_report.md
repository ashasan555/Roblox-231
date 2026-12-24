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
