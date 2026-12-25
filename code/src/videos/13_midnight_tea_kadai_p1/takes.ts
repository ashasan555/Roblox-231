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
    {ease: 'ref' as any, settle: [0.06, 0.28], push: 1.02, ...o})]});

const P = {
  lampHead:   'pos:-2.9,3.15,10.35,0.5',
  stove:      'pos:-1.35,1.26,9.55,0.34',
  stoveGlass: 'pos:-0.85,1.24,9.62,0.42',
  stallWide:  'pos:0.0,1.35,8.8,1.05',
  temple:     'pos:-3.35,1.25,7.15,0.95',
  boiler:     'pos:0.85,1.38,9.55,0.55',
  pour:       'pos:-0.05,1.32,9.55,0.62',
  masterFace: 'pos:0.15,1.56,8.92,0.40',
  ots:        'pos:-0.65,1.35,9.75,1.05',
  krishMid:   'pos:-2.25,1.12,10.05,0.90',
  krishHead:  'pos:-1.15,1.25,10.05,0.36',
  watchCU:    'pos:-0.98,1.14,9.75,0.28',
  hem:        'pos:2.05,0.28,9.2,0.46',
  ownerSide:  'pos:2.05,1.05,9.2,0.86',
  krishJump:  'pos:-1.45,1.24,10.40,0.42',
  krishRun1:  'pos:-1.60,1.15,10.02,0.72',
  krishRun2:  'pos:-2.75,1.20,9.95,0.52',
  krishRun3:  'pos:-4.05,1.15,9.88,0.68',
  gateImpact: 'pos:-4.35,1.15,9.85,0.62',
  krishGateCU:'pos:-4.31,1.24,9.85,0.36',
  key:        'pos:-4.45,0.18,9.35,0.34',
  note:       'pos:-4.45,0.06,9.75,0.42',
  noteCU:     'pos:-4.40,0.03,9.75,0.28',
};

export const TAKES: Take[] = [
  // [T1] hook: steaming tea kettle over burner -> snap to streetlight reflection
  S('t1_1','t1',0.00, P.stove,    'CU',  18, 14, 30, {push: 1.25}),
  S('t1_2','t1',0.55, P.lampHead, 'CU',  16, -8, 36, {push: 1.12}),

  // [T2] kettle simmering + tea glasses on wet counter
  S('t2_1','t2',0.00, P.stove,      'CU', -16, 12, 30, {push: 1.20}),
  S('t2_2','t2',0.60, P.stoveGlass, 'CU',  10, 14, 34, {push: 1.12}),

  // [T3] lone tea stall wide + illuminated temple shutter alley (setup narration)
  S('t3_1','t3',0.00, P.stallWide, 'WS',   8,  4, 56, {arc: 5, push: 1.08}),
  S('t3_2','t3',0.45, P.temple,    'MS',  12,  5, 46, {push: 1.14}),

  // [T4] Krishnan runs in front-3/4 tracking across street
  S('t4_1','t4',0.00, P.krishMid,  'MS',  46,  8, 44, {arc: 10, push: 1.16}),
  S('t4_2','t4',0.55, P.krishHead, 'CU',  58,  8, 40, {arc: 8, push: 1.14}),

  // [T5] watch check: 3:14 wrist dial -> worried face snap
  S('t5_1','t5',0.00, P.watchCU,   'CU',  78, 16, 28, {push: 1.18, settle: [0.04,0.2]}),
  S('t5_2','t5',0.60, P.krishHead, 'CU',  82,  8, 36, {push: 1.10}),

  // [T6] brass boiler + high-arc tea pour between tumblers
  S('t6_1','t6',0.00, P.boiler, 'MS', -14,  8, 40, {arc: 10, push: 1.12}),
  S('t6_2','t6',0.50, P.pour,   'CU',  12,  6, 34, {arc: -8, push: 1.20}),

  // [T7] slow creep-in on owner's face (whisper lines)
  S('t7_1','t7',0.00, P.masterFace, 'CU',  6, -4, 30, {push: 1.20}),
  S('t7_2','t7',0.55, P.ots,        'MS', -14,  6, 44, {push: 1.08}),

  // [T8] no-feet reveal: hovering veshti hem & air gap -> ghostly owner MS -> front-3/4 shocked Krishnan jump
  S('t8_1','t8',0.00, P.hem,       'CU', -18,  4, 34, {push: 1.10}),
  S('t8_2','t8',0.45, P.ownerSide, 'MS', -32,  8, 42, {push: 1.10}),
  S('t8_3','t8',0.68, P.krishJump, 'CU',  62,  8, 36, {arc: 12, roll: -4, push: 1.14}),

  // [T9] panicked chase: front-3/4 leading sprint + mid-sprint backward terror glance
  S('t9_1','t9',0.00, P.krishRun1, 'MS', -46,  8, 44, {arc: 10, push: 1.16}),
  S('t9_2','t9',0.38, P.krishRun2, 'CU', -48, 10, 40, {push: 1.14}),
  S('t9_3','t9',0.66, P.krishRun3, 'MS', -14,  8, 42, {arc: -6, push: 1.18}),

  // [T10] space-time lock: gate impact MS -> through-the-bars frozen shock CU
  S('t10_1','t10',0.00, P.gateImpact,  'MS', -10,  8, 46, {push: 1.06, settle: [0.03,0.15]}),
  S('t10_2','t10',0.55, P.krishGateCU, 'CU', -70, 10, 36, {push: 1.08}),

  // [T11] golden key glint & grab, then paper note sliding under rusted gate
  S('t11_1','t11',0.00, P.key,  'CU',  58, 20, 36, {push: 1.15}),
  S('t11_2','t11',0.50, P.note, 'MS',  24, 32, 34, {push: 1.12}),

  // [T12] readable Tamil note macro filling frame, calm silent hold, fade to black
  S('t12_1','t12',0.00, P.noteCU, 'CU',  12, 48, 28, {push: 1.18}),
  S('t12_2','t12',0.55, P.noteCU, 'CU',   4, 54, 26, {push: 1.12}),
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
