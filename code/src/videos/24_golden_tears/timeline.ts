// 24_golden_tears — Millisecond-locked to 68 measured speech bursts in voice.mp3 (62.20s speech -> 63.00s / 1890 frames @ 30fps).
export const FPS = 30;
export const TOTAL_FRAMES = 1890;
export const OLD_TOTAL = TOTAL_FRAMES;

export const MEMORY_WINDOWS: [number, number][] = [];

export const WORDS: [string, number, number][] = [
  // Burst 00: [0.00..0.74]
  ["Intha",0.00,0.34],["ooru-la,",0.34,0.74],
  // Burst 01: [0.90..1.80]
  ["yaarukkavadhu",0.90,1.80],
  // Burst 02-03: [1.96..2.90], [3.00..3.34]
  ["manasaara",1.96,2.44],["azhudhaa",2.44,2.90],["mattum",3.00,3.18],["thaan,",3.18,3.34],
  // Burst 04-06: [3.46..3.82], [3.98..4.24], [4.36..4.88]
  ["kanneer",3.46,3.82],["Thanga",3.98,4.24],["Kaasaa",4.36,4.62],["maarum.",4.62,4.88],
  // Burst 07-09: [5.12..5.64], [5.78..6.46]
  ["Nadichaa?",5.12,5.64],["Verum",5.78,6.12],["thanni!",6.12,6.46],
  // Burst 12-13: [7.38..8.12], [8.28..9.60]
  ["Chinna",7.38,7.74],["paiyan",7.74,8.12],["than",8.28,8.50],["naaykkutti-kaaga",8.50,9.14],["azhudhadhum,",9.14,9.60],
  // Burst 15: [9.88..10.82]
  ["takkunu",9.88,10.10],["oru",10.10,10.22],["thanga",10.22,10.42],["kaasu",10.42,10.58],["vizhundhuchu.",10.58,10.82],
  // Burst 16-17: [11.04..12.22], [12.82..14.02]
  ["Idha",11.04,11.24],["paarttha",11.24,11.60],["namma",11.60,11.84],["Kulla",11.84,12.02],["Kadhir,",12.02,12.22],
  ["biryani-kku",12.82,13.42],["kaasu",13.42,13.68],["venum-nu,",13.68,14.02],
  // Burst 18-19: [14.20..15.22], [15.46..16.54]
  ["vengayattha",14.20,14.70],["kannula",14.70,14.98],["thechu,",14.98,15.22],
  ["'Ayyoo!'-nu",15.46,16.12],["katthinaan.",16.12,16.54],
  // Burst 20-21: [16.70..17.60], [17.82..18.36]
  ["Kannu",16.70,16.96],["thaan",16.96,17.20],["sevandhuchu,",17.20,17.60],["kaasu",17.82,18.08],["varala!",18.08,18.36],
  // Burst 23-26: [19.32..20.36], [20.68..21.16], [21.36..22.78]
  ["Annaikku",19.32,19.72],["clinic",19.72,20.04],["vaasal-la,",20.04,20.36],
  ["Arjun",20.68,20.96],["than",20.96,21.16],
  ["kutti",21.36,21.58],["thangachi",21.58,21.96],["marundhu",21.96,22.28],["seettoda",22.28,22.58],["ninnaan.",22.58,22.78],
  // Burst 27-30: [23.20..23.96], [24.36..25.68], [25.78..26.52]
  ["Kadhir",23.20,23.56],["medhuvaa,",23.56,23.96],
  ["'Dey,",24.36,24.64],["orey",24.64,24.88],["oru",24.88,25.04],["sottu",25.04,25.30],["azhudaa,",25.30,25.68],
  ["thanga",25.78,26.04],["kaasu",26.04,26.26],["varum'-naan.",26.26,26.52],
  // Burst 31-32: [26.82..27.86], [28.08..28.54]
  ["Arjun",26.82,27.10],["kanna",27.10,27.34],["irukki",27.34,27.62],["moodinaan.",27.62,27.86],
  ["Oru",28.08,28.20],["sottu",28.20,28.34],["kooda",28.34,28.44],["varala.",28.44,28.54],
  // Burst 33-36: [28.80..29.20], [29.30..29.80], [30.12..30.56]
  ["'Ennadaa",28.80,29.20],["kal",29.30,29.48],["nenjamaa?'-nu",29.48,29.80],["Kadhir",30.12,30.36],["ketka,",30.36,30.56],
  // Burst 37-42: [30.76..32.12], [32.34..32.64], [32.76..33.88], [34.14..35.22], [35.46..36.22], [36.62..37.66]
  ["Arjun",30.76,31.08],["thondai",31.08,31.40],["karakarakka",31.40,31.86],["sonnaan:",31.86,32.12],
  ["'Ava",32.34,32.64],["munnadi",32.76,33.18],["naan",33.18,33.42],["azhudhaa,",33.42,33.88],
  ["ava",34.14,34.36],["bayandhuduvaa",34.36,35.02],["da!",35.02,35.22],
  ["Ava",35.46,35.66],["bayappadakoodadhu-nu...",35.66,36.22],
  ["naan",36.62,36.82],["azhuguradhaye",36.82,37.32],["marandhutten!'",37.32,37.66],
  // Burst 43-44: [37.90..39.04], [39.26..41.08]
  ["Pinnaadi",37.90,38.26],["ninnu",38.26,38.50],["idha",38.50,38.68],["ketta",38.68,38.88],["kutti",38.88,39.04],
  ["thangachi,",39.26,39.74],["annan",39.74,40.10],["kannattha",40.10,40.54],["thadavi",40.54,40.86],["sonnaa:",40.86,41.08],
  // Burst 45-47: [41.34..42.64], [42.88..43.14], [43.36..44.04]
  ["'Annaa...",41.34,41.90],["naan",41.90,42.16],["nalla",42.16,42.40],["irukken,",42.40,42.64],
  ["nee",42.88,43.14],["azhalaam.'",43.36,44.04],
  // Burst 49-52: [45.60..46.66], [46.76..47.58], [47.72..48.46], [48.60..50.02]
  ["Arjun",45.60,45.92],["avala",45.92,46.20],["kattippidichu",46.20,46.66],
  ["odanju",46.76,47.12],["azhudhadhum—",47.12,47.58],
  ["ting",47.72,48.04],["ting-nu",48.04,48.46],
  ["thanga",48.60,48.92],["kaasu-nga",48.92,49.30],["mazhaiyaa",49.30,49.68],["vizhundhuchu!",49.68,50.02],
  // Burst 53-55: [51.04..52.62], [52.74..53.60], [53.72..54.64]
  ["Oramaa",51.04,51.38],["ninnu",51.38,51.66],["mookka",51.66,52.04],["urinji-kittu",52.04,52.62],
  ["irundha",52.74,53.02],["Kadhir",53.02,53.26],["kannula",53.26,53.44],["irundhum",53.44,53.60],
  ["oru",53.72,53.94],["thanga",53.94,54.24],["kaasu",54.24,54.44],["vizha—",54.44,54.64],
  // Burst 58-61: [55.50..56.16], [56.46..56.94], [57.04..57.42]
  ["'Naan",55.50,55.80],["azhala,",55.80,56.16],
  ["thoosu",56.46,56.94],["vizhundhuruchu!'-nu",57.04,57.24],["sirichaan!",57.24,57.42],
  // Burst 62-67: [57.64..58.52], [58.64..58.90], [59.02..60.36], [60.64..60.94], [61.14..61.82], [61.94..62.12]
  ["Yaarukkaaga",57.64,58.18],["neenga",58.18,58.52],
  ["kashtatthulayum",58.64,58.90],
  ["sirichitte",59.02,59.52],["iruppeenga-nu",59.52,59.94],["comment",59.94,60.16],["pannunga...",60.16,60.36],
  ["aanaa",60.64,60.94],["onnu",61.14,61.44],["mattum",61.44,61.82],["nyaabagam",61.82,61.94],["vachukkonga—",61.94,62.12],
];

// Never pair across pauses > 0.08s so cards snap right onto vocal phrases
export const CAPS: [number, number][] = (() => {
  const out: [number, number][] = [];
  let i = 0;
  while (i < WORDS.length) {
    if (i + 1 < WORDS.length && (WORDS[i + 1][1] - WORDS[i][2]) <= 0.08 && WORDS[i][0].length + WORDS[i + 1][0].length <= 15) {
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
  t01_onion_hook:    0.00,
  t02_sign_reveal:   1.85,
  t03_fake_laugh:    3.45,
  t04_puppy_boy:     7.20,
  t05_coin_drop:     9.80,
  t06_kadhir_biryani:11.00,
  t07_kadhir_scream: 14.15,
  t08_kadhir_fail:   16.65,
  t09_clinic_est:    19.25,
  t10_kadhir_ots:    23.10,
  t11_dry_squeeze:   26.70,
  t12_kadhir_rev_ots:28.70,
  t13_arjun_confess: 30.70,
  t14_meenu_react:   34.10,
  t15_arjun_eye_cu:  35.45,
  t16_meenu_touch:   37.85,
  t17_meenu_comfort: 41.25,
  t18_arjun_break:   45.50,
  t19_coin_rain:     47.65,
  t20_kadhir_sniffle:50.90,
  t21_kadhir_thoosu: 55.40,
  t22_loop_outro:    57.60,
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = TOTAL_FRAMES / FPS;
export const VOICE_END = END_REAL;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
