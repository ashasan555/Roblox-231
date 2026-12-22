// Temporary bootstrap timeline for 10_rain_bench_waiting (Rain Bench).
// auto_voice.py will regenerate this from real TTS durations.
export const FPS = 30;
export const TOTAL_FRAMES = 2700;
export const OLD_TOTAL = TOTAL_FRAMES;
export const WORDS: [string, number, number][] = [["Intha",0.0,0.3],["oorula,",(0.3),(0.8)],["rain",(0.8),(1.2)],["peiyum",(1.2),(1.7)],["pothu,",(1.7),(2.1)],["bus",(2.1),(2.4)],["stop",(2.4),(2.7)],["bench-la",(2.7),(3.2)],["ukkara",(3.2),(3.7)],["koodaadhu.",(3.7),(4.4)]];
export const CAPS: [number, number][] = [[0,1],[2,4],[5,8],[9,9]];
export const SHOT_REAL: Record<string, number> = {
  hook: 0.0,
  price: 4.5,
  world: 8.5,
  me: 14.0,
  trigger: 22.0,
  refuse: 30.0,
  escalate: 34.0,
  stop: 42.0,
  storm: 48.0,
  escape: 55.0,
  empty: 66.0,
  twist: 72.0,
  callback: 82.0,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k,v])=>[k, Math.round(v*FPS)]));
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 90.0;
export const VOICE_END = 89.5;
export const WARP: [number, number][] = [[0,0],[90.0,90.0]];
export const warp = (t: number) => t;
