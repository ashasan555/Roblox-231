// AUDIO-SYNCED v8: word spans & beat boundaries locked straight to measured silencedetect spans of voice.mp3 (69.956s).
// Captions finish cleanly at 69.69s so the final 2.27s Tamil note hold (69.69..71.96s) is 100% captionless.
export const FPS = 30;
export const TOTAL_FRAMES = 2159;
export const OLD_TOTAL = TOTAL_FRAMES;

export const WORDS: [string, number, number][] = [
  // t1 (0.00..2.65)
  ["Vidiyarkaalai", 0.00, 0.56], ["3", 0.56, 0.72], ["mani...", 0.72, 1.38],
  ["Chennai.", 1.96, 2.35],
  // t2 (2.65..6.40)
  ["Inji", 2.98, 3.28], ["tea", 3.28, 3.55], ["kothikira", 3.55, 4.18], ["satham", 4.18, 4.52], ["ketta...", 4.52, 4.82],
  ["thirumbi", 5.36, 5.70], ["paakkadha!", 5.70, 6.07],
  // t3 (6.40..21.65)
  ["Mylapore", 6.72, 7.65], ["theru", 7.65, 8.20], ["fulla", 8.20, 8.70], ["neela", 8.70, 9.25], ["panimoottam.", 9.25, 10.65],
  ["Eeramana", 10.65, 11.75], ["road-la", 11.75, 12.60], ["theruvilakku", 12.60, 13.75], ["vittu", 13.75, 14.15], ["vittu", 14.15, 14.50], ["eriyudhu.", 14.50, 14.94],
  ["Kovil", 15.42, 16.05], ["pakkathula", 16.05, 16.85], ["oru", 16.85, 17.20], ["pazhaya", 17.20, 17.85], ["shutter", 17.85, 18.45], ["kadai.", 18.45, 19.33],
  ["Yaaro", 19.85, 20.38], ["kaathirukkura", 20.38, 21.05], ["maadhiri.", 21.05, 21.47],
  // t4 (21.65..26.80)
  ["Appo", 21.91, 22.38], ["oruthan", 22.38, 23.08], ["odi", 23.08, 23.52], ["varaan", 23.52, 24.18], ["Krishnan!", 24.18, 25.16],
  ["Moochu", 25.64, 26.02], ["vaangikittu...", 26.02, 26.55],
  // t5 (26.80..34.15)
  ["Watch-a", 27.04, 27.68], ["paakuraan...", 27.68, 28.58], ["Mani", 28.58, 29.15], ["3:14.", 29.15, 29.86],
  ["Kaaladi", 30.37, 31.18], ["satham...", 31.18, 32.08], ["dhideernu", 32.08, 33.05], ["ninnuduchu.", 33.05, 33.94],
  // t6 (34.15..39.30)
  ["Counter", 34.44, 35.12], ["pinnaadi", 35.12, 35.85], ["oru", 35.85, 36.22], ["nizhal", 36.22, 36.75], ["uruvam.", 36.75, 37.35],
  ["Brass", 37.35, 37.82], ["tumbler-la", 37.82, 38.45], ["tea", 38.45, 38.75], ["aathuraan!", 38.75, 39.13],
  // t7 (39.30..42.72)
  ["Late", 39.52, 39.92], ["aayiduchu", 39.92, 40.68], ["thambi...", 40.68, 41.32], ["va", 41.43, 41.78], ["kudi.", 41.78, 42.44],
  // t8 (42.72..47.54)
  ["Appo", 42.99, 43.42], ["dhaan", 43.42, 43.88], ["keezha", 43.88, 44.44],
  ["Andha", 44.94, 45.45], ["aalukku...", 45.45, 46.28], ["KAALE", 46.59, 46.96], ["ILLA!", 46.96, 47.31],
  // t9 (47.54..56.24)
  ["Krishnan", 47.76, 48.62], ["padhari", 48.62, 49.45], ["poyi", 49.45, 50.05], ["oduraan!", 50.05, 50.95],
  ["Pinnaadi", 50.95, 52.05], ["thirumbaama,", 52.05, 53.35], ["gate-a", 53.35, 54.45], ["nokki", 54.45, 55.20], ["oduraan!", 55.20, 56.01],
  // t10 (56.24..62.42)
  ["Mazhai", 56.46, 57.18], ["nikkudhu.", 57.18, 58.11],
  ["Neramum", 58.55, 59.45], ["nikkudhu.", 59.45, 60.40],
  ["Idhu", 60.40, 60.85], ["oru", 60.85, 61.28], ["TIME", 61.28, 61.72], ["LOOP!", 61.72, 62.18],
  // t11 (62.42..65.54)
  ["Gate", 62.65, 63.05], ["pakkathula", 63.05, 63.55], ["oru", 63.55, 63.76], ["saavi!", 63.76, 64.01],
  ["Adhaip", 64.40, 64.82], ["pottu", 64.82, 65.06], ["thirandhaa...", 65.06, 65.32],
  // t12 (65.54..71.96 — note text slides out & holds captionless from 69.69..71.96)
  ["Ullairundhu", 65.75, 66.38], ["oru", 66.38, 66.65], ["seettu", 66.65, 67.15], ["varudhu!", 67.15, 67.72],
  ["Thappikka", 68.18, 68.62], ["innum", 68.62, 68.92], ["rendu", 68.92, 69.28], ["saavi", 69.28, 69.48], ["venum.", 69.48, 69.69],
];

export const CAPS: [number, number][] = (() => {
  const out: [number, number][] = [];
  for (let i = 0; i < WORDS.length; i += 2) {
    out.push([i, Math.min(i + 1, WORDS.length - 1)]);
  }
  return out;
})();

export const SHOT_REAL: Record<string, number> = {
  t1: 0.00, t2: 2.65, t3: 6.40, t4: 21.65, t5: 26.80, t6: 34.15,
  t7: 39.30, t8: 42.72, t9: 47.54, t10: 56.24, t11: 62.42, t12: 65.54,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * 30)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 71.956;
export const VOICE_END = 71.956;
export const WARP: [number, number][] = [[0, 0], [71.956, 71.956]];
export const warp = (t: number) => t;
