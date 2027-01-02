// 24_golden_tears v3 — Kollywood + Hollywood film blocking inside logical interiors:
// Home Kitchen (x=+18), Dense 360° Tamil Town (x=0, ZERO rule signboard), Enclosed Seva Clinic (x=-18).
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.02, 0.14], ...o});

const P = {
  // Zone C: Enclosed Home Tamil Kitchen (x = +18.0)
  kitchenHookFG:    'pos:17.92,0.94,-2.12,0.60',
  kitchenBiryani:   'pos:17.65,0.98,-2.22,0.72',
  kitchenScreamCU:  'pos:17.98,1.02,-2.52,0.44',
  kitchenFailHigh:  'pos:18.12,0.94,-2.18,0.66',

  // Zone A: Sunlit Dense 360° Tamil Town Bazaar (x = 0)
  bazaarMayaTear:   'pos:0.25,1.06,-2.05,1.12',
  krishnanTumbler:  'pos:2.35,1.12,-1.84,0.68',
  puppyBoy:         'pos:6.38,0.62,-0.98,0.82',
  puppyCoinPalm:    'pos:6.36,0.78,-0.96,0.72',
  outroReunion:     'pos:0.32,1.10,-0.80,1.32',

  // Zone B: Enclosed Seva Clinic Waiting Room (x = -18.0)
  clinicEst:        'pos:-17.95,0.92,-1.65,1.38',
  arjunFromKadhir:  'pos:-17.45,0.94,-1.40,0.60',
  arjunSqueezeECU:  'pos:-17.46,1.02,-1.42,0.38',
  kadhirFromArjun:  'pos:-16.52,0.96,-1.22,0.58',
  arjunNegSpace:    'pos:-17.65,1.00,-1.44,0.66',
  meenuBenchReact:  'pos:-18.95,0.88,-2.06,0.56',
  arjunEyeLowCU:    'pos:-17.45,1.00,-1.44,0.44',
  meenuWalkCheek:   'pos:-17.85,0.92,-1.55,0.86',
  meenuOverArjun:   'pos:-17.92,0.76,-1.42,0.50',
  siblingHugMS:     'pos:-17.70,0.84,-1.42,0.84',
  coinRainMS:       'pos:-17.72,0.76,-1.36,1.04',
  kadhirSniffle:    'pos:-15.85,0.96,-1.18,0.58',
  kadhirThoosuCU:   'pos:-15.85,0.98,-1.18,0.48',
};

export const TAKES: Take[] = [
  // t01: Enclosed Home Kitchen foreground sliced onions -> weeping Kadhir
  {name: 't01', why: '0.00s Home Kitchen 3/4 foreground DOF over real sliced onions onto Kadhir',
    keys: [S(0.00, [P.kitchenHookFG], 'CU', 22, 12, 42, {ecu: true, push: 1.12})]},

  // t02: Vibrant 3-ring 360° Tamil Town -> real tear glints into Gold Coin (`maya`)
  {name: 't02', why: '1.85s Busy multi-story Tamil town reveal onto crying Maya dropping real Gold Coin',
    keys: [
      S(1.85, [P.bazaarMayaTear], 'FS', 16, 10, 52),
      S(3.40, [P.bazaarMayaTear], 'MS', -12, 12, 48, {move: 'arc', dur: 1.55}),
    ]},

  // t03: Krishnan tilting clear glass water tumbler ("Nadichaa? Verum thanni!")
  {name: 't03', why: '3.45s Krishnan smirking and pouring water from clear tumbler onto road',
    keys: [
      S(3.45, [P.krishnanTumbler], 'MCU', -18, 6, 44),
      S(7.05, [P.krishnanTumbler], 'MCU', 12, 5, 42, {move: 'arc', dur: 3.60}),
    ]},

  // t04: Boy comforting hurt bandaged stray puppy cleanly
  {name: 't04', why: '7.20s Low eye-level arc crouching beside Sam comforting bandaged stray puppy',
    keys: [
      S(7.20, [P.puppyBoy], 'MS', 24, 8, 46),
      S(9.70, [P.puppyBoy], 'MS', -8, 10, 44, {move: 'arc', dur: 2.50}),
    ]},

  // t05: Glowing Gold Coin drops directly into Sam's upturned palm
  {name: 't05', why: '9.80s MCU framing teary-smiling Sam + gold coin landing into open palm',
    keys: [S(9.80, [P.puppyCoinPalm], 'MCU', 14, 9, 44, {push: 1.05})]},

  // t06: Inside Tamil Home Kitchen beside steaming brass biryani handi + counter
  {name: 't06', why: '11.00s Enclosed Home Kitchen beside biryani stove & onions as Kadhir schemes',
    keys: [
      S(11.00, [P.kitchenBiryani], 'MCU', 24, 10, 44),
      S(14.05, [P.kitchenBiryani], 'MCU', -10, 10, 42, {move: 'dolly', dur: 3.05}),
    ]},

  // t07: Tight kitchen comedy CU screaming Ayyoo with bright red irritated eyes
  {name: 't07', why: '14.15s Tight comedy push-in inside kitchen: Kadhir screaming Ayyoo!',
    keys: [S(14.15, [P.kitchenScreamCU], 'CU', 12, 8, 40, {ecu: true, push: 1.10})]},

  // t08: Elevated kitchen down-angle past empty bowl & sliced onions onto defeated Kadhir
  {name: 't08', why: '16.65s High-angle kitchen tilt over empty water bowl & onions onto sulking Kadhir',
    keys: [
      S(16.65, [P.kitchenFailHigh], 'MCU', 24, 20, 44),
      S(19.10, [P.kitchenFailHigh], 'MCU', 6, 15, 42, {move: 'dolly', dur: 2.45}),
    ]},

  // t09: Inside Enclosed Seva Clinic Waiting Room: tall Arjun reading Rx downward + seated tiny Meenu
  {name: 't09', why: '19.25s Seva Clinic interior establishing: seated tiny Meenu + taller Arjun reading Rx',
    keys: [
      S(19.25, [P.clinicEst], 'FS', -22, 8, 50),
      S(22.80, [P.clinicEst], 'FS', 8, 8, 46, {move: 'dolly', dur: 3.55}),
    ]},

  // t10: OTS past Kadhir onto Arjun reading Seva Clinic Rx tilted toward his eyes
  {name: 't10', why: '22.90s Tight Kollywood OTS over Kadhir onto taller Arjun looking down at Rx slip',
    keys: [S(22.90, [P.arjunFromKadhir], 'MCU', 34, 5, 42, {push: 1.06})]},

  // t11: Tight dry squeeze ECU on Arjun squeezing shut dry eyes
  {name: 't11', why: '26.70s Suffocating Eye ECU: Arjun squeezing dry eyes shut (0 drops)',
    keys: [S(26.70, [P.arjunSqueezeECU], 'ECU', 8, 4, 36, {ecu: true, push: 1.08})]},

  // t12: Reverse OTS past Arjun onto frustrated Kadhir shouting
  {name: 't12', why: '28.70s Reverse OTS past Arjun onto exasperated Kadhir asking Kal nenjamaa?',
    keys: [S(28.70, [P.kadhirFromArjun], 'MCU', -30, 4, 42, {push: 1.07})]},

  // t13: Shallow-DOF side-lit isolation on Arjun confessing
  {name: 't13', why: '30.70s Rembrandt-lit MCU isolating Arjun breaking down inside clinic waiting room',
    keys: [
      S(30.70, [P.arjunNegSpace], 'MCU', 14, 4, 42),
      S(33.95, [P.arjunNegSpace], 'CU', 2, 4, 38, {move: 'dolly', dur: 3.25}),
    ]},

  // t14: Cutaway onto little Meenu listening with huge sad eyes from clinic bench
  {name: 't14', why: '34.10s Listener reaction cutaway onto sick Meenu watching from bench',
    keys: [S(34.10, [P.meenuBenchReact], 'MCU', -10, 6, 40, {push: 1.06})]},

  // t15: Low-angle CU elevating Arjun's anguish ("marandhutten!")
  {name: 't15', why: '35.45s Low-angle eye CU looking up at anguished Arjun confessing',
    keys: [S(35.45, [P.arjunEyeLowCU], 'CU', 4, -3, 36, {ecu: true, push: 1.08})]},

  // t16: Meenu steps softly from bench and reaches UP to caress Arjun's cheek
  {name: 't16', why: '37.85s Gentle dolly follow as tiny Meenu approaches taller Arjun and touches his cheek',
    keys: [
      S(37.85, [P.meenuWalkCheek], 'MS', -14, 6, 46),
      S(41.10, [P.meenuWalkCheek], 'MCU', 8, 6, 42, {move: 'dolly', dur: 3.25}),
    ]},

  // t17: Intimate OTS over Arjun shoulder onto glowing teary-smiling Meenu
  {name: 't17', why: '41.25s Intimate OTS looking gently down at smiling Meenu comforting her brother',
    keys: [S(41.25, [P.meenuOverArjun], 'CU', 24, 8, 38, {ecu: true, push: 1.06})]},

  // t18: Warm golden-hour embrace inside clinic as Arjun kneels crying
  {name: 't18', why: '45.50s Golden sunset release inside clinic: Arjun kneels hugging little Meenu in tears',
    keys: [S(45.50, [P.siblingHugMS], 'MS', 8, 6, 44, {push: 1.08})]},

  // t19: Pullpush reveal as Gold Coins shower onto the clinic terrazzo floor!
  {name: 't19', why: '47.65s Pullpush reveal: shimmering 3D Gold Coins raining across clinic floor!',
    keys: [
      S(47.65, [P.coinRainMS], 'MS', -14, 12, 48),
      S(50.70, [P.coinRainMS], 'MS', 14, 7, 44, {move: 'pullpush', dur: 3.05, bump: 0.25}),
    ]},

  // t20: Corner Kadhir sniffling by water cooler as gold coin drops from his tear
  {name: 't20', why: '50.90s Corner clinic MCU: Kadhir sniffling as real Gold Coin glints down',
    keys: [
      S(50.90, [P.kadhirSniffle], 'MCU', -12, 6, 44),
      S(55.20, [P.kadhirSniffle], 'CU', 6, 6, 40, {move: 'dolly', dur: 4.30}),
    ]},

  // t21: Teary comedy grin CU ("Naan azhala, thoosu vizhundhuruchu!")
  {name: 't21', why: '55.40s Snappy comedy grin CU: Kadhir hiding tear laugh ("thoosu vizhundhuruchu!")',
    keys: [S(55.40, [P.kadhirThoosuCU], 'CU', 10, 4, 38, {ecu: true, push: 1.12})]},

  // t22: Golden-Hour 360° Tamil Town Reunion Loop (`57.60..63.00s`)
  {name: 't22', why: '57.60s Golden-hour rule-of-thirds town loop uniting Krishnan, Arjun, Meenu, Kadhir & Puppy',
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
