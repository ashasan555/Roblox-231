// 18_paper_plane_town — visual-storytelling-first fixed cameras (subtle settle/push).
// Every beat follows exactly what the narrator says; low-angle emotional MCUs + true high top-down aerial climax.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (name: string, at: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Partial<Take['keys'][number]> = {}): Take =>
  ({name, why: `${at.toFixed(2)}s: ${name}`, keys: [K(at, [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.08, 0.18], push: 1.10, smooth: 0, arc: 0, ...o})]});

// Literal world anchors (x, y, z, bounding radius) matching stage.ts paths & plane flights.
const P = {
  // Krishnan (purple hoodie, Stone Heart)
  krishPocket:  'pos:-2.00,1.10,0.92,0.62',
  krishHook:    'pos:-2.00,1.24,0.80,0.56',
  krishStone:   'pos:0.50,1.24,0.80,0.52',
  krishTruth:   'pos:0.00,1.22,0.80,0.56',
  krishHeart:   'pos:-4.80,1.22,1.20,0.56',
  krishGold:    'pos:-4.70,0.98,1.28,0.48',
  krishBonk:    'pos:-0.60,1.02,0.88,0.48',
  krishOutro:   'pos:-0.45,1.25,1.35,2.30',
  // Maya (hook shoulder landing, clear to the right of Krishnan)
  mayaShoulder: 'pos:-0.78,1.22,1.55,0.56',
  // Mrs Green (2 office planes onto shoulders, clear of gate pillars)
  officeWide:   'pos:0.50,1.85,2.20,1.45',
  officeLand:   'pos:0.50,1.26,2.20,0.68',
  // Kadhir (hungry + fake-cry + tease + bonk)
  kadhirHungry: 'pos:3.20,1.02,-0.80,0.48',
  kadhirCry:    'pos:1.80,1.02,1.00,0.46',
  kadhirTease:  'pos:2.20,1.02,0.80,0.46',
  kadhirBonk:   'pos:3.45,1.02,-0.65,0.46',
  // Sam (Annachi Parotta Master)
  parottaSwarm: 'pos:4.50,1.25,-2.50,2.10',
  parottaHit:   'pos:5.80,1.20,-4.10,0.90',
  // Watchman Thatha + Security Booth
  thathaGate:   'pos:-7.60,1.25,3.30,2.20',
  thathaLonely: 'pos:-8.00,1.24,4.20,0.55',
  boothDesk:    'pos:-9.10,0.95,6.70,0.85',
  thathaDepart: 'pos:-7.40,1.22,4.20,1.60',
  rainMemory:   'pos:-6.00,1.42,3.45,1.70',
  rainSmile:    'pos:-6.40,1.45,3.55,1.05',
  goldenFlight: 'pos:-5.20,1.35,2.10,0.95',
  goldenNear:   'pos:-6.25,1.65,3.05,1.15',
  thathaLand:   'pos:-6.55,1.38,3.86,0.68',
  aerialTown:   'pos:-4.00,0.60,1.20,4.60',
  thathaJoy:    'pos:-6.70,1.36,3.86,0.58',
  // Nose-bonk flight + comedy two-shot
  bonkFlight:   'pos:1.00,1.05,0.70,1.50',
  comedyTwo:    'pos:1.80,1.10,-0.20,2.00',
  comedyTwoB:   'pos:1.10,1.10,0.45,2.00',
};

export const TAKES: Take[] = [
  // 0.00-4.00: Pocket -> blue paper plane launches (Krishnan + Maya unobstructed)
  S('hook_1', 0.00, P.krishPocket,  'MCU',  -6, -2, 54, {push: 1.12}),
  S('hook_2', 1.80, 'pos:-1.35,1.12,1.25,1.05', 'MS', 8, 4, 64, {push: 1.08}),
  S('hook_3', 3.15, P.mayaShoulder, 'MCU',  -8, -2, 52, {push: 1.10}),
  // 4.00-8.53: Shoulder landing MCU
  S('land_1', 4.00, P.mayaShoulder, 'MCU',  0, -3, 50, {push: 1.12}),
  S('land_2', 6.30, P.mayaShoulder, 'MCU', 12, -3, 48, {push: 1.10}),
  // 8.53-13.90: 2 office planes descending onto shoulders
  S('off_1',  8.53, P.officeWide,   'MS',   0, 12, 74, {push: 1.08}),
  S('off_2', 10.80, P.officeLand,   'MCU',  8, -4, 52, {push: 1.12}),
  // 13.90-17.20: Hungry Kadhir outside Annachi Parotta Stall
  S('hun_1', 13.90, P.kadhirHungry, 'MCU',  0, -4, 48, {push: 1.12}),
  S('hun_2', 15.60, P.kadhirHungry, 'MCU', 10, -4, 46, {push: 1.10}),
  // 17.20-21.50: 15-plane swarm onto Parotta Master
  S('swm_1', 17.20, P.parottaSwarm, 'MS',   0,  6, 72, {push: 1.06}),
  S('swm_2', 19.10, P.parottaHit,   'MCU',  0, -4, 56, {push: 1.14}),
  S('swm_3', 20.30, P.parottaHit,   'MS',   8,  2, 60, {push: 1.08}),
  // 21.50-29.60: LOW-ANGLE Hero MCU (el -9) on Stone-Heart Krishnan
  S('sto_1', 21.50, P.krishHook,    'MCU', -9, -9, 48, {push: 1.12}),
  S('sto_2', 23.00, P.krishStone,   'MCU', -9, -9, 48, {push: 1.14}),
  S('sto_3', 26.50, P.krishStone,   'MCU', -6, -9, 46, {push: 1.12}),
  // 29.60-36.90: Twilight Watchman Thatha by open gate booth
  S('wat_1', 29.60, P.thathaGate,   'MS', 180,  4, 68, {push: 1.06}),
  S('wat_2', 31.40, P.thathaLonely, 'MCU',180, -3, 50, {push: 1.12}),
  S('wat_3', 34.30, P.thathaLonely, 'MCU',172, -3, 48, {push: 1.10}),
  // 36.90-40.40: Booth Desk & Bag CU -> last-day departure
  S('dsk_1', 36.90, P.boothDesk,    'MS', 180,  6, 54, {push: 1.10}),
  S('dsk_2', 39.00, P.thathaLonely, 'MCU',180, -3, 48, {push: 1.12}),
  // 40.40-45.20: Comedy Fake-Cry MCU on Kadhir (*pffft*, zero planes)
  S('cry_1', 40.40, P.kadhirCry,    'MCU',  6, -4, 48, {push: 1.12}),
  S('cry_2', 43.50, P.kadhirCry,    'MCU',  6, -4, 46, {push: 1.14}),
  // 45.20-50.60: Low-angle serious Krishnan MCU
  S('tru_1', 45.20, P.krishTruth,   'MCU',  0, -6, 48, {push: 1.12}),
  S('tru_2', 47.50, 'pos:0.00,1.24,0.80,0.65', 'MS', 4, -5, 54, {push: 1.08}),
  // 50.60-57.90: Gate departure -> warm rain umbrella flashback
  S('dep_1', 50.60, P.thathaDepart, 'MS', 180,  4, 66, {push: 1.06}),
  S('ran_1', 52.80, P.rainMemory,   'MS', 180, -4, 64, {push: 1.08}),
  S('ran_2', 55.20, P.rainSmile,    'MCU',172, -5, 56, {push: 1.12}),
  // 57.90-61.30: LOW-ANGLE EMOTIONAL CLOSE-UP on Krishnan (el -11)
  S('hrt_1', 57.90, P.krishHeart,   'MCU',-11,-11, 46, {push: 1.16}),
  S('hrt_2', 59.30, P.krishHeart,   'MCU',-11,-11, 44, {push: 1.14}),
  // 61.30-64.80: TIGHT pocket-to-sky Golden Plane launch
  S('gld_1', 61.30, P.krishGold,    'MCU', -8, -6, 48, {push: 1.14}),
  S('gld_2', 62.20, P.goldenFlight, 'MS',  10, 10, 60, {push: 1.10}),
  S('gld_3', 63.50, P.goldenNear,   'MS', 150,  6, 62, {push: 1.08}),
  // 64.80-67.70: Thatha shoulder landing MCU
  S('gl2_1', 64.80, P.thathaLand,   'MCU',180, -4, 50, {push: 1.14}),
  S('gl2_2', 66.20, P.thathaLand,   'MCU',172, -5, 48, {push: 1.12}),
  // 67.70-71.25: TRUE HIGH TOP-DOWN BIRD'S-EYE AERIAL (el +72, y~20m) over rooftops & 100+ golden planes
  S('aer_1', 67.70, P.aerialTown,   'WS',   0, 72, 76, {push: 1.04, settle: [0.04, 0.20]}),
  S('aer_2', 69.40, P.aerialTown,   'WS',  18, 72, 76, {push: 1.04}),
  // 71.25-73.90: LOW-ANGLE JOYFUL CLOSE-UP on beaming Thatha (el -10)
  S('joy_1', 71.25, P.thathaJoy,    'MCU',180,-10, 48, {push: 1.14}),
  S('joy_2', 72.60, P.thathaJoy,    'MCU',172,-10, 46, {push: 1.12}),
  // 73.90-79.50: Golden Hour Kadhir wiping tear MCU
  S('ts_1',  73.90, P.kadhirTease,  'MCU',  0, -4, 48, {push: 1.12}),
  S('ts_2',  76.80, P.kadhirTease,  'MCU',  8, -4, 46, {push: 1.10}),
  // 79.50-84.30: Nose-bonk tracking cut CU -> MCU
  S('bnk_1', 79.50, P.krishBonk,    'MCU',  0, -4, 48, {push: 1.14}),
  S('bnk_2', 80.60, P.bonkFlight,   'MS',   0, 10, 74, {push: 1.06}),
  S('bnk_3', 82.20, P.kadhirBonk,   'MCU',  0, -5, 46, {push: 1.16}),
  // 84.30-89.10: Comedy two-shot
  S('two_1', 84.30, P.comedyTwo,    'MS',   0, 12, 76, {push: 1.08}),
  S('two_2', 86.60, P.comedyTwoB,   'MS',   0, 12, 76, {push: 1.08}),
  // 89.10-95.67: Warm town group smile outro
  S('out_1', 89.10, P.krishOutro,   'FS',   0, 10, 76, {push: 1.06}),
  S('out_2', 92.20, P.krishOutro,   'FS',  -8, 10, 76, {push: 1.05}),
];

export const KICKS: Kick[] = [
  {t: 19.20, a: 0.05, z: 0.05},
  {t: 43.80, a: 0.04, z: 0.04},
  {t: 61.60, a: 0.05, z: 0.06},
  {t: 65.30, a: 0.04, z: 0.04},
  {t: 67.70, a: 0.06, z: 0.07},
  {t: 82.40, a: 0.06, z: 0.06},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 61.60, a: 0.14},
  {t: 67.70, a: 0.20},
  {t: 82.40, a: 0.14},
];
