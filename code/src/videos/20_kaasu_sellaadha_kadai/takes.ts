// 20_kaasu_sellaadha_kadai — Audio-locked Video 18 calm elevated single-shot cuts (64.75s).
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.03, 0.18], ...o});

const P = {
  counterCash:  'pos:-0.38,1.12,-5.20,0.92',
  nairScowl:    'pos:-0.10,1.42,-6.10,0.68',
  krishFlinch:  'pos:-0.75,1.06,-4.70,0.82',
  stallBoard:   'pos:0.00,1.85,-5.80,2.15',
  benchCounter: 'pos:-1.10,1.05,-4.65,1.55',
  krishPaper:   'pos:1.35,1.06,-3.40,0.78',
  kadhirBench:  'pos:-1.75,0.78,-3.35,0.95',
  dustSpeckCU:  'pos:-2.08,0.42,-3.25,0.38',
  dustFlickCU:  'pos:-1.58,0.74,-3.35,0.62',
  kadhirRun:    'pos:-0.55,0.92,-4.00,1.25',
  biscuitPlate: 'pos:0.25,1.05,-4.95,0.88',
  kadhirKneel:  'pos:0.35,0.72,-4.52,0.68',
  arjunWalk:    'pos:-3.80,0.86,-4.50,1.15',
  arjunShy:     'pos:-1.55,0.82,-4.55,0.74',
  coinReturn:   'pos:-0.95,1.12,-5.25,1.10',
  nairWarm:     'pos:-0.10,1.42,-6.10,0.66',
  arjunSitPair: 'pos:-1.25,1.02,-4.45,1.45',
  youngFlashA:  'pos:-0.30,1.02,-5.15,1.18',
  youngFlashCU: 'pos:-0.45,0.82,-4.55,0.62',
  arjunBenchTurn:'pos:-2.04,0.86,-3.35,0.72',
  nairEmotion:  'pos:-0.10,1.45,-6.15,0.62',
  arjunVada:    'pos:-1.25,0.92,-4.45,0.78',
  kadhirShame:  'pos:0.75,0.88,-4.15,0.72',
  kadhirSweep:  'pos:0.15,0.95,-4.15,1.40',
  plazaLaugh:   'pos:0.08,1.12,-4.75,1.88',
  outroWarm:    'pos:0.08,1.14,-4.75,1.76',
};

export const TAKES: Take[] = [
  // 0.00-3.79: hook_cash
  {name: 'hk1', why: '0.00s ₹50 note slammed on counter cleanly showing Krishnan hand & Nair', keys: [S(0.00, [P.counterCash], 'MS', 12, 10, 50)]},
  {name: 'hk2', why: '1.35s Nair pushes note back fiercely', keys: [S(1.35, [P.nairScowl], 'MS', -10, 8, 46, {push: 1.05})]},
  {name: 'hk3', why: '2.55s Krishnan comic flinch', keys: [S(2.55, [P.krishFlinch], 'MS', 20, 8, 50)]},

  // 3.79-11.15: rule_board
  {name: 'rl1', why: '3.79s sunset Tea Stall + Kaasu Sellaadhu board', keys: [S(3.79, [P.stallBoard], 'MS', 6, 8, 54)]},
  {name: 'rl2', why: '5.75s perpendicular bench in front of stall + counter chores', keys: [S(5.75, [P.benchCounter], 'MS', 22, 10, 52)]},
  {name: 'rl3', why: '8.30s steaming vadas free', keys: [S(8.30, [P.nairScowl], 'MS', 14, 8, 48)]},

  // 11.15-14.30: krishnan_paper (behind/over-shoulder reading large open newspaper with two hands!)
  {name: 'kp1', why: '11.15s Krishnan from behind reading big open two-hand newspaper', keys: [S(11.15, [P.krishPaper], 'MS', 18, 14, 48, {push: 1.04})]},

  // 14.30-19.65: kadhir_dust (separate tight dust macro -> separate flick/rinse reaction -> run!)
  {name: 'kd1', why: '14.30s Kulla Kadhir plotting beside perpendicular bench', keys: [S(14.30, [P.kadhirBench], 'MS', 28, 12, 48)]},
  {name: 'kd2', why: '16.70s tight close-up of tiny dust speck on bench plank', keys: [S(16.70, [P.dustSpeckCU], 'MCU', 34, 24, 38)]},
  {name: 'kd2b', why: '17.90s separate shot Kadhir flicking dust puff off bench smiling', keys: [S(17.90, [P.dustFlickCU], 'MS', 40, 14, 46)]},
  {name: 'kd3', why: '18.85s Kadhir racing to counter with big silver plate', keys: [S(18.85, [P.kadhirRun], 'MS', 20, 14, 52)]},

  // 19.65-25.10: kadhir_biscuit
  {name: 'kb1', why: '19.65s Nair drops tiny half biscuit onto plate', keys: [S(19.65, [P.biscuitPlate], 'MS', 14, 10, 48)]},
  {name: 'kb2', why: '22.40s Kadhir drops dramatically to knees crying', keys: [S(22.40, [P.kadhirKneel], 'MS', -16, 10, 46, {push: 1.05})]},

  // 25.10-31.10: arjun_arrives
  {name: 'aj1', why: '25.10s dim hungry Little Arjun walking slowly with torn backpack', keys: [S(25.10, [P.arjunWalk], 'MS', 22, 12, 52)]},
  {name: 'aj2', why: '28.00s timid Arjun cradling crumpled ₹10 coin', keys: [S(28.00, [P.arjunShy], 'MS', 20, 14, 48)]},

  // 31.10-38.90: coin_return (Arjun sits cleanly ON perpendicular bench & turns toward Nair!)
  {name: 'cn1', why: '31.10s Nair softly pushes ₹10 coin back', keys: [S(31.10, [P.coinReturn], 'MS', 22, 10, 50)]},
  {name: 'cn2', why: '33.90s Nair smiling warmly gesturing toward perpendicular bench', keys: [S(33.90, [P.nairWarm], 'MS', -12, 8, 46, {push: 1.05})]},
  {name: 'cn3', why: '36.20s Arjun seated ON bench turning toward Nair behind counter', keys: [S(36.20, [P.arjunSitPair], 'MS', 48, 10, 50)]},

  // 38.90-49.15: Full 3D Young Annachi starving flashback -> present Arjun story -> Nair emotion
  {name: 'bk1', why: '38.90s 3D flashback Young Annachi starving outside harsh shop doorstep', keys: [S(38.90, [P.youngFlashA], 'MS', 12, 8, 48)]},
  {name: 'bk2', why: '41.35s emotional MCU Young Annachi wiping hungry tear', keys: [S(41.35, [P.youngFlashCU], 'MS', -10, 10, 44, {push: 1.05})]},
  {name: 'bk3', why: '43.80s present Arjun seated on bench turned toward Nair smiling', keys: [S(43.80, [P.arjunBenchTurn], 'MS', 62, 12, 46)]},
  {name: 'bk4', why: '46.30s Nair misty-eyed smile: self-respect rule', keys: [S(46.30, [P.nairEmotion], 'MS', -10, 8, 44, {push: 1.05})]},

  // 49.15-52.25: arjun_vada
  {name: 'va1', why: '49.15s Arjun beaming holding heaped hot golden vada plate', keys: [S(49.15, [P.arjunVada], 'MS', 12, 10, 46)]},

  // 52.25-57.95: kadhir_sweep
  {name: 'sw1', why: '52.25s Kadhir eyes down genuinely ashamed', keys: [S(52.25, [P.kadhirShame], 'MS', -18, 10, 46)]},
  {name: 'sw2', why: '54.70s Kadhir enthusiastically sweeping clean + bonus vada!', keys: [S(54.70, [P.kadhirSweep], 'MS', 10, 10, 50)]},

  // 57.95-64.75: finale_smile
  {name: 'fn1', why: '57.95s sunset courtyard everyone laughing', keys: [S(57.95, [P.plazaLaugh], 'MS', 6, 8, 50, {push: 1.03})]},
  {name: 'fn2', why: '60.45s warm chuckle loop hold with all 4 smiling', keys: [S(60.45, [P.outroWarm], 'MS', -4, 7, 48, {push: 1.04})]},
];

export const KICKS: Kick[] = [
  {t: 1.55, a: 0.05, z: 0.05},
  {t: 23.85, a: 0.04, z: 0.04},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 39.00, a: 0.22},
  {t: 43.60, a: 0.18},
];
