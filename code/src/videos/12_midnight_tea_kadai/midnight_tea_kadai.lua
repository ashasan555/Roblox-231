-- Midnight Tea Kadai — supplied one-shot camera plan (reference).
-- Executed in this repo via the Remotion engine: each Lua scene maps to a beat in takes.ts
-- (beacon/pour/stillness/promise, 3 sub-shots each with the same start->end dolly/arc/crane
-- and FOV ramps, clamped 24..55). Tier checks map to: gates.ts (T1/T3), story.json subjects
-- exist in set.tsx (T2), exact 4x8s timeline via duration-matched voice (T4), ffprobe +
-- caption safe-zone audit (T5). See story.json for the full breakdown.
local MidnightTeaKadai = {}
local CONFIG = {
width = 1080,
height = 1920,
fps = 30,
duration = 32.0,
min_fov = 24.0,
max_fov = 55.0,
}
local REQUIRED_NODES = {
"Street", "RainEmitter", "BulbKey", "SteamPlume",
"Boiler", "TeaGlass", "MasterTeaHand", "CameraRig",
}
local function easeInOutCubic(t)
if t < 0.5 then
return 4 * t * t * t
end
local f = (-2 * t + 2)
return 1 - (f * f * f) / 2
end
local function lerp(a, b, t)
return a + (b - a) * t
end
local function lerpVec3(a, b, t)
return { x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t), z = lerp(a.z, b.z, t) }
end
local function clamp(val, lo, hi)
return math.max(lo, math.min(hi, val))
end
local SCENES = {
{
id = 1, name = "BeaconInTheRain", start_t = 0.0, end_t = 8.0,
cam_start = { x = 0.0, y = 0.85, z = 7.5 },
cam_end   = { x = 0.25, y = 1.15, z = 3.2 },
look_at   = { x = 0.0, y = 1.35, z = 0.0 },
fov_start = 42.0, fov_end = 36.0,
},
{
id = 2, name = "TheGoldenPour", start_t = 8.0, end_t = 16.0,
cam_start = { x = -1.2, y = 1.25, z = 1.9 },
cam_end   = { x = 0.85, y = 1.10, z = 1.4 },
look_at   = { x = 0.0, y = 1.05, z = 0.0 },
fov_start = 34.0, fov_end = 28.0,
},
{
id = 3, name = "SteamAndStillness", start_t = 16.0, end_t = 24.0,
cam_start = { x = 0.30, y = 1.02, z = 0.85 },
cam_end   = { x = 0.10, y = 1.08, z = 0.72 },
look_at   = { x = 0.0, y = 1.00, z = 0.0 },
fov_start = 24.0, fov_end = 24.0,
},
{
id = 4, name = "TheMidnightPromise", start_t = 24.0, end_t = 32.0,
cam_start = { x = 0.0, y = 1.20, z = 2.6 },
cam_end   = { x = -0.6, y = 3.10, z = 9.2 },
look_at   = { x = 0.0, y = 1.25, z = 0.0 },
fov_start = 44.0, fov_end = 50.0,
},
}
-- 5-Tier Validation
function MidnightTeaKadai.validate(sceneGraph)
assert(type(CONFIG) == "table", "Tier 1 failed: CONFIG missing")
for _, nodeName in ipairs(REQUIRED_NODES) do
assert(sceneGraph and sceneGraph[nodeName] ~= nil, "Tier 2 failed: missing node " .. nodeName)
end
local prevEnd = 0.0
for _, s in ipairs(SCENES) do
assert(s.fov_start >= CONFIG.min_fov and s.fov_start <= CONFIG.max_fov, "Tier 3 failed: FOV start")
assert(s.fov_end >= CONFIG.min_fov and s.fov_end <= CONFIG.max_fov, "Tier 3 failed: FOV end")
assert(math.abs(s.start_t - prevEnd) < 1e-6, "Tier 4 failed: timeline gap/overlap at scene " .. s.id)
prevEnd = s.end_t
end
assert(math.abs(prevEnd - CONFIG.duration) < 1e-6, "Tier 4 failed: duration mismatch")
assert(CONFIG.width == 1080 and CONFIG.height == 1920, "Tier 5 failed: aspect must be 1080x1920")
return true
end
function MidnightTeaKadai.evaluateFrame(t)
t = clamp(t, 0.0, CONFIG.duration)
for _, s in ipairs(SCENES) do
if t >= s.start_t and t <= s.end_t then
local u = easeInOutCubic((t - s.start_t) / (s.end_t - s.start_t))
return {
scene = s.name,
position = lerpVec3(s.cam_start, s.cam_end, u),
lookAt = s.look_at,
fov = lerp(s.fov_start, s.fov_end, u),
}
end
end
end
return MidnightTeaKadai
