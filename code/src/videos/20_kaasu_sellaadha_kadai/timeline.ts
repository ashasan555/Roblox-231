// 20_kaasu_sellaadha_kadai — "Kaasu Sellaadha Kadai!" (Audio-locked to 62.746s ElevenLabs Muthu VO).
// END_REAL=64.75s (TOTAL_FRAMES=1943 @30fps). WORDS timed strictly from silencedetect (-35dB, d=0.10s) islands.
export const FPS = 30;
export const TOTAL_FRAMES = 1943;
export const OLD_TOTAL = TOTAL_FRAMES;

export const WORDS: [string, number, number][] = [
  // [0.000..3.501]
  ["Intha",0.000,0.250],["tea",0.250,0.550],["kadai-la",0.550,1.000],["kaasu",1.000,1.350],["kuduthaa,",1.350,1.800],
  ["Annachi",1.800,2.200],["unga",2.200,2.420],["moonjila-ye",2.420,2.850],["thiruppi",2.850,3.160],["veesuvaaru!",3.160,3.501],
  // [3.793..5.309]
  ["Yennaa",3.793,4.160],["inga",4.160,4.420],["kaasu",4.420,4.760],["sellaadhu!",4.760,5.309],
  // [5.712..7.553]
  ["Kadai-la",5.712,6.080],["chinnadhaa",6.080,6.520],["oru",6.520,6.700],["velai",6.700,6.960],["senjaa",6.960,7.260],["podhum—",7.260,7.553],
  // [7.821..9.559]
  ["bench",7.821,8.120],["thudaikkiradhu,",8.120,8.680],["paper",8.680,9.020],["padikkiradhu—",9.020,9.559],
  // [9.749..10.996]
  ["sudachuda",9.749,10.280],["vada",10.280,10.600],["free!",10.600,10.996],
  // [11.950..14.102] (after laugh chuckle 11.35..11.95)
  ["Osi-la",11.950,12.360],["vadainnaa",12.360,12.820],["namma",12.820,13.080],["Krishnan",13.080,13.450],["summaa",13.450,13.780],["iruppaanaa?",13.780,14.102],
  // [14.486..16.726]
  ["Aanaa",14.486,14.800],["namma",14.800,15.080],["Kulla",15.080,15.380],["Kadhir",15.380,15.760],["oru",15.760,15.960],["padi",15.960,16.260],["mela!",16.260,16.726],
  // [17.123..19.562]
  ["Bench",17.123,17.460],["mela",17.460,17.740],["irundha",17.740,18.080],["ore",18.080,18.300],["oru",18.300,18.500],["dhoosi-ya",18.500,18.920],["thatti",18.920,19.240],["vittuttu,",19.240,19.562],
  // [19.729..22.061]
  ["'Velai",19.729,20.120],["mudinjidhu,",20.120,20.660],["naalu",20.660,21.000],["parotta!'-nu",21.000,21.560],["kathinaan.",21.560,22.061],
  // [22.523..23.497] + [23.654..24.646]
  ["Annachi",22.523,22.980],["paathuttu...",22.980,23.497],
  ["ara",23.654,23.920],["biscuit",23.920,24.260],["kuduthaaru!",24.260,24.646],
  // [25.432..26.352]
  ["Annaikku",25.432,25.820],["saayangaalam,",25.820,26.352],
  // [26.636..27.723] + [27.885..28.319]
  ["kizhinja",26.636,27.060],["bag-oda",27.060,27.460],["oru",27.460,27.723],["kutti",27.885,28.080],["paiyan...",28.080,28.319],
  // [28.662..30.820]
  ["pathu",28.662,28.980],["roobaa",28.980,29.320],["kaasoda",29.320,29.665],["thayangi",29.802,30.140],["thayangi",30.140,30.480],["vandhaan.",30.480,30.820],
  // [31.406..33.618]
  ["Annachi",31.406,31.820],["andha",31.820,32.100],["kaasa",32.100,32.440],["thiruppi",32.440,32.820],["avankittaye",32.820,33.280],["kuduthuttu...",33.280,33.618],
  // [33.939..34.732]
  ["'Kaasu",33.939,34.260],["vendaam",34.260,34.560],["da!",34.560,34.732],
  // [35.053..37.323]
  ["Vandhu",35.053,35.340],["okkaandhu",35.340,35.720],["un",35.720,35.880],["school",35.880,36.180],["kadhai",36.180,36.480],["onnu",36.480,36.700],["sollu!'-",36.700,36.942],["naaru.",37.076,37.323],
  // [39.037..39.858] (after warm sigh 38.02..38.49)
  ["Appo",39.037,39.300],["thaan",39.300,39.520],["purinjidhu...",39.520,39.858],
  // [40.325..43.525]
  ["chinna",40.325,40.660],["vayasula",40.660,41.120],["Annachi-yum",41.120,41.580],["pasiyoda",41.580,41.913],["kadai",42.035,42.340],["vaasalla",42.340,42.840],["ninnavaraam.",42.840,43.525],
  // [44.026..46.504]
  ["'Endha",44.026,44.360],["kuzhandhaiyum",44.360,44.780],["pichai",44.780,45.006],["vaangura",45.128,45.520],["maadhiri",45.520,45.880],["saappida",45.880,46.180],["koodaadhu...",46.180,46.504],
  // [46.882..48.888]
  ["thanmaanathoda",46.882,47.520],["saappidanum!'-nu",47.520,48.160],["thaan",48.160,48.380],["intha",48.380,48.620],["rule!",48.620,48.888],
  // [49.391..52.121]
  ["Kadhai",49.391,49.760],["mudichadhum",49.760,50.320],["andha",50.320,50.560],["paiyanukku",50.560,51.020],["sudachuda",51.020,51.460],["vada",51.460,51.760],["kudukka...",51.760,52.121],
  // [52.533..54.646]
  ["adha",52.533,52.820],["paatha",52.820,53.180],["Kadhir",53.180,53.540],["romba",53.540,53.900],["asingappattu,",53.900,54.646],
  // [54.818..57.793]
  ["theruvaiye",54.818,55.340],["perukki",55.340,55.720],["thalli",55.720,56.099],["'bonus",56.223,56.680],["vada!'-nu",56.680,57.180],["sirichaan!",57.180,57.793],
  // [58.368..59.836]
  ["Unga",58.368,58.620],["oorlayum",58.620,58.980],["ippadi",58.980,59.260],["oruthar",59.260,59.540],["irukkaangalaa?",59.540,59.836],
  // [60.450..62.487] (after chuckle 60.12..60.45)
  ["Aanaa",60.450,60.780],["pudhusaa",60.780,61.180],["vandhaa",61.180,61.520],["mattum",61.520,61.820],["gnyaabagam",61.820,62.180],["vachukkonga—",62.180,62.487],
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
  hook_cash: 0.00,
  rule_board: 3.79,
  krishnan_paper: 11.15,
  kadhir_dust: 14.30,
  kadhir_biscuit: 19.65,
  arjun_arrives: 25.10,
  coin_return: 31.10,
  nair_backstory: 38.60,
  arjun_vada: 49.15,
  kadhir_sweep: 52.25,
  finale_smile: 57.95,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 64.75;
export const VOICE_END = 64.75;
export const WARP: [number, number][] = [[0, 0], [64.75, 64.75]];
export const warp = (t: number) => t;
// Warm sepia 3D flashback window showing Young Annachi hungry outside an old stall doorway.
export const MEMORY_WINDOWS: [number, number][] = [[38.90, 43.80]];
