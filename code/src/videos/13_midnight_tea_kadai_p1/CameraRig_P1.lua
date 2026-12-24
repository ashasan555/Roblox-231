-- CameraRig_P1.lua (reference spec — executed in-engine as takes.ts)
-- 0:00-0:05  hard cut black -> macro on kerosene stove flame (FOV 30, push-in)
-- 0:05-0:25  slow lateral dolly (Sine InOut) along wet Mylapore street -> temple shutter slit
-- 0:25-0:45  handheld-jitter follow (Perlin sway) pushing in to wristwatch CU (3:14 AM)
-- 0:45-0:55  low-angle over-the-shoulder on Tea Master high-arc pour
-- 0:55-1:02  low-angle CU whisper
-- 1:02-1:15  Dutch-angle whip-pan (roll -8deg) to tall wall shadow behind Krishnan
local TweenService = game:GetService("TweenService")

local SHOTS = {
    {t = 0,  name = "hk_macro_stove",   dur = 5},
    {t = 5,  name = "st_dolly_street",  dur = 20},
    {t = 25, name = "ar_follow_watch",  dur = 20},
    {t = 45, name = "en_ots_pour",      dur = 10},
    {t = 55, name = "wh_master_cu",     dur = 7},
    {t = 62, name = "sh_dutch_shadow",  dur = 13},
}

local function tweenTo(cam, cf, dur)
    local tw = TweenService:Create(cam, TweenInfo.new(dur, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut), {CFrame = cf})
    tw:Play()
    return tw
end

return {SHOTS = SHOTS, tweenTo = tweenTo}
