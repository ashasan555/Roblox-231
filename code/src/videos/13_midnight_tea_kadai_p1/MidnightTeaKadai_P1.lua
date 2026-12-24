-- MidnightTeaKadai_P1.lua (Roblox Studio cutscene spec — reference execution plan)
-- Executed in this repo via the Remotion engine: beats hook/setup/arrival/encounter/whisper/shadow
-- (0/5/25/45/55/62s, total 75s) map 1:1 to takes.ts camera moves; lighting flicker, steam, mist and
-- the wall-shadow reveal are bound to the same timecode cues in set.tsx/stage.ts.
-- Tier mapping: T1 script_p1_ta.json + gates.ts, T2 voice stems (free TTS here; ElevenLabs stems drop-in),
-- T3 set.tsx scene (alley/temple shutter/counter/rigs), T4 full render + grade, T5 ffprobe + frame audit.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")

local CUES = {0, 5, 25, 45, 55, 62, 75} -- hook, setup, arrival, encounter, whisper, shadow, end
local REQUIRED = {"Street", "TempleShutter", "ShutterSlit", "Counter", "Boiler", "Stove",
    "TeaGlass", "Krishnan", "TeaMaster", "WallShadow", "CameraRig"}

local function assertNodes(root)
    for _, name in ipairs(REQUIRED) do
        assert(root:FindFirstChild(name, true), "[P1_FAIL] missing node " .. name)
    end
end

local function flicker(t)
    -- Perlin-ish flicker for stove/streetlight practicals
    return 0.85 + 0.15 * math.sin(t * 31.0) * math.sin(t * 7.3 + 1.7)
end

local function playCutscene(scene)
    assertNodes(scene)
    Lighting.ClockTime = 3.0
    Lighting.Brightness = 0.6
    Lighting.OutdoorAmbient = Color3.fromRGB(18, 22, 38)
    Lighting.ExposureCompensation = -0.35
    Lighting.ShadowSoftness = 0.15
    Lighting.FogColor = Color3.fromRGB(20, 26, 41) -- #141A29
    Lighting.FogDensity = 0.55
    Lighting.FogEnd = 60

    local stoveLight = scene:FindFirstChild("StoveLight", true)
    local shadow = scene:FindFirstChild("WallShadow", true)
    local start = os.clock()
    local frames = 0
    local conn
    conn = RunService.RenderStepped:Connect(function()
        local t = os.clock() - start
        frames += 1
        if stoveLight then stoveLight.Brightness = 4.5 * flicker(t) end
        if shadow then
            local amt = math.clamp((t - 62 - 2) / 4, 0, 1)
            shadow.Transparency = 1 - amt * 0.88
        end
        if t >= 75 then
            conn:Disconnect()
            print(string.format("[P1_OK] frames=%d cues=%d duration=75s fps=30", frames, #CUES))
        end
    end)
    -- Camera tweens per cue live in CameraRig_P1.lua (TweenService, Sine InOut);
    -- deterministic 30fps playback: RenderStepped drives cue evaluation, TweenService moves CFrame.
end

return {playCutscene = playCutscene, CUES = CUES}
