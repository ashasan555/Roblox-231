// 05 NIGHT BUS SEAT 7 (Tamil vernacular script, ~82 s). No recorded VO yet: words are timed as placeholders
// (3.2 words/s) so the full video renders with captions. Replace by running engine/tools/timeline.py over a real voice.
export const FPS = 30;
export const TOTAL_FRAMES = 2460; // 82 s
export const OLD_TOTAL = TOTAL_FRAMES;
// [word, startSec, endSec]
export const WORDS: [string, number, number][] = [
  ['Intha',0.00,0.31],['oorula,',0.31,0.62],['raathiri',0.62,0.94],['bus',0.94,1.25],['aerunaa…',1.25,1.88],
  ['seat',1.88,2.19],['number',2.19,2.50],['7-la',2.50,2.81],['mattum',2.81,3.12],['ukkaaraatheenga.',3.12,3.75],
  ['Ukkaantheengannaa,',4.06,4.69],['andha',4.69,5.00],['bus',5.00,5.31],['ungala',5.31,5.62],['kadaisi',5.62,5.94],['stop-ayum',5.94,6.56],
  ['thaandi…',6.56,7.19],['engeyo',7.19,7.50],['koottitu',7.50,7.81],['poyidum.',7.81,8.44],
  ['Thirumba',8.44,8.75],['vara',8.75,9.06],['maatteenga.',9.06,9.69],
  ['Intha',10.00,10.31],['ooru',10.31,10.62],['raathiri',10.62,10.94],['bus',10.94,11.25],['visithiram.',11.25,11.88],
  ['Driver',11.88,12.19],['yaarunne',12.19,12.50],['theriyaadhu,',12.50,13.12],['mugame',13.12,13.44],['illa.',13.44,13.75],
  ['Seat',14.06,14.38],['1-la',14.38,14.69],['ukkaandhaa',14.69,15.00],['thookkam',15.00,15.31],['varum.',15.31,15.62],
  ['Seat',15.94,16.25],['4-la',16.25,16.56],['ukkaandhaa',16.56,16.88],['pazhaiya',16.88,17.19],['paadal',17.19,17.50],['kaadhula',17.50,17.81],['olikkum.',17.81,18.44],
  ['Aanaa',18.75,19.06],['seat',19.06,19.38],['7…',19.38,19.69],['adhu',19.69,20.00],['mattum',20.00,20.31],['eppavum',20.31,20.62],['kaaliyaa',20.62,20.94],['irukkum.',20.94,21.56],
  ['Yaarum',21.56,21.88],['thoda',21.88,22.19],['maattaanga.',22.19,22.81],
  ['Adhanaala',23.12,23.44],['ore',23.44,23.75],['oru',23.75,24.06],['rule-u:',24.06,24.38],
  ['raathiri',24.38,24.69],['bus-la',24.69,25.00],['seat',25.00,25.31],['number',25.31,25.62],['7-la',25.62,25.94],['ukkaara',25.94,26.25],['koodaadhu.',26.25,26.88],
  ['Naanaa?',27.19,27.50],['Enakku',27.50,27.81],['number',27.81,28.12],['ellaam',28.12,28.44],['konjam',28.44,28.75],['kulappam.',28.75,29.38],
  ['6-um',29.38,29.69],['9-um',29.69,30.00],['enakku',30.00,30.31],['ore',30.31,30.62],['maadhiri',30.62,30.94],['thaan',30.94,31.25],['theriyum.',31.25,31.88],
  ['Appa',32.19,32.50],['eppavum',32.50,32.81],['solluvaaru:',32.81,33.44],
  ['"Aeruradhukku',33.44,33.75],['munnaadi',33.75,34.06],['number-ai',34.06,34.38],['rendu',34.38,34.69],['thadava',34.69,35.00],['paaththudu,',35.00,35.62],['da."',35.62,35.94],
  ['Appuram',36.25,36.56],['oru',36.56,36.88],['naal…',36.88,37.19],['school',37.19,37.50],['tour',37.50,37.81],['late-aachu.',37.81,38.44],
  ['Veedu',38.44,38.75],['poga',38.75,39.06],['raathiri',39.06,39.38],['bus',39.38,39.69],['thaan.',39.69,40.00],
  ['Bus',40.31,40.62],['vandhuchu.',40.62,41.25],['Kadhavu',41.25,41.56],['"kreech"-nu',41.56,42.19],['thirandhuchu.',42.19,42.81],
  ['Ulle',42.81,43.12],['ella',43.12,43.44],['seat-um',43.44,43.75],['full.',43.75,44.06],
  ['Ore',44.38,44.69],['oru',44.69,45.00],['seat',45.00,45.31],['mattum',45.31,45.62],['kaali.',45.62,45.94],
  ['Adhula',45.94,46.25],['periyaa',46.25,46.56],['ezhudhi',46.56,46.88],['vechirukku…',46.88,47.50],['"7"?',47.50,47.81],['"9"?',47.81,48.12],
  ['Enakku',48.12,48.44],['theriyala.',48.44,49.06],
  ['Pinnaadi',49.38,49.69],['koottam',49.69,50.00],['thalludhu.',50.00,50.62],
  ['"Seekiram',50.62,50.94],['ukkaaru',50.94,51.25],['da!"',51.25,51.56],
  ['Naan',51.88,52.19],['appa',52.19,52.50],['sonnadhu',52.50,52.81],['marandhutten.',52.81,53.44],
  ['Ore',53.44,53.75],['thadava',53.75,54.06],['paaththuttu…',54.06,54.69],['ukkaandhutten.',54.69,55.31],
  ['Bus',55.62,55.94],['kelambuchu.',55.94,56.56],['Kadaisi',56.56,56.88],['stop',56.88,57.19],['vandhuchu.',57.19,57.81],
  ['Ellaarum',57.81,58.12],['irangittaanga.',58.12,58.75],['Bus',58.75,59.06],['nikkala.',59.06,59.69],
  ['En',60.00,60.31],['idhayam',60.31,60.62],['"dab',60.62,60.94],['dab".',60.94,61.25],
  ['"Naan',61.25,61.56],['seat',61.56,61.88],['7-la',61.88,62.19],['thaan',62.19,62.50],['ukkaandhuttenaa?"',62.50,63.44],
  ['Medhuvaa',63.75,64.06],['keezha',64.06,64.38],['paakkuren.',64.38,65.00],
  ['Seat',65.00,65.31],['number',65.31,65.62],['thelivaa',65.62,65.94],['therinjuthu',65.94,66.56],['—',66.56,66.72],['9.',66.72,67.03],
  ['Naan',67.03,67.34],['thappichutten!',67.34,68.12],
  ['Aanaa…',68.44,68.75],['pakkathula',68.75,69.06],['ukkaandhirukkura',69.06,69.69],['payani-oda',69.69,70.31],['kaal…',70.31,70.94],
  ['tharaiyaye',70.94,71.25],['thodala.',71.25,71.88],
  ['Andha',72.19,72.50],['bus',72.50,72.81],['innum',72.81,73.12],['nikkala.',73.12,73.75],
  ['Ore',74.06,74.38],['oru',74.38,74.69],['rule-u…',74.69,75.31],
  ['aanaa',75.31,75.62],['naan',75.62,75.94],['ukkaandhadhu',75.94,76.56],['thappaana',76.56,76.88],['seat',76.88,77.19],['illa.',77.19,77.50],
  ['Thappaana',77.81,78.12],['bus.',78.12,78.75],
];
export const VOICE_END = 80.0;
export const END_REAL = 82.0;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
export const WORDS_REAL = WORDS;
// shot start times (seconds, real)
export const SHOT_REAL: Record<string, number> = {
  hook: 0.0,
  price: 4.0,
  world1: 10.0,
  world2: 14.0,
  world3: 18.8,
  rule: 23.1,
  me: 27.2,
  planted: 32.2,
  oneday: 36.2,
  bus: 40.3,
  only: 44.4,
  rush: 49.4,
  mistake: 51.9,
  move: 55.6,
  scare: 60.0,
  twist: 63.8,
  callback: 72.2,
};
// convert to old-frame shot starts
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]));
// captions: 1-2 words at a time, key words yellow
export const CAPS: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 17], [18, 19], [20, 21], [22, 23], [24, 25], [26, 27], [28, 29], [30, 31], [32, 33], [34, 35], [36, 37], [38, 39], [40, 41], [42, 43], [44, 45], [46, 47], [48, 49], [50, 51], [52, 53], [54, 55], [56, 57], [58, 59], [60, 61], [62, 63], [64, 65], [66, 67], [68, 69], [70, 71], [72, 73], [74, 75], [76, 77], [78, 79], [80, 81], [82, 83], [84, 85], [86, 87], [88, 89], [90, 91], [92, 93], [94, 95], [96, 97], [98, 99], [100, 101], [102, 103], [104, 105], [106, 107], [108, 109], [110, 111], [112, 113], [114, 115], [116, 117], [118, 119], [120, 121], [122, 123], [124, 125], [126, 127], [128, 129], [130, 131], [132, 133], [134, 135], [136, 137], [138, 139], [140, 141], [142, 143], [144, 145], [146, 147], [148, 149], [150, 151], [152, 153], [154, 155], [156, 157], [158, 159], [160, 161], [162, 163], [164, 165], [166, 167], [168, 169], [170, 171], [172, 173], [174, 175], [176, 177], [178, 179], [180, 181], [182, 183], [184, 185], [186, 187]];
