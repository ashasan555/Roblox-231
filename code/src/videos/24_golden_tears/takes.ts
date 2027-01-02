// 24_golden_tears — Kollywood + Hollywood film choreography (22 intentional cuts, 0.00..63.00s):
// Foreground-DOF hook, multi-story town reveal, OTS interrogation ping-pong, negative-space isolation,
// listener reaction cutaway, low-angle eye push-in, golden coin shower, & unobstructed rule-of-thirds loop!
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.02, 0.14], ...o});

const P = {
  // Zone A: Sunlit Tamil Bazaar Street (origin x=0)
  onionHookFG:     'pos:-0.16,1.02,-2.28,0.62',
  townSignWide:    'pos:0.00,1.72,-2.65,2.35',
  krishnanStreet:  'pos:1.22,1.18,-2.02,0.66',
  puppyBoy:        'pos:6.32,0.58,-0.98,0.84',
  puppyCoinPalm:   'pos:6.30,0.74,-0.96,0.74',
  kadhirDream:     'pos:-0.10,1.02,-2.42,0.70',
  kadhirScreamCU:  'pos:-0.24,1.05,-2.58,0.48',
  kadhirBowlFail:  'pos:-0.02,0.96,-2.28,0.66',

  // Zone B: Open-Veranda Tamil Neighborhood Clinic (x=-14.5)
  clinicEst:       'pos:-14.20,1.06,-1.40,1.58',
  arjunFromKadhir: 'pos:-13.78,1.04,-1.28,0.62',
  arjunSqueezeECU: 'pos:-13.80,1.06,-1.28,0.38',
  kadhirFromArjun: 'pos:-12.92,0.98,-1.06,0.58',
  arjunNegSpace:   'pos:-14.08,1.06,-1.28,0.68',
  meenuBenchReact: 'pos:-15.15,0.86,-2.05,0.56',
  arjunEyeLowCU:   'pos:-13.80,1.04,-1.28,0.44',
  meenuWalkCheek:  'pos:-14.10,0.96,-1.25,0.88',
  meenuOverArjun:  'pos:-14.26,0.76,-1.24,0.50',
  siblingHugMS:    'pos:-14.04,0.86,-1.24,0.86',
  coinRainMS:      'pos:-14.08,0.78,-1.18,1.06',
  kadhirSniffle:   'pos:-12.40,0.96,-1.05,0.60',
  kadhirThoosuCU:  'pos:-12.40,0.98,-1.05,0.48',

  // Golden Hour Rule-of-Thirds Town Finale (Krishnan on left, Arjun+Meenu+Kadhir+Puppy right)
  outroReunion:    'pos:0.32,1.10,-0.80,1.32',
};

export const TAKES: Take[] = [
  // t01: Foreground chopped onions + water bowl in shallow DOF -> Kadhir frantically rubbing real onions
  {name: 't01', why: '0.00s Kollywood 3/4 diagonal foreground hook over real sliced onions onto watering Kadhir',
    keys: [S(0.00, [P.onionHookFG], 'CU', 24, 12, 42, {ecu: true, push: 1.12})]},
  // t02: Pull-back crane reveal of full Tamil bazaar street + striped terracotta archway
  {name: 't02', why: '1.85s Sweeping town reveal showing Tamil bazaar shops, auto, lights & bold gold-tears arch',
    keys: [
      S(1.85, [P.townSignWide], 'FS', 8, 9, 56),
      S(3.40, [P.townSignWide], 'FS', -8, 10, 52, {move: 'dolly', dur: 1.55}),
    ]},
  // t03: Krishnan narrating rule on lively bazaar lane (depth street behind)
  {name: 't03', why: '3.45s Krishnan smirking at street rail explaining tears-to-gold rule with busy market behind',
    keys: [
      S(3.45, [P.krishnanStreet], 'MCU', -14, 5, 44),
      S(7.00, [P.krishnanStreet], 'MCU', 10, 4, 42, {move: 'arc', dur: 3.55}),
    ]},
  // t04: Boy comforting hurt bandaged stray puppy cleanly
  {name: 't04', why: '7.20s Low eye-level arc crouching beside boy comforting hurt bandaged stray puppy',
    keys: [
      S(7.20, [P.puppyBoy], 'MS', 26, 8, 46),
      S(9.70, [P.puppyBoy], 'MS', -6, 10, 44, {move: 'arc', dur: 2.50}),
    ]},
  // t05: Glowing gold coin drops cleanly INTO boy's upturned palm with full cap headroom
  {name: 't05', why: '9.80s MCU framing smiling boy + cap headroom + gold coin landing into open palm & puppy',
    keys: [S(9.80, [P.puppyCoinPalm], 'MCU', 14, 9, 44, {push: 1.04})]},
  // t06: Cheeky Kadhir eyeing chopping board & glass water bowl dreaming of biryani
  {name: 't06', why: '11.00s Kadhir beside chopping board & water bowl plotting onion trick cleanly',
    keys: [
      S(11.00, [P.kadhirDream], 'MCU', 18, 11, 44),
      S(14.05, [P.kadhirDream], 'MCU', -8, 10, 42, {move: 'dolly', dur: 3.05}),
    ]},
  // t07: Tight comedy CU as Kadhir screams Ayyoo with bright red irritated onion eyes
  {name: 't07', why: '14.15s Tight comedy push-in: Kadhir screaming Ayyoo with bright red onion eyes',
    keys: [S(14.15, [P.kadhirScreamCU], 'CU', 14, 10, 40, {ecu: true, push: 1.12})]},
  // t08: Elevated down-angle past empty bowl & sliced onions onto defeated red-eyed Kadhir
  {name: 't08', why: '16.65s High-angle comedy tilt over empty water bowl & sliced onions onto sulking Kadhir',
    keys: [
      S(16.65, [P.kadhirBowlFail], 'MCU', 22, 20, 44),
      S(19.10, [P.kadhirBowlFail], 'MCU', 6, 16, 42, {move: 'dolly', dur: 2.45}),
    ]},
  // t09: Sweeping 3/4 veranda establishing shot showing tall Arjun w/ held Rx + tiny Meenu + lit pharmacy window
  {name: 't09', why: '19.25s Veranda establishing shot past column: tall Arjun holding Rx beside tiny Meenu',
    keys: [
      S(19.25, [P.clinicEst], 'FS', -20, 9, 52),
      S(22.90, [P.clinicEst], 'FS', 10, 7, 48, {move: 'dolly', dur: 3.65}),
    ]},
  // t10: Hollywood Over-the-Shoulder (OTS) dirty shot behind Kadhir onto cornered Arjun holding Rx
  {name: 't10', why: '23.10s Tight OTS over Kadhir foreground shoulder onto taller Arjun clutching Rx slip',
    keys: [S(23.10, [P.arjunFromKadhir], 'MCU', 36, 4, 42, {push: 1.06})]},
  // t11: Tight choking Eye ECU on Arjun squeezing dry eyes shut
  {name: 't11', why: '26.70s Suffocating Eye ECU: Arjun squeezing dry eyes tightly shut (zero drops)',
    keys: [S(26.70, [P.arjunSqueezeECU], 'ECU', 6, 4, 36, {ecu: true, push: 1.08})]},
  // t12: Reverse OTS over Arjun shoulder onto frustrated Kadhir leaning in
  {name: 't12', why: '28.70s Reverse OTS over Arjun shoulder looking onto exasperated Kadhir shouting',
    keys: [S(28.70, [P.kadhirFromArjun], 'MCU', -32, 4, 42, {push: 1.07})]},
  // t13: Kollywood negative-space isolation pushing Arjun to right third beside column
  {name: 't13', why: '30.70s Rule-of-thirds negative space framing isolating Arjun beside veranda column',
    keys: [
      S(30.70, [P.arjunNegSpace], 'MCU', 14, 4, 42),
      S(33.95, [P.arjunNegSpace], 'CU', 2, 3, 38, {move: 'dolly', dur: 3.25}),
    ]},
  // t14: Kollywood listener reaction cutaway onto tiny Meenu listening anxiously from bench
  {name: 't14', why: '34.10s Kollywood reaction cutaway onto little Meenu eavesdropping on the clinic bench',
    keys: [S(34.10, [P.meenuBenchReact], 'MCU', -10, 6, 40, {push: 1.06})]},
  // t15: Low-angle Kollywood eye close-up elevating Arjun silent sacrifice
  {name: 't15', why: '35.45s Low-angle eye CU looking slightly up at Arjun broken confession (marandhutten!)',
    keys: [S(35.45, [P.arjunEyeLowCU], 'CU', 4, -3, 36, {ecu: true, push: 1.08})]},
  // t16: Z-axis follow as tiny Meenu walks behind tall Arjun and reaches UP to touch his cheek
  {name: 't16', why: '37.85s Z-axis veranda follow: tiny Meenu approaches taller Arjun & reaches up to his cheek',
    keys: [
      S(37.85, [P.meenuWalkCheek], 'MS', -16, 6, 46),
      S(41.10, [P.meenuWalkCheek], 'MCU', 8, 5, 42, {move: 'dolly', dur: 3.25}),
    ]},
  // t17: Low gentle angle over Arjun shoulder onto smiling little Meenu comforting him
  {name: 't17', why: '41.25s Intimate OTS looking down onto radiant smiling Meenu comforting her big brother',
    keys: [S(41.25, [P.meenuOverArjun], 'CU', 26, 8, 38, {ecu: true, push: 1.06})]},
  // t18: Warm golden-hour release hug as tall Arjun kneels around tiny Meenu
  {name: 't18', why: '45.50s Golden sunset release: Arjun kneels gently to hug little Meenu as tears break',
    keys: [S(45.50, [P.siblingHugMS], 'MS', 8, 6, 44, {push: 1.08})]},
  // t19: Pullpush reveal as glowing gold coins shower veranda foreground & steps!
  {name: 't19', why: '47.65s Pullpush reveal: shimmering 3D Gold Coins showering veranda & clinic steps!',
    keys: [
      S(47.65, [P.coinRainMS], 'MS', -14, 12, 48),
      S(50.70, [P.coinRainMS], 'MS', 14, 7, 44, {move: 'pullpush', dur: 3.05, bump: 0.25}),
    ]},
  // t20: Corner Kadhir sniffling by column as coin drops cleanly into his palm
  {name: 't20', why: '50.90s Comedy corner MCU: Kadhir sniffling as glowing Gold Coin drops from his eye',
    keys: [
      S(50.90, [P.kadhirSniffle], 'MCU', -12, 6, 44),
      S(55.20, [P.kadhirSniffle], 'CU', 6, 7, 40, {move: 'dolly', dur: 4.30}),
    ]},
  // t21: Snappy comedy smile CU on Kadhir claiming thoosu!
  {name: 't21', why: '55.40s Snappy comedy CU: Kadhir grinning wide (Naan azhala, thoosu vizhundhuruchu!)',
    keys: [S(55.40, [P.kadhirThoosuCU], 'CU', 10, 4, 38, {ecu: true, push: 1.12})]},
  // t22: Golden-hour rule-of-thirds loop finale showing Krishnan left + Arjun/Meenu/Kadhir/Puppy right!
  {name: 't22', why: '57.60s Golden sunset finale framing Krishnan left & reunited family clearly in sunlit bazaar',
    keys: [
      S(57.60, [P.outroReunion], 'FS', 10, 6, 48),
      S(62.80, [P.outroReunion], 'FS', -8, 7, 46, {move: 'dolly', dur: 5.20}),
    ]},
];

export const KICKS: Kick[] = [
  {t: 9.85, a: 0.04, z: 0.03},
  {t: 47.72, a: 0.05, z: 0.04},
  {t: 53.85, a: 0.04, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 47.70, a: 0.16},
];
