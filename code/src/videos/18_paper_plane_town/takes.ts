// 18_paper_plane_town — Judge-mode 58-take dynamic pacing (1.0-2.1s/cut, elevated +12..+22 deg angles so every plane & prop reads clearly).
// Calm locked single-shot cuts: smooth=0, arc=0, gentle push 1.03..1.05, zero dizzy sweeps, zero photobombs.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

/** Calm locked static cut: zero smoothing/arc, subtle push creep, quick settle. */
const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.03, 0.18], ...o});

// Literal world anchors (x, y, z, bounding radius) strictly matched to stage.ts paths & plane heights.
const P = {
  // Opening hook (Krishnan -2.20, Maya 0.65 — wide 2.85m clearance so neither photobombs solo shots)
  krishIntro:    'pos:-2.20,1.02,0.80,0.74',
  krishPocket:   'pos:-2.08,0.86,0.96,0.48',
  hookFlight:    'pos:-0.65,1.16,1.30,1.42',
  mayaLand:      'pos:0.74,1.06,1.65,0.68',
  mayaSmile:     'pos:0.76,1.08,1.65,0.56',
  // Office husband (briefcase + tiffin dabba + sticky note -> elevated dual shoulder planes)
  officeProps:   'pos:0.78,0.82,2.24,1.02',
  officeDescend: 'pos:0.55,1.46,2.20,1.05',
  officeShoulders:'pos:0.50,1.32,2.20,0.74',
  // Kadhir hungry & pocket buildup outside Annachi Parotta Bakery
  kadhirHungry:  'pos:3.20,0.84,-0.80,0.68',
  kadhirPocket:  'pos:3.22,0.68,-0.74,0.54',
  // 15-plane swarm launch -> mid-air -> Sam pelted
  swarmLaunch:   'pos:3.85,1.04,-1.65,1.25',
  parottaSwarm:  'pos:4.95,1.16,-3.35,1.25',
  parottaHit:    'pos:5.80,1.05,-3.95,0.74',
  // Stone-Heart Krishnan + pastel passing planes (y=1.22..1.65m) + empty flat pocket
  krishStone:    'pos:0.50,1.02,0.80,0.74',
  krishPassing:  'pos:0.50,1.24,0.80,1.02',
  krishEmptyPkt: 'pos:0.50,0.86,0.80,0.56',
  // Watchman Thatha at gate + bare empty shoulders
  thathaGate:    'pos:-7.85,1.15,4.20,0.92',
  thathaWide:    'pos:-8.00,1.15,4.20,0.80',
  thathaShoulders:'pos:-8.00,1.34,4.20,0.68',
  // Booth interior desk subtext (Thatha stepped aside to x=-7.45) + pickup outside
  boothDesk:     'pos:-9.22,0.86,6.92,0.68',
  thathaBagPick: 'pos:-7.60,1.12,4.20,0.80',
  // Kadhir fake-cry + pocket pffft smoke + empty air (Krishnan moved to x=-1.60)
  kadhirSmug:    'pos:1.80,0.84,1.00,0.64',
  kadhirCry:     'pos:1.80,0.86,1.00,0.58',
  kadhirPuff:    'pos:1.80,0.68,1.00,0.60',
  kadhirEmpty:   'pos:1.80,1.06,1.00,0.76',
  // Krishnan truth line + subtle rising siragu planes
  krishTruth:    'pos:-1.60,1.04,0.80,0.68',
  krishSiragu:   'pos:-1.60,1.18,0.80,0.90',
  // Thatha departure walk
  thathaDepartA: 'pos:-7.35,1.12,3.85,0.82',
  thathaDepartB: 'pos:-6.55,1.12,2.70,0.82',
  // Silent movie-style sepia rain umbrella memory
  rainWide:      'pos:-6.22,1.28,3.50,1.52',
  rainTwo:       'pos:-6.22,1.20,3.50,1.06',
  rainPuddle:    'pos:-6.35,1.16,3.78,1.26',
  rainDadClose:  'pos:-6.60,1.34,3.55,0.68',
  // Bittersweet heartache at x=-2.40, z=0.20 (completely clear of z=5.40 compound wall/gate)
  krishHeart:    'pos:-2.40,1.02,0.20,0.70',
  krishHeartMCU: 'pos:-2.40,1.16,0.20,0.54',
  // Hero Golden Plane pocket launch -> mid-flight tracking -> Thatha shoulder landing
  krishGoldPkt:  'pos:-2.35,0.88,0.32,0.58',
  goldArc1:      'pos:-4.45,1.92,2.10,0.92',
  goldArc2:      'pos:-5.70,1.76,3.05,0.88',
  thathaLand:    'pos:-6.64,1.36,3.86,0.74',
  thathaLandCU:  'pos:-6.68,1.34,3.86,0.64',
  // 120 golden planes pouring out of lit apartment windows & filling twilight sky
  aerialStreet:  'pos:-3.00,3.60,1.50,3.00',
  aerialSky:     'pos:-1.00,3.80,0.00,2.80',
  // Thatha beaming + Kadhir wiping eye + Krishnan smirk -> nose bonk -> friends two-shot -> outro
  thathaJoy:     'pos:-6.66,1.34,3.86,0.68',
  thathaJoyMCU:  'pos:-6.70,1.38,3.86,0.58',
  kadhirWipe:    'pos:2.20,0.88,0.80,0.64',
  kadhirLaugh:   'pos:2.20,0.86,0.80,0.70',
  krishSmirk:    'pos:-0.60,1.04,0.88,0.62',
  krishBonkPkt:  'pos:-0.55,0.88,0.92,0.56',
  bonkFlight:    'pos:0.68,1.00,0.68,1.38',
  kadhirBonk:    'pos:1.95,0.90,0.45,0.56',
  comedyTwo:     'pos:0.55,0.96,0.20,1.25',
  kadhirParotta: 'pos:1.55,0.86,-0.55,0.72',
  krishLaugh:    'pos:-0.35,1.02,0.85,0.54',
  outroGroup:    'pos:0.10,1.04,0.35,1.36',
  outroTight:    'pos:0.10,1.04,0.35,1.28',
  outroWide:     'pos:0.10,1.10,0.35,1.42',
};

export const TAKES: Take[] = [
  // 0.00-4.50: hook intro -> elevated pocket pop -> sky arc toward Maya
  {name: 'hk1', why: '0.00s intro thoughtful Krishnan', keys: [S(0.00, [P.krishIntro], 'MS', -16, 10, 50)]},
  {name: 'hk2', why: '1.55s elevated pocket seam blue plane peek/launch', keys: [S(1.55, [P.krishPocket], 'MS', 20, 16, 46, {push: 1.05})]},
  {name: 'hk3', why: '3.15s elevated blue plane arcing across street', keys: [S(3.15, [P.hookFlight], 'MS', 18, 18, 52)]},

  // 4.50-8.53: elevated plane landing on Maya shoulder + warm smile
  {name: 'ld1', why: '4.50s elevated Maya shoulder landing', keys: [S(4.50, [P.mayaLand], 'MS', 24, 18, 48)]},
  {name: 'ld2', why: '6.40s Maya happy reaction + crisp shoulder plane', keys: [S(6.40, [P.mayaSmile], 'MS', 8, 16, 48, {push: 1.05})]},

  // 8.53-13.90: office briefcase/dabba/note -> elevated 2-plane descent -> crisp dual shoulder planes
  {name: 'of1', why: '8.53s husband + briefcase + steel dabba + sticky note', keys: [S(8.53, [P.officeProps], 'MS', -16, 12, 52)]},
  {name: 'of2', why: '10.35s elevated 2 planes descending toward shoulders', keys: [S(10.35, [P.officeDescend], 'MS', -24, 22, 52)]},
  {name: 'of3', why: '12.10s elevated tight shoulders showing BOTH planes', keys: [S(12.10, [P.officeShoulders], 'MS', 22, 22, 48, {push: 1.05})]},

  // 13.90-17.20: hungry Kadhir + colorful planes peeking out of bulging pocket
  {name: 'hn1', why: '13.90s hungry Kadhir outside bakery', keys: [S(13.90, [P.kadhirHungry], 'MS', -20, 8, 50)]},
  {name: 'hn2', why: '15.55s elevated pocket peek with 3 planes building up', keys: [S(15.55, [P.kadhirPocket], 'MS', 22, 16, 48, {push: 1.05})]},

  // 17.20-21.50: 15-plane burst -> bakery flight -> Sam pelted
  {name: 'sw1', why: '17.20s 15 planes burst out of Kadhir pocket', keys: [S(17.20, [P.swarmLaunch], 'MS', 26, 18, 52)]},
  {name: 'sw2', why: '18.45s Annachi sign + swarm streaking to Sam', keys: [S(18.45, [P.parottaSwarm], 'MS', 18, 18, 52)]},
  {name: 'sw3', why: '19.65s elevated Sam reaction covered in planes', keys: [S(19.65, [P.parottaHit], 'MS', -20, 15, 48, {push: 1.05})]},

  // 21.50-29.60: Stone-Heart Krishnan + clearly visible pastel passing planes + empty flat pocket
  {name: 'st1', why: '21.50s Stone-Heart reveal', keys: [S(21.50, [P.krishStone], 'MS', -18, 6, 50)]},
  {name: 'st2', why: '23.50s elevated pastel neighbour planes glide past', keys: [S(23.50, [P.krishPassing], 'MS', 24, 18, 52)]},
  {name: 'st3', why: '25.65s elevated chest/empty flat pocket focus', keys: [S(25.65, [P.krishEmptyPkt], 'MS', -12, 15, 48)]},
  {name: 'st4', why: '27.55s elevated opposite angle planes pass untouched', keys: [S(27.55, [P.krishPassing], 'MS', -26, 18, 52)]},

  // 29.60-36.90: lonely Watchman Thatha + elevated bare shoulders (setup for Golden Plane rhyme)
  {name: 'wt1', why: '29.60s 3/4 gate + glowing pillar + lonely Thatha', keys: [S(29.60, [P.thathaGate], 'MS', 154, 12, 52)]},
  {name: 'wt2', why: '31.65s opposite 3/4 lonely watchman nobody notices', keys: [S(31.65, [P.thathaWide], 'MS', 200, 10, 50)]},
  {name: 'wt3', why: '33.60s elevated bare empty green shoulders', keys: [S(33.60, [P.thathaShoulders], 'MS', 162, 20, 48)]},
  {name: 'wt4', why: '35.20s elevated tired watchman reaction', keys: [S(35.20, [P.thathaWide], 'MS', 190, 16, 48)]},

  // 36.90-40.40: unobstructed booth desk subtext + bag pickup at gate
  {name: 'bs1', why: '36.90s clean booth desk subtext (teacup/photo/box/torch)', keys: [S(36.90, [P.boothDesk], 'MS', 180, 18, 50)]},
  {name: 'bs2', why: '38.65s Thatha picks up bag outside gate', keys: [S(38.65, [P.thathaBagPick], 'MS', 170, 10, 50)]},

  // 40.40-45.20: Kadhir cheeky mock -> dramatic fake cry -> pocket pffft wispy puff
  {name: 'fc1', why: '40.40s Kadhir cheeky smirk wink', keys: [S(40.40, [P.kadhirSmug], 'MS', 24, 8, 48)]},
  {name: 'fc2', why: '41.90s Kadhir dramatic straining fake cry', keys: [S(41.90, [P.kadhirCry], 'MS', 4, 10, 46)]},
  {name: 'fc3', why: '43.65s elevated pocket pffft smoke puff + dud paper', keys: [S(43.65, [P.kadhirPuff], 'MS', 14, 18, 48, {push: 1.05})]},

  // 45.20-50.60: baffled Kadhir + empty air -> clean solo Krishnan -> glowing siragu sky planes
  {name: 'tr1', why: '45.20s Onnumee parakkala empty sky above Kadhir', keys: [S(45.20, [P.kadhirEmpty], 'MS', -20, 14, 50)]},
  {name: 'tr2', why: '46.70s clean solo 3/4 heartfelt Krishnan', keys: [S(46.70, [P.krishTruth], 'MS', -24, 8, 48)]},
  {name: 'tr3', why: '48.65s elevated siragu mulaikkum + rising town planes', keys: [S(48.65, [P.krishSiragu], 'MS', -18, 16, 52)]},

  // 50.60-52.80: Thatha lonely departure walk
  {name: 'dep_1a', why: '50.60s Thatha walks slowly with bag', keys: [S(50.60, [P.thathaDepartA], 'MS', 164, 10, 52, {push: 1.03})]},
  {name: 'dep_1b', why: '51.70s opposite angle bag & shoulders departing', keys: [S(51.70, [P.thathaDepartB], 'MS', 194, 14, 52, {push: 1.03})]},

  // 52.80-57.90: 4 varied silent-film sepia rain umbrella memory cuts
  {name: 'rm1', why: '52.80s rain memory warm umbrella oasis', keys: [S(52.80, [P.rainWide], 'MS', 174, 8, 54)]},
  {name: 'rm2', why: '54.10s closer warm smile under umbrella', keys: [S(54.10, [P.rainTwo], 'MS', 190, 4, 50)]},
  {name: 'rm3', why: '55.40s gate pillar glow + puddle splash ripples', keys: [S(55.40, [P.rainPuddle], 'MS', 156, 12, 52)]},
  {name: 'rm4', why: '56.65s warm remembered Thatha smile', keys: [S(56.65, [P.rainDadClose], 'MS', 178, 6, 48)]},

  // 57.90-61.30: unobstructed bittersweet heartache on Krishnan (x=-2.40, z=0.20)
  {name: 'hr1', why: '57.90s clean bittersweet hand-on-chest ache', keys: [S(57.90, [P.krishHeart], 'MS', -18, 8, 48)]},
  {name: 'hr2', why: '59.60s tighter emotional MCU before pocket glows', keys: [S(59.60, [P.krishHeartMCU], 'MS', 16, 10, 46, {push: 1.05})]},

  // 61.30-67.70: radiant Golden Plane pocket launch -> 2 mid-air tracks -> elevated Thatha shoulder landing
  {name: 'gl1', why: '61.30s elevated Golden Plane ignites out of pocket', keys: [S(61.30, [P.krishGoldPkt], 'MS', 20, 16, 48)]},
  {name: 'gl2', why: '62.65s Golden Plane climbing diagonally across town', keys: [S(62.65, [P.goldArc1], 'MS', 158, 16, 50)]},
  {name: 'gl3', why: '63.75s Golden Plane sweeping toward Thatha', keys: [S(63.75, [P.goldArc2], 'MS', 160, 20, 50)]},
  {name: 'gl4', why: '64.80s elevated 3/4 Golden Plane lands on Thatha shoulder', keys: [S(64.80, [P.thathaLand], 'MS', 164, 20, 48)]},
  {name: 'gl5', why: '66.25s elevated Thatha startled joy + shoulder plane', keys: [S(66.25, [P.thathaLandCU], 'MS', 192, 18, 48, {push: 1.05})]},

  // 67.70-71.25: 120 golden planes pouring out of lit apartment windows & filling twilight sky
  {name: 'ae1', why: '67.70s oblique street-balcony angle planes erupting from apartments', keys: [S(67.70, [P.aerialStreet], 'MS', 64, -4, 70)]},
  {name: 'ae2', why: '69.45s dramatic sky-vortex 120 planes filling heavens', keys: [S(69.45, [P.aerialSky], 'MS', 82, -10, 72, {push: 1.03})]},

  // 71.25-79.50: Thatha childlike laugh -> Kadhir wiping tear -> teasing laugh -> Krishnan smirk setup
  {name: 'jy1', why: '71.25s elevated beaming Thatha + glowing shoulder plane', keys: [S(71.25, [P.thathaJoy], 'MS', 164, 18, 48)]},
  {name: 'jy2', why: '72.55s Thatha warm childlike laugh', keys: [S(72.55, [P.thathaJoyMCU], 'MS', 190, 12, 46, {push: 1.05})]},
  {name: 'ts1', why: '73.90s Kadhir wipes happy eye tear', keys: [S(73.90, [P.kadhirWipe], 'MS', -20, 10, 48)]},
  {name: 'ts2', why: '76.05s Kadhir laughing Stone heart melted', keys: [S(76.05, [P.kadhirLaugh], 'MS', 22, 10, 50)]},
  {name: 'ts3', why: '77.95s Krishnan mischievous smirk setup', keys: [S(77.95, [P.krishSmirk], 'MS', -22, 8, 48, {push: 1.05})]},

  // 79.50-84.30: comic bonk plane launch -> mid-air streak -> 3/4 side profile nose-bonk!
  {name: 'bn1', why: '79.50s elevated pocket launch of coral comic plane', keys: [S(79.50, [P.krishBonkPkt], 'MS', 20, 16, 48)]},
  {name: 'bn2', why: '81.00s elevated mid-flight bonk plane streaking across', keys: [S(81.00, [P.bonkFlight], 'MS', 12, 18, 56)]},
  {name: 'bnk_3', why: '82.25s 3/4 profile nose-bonk plane unmistakable on Kadhir nose', keys: [S(82.25, [P.kadhirBonk], 'MS', 38, 15, 46, {push: 1.05})]},

  // 84.30-89.10: clean two-shot -> Kadhir sneaking off to bakery with Parotta parcel -> Krishnan reaction
  {name: 'tw1', why: '84.30s clean friends two-shot zero clipping', keys: [S(84.30, [P.comedyTwo], 'MS', 6, 12, 54)]},
  {name: 'tw2', why: '85.85s Kadhir sneaking back with wrapped Parotta parcel', keys: [S(85.85, [P.kadhirParotta], 'MS', -22, 14, 50)]},
  {name: 'tw3', why: '87.45s Krishnan shaking head chuckling', keys: [S(87.45, [P.krishLaugh], 'MS', 8, 8, 46)]},

  // 89.10-95.67: warm breathing-room 4-person outro + floating golden planes
  {name: 'ou1', why: '89.10s cozy four-friend group spacious margin', keys: [S(89.10, [P.outroGroup], 'MS', -14, 14, 54)]},
  {name: 'ou2', why: '91.20s shifted warm angle with falling golden planes', keys: [S(91.20, [P.outroTight], 'MS', 14, 12, 52)]},
  {name: 'ou3', why: '93.30s celebratory finale hold', keys: [S(93.30, [P.outroWide], 'MS', -6, 16, 54, {push: 1.03})]},
];

export const KICKS: Kick[] = [
  {t: 19.15, a: 0.05, z: 0.05},
  {t: 43.75, a: 0.04, z: 0.04},
  {t: 61.35, a: 0.05, z: 0.06},
  {t: 64.85, a: 0.04, z: 0.04},
  {t: 67.70, a: 0.06, z: 0.07},
  {t: 82.35, a: 0.06, z: 0.06},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 52.80, a: 0.34},
  {t: 57.80, a: 0.30},
  {t: 61.35, a: 0.14},
  {t: 67.70, a: 0.20},
  {t: 82.35, a: 0.14},
];
