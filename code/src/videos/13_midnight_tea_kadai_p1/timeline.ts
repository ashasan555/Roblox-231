// AUDIO-SYNCED v10: 100% verbatim words matched to voice.mp3 (69.956s) + silencedetect spans.
// Captions finish cleanly at 69.70s so the final 2.26s Tamil note hold (69.70..71.96s) is 100% captionless.
export const FPS = 30;
export const TOTAL_FRAMES = 2159;
export const OLD_TOTAL = TOTAL_FRAMES;

export const WORDS: [string, number, number][] = [
  // t1 (0.00..2.65)
  ["Vidiyarkaalai", 0.00, 0.56], ["3", 0.56, 0.75], ["mani...", 0.75, 1.40],
  ["Chennai.", 1.95, 2.36],
  // t2 (2.65..6.40)
  ["Inji", 2.95, 3.28], ["tea", 3.28, 3.55], ["kothikira", 3.55, 4.18], ["satham", 4.18, 4.52], ["ketta...", 4.52, 4.83],
  ["thirumbi", 5.36, 5.72], ["paakkadha!", 5.72, 6.09],
  // t3 (6.40..21.65)
  ["Mylapore", 6.71, 7.25], ["theru", 7.25, 7.65], ["fulla", 7.65, 8.05], ["neela", 8.05, 8.45], ["panimoottam.", 8.45, 9.04],
  ["Eeramana", 9.51, 10.45], ["road-la", 10.45, 11.40], ["theruvilakku", 11.40, 12.47],
  ["vittu", 12.99, 13.55], ["vittu", 13.55, 14.15], ["eriyudhu.", 14.15, 14.96],
  ["Kovil", 15.42, 15.75], ["pakkathula", 15.75, 16.25], ["oru", 16.25, 16.50], ["pazhaya", 16.50, 16.90], ["shutter", 16.90, 17.18], ["kadai.", 17.18, 17.43],
  ["Ulla", 17.97, 18.22], ["oru", 18.22, 18.42], ["chinna", 18.42, 18.70], ["manja", 18.70, 18.98], ["velicham", 18.98, 19.20], ["mattum.", 19.20, 19.33],
  ["Yaaro", 19.85, 20.32], ["kaathirukkura", 20.32, 20.81], ["maadhiri.", 21.13, 21.50],
  // t4 (21.65..26.80)
  ["Appo", 21.90, 22.38], ["oruthan", 22.38, 23.08], ["odi", 23.08, 23.52], ["varaan...", 23.52, 24.20], ["Krishnan!", 24.20, 25.18],
  ["Moochu", 25.63, 25.92], ["vaangikittu", 25.92, 26.24], ["verthu", 26.24, 26.42], ["poyi...", 26.42, 26.56],
  // t5 (26.80..34.15)
  ["Watch-a", 27.03, 27.68], ["paakuraan...", 27.68, 28.50], ["Mani", 28.50, 28.95], ["moone", 28.95, 29.40], ["kaal.", 29.40, 29.87],
  ["Avanoda", 30.37, 30.78], ["kaaladi", 30.78, 31.15], ["satham...", 31.15, 31.52],
  ["eera", 32.00, 32.32], ["road-la", 32.32, 32.68], ["ethirolikkudhu.", 32.68, 33.15],
  ["Appuram", 33.15, 33.42], ["dhideernu", 33.42, 33.72], ["ninnuduchu.", 33.72, 33.96],
  // t6 (34.15..39.30)
  ["Counter", 34.43, 35.12], ["pinnaadi", 35.12, 35.85], ["oru", 35.85, 36.22], ["nizhal", 36.22, 36.78], ["uruvam.", 36.78, 37.42],
  ["Piththala", 37.93, 38.25], ["tumbler-la", 38.25, 38.58], ["tea", 38.58, 38.82], ["aathuraan!", 38.82, 39.14],
  // t7 (39.30..42.72)
  ["Late", 39.52, 39.88], ["aayiduchu", 39.88, 40.28], ["thambi...", 40.28, 40.52],
  ["paal", 40.52, 40.68], ["oru", 40.68, 40.82], ["mani", 40.82, 40.96], ["neramaa", 40.96, 41.08], ["kothikkudhu...", 41.08, 41.19],
  ["va", 41.43, 41.78], ["kudi.", 41.78, 42.46],
  // t8 (42.72..47.54)
  ["Appo", 42.98, 43.30], ["dhaan", 43.30, 43.62], ["Krishnan", 43.62, 43.95], ["keezha", 43.95, 44.22], ["paathaan.", 44.22, 44.45],
  ["Andha", 44.94, 45.45], ["aalukku...", 45.45, 46.41], ["KAALE", 46.58, 46.96], ["ILLA!", 46.96, 47.32],
  // t9 (47.54..56.24)
  ["Krishnan", 47.76, 48.25], ["padhari", 48.25, 48.72], ["poyi", 48.72, 49.05], ["oduraan!", 49.05, 49.55],
  ["Pinnaadi", 49.55, 50.15], ["thirumbaama,", 50.15, 50.85],
  ["moochu", 50.85, 51.35], ["vidaama,", 51.35, 51.88],
  ["theruvoda", 51.88, 52.38], ["kadaisi", 52.38, 52.85], ["varaikkum", 52.85, 53.35], ["oduraan!", 53.35, 53.85],
  ["Nera", 53.85, 54.22], ["oru", 54.22, 54.48], ["periya", 54.48, 54.85], ["irumbu", 54.85, 55.25], ["gate-la", 55.25, 55.65], ["idikkiraan!", 55.65, 56.02],
  // t10 (56.24..62.42)
  ["Andha", 56.45, 56.78], ["second...", 56.78, 57.08],
  ["Mazhai", 57.46, 57.78], ["nikkudhu.", 57.78, 58.12],
  ["Neramum", 58.54, 58.98], ["nikkudhu.", 58.98, 59.39],
  ["Idhu", 59.86, 60.18], ["saadhaarana", 60.18, 60.62], ["theru", 60.62, 60.92], ["illa,", 60.92, 61.18],
  ["oru", 61.18, 61.42], ["TIME", 61.42, 61.82], ["LOOP!", 61.82, 62.20],
  // t11 (62.42..65.54)
  ["Gate", 62.64, 62.95], ["pakkathula", 62.95, 63.35], ["oru", 63.35, 63.52], ["saavi", 63.52, 63.78], ["kedakku.", 63.78, 64.02],
  ["Adhaip", 64.39, 64.75], ["pottu", 64.75, 65.02], ["thirandhaa...", 65.02, 65.33],
  // t12 (65.54..71.96 — note text slides out & holds captionless from 69.70..71.96)
  ["Ullairundhu", 65.75, 66.32], ["oru", 66.32, 66.58], ["seettu", 66.58, 66.98], ["vazhukkitte", 66.98, 67.42], ["varudhu.", 67.42, 67.73],
  ["Thappikka", 68.18, 68.62], ["innum", 68.62, 68.92], ["rendu", 68.92, 69.25], ["saavi", 69.25, 69.48], ["venum.", 69.48, 69.70],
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
