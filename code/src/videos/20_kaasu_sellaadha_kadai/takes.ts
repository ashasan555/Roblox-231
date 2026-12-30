// 20_kaasu_sellaadha_kadai — Audio-locked Video 18 calm elevated single-shot cuts (64.75s).
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.03, 0.18], ...o});

const P = {
  counterCash:  'pos:-0.15,1.02,-5.40,0.72',
  nairScowl:    'pos:-0.10,1.42,-6.10,0.68',
  krishFlinch:  'pos:-0.82,0.98,-4.65,0.72',
  stallBoard:   'pos:0.00,1.65,-5.80,1.95',
  vadaCounter:  'pos:0.25,1.08,-5.50,1.05',
  krishPaper:   'pos:-3.45,1.04,-4.45,0.74',
  kadhirBench:  'pos:-4.30,0.88,-4.70,0.78',
  kadhirRun:    'pos:-1.60,0.92,-4.55,1.35',
  biscuitPlate: 'pos:0.25,0.92,-4.90,0.84',
  kadhirKneel:  'pos:0.35,0.72,-4.52,0.68',
  arjunWalk:    'pos:-4.20,0.88,-4.45,1.15',
  arjunShy:     'pos:-1.80,0.82,-4.60,0.74',
  coinReturn:   'pos:-0.95,1.08,-5.25,1.10',
  nairWarm:     'pos:-0.10,1.42,-6.10,0.66',
  shelfPhoto:   'pos:-1.92,1.24,-5.58,0.52',
  arjunBench:   'pos:-4.25,0.86,-5.18,0.86',
  nairEmotion:  'pos:-0.10,1.45,-6.15,0.62',
  arjunVada:    'pos:-2.65,0.92,-4.60,0.82',
  kadhirShame:  'pos:1.25,0.88,-4.25,0.72',
  kadhirSweep:  'pos:-0.10,0.92,-4.10,1.35',
  plazaLaugh:   'pos:-0.55,1.08,-4.95,2.15',
  outroWarm:    'pos:-0.45,1.12,-4.95,1.90',
};

export const TAKES: Take[] = [
  // 0.00-3.79: hook_cash
  {name: 'hk1', why: '0.00s ₹50 note slammed on counter', keys: [S(0.00, [P.counterCash], 'MS', 14, 18, 48)]},
  {name: 'hk2', why: '1.35s Nair pushes note back fiercely', keys: [S(1.35, [P.nairScowl], 'MS', -12, 12, 46, {push: 1.05})]},
  {name: 'hk3', why: '2.55s Krishnan comic flinch', keys: [S(2.55, [P.krishFlinch], 'MS', 18, 12, 48)]},

  // 3.79-11.15: rule_board
  {name: 'rl1', why: '3.79s sunset Tea Stall + Kaasu Sellaadhu board', keys: [S(3.79, [P.stallBoard], 'MS', 8, 10, 54)]},
  {name: 'rl2', why: '5.75s bench + counter chores rule', keys: [S(5.75, [P.vadaCounter], 'MS', -18, 18, 50)]},
  {name: 'rl3', why: '8.30s steaming vadas free', keys: [S(8.30, [P.nairScowl], 'MS', 16, 16, 48)]},

  // 11.15-14.30: krishnan_paper
  {name: 'kp1', why: '11.15s Krishnan smugly reading upside-down newspaper', keys: [S(11.15, [P.krishPaper], 'MS', 12, 14, 48, {push: 1.05})]},

  // 14.30-19.65: kadhir_dust
  {name: 'kd1', why: '14.30s Kulla Kadhir plotting beside bench', keys: [S(14.30, [P.kadhirBench], 'MS', 20, 14, 48)]},
  {name: 'kd2', why: '17.00s elevated 1-finger dust flick off bench', keys: [S(17.00, [P.kadhirBench], 'MS', -14, 20, 44)]},
  {name: 'kd3', why: '18.45s Kadhir racing to counter with big silver plate', keys: [S(18.45, [P.kadhirRun], 'MS', 24, 16, 52)]},

  // 19.65-25.10: kadhir_biscuit
  {name: 'kb1', why: '19.65s Nair drops tiny half biscuit onto plate', keys: [S(19.65, [P.biscuitPlate], 'MS', 14, 22, 46)]},
  {name: 'kb2', why: '22.40s Kadhir drops dramatically to knees crying', keys: [S(22.40, [P.kadhirKneel], 'MS', -16, 14, 46, {push: 1.05})]},

  // 25.10-31.10: arjun_arrives
  {name: 'aj1', why: '25.10s Little Arjun walking slowly with torn backpack', keys: [S(25.10, [P.arjunWalk], 'MS', 22, 12, 52)]},
  {name: 'aj2', why: '28.00s shy Arjun holding crumpled ₹10 coin', keys: [S(28.00, [P.arjunShy], 'MS', 20, 16, 48)]},

  // 31.10-38.60: coin_return
  {name: 'cn1', why: '31.10s Nair softly pushes ₹10 coin back', keys: [S(31.10, [P.coinReturn], 'MS', 24, 16, 50)]},
  {name: 'cn2', why: '33.90s Nair smiling warmly gesturing toward bench', keys: [S(33.90, [P.nairWarm], 'MS', -14, 12, 46, {push: 1.05})]},
  {name: 'cn3', why: '36.20s Arjun settling happily onto bench', keys: [S(36.20, [P.arjunBench], 'MS', 14, 14, 48)]},

  // 38.60-49.15: nair_backstory
  {name: 'bk1', why: '38.60s childhood memory photo beside brass boiler', keys: [S(38.60, [P.shelfPhoto], 'MS', 12, 16, 42)]},
  {name: 'bk2', why: '42.10s young hungry boy backstory reveal', keys: [S(42.10, [P.arjunBench], 'MS', 18, 14, 48)]},
  {name: 'bk3', why: '44.80s Nair misty-eyed smile: self-respect rule', keys: [S(44.80, [P.nairEmotion], 'MS', -10, 12, 44, {push: 1.05})]},
  {name: 'bk4', why: '47.10s warm sunset reaction across Arjun & Nair', keys: [S(47.10, [P.arjunBench], 'MS', 8, 14, 46)]},

  // 49.15-52.25: arjun_vada
  {name: 'va1', why: '49.15s Arjun beaming holding heaped hot golden vada plate', keys: [S(49.15, [P.arjunVada], 'MS', 16, 16, 48)]},

  // 52.25-57.95: kadhir_sweep
  {name: 'sw1', why: '52.25s Kadhir eyes down genuinely ashamed', keys: [S(52.25, [P.kadhirShame], 'MS', -18, 12, 46)]},
  {name: 'sw2', why: '54.70s Kadhir enthusiastically sweeping clean + bonus vada!', keys: [S(54.70, [P.kadhirSweep], 'MS', 12, 16, 52)]},

  // 57.95-64.75: finale_smile
  {name: 'fn1', why: '57.95s sunset courtyard everyone laughing', keys: [S(57.95, [P.plazaLaugh], 'MS', 8, 12, 54, {push: 1.03})]},
  {name: 'fn2', why: '60.45s warm chuckle loop hold with all 4 smiling', keys: [S(60.45, [P.outroWarm], 'MS', -6, 12, 52, {push: 1.04})]},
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
