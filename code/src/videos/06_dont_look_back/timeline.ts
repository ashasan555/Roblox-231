export const FPS = 30;
export const TOTAL_FRAMES = 2400; // 80s
export const OLD_TOTAL = TOTAL_FRAMES;
export const WORDS: [string, number, number][] = [
  ['Intha',0.0,0.31],['oorula,',0.31,0.62],['nalliravu',0.62,0.94],['aana',0.94,1.25],['apparam…',1.25,1.75],
  ['yaaraavadhu',1.75,2.06],['unga',2.06,2.38],['pera',2.38,2.69],['koopitta,',2.69,3.19],
  ['thirumbi',3.19,3.5],['mattum',3.5,3.81],['paakkaadha.',3.81,4.44],
  ['Thirumbi',4.75,5.06],['paattheengannaa,',5.06,5.69],['koopittavanga',5.69,6.12],['edathula',6.12,6.44],['nee',6.44,6.75],['maattippe.',6.75,7.38],
  ['Avanga',7.38,7.69],['unga',7.69,8.0],['vaazhkai-la',8.0,8.44],['nadandhu',8.44,8.75],['poyiduvaanga.',8.75,9.5],
  ['Raathiri',9.81,10.12],['theru',10.12,10.44],['romba',10.44,10.75],['amaidhi.',10.75,11.38],
  ['Aanaa',11.38,11.69],['moolaila',11.69,12.0],['irundhu',12.0,12.31],['appappo',12.31,12.62],['peru',12.62,12.94],['koopidura',12.94,13.25],['satham',13.25,13.56],['varum.',13.56,14.0],
  ['Sila',14.31,14.62],['neram',14.62,14.94],['adhu',14.94,15.25],['amma',15.25,15.56],['kural',15.56,15.88],['maadhiri.',15.88,16.38],
  ['Sila',16.38,16.69],['neram',16.69,17.0],['nanban',17.0,17.31],['kural',17.31,17.62],['maadhiri.',17.62,18.12],
  ['Kekka',18.12,18.44],['paasamaa',18.44,18.75],['irukkum.',18.75,19.25],
  ['Aanaa',19.56,19.88],['thirumbi',19.88,20.19],['paatha',20.19,20.5],['oru',20.5,20.81],['paiyan…',20.81,21.31],
  ['adutha',21.31,21.62],['naal',21.62,21.94],['avan',21.94,22.25],['veede',22.25,22.56],['avanai',22.56,22.88],['adalaam',22.88,23.19],['theriyalannu',23.19,23.69],['sonnuchu.',23.69,24.25],
  ['Adhanaala',24.56,24.88],['ore',24.88,25.19],['oru',25.19,25.5],['rule-u:',25.5,25.88],
  ['nalliravukku',25.88,26.25],['apparam',26.25,26.56],['peru',26.56,26.88],['kettaalum',26.88,27.25],['thirumbi',27.25,27.56],['paakka',27.56,27.88],['koodaadhu.',27.88,28.5],
  ['Naanaa?',28.81,29.12],['En',29.12,29.44],['peru',29.44,29.75],['Karthi.',29.75,30.25],
  ['Enakku',30.25,30.56],['kaadhu',30.56,30.88],['konjam',30.88,31.19],['mandham.',31.19,31.69],
  ['Rendu',31.69,32.0],['thadava',32.0,32.31],['koopittaa',32.31,32.69],['thaan',32.69,33.0],['kekkum.',33.0,33.5],
  ['Paati',33.81,34.12],['eppavum',34.12,34.44],['solluvaa:',34.44,35.0],
  ['"Karthi,',35.0,35.31],['kaadhu',35.31,35.62],['kekkalannaa',35.62,36.0],['paravaayilla…',36.0,36.62],
  ['thala',36.62,36.94],['thiruppaadha.',36.94,37.5],['Kannu',37.5,37.81],['moodu,',37.81,38.12],['nada."',38.12,38.62],
  ['Appuram',38.94,39.25],['oru',39.25,39.56],['naal…',39.56,40.0],
  ['cricket',40.0,40.31],['vilayaadittu',40.31,40.75],['late-aa',40.75,41.06],['vandhen.',41.06,41.56],
  ['Theru',41.56,41.88],['kaali.',41.88,42.25],['Mani',42.25,42.56],['12',42.56,42.88],['thaanduchu.',42.88,43.5],
  ['Thideernu',43.81,44.12],['pinnaadi:',44.12,44.62],
  ['"Karthi…',44.94,45.44],['Karthi…"',45.44,46.0],
  ['Adhe',46.31,46.62],['amma',46.62,46.94],['kural.',46.94,47.44],
  ['Romba',47.44,47.75],['medhuvaa.',47.75,48.25],
  ['"Daa,',48.25,48.56],['thirumbi',48.56,48.88],['paa',48.88,49.19],['daa…"',49.19,49.75],
  ['En',50.06,50.38],['kai',50.38,50.69],['nadunguchu.',50.69,51.25],
  ['Aanaa',51.25,51.56],['paati',51.56,51.88],['sonnadhu',51.88,52.25],['nyaabagam',52.25,52.62],['vandhuchu.',52.62,53.25],
  ['Naan',53.25,53.56],['thirumbala.',53.56,54.19],
  ['Oru',54.5,54.81],['adi…',54.81,55.25],['innoru',55.25,55.56],['adi…',55.56,56.0],
  ['jannal',56.0,56.31],['kitta',56.31,56.62],['vandhutten.',56.62,57.25],
  ['Jannal',57.56,57.88],['kannadi-la',57.88,58.25],['en',58.25,58.56],['mugam',58.56,58.88],['therinjuthu.',58.88,59.5],
  ['Naan',59.81,60.12],['thirumbave',60.12,60.5],['illa…',60.5,61.0],
  ['aanaa',61.31,61.62],['kannadi',61.62,61.94],['ulla',61.94,62.25],['en',62.25,62.56],['vaaye',62.56,62.88],
  ['"Karthi…"',62.88,63.5],['nu',63.5,63.81],['koopidudhu.',63.81,64.5],
  ['Andha',64.81,65.12],['naal-la',65.12,65.44],['irundhu',65.44,65.75],['peru',65.75,66.06],['kettaa',66.06,66.38],['naan',66.38,66.69],['thirumba',66.69,67.0],['maatten.',67.0,67.62],
  ['Enna',67.94,68.25],['koopidradhu',68.25,68.75],['pinnaadi',68.75,69.06],['illa…',69.06,69.56],
  ['kannadikkulla.',69.88,70.75],
];
export const VOICE_END = 72.0;
export const END_REAL = 75.0;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
export const WORDS_REAL = WORDS;
export const SHOT_REAL: Record<string, number> = {
  hook: 0.0,
  price: 4.7,
  world1: 9.8,
  world2: 14.3,
  world3: 19.5,
  rule: 24.5,
  me: 28.8,
  planted: 33.8,
  oneday: 38.9,
  call: 43.8,
  tempt: 46.3,
  sweat: 50.0,
  walk: 54.5,
  twist: 57.5,
  callback: 64.8,
};
export const SHOT_START: Record<string, number> = Object.fromEntries(Object.entries(SHOT_REAL).map(([k, v]) => [k, Math.round(v * FPS)]));
export type Cap = {t0: number; t1: number; text: string; color?: string};
const Y = '#FFD400';
function capsFromWords(words: [string, number, number][], size = 2): Cap[] {
  const out: Cap[] = [];
  for (let i = 0; i < words.length; i += size) {
    const chunk = words.slice(i, i + size);
    const text = chunk.map((w) => w[0]).join(' ');
    const hi = /paakkaadha|thirumbala|kannadikkulla|Karthi|rule|koodaadhu|maatten/i.test(text);
    out.push({t0: chunk[0][1], t1: chunk[chunk.length - 1][2] + 0.05, text, color: hi ? Y : '#FFFFFF'});
  }
  return out;
}
export const CAPS: Cap[] = capsFromWords(WORDS, 2);
