// 07 CURRENT CUT KNOCK (v6) — 52 fast-paced cuts with crash zoom-ins/outs, tight macro ECUs
// (latch, handle, doorbell, TV blank, fan, warning sign, slippers, mud trail), ZERO backs-to-camera!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {CUTS} from './cuts';

export const PROPS: Props = {};

const T = (id: string) => {
  const row = CUTS.find((c) => c[1] === id);
  if (!row) throw new Error('missing cut ' + id);
  return row[0];
};

// Coordinate reference (Bedroom ROOM_P = [0, 0, 9]):
//   Room bounds: x in [-2.6, 2.6], z in [6.8, 12.8], y in [0, 2.9]
//   FrontDoor:   center [0.52, 0, 6.98] (faces +z into room)
//   Door sign:   [0.52, 1.40, 7.10]
//   Doorbell:    [-0.14, 1.24, 7.05]
//   Latch/handle:[0.82, 0.98, 7.12]
//   Retro TV:    [-1.68, 0.98, 8.75] (faces +x toward center)
//   Ceiling Fan: [0.0, 2.52, 9.15]
//   Table edge:  [-0.95, 0.45, 9.25]
//   Slippers/mud:[0.52, 0.05, 7.45..9.0]
// Camera rule: az = 0 means camera sits on +z looking -z (sees +z front faces!).
//   az = 180 means camera sits on -z (door side) looking +z (sees brothers' FACES facing door!).
export const TAKES: Take[] = [
  // HOOK (0.00 - 3.57): storm wide -> readable red X door ECU -> scared kid front CU crash-zoom
  {name: 'hook_wide', why: 'storm street establishing',            keys: [K(T('hook_wide'),     ['pos:-0.2,1.1,7.8,2.2'],     'WS',  14,  8, 62, {push: 1.22, settle: [0.10, 0.25]})]},
  {name: 'hook_door', why: 'tight readable DO NOT OPEN door',     keys: [K(T('hook_door'),     ['pos:0.52,1.38,7.12,0.42'],  'CU',  -6,  2, 36, {push: 1.32, settle: [0.12, 0.18]})]},
  {name: 'hook_kid',  why: 'kid front CU pointing warning',       keys: [K(T('hook_kid'),      ['pos:-0.55,1.02,8.1,0.46'],  'CU',  16, -4, 36, {push: 1.28, settle: [0.10, 0.20]})]},

  // PRICE (3.57 - 6.64): dark faceless shadow creeps low -> blank head ECU
  {name: 'price_walk', why: 'dark shadow creeping under lamp',    keys: [K(T('price_walk'),    ['pos:1.45,1.15,10.5,1.05'],  'MS', 172, -6, 46, {push: 1.26, settle: [0.08, 0.22]})]},
  {name: 'price_cu',   why: 'faceless void head crash zoom',      keys: [K(T('price_cu'),      ['pos:1.45,1.52,10.1,0.42'],  'CU', 178, -6, 34, {push: 1.40, settle: [0.12, 0.18], roll: -3.0})]},

  // WORLD 1 (6.64 - 11.13): street lights dim -> TV snaps blank -> ceiling fan slows UP
  {name: 'world1_street', why: 'streetlights snap off zoom-out',  keys: [K(T('world1_street'), ['pos:0.0,1.4,8.6,2.4'],      'WS',   8,  6, 62, {push: 0.80, settle: [0.08, 0.22]})]},
  {name: 'world1_tv',     why: 'TV screen turns pitch blank ECU', keys: [K(T('world1_tv'),     ['pos:-1.62,0.92,8.75,0.42'], 'CU',  88,  2, 38, {push: 1.28, settle: [0.10, 0.18]})]},
  {name: 'world1_fan',    why: 'ceiling fan slowing overhead',    keys: [K(T('world1_fan'),    ['pos:0.0,2.42,9.15,0.68'],   'MS',   0, -14, 58, {push: 1.24, settle: [0.08, 0.20]})]},

  // WORLD 2 (11.13 - 16.02): BRIGHT MORNING porch -> kids shocked -> oversized slippers ECU
  {name: 'world2_morn',     why: 'bright morning porch wide',     keys: [K(T('world2_morn'),     ['pos:-0.6,1.15,7.6,2.0'],  'WS',  14,  8, 62, {push: 0.84, settle: [0.08, 0.22]})]},
  {name: 'world2_kids',     why: 'maya & sam front shocked',      keys: [K(T('world2_kids'),     ['pos:-1.55,1.02,8.3,0.62'],'MS',  22,  2, 46, {push: 1.22, settle: [0.08, 0.20]})]},
  {name: 'world2_slippers', why: 'uncle slippers ECU on mat',     keys: [K(T('world2_slippers'), ['pos:-0.85,0.12,7.55,0.46'],'CU',   8, 32, 38, {push: 1.38, settle: [0.12, 0.18]})]},

  // WORLD 3 (16.02 - 22.00): dead doorbell ECU -> rattling door -> knock #1 crash -> knock #2 latch -> kid cover ears!
  {name: 'world3_bell', why: 'dead doorbell button ECU',          keys: [K(T('world3_bell'), ['pos:-0.14,1.24,7.06,0.28'],   'CU',  -8,  2, 35, {push: 1.28, settle: [0.08, 0.18]})]},
  {name: 'world3_door', why: 'wooden door ominous pull-in',       keys: [K(T('world3_door'), ['pos:0.52,1.18,7.12,0.58'],    'MS',  -6,  2, 48, {push: 1.18, settle: [0.08, 0.20]})]},
  {name: 'world3_k1',   why: 'KNOCK 1 door slam zoom',            keys: [K(T('world3_k1'),   ['pos:0.52,1.22,7.12,0.50'],    'CU',  -4,  2, 40, {push: 1.36, settle: [0.14, 0.12], roll: 3.2})]},
  {name: 'world3_k2',   why: 'KNOCK 2 handle rattling ECU',       keys: [K(T('world3_k2'),   ['pos:0.82,0.96,7.12,0.26'],    'CU',  -8,  2, 35, {push: 1.36, settle: [0.14, 0.10]})]},
  {name: 'world3_kid',  why: 'KNOCK 3 kid front covering ears',   keys: [K(T('world3_kid'),  ['pos:-0.35,0.98,9.85,0.38'],   'CU', 172, -2, 38, {push: 1.30, settle: [0.12, 0.15]})]},

  // RULE (22.00 - 26.12): readable DO NOT OPEN sign ECU -> kid shaking head NO front CU
  {name: 'rule_sign', why: 'readable DO NOT OPEN sign ECU',       keys: [K(T('rule_sign'), ['pos:0.52,1.40,7.12,0.34'],      'CU',  -4,  0, 34, {push: 1.34, settle: [0.10, 0.18]})]},
  {name: 'rule_kid',  why: 'kid front CU shaking head NO',        keys: [K(T('rule_kid'),  ['pos:-0.25,1.00,8.75,0.44'],     'CU',  16, -2, 36, {push: 1.24, settle: [0.08, 0.20]})]},

  // ME (26.12 - 31.31): hero holding real 3D torch -> peeking by table -> torch beam on door gap ECU
  {name: 'me_cu',    why: 'hero front CU with glowing torch',     keys: [K(T('me_cu'),    ['pos:-0.10,1.02,8.95,0.52'],      'CU',  20, -2, 38, {push: 1.24, settle: [0.08, 0.22]})]},
  {name: 'me_table', why: 'hero crouched beside table edge',      keys: [K(T('me_table'), ['pos:-0.55,0.72,9.25,0.62'],      'MS',  28,  6, 48, {push: 1.22, settle: [0.08, 0.22]})]},
  {name: 'me_gap',   why: 'torch beam sweeping door gap ECU',     keys: [K(T('me_gap'),   ['pos:0.52,0.16,7.15,0.48'],       'CU',  -6, 18, 40, {push: 1.28, settle: [0.08, 0.20]})]},

  // PLANTED (31.31 - 36.45): Amma lip-synced front MS -> tight serious warning CU
  {name: 'planted_ms', why: 'amma warning in kitchen MS',         keys: [K(T('planted_ms'), ['pos:0.0,1.22,9.15,0.46'],       'MS',  12,  4, 48, {push: 1.18, settle: [0.06, 0.20]})]},
  {name: 'planted_cu', why: 'amma tight floor warning CU',        keys: [K(T('planted_cu'), ['pos:0.0,1.24,9.15,0.34'],       'CU',   8,  0, 35, {push: 1.30, settle: [0.10, 0.18]})]},

  // ONEDAY (36.45 - 41.33): stormy midnight room -> power cut JUMP both front -> fan stops dead
  {name: 'oneday_storm', why: 'midnight window storm establishing', keys: [K(T('oneday_storm'), ['pos:-0.35,1.28,7.9,0.68'],   'MS',  10,  4, 58, {push: 1.20, settle: [0.08, 0.20]})]},
  {name: 'oneday_jump',  why: 'power cut jump both FRONT faces',    keys: [K(T('oneday_jump'),  ['pos:0.10,1.08,9.15,0.62'],   'MS',  -6,  0, 56, {push: 1.28, settle: [0.14, 0.14], roll: -2.8})]},
  {name: 'oneday_fan',   why: 'ceiling fan stops dead ECU',         keys: [K(T('oneday_fan'),   ['pos:0.0,2.45,9.15,0.58'],    'CU',   4, -14, 48, {push: 1.30, settle: [0.10, 0.18]})]},

  // KNOCK (41.33 - 47.59): pitch-dark brothers FRONT -> handle rattle ECU -> knock1 -> kid trembling -> leo smirk!
  {name: 'knock_dark',   why: 'brothers FRONT spin toward door',    keys: [K(T('knock_dark'),   ['pos:0.10,1.04,8.95,0.56'],   'MS',  -8, -2, 52, {push: 1.20, settle: [0.08, 0.18]})]},
  {name: 'knock_handle', why: 'brass handle rattling ECU',          keys: [K(T('knock_handle'), ['pos:0.82,0.96,7.12,0.26'],   'CU',  -8,  2, 35, {push: 1.34, settle: [0.12, 0.14]})]},
  {name: 'knock_k1',     why: 'KNOCK 1 door frame shudder crash',   keys: [K(T('knock_k1'),     ['pos:0.52,1.18,7.12,0.50'],   'CU',  -6,  2, 40, {push: 1.40, settle: [0.14, 0.12], roll: 3.4})]},
  {name: 'knock_kid',    why: 'kid FRONT trembling terrified CU',   keys: [K(T('knock_kid'),    ['pos:-0.32,0.98,8.85,0.40'],  'CU',  18, -4, 35, {push: 1.32, settle: [0.10, 0.14]})]},
  {name: 'knock_leo',    why: 'leo FRONT curious smirk CU',         keys: [K(T('knock_leo'),    ['pos:0.46,1.12,8.65,0.40'],   'CU', -18, -2, 35, {push: 1.24, settle: [0.08, 0.16]})]},

  // DADVOICE (47.59 - 53.23): blue light door crack -> leo FRONT walking smiling -> kid FRONT begging!
  {name: 'dad_crack', why: 'door crack vibrating blue light',      keys: [K(T('dad_crack'), ['pos:0.52,0.95,7.12,0.46'],      'MS',  -8,  4, 46, {push: 1.22, settle: [0.08, 0.18]})]},
  {name: 'dad_leo',   why: 'leo FRONT walking smiling (no back!)',  keys: [K(T('dad_leo'),   ['pos:0.35,1.12,9.85,0.38'],      'CU', 165, -2, 38, {push: 1.26, settle: [0.08, 0.18]})]},
  {name: 'dad_kid',   why: 'kid FRONT reaching out terrified',      keys: [K(T('dad_kid'),   ['pos:-0.35,0.98,9.85,0.38'],     'CU', 162, -2, 38, {push: 1.30, settle: [0.10, 0.16]})]},

  // ARGUE (53.23 - 58.43): side-profile two-shot (BOTH FACES!) -> hand reaching latch ECU -> kid pleading CU
  {name: 'argue_two',   why: 'side-profile two-shot both faces',    keys: [K(T('argue_two'),   ['pos:0.35,1.02,8.75,0.46'],    'MS', -68,  2, 56, {push: 1.18, settle: [0.08, 0.18]})]},
  {name: 'argue_latch', why: 'TIGHT ECU hand reaching brass latch', keys: [K(T('argue_latch'), ['pos:0.80,0.98,7.14,0.26'],    'CU', -42,  2, 35, {push: 1.42, settle: [0.12, 0.14]})]},
  {name: 'argue_kid',   why: 'kid FRONT shouting warning CU',       keys: [K(T('argue_kid'),   ['pos:-0.25,0.98,9.75,0.36'],   'CU', 172, -2, 38, {push: 1.34, settle: [0.10, 0.15]})]},

  // OPEN (58.43 - 62.76): MACRO ECU latch sliding open -> door swinging into rain -> kid FRONT recoil!
  {name: 'open_latch', why: 'MACRO ECU latch bolt sliding open!',   keys: [K(T('open_latch'), ['pos:0.82,0.98,7.12,0.22'],     'ECU', -12,  2, 34, {push: 1.42, settle: [0.12, 0.14]})]},
  {name: 'open_swing', why: 'door swinging open stormy rain',       keys: [K(T('open_swing'), ['pos:0.52,1.15,7.32,0.58'],     'MS',  -18,  4, 50, {push: 1.24, settle: [0.10, 0.18]})]},
  {name: 'open_kid',   why: 'kid FRONT recoiling in panic CU',      keys: [K(T('open_kid'),   ['pos:-0.32,0.98,9.85,0.38'],    'CU', 172, -2, 38, {push: 1.34, settle: [0.12, 0.14], roll: -3.2})]},

  // EMPTY (62.76 - 69.62): wide empty porch zoom-out -> leo FRONT laughing/shrugging -> kid FRONT nervous!
  {name: 'empty_wide', why: 'empty porch rain zoom-out',            keys: [K(T('empty_wide'), ['pos:0.0,1.05,7.75,1.85'],      'WS',  14,  8, 62, {push: 0.78, settle: [0.08, 0.22]})]},
  {name: 'empty_leo',  why: 'leo FRONT laughing shrugging CU',      keys: [K(T('empty_leo'),  ['pos:0.15,1.15,7.95,0.44'],     'CU', -10, -2, 36, {push: 1.22, settle: [0.08, 0.18]})]},
  {name: 'empty_kid',  why: 'kid FRONT uneasy looking down CU',     keys: [K(T('empty_kid'),  ['pos:-0.65,0.96,7.95,0.42'],    'CU',  16, -2, 36, {push: 1.26, settle: [0.08, 0.18]})]},

  // FOOT (69.62 - 73.98): hero FRONT trembling torch -> floor ECU beam sweeping wet wood
  {name: 'foot_hand',  why: 'hero FRONT shaking glowing torch',     keys: [K(T('foot_hand'),  ['pos:-0.15,0.98,8.55,0.44'],    'CU',  22,  0, 38, {push: 1.28, settle: [0.08, 0.18]})]},
  {name: 'foot_floor', why: 'torch beam sweeping wet floor ECU',    keys: [K(T('foot_floor'), ['pos:0.52,0.12,7.65,0.48'],     'CU',  -8, 30, 40, {push: 1.32, settle: [0.10, 0.18]})]},

  // TWIST (73.98 - 83.49): slippers ECU -> trail ECU -> brothers shocked FRONT -> dark shadow reveal -> blank face ECU!
  {name: 'twist_slippers', why: 'wet muddy slippers facing INWARD', keys: [K(T('twist_slippers'), ['pos:0.52,0.10,7.52,0.38'], 'CU',  -6, 32, 36, {push: 1.40, settle: [0.12, 0.16]})]},
  {name: 'twist_trail',    why: 'wet footprints leading behind leo', keys: [K(T('twist_trail'),    ['pos:0.52,0.14,8.25,0.58'], 'MS', -16, 26, 48, {push: 1.24, settle: [0.08, 0.18]})]},
  {name: 'twist_faces',    why: 'brothers FRONT horror gasp CU',     keys: [K(T('twist_faces'),    ['pos:0.0,1.06,8.75,0.56'],  'MS',  -6, -2, 48, {push: 1.32, settle: [0.12, 0.14]})]},
  {name: 'twist_reveal',   why: 'dark towering shadow Dutch tilt!',  keys: [K(T('twist_reveal'),   ['pos:0.52,1.25,8.25,0.62'], 'MS', -14, -8, 52, {push: 1.36, settle: [0.14, 0.12], roll: 4.5})]},
  {name: 'twist_face',     why: 'shadow void-black blank head ECU',  keys: [K(T('twist_face'),     ['pos:0.88,1.58,8.05,0.34'], 'ECU', -10, -8, 34, {push: 1.46, settle: [0.14, 0.12], roll: -3.5})]},

  // CALLBACK (83.49 - 88.58): tight CU kid terrified whisper -> slam zoom past shoulder to looming shadow!
  {name: 'cb_kid',    why: 'kid FRONT terrified whisper ECU',       keys: [K(T('cb_kid'),    ['pos:-0.25,1.00,8.95,0.38'],     'CU',  12, -2, 35, {push: 1.30, settle: [0.10, 0.16]})]},
  {name: 'cb_shadow', why: 'slam zoom looming dark shadow + trail', keys: [K(T('cb_shadow'), ['pos:0.35,1.20,8.62,0.56'],      'MS',  -14, -4, 46, {push: 1.42, settle: [0.14, 0.12], roll: 3.8})]},
];

export const KICKS: Kick[] = [
  {t: T('world3_k1') + 0.04, a: 0.11, z: 0.14},
  {t: T('world3_k2') + 0.04, a: 0.09, z: 0.12},
  {t: T('world3_kid') + 0.04, a: 0.07, z: 0.09},
  {t: T('oneday_jump') + 0.08, a: 0.10, z: 0.12},
  {t: T('knock_k1') + 0.04, a: 0.12, z: 0.15},
  {t: T('knock_kid') + 0.04, a: 0.08, z: 0.10},
  {t: T('knock_leo') + 0.04, a: 0.08, z: 0.10},
  {t: T('twist_reveal') + 0.06, a: 0.14, z: 0.17},
  {t: T('twist_face') + 0.05, a: 0.12, z: 0.15},
  {t: T('cb_shadow') + 0.08, a: 0.11, z: 0.13},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
