// AUDIO-SYNCED v12: All 88 measured speech islands micro-verified by direct audio listening (0..69.70s).
// Eliminates the 2-3.5s sentence shift at 10.92..42.46s and locks SHOT_REAL t4..t7 directly to spoken cues.
export const FPS = 30;
export const TOTAL_FRAMES = 2159;
export const OLD_TOTAL = TOTAL_FRAMES;

export const WORDS: [string, number, number][] = [
  // t1 (0.00..2.65)
  ["Vidiyarkaalai", 0.08, 0.54], ["3", 0.54, 0.76], ["mani...", 0.76, 1.40],
  ["Chennai.", 1.96, 2.36],
  // t2 (2.65..6.40)
  ["Inji", 2.98, 3.36], ["tea", 3.42, 3.60], ["kothikira", 3.64, 4.18], ["satham", 4.22, 4.52], ["ketta...", 4.52, 4.82],
  ["thirumbi", 5.36, 5.72], ["paakkadha!", 5.72, 6.08],
  // t3 (6.40..19.55)
  ["Mylapore", 6.72, 7.12], ["theru", 7.12, 7.56], ["fulla", 7.56, 8.04], ["neela", 8.04, 8.50], ["panimoottam.", 8.54, 9.04],
  ["Eeramana", 9.52, 10.12], ["road-la", 10.12, 10.72],
  ["theruvilakku", 10.92, 11.60], ["vittu", 11.72, 11.94], ["vittu", 11.98, 12.22], ["eriyudhu.", 12.22, 12.46],
  ["Kovil", 12.98, 13.40], ["pakkathula", 13.40, 13.84], ["oru", 13.84, 14.00], ["pazhaya", 14.06, 14.42], ["shutter", 14.42, 14.70], ["kadai.", 14.70, 14.94],
  ["Ulla", 15.42, 15.86], ["oru", 15.92, 16.18], ["chinna", 16.18, 16.56], ["manja", 16.56, 16.92], ["velicham", 16.92, 17.26], ["mattum.", 17.30, 17.44],
  ["Yaaro", 17.98, 18.38], ["kaathirukkura", 18.46, 18.96], ["maadhiri.", 18.96, 19.32],
  // t4 (19.55..24.48) — starts right on "Appo oruthan odi varaan... Krishnan!"
  ["Appo", 19.84, 20.10], ["oruthan", 20.10, 20.44], ["odi", 20.44, 20.62], ["varaan...", 20.62, 20.80], ["Krishnan!", 21.14, 21.50],
  ["Moochu", 22.54, 22.96], ["vaangikittu,", 22.96, 23.50],
  ["verthu", 23.56, 24.02], ["poyi...", 24.06, 24.46],
  // t5 (24.48..31.80) — starts right on "watch-a paakuraan... Mani moone kaal."
  ["watch-a", 24.54, 24.86], ["paakuraan...", 24.86, 25.16],
  ["Mani", 25.62, 25.92], ["moone", 25.92, 26.26], ["kaal.", 26.26, 26.56],
  ["Avanoda", 27.04, 27.42], ["kaaladi", 27.42, 27.94], ["satham", 27.98, 28.34],
  ["eera", 28.40, 28.76], ["road-la", 28.76, 29.20], ["ethirolikkudhu.", 29.20, 29.86],
  ["Appuram", 30.36, 30.80], ["dhideernu", 30.80, 31.18], ["ninnuduchu.", 31.18, 31.52],
  // t6 (31.80..37.65) — Counter pinnaadi -> Piththala tumbler-larundhu tea aathuraan!
  ["Counter", 32.00, 32.42], ["pinnaadi", 32.44, 32.90],
  ["oru", 33.12, 33.34], ["nizhal", 33.34, 33.66], ["uruvam.", 33.66, 33.96],
  ["Piththala", 34.42, 34.96], ["tumbler-larundhu", 34.96, 35.74],
  ["avvalo", 35.80, 36.26], ["uyaramaa", 36.26, 36.80], ["tea-ya", 36.84, 37.14], ["aathuraan!", 37.14, 37.42],
  // t7 (37.65..42.72) — Tea Master whisper + lip sync
  ["Late", 37.92, 38.28], ["aayiduchu", 38.28, 38.74], ["thambi...", 38.74, 39.14],
  ["paal", 39.54, 39.84], ["oru", 39.84, 40.06], ["mani", 40.06, 40.36], ["neramaa", 40.36, 40.76], ["kothikkudhu...", 40.76, 41.18],
  ["va", 41.42, 41.72], ["kudi.", 41.76, 42.46],
  // t8 (42.72..47.54)
  ["Appo", 42.98, 43.24], ["dhaan", 43.24, 43.52], ["Krishnan", 43.52, 43.92], ["keezha", 43.92, 44.20], ["paathaan.", 44.20, 44.46],
  ["Andha", 45.60, 45.98], ["aalukku...", 45.98, 46.38], ["KAALE", 46.58, 46.96], ["ILLA!", 46.96, 47.32],
  // t9 (47.54..56.24)
  ["Krishnan", 47.76, 48.20], ["padhari", 48.20, 48.62], ["poyi", 48.62, 48.98], ["oduraan!", 49.06, 49.48],
  ["Pinnaadi", 49.56, 50.02], ["thirumbaama,", 50.08, 50.85],
  ["moochu", 50.85, 51.28], ["vidaama,", 51.32, 51.94],
  ["theruvoda", 52.00, 52.42], ["kadaisi", 52.42, 52.84], ["varaikkum", 52.84, 53.20], ["oduraan!", 53.20, 53.46],
  ["Nera", 53.56, 53.86], ["oru", 53.86, 54.06], ["periya", 54.06, 54.36],
  ["irumbu", 54.44, 54.88], ["gate-la", 54.88, 55.28], ["poi", 55.28, 55.56], ["idikkiraan!", 55.56, 56.02],
  // t10 (56.24..62.42)
  ["Andha", 56.46, 56.76], ["second...", 56.76, 57.08],
  ["Mazhai", 57.46, 57.78], ["nikkudhu.", 57.78, 58.12],
  ["Neramum", 58.54, 58.96], ["nikkudhu.", 58.96, 59.38],
  ["Idhu", 59.88, 60.16], ["saadhaarana", 60.16, 60.62], ["theru", 60.62, 60.88], ["illa,", 60.88, 61.10],
  ["oru", 61.40, 61.56], ["TIME", 61.66, 61.90], ["LOOP!", 61.90, 62.10],
  // t11 (62.42..65.54)
  ["Gate", 62.64, 62.94], ["pakkathula", 62.94, 63.34], ["oru", 63.34, 63.52], ["saavi", 63.52, 63.78], ["kedakku.", 63.78, 64.02],
  ["Adhaip", 64.40, 64.74], ["pottu", 64.74, 65.00], ["thirandhaa...", 65.00, 65.32],
  // t12 (65.54..71.956 — clean hold 69.70..71.956)
  ["Ullairundhu", 65.74, 66.36], ["oru", 66.36, 66.64], ["seettu", 66.70, 67.08],
  ["vazhukkitte", 67.16, 67.44], ["varudhu.", 67.44, 67.72],
  ["Thappikka", 68.18, 68.58], ["innum", 68.58, 68.86], ["rendu", 68.86, 69.16], ["saavi", 69.16, 69.42], ["venum.", 69.42, 69.70],
];

// Pause-safe rapid CAPS: never bridge a pause > 0.14s so captions snap crisp and fast with voice!
export const CAPS: [number, number][] = (() => {
  const out: [number, number][] = [];
  let i = 0;
  while (i < WORDS.length) {
    if (i + 1 < WORDS.length && (WORDS[i + 1][1] - WORDS[i][2]) <= 0.14) {
      out.push([i, i + 1]);
      i += 2;
    } else {
      out.push([i, i]);
      i += 1;
    }
  }
  return out;
})();

export const SHOT_REAL: Record<string, number> = {
  t1: 0.00, t2: 2.65, t3: 6.40, t4: 19.55, t5: 24.48, t6: 31.80,
  t7: 37.65, t8: 42.72, t9: 47.54, t10: 56.24, t11: 62.42, t12: 65.54,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * 30)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 71.956;
export const VOICE_END = 71.956;
export const WARP: [number, number][] = [[0, 0], [71.956, 71.956]];
export const warp = (t: number) => t;
