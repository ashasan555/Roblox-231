// 18_paper_plane_town — visual-storytelling-first dynamic cameras (dolly/arc/pullpush, zero static holds).
// Every beat follows exactly what the narrator says; calibrated DOF for depth, zero backs/occlusions.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

// Literal world anchors (x, y, z, bounding radius) matching stage.ts paths & plane flights.
const P = {
  // Krishnan (purple hoodie, Stone Heart)
  krishPocket:  'pos:-2.00,0.84,0.96,0.44',
  krishPocketHi:'pos:-1.95,0.92,0.96,0.52',
  krishStone:   'pos:0.50,1.22,0.80,0.52',
  krishTruth:   'pos:0.00,1.22,0.80,0.56',
  krishHeart:   'pos:-4.80,1.20,1.20,0.52',
  krishGold:    'pos:-4.68,0.90,1.42,0.46',
  krishBonk:    'pos:-0.60,0.98,0.88,0.46',
  krishOutro:   'pos:-0.35,1.02,1.20,0.62',
  kadhirOutro:  'pos:0.55,1.00,1.20,0.58',
  outroTwo:     'pos:0.10,1.02,1.20,0.78',
  // Maya (hook shoulder landing, clear to the right of Krishnan)
  mayaShoulder: 'pos:-0.62,0.98,1.50,0.50',
  // Husband (office planes onto shoulders)
  officeWide:   'pos:0.50,1.70,2.20,1.35',
  officeLand:   'pos:0.50,1.32,2.20,0.62',
  // Kadhir (hungry + fake-cry + tease + bonk)
  kadhirHungry: 'pos:3.20,1.00,-0.80,0.48',
  kadhirCry:    'pos:1.80,1.00,1.00,0.46',
  kadhirPocket: 'pos:1.80,0.68,1.08,0.38',
  kadhirTease:  'pos:2.20,1.00,0.80,0.46',
  kadhirBonk:   'pos:3.45,0.90,-0.65,0.44',
  // Sam (Annachi Parotta Master)
  parottaSwarm: 'pos:4.50,1.18,-2.40,1.95',
  parottaHit:   'pos:5.80,1.10,-3.95,0.88',
  // Watchman Thatha + Security Booth
  thathaGate:   'pos:-7.60,1.25,3.30,2.10',
  thathaLonely: 'pos:-8.00,1.24,4.20,0.55',
  boothDesk:    'pos:-9.10,0.95,6.70,0.82',
  thathaDepart: 'pos:-6.80,1.10,3.20,1.10',
  rainMemory:   'pos:-6.22,1.28,3.50,1.45',
  rainSmile:    'pos:-6.22,1.30,3.50,1.00',
  goldenFlight: 'pos:-5.10,1.35,2.25,0.95',
  goldenNear:   'pos:-6.25,1.58,3.85,1.10',
  thathaLand:   'pos:-6.25,1.38,3.83,0.64',
  aerialTown:   'pos:-2.00,2.20,0.00,5.60',
  thathaJoy:    'pos:-6.70,1.34,4.15,0.56',
  // Nose-bonk flight + comedy two-shot
  bonkFlight:   'pos:1.00,0.95,0.65,1.35',
  comedyTwo:    'pos:1.80,1.02,-0.30,1.80',
};

export const TAKES: Take[] = [
  // 0.00-4.00: Pocket -> blue paper plane launches (Krishnan pocket seam, no early cutaway)
  {name: 'hook_1', why: '0.00s: hook_pocket dolly', keys: [
    K(0.00, [P.krishPocket], 'MCU', 14, -3, 44, {ease: 'ref' as any, settle: [0.05, 0.22], push: 1.04, smooth: 5, dof: 24, move: 'dolly', dur: 1.8}),
    K(1.80, [P.krishPocketHi], 'MCU', 18, -1, 46, {ease: 'ref' as any, push: 1.08, smooth: 5, dof: 22, move: 'arc', dur: 1.4}),
    K(3.20, ['pos:-1.35,1.02,1.18,0.95'], 'MS', 24, 2, 58, {ease: 'ref' as any, push: 1.06, smooth: 5, dof: 14}),
  ]},

  // 4.00-8.53: Shoulder landing MCU on Maya
  {name: 'hook_2', why: '4.00s: hook_land arc', keys: [
    K(4.00, [P.mayaShoulder], 'MCU', 12, -3, 48, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.06, smooth: 5, dof: 24, move: 'arc', dur: 2.2}),
    K(6.30, [P.mayaShoulder], 'MCU', 18, -2, 46, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24}),
  ]},

  // 8.53-13.90: Husband office planes (wide -> MCU)
  {name: 'off_1', why: '8.53s: world_husband dolly', keys: [
    K(8.53, [P.officeWide], 'MS', -8, 5, 64, {ease: 'ref' as any, settle: [0.04, 0.20], push: 1.04, smooth: 5, dof: 12, move: 'dolly', dur: 2.2}),
    K(10.80, [P.officeLand], 'MCU', -12, -3, 50, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24}),
    K(12.70, [P.officeLand], 'MCU', -14, -2, 48, {ease: 'ref' as any, push: 1.12, smooth: 5, dof: 24, move: 'arc', dur: 1.1}),
  ]},

  // 13.90-17.20: Hungry Kadhir outside Annachi Parotta Stall
  {name: 'hun_1', why: '13.90s: kadhir_hungry dolly', keys: [
    K(13.90, [P.kadhirHungry], 'MCU', -14, -4, 48, {ease: 'ref' as any, settle: [0.05, 0.18], push: 1.06, smooth: 5, dof: 24, move: 'dolly', dur: 1.7}),
    K(15.60, [P.kadhirHungry], 'MCU', -6, -3, 46, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24}),
  ]},

  // 17.20-21.50: 15-plane swarm onto Parotta Master
  {name: 'swm_1', why: '17.20s: parotta_swarm', keys: [
    K(17.20, [P.parottaSwarm], 'MS', 6, 4, 68, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.04, smooth: 5, dof: 10, move: 'dolly', dur: 1.8}),
    K(19.10, [P.parottaHit], 'MCU', 10, -2, 50, {ease: 'ref' as any, push: 1.12, smooth: 5, dof: 20, move: 'arc', dur: 1.1}),
    K(20.30, [P.parottaHit], 'MCU', -2, -2, 48, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 22}),
  ]},

  // 21.50-29.60: LOW-ANGLE Hero dolly/arc on Stone-Heart Krishnan
  {name: 'sto_1', why: '21.50s: hero_stone dynamic', keys: [
    K(21.50, ['pos:-2.00,1.20,0.80,0.56'], 'MCU', -36, -8, 50, {ease: 'ref' as any, settle: [0.05, 0.20], push: 1.05, smooth: 5, dof: 24, move: 'dolly', dur: 2.5}),
    K(24.20, [P.krishStone], 'MCU', -36, -8, 48, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24, move: 'arc', dur: 2.6}),
    K(27.00, [P.krishStone], 'MCU', -40, -8, 46, {ease: 'ref' as any, push: 1.12, smooth: 5, dof: 24}),
  ]},

  // 29.60-36.90: Twilight Watchman Thatha by open gate booth
  {name: 'wat_1', why: '29.60s: watchman_lonely', keys: [
    K(29.60, [P.thathaGate], 'MS', 175, 4, 66, {ease: 'ref' as any, settle: [0.04, 0.20], push: 1.04, smooth: 5, dof: 12, move: 'dolly', dur: 2.0}),
    K(31.60, [P.thathaLonely], 'MCU', 180, -3, 50, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24}),
    K(34.30, [P.thathaLonely], 'MCU', 170, -3, 48, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24, move: 'arc', dur: 2.2}),
  ]},

  // 36.90-40.40: Booth Desk & Bag CU -> last-day departure
  {name: 'dsk_1', why: '36.90s: gate_depart desk', keys: [
    K(36.90, [P.boothDesk], 'MS', 178, 5, 54, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.06, smooth: 5, dof: 18, move: 'dolly', dur: 1.8}),
    K(38.80, [P.thathaLonely], 'MCU', 175, -3, 48, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24}),
  ]},

  // 40.40-45.20: Comedy Fake-Cry MCU -> pocket pffft punch
  {name: 'cry_1', why: '40.40s: kadhir_fakecry', keys: [
    K(40.40, [P.kadhirCry], 'MCU', 8, -4, 48, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.06, smooth: 5, dof: 24, move: 'dolly', dur: 2.0}),
    K(43.40, [P.kadhirPocket], 'MCU', 8, -3, 44, {ease: 'ref' as any, push: 1.14, smooth: 5, dof: 22, move: 'pullpush', dur: 0.9, bump: 0.22}),
    K(44.40, [P.kadhirCry], 'MCU', 6, -4, 46, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24}),
  ]},

  // 45.20-50.60: Low-angle serious Krishnan MCU
  {name: 'tru_1', why: '45.20s: truth_line', keys: [
    K(45.20, [P.krishTruth], 'MCU', 24, -6, 48, {ease: 'ref' as any, settle: [0.05, 0.18], push: 1.06, smooth: 5, dof: 24, move: 'dolly', dur: 2.2}),
    K(47.60, ['pos:0.00,1.22,0.80,0.62'], 'MS', 26, -4, 56, {ease: 'ref' as any, push: 1.08, smooth: 5, dof: 16}),
  ]},

  // 50.60-57.90: Thatha departure walk (side 3/4) -> warm rain umbrella 2-shot
  {name: 'dep_1', why: '50.60s: rain_memory departure+umbrella', keys: [
    K(50.60, ['pos:-7.40,1.08,4.10,0.95'], 'MS', 210, -2, 62, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.04, smooth: 5, dof: 14, move: 'dolly', dur: 2.0}),
    K(52.60, ['pos:-6.45,1.10,2.90,0.95'], 'MS', 195, -2, 60, {ease: 'ref' as any, push: 1.06, smooth: 5, dof: 14}),
    K(52.90, [P.rainMemory], 'MS', 175, -2, 56, {ease: 'ref' as any, push: 1.06, smooth: 5, dof: 16, move: 'dolly', dur: 2.4}),
    K(55.40, [P.rainSmile], 'MCU', 172, -4, 50, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 22}),
  ]},

  // 57.90-61.30: LOW-ANGLE EMOTIONAL CLOSE-UP on Krishnan (el -10)
  {name: 'hrt_1', why: '57.90s: heart_pain', keys: [
    K(57.90, [P.krishHeart], 'MCU', -16, -10, 46, {ease: 'ref' as any, settle: [0.05, 0.20], push: 1.06, smooth: 5, dof: 24, move: 'dolly', dur: 1.8}),
    K(59.70, [P.krishHeart], 'CU', -10, -11, 42, {ease: 'ref' as any, push: 1.14, smooth: 5, dof: 24}),
  ]},

  // 61.30-64.80: TIGHT pocket-to-sky Golden Plane launch (front 3/4, unobstructed street side)
  {name: 'gld_1', why: '61.30s: golden_launch', keys: [
    K(61.30, [P.krishGold], 'MCU', 8, -5, 48, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.08, smooth: 5, dof: 24, move: 'dolly', dur: 1.2}),
    K(62.50, [P.goldenFlight], 'MS', 14, 5, 58, {ease: 'ref' as any, push: 1.08, smooth: 5, dof: 16, move: 'arc', dur: 1.4}),
    K(63.90, [P.goldenNear], 'MS', 165, 3, 58, {ease: 'ref' as any, push: 1.06, smooth: 5, dof: 14}),
  ]},

  // 64.80-67.70: Thatha shoulder landing MCU (from -z street looking +z toward Thatha & gate arch)
  {name: 'gl2_1', why: '64.80s: golden_land', keys: [
    K(64.80, [P.thathaLand], 'MCU', 175, -3, 50, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.06, smooth: 5, dof: 24, move: 'dolly', dur: 1.4}),
    K(66.20, [P.thathaLand], 'MCU', 168, -4, 48, {ease: 'ref' as any, push: 1.12, smooth: 5, dof: 24, move: 'arc', dur: 1.2}),
  ]},

  // 67.70-71.25: TRUE HIGH TOP-DOWN BIRD'S-EYE AERIAL (el +68, smooth orbit, no roll)
  {name: 'aer_1', why: '67.70s: aerial_swarm', keys: [
    K(67.70, [P.aerialTown], 'WS', 0, 68, 72, {ease: 'ref' as any, settle: [0.03, 0.22], push: 1.02, smooth: 6, dof: 7, move: 'arc', dur: 2.0}),
    K(69.70, [P.aerialTown], 'WS', 22, 70, 72, {ease: 'ref' as any, push: 1.02, smooth: 6, dof: 7}),
  ]},

  // 71.25-73.90: LOW-ANGLE JOYFUL CLOSE-UP on beaming Thatha (el -9, front -z street view)
  {name: 'joy_1', why: '71.25s: thatha_joy', keys: [
    K(71.25, [P.thathaJoy], 'MCU', 175, -9, 48, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.06, smooth: 5, dof: 24, move: 'dolly', dur: 1.3}),
    K(72.60, [P.thathaJoy], 'MCU', 168, -10, 46, {ease: 'ref' as any, push: 1.12, smooth: 5, dof: 24}),
  ]},

  // 73.90-79.50: Golden Hour Kadhir wiping tear MCU
  {name: 'ts_1', why: '73.90s: kadhir_tease', keys: [
    K(73.90, [P.kadhirTease], 'MCU', -14, -4, 48, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.06, smooth: 5, dof: 24, move: 'dolly', dur: 2.0}),
    K(76.80, [P.kadhirTease], 'MCU', -6, -4, 46, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 24, move: 'arc', dur: 1.8}),
  ]},

  // 79.50-84.30: Nose-bonk tracking cut CU -> MCU (nose height)
  {name: 'bnk_1', why: '79.50s: nose_bonk', keys: [
    K(79.50, [P.krishBonk], 'MCU', -22, -4, 48, {ease: 'ref' as any, settle: [0.04, 0.16], push: 1.08, smooth: 5, dof: 24, move: 'dolly', dur: 1.0}),
    K(80.60, [P.bonkFlight], 'MS', -20, 5, 66, {ease: 'ref' as any, push: 1.04, smooth: 5, dof: 14}),
    K(82.20, [P.kadhirBonk], 'CU', -22, -4, 44, {ease: 'ref' as any, push: 1.16, smooth: 5, dof: 24, move: 'pullpush', dur: 0.7, bump: 0.35}),
  ]},

  // 84.30-89.10: Comedy two-shot (unobstructed street, no pole)
  {name: 'two_1', why: '84.30s: comedy_two', keys: [
    K(84.30, [P.comedyTwo], 'MS', 10, 5, 62, {ease: 'ref' as any, settle: [0.04, 0.18], push: 1.05, smooth: 5, dof: 14, move: 'dolly', dur: 2.4}),
    K(86.80, ['pos:1.10,1.02,0.20,1.85'], 'MS', 2, 4, 60, {ease: 'ref' as any, push: 1.06, smooth: 5, dof: 14}),
  ]},

  // 89.10-95.67: Warm cozy foreground 2-shot outro (Krishnan+Kadhir front, Thatha+Maya midground behind)
  {name: 'out_1', why: '89.10s: outro cozy 2shot', keys: [
    K(89.10, [P.outroTwo], 'MCU', -14, 2, 48, {ease: 'ref' as any, settle: [0.04, 0.20], push: 1.06, smooth: 5, dof: 22, move: 'dolly', dur: 3.2}),
    K(92.40, [P.outroTwo], 'MCU', -22, 1, 46, {ease: 'ref' as any, push: 1.10, smooth: 5, dof: 22}),
  ]},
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
