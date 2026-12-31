// 22_border_power_cut — Visual-storytelling locked static & slight-drift cuts matching every spoken word,
// including close-ups on feet at the border line, power-suit showcases, and familiar Tea Kadai warmth.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.03, settle: [0.03, 0.16], ...o});

const P = {
  trioHook:      'pos:0.05,1.02,-0.50,1.38',
  karthikZeroCU: 'pos:-2.35,1.14,0.45,0.58',
  karthikWalk:   'pos:-0.60,1.02,0.45,0.98',
  trioShockCU:   'pos:0.05,0.96,-0.55,0.92',
  kadhirSuit:    'pos:-1.25,0.74,-0.35,0.62',
  krishSuit:     'pos:0.00,0.92,-0.25,0.98',
  arjunSuit:     'pos:1.35,1.04,-0.45,0.96',
  karthikBadge:  'pos:0.00,1.12,0.45,0.56',
  bullyBooks:    'pos:0.10,0.84,0.12,1.10',
  paatiTeaBench: 'pos:-4.42,0.86,-4.25,0.92',
  shoveBorder:   'pos:3.35,0.95,0.05,1.26',
  feetBorderCU:  'pos:4.75,0.34,0.00,0.56',
  krishCrashBox: 'pos:2.15,0.44,-1.90,0.96',
  arjunFootDrop: 'pos:0.30,0.64,-0.08,0.88',
  kadhirSmokeCU: 'pos:-1.35,0.86,-0.40,0.64',
  inOutBorder:   'pos:3.75,0.82,0.00,1.08',
  teaMasterTalk: 'pos:-3.85,0.96,-4.95,0.98',
  flashOverload: 'pos:0.00,0.92,-0.35,1.12',
  flashCoreCU:   'pos:0.05,0.98,0.15,0.96',
  guiltFacesCU:  'pos:0.05,0.94,-0.50,0.94',
  sorryBooks:    'pos:0.55,0.96,0.05,1.06',
  toeDealCU:     'pos:4.65,0.34,0.00,0.58',
  karthikDealCU: 'pos:3.85,1.14,0.05,0.58',
  krishWashCups: 'pos:-5.15,1.12,-5.65,0.92',
  kadhirSootCU:  'pos:-4.05,0.82,-5.75,0.64',
  finaleLaugh:   'pos:-4.24,0.88,-4.25,0.86',
};

export const TAKES: Take[] = [
  // 0.00-8.35: hook_setup (spoiler-free 3s chaos hook -> walk away -> frozen shock!)
  {name: 'hk1', why: '0.00s Flashy trio flexing fire/silver/green powers on sunlit plaza', keys: [S(0.00, [P.trioHook], 'FS', 10, 7, 54)]},
  {name: 'hk2', why: '1.35s Tight MCU on Karthik dull grey 0% chest badge', keys: [S(1.14, [P.karthikZeroCU], 'MCU', 12, 8, 45)]},
  {name: 'hk3', why: '2.75s Karthik quietly turning back & walking away (border hidden!)', keys: [S(2.33, [P.karthikWalk], 'MS', -24, 10, 48)]},
  {name: 'hk4', why: '5.40s Smash-cut MCU: 3 bullies frozen wide-eyed in pure shock!', keys: [S(4.58, [P.trioShockCU], 'MCU', 10, 8, 46, {push: 1.05})]},

  // 8.35-19.65: intro_powers (direct visual match to each power & themed suit!)
  {name: 'pw1', why: '8.35s Kadhir in Fire Suit with blazing hand flames', keys: [S(7.08, [P.kadhirSuit], 'MS', 12, 8, 46)]},
  {name: 'pw2', why: '10.85s Krishnan in Super-Silver Suit dashing with cyan speed trails', keys: [S(9.20, [P.krishSuit], 'MS', 10, 8, 50)]},
  {name: 'pw3', why: '12.35s Arjun in Emerald-Green Suit hoisting scooter with green particles', keys: [S(10.47, [P.arjunSuit], 'MS', 12, 6, 48)]},
  {name: 'pw4', why: '14.55s Tight MCU on Karthik grey 0% chest badge', keys: [S(12.33, [P.karthikBadge], 'MCU', 10, 6, 44)]},

  // 19.65-29.15: bully_paati
  {name: 'bl1', why: '19.65s Bullies knocking Karthik stacked books onto the street & laughing', keys: [S(16.65, [P.bullyBooks], 'MS', 16, 10, 50)]},
  {name: 'bl2', why: '25.00s Familiar Nair Tea Kadai bench: Paati gently offering steaming hot tea to Karthik', keys: [S(21.19, [P.paatiTeaBench], 'MS', 14, 9, 48)]},

  // 29.15-37.30: thrown_out (CLOSE-UP TO THE FEET at Oor Border!)
  {name: 'bo1', why: '29.15s Bullies shoving Karthik east toward Oor Border road line & arch', keys: [S(24.70, [P.shoveBorder], 'MS', -18, 9, 50)]},
  {name: 'bo2', why: '32.25s CLOSE-UP TO THE FEET stepping over painted OOR BORDER line + 36.4s TAMAAR electric cut!', keys: [S(27.33, [P.feetBorderCU], 'MCU', 12, 13, 44, {push: 1.04})]},

  // 37.30-43.00: power_crash (1-to-1 cut per falling hero & spoken object!)
  {name: 'cr1', why: '37.30s Krishnan flying sideways into stacked cardboard boxes (pettiyila vizhundhaan)', keys: [S(31.61, [P.krishCrashBox], 'MS', 14, 11, 48)]},
  {name: 'cr2', why: '39.25s Scooter crashing down right by Arjun foot as green strength particles die', keys: [S(33.26, [P.arjunFootDrop], 'MS', 16, 9, 46)]},
  {name: 'cr3', why: '41.15s MCU Kadhir stunned as his hand fire sputters into rising grey smoke', keys: [S(34.87, [P.kadhirSmokeCU], 'MCU', 12, 9, 45)]},

  // 43.00-49.40: in_out_test (Get-In Power ON / Get-Out Power Cut!)
  {name: 'io1', why: '36.44s Get-In shot: Karthik steps 1 foot inside border -> heroes badges/auras flicker ON!', keys: [S(36.44, [P.inOutBorder], 'MS', -18, 9, 50)]},
  {name: 'io2', why: '39.11s Get-Out shot: Karthik steps 1 foot outside border -> TOTAL POWER CUT!', keys: [S(39.11, [P.inOutBorder], 'MS', -18, 9, 50)]},

  // 49.40-63.30: tea_master_truth + MEMORY_WINDOWS flashback
  {name: 'tm1', why: '49.40s Familiar Tea Master Nair speaking sternly outside Tea Kadai', keys: [S(41.86, [P.teaMasterTalk], 'MS', 12, 9, 48)]},
  {name: 'tm2', why: '53.50s Sepia flashback: 3 young heroes crackling with dangerous overload sparks', keys: [S(45.34, [P.flashOverload], 'MS', 12, 9, 50)]},
  {name: 'tm3', why: '58.50s Sepia flashback CU: Karthik silently absorbing shock arcs into his chest', keys: [S(49.58, [P.flashCoreCU], 'MCU', 12, 8, 48, {push: 1.04})]},

  // 63.30-70.90: guilt_apology
  {name: 'gl1', why: '63.30s Tight MCU: Kadhir, Krishnan, Arjun faces dropping in deep guilt', keys: [S(53.64, [P.guiltFacesCU], 'MCU', 10, 8, 46)]},
  {name: 'gl2', why: '67.35s Bullies quietly returning Karthik books with bowed apologies', keys: [S(57.08, [P.sorryBooks], 'MS', 14, 9, 48)]},

  // 70.90-82.65: border_deal
  {name: 'dl1', why: '70.90s CLOSE-UP on Karthik foot teasingly hovering over OOR BORDER stripe', keys: [S(60.09, [P.toeDealCU], 'MCU', 14, 13, 44)]},
  {name: 'dl2', why: '74.95s Tight warm MCU on Karthik smiling mischievously: Teakadai cup kazhuvanum, deal-aa?', keys: [S(63.52, [P.karthikDealCU], 'MCU', -14, 8, 45, {push: 1.05})]},

  // 82.65-96.67: finale_laugh
  {name: 'fn1', why: '70.04s Tea Kadai counter: Super-Silver Krishnan zooming with blue trails washing clean cups', keys: [S(70.04, [P.krishWashCups], 'MS', 12, 12, 48)]},
  {name: 'fn2', why: '85.85s Tea Kadai stove MCU: Fire Kadhir lighting stove -> POOF cute soot face!', keys: [S(72.75, [P.kadhirSootCU], 'MCU', 12, 9, 45)]},
  {name: 'fn3', why: '89.80s Golden-hour bench finale: Karthik & Paati belly laughing over hot tea', keys: [S(76.10, [P.finaleLaugh], 'MS', 12, 8, 50, {push: 1.04})]},
];

export const KICKS: Kick[] = [
  {t: 30.89, a: 0.05, z: 0.04},
  {t: 32.84, a: 0.04, z: 0.03},
  {t: 34.24, a: 0.04, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 30.89, a: 0.26},
  {t: 37.54, a: 0.16},
  {t: 39.83, a: 0.16},
];
