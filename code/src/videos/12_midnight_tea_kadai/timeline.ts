// Bootstrap timeline for 12_midnight_tea_kadai (exact 4x8s scenes; auto_voice.py regenerates from real TTS).
export const FPS = 30;
export const TOTAL_FRAMES = 960;
export const OLD_TOTAL = TOTAL_FRAMES;
export const WORDS: [string, number, number][] = [["Nadurathiri", 0.0, 1.011], ["mazhaiyila...", 1.011, 2.207], ["oore", 2.207, 2.575], ["thoongipponalum,", 2.575, 4.046], ["indha", 4.046, 4.506], ["theeneer", 4.506, 5.241], ["kadai", 5.241, 5.701], ["mattum", 5.701, 6.253], ["innum", 6.253, 6.713], ["vizhithirukku.", 6.713, 8.0], ["Aaviyezhum", 8.0, 8.808], ["inji", 8.808, 9.131], ["theeneerin", 9.131, 9.939], ["vaasam...", 9.939, 10.667], ["andha", 10.667, 11.071], ["manjal", 11.071, 11.556], ["vilakku", 11.556, 12.121], ["velichathula,", 12.121, 13.172], ["manasoda", 13.172, 13.818], ["ella", 13.818, 14.141], ["sumaiyaiyum", 14.141, 15.03], ["karaikkudhu.", 15.03, 16.0], ["Ovvoru", 16.0, 16.533], ["sottu", 16.533, 16.978], ["mazhaikkum...", 16.978, 18.133], ["oru", 18.133, 18.4], ["glass", 18.4, 18.844], ["soodana", 18.844, 19.467], ["tea.", 19.467, 19.822], ["Amadhiyana", 19.822, 20.711], ["indha", 20.711, 21.156], ["nodiyila,", 21.156, 21.956], ["vera", 21.956, 22.311], ["edhuvume", 22.311, 23.022], ["thevai", 23.022, 23.556], ["illa.", 23.556, 24.0], ["Vidiyaradhukku", 24.0, 25.436], ["munnadi", 25.436, 26.154], ["oru", 26.154, 26.462], ["chinna", 26.462, 27.077], ["aarudhal...", 27.077, 28.205], ["idhudhaan", 28.205, 29.128], ["enga", 29.128, 29.538], ["ooru", 29.538, 29.949], ["nadurathiri", 29.949, 31.077], ["tea", 31.077, 31.385], ["kadai.", 31.385, 32.0]];
export const CAPS: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 17], [18, 19], [20, 21], [22, 23], [24, 24], [25, 26], [27, 28], [29, 30], [31, 31], [32, 33], [34, 35], [36, 37], [38, 39], [40, 40], [41, 42], [43, 44], [45, 46]];
export const SHOT_REAL: Record<string, number> = {"beacon": 0.0, "pour": 8.0, "stillness": 16.0, "promise": 24.0};
export const SHOT_START: Record<string, number> = {"beacon": 0, "pour": 240, "stillness": 480, "promise": 720};
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 32.00;
export const VOICE_END = 32.000;
export const WARP: [number, number][] = [[0, 0], [32.00, 32.00]];
export const warp = (t: number) => t;
