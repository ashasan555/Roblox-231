// 18_paper_plane_town — viral 1M-2M calm LOCKED SINGLE-SHOT directing (zero sweeps, zero clipped limbs).
// One crisp hard-cut Take per 1.2-2.0s spoken clause: smooth=0, arc=0, gentle push 1.03..1.07 only.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

/** Calm locked static cut: zero smoothing/arc, tiny push creep, quick settle. */
const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.05, settle: [0.03, 0.20], ...o});

// Literal world anchors (x, y, z, bounding radius) matching stage.ts paths & plane flights.
const P = {
  // Krishnan (purple hoodie, Stone Heart)
  krishPocket:   'pos:-2.00,0.94,0.96,0.74',
  krishPocketHi: 'pos:-1.88,1.02,1.02,0.74',
  // Maya (opening wristwatch glance + shoulder landing)
  mayaWatch:     'pos:-0.85,0.98,1.55,0.74',
  mayaShoulder:  'pos:-0.62,0.98,1.50,0.74',
  // Husband (office planes, briefcase + dabba + sticky note)
  officeWide:    'pos:0.50,1.14,2.20,0.82',
  officeNote:    'pos:0.86,0.96,2.28,0.82',
  // Kadhir (hungry + fake-cry + tease + bonk)
  kadhirHungry:  'pos:3.20,0.82,-0.80,0.68',
  kadhirCry:     'pos:1.80,0.82,1.00,0.68',
  kadhirTease:   'pos:2.20,0.82,0.80,0.68',
  kadhirBonk:    'pos:1.95,0.85,0.45,0.72',
  // Sam (Annachi Parotta Master, full sign readable width)
  parottaSwarm:  'pos:4.80,1.14,-3.20,1.45',
  parottaHit:    'pos:5.80,1.02,-3.95,0.80',
  // Stone-Heart Krishnan + passing pastel planes
  krishStone:    'pos:0.50,1.02,0.80,0.76',
  // Watchman Thatha + Security Booth subtext
  thathaGate:    'pos:-8.00,1.12,4.20,0.84',
  boothDesk:     'pos:-9.10,0.95,6.70,0.84',
  thathaDepartA: 'pos:-7.50,1.12,3.90,0.84',
  thathaDepartB: 'pos:-6.40,1.12,2.50,0.84',
  rainMemory:    'pos:-6.22,1.30,3.50,1.68',
  // Heartache / Golden Plane / Thatha joy
  krishHeart:    'pos:-4.80,1.02,1.20,0.76',
  krishGold:     'pos:-4.68,0.98,1.42,0.76',
  goldenFlight:  'pos:-5.10,1.15,2.25,0.84',
  thathaLand:    'pos:-6.70,1.12,3.86,0.82',
  thathaJoy:     'pos:-6.70,1.12,3.86,0.82',
  aerialTown:    'pos:-2.00,2.20,0.00,5.60',
  // Nose-bonk flight + comedy two-shot + cozy outro
  krishBonk:     'pos:-0.60,1.02,0.88,0.76',
  bonkFlight:    'pos:0.80,0.95,0.60,1.20',
  comedyTwo:     'pos:0.95,0.96,0.15,1.35',
  outroTwo:      'pos:0.08,1.02,1.20,1.08',
};

export const TAKES: Take[] = [
  // 0.00-4.00: pocket plane peeks, launches toward waiting Maya
  {name: 'hk1', why: '0.00s pocket seam hook', keys: [S(0.00, [P.krishPocket], 'MS', 14, -2, 52)]},
  {name: 'hk2', why: '1.50s blue plane launches', keys: [S(1.50, [P.krishPocketHi], 'MS', 18, 0, 52, {push: 1.06})]},
  {name: 'hk3', why: '2.75s Maya checks wristwatch', keys: [S(2.75, [P.mayaWatch], 'MS', 12, -1, 53, {push: 1.04})]},

  // 4.00-8.53: plane lands on Maya's shoulder
  {name: 'ld1', why: '4.00s shoulder landing', keys: [S(4.00, [P.mayaShoulder], 'MS', 12, -2, 52)]},
  {name: 'ld2', why: '5.75s Maya surprised smile', keys: [S(5.75, [P.mayaShoulder], 'MS', 8, -1, 52, {push: 1.04})]},
  {name: 'ld3', why: '7.20s plane rests on shoulder', keys: [S(7.20, [P.mayaShoulder], 'MS', 16, 1, 53, {push: 1.06})]},

  // 8.53-13.90: office husband + briefcase/dabba/sticky note + 2 planes
  {name: 'of1', why: '8.53s husband + tiffin/dabba', keys: [S(8.53, [P.officeWide], 'MS', -8, 0, 54)]},
  {name: 'of2', why: '10.35s yellow note + planes', keys: [S(10.35, [P.officeNote], 'MS', -4, -1, 52, {push: 1.04})]},
  {name: 'of3', why: '12.15s two planes on shoulders', keys: [S(12.15, [P.officeWide], 'MS', -12, 1, 52, {push: 1.06})]},

  // 13.90-17.20: hungry Kadhir outside Annachi Parotta Bakery
  {name: 'hn1', why: '13.90s hungry Kadhir', keys: [S(13.90, [P.kadhirHungry], 'MS', -14, -2, 52)]},
  {name: 'hn2', why: '15.55s Kadhir pocket-loads', keys: [S(15.55, [P.kadhirHungry], 'MS', -8, -1, 52, {push: 1.05})]},

  // 17.20-21.50: 15-plane comic swarm onto Parotta Master
  {name: 'sw1', why: '17.20s swarm + Annachi sign', keys: [S(17.20, [P.parottaSwarm], 'MS', 6, 2, 56)]},
  {name: 'sw2', why: '19.20s planes hit Sam', keys: [S(19.20, [P.parottaHit], 'MS', 10, -2, 52, {push: 1.05})]},

  // 21.50-29.60: Stone-Heart Krishnan, aloof crossed arms, pastel planes glide past untouched
  {name: 'st1', why: '21.50s Stone-Heart reveal', keys: [S(21.50, [P.krishStone], 'MS', -14, -2, 52)]},
  {name: 'st2', why: '23.55s first pastel plane glides over', keys: [S(23.55, [P.krishStone], 'MS', -10, 0, 52, {push: 1.04})]},
  {name: 'st3', why: '25.60s aloof crossed arms', keys: [S(25.60, [P.krishStone], 'MS', -18, -2, 51, {push: 1.05})]},
  {name: 'st4', why: '27.60s planes pass, no plane received', keys: [S(27.60, [P.krishStone], 'MS', -12, 1, 53, {push: 1.06})]},

  // 29.60-36.90: retiring watchman Thatha alone by the gate
  {name: 'wt1', why: '29.60s lonely watchman gate', keys: [S(29.60, [P.thathaGate], 'MS', 176, 2, 54)]},
  {name: 'wt2', why: '31.40s no plane on shoulder', keys: [S(31.40, [P.thathaGate], 'MS', 180, -1, 52, {push: 1.04})]},
  {name: 'wt3', why: '33.20s tired watchman', keys: [S(33.20, [P.thathaGate], 'MS', 172, -2, 52, {push: 1.05})]},
  {name: 'wt4', why: '35.00s last evening at the gate', keys: [S(35.00, [P.thathaGate], 'MS', 178, 0, 53, {push: 1.06})]},

  // 36.90-40.40: booth desk subtext (cold teacup, sepia photo, packed moving box)
  {name: 'bs1', why: '36.90s booth subtext props', keys: [S(36.90, [P.boothDesk], 'MS', 178, 1, 54)]},
  {name: 'bs2', why: '38.65s Thatha picks up bag', keys: [S(38.65, [P.thathaGate], 'MS', 174, -1, 52, {push: 1.04})]},

  // 40.40-45.20: Kadhir fake-cry + waist-level pffft smoke
  {name: 'fc1', why: '40.40s Kadhir fake cry', keys: [S(40.40, [P.kadhirCry], 'MS', 8, -2, 52)]},
  {name: 'fc2', why: '42.20s fake tears', keys: [S(42.20, [P.kadhirCry], 'MS', 2, -1, 52, {push: 1.04})]},
  {name: 'fc3', why: '43.80s pffft smoke puff', keys: [S(43.80, [P.kadhirCry], 'MS', 10, -2, 51, {push: 1.06})]},

  // 45.20-50.60: Krishnan truth line
  {name: 'tr1', why: '45.20s heartfelt truth', keys: [S(45.20, [P.krishStone], 'MS', 22, -2, 52)]},
  {name: 'tr2', why: '47.05s true love gives wings', keys: [S(47.05, [P.krishStone], 'MS', 18, 0, 52, {push: 1.04})]},
  {name: 'tr3', why: '48.90s wings sprout', keys: [S(48.90, [P.krishStone], 'MS', 26, -1, 53, {push: 1.05})]},

  // 50.60-52.80: Thatha departs alone with bag (two locked cuts on live positions)
  {name: 'dep_1a', why: '50.60s Thatha walk start', keys: [S(50.60, [P.thathaDepartA], 'MS', 176, 0, 52, {push: 1.03})]},
  {name: 'dep_1b', why: '51.70s Thatha walk + bag', keys: [S(51.70, [P.thathaDepartB], 'MS', 172, 0, 52, {push: 1.03})]},

  // 52.80-57.80: silent movie-style rain umbrella memory (letterbox + warm sepia)
  {name: 'rm1', why: '52.80s rain memory umbrella oasis', keys: [S(52.80, [P.rainMemory], 'MS', 175, 1, 56)]},
  {name: 'rm2', why: '54.45s dad + kid warm smile', keys: [S(54.45, [P.rainMemory], 'MS', 180, 0, 56, {push: 1.04})]},
  {name: 'rm3', why: '56.15s remembered smile', keys: [S(56.15, [P.rainMemory], 'MS', 170, -1, 56, {push: 1.05})]},

  // 57.90-61.30: bittersweet heartache on Krishnan (sad eyes until 62.20)
  {name: 'hr1', why: '57.90s bittersweet ache', keys: [S(57.90, [P.krishHeart], 'MS', -14, -2, 52)]},
  {name: 'hr2', why: '59.60s quiet second', keys: [S(59.60, [P.krishHeart], 'MS', -10, -1, 52, {push: 1.05})]},

  // 61.30-64.80: golden plane launches, Krishnan brightens into wonder at 62.20
  {name: 'gl1', why: '61.30s golden plane launch', keys: [S(61.30, [P.krishGold], 'MS', 8, 5, 52)]},
  {name: 'gl2', why: '62.80s golden plane arcs skyward', keys: [S(62.80, [P.goldenFlight], 'MS', 14, 2, 54, {push: 1.04})]},

  // 64.80-67.70: golden plane lands on Thatha's shoulder (actual x=-6.70)
  {name: 'gl3', why: '64.80s golden shoulder landing', keys: [S(64.80, [P.thathaLand], 'MS', 174, -1, 52)]},
  {name: 'gl4', why: '66.25s Thatha startled joy', keys: [S(66.25, [P.thathaLand], 'MS', 168, -1, 52, {push: 1.05})]},

  // 67.70-71.25: level bird's-eye aerial (zero tilted roll)
  {name: 'ae1', why: '67.70s 100 planes rise from windows', keys: [S(67.70, [P.aerialTown], 'WS', 0, 66, 76)]},
  {name: 'ae2', why: '69.45s town filled with planes', keys: [S(69.45, [P.aerialTown], 'WS', 0, 66, 76, {push: 1.03})]},

  // 71.25-73.90: beaming Thatha (actual x=-6.70)
  {name: 'jy1', why: '71.25s Thatha laughs like a child', keys: [S(71.25, [P.thathaJoy], 'MS', 174, -1, 52)]},
  {name: 'jy2', why: '72.60s beaming watchman', keys: [S(72.60, [P.thathaJoy], 'MS', 168, -1, 52, {push: 1.05})]},

  // 73.90-79.50: Kadhir wipes a happy tear
  {name: 'ts1', why: '73.90s Kadhir teary-eyed', keys: [S(73.90, [P.kadhirTease], 'MS', -14, -2, 52)]},
  {name: 'ts2', why: '76.70s stone heart melts', keys: [S(76.70, [P.kadhirTease], 'MS', -8, -1, 52, {push: 1.05})]},

  // 79.50-84.30: nose-bonk plane tracking + Kadhir hit (bnk_3 locked on live leo)
  {name: 'bn1', why: '79.50s Krishnan sends bonk plane', keys: [S(79.50, [P.krishBonk], 'MS', -18, -2, 52)]},
  {name: 'bnk_3', why: '82.20s plane bonks Kadhir nose', keys: [S(82.20, [P.kadhirBonk], 'MS', -20, -1, 52, {push: 1.05})]},

  // 84.30-89.10: comedy two-shot (Krishnan -0.25 & Kadhir 1.65..2.25, parotta parcel)
  {name: 'tw1', why: '84.30s friends two-shot + parcel', keys: [S(84.30, [P.comedyTwo], 'MS', 6, 1, 56)]},
  {name: 'tw2', why: '86.70s Kadhir sneaks off with parotta', keys: [S(86.70, [P.comedyTwo], 'MS', 2, 0, 56, {push: 1.04})]},

  // 89.10-95.67: cozy outro (both friends foreground, Thatha & Maya midground)
  {name: 'ou1', why: '89.10s all four friends together', keys: [S(89.10, [P.outroTwo], 'MS', -14, 1, 52)]},
  {name: 'ou2', why: '92.40s tag your missing friend', keys: [S(92.40, [P.outroTwo], 'MS', -10, 1, 52, {push: 1.04})]},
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
  {t: 52.80, a: 0.34},
  {t: 57.80, a: 0.30},
  {t: 61.60, a: 0.14},
  {t: 67.70, a: 0.20},
  {t: 82.40, a: 0.14},
];
