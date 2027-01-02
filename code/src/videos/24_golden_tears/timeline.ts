// 24_golden_tears — Exact spoken timestamps aligned to voice.mp3 (62.20s speech -> 63.00s / 1890 frames @ 30fps).
export const FPS = 30;
export const TOTAL_FRAMES = 1890;
export const OLD_TOTAL = TOTAL_FRAMES;

export const MEMORY_WINDOWS: [number, number][] = [];

export const WORDS: [string, number, number][] = [
  // [0.00..4.90] Hook
  ["Intha",0.00,0.34],["ooru-la,",0.34,0.78],
  ["yaarukkavadhu",0.89,1.62],["manasaara",1.62,2.24],["azhudhaa",2.24,2.78],["mattum",2.78,3.10],["thaan,",3.10,3.36],
  ["kanneer",3.46,3.86],["Thanga",3.97,4.35],["Kaasaa",4.37,4.65],["maarum.",4.65,4.90],
  // [5.12..6.48]
  ["Nadichaa?",5.12,5.68],["Verum",5.79,6.12],["thanni!",6.12,6.48],
  // [6.94..10.93] Puppy proof
  ["Chinna",6.94,7.32],["paiyan",7.32,7.72],["than",7.72,7.96],["naaykkutti-kaaga",7.96,8.98],["azhudhadhum,",8.98,9.61],
  ["takkunu",9.89,10.22],["oru",10.22,10.38],["thanga",10.38,10.64],["kaasu",10.64,10.80],["vizhundhuchu.",10.80,10.93],
  // [11.04..18.39] Kadhir comic onion trick
  ["Idha",11.04,11.30],["paarttha",11.30,11.66],["namma",11.66,11.92],["Kulla",11.92,12.14],["Kadhir,",12.14,12.27],
  ["biryani-kku",12.50,13.18],["kaasu",13.18,13.52],["venum-nu,",13.52,14.03],
  ["vengayattha",14.20,14.84],["kannula",14.84,15.14],["thechu,",15.14,15.32],
  ["'Ayyoo!'-nu",15.47,16.16],["katthinaan.",16.16,16.58],
  ["Kannu",16.69,17.02],["thaan",17.02,17.24],["sevandhuchu,",17.24,17.62],
  ["kaasu",17.83,18.12],["varala!",18.12,18.39],
  // [19.27..26.57] Clinic conflict
  ["Annaikku",19.27,19.72],["clinic",19.72,20.06],["vaasal-la,",20.06,20.37],
  ["Arjun",20.48,20.88],["than",20.88,21.08],["kutti",21.08,21.40],["thangachi",21.40,21.92],["marundhu",21.92,22.36],["seettoda",22.36,22.74],["ninnaan.",22.74,22.94],
  ["Kadhir",23.20,23.52],["medhuvaa,",23.52,23.72],
  ["'Dey,",24.16,24.44],["orey",24.44,24.74],["oru",24.74,24.94],["sottu",24.94,25.24],["azhudaa,",25.24,25.68],["thanga",25.68,26.02],["kaasu",26.02,26.30],["varum'-naan.",26.30,26.57],
  // [26.67..30.58] Dry squeeze
  ["Arjun",26.67,27.06],["kanna",27.06,27.32],["irukki",27.32,27.62],["moodinaan.",27.62,27.88],
  ["Oru",27.98,28.14],["sottu",28.14,28.34],["kooda",28.34,28.46],["varala.",28.46,28.55],
  ["'Ennadaa",28.77,29.24],["kal",29.24,29.46],["nenjamaa?'-nu",29.46,30.08],["Kadhir",30.08,30.36],["ketka,",30.36,30.58],
  // [30.78..37.67] Emotional confession
  ["Arjun",30.78,31.14],["thondai",31.14,31.48],["karakarakka",31.48,31.92],["sonnaan:",31.92,32.14],
  ["'Ava",32.34,32.68],["munnadi",32.68,33.18],["naan",33.18,33.44],["azhudhaa,",33.44,33.91],
  ["ava",34.10,34.34],["bayandhuduvaa",34.34,35.08],["da!",35.08,35.30],
  ["Ava",35.43,35.68],["bayappadakoodadhu-nu...",35.68,36.31],
  ["naan",36.49,36.74],["azhuguradhaye",36.74,37.30],["marandhutten!'",37.30,37.67],
  // [37.87..44.05] Sister comfort
  ["Pinnaadi",37.87,38.30],["ninnu",38.30,38.54],["idha",38.54,38.74],["ketta",38.74,38.94],["kutti",38.94,39.06],
  ["thangachi,",39.26,39.78],["annan",39.78,40.14],["kannattha",40.14,40.58],["thadavi",40.58,40.88],["sonnaa:",40.88,41.10],
  ["'Annaa...",41.31,41.88],["naan",41.88,42.16],["nalla",42.16,42.44],["irukken,",42.44,42.68],
  ["nee",42.88,43.17],["azhalaam.'",43.37,44.05],
  // [44.89..48.48] Coin rain release
  ["Arjun",44.89,45.26],["avala",45.26,45.54],["kattippidichu",45.54,46.04],["odanju",46.04,46.24],["azhudhadhum—",46.24,46.33],
  ["ting",46.43,46.68],["ting-nu",46.68,47.04],["thanga",47.04,47.42],["kaasu-nga",47.42,47.92],["mazhaiyaa",47.92,48.24],["vizhundhuchu!",48.24,48.48],
  // [50.38..57.44] Kadhir funny payoff
  ["Oramaa",50.38,50.80],["ninnu",50.80,51.08],["mookka",51.08,51.50],["urinji-kittu",51.50,52.22],["irundha",52.22,52.66],["Kadhir",52.66,53.04],["kannula",53.04,53.36],["irundhum",53.36,53.61],
  ["oru",53.72,53.94],["thanga",53.94,54.24],["kaasu",54.24,54.48],["vizha—",54.48,54.66],
  ["'Naan",54.88,55.20],["azhala,",55.20,55.58],["thoosu",55.58,55.94],["vizhundhuruchu!'",55.94,56.31],
  ["-nu",56.46,56.72],["sirichaan!",56.72,57.44],
  // [57.65..62.20] Comment bait + Loop
  ["Yaarukkaaga",57.65,58.26],["neenga",58.26,58.56],["kashtatthulayum",58.56,59.26],["sirichitte",59.26,59.78],["iruppeenga-nu",59.78,60.12],["comment",60.12,60.30],["pannunga...",60.30,60.39],
  ["aanaa",60.57,60.96],["onnu",60.96,61.22],["mattum",61.22,61.50],["nyaabagam",61.50,61.88],["vachukkonga—",61.88,62.20],
];

export const CAPS: [number, number][] = (() => {
  const out: [number, number][] = [];
  let i = 0;
  while (i < WORDS.length) {
    if (i + 1 < WORDS.length && (WORDS[i + 1][1] - WORDS[i][2]) <= 0.14 && WORDS[i][0].length + WORDS[i + 1][0].length <= 16) {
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
  t02_water_drops:   1.10,
  t03_sign_reveal:   2.20,
  t04_fake_laugh:    3.45,
  t05_puppy_boy:     6.80,
  t06_coin_drop:     9.60,
  t07_kadhir_biryani:11.04,
  t08_kadhir_scream: 14.15,
  t09_kadhir_fail:   16.65,
  t10_clinic_est:    19.25,
  t11_kadhir_nudge:  22.95,
  t12_dry_squeeze:   26.60,
  t13_kadhir_ask:    28.75,
  t14_arjun_confess: 30.75,
  t15_meenu_hear:    37.75,
  t16_meenu_speak:   41.20,
  t17_arjun_break:   44.75,
  t18_coin_rain:     46.45,
  t19_kadhir_sniffle:50.30,
  t20_kadhir_thoosu: 54.75,
  t21_loop_outro:    57.60,
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = TOTAL_FRAMES / FPS;
export const VOICE_END = END_REAL;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
