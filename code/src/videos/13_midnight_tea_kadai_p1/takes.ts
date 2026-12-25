// Midnight Tea Kadai Part 1 — Stage 2 audio-locked storyboard [T1]-[T12].
// Boundaries from measured ElevenLabs VO pauses (audio/timestamps_T1_T12.json); sequence = len(vo)+2.0s.
// FOV clamped 24-55, near clip/engine caveats in QA report. Subjects are literal pos: points.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {span} from '../../engine/core/clock';

export const PROPS: Props = {};

const D = (beat: string) => Math.max(1, span(beat)[1] - span(beat)[0]);
const A = (beat: string, f: number) => span(beat)[0] + D(beat) * f;
const S = (name: string, beat: string, f: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Parameters<typeof K>[6] = {}): Take =>
  ({name, why: `${beat} @${f}: ${name}`, keys: [K(A(beat, f), [sub], size, az, el, fov,
    {ease: 'ref', settle: [0.06, 0.28], push: 1.02, ...o})]});

const P = {
  lampHead:   'pos:-2.9,3.1,10.35,0.5',
  lampPole:   'pos:-2.9,1.6,10.35,1.2',
  stove:      'pos:-1.35,1.30,9.55,0.34',
  stoveGlass: 'pos:-1.05,1.18,9.60,0.42',
  stallWide:  'pos:0.0,1.25,8.6,1.6',
  doorway:    'pos:0.1,1.3,8.8,1.05',
  boiler:     'pos:0.75,1.35,9.5,0.55',
  pour:       'pos:-0.05,1.32,9.55,0.62',
  master:     'pos:0.15,1.45,8.9,0.80',
  masterFace: 'pos:0.15,1.55,8.92,0.42',
  ots:        'pos:-0.7,1.30,9.85,1.10',
  krish:      'pos:-1.15,1.25,10.05,0.75',
  watchCU:    'pos:-0.92,1.16,9.83,0.30',
  krishMid:   'pos:-2.4,1.20,10.0,1.0',
  hem:        'pos:2.05,0.35,9.2,0.55',
  ownerSide:  'pos:2.05,1.20,9.2,1.05',
  feetPath:   'pos:-3.0,0.45,9.9,0.7',
  gateMid:    'pos:-4.0,1.25,9.9,0.9',
  gate:       'pos:-4.8,1.45,9.9,1.7',
  key:        'pos:-4.17,0.30,8.25,0.62',
  note:       'pos:-4.50,0.06,9.75,0.45',
  noteCU:     'pos:-4.50,0.06,9.75,0.40',
};

export const TAKES: Take[] = [
  // [T1] hook: crash-zoom onto kettle flame -> snap to streetlight reflection
  S('t1_1','t1',0.00, P.stove,    'ECU',   4, 14, 28, {push: 1.35}),
  S('t1_2','t1',0.55, P.lampHead, 'CU',  -10, 18, 36, {push: 1.12}),

  // [T2] to the steaming kettle/stove over faint flame
  S('t2_1','t2',0.00, P.stove,      'CU', -12, 14, 32, {push: 1.22}),
  S('t2_2','t2',0.60, P.stoveGlass, 'CU',   8, 16, 36, {push: 1.12}),

  // [T3] lone tea stall wide, misty lane (setup narration)
  S('t3_1','t3',0.00, P.stallWide, 'WS',   6,  4, 55, {arc: 5, push: 1.10}),
  S('t3_2','t3',0.45, P.doorway,   'MS',  -8,  6, 44, {push: 1.16}),

  // [T4] Krishnan arrives (tracking, 50mm feel)
  S('t4_1','t4',0.00, P.krishMid, 'MS',  25,  8, 42, {arc: 12, push: 1.20}),
  S('t4_2','t4',0.55, P.krish,    'MS',  30, 10, 44, {arc: 8, push: 1.18}),

  // [T5] watch check: cut mid-wrist-lift to 85mm watch insert, hard stop (proven az35 family)
  S('t5_1','t5',0.00, P.watchCU, 'ECU', 35, 14, 28, {push: 1.20, settle: [0.04,0.2]}),
  S('t5_2','t5',0.60, P.krish,   'CU',  55, 12, 34, {push: 1.10}),

  // [T6] counter shadow + high-arc pour between tumblers
  S('t6_1','t6',0.00, P.boiler, 'MS', -16, 10, 40, {arc: 12, push: 1.12}),
  S('t6_2','t6',0.50, P.pour,   'CU',  10,  6, 34, {arc: -8, push: 1.22}),

  // [T7] slow creep-in on owner's face (whisper lines)
  S('t7_1','t7',0.00, P.masterFace, 'CU',  6, -8, 30, {push: 1.22}),
  S('t7_2','t7',0.55, P.ots,        'MS', -14,  6, 44, {push: 1.08}),

  // [T8] no-feet reveal: drop to veshti hem, whip back to shocked Krishnan
  S('t8_1','t8',0.00, P.hem,       'CU', -18,  2, 36, {push: 1.10}),
  S('t8_2','t8',0.45, P.ownerSide, 'MS', -24,  8, 44, {push: 1.10}),
  S('t8_3','t8',0.68, P.krish,     'CU', -30, 10, 36, {arc: 170, roll: -5, push: 1.12}),

  // [T9] panicked chase: front/side-3/4 tracking flying ahead, splash feet micro-cut, backward glance
  S('t9_1','t9',0.00, P.krishMid, 'MS', -35, 10, 44, {arc: 14, push: 1.22}),
  S('t9_2','t9',0.38, P.feetPath, 'CU',  25, 18, 36, {push: 1.18}),
  S('t9_3','t9',0.66, P.gateMid,  'MS', -35,  8, 42, {arc: -10, push: 1.20}),

  // [T10] space-time lock: gate impact, hard stop, slow push as the world freezes
  S('t10_1','t10',0.00, P.gate, 'MS', -35, 10, 42, {push: 1.06, settle: [0.03,0.15]}),
  S('t10_2','t10',0.55, P.gate, 'CU', -25, 12, 36, {push: 1.08}),

  // [T11] bush key glint/grab, gate rattle, note slides through the gap
  S('t11_1','t11',0.00, P.key,  'MS',  85, 20, 36, {push: 1.15}),
  S('t11_2','t11',0.50, P.note, 'MS', -15, 32, 38, {push: 1.12}),

  // [T12] 85mm push-in on the note (overlay texture, ~70% frame width), hold, fade to black
  S('t12_1','t12',0.00, P.noteCU, 'CU',  -8, 38, 24, {push: 1.28}),
  S('t12_2','t12',0.55, P.noteCU, 'CU',  -4, 40, 24, {push: 1.18}),
];

const T = (id: string) => { const row = TAKES.find((tk) => tk.name === id); if (!row) throw new Error('missing take ' + id); return row.keys[0].at; };
export const KICKS: Kick[] = [
  {t:T('t2_1')+0.3, a:0.08, z:0.10},
  {t:T('t5_1')+0.05, a:0.06, z:0.08},
  {t:T('t8_3')+0.05, a:0.09, z:0.11},
  {t:T('t10_1')+0.02, a:0.12, z:0.14},
];
export const WHIPS: Whip[] = [
  {t:T('t4_1'), s:1},
  {t:T('t8_3'), s:-1},
  {t:T('t9_2'), s:1},
  {t:T('t11_1'), s:-1},
];
export const FLASHES: Flash[] = [];
