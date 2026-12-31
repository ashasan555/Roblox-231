// 22_border_power_cut — "0% Power... Aana Border Thaanduna Power Cut!" (Audio-locked to 80.209s (1.18x) ElevenLabs Muthu VO).
// END_REAL = 2467/30 = 82.2333s (TOTAL_FRAMES = 2467 @30fps). Every WORD & CAP locked to silencedetect (-35dB, d=0.10s).
export const FPS = 30;
export const TOTAL_FRAMES = 2467;
export const OLD_TOTAL = TOTAL_FRAMES;

export const MEMORY_WINDOWS: [number, number][] = [[45.34, 53.64]];

export const WORDS: [string, number, number][] = [
  // [0.000..1.213] + [1.369..2.434]
  ["Oorukke",0.000,0.381],["super",0.381,0.695],["power!",0.695,1.028],
  ["Ivanukku",1.160,1.542],["mattum",1.542,1.814],["ZERO!",1.814,2.063],
  // [2.842..3.416] + [3.603..5.488] + [5.675..6.966] + [7.537..7.826]
  ["Aanaa...",2.408,2.895],
  ["ivan",3.053,3.195],["thirumbi",3.297,3.746],["nadandha",3.746,4.169],["ore",4.169,4.373],["nodi",4.373,4.651],
  ["moththa",4.809,5.011],["oorum",5.187,5.458],["uranju",5.458,5.695],["pochu!",5.695,5.903],
  ["Yen?!",6.387,6.632],
  // [8.445..10.702]
  ["Intha",7.157,7.424],["oorla",7.424,7.858],["Kadhir-ukku",8.032,8.492],["neruppu",8.492,8.797],["power-u,",8.797,9.069],
  // [10.996..12.169]
  ["Krishnan-ukku",9.319,9.814],["super",9.814,10.068],["speed-u,",10.068,10.313],
  // [12.412..14.409]
  ["Arjun-ukku",10.519,11.068],["scooter-aiye",11.068,11.644],["thookura",11.644,11.966],["balam!",11.966,12.211],
  // [14.723..19.420]
  ["Aana",12.477,13.037],["namma",13.125,13.441],["Karthik",13.441,13.797],["chest-la",13.797,14.074],["mattum",14.303,14.423],
  ["eppovum",14.625,15.068],["grey",15.068,15.322],["color-la",15.322,15.695],["ZERO",15.695,16.068],["PERCENT!",16.068,16.458],
  // [19.806..24.698]
  ["Adhanaalaye",16.785,17.390],["ellarum",17.390,17.962],["'Zero",18.104,18.626],["waste,",18.814,19.025],
  ["edhukkuda",19.127,19.508],["inga",19.508,19.712],["sutthura?'-nu",19.712,20.102],["avan",20.102,20.288],["book-a",20.288,20.525],["thattivittu",20.525,20.729],["sirippaanga.",20.729,20.931],
  // [25.297..28.705]
  ["Paavam...",21.438,21.794],["Paati",22.099,22.475],["mattumdhaan",22.475,22.981],["avan",23.103,23.339],["manasu",23.339,23.627],["paarthu",23.627,23.881],["tea",23.881,24.068],["koduppaanga.",24.068,24.326],
  // [29.477..34.155]
  ["Annaikku",24.981,25.268],["porumai",25.358,25.780],["izhandha",25.780,26.153],["pasanga,",26.153,26.390],
  ["Karthik-a",26.525,26.932],["thalli",26.932,27.330],["oor",27.469,27.695],["border",27.695,28.000],["kotta",28.000,28.271],["thaandi",28.271,28.542],["veliya",28.542,28.746],["anuppunaanga!",28.746,28.945],
  // [34.903..36.161] + [36.605..36.902]
  ["Thaanduna",29.579,30.017],["adhe",30.017,30.305],["nodi...",30.305,30.645],
  ["TAMAAR!",31.021,31.273],
  // [37.580..42.694]
  ["Krishnan",31.847,32.271],["parandhu",32.271,32.610],["poi",32.610,32.780],["pettiyila",32.780,33.085],["vizhundhaan,",33.085,33.322],
  ["Arjun",33.322,33.610],["kaiyila",33.610,33.915],["scooter",33.915,34.254],["kaalla",34.254,34.542],["vizhundhuchu,",34.542,34.908],
  ["Kadhir",35.018,35.339],["neruppu",35.339,35.661],["pogaiyaagi",35.661,35.966],["pochu!",35.966,36.181],
  // [43.233..46.007] + [46.307..48.903]
  ["Karthik",36.638,37.085],["oru",37.085,37.322],["adi",37.322,37.593],["ulla",37.593,37.898],["vacchaa",37.898,38.349],["POWER",38.590,38.797],["ON!",38.797,38.989],
  ["Oru",39.243,39.475],["adi",39.475,39.729],["veliya",39.729,40.068],["vacchaa",40.068,40.384],["TOTAL",40.579,40.744],["POWER",40.836,41.119],["CUT!",41.119,41.443],
  // [49.679..51.766] + [52.556..53.230]
  ["Appodhaan",42.101,42.644],["Tea",42.644,42.898],["Master",42.898,43.237],["unmaiya",43.237,43.559],["sonnaaru:",43.559,43.869],
  ["'Muttaal-gala!",44.539,45.110],
  // [53.685..62.884]
  ["Unga",45.496,45.763],["power",45.763,46.085],["ellaam",46.085,46.441],["overload",46.441,46.898],["aagi",46.898,47.169],["ungala",47.169,47.525],["erikkaama",47.525,47.915],["irukka,",47.915,48.127],
  ["chinna",48.353,48.712],["vayasula",48.712,49.169],["irundhe",49.169,49.559],["shock-a",49.559,50.187],
  ["udambula",50.413,50.949],["vaangi",50.949,51.322],["kudukura",51.322,51.763],["SILENT",51.763,52.237],["ENGINE",52.237,52.695],["avandhaanda!'",52.695,53.292],
  // [63.668..67.056]
  ["Adha",53.956,54.305],["kettadhum",54.305,54.814],["kindal",54.814,55.220],["panna",55.220,55.576],["pasanga",55.576,56.000],["moonjellaam",56.000,56.458],["surungipochu.",56.458,56.827],
  // [67.660..70.527]
  ["Saththam",57.339,57.710],["illaama",57.710,58.153],["avanoda",58.153,58.542],["book-a",58.542,58.881],["edutthu",58.881,59.186],["kodutthu",59.186,59.475],["sorry",59.475,59.627],["kettaanga.",59.627,59.769],
  // [71.253..74.756]
  ["Udane",60.384,60.763],["Karthik",60.763,61.031],["border",61.324,61.695],["kottu",61.695,62.017],["mela",62.017,62.322],["kaala",62.322,62.644],["vacchu",62.644,62.949],["sirichitte",62.949,63.169],["sonnaan:",63.169,63.353],
  // [75.299..80.945]
  ["'Step",63.813,64.049],["veliya",64.159,64.508],["vacchaa",64.508,64.814],["power",64.814,65.034],["cut...",65.034,65.240],
  ["inime",65.541,65.811],["teakadai",65.917,66.169],["cup",66.315,66.576],["ellaam",66.576,66.881],["neengadhaan",67.108,67.492],["kazhuvanum,",67.492,67.897],
  ["DEAL-AA?'",68.222,68.597],
  // [82.847..93.777]
  ["Ippo",70.209,70.600],["super",70.801,71.211],["speed-la",71.309,71.712],["cup",71.712,72.017],["kazhuvura",72.017,72.424],["Krishnanaiyum,",72.424,72.966],
  ["aduppa",72.966,73.322],["paththavachu",73.322,73.638],["moonjila",73.824,74.373],["kari",74.373,74.695],["poosikitta",74.695,75.305],["Kadhiraiyum",75.305,75.966],["paarthu...",75.966,76.950],
  ["Karthik-um",77.225,77.746],["Paati-yum",77.746,78.254],["vayiru",78.254,78.610],["kulunga",78.610,79.017],["sirichaanga!",79.017,79.472],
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
  intro_powers: 7.08,
  bully_paati: 16.65,
  thrown_out: 24.70,
  power_crash: 31.61,
  in_out_test: 36.44,
  tea_master_truth: 41.86,
  guilt_apology: 53.64,
  border_deal: 60.09,
  finale_laugh: 70.04,
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 2467 / 30;
export const VOICE_END = END_REAL;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;

