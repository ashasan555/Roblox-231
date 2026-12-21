// 08 SQUEAKY LOCKER (v1) — 53 snappy cuts with crash zoom-ins/outs, tight macro ECUs
// (12:00 clock, brass bell, yellow squeaky shoe, chalkboard, Locker #12, brass padlock LOCKED),
// ZERO backs-to-camera, and ALL 6 v6 framing lessons baked in from frame 0!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {CUTS} from './cuts';

export const PROPS: Props = {};

const T = (id: string) => {
  const row = CUTS.find((c) => c[1] === id);
  if (!row) throw new Error('missing cut ' + id);
  return row[0];
};

// Corridor geometry (self-contained 3D school hallway):
//   Floor:          y = 0, x in [-2.65, +2.65], z in [3.20, 14.20]
//   Left Lockers:   back x=-2.62, front x=-2.06, #12 center z=7.45, door hinge z=7.11, padlock [-2.00, 1.04, 7.72]
//   Right Wall:     x=+2.65; Chalkboard [+2.58, 1.48, 8.40] (faces -x); Classroom door [+2.60, 0, 5.45]
//   Back Wall:      z=3.20; Digital Clock [0, 2.48, 3.30]; Brass Bell [0.62, 2.38, 3.34]
//   Azimuths:       az=0 sits +z looking -z | az=+90 sits +x looking -x (lockers) | az=-90 sits -x looking +x (board) | az=180 sits -z looking +z
export const TAKES: Take[] = [
  // HOOK — corridor wide -> red 12:00 bell/clock -> scared hero front CU
  {name: 'hook_wide', why: 'moody midnight school corridor establishing', keys: [K(T('hook_wide'), ['pos:0.0,1.25,6.8,1.35'],  'WS',   6,  4, 62, {push: 1.24, settle: [0.10, 0.24]})]},
  {name: 'hook_bell', why: 'red 12:00 clock and ringing brass bell ECU', keys: [K(T('hook_bell'), ['pos:0.24,2.42,3.34,0.62'], 'CU',   4, -4, 46, {push: 1.28, settle: [0.12, 0.16], roll: 3.0})]},
  {name: 'hook_kid',  why: 'hero front CU shhh warning',                 keys: [K(T('hook_kid'),  ['pos:0.0,1.04,8.65,0.52'],  'CU',  12, -2, 36, {push: 1.28, settle: [0.10, 0.18]})]},

  // PRICE — tall dark shadow creeps -> chalkboard trap ECU -> shadow void head CU (y=1.70, r=0.64!)
  {name: 'price_walk',  why: 'dark shadow monitor gliding down hall',     keys: [K(T('price_walk'),  ['pos:0.45,1.25,5.95,0.92'], 'MS',   8,  2, 52, {push: 1.22, settle: [0.08, 0.22]})]},
  {name: 'price_board', why: 'chalkboard warning SILENCE ECU (full fit)',   keys: [K(T('price_board'), ['pos:2.56,1.48,8.40,0.92'], 'MS', -90,  1, 50, {push: 1.18, settle: [0.10, 0.18]})]},
  {name: 'price_cu',    why: 'shadow void-black head CU (headroom safe)',  keys: [K(T('price_cu'),    ['pos:0.45,1.72,5.85,0.64'], 'CU',   8, -4, 40, {push: 1.38, settle: [0.12, 0.16], roll: -3.2})]},

  // WORLD 1 — fluorescent tube flicker -> wall clock flips 12:00 -> bell rings wildly
  {name: 'world1_hall',  why: 'tubes flicker down corridor wide (inside)',  keys: [K(T('world1_hall'),  ['pos:0.0,1.45,6.8,0.92'],  'MS',   4, -4, 62, {push: 1.08, settle: [0.08, 0.22]})]},
  {name: 'world1_clock', why: 'digital wall clock flips 12:00 red ECU',   keys: [K(T('world1_clock'), ['pos:0.0,2.48,3.32,0.36'], 'CU',   0, -4, 36, {push: 1.34, settle: [0.10, 0.16]})]},
  {name: 'world1_bell',  why: 'brass school bell vibrating ECU',           keys: [K(T('world1_bell'),  ['pos:0.62,2.38,3.35,0.28'], 'ECU',  4, -2, 34, {push: 1.36, settle: [0.12, 0.14], roll: 3.2})]},

  // WORLD 2 — BRIGHT GOLDEN MORNING! corridor -> classmates shocked -> Kavi's bag behind chalkboard
  {name: 'world2_morn', why: 'bright morning school corridor wide (inside)', keys: [K(T('world2_morn'), ['pos:-0.15,1.18,7.6,0.88'], 'MS',   8,  5, 62, {push: 1.06, settle: [0.08, 0.22]})]},
  {name: 'world2_kids', why: 'maya and sam front shocked two-shot',        keys: [K(T('world2_kids'), ['pos:-0.45,1.04,8.65,0.68'],'MS',  16,  2, 48, {push: 1.24, settle: [0.08, 0.18]})]},
  {name: 'world2_bag',  why: 'MISSING KAVI chalkboard + bag ECU',          keys: [K(T('world2_bag'),  ['pos:2.42,1.20,8.40,0.62'], 'CU', -88,  4, 46, {push: 1.32, settle: [0.12, 0.16]})]},

  // WORLD 3 — silent corridor -> locker metal vents -> hero covering mouth shhh
  {name: 'world3_hall', why: 'pin-drop silence corridor (inside)',          keys: [K(T('world3_hall'), ['pos:0.0,1.25,7.2,0.90'],   'MS',   0,  4, 62, {push: 1.06, settle: [0.08, 0.22]})]},
  {name: 'world3_vent', why: 'steel locker #12 louver vents macro ECU',   keys: [K(T('world3_vent'), ['pos:-2.04,1.62,7.45,0.34'],'CU',  90,  0, 36, {push: 1.28, settle: [0.08, 0.18]})]},
  {name: 'world3_kid',  why: 'hero front CU covering mouth terrified',     keys: [K(T('world3_kid'),  ['pos:-0.15,1.04,8.85,0.48'],'CU',  14, -2, 36, {push: 1.30, settle: [0.10, 0.16]})]},

  // RULE — readable chalkboard SILENCE sign -> hero shaking head NO
  {name: 'rule_board', why: 'SILENCE 12:00 NO SOUND chalkboard (full fit)', keys: [K(T('rule_board'), ['pos:2.56,1.48,8.40,0.92'], 'MS', -90,  0, 50, {push: 1.18, settle: [0.10, 0.18]})]},
  {name: 'rule_kid',   why: 'hero front CU shaking head NO',               keys: [K(T('rule_kid'),   ['pos:0.0,1.04,8.65,0.52'],  'CU',  12, -2, 36, {push: 1.26, settle: [0.08, 0.20]})]},

  // ME — sheepish hero -> neon-yellow squeaky shoes ECU -> classmates laughing mocking
  {name: 'me_cu',    why: 'hero sheepish front CU headroom safe',          keys: [K(T('me_cu'),    ['pos:-0.10,1.06,8.75,0.54'],  'CU',  14, -2, 38, {push: 1.24, settle: [0.08, 0.20]})]},
  {name: 'me_shoes', why: 'bright yellow squeaky shoes + wave rings ECU',  keys: [K(T('me_shoes'), ['pos:-0.10,0.16,8.75,0.42'],  'CU',  12, 24, 38, {push: 1.38, settle: [0.12, 0.16]})]},
  {name: 'me_mock',  why: 'maya and leo laughing pointing FRONT',          keys: [K(T('me_mock'),  ['pos:0.25,1.08,8.25,0.72'],   'MS', -16,  2, 50, {push: 1.22, settle: [0.08, 0.18]})]},

  // PLANTED — Watchman uncle with torch -> tight warning CU (blind monitor!)
  {name: 'planted_ms', why: 'watchman uncle warning MS with torch',        keys: [K(T('planted_ms'), ['pos:0.20,1.22,8.10,0.68'],  'MS',  14,  2, 48, {push: 1.20, settle: [0.08, 0.20]})]},
  {name: 'planted_cu', why: 'watchman uncle tight serious warning CU',     keys: [K(T('planted_cu'), ['pos:0.20,1.32,8.10,0.48'],  'CU',  10, -2, 36, {push: 1.32, settle: [0.10, 0.18]})]},

  // ONEDAY — Friday night project wide -> clock flips 11:59 to 12:00 -> bell slam JUMP!
  {name: 'oneday_night', why: 'late Friday night corridor boys with bags',  keys: [K(T('oneday_night'), ['pos:0.10,1.16,8.50,0.95'], 'MS',   8,  4, 56, {push: 1.18, settle: [0.08, 0.20]})]},
  {name: 'oneday_clock', why: 'clock flips 11:59 to 12:00 red ECU',        keys: [K(T('oneday_clock'), ['pos:0.0,2.48,3.32,0.34'],  'CU',   0, -4, 34, {push: 1.40, settle: [0.12, 0.14], roll: -2.8})]},
  {name: 'oneday_jump',  why: 'bell slam both brothers JUMP front',        keys: [K(T('oneday_jump'),  ['pos:0.10,1.12,8.65,0.88'], 'MS',   8,  2, 56, {push: 1.32, settle: [0.14, 0.12], roll: 3.0})]},

  // BULLIES — classroom door slams -> leo teasing whisper two-shot -> kid glances at shoes
  {name: 'bullies_door',  why: 'classroom door slamming shut ECU',         keys: [K(T('bullies_door'),  ['pos:2.55,1.15,5.45,0.62'], 'MS', -84,  2, 48, {push: 1.30, settle: [0.12, 0.14]})]},
  {name: 'bullies_two',   why: 'front 3/4 two-shot both faces clear',      keys: [K(T('bullies_two'),   ['pos:0.10,1.08,8.55,0.72'], 'MS',  18,  2, 50, {push: 1.22, settle: [0.08, 0.18]})]},
  {name: 'bullies_shoes', why: 'nervous glance down at squeaky shoe ECU',  keys: [K(T('bullies_shoes'), ['pos:-0.35,0.16,8.55,0.40'],'CU',  16, 26, 38, {push: 1.34, settle: [0.10, 0.16]})]},

  // STEP — hero tiptoeing MS -> heel touches tile ECU -> SQUEAK burst + hero gasp!
  {name: 'step_tiptoe', why: 'hero tiptoeing past lockers MS',             keys: [K(T('step_tiptoe'), ['pos:-0.35,0.95,8.30,0.78'], 'MS',  24,  4, 52, {push: 1.20, settle: [0.08, 0.20]})]},
  {name: 'step_heel',   why: 'yellow heel touching tile macro ECU',        keys: [K(T('step_heel'),   ['pos:-0.35,0.14,8.25,0.34'], 'CU',  22, 24, 36, {push: 1.42, settle: [0.12, 0.12]})]},
  {name: 'step_gasp',   why: 'SQUEAK burst hero horrified gasp CU',        keys: [K(T('step_gasp'),   ['pos:-0.35,1.04,8.25,0.48'], 'CU',  16, -2, 36, {push: 1.38, settle: [0.14, 0.12], roll: -3.4})]},

  // MONITOR — door cracks open dark -> tall shadow steps out -> void head CU (y=1.72, r=0.64!)
  {name: 'monitor_door', why: 'classroom door cracking open (clear spill)', keys: [K(T('monitor_door'), ['pos:2.35,1.15,5.45,0.82'], 'MS', -76,  2, 54, {push: 1.24, settle: [0.10, 0.18]})]},
  {name: 'monitor_step', why: 'dark towering shadow stepping into rim',     keys: [K(T('monitor_step'), ['pos:1.15,1.22,5.85,0.88'], 'MS',   8,  0, 56, {push: 1.24, settle: [0.12, 0.16], roll: 3.5})]},
  {name: 'monitor_head', why: 'shadow void-black head ECU (cool rim)',     keys: [K(T('monitor_head'), ['pos:1.05,1.72,5.65,0.64'], 'CU',  14, -4, 40, {push: 1.44, settle: [0.14, 0.12]})]},

  // PANIC — brothers frozen statue -> shadow snaps toward shoes -> shoe shudder ECU
  {name: 'panic_freeze', why: 'both brothers frozen statue front MS',      keys: [K(T('panic_freeze'), ['pos:0.15,1.08,8.55,0.78'], 'MS',  10,  2, 50, {push: 1.24, settle: [0.08, 0.18]})]},
  {name: 'panic_turn',   why: 'shadow blank head locks onto sound',        keys: [K(T('panic_turn'),   ['pos:0.75,1.70,5.95,0.62'], 'CU',  12, -4, 40, {push: 1.40, settle: [0.12, 0.14], roll: -3.0})]},
  {name: 'panic_shoe',   why: 'yellow squeaky shoe shuddering ECU',        keys: [K(T('panic_shoe'),   ['pos:-0.35,0.16,8.25,0.36'],'CU',  20, 24, 36, {push: 1.38, settle: [0.12, 0.14]})]},

  // IDEA — hero eyes spark -> glance left at Locker 12 -> wide open dark cavity ECU
  {name: 'idea_cu',     why: 'hero lightbulb realization front CU',        keys: [K(T('idea_cu'),     ['pos:-0.35,1.06,8.25,0.50'],'CU',  18, -2, 36, {push: 1.30, settle: [0.10, 0.16]})]},
  {name: 'idea_look',   why: 'hero glancing straight at Locker #12',       keys: [K(T('idea_look'),   ['pos:-1.05,1.08,7.95,0.78'],'MS',  32,  2, 52, {push: 1.20, settle: [0.08, 0.18]})]},
  {name: 'idea_locker', why: 'empty open Locker #12 dark cavity ECU',      keys: [K(T('idea_locker'), ['pos:-2.12,1.06,7.45,0.64'],'MS',  86,  2, 48, {push: 1.34, settle: [0.10, 0.16]})]},

  // KICK — hero yanks shoe off -> kick windup -> flying yellow shoe arcs into Locker #12!
  {name: 'kick_unlace', why: 'hero crouched pulling off yellow shoe',      keys: [K(T('kick_unlace'), ['pos:-0.45,0.62,8.10,0.60'],'MS',  24,  8, 46, {push: 1.28, settle: [0.10, 0.16]})]},
  {name: 'kick_swing',  why: 'hero dynamic kick swing straight at locker', keys: [K(T('kick_swing'),  ['pos:-0.55,0.92,7.95,0.74'],'MS',  22,  2, 52, {push: 1.34, settle: [0.12, 0.12], roll: 3.4})]},
  {name: 'kick_fly',    why: 'yellow shoe arcing into Locker #12 SQUEAK',  keys: [K(T('kick_fly'),    ['pos:-1.45,0.75,7.60,0.66'],'MS',  64,  6, 52, {push: 1.32, settle: [0.12, 0.14]})]},

  // TRAP — shadow sprints into Locker 12 -> door SLAM -> MACRO brass padlock -> LOCKED tag!
  // Hero positioned ASIDE at z=8.45 so camera has 100% unobstructed view of brass padlock!
  {name: 'trap_chase',  why: 'shadow lunging straight inside Locker #12',  keys: [K(T('trap_chase'),  ['pos:-1.20,1.22,7.40,0.86'],'MS',  58,  2, 54, {push: 1.36, settle: [0.12, 0.14], roll: -3.2})]},
  {name: 'trap_slam',   why: 'hero aside slamming Locker #12 steel door',  keys: [K(T('trap_slam'),   ['pos:-1.75,1.10,7.75,0.74'],'MS',  68,  2, 50, {push: 1.40, settle: [0.14, 0.10]})]},
  {name: 'trap_latch',  why: 'MACRO ECU hand snapping brass padlock shut', keys: [K(T('trap_latch'),  ['pos:-1.98,1.06,7.70,0.34'],'CU',  90,  2, 38, {push: 1.30, settle: [0.12, 0.14]})]},
  {name: 'trap_locked', why: 'MACRO ECU gleaming padlock LOCKED badge',    keys: [K(T('trap_locked'), ['pos:-1.98,1.06,7.70,0.30'],'CU',  86,  2, 36, {push: 1.28, settle: [0.12, 0.12], roll: 2.8})]},

  // TWIST — dead silence wide -> Locker 12 bangs violently -> leo stunned -> hero smirk + SQUEAK!
  {name: 'twist_wide',  why: 'dead silence corridor relief (inside)',      keys: [K(T('twist_wide'),  ['pos:-0.35,1.12,7.80,0.88'],'MS',  14,  4, 60, {push: 1.08, settle: [0.08, 0.22]})]},
  {name: 'twist_bang',  why: 'Locker #12 rattling wildly from inside!',    keys: [K(T('twist_bang'),  ['pos:-2.02,1.15,7.45,0.56'],'MS',  86,  2, 46, {push: 1.38, settle: [0.14, 0.12], roll: -3.6})]},
  {name: 'twist_leo',   why: 'leo FRONT jaw-drop hands on head CU',        keys: [K(T('twist_leo'),   ['pos:0.75,1.14,8.65,0.52'], 'CU', -16, -2, 38, {push: 1.28, settle: [0.10, 0.16]})]},
  {name: 'twist_smirk', why: 'hero triumphant smirk holding other shoe',   keys: [K(T('twist_smirk'), ['pos:-0.55,1.02,8.45,0.52'],'CU',  18, -2, 36, {push: 1.34, settle: [0.12, 0.14]})]},

  // CALLBACK — cool hero warning -> slam zoom onto rattling Locker #12 + glowing LOCKED padlock!
  {name: 'cb_kid',    why: 'hero cool triumphant final rule CU',          keys: [K(T('cb_kid'),    ['pos:-0.55,1.04,8.45,0.50'],'CU',  14, -2, 36, {push: 1.26, settle: [0.10, 0.16]})]},
  {name: 'cb_locker', why: 'slam zoom rattling Locker #12 LOCKED padlock', keys: [K(T('cb_locker'), ['pos:-1.98,1.10,7.58,0.48'],'MS',  84,  2, 42, {push: 1.44, settle: [0.14, 0.12], roll: 3.4})]},
];

export const KICKS: Kick[] = [
  {t: T('hook_bell') + 0.04, a: 0.08, z: 0.10},
  {t: T('world1_bell') + 0.04, a: 0.10, z: 0.12},
  {t: T('oneday_jump') + 0.06, a: 0.12, z: 0.14},
  {t: T('bullies_door') + 0.04, a: 0.09, z: 0.11},
  {t: T('step_gasp') + 0.04, a: 0.10, z: 0.12},
  {t: T('monitor_step') + 0.04, a: 0.10, z: 0.12},
  {t: T('kick_swing') + 0.08, a: 0.10, z: 0.12},
  {t: T('kick_fly') + 0.18, a: 0.08, z: 0.10},
  {t: T('trap_slam') + 0.08, a: 0.14, z: 0.18},
  {t: T('trap_latch') + 0.14, a: 0.09, z: 0.12},
  {t: T('twist_bang') + 0.06, a: 0.12, z: 0.15},
  {t: T('twist_bang') + 0.45, a: 0.11, z: 0.13},
  {t: T('cb_locker') + 0.06, a: 0.10, z: 0.13},
];

export const WHIPS: Whip[] = [
  {t: T('hook_bell'), d: 0.20, dir: 1},
  {t: T('monitor_step'), d: 0.22, dir: -1},
  {t: T('kick_fly'), d: 0.18, dir: -1},
  {t: T('trap_slam'), d: 0.18, dir: 1},
  {t: T('cb_locker'), d: 0.18, dir: -1},
];

export const FLASHES: Flash[] = [
  {t: T('oneday_clock'), a: 0.55},
  {t: T('oneday_jump'), a: 0.70},
  {t: T('step_gasp'), a: 0.50},
  {t: T('monitor_head'), a: 0.65},
  {t: T('trap_slam') + 0.06, a: 0.65},
  {t: T('trap_locked'), a: 0.45},
  {t: T('twist_bang'), a: 0.55},
];
