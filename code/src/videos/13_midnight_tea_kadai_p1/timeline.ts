// AUDIO-SYNCED v11: 56 waveform-verified speech islands + pause-safe rapid CAPS (0 bridge across silences).
// Captions finish at 69.70s; 69.70..71.956s holds cleanly captionless on the Tamil note.
export const FPS = 30;
export const TOTAL_FRAMES = 2159;
export const OLD_TOTAL = TOTAL_FRAMES;

export const WORDS: [string, number, number][] = [
  // t1 (0.00..2.65)
  ["Vidiyarkaalai", 0.08, 0.50], ["3", 0.50, 0.72], ["mani...", 0.72, 1.40],
  ["Chennai.", 1.96, 2.36],
  // t2 (2.65..6.40)
  ["Inji", 2.98, 3.30], ["tea", 3.30, 3.55], ["kothikira", 3.55, 4.08], ["satham", 4.08, 4.46], ["ketta...", 4.46, 4.82],
  ["thirumbi", 5.36, 5.72], ["paakkadha!", 5.72, 6.08],
  // t3 (6.40..21.65)
  ["Mylapore", 6.72, 7.22], ["theru", 7.22, 7.56], ["fulla", 7.56, 7.98], ["neela", 7.98, 8.46], ["panimoottam.", 8.46, 9.04],
  ["Eeramana", 9.52, 10.68], ["road-la", 10.92, 11.56], ["theruvilakku", 11.72, 12.46],
  ["vittu", 12.98, 13.48], ["vittu", 13.48, 14.02], ["eriyudhu.", 14.04, 14.94],
  ["Kovil", 15.42, 15.86], ["pakkathula", 15.88, 16.38], ["oru", 16.38, 16.58], ["pazhaya", 16.58, 16.96], ["shutter", 16.96, 17.22], ["kadai.", 17.22, 17.42],
  ["Ulla", 17.98, 18.20], ["oru", 18.20, 18.38], ["chinna", 18.46, 18.70], ["manja", 18.70, 18.92], ["velicham", 18.92, 19.16], ["mattum.", 19.16, 19.32],
  ["Yaaro", 19.84, 20.22], ["kaathirukkura", 20.22, 20.80], ["maadhiri.", 21.14, 21.50],
  // t4 (21.65..26.80)
  ["Appo", 21.92, 22.14], ["oruthan", 22.24, 22.52], ["odi", 22.54, 22.92], ["varaan...", 22.92, 23.48], ["Krishnan!", 23.56, 24.46],
  ["Moochu", 25.62, 25.92], ["vaangikittu", 25.92, 26.22], ["verthu", 26.22, 26.40], ["poyi...", 26.40, 26.56],
  // t5 (26.80..34.15)
  ["Watch-a", 27.04, 27.62], ["paakuraan...", 27.62, 28.34], ["Mani", 28.36, 28.86], ["moone", 28.86, 29.36], ["kaal.", 29.36, 29.86],
  ["Avanoda", 30.38, 30.76], ["kaaladi", 30.76, 31.14], ["satham...", 31.14, 31.52],
  ["eera", 32.00, 32.26], ["road-la", 32.26, 32.56], ["ethirolikkudhu.", 32.56, 32.90],
  ["Appuram", 33.12, 33.40], ["dhideernu", 33.40, 33.68], ["ninnuduchu.", 33.68, 33.94],
  // t6 (34.15..39.30)
  ["Counter", 34.44, 35.06], ["pinnaadi", 35.06, 35.72], ["oru", 35.80, 36.06], ["nizhal", 36.06, 36.78], ["uruvam.", 36.78, 37.42],
  ["Piththala", 37.92, 38.26], ["tumbler-la", 38.26, 38.58], ["tea", 38.58, 38.82], ["aathuraan!", 38.82, 39.14],
  // t7 (39.30..42.72)
  ["Late", 39.54, 39.88], ["aayiduchu", 39.88, 40.28], ["thambi...", 40.28, 40.54],
  ["paal", 40.54, 40.68], ["oru", 40.68, 40.82], ["mani", 40.82, 40.96], ["neramaa", 40.96, 41.08], ["kothikkudhu...", 41.08, 41.18],
  ["va", 41.42, 41.74], ["kudi.", 41.74, 42.46],
  // t8 (42.72..47.54)
  ["Appo", 42.98, 43.26], ["dhaan", 43.26, 43.54], ["Krishnan", 43.54, 43.88], ["keezha", 43.88, 44.16], ["paathaan.", 44.16, 44.44],
  ["Andha", 45.62, 45.98], ["aalukku...", 45.98, 46.38], ["KAALE", 46.58, 46.96], ["ILLA!", 46.96, 47.32],
  // t9 (47.54..56.24)
  ["Krishnan", 47.76, 48.20], ["padhari", 48.20, 48.62], ["poyi", 48.62, 48.98], ["oduraan!", 49.06, 49.46],
  ["Pinnaadi", 49.56, 49.98], ["thirumbaama,", 49.98, 50.42],
  ["moochu", 50.42, 51.18], ["vidaama,", 51.18, 51.92],
  ["theruvoda", 52.00, 52.52], ["kadaisi", 52.52, 52.92], ["varaikkum", 52.92, 53.24], ["oduraan!", 53.24, 53.46],
  ["Nera", 53.58, 53.90], ["oru", 53.90, 54.10], ["periya", 54.10, 54.36],
  ["irumbu", 54.46, 54.88], ["gate-la", 54.88, 55.28], ["poi", 55.28, 55.56], ["idikkiraan!", 55.56, 56.02],
  // t10 (56.24..62.42)
  ["Andha", 56.46, 56.76], ["second...", 56.76, 57.08],
  ["Mazhai", 57.46, 57.78], ["nikkudhu.", 57.78, 58.12],
  ["Neramum", 58.54, 58.96], ["nikkudhu.", 58.96, 59.38],
  ["Idhu", 59.88, 60.16], ["saadhaarana", 60.16, 60.62], ["theru", 60.62, 60.88], ["illa,", 60.88, 61.08],
  ["oru", 61.40, 61.56], ["TIME", 61.66, 61.90], ["LOOP!", 61.90, 62.16],
  // t11 (62.42..65.54)
  ["Gate", 62.64, 62.94], ["pakkathula", 62.94, 63.34], ["oru", 63.34, 63.52], ["saavi", 63.52, 63.78], ["kedakku.", 63.78, 64.02],
  ["Adhaip", 64.40, 64.74], ["pottu", 64.74, 65.00], ["thirandhaa...", 65.00, 65.32],
  // t12 (65.54..71.956 — clean hold 69.70..71.956)
  ["Ullairundhu", 65.74, 66.36], ["oru", 66.36, 66.64], ["seettu", 66.64, 67.08],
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
