// 24_golden_tears v3 — 10 ms acoustic-valley syllable-aligned WORDS (147 tokens) + Gold-Yellow HIGHLIGHTS.
export const FPS = 30;
export const TOTAL_FRAMES = 1890;
export const OLD_TOTAL = TOTAL_FRAMES;

export const MEMORY_WINDOWS: [number, number][] = [];

export const HIGHLIGHTS: string[] = [
  'thanga', 'kaasu', 'kaasaa', 'kaasu-nga', 'verum', 'thanni',
  'biryani-kku', 'ayyoo-nu', 'kal', 'nenjamaa-nu', 'bayandhuduvaa',
  'marandhutten', 'azhalaam', 'ting', 'ting-nu', 'mazhaiyaa',
  'thoosu', 'sirichitte', 'nyaabagam',
];

export const WORDS: [string, number, number][] = [
  ["Intha",0.00,0.36],["ooru-la,",0.36,0.74],
  ["yaarukkavadhu",0.90,1.80],
  ["manasaara",1.96,2.37],["azhudhaa",2.37,2.90],["mattum",3.00,3.12],["thaan,",3.12,3.34],
  ["kanneer",3.46,3.82],["Thanga",3.98,4.24],["Kaasaa",4.36,4.54],["maarum.",4.54,4.88],
  ["Nadichaa?",5.12,5.64],["Verum",5.78,6.17],["thanni!",6.17,6.46],
  ["Chinna",7.38,7.62],["paiyan",7.62,8.12],["than",8.28,8.57],["naaykkutti-kaaga",8.57,9.08],["azhudhadhum,",9.08,9.60],
  ["takkunu",9.88,10.17],["oru",10.17,10.30],["thanga",10.30,10.47],["kaasu",10.47,10.58],["vizhundhuchu.",10.58,10.82],
  ["Idha",11.04,11.24],["paarttha",11.24,11.68],["namma",11.68,11.79],["Kulla",11.79,11.98],["Kadhir,",11.98,12.22],
  ["biryani-kku",12.82,13.28],["kaasu",13.28,13.52],["venum-nu,",13.52,14.02],
  ["vengayattha",14.20,14.65],["kannula",14.65,14.96],["thechu,",14.96,15.22],
  ["'Ayyoo!'-nu",15.46,15.87],["katthinaan.",15.87,16.54],
  ["Kannu",16.70,16.80],["thaan",16.80,17.20],["sevandhuchu,",17.20,17.60],["kaasu",17.82,18.05],["varala!",18.05,18.36],
  ["Annaikku",19.32,19.55],["clinic",19.55,20.01],["vaasal-la,",20.01,20.36],
  ["Arjun",20.68,21.05],["than",21.05,21.16],
  ["kutti",21.36,21.49],["thangachi",21.49,21.78],["marundhu",21.78,22.16],["seettoda",22.16,22.58],["ninnaan.",22.58,22.78],
  ["Kadhir",23.20,23.54],["medhuvaa,",23.54,23.96],
  ["'Dey,",24.36,24.59],["orey",24.59,24.85],["oru",24.85,25.03],["sottu",25.03,25.20],["azhudaa,",25.20,25.68],
  ["thanga",25.78,26.11],["kaasu",26.11,26.28],["varum'-naan.",26.28,26.52],
  ["Arjun",26.82,27.02],["kanna",27.02,27.19],["irukki",27.19,27.52],["moodinaan.",27.52,27.86],
  ["Oru",28.08,28.19],["sottu",28.19,28.29],["kooda",28.29,28.39],["varala.",28.39,28.54],
  ["'Ennadaa",28.80,29.20],["kal",29.30,29.46],["nenjamaa?'-nu",29.46,29.80],["Kadhir",30.12,30.41],["ketka,",30.41,30.56],
  ["Arjun",30.76,30.88],["thondai",30.88,31.17],["karakarakka",31.17,31.74],["sonnaan:",31.74,32.12],
  ["'Ava",32.34,32.64],["munnadi",32.76,33.10],["naan",33.10,33.46],["azhudhaa,",33.46,33.88],
  ["ava",34.14,34.25],["bayandhuduvaa",34.25,35.02],["da!",35.02,35.22],
  ["Ava",35.46,35.70],["bayappadakoodadhu-nu...",35.70,36.22],
  ["naan",36.62,36.88],["azhuguradhaye",36.88,37.09],["marandhutten!'",37.09,37.66],
  ["Pinnaadi",37.90,38.11],["ninnu",38.11,38.32],["idha",38.32,38.47],["ketta",38.47,38.93],["kutti",38.93,39.04],
  ["thangachi,",39.26,39.63],["annan",39.63,40.08],["kannattha",40.08,40.35],["thadavi",40.35,40.64],["sonnaa:",40.64,41.08],
  ["'Annaa...",41.34,41.64],["naan",41.64,41.90],["nalla",41.90,42.34],["irukken,",42.34,42.64],
  ["nee",42.88,43.14],["azhalaam.'",43.36,44.04],
  ["Arjun",45.60,45.82],["avala",45.82,46.20],["kattippidichu",46.20,46.66],
  ["odanju",46.76,47.17],["azhudhadhum—",47.17,47.58],
  ["ting",47.72,48.15],["ting-nu",48.15,48.46],
  ["thanga",48.60,48.88],["kaasu-nga",48.88,49.09],["mazhaiyaa",49.09,49.44],["vizhundhuchu!",49.44,50.02],
  ["Oramaa",51.04,51.42],["ninnu",51.42,51.77],["mookka",51.77,51.98],["urinji-kittu",51.98,52.62],
  ["irundha",52.74,52.98],["Kadhir",52.98,53.10],["kannula",53.10,53.31],["irundhum",53.31,53.60],
  ["oru",53.72,53.90],["thanga",53.90,54.15],["kaasu",54.15,54.30],["vizha—",54.30,54.64],
  ["'Naan",55.50,55.73],["azhala,",55.73,56.16],
  ["thoosu",56.46,56.94],["vizhundhuruchu!'-nu",57.04,57.18],["sirichaan!",57.18,57.42],
  ["Yaarukkaaga",57.64,58.11],["neenga",58.11,58.52],
  ["kashtatthulayum",58.64,58.90],
  ["sirichitte",59.02,59.51],["iruppeenga-nu",59.51,59.81],["comment",59.81,60.07],["pannunga...",60.07,60.36],
  ["aanaa",60.64,60.94],["onnu",61.14,61.42],["mattum",61.42,61.62],["nyaabagam",61.62,61.82],["vachukkonga—",61.94,62.12],
];

// Never pair across pauses > 0.08s so cards snap cleanly to vocal clauses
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
  t02_tear_proof:    1.85,
  t03_fake_water:    3.45,
  t04_puppy_boy:     7.20,
  t05_coin_drop:     9.80,
  t06_kadhir_biryani:11.00,
  t07_kadhir_scream: 14.15,
  t08_kadhir_fail:   16.65,
  t09_clinic_est:    19.25,
  t10_ots_nudge:     22.90,
  t11_dry_squeeze:   26.70,
  t12_kadhir_ask:    28.70,
  t13_arjun_confess: 30.70,
  t14_meenu_listen:  34.10,
  t15_arjun_eye:     35.45,
  t16_meenu_cheek:   37.85,
  t17_meenu_comfort: 41.25,
  t18_sibling_hug:   45.50,
  t19_coin_rain:     47.65,
  t20_kadhir_sniffle:50.90,
  t21_kadhir_thoosu: 55.40,
  t22_town_loop:     57.60,
};

export const SHOT_START: Record<string, number> = {
  t01_onion_hook: 0.00, t02_tear_proof: 1.85, t03_fake_water: 3.45, t04_puppy_boy: 7.20,
  t05_coin_drop: 9.80, t06_kadhir_biryani: 11.00, t07_kadhir_scream: 14.15, t08_kadhir_fail: 16.65,
  t09_clinic_est: 19.25, t10_ots_nudge: 22.90, t11_dry_squeeze: 26.70, t12_kadhir_ask: 28.70,
  t13_arjun_confess: 30.70, t14_meenu_listen: 34.10, t15_arjun_eye: 35.45, t16_meenu_cheek: 37.85,
  t17_meenu_comfort: 41.25, t18_sibling_hug: 45.50, t19_coin_rain: 47.65, t20_kadhir_sniffle: 50.90,
  t21_kadhir_thoosu: 55.40, t22_town_loop: 57.60,
};
export const END_REAL = 63.00;
export const VOICE_END = 62.15;
export const WARP: [number, number][] = [[0, 0], [63, 63]];
export const warp = (t: number) => t;
