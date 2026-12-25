// Midnight Tea Kadai Part 1 — Voice-Synced Rapid Multi-Beat Pacing (34 Snappy Takes + Isolated Scene 1/2).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {span} from '../../engine/core/clock';

export const PROPS: Props = {};

const D = (beat: string) => Math.max(1, span(beat)[1] - span(beat)[0]);
const A = (beat: string, f: number) => span(beat)[0] + D(beat) * f;
const S = (name: string, beat: string, f: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Parameters<typeof K>[6] = {}): Take =>
  ({name, why: `${beat} @${f}: ${name}`, keys: [K(A(beat, f), [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.04, ...o})]});

const P = {
  lampHead:   'pos:-2.9,3.04,8.06,0.46',
  puddleRoad: 'pos:-1.6,0.45,9.4,0.85',
  stove:      'pos:-1.35,1.26,9.55,0.34',
  stoveGlass: 'pos:-0.85,1.24,9.62,0.42',
  stallWide:  'pos:0.0,1.35,8.8,1.05',
  temple:     'pos:-3.35,1.25,7.15,0.92',
  templeSlit: 'pos:-3.35,0.55,7.25,0.62',
  doorwayPeek:'pos:0.15,1.40,8.9,0.75',
  boiler:     'pos:0.85,1.38,9.55,0.55',
  masterPrep: 'pos:0.15,1.42,9.2,0.55',
  pour:       'pos:-0.05,1.38,9.60,0.46',
  masterFace: 'pos:0.15,1.52,8.92,0.36',
  ots:        'pos:-0.65,1.35,9.75,1.05',
  krishMid:   'pos:-2.75,1.02,10.05,0.95',
  krishStop:  'pos:-1.25,1.08,10.05,0.68',
  krishFaceCU:'pos:-1.15,1.25,10.05,0.36',
  watchCU:    'pos:-0.98,1.14,9.75,0.32',
  krishStreet:'pos:-1.15,1.18,10.05,0.72',
  hem:        'pos:2.65,0.28,9.45,0.46',
  ownerSide:  'pos:2.65,1.05,9.45,0.88',
  krishJump:  'pos:-1.45,1.24,10.40,0.42',
  // Chase Scene 1 (Tea Stall receding, x=-1.15 -> -6.8) -> Scene 2 (Isolated Forest Gate road x=-7.0 -> -13.5)
  runTea1:    'pos:-3.2,1.05,10.05,0.85',
  runForest1: 'pos:-8.4,1.08,9.98,0.80',
  runForest2: 'pos:-10.6,1.10,9.92,0.62',
  runForest3: 'pos:-12.4,1.05,9.88,0.68',
  gateImpact: 'pos:-13.01,1.15,9.85,0.60',
  forestRain: 'pos:-12.4,1.35,9.85,0.58',
  krishGateCU:'pos:-13.01,1.24,9.85,0.36',
  key:        'pos:-13.05,0.32,9.25,0.52',
  note:       'pos:-13.15,0.06,9.75,0.42',
  noteCU:     'pos:-13.10,0.03,9.75,0.28',
};

export const TAKES: Take[] = [
  // [T1] 0.00..2.65: Vidiyarkaalai 3 mani -> Chennai
  S('t1_1','t1',0.00, P.stove,    'CU',  18, 14, 30, {push: 1.30}),
  S('t1_2','t1',0.58, P.lampHead, 'CU',  24, -6, 36, {push: 1.18}),

  // [T2] 2.65..6.40: Inji tea kothikira -> thirumbi paakkadha
  S('t2_1','t2',0.00, P.stove,      'CU', -16, 12, 30, {push: 1.24}),
  S('t2_2','t2',0.60, P.stoveGlass, 'CU',  10, 14, 34, {push: 1.14}),

  // [T3] 6.40..21.65 (15.25s -> 6 snappy 2-3s cuts synced to every spoken sentence!)
  S('t3_1','t3',0.00, P.stallWide,   'WS',   8,  4, 56, {arc: 8, push: 1.12}),          // 6.40: Mylapore theru fulla...
  S('t3_2','t3',0.20, P.puddleRoad,  'MS', -16,  8, 44, {arc: 14, push: 1.16}),         // 9.45: Eeramana road-la theruvilakku...
  S('t3_3','t3',0.42, P.lampHead,    'CU',  22, -4, 36, {push: 1.20}),                  // 12.80: vittu vittu eriyudhu.
  S('t3_4','t3',0.58, P.temple,      'MS',  12,  5, 46, {arc: 6, push: 1.16}),          // 15.25: Kovil pakkathula pazhaya shutter...
  S('t3_5','t3',0.74, P.templeSlit,  'CU', -10,  6, 36, {push: 1.24}),                  // 17.68: Ulla oru chinna manja velicham...
  S('t3_6','t3',0.88, P.doorwayPeek, 'CU',   8,  4, 34, {push: 1.22}),                  // 19.82: Yaaro kaathirukkura maadhiri.

  // [T4] 21.65..26.80: odi varaan -> Krishnan -> Moochu vaangikittu
  S('t4_1','t4',0.00, P.krishMid,    'FS',  38,  8, 46, {arc: 14, push: 1.18}),
  S('t4_2','t4',0.38, P.krishStop,   'MS',  50,  8, 42, {push: 1.18}),
  S('t4_3','t4',0.72, P.krishFaceCU, 'CU',  56,  6, 34, {push: 1.15}),

  // [T5] 26.80..34.15: Watch-a -> Mani moone kaal -> Avanoda kaaladi satham -> ninnuduchu
  S('t5_1','t5',0.00, P.watchCU,     'CU',  76, 14, 32, {push: 1.14, settle: [0.04,0.18]}),
  S('t5_2','t5',0.22, P.watchCU,     'ECU', 80, 16, 26, {push: 1.24}),
  S('t5_3','t5',0.46, P.krishStreet, 'MS',  58,  8, 44, {arc: -10, push: 1.12}),
  S('t5_4','t5',0.82, P.krishFaceCU, 'CU',  82,  8, 34, {push: 1.18}),

  // [T6] 34.15..39.30: Counter pinnaadi -> nizhal uruvam -> tea aathuraan
  S('t6_1','t6',0.00, P.boiler,     'MS', -14,  8, 40, {arc: 8, push: 1.14}),
  S('t6_2','t6',0.34, P.masterPrep, 'CU',  10,  6, 34, {push: 1.18}),
  S('t6_3','t6',0.70, P.pour,       'CU',  18, 10, 32, {arc: -8, push: 1.24}),

  // [T7] 39.30..42.72: Late aayiduchu -> paal kothikkudhu -> va kudi
  S('t7_1','t7',0.00, P.masterFace, 'CU',   4,  4, 30, {push: 1.18}),
  S('t7_2','t7',0.34, P.ots,        'MS', -14,  6, 44, {push: 1.10}),
  S('t7_3','t7',0.62, P.masterFace, 'CU',  -8,  2, 28, {push: 1.24}),

  // [T8] 42.72..47.54: keezha paathaan -> Andha aalukku -> KAALE ILLA!
  S('t8_1','t8',0.00, P.hem,       'CU', -14,  4, 34, {push: 1.14}),
  S('t8_2','t8',0.46, P.ownerSide, 'MS', -26,  8, 42, {push: 1.12}),
  S('t8_3','t8',0.78, P.krishJump, 'CU',  62,  8, 36, {arc: 10, roll: -4, push: 1.18}),

  // [T9] 47.54..56.24: Tea Stall burst -> Scene switch to isolated Forest Gate lane!
  S('t9_1','t9',0.00, P.runTea1,    'MS', -40,  6, 46, {arc: 12, push: 1.18}),
  S('t9_2','t9',0.32, P.runForest1, 'MS', -42,  6, 44, {arc: 10, push: 1.18}), // t=50.32 -> exact Scene 2 forest cut!
  S('t9_3','t9',0.54, P.runForest2, 'MCU',-48,  6, 40, {push: 1.16}),
  S('t9_4','t9',0.76, P.runForest3, 'MS', -24,  8, 42, {push: 1.20}),

  // [T10] 56.24..62.42: Gate impact -> Mazhai nikkudhu -> Time loop through bars!
  S('t10_1','t10',0.00, P.gateImpact,  'MS', -32,  6, 44, {push: 1.08, settle: [0.03,0.14]}),
  S('t10_2','t10',0.34, P.forestRain,  'MS', -22,  8, 48, {arc: 10, push: 1.12}),
  S('t10_3','t10',0.60, P.krishGateCU, 'CU', -70, 10, 36, {push: 1.22}),

  // [T11] 62.42..65.54: Saavi kedakku -> Adhaip pottu thirandhaa...
  S('t11_1','t11',0.00, P.key,  'MS',  42, 18, 36, {push: 1.18}),
  S('t11_2','t11',0.52, P.note, 'MS',  24, 32, 34, {push: 1.14}),

  // [T12] 65.54..71.956: Seettu varudhu -> 2 more keys hold
  S('t12_1','t12',0.00, P.noteCU, 'CU',  12, 48, 28, {push: 1.18}),
  S('t12_2','t12',0.42, P.noteCU, 'CU',   4, 54, 26, {push: 1.12}),
];

const T = (id: string) => { const row = TAKES.find((tk) => tk.name === id); if (!row) throw new Error('missing take ' + id); return row.keys[0].at; };
export const KICKS: Kick[] = [
  {t:T('t1_2'), a:0.07, z:0.09},
  {t:T('t5_2'), a:0.06, z:0.08},
  {t:T('t8_3')+0.04, a:0.10, z:0.12},
  {t:T('t10_1')+0.02, a:0.12, z:0.14},
];
export const WHIPS: Whip[] = [
  {t:T('t1_2'), s:-1},
  {t:T('t4_1'), s:1},
  {t:T('t8_3'), s:-1},
  {t:T('t9_2'), s:1},
  {t:T('t11_1'), s:-1},
];
export const FLASHES: Flash[] = [];
