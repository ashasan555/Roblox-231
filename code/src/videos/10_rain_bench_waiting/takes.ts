// Pro-pack camera grammar (from library/pro-pack/DIRECTING.md + lib/blocky/camera.js):
//  ~1 shot per 3-5 words (min 0.6 s), close & low, LENS cu35 / ms48 / ws62,
//  push-in ~40% of shots + ~6% settle ease-in on every cut, arc/crane/roll/shake,
//  cause -> result -> reaction -> insert storyboard, zero backs-to-camera.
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
  bench:      'pos:0.0,0.57,8.25,0.14',
  mark:       'pos:0.05,0.58,8.25,0.13',
  benchWide:  'pos:0.0,0.72,8.25,0.55',
  benchLow:   'pos:0.0,0.55,8.28,0.30',
  shelter:    'pos:0.0,1.15,8.5,1.5',
  stopWide:   'pos:0.0,1.0,8.8,1.5',
  sign:       'pos:2.0,2.2,9.1,0.36',
  lamp:       'pos:0.0,2.05,8.05,0.45',
  markR:      'pos:0.05,0.58,8.25,0.30',
  runEnd2:    'pos:-1.25,0.9,9.7,0.55',
  runZone2:   'pos:-1.15,0.85,9.85,0.62',
  hand:       'pos:0.28,0.62,8.38,0.13',
  krishHead:  'pos:-0.45,1.27,8.9,0.34',
  krishBody:  'pos:-0.45,0.95,8.9,0.55',
  kadhirHead: 'pos:0.45,0.92,9.0,0.30',
  kadhirBody: 'pos:0.45,0.75,9.0,0.50',
  kadhirWalk: 'pos:0.40,0.92,8.62,0.27',
  krishStop:  'pos:-0.08,1.27,8.7,0.30',
  kadhirStop: 'pos:0.28,0.92,8.55,0.26',
  runEnd:     'pos:-1.2,0.95,10.1,0.70',
  handZone:   'pos:0.30,0.62,8.45,0.34',
  krishSit:   'pos:-0.45,1.12,9.0,0.34',
  kadhirSit:  'pos:0.45,0.85,9.05,0.24',
  pair:       'pos:0.0,1.0,8.95,0.62',
  pairBus:    'pos:0.0,0.90,9.0,0.70',
  crowd:      'pos:0.0,0.9,9.0,1.15',
  feet:       'pos:0.2,0.3,9.0,0.22',
  bus:        'pos:0.0,1.1,12.2,1.55',
  busRun:     'pos:-1.0,0.9,9.8,0.75',
  busDoor:    'pos:-1.8,1.05,11.6,0.95',
  busApproach:'pos:3.0,0.9,11.4,1.7',
};

export const TAKES: Take[] = [
  // ---- hook: establish the place, then the wet bench rule ----
  S('hook_1','hook',0.00, P.shelter,   'WS',  12,  8, 62, {arc: 6, push: 1.14}),
  S('hook_2','hook',0.28, P.mark,      'ECU', -8, 34, 35, {push: 1.20, arc: -6}),
  S('hook_3','hook',0.54, P.sign,      'MCU', 22, -4, 40, {push: 1.12, arc: -8}),
  S('hook_4','hook',0.78, P.benchWide, 'MS', -14,  6, 48, {push: 1.18, roll: 3}),

  // ---- price: what happens if you sit (macro inserts) ----
  S('price_1','price',0.00, P.mark,      'ECU',  4, 34, 35, {push: 1.22, arc: 5}),
  S('price_2','price',0.36, P.bench,     'ECU', -20, 36, 35, {push: 1.14, roll: -3}),
  S('price_3','price',0.70, P.krishHead, 'CU',  10, -12, 35, {push: 1.20, arc: 8}),

  // ---- world: everyone obeys the rule ----
  S('world_1','world',0.00, P.crowd,     'WS',   6, 14, 62, {arc: 8, push: 1.06}),
  S('world_2','world',0.36, P.kadhirBody,'MS', -34, -4, 48, {crane: -6, push: 1.10}),
  S('world_3','world',0.70, P.krishHead, 'CU',   6, -10, 35, {push: 1.16, arc: -5}),

  // ---- me: introduce Krishnan and Kulla Kadhir ----
  S('me_1','me',0.00, P.krishHead,  'CU',  10, -6, 35, {push: 1.18, settle: [0.08,0.3]}),
  S('me_2','me',0.24, P.krishBody,  'FS',  18, -6, 62, {arc: 10, push: 1.06}),
  S('me_3','me',0.48, P.kadhirHead, 'CU', -12, -6, 35, {push: 1.14, arc: 6}),
  S('me_4','me',0.72, P.pair,       'MCU',  4, -4, 40, {push: 1.18, arc: -8}),
  S('me_5','me',0.88, P.kadhirBody, 'CU', -16,  4, 35, {push: 1.10}),

  // ---- trigger: Kadhir tempts, Krishnan refuses to look ----
  S('trigger_1','trigger',0.00, P.feet,       'CU', -14, 10, 35, {push: 1.12}),
  S('trigger_2','trigger',0.22, P.krishBody,  'MS',  20, 12, 48, {pan: true, push: 1.06}),
  S('trigger_3','trigger',0.44, P.kadhirBody, 'MS', -20, -6, 48, {arc: 12, push: 1.16}),
  S('trigger_4','trigger',0.68, P.kadhirHead, 'CU', -10, -6, 35, {push: 1.20, arc: -5}),
  S('trigger_5','trigger',0.86, P.pair,       'MCU', -16, -4, 40, {push: 1.12}),

  // ---- refuse: sharp pull-back ----
  S('refuse_1','refuse',0.00, P.krishHead,  'CU',  14, -8, 35, {push: 1.22, settle: [0.10,0.2]}),
  S('refuse_2','refuse',0.46, P.pair,       'WS', -12, 10, 62, {push: 1.10, roll: 3}),
  S('refuse_3','refuse',0.78, P.kadhirHead, 'CU', -18, -4, 35, {push: 1.14}),

  // ---- escalate: rain + late bus + hand almost touches ----
  S('escalate_1','escalate',0.00, P.stopWide,  'WS', -10,  8, 62, {arc: -8, push: 1.08}),
  S('escalate_2','escalate',0.18, P.sign,      'MCU', 26,  2, 40, {push: 1.12}),
  S('escalate_3','escalate',0.34, P.kadhirBody,'MS', -22, -8, 48, {crane: -6, push: 1.16}),
  S('escalate_4','escalate',0.52, P.pair,     'MCU', -6, -6, 40, {push: 1.12, arc: 6}),
  S('escalate_5','escalate',0.72, P.pair,     'MCU', 22, 2, 40, {push: 1.18, roll: 3}),
  S('escalate_6','escalate',0.90, P.benchWide, 'MS', -18, 20, 48, {push: 1.10}),

  // ---- stop: grabbed hand, scream ----
  S('stop_1','stop',0.00, P.krishStop, 'CU',  12, -10, 35, {push: 1.22, settle: [0.12,0.18]}),
  S('stop_2','stop',0.36, P.pair,      'MCU',-14,  -6, 40, {push: 1.15, roll: -4}),
  S('stop_3','stop',0.72, P.pair,      'MCU',-38,  -8, 40, {push: 1.14, arc: 5}),

  // ---- storm: lightning, flicker, three drops ----
  S('storm_1','storm',0.00, P.stopWide, 'WS', -10, 4, 62, {arc: -6, push: 1.08}),
  S('storm_2','storm',0.30, P.lamp,     'MCU', 12, -10, 40, {push: 1.12, roll: 3}),
  S('storm_3','storm',0.58, P.mark,     'ECU',  6, 24, 35, {push: 1.22}),
  S('storm_4','storm',0.82, P.bench,    'ECU',-12, 30, 35, {push: 1.18}),

  // ---- escape: headlights, sprint, safe aboard ----
  S('escape_1','escape',0.00, P.busApproach,'WS', 6,  3, 62, {push: 1.06, arc: -6}),
  S('escape_2','escape',0.20, P.busRun,   'MS',  22, -6, 48, {push: 1.18, arc: 5}),
  S('escape_3','escape',0.42, P.runZone2, 'MS',  38, -6, 48, {push: 1.12, arc: 10}),
  S('escape_4','escape',0.64, P.runEnd2,  'MCU', 30, -2, 40, {push: 1.12, roll: 4}),
  S('escape_5','escape',0.84, P.runEnd2,  'MCU', 30, -2, 40, {push: 1.10}),

  // ---- empty: look back through the bus window ----
  S('empty_1','empty',0.00, P.benchWide, 'MS',  14, 6, 48, {push: 1.08}),
  S('empty_2','empty',0.36, P.stopWide,  'WS',   4,  8, 62, {push: 0.86, arc: -6}),
  S('empty_3','empty',0.70, P.benchWide, 'MS', -12, 12, 48, {push: 1.10}),

  // ---- twist: the wet face mark on the bench ----
  S('twist_1','twist',0.00, P.mark,      'ECU',  0, 26, 35, {push: 1.18}),
  S('twist_2','twist',0.26, P.mark,      'ECU', -6, 22, 35, {push: 1.26, roll: 3}),
  S('twist_3','twist',0.54, P.bench,     'ECU',  6, 18, 35, {push: 1.22, arc: -5}),
  S('twist_4','twist',0.80, P.benchWide, 'MCU', 12, 14, 40, {push: 1.16}),

  // ---- callback: Kadhir alive on the seat, the bench still keeps his face ----
  S('callback_1','callback',0.00, P.pairBus,     'MCU',  6, 10, 40, {push: 1.12}),
  S('callback_2','callback',0.30, P.kadhirSit,   'CU', -12, -6, 35, {push: 1.16, arc: 5}),
  S('callback_3','callback',0.56, P.krishSit,    'CU',  14, -8, 35, {push: 1.20, roll: -3}),
  S('callback_4','callback',0.80, P.markR,       'MCU', 10, 32, 40, {push: 1.12}),
];

const T = (id: string) => { const row = TAKES.find((tk) => tk.name === id); if (!row) throw new Error('missing take ' + id); return row.keys[0].at; };
export const KICKS: Kick[] = [
  {t:T('stop_1')+0.04, a:0.10, z:0.12},
  {t:T('storm_1')+0.02, a:0.14, z:0.15},
  {t:T('escape_1')+0.08, a:0.08, z:0.10},
  {t:T('twist_2')+0.04, a:0.12, z:0.14},
];
export const WHIPS: Whip[] = [
  {t:T('stop_1'), s:1},
  {t:T('escape_1'), s:-1},
  {t:T('twist_2'), s:1},
];
export const FLASHES: Flash[] = [
  {t:T('storm_1'), a:0.55},
  {t:T('storm_1')+0.35, a:0.25},
  {t:T('escape_1'), a:0.45},
  {t:T('twist_2'), a:0.25},
];
