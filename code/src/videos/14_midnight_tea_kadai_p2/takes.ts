// Midnight Tea Kadai Part 2 — Golden Hour Finale. Viral multi-beat takes, tight CU/ECU on every reveal.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {span} from '../../engine/core/clock';

export const PROPS: Props = {};

const D = (beat: string) => Math.max(1, span(beat)[1] - span(beat)[0]);
const A = (beat: string, f: number) => span(beat)[0] + D(beat) * f;
const S = (name: string, beat: string, f: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Parameters<typeof K>[6] = {}): Take =>
  ({name, why: `${beat} @${f}: ${name}`, keys: [K(A(beat, f), [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.04, ...o})]});

const P = {
  // Scene A — Tea Kadai / lane / shutter
  stallWide:  'pos:0.0,1.35,8.8,1.15',
  lampHead:   'pos:-2.9,3.04,8.06,0.46',
  temple:     'pos:-3.35,1.30,7.15,1.20',
  interior:   'pos:-3.35,1.25,6.55,1.05',
  krishRoad0: 'pos:-11.0,1.15,10.15,0.95',
  krishHead0: 'pos:-11.0,1.25,10.15,0.38',
  ghostFar:   'pos:-14.2,1.30,9.30,1.25',
  ghostMid:   'pos:-12.9,1.30,9.32,1.30',
  ghostTrail: 'pos:-7.6,1.30,9.42,0.95',
  ghostDie:   'pos:-6.2,1.25,9.30,1.35',
  roadTwo:    'pos:-12.6,1.20,9.72,2.05',
  roadTwo2:   'pos:-11.6,1.20,9.65,1.45',
  runE1:      'pos:-10.2,1.15,9.95,1.30',
  runE2:      'pos:-8.6,1.25,10.0,0.38',
  runE3:      'pos:-7.2,1.12,9.95,1.00',
  arrive:     'pos:-4.9,1.15,9.40,1.15',
  krishShut:  'pos:-3.55,1.15,8.55,0.95',
  krishShutHead: 'pos:-3.55,1.28,8.55,0.38',
  orbHand:    'pos:-3.42,1.80,8.08,0.44',
  key2:       'pos:-3.34,1.80,8.04,0.30',
  watchShut:  'pos:-3.19,1.08,8.68,0.34',
  // Scene B — forest gate
  gateUnlock: 'pos:-13.05,1.05,10.35,0.72',
  noteMS:     'pos:-13.15,0.35,9.75,0.55',
  noteECU:    'pos:-13.10,0.05,9.75,0.30',
  krishGateHead: 'pos:-12.80,1.25,9.02,0.38',
  watchGate:  'pos:-12.45,1.08,9.17,0.32',
  runW1:      'pos:-4.6,1.12,9.30,1.00',
  runW2:      'pos:-7.4,1.15,9.80,0.78',
  runW3:      'pos:-9.6,1.25,9.90,0.38',
  runW4:      'pos:-11.9,1.12,9.90,1.00',
  gateMS:     'pos:-13.35,1.25,10.65,1.00',
  padlocks:   'pos:-13.42,1.12,11.05,0.42',
  gateKick:   'pos:-13.40,1.20,10.70,1.15',
  gateOpen:   'pos:-13.60,1.25,10.20,1.20',
  // Golden hour outside gate
  dawnWS:     'pos:-14.85,1.25,10.10,1.45',
  dawnMS:     'pos:-15.0,1.15,10.10,1.00',
  dawnHead:   'pos:-15.25,1.25,10.10,0.38',
  watchDawn:  'pos:-14.88,1.08,10.20,0.32',
};

export const TAKES: Take[] = [
  // [T1] 0..16.64 WS tea kadai -> whip gate unlock -> note ECU -> watch 3:15 freeze
  S('t1_1','t1',0.00, P.stallWide,   'WS',  14,  5, 54, {arc: 10, push: 1.12}),
  S('t1_2','t1',0.16, P.lampHead,    'CU',  24, -4, 36, {push: 1.20}),
  S('t1_3','t1',0.235,P.gateUnlock,  'MS',  12, 13, 44, {push: 1.18}),
  S('t1_4','t1',0.42, P.noteMS,      'MS',  18, 30, 38, {push: 1.18}),
  S('t1_5','t1',0.53, P.noteECU,     'ECU',  8, 50, 27, {push: 1.22, ecu: true}),
  S('t1_6','t1',0.62, P.krishGateHead,'CU',  5,  6, 34, {push: 1.16}),
  S('t1_7','t1',0.66, P.watchGate,   'ECU', 60, 14, 26, {push: 1.32, ecu: true}),
  S('t1_8','t1',0.85, P.watchGate,   'CU',  52, 12, 32, {push: 1.15}),

  // [T2] 16.64..29.36 dragging sound -> look-to-freeze KovilNizhal
  S('t2_1','t2',0.00, P.roadTwo,     'FS', -10,  9, 54, {arc: 8, push: 1.10}),
  S('t2_2','t2',0.20, P.krishHead0,  'CU', -72,  6, 34, {push: 1.18}),
  S('t2_3','t2',0.34, P.ghostFar,    'MS',  -4, 12, 44, {push: 1.16}),
  S('t2_4','t2',0.48, P.krishHead0,  'CU', -78,  4, 30, {push: 1.22}),
  S('t2_5','t2',0.58, P.ghostMid,    'MS', -14,  7, 42, {push: 1.26}),
  S('t2_6','t2',0.70, P.krishHead0,  'CU', -70,  6, 30, {push: 1.22, roll: -3}),
  S('t2_7','t2',0.84, P.roadTwo2,    'MS', -38,  7, 44, {push: 1.14}),

  // [T3] 29.36..39.10 backward eye-locked sprint to shutter
  S('t3_1','t3',0.02, P.krishHead0,  'CU', -68,  6, 32, {push: 1.18}),
  S('t3_2','t3',0.18, P.runE1,       'MS', -52,  7, 42, {push: 1.16}),
  S('t3_3','t3',0.42, P.runE2,       'CU', -74,  5, 30, {push: 1.20}),
  S('t3_4','t3',0.60, P.runE3,       'MS', -48,  8, 42, {push: 1.16}),
  S('t3_5','t3',0.78, P.ghostTrail,  'MS',  -8, 10, 38, {push: 1.20}),
  S('t3_6','t3',0.90, P.arrive,      'MS', -42,  8, 44, {push: 1.14}),

  // [T4] 39.10..58.62 shutter open, golden orb, ghost dissolve, Key#2
  S('t4_1','t4',0.02, P.temple,      'MS',  12,  6, 44, {push: 1.14}),
  S('t4_2','t4',0.16, P.krishShut,   'MS',  28,  8, 42, {push: 1.16}),
  S('t4_3','t4',0.28, P.temple,      'MS',  18,  4, 40, {push: 1.22}),
  S('t4_4','t4',0.38, P.orbHand,     'CU',  24, 12, 30, {push: 1.30}),
  S('t4_5','t4',0.52, P.ghostDie,    'MS', -18,  7, 44, {push: 1.16}),
  S('t4_6','t4',0.63, P.interior,    'MS',   8,  6, 42, {push: 1.16}),
  S('t4_7','t4',0.74, P.key2,        'ECU', 20, 10, 27, {push: 1.28, ecu: true}),
  S('t4_8','t4',0.86, P.krishShutHead,'CU', 30,  6, 32, {push: 1.20}),

  // [T5] 58.62..67.78 watch dial cracks, Key#3 emerges
  S('t5_1','t5',0.04, P.watchShut,   'MS',  55, 12, 36, {push: 1.16}),
  S('t5_2','t5',0.20, P.watchShut,   'ECU', 62, 14, 26, {push: 1.32, ecu: true}),
  S('t5_3','t5',0.55, P.watchShut,   'ECU', 58, 16, 24, {push: 1.36, ecu: true}),
  S('t5_4','t5',0.82, P.krishShutHead,'CU', 34,  6, 30, {push: 1.20}),

  // [T6] 67.78..73.04 sprint back to gate, Tea Master lunges behind
  S('t6_1','t6',0.02, P.runW1,       'MS', -35,  7, 42, {push: 1.16}),
  S('t6_2','t6',0.30, P.runW2,       'MCU',-58,  6, 40, {push: 1.18}),
  S('t6_3','t6',0.58, P.runW3,       'CU', -72,  5, 30, {push: 1.20}),
  S('t6_4','t6',0.82, P.runW4,       'MS', -22, 14, 44, {push: 1.16}),

  // [T7] 73.04..77.18 unlock remaining padlocks, kick gate open
  S('t7_1','t7',0.04, P.gateMS,      'MS',  24, 12, 42, {push: 1.14}),
  S('t7_2','t7',0.28, P.padlocks,    'CU',  22,  6, 30, {push: 1.25}),
  S('t7_3','t7',0.52, P.padlocks,    'ECU',  4, 10, 26, {push: 1.30, ecu: true}),
  S('t7_4','t7',0.72, P.gateKick,    'MS', -58,  8, 44, {push: 1.18, roll: -3}),
  S('t7_5','t7',0.90, P.gateOpen,    'MS', -95,  6, 46, {push: 1.14}),

  // [T8] 77.18..83.46 GOLDEN HOUR escape (sunrise framed over forest valley)
  S('t8_1','t8',0.03, P.dawnWS,      'WS', -26,  5, 50, {arc: 8, push: 1.12}),
  S('t8_2','t8',0.38, P.dawnMS,      'MS', -18,  6, 44, {push: 1.14}),
  S('t8_3','t8',0.68, P.dawnHead,    'CU',  -8,  5, 32, {push: 1.16}),

  // [T9] 83.46..90.12 watch ticks 3:15 -> 3:16, captionless dawn hold
  S('t9_1','t9',0.04, P.dawnHead,    'CU',  -3,  5, 32, {push: 1.16}),
  S('t9_2','t9',0.30, P.watchDawn,   'MS',  58, 12, 34, {push: 1.18}),
  S('t9_3','t9',0.52, P.watchDawn,   'ECU', 65, 12, 26, {push: 1.32, ecu: true}),
  S('t9_4','t9',0.75, P.watchDawn,   'ECU', 60, 10, 25, {push: 1.20, ecu: true}),
];

const T = (id: string) => { const row = TAKES.find((tk) => tk.name === id); if (!row) throw new Error('missing take ' + id); return row.keys[0].at; };
export const KICKS: Kick[] = [
  {t:T('t1_3'), a:0.07, z:0.09},
  {t:T('t2_5'), a:0.08, z:0.10},
  {t:T('t2_6'), a:0.07, z:0.09},
  {t:T('t4_3'), a:0.09, z:0.11},
  {t:T('t5_3'), a:0.07, z:0.09},
  {t:T('t7_4'), a:0.11, z:0.13},
];
export const WHIPS: Whip[] = [
  {t:T('t1_3'), s:1},
  {t:T('t2_3'), s:-1},
  {t:T('t4_4'), s:-1},
  {t:T('t6_1'), s:1},
  {t:T('t8_1'), s:-1},
];
export const FLASHES: Flash[] = [];
