// 19_nizhal_unmai_town — "Sarla Aunty Shadow Ragasiyam" (360-deg Sunset Horizon Town).
// Audio-locked verbatim to normalized voice.mp3 (74.109s). END_REAL=76.10s, 2283 frames @30fps.
// WORDS timed strictly from silencedetect (-35dB, d=0.10s) islands; pause-safe CAPS (gap <=0.14s).
export const FPS = 30;
export const TOTAL_FRAMES = 2283;
export const OLD_TOTAL = TOTAL_FRAMES;
export const WORDS: [string, number, number][] = [
  // [0.000..1.929]
  ["Naan",0.000,0.240],["ethukkume",0.240,0.780],["bayappada",0.780,1.300],["maatten",1.300,1.680],["da!",1.680,1.929],
  // [2.257..3.228]
  ["Intha",2.257,2.580],["oorula,",2.580,3.228],
  // [3.336..5.294]
  ["unga",3.336,3.640],["vaai",3.640,3.980],["ennathaan",3.980,4.460],["poi",4.460,4.720],["sonnaalum,",4.720,5.294],
  // [5.479..7.819] (6.57..6.69 is 0.12s <= 0.14s)
  ["unga",5.479,5.800],["nizhal",5.800,6.180],["unmaiya",6.180,6.572],["appadiye",6.691,7.100],["kaatti",7.100,7.400],["kuduthudum.",7.400,7.819],
  // [8.271..10.473]
  ["'Kadan",8.271,8.700],["kedaiyaadhu'-nu",8.700,9.450],["kathura",9.450,9.860],["Annachi-yoda",9.860,10.473],
  // [10.636..12.279]
  ["nizhal,",10.636,11.020],["ragasiyamaa",11.020,11.580],["vadaiya",11.580,11.880],["eduthu",11.880,12.100],["kodukkum!",12.100,12.279],
  // [13.128..15.177]
  ["'Pasikkala'-nu",13.128,13.780],["nadikkura",13.780,14.220],["Krishnan-oda",14.220,14.800],["nizhal",14.800,15.177],
  // [15.343..17.016] (16.09..16.22 = 0.135s)
  ["parotta",15.343,15.720],["kettu",15.720,16.090],["kai",16.225,16.430],["neetti",16.430,16.720],["nikkum!",16.720,17.016],
  // [17.852..19.093]
  ["Aana",17.852,18.080],["innaikku",18.080,18.420],["naanga",18.420,18.700],["maatikittom!",18.700,19.093],
  // [19.468..23.994] (21.29..21.42 = 0.12s)
  ["Enga",19.468,19.720],["street-la",19.720,20.140],["yaaru",20.140,20.440],["ball",20.440,20.720],["pottaalum",20.720,21.295],["pudingi",21.417,21.840],["kizhichiruven-nu",21.840,22.480],["mirattura",22.480,22.880],["Sarla",22.880,23.180],["Aunty",23.180,23.460],["gate-kulla",23.460,23.994],
  // [24.249..25.487]
  ["enga",24.249,24.480],["cricket",24.480,24.840],["ball",24.840,25.060],["vizhundhuruchu.",25.060,25.487],
  // [25.889..28.033] (26.90..27.01 = 0.11s)
  ["Bayathula",25.889,26.400],["nadungikkitte",26.400,26.896],["porch",27.008,27.320],["pakkam",27.320,27.620],["etti",27.620,27.820],["paathom.",27.820,28.033],
  // [28.354..30.248]
  ["Sarla",28.354,28.700],["Aunty",28.700,29.020],["kaiyila",29.020,29.460],["thodappakattai-yoda",29.460,30.248],
  // [30.485..31.810]
  ["'Intha",30.485,30.780],["ball",30.780,31.007],["thirumba",31.110,31.420],["thara",31.420,31.600],["maatten!",31.600,31.810],
  // [32.009..33.344] (split at 32.42..32.73 pause)
  ["Odidu!'-nu",32.009,32.424],["kathunaanga!",32.728,33.344],
  // [33.886..36.552]
  ["Aana",33.886,34.180],["saayangaala",34.180,34.780],["sooriyan",34.780,35.220],["velicham",35.220,35.640],["avanga",35.640,35.920],["pinnaadi",35.920,36.260],["adichappo",36.260,36.552],
  // [36.860..38.096]
  ["vaai",36.860,37.140],["thaan",37.140,37.360],["kathikkitte",37.360,37.780],["irundhuchu",37.780,38.096],
  // [38.404..39.419]
  ["keezha",38.404,38.720],["avanga",38.720,39.040],["nizhal,",39.040,39.419],
  // [39.624..41.192]
  ["andha",39.624,39.880],["ball-a",39.880,40.200],["nenjula",40.200,40.660],["anaichikittu",40.660,41.192],
  // [41.434..42.513]
  ["kanna",41.434,41.760],["thodachittu",41.760,42.200],["ninnuchu.",42.200,42.513],
  // [43.084..44.625]
  ["Ulla",43.084,43.340],["etti",43.340,43.580],["paartha",43.580,43.860],["appo",43.860,44.080],["thaan",44.080,44.280],["purinjidhu...",44.280,44.625],
  // [44.961..47.839]
  ["avanga",44.961,45.280],["chinna",45.280,45.580],["paiyan",45.580,45.920],["padippukkaaga",45.920,46.500],["doora",46.500,46.840],["oorukku",46.840,47.200],["ponadhukku",47.200,47.560],["apparam",47.560,47.839],
  // [48.029..50.540] (48.83..48.94 = 0.11s)
  ["andha",48.029,48.280],["veede",48.280,48.620],["satham",48.620,48.833],["illaama",48.944,49.400],["verichodi",49.400,49.980],["poyirundhuchu.",49.980,50.540],
  // [50.885..52.855]
  ["Pillar",50.885,51.240],["pinnaadi",51.240,51.640],["avanoda",51.640,52.040],["pazhaiya",52.040,52.440],["bat-um",52.440,52.855],
  // [53.063..56.153]
  ["pasanga",53.063,53.460],["varuvaangalaa-nu",53.460,54.160],["dhinamum",54.160,54.620],["senju",54.620,54.960],["vecha",54.960,55.280],["soodaana",55.280,55.720],["murukkum",55.720,56.153],
  // [56.617..57.857]
  ["appadiye",56.617,57.020],["aari",57.020,57.280],["poi",57.280,57.480],["kedandhuchu.",57.480,57.857],
  // [58.266..59.094]
  ["'Sarla",58.266,58.680],["Aunty...'",58.680,59.094],
  // [59.395..61.352]
  ["unga",59.395,59.680],["nizhal",59.680,60.060],["kaatti",60.060,60.420],["kuduthuduche'-nu",60.420,60.960],["sonnadhum",60.960,61.352],
  // [62.141..62.771]
  ["'Sari",62.141,62.380],["tholainga,",62.380,62.771],
  // [63.010..63.664]
  ["murukku",63.010,63.360],["aaridum!",63.360,63.664],
  // [63.973..66.857] (64.69..64.79 = 0.10s)
  ["Saappittu,",63.973,64.689],["naalaikkum",64.790,65.280],["ingeye",65.280,65.680],["cricket",65.680,66.080],["vilaiyaadunga!'-nu",66.080,66.480],["sirichaanga.",66.480,66.857],
  // [67.281..72.364] (68.42..68.56 = 0.135s)
  ["Kovamaa",67.281,67.740],["nadichaalum",67.740,68.421],["unga",68.556,68.820],["pakkathula",68.820,69.340],["sirippu",69.340,69.720],["saththam",69.720,70.120],["kekka",70.120,70.420],["aasappadura",70.420,70.960],["aal",70.960,71.180],["yaaru",71.180,71.480],["unga",71.480,71.720],["street-la",71.720,72.060],["irukkaanga?",72.060,72.364],
  // [72.638..73.239]
  ["Comment",72.638,72.960],["pannunga...",72.960,73.239],
  // [73.508..73.973]
  ["enaa—",73.508,73.973],
];

// Build pause-safe 1-2 word CAPS automatically from WORDS (never bridging >0.14s gaps).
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
  hook_brag: 0.00,
  rule_street: 2.25,
  gag_annachi: 8.27,
  gag_krishnan: 13.13,
  cricket_incident: 17.85,
  sneak_porch: 25.89,
  sunset_reveal: 33.88,
  backstory_porch: 43.08,
  backstory_memory: 45.00,
  backstory_snacks: 50.88,
  busted_melt: 58.26,
  finale_horizon: 67.28,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]),
);
export const WORDS_REAL: [string, number, number][] = WORDS;
export const END_REAL = 76.10;
export const VOICE_END = 76.10;
export const WARP: [number, number][] = [[0, 0], [76.10, 76.10]];
export const warp = (t: number) => t;
// Brief warm sepia memory window showing young Karthik playing in Sarla Aunty's sunlit courtyard.
export const MEMORY_WINDOWS: [number, number][] = [[45.00, 50.54]];
