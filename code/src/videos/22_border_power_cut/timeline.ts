// 22_border_power_cut — "0% Power... Aana Border Thaanduna Power Cut!" (Audio-locked to 94.650s ElevenLabs Muthu VO).
// END_REAL = 2900/30 = 96.6667s (TOTAL_FRAMES = 2900 @30fps). Every WORD & CAP locked to silencedetect (-35dB, d=0.10s).
export const FPS = 30;
export const TOTAL_FRAMES = 2900;
export const OLD_TOTAL = TOTAL_FRAMES;

export const MEMORY_WINDOWS: [number, number][] = [[53.50, 63.30]];

export const WORDS: [string, number, number][] = [
  // [0.000..1.213] + [1.369..2.434]
  ["Oorukke",0.000,0.450],["super",0.450,0.820],["power!",0.820,1.213],
  ["Ivanukku",1.369,1.820],["mattum",1.820,2.140],["ZERO!",2.140,2.434],
  // [2.842..3.416] + [3.603..5.488] + [5.675..6.966] + [7.537..7.826]
  ["Aanaa...",2.842,3.416],
  ["ivan",3.603,3.770],["thirumbi",3.890,4.420],["nadandha",4.420,4.920],["ore",4.920,5.160],["nodi",5.160,5.488],
  ["moththa",5.675,5.913],["oorum",6.121,6.440],["uranju",6.440,6.720],["pochu!",6.720,6.966],
  ["Yen?!",7.537,7.826],
  // [8.445..10.702]
  ["Intha",8.445,8.760],["oorla",8.760,9.272],["Kadhir-ukku",9.478,10.020],["neruppu",10.020,10.380],["power-u,",10.380,10.702],
  // [10.996..12.169]
  ["Krishnan-ukku",10.996,11.580],["super",11.580,11.880],["speed-u,",11.880,12.169],
  // [12.412..14.409]
  ["Arjun-ukku",12.412,13.060],["scooter-aiye",13.060,13.740],["thookura",13.740,14.120],["balam!",14.120,14.409],
  // [14.723..19.420]
  ["Aana",14.723,15.384],["namma",15.488,15.860],["Karthik",15.860,16.280],["chest-la",16.280,16.607],["mattum",16.877,17.019],
  ["eppovum",17.257,17.780],["grey",17.780,18.080],["color-la",18.080,18.520],["ZERO",18.520,18.960],["PERCENT!",18.960,19.420],
  // [19.806..24.698]
  ["Adhanaalaye",19.806,20.520],["ellarum",20.520,21.195],["'Zero",21.363,21.979],["waste,",22.201,22.449],
  ["edhukkuda",22.570,23.020],["inga",23.020,23.260],["sutthura?'-nu",23.260,23.720],["avan",23.720,23.940],["book-a",23.940,24.220],["thattivittu",24.220,24.460],["sirippaanga.",24.460,24.698],
  // [25.297..28.705]
  ["Paavam...",25.297,25.717],["Paati",26.077,26.520],["mattumdhaan",26.520,27.118],["avan",27.262,27.540],["manasu",27.540,27.880],["paarthu",27.880,28.180],["tea",28.180,28.400],["koduppaanga.",28.400,28.705],
  // [29.477..34.155]
  ["Annaikku",29.477,29.816],["porumai",29.923,30.420],["izhandha",30.420,30.860],["pasanga,",30.860,31.140],
  ["Karthik-a",31.300,31.780],["thalli",31.780,32.249],["oor",32.414,32.680],["border",32.680,33.040],["kotta",33.040,33.360],["thaandi",33.360,33.680],["veliya",33.680,33.920],["anuppunaanga!",33.920,34.155],
  // [34.903..36.161] + [36.605..36.902]
  ["Thaanduna",34.903,35.420],["adhe",35.420,35.760],["nodi...",35.760,36.161],
  ["TAMAAR!",36.605,36.902],
  // [37.580..42.694]
  ["Krishnan",37.580,38.080],["parandhu",38.080,38.480],["poi",38.480,38.680],["pettiyila",38.680,39.040],["vizhundhaan,",39.040,39.320],
  ["Arjun",39.320,39.660],["kaiyila",39.660,40.020],["scooter",40.020,40.420],["kaalla",40.420,40.760],["vizhundhuchu,",40.760,41.192],
  ["Kadhir",41.321,41.700],["neruppu",41.700,42.080],["pogaiyaagi",42.080,42.440],["pochu!",42.440,42.694],
  // [43.233..46.007] + [46.307..48.903]
  ["Karthik",43.233,43.760],["oru",43.760,44.040],["adi",44.040,44.360],["ulla",44.360,44.720],["vacchaa",44.720,45.252],["POWER",45.536,45.780],["ON!",45.780,46.007],
  ["Oru",46.307,46.580],["adi",46.580,46.880],["veliya",46.880,47.280],["vacchaa",47.280,47.653],["TOTAL",47.883,48.078],["POWER",48.187,48.520],["CUT!",48.520,48.903],
  // [49.679..51.766] + [52.556..53.230]
  ["Appodhaan",49.679,50.320],["Tea",50.320,50.620],["Master",50.620,51.020],["unmaiya",51.020,51.400],["sonnaaru:",51.400,51.766],
  ["'Muttaal-gala!",52.556,53.230],
  // [53.685..62.884]
  ["Unga",53.685,54.000],["power",54.000,54.380],["ellaam",54.380,54.800],["overload",54.800,55.340],["aagi",55.340,55.660],["ungala",55.660,56.080],["erikkaama",56.080,56.540],["irukka,",56.540,56.790],
  ["chinna",57.056,57.480],["vayasula",57.480,58.020],["irundhe",58.020,58.480],["shock-a",58.480,59.221],
  ["udambula",59.487,60.120],["vaangi",60.120,60.560],["kudukura",60.560,61.080],["SILENT",61.080,61.640],["ENGINE",61.640,62.180],["avandhaanda!'",62.180,62.884],
  // [63.668..67.056]
  ["Adha",63.668,64.080],["kettadhum",64.080,64.680],["kindal",64.680,65.160],["panna",65.160,65.580],["pasanga",65.580,66.080],["moonjellaam",66.080,66.620],["surungipochu.",66.620,67.056],
  // [67.660..70.527]
  ["Saththam",67.660,68.098],["illaama",68.098,68.620],["avanoda",68.620,69.080],["book-a",69.080,69.480],["edutthu",69.480,69.840],["kodutthu",69.840,70.180],["sorry",70.180,70.360],["kettaanga.",70.360,70.527],
  // [71.253..74.756]
  ["Udane",71.253,71.700],["Karthik",71.700,72.017],["border",72.362,72.800],["kottu",72.800,73.180],["mela",73.180,73.540],["kaala",73.540,73.920],["vacchu",73.920,74.280],["sirichitte",74.280,74.540],["sonnaan:",74.540,74.756],
  // [75.299..80.945]
  ["'Step",75.299,75.578],["veliya",75.708,76.120],["vacchaa",76.120,76.480],["power",76.480,76.740],["cut...",76.740,76.983],
  ["inime",77.338,77.657],["teakadai",77.782,78.080],["cup",78.252,78.560],["ellaam",78.560,78.920],["neengadhaan",79.187,79.640],["kazhuvanum,",79.640,80.118],
  ["DEAL-AA?'",80.502,80.945],
  // [82.847..93.777]
  ["Ippo",82.847,83.308],["super",83.545,84.029],["speed-la",84.145,84.620],["cup",84.620,84.980],["kazhuvura",84.980,85.460],["Krishnanaiyum,",85.460,86.100],
  ["aduppa",86.100,86.520],["paththavachu",86.520,86.893],["moonjila",87.112,87.760],["kari",87.760,88.140],["poosikitta",88.140,88.860],["Kadhiraiyum",88.860,89.640],["paarthu...",89.640,90.801],
  ["Karthik-um",91.126,91.740],["Paati-yum",91.740,92.340],["vayiru",92.340,92.760],["kulunga",92.760,93.240],["sirichaanga!",93.240,93.777],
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
  hook_setup: 0.00,
  intro_powers: 8.35,
  bully_paati: 19.65,
  thrown_out: 29.15,
  power_crash: 37.30,
  in_out_test: 43.00,
  tea_master_truth: 49.40,
  guilt_apology: 63.30,
  border_deal: 70.90,
  finale_laugh: 82.65,
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 2900 / 30;
export const VOICE_END = END_REAL;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;

