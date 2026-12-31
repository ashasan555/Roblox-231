// 21_2026_pattaasu_box — "2026 Pattaasu Box!" (Audio-locked to 87.876s ElevenLabs Muthu VO).
// END_REAL=89.87s (TOTAL_FRAMES=2696 @30fps). WORDS timed strictly from silencedetect (-35dB, d=0.10s) speech islands.
export const FPS = 30;
export const TOTAL_FRAMES = 2696;
export const OLD_TOTAL = TOTAL_FRAMES;

export const WORDS: [string, number, number][] = [
  // [0.000..0.898]
  ["Intha",0.000,0.360],["oorula...",0.360,0.898],
  // [1.195..2.491]
  ["December",1.195,1.720],["31",1.720,2.080],["night,",2.080,2.491],
  // [2.834..4.086]
  ["11:55-ku,",2.834,4.086],
  // [4.384..4.858] + [4.991..6.550]
  ["oru",4.384,4.858],["vichitramana",4.991,5.650],["pattaasu",5.650,6.020],["box",6.020,6.240],["open",6.240,6.400],["aagum!",6.400,6.550],
  // [7.142..8.246] + [8.354..9.342] + [9.451..10.773]
  ["Indha",7.142,7.420],["varusham",7.420,7.860],["nee",7.860,8.020],["saadhicha",8.020,8.246],
  ["periya",8.354,8.780],["vishayatha",8.780,9.342],
  ["paper-la",9.451,9.960],["ezhudhi",9.960,10.360],["ulla",10.360,10.560],["pottaa,",10.560,10.773],
  // [11.120..12.952]
  ["12",11.120,11.380],["manikku",11.380,11.780],["gold",11.780,12.080],["pattaasu",12.080,12.500],["vedikkum!",12.500,12.952],
  // [13.430..14.666] + [14.879..15.683]
  ["Onnum",13.430,13.860],["saadhikkalanaa...",13.860,14.666],
  ["karuppu",14.879,15.260],["pogai",15.260,15.480],["dhaan!",15.480,15.683],
  // [16.163..16.779] + [17.084..20.235] + [20.368..20.969]
  ["Naan",16.163,16.380],["Krishnan!",16.380,16.779],
  ["Ennoda",17.084,17.460],["pudhu",17.460,17.740],["scooter",17.740,18.140],["vaanginadha",18.140,18.700],["pottadhum,",18.700,19.240],["sky-la",19.240,19.620],["gold",19.620,19.860],["pattaasu",19.860,20.235],
  ["therichiruchu!",20.368,20.969],
  // [21.364..23.246]
  ["Aanaa",21.364,21.660],["namma",21.660,21.920],["Kulla",21.920,22.180],["Kadhir",22.180,22.520],["summaa",22.520,22.840],["iruppaanaa?",22.840,23.246],
  // [23.607..25.078] + [25.181..26.162]
  ["Naan",23.607,23.860],["1000",23.860,24.220],["reels",24.220,24.560],["paarthen,",24.560,25.078],
  ["100",25.181,25.440],["vada",25.440,25.720],["saapten!",25.720,26.162],
  // [26.405..28.075] + [28.230..29.484]
  ["Idhuve",26.405,26.865],["periya",26.996,27.460],["saadhanai-nu",27.460,28.075],
  ["periya",28.230,28.580],["paper-a",28.580,28.960],["ulla",28.960,29.180],["thallunaan!",29.180,29.484],
  // [29.807..31.135]: POOF & chuckle SFX pause (caption-free so soot face shines!)
  // [31.135..32.643] + [32.783..34.239]
  ["Gold-ukku",31.135,31.880],["badhilaa...",31.880,32.643],
  ["karuppu",32.783,33.240],["pogai",33.240,33.580],["moonjila",33.580,33.920],["adichiduchu!",33.920,34.239],
  // [34.748..35.944] + [36.246..38.563]
  ["Ellarum",34.748,35.220],["sirikkumbodhu,",35.220,35.944],
  ["ange",36.246,36.520],["bench-la",36.520,37.020],["Karthik",37.020,37.420],["mattum",37.420,37.760],["thaniyaa",37.760,38.140],["ukkandhirundhaan.",38.140,38.563],
  // [39.062..40.643] + [40.956..41.453] + [41.698..42.152]
  ["Indha",39.062,39.320],["varusham",39.320,39.680],["avanukku",39.680,40.040],["job",40.040,40.260],["poiduchu,",40.260,40.643],
  ["kadan,",40.956,41.453],["kanneer...",41.698,42.152],
  // [42.414..43.141]: heavy emotional sigh
  // [43.450..46.646]
  ["'Naan",43.450,43.720],["enna",43.720,44.040],["saadhichen?'-nu",44.040,44.680],["blank",44.680,45.060],["paper-a",45.060,45.540],["paathu",45.540,45.980],["nondhu",45.980,46.320],["ponaan!",46.320,46.646],
  // [47.160..48.734] + [49.008..49.888] + [50.148..52.235]
  ["Aanaa",47.160,47.520],["11:59-ku,",47.520,48.734],
  ["kai",49.008,49.280],["nadunga...",49.280,49.888],
  ["oru",50.148,50.340],["chinna",50.340,50.680],["vari",50.680,50.960],["mattum",50.960,51.300],["ezhudhi",51.300,51.680],["box-la",51.680,51.960],["pottaan.",51.960,52.235],
  // [52.753..54.004] + [54.423..55.360] + [55.724..56.646]
  ["Box",52.753,53.060],["aadi",53.060,53.440],["ninnuduchu...",53.440,54.004],
  ["oru",54.423,54.640],["saththamum",54.640,55.120],["illa!",55.120,55.360],
  ["Light-um",55.724,56.140],["off",56.140,56.340],["aayiduchu!",56.340,56.646],
  // [57.153..60.719]
  ["'Enakkum",57.153,57.680],["2026",57.680,58.380],["waste",58.380,58.840],["dhaan...'-nu",58.840,59.278],
  ["Karthik",59.391,59.780],["thirumbi",59.780,60.160],["nadakka",60.160,60.440],["aarambichaan...",60.440,60.719],
  // [61.197..63.954]
  ["Moonu...",61.197,61.860],["rendu...",61.860,62.540],["onnu...",62.540,63.160],["Twelve",63.160,63.540],["o'clock!",63.540,63.954],
  // [64.641..65.537] + [65.787..68.280]
  ["Oru",64.641,64.860],["pattaasu",64.860,65.280],["illa...",65.280,65.537],
  ["ooru",65.787,66.120],["muzhukka",66.120,66.620],["gold",66.620,66.960],["pattaasaa",66.960,67.480],["sky-la",67.480,67.840],["vedichiruchu!",67.840,68.280],
  // [68.677..71.457]
  ["Screen-la",68.677,69.280],["avan",69.280,69.620],["ezhudhina",69.620,70.170],["vari",70.636,70.960],["therinjadhu:",70.960,71.457],
  // [71.767..73.966]
  ["'Perusaa",71.767,72.180],["jeikkala,",72.180,72.560],["aanaa",72.560,72.800],["give",72.800,73.020],["up",73.020,73.180],["pannama",73.180,73.500],["innaikku",73.500,73.720],["varaikkum",73.720,73.840],["nikkuren!'",73.840,73.966],
  // [74.401..77.339]
  ["Kulla",74.401,74.740],["Kadhir",74.740,75.080],["kooda",75.080,75.340],["odi",75.340,75.600],["vandhu",75.600,75.940],["'Respect",75.940,76.380],["maamey!'-nu",76.380,76.780],["kai",76.780,77.020],["koduthaan!",77.020,77.339],
  // [77.714..79.419]
  ["Karthik",77.714,78.180],["moonjila",78.180,78.680],["azhagaana",78.680,79.080],["sirippu!",79.080,79.419],
  // [79.896..82.718]
  ["2026-la",79.896,80.720],["nee",80.720,81.020],["perusaa",81.328,81.720],["jeikkalanaalum",81.720,82.240],["paravaalla,",82.240,82.718],
  // [83.111..85.964]
  ["nee",83.111,83.340],["innum",83.340,83.680],["give",83.680,83.940],["up",83.940,84.120],["pannama",84.120,84.620],["nikkiradhe",84.620,85.140],["oru",85.140,85.360],["gold",85.360,85.640],["medal",85.640,85.820],["dhaan!",85.820,85.964],
  // [86.387..87.026] + [87.352..87.597]
  ["Happy",86.387,86.680],["New",86.680,86.840],["Year!",86.840,87.026],["Adhaan...",87.352,87.597],
];

// Pause-safe 1-2 word CAPS (never bridging pauses >0.14s)
export const CAPS: [number, number][] = (() => {
  const out: [number, number][] = [];
  let i = 0;
  while (i < WORDS.length) {
    if (i + 1 < WORDS.length && (WORDS[i + 1][1] - WORDS[i][2]) <= 0.14 && WORDS[i][0].length + WORDS[i + 1][0].length <= 18) {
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
  hook_box: 0.00,
  rule_gold_smoke: 7.10,
  krishnan_scooter: 16.05,
  kadhir_scam: 23.45,
  karthik_bench: 34.55,
  karthik_flashback: 39.00,
  karthik_note: 47.00,
  false_fail: 52.65,
  countdown_sky: 61.10,
  screen_reveal: 68.55,
  kadhir_respect: 74.30,
  karthik_smile: 77.60,
  newyear_finale: 79.80,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 89.87;
export const VOICE_END = 89.87;
export const WARP: [number, number][] = [[0, 0], [89.87, 89.87]];
export const warp = (t: number) => t;
// Sepia silent flashback window during Karthik's job-loss / debt / tears recall (39.00..46.80s)
export const MEMORY_WINDOWS: [number, number][] = [[39.00, 46.80]];
