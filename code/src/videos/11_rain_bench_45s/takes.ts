// Tight 45s cut. Pro-pack grammar: ~1 shot/3-5 words, LENS cu35/ms48/ws62, push-in settle,
// arcs/cranes/rolls/shakes, cause->result->reaction->insert, zero backs-to-camera.
// Hook (first 4s): ONLY empty wet bench + rain + sign — face mark stays hidden until the twist.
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
  markR:      'pos:0.05,0.58,8.25,0.30',
  benchWide:  'pos:0.0,0.72,8.25,0.55',
  benchLow:   'pos:0.0,0.55,8.28,0.30',
  shelter:    'pos:0.0,1.15,8.5,1.5',
  stopWide:   'pos:0.0,1.0,8.8,1.5',
  sign:       'pos:2.0,2.2,9.1,0.52',
  krishHead:  'pos:-0.45,1.27,8.9,0.34',
  krishBody:  'pos:-0.45,0.95,8.9,0.55',
  kadhirHead: 'pos:0.45,0.92,9.0,0.30',
  kadhirBody: 'pos:0.45,0.75,9.0,0.50',
  krishSit:   'pos:-0.45,1.12,9.0,0.34',
  kadhirSit:  'pos:0.45,0.85,9.05,0.24',
  pair:       'pos:0.0,1.0,8.95,0.62',
  pairBus:    'pos:0.0,0.90,9.0,0.70',
  feet:       'pos:0.2,0.3,9.0,0.22',
  busApproach:'pos:3.0,0.9,11.4,1.7',
  busDoor:    'pos:-1.8,1.05,11.6,0.95',
  busRun:     'pos:-1.0,0.9,9.8,0.75',
  runEnd2:    'pos:-1.25,0.9,9.7,0.55',
  pairSit:    'pos:0.0,0.95,9.0,0.42',
  pairSitS:   'pos:0.0,0.95,9.0,0.30',
  runEnd3:    'pos:-1.2,0.85,9.55,0.34',
};

export const TAKES: Take[] = [
  // ---- hook: empty wet bench + rain + sign ONLY (no face imprint yet) ----
  S('hook_1','hook',0.00, P.shelter,   'WS',  12,  8, 62, {arc: 6, push: 1.14}),
  S('hook_2','hook',0.30, P.benchWide, 'MS', -14, 12, 48, {push: 1.12, arc: -6}),
  S('hook_3','hook',0.58, P.sign,      'MCU', 22, -2, 40, {push: 1.10, arc: -8}),
  S('hook_4','hook',0.82, P.benchLow,  'MCU', 16, 18, 40, {push: 1.16, arc: 6}),

  // ---- price: the rule's cost (faint puddle only, no glow reveal) ----
  S('price_1','price',0.00, P.mark,      'ECU',  4, 30, 35, {push: 1.18, arc: 5}),
  S('price_2','price',0.38, P.bench,     'ECU', -20, 36, 35, {push: 1.14, roll: -3}),
  S('price_3','price',0.72, P.benchWide, 'MS',   16, 18, 48, {push: 1.14, arc: 8}),

  // ---- tired: introduce narrator + Kadhir ----
  S('tired_1','tired',0.00, P.krishHead,  'CU',  10, -12, 35, {push: 1.16, settle: [0.08,0.3]}),
  S('tired_2','tired',0.26, P.krishBody,  'FS',  18, -6, 62, {arc: 10, push: 1.08}),
  S('tired_3','tired',0.54, P.kadhirHead, 'CU', -12, -6, 35, {push: 1.14, arc: 6}),
  S('tired_4','tired',0.80, P.pair,       'MCU',  4, -4, 40, {push: 1.18, arc: -8}),

  // ---- reach: the ONE temptation — Kadhir reaches, I grab his wrist, thunder cracks ----
  S('reach_1','reach',0.00, P.feet,       'CU', -14, 10, 35, {push: 1.12}),
  S('reach_2','reach',0.26, P.kadhirBody, 'MS', -20, -8, 48, {crane: -6, push: 1.16}),
  S('reach_3','reach',0.54, P.pair,       'MCU', -6, -6, 40, {push: 1.22, roll: 4, settle: [0.10,0.2]}),
  S('reach_4','reach',0.82, P.krishHead,  'CU',  12, -10, 35, {push: 1.20, arc: 5}),

  // ---- bus_arrive: headlights, horn, brake — sprint to the open door ----
  S('bus_1','bus_arrive',0.00, P.busApproach,'WS',  6,  3, 62, {push: 1.06, arc: -6}),
  S('bus_2','bus_arrive',0.26, P.busRun,     'MS', 22, -6, 48, {push: 1.12, arc: 10}),
  S('bus_3','bus_arrive',0.54, P.busRun,     'MS',  52, -6, 48, {push: 1.12, arc: 10}),
  S('bus_4','bus_arrive',0.80, P.busDoor,    'WS', -38,  4, 62, {push: 1.08, roll: 4}),

  // ---- inside: seated in the moving bus, foggy window, strip light ----
  S('in_1','inside',0.00, P.pairBus,   'MCU',  6, 10, 40, {push: 1.10, arc: 5}),
  S('in_2','inside',0.38, P.krishSit,  'CU',  14, -6, 35, {push: 1.14, arc: -5}),
  S('in_3','inside',0.68, P.kadhirSit, 'CU', -12, -6, 35, {push: 1.14, arc: 5}),

  // ---- twist: POV through wet glass — the bench shrinks, the mark glows ----
  S('twist_1','twist',0.00, P.markR,    'MCU',  8, 30, 40, {push: 1.30}),
  S('twist_2','twist',0.38, P.mark,     'ECU',  0, 26, 35, {push: 1.25, roll: 3}),
  S('twist_3','twist',0.72, P.benchWide,'MS',  12, 16, 48, {push: 1.12, arc: -6}),

  // ---- callback: beside me, confused — light dims, final line held ----
  S('cb_1','callback',0.00, P.pairBus,   'MCU', -6, -6, 40, {push: 1.12}),
  S('cb_2','callback',0.30, P.kadhirSit, 'CU', -12, -6, 35, {push: 1.14, arc: 5}),
  S('cb_3','callback',0.56, P.krishSit,  'CU',  14, -8, 35, {push: 1.18, roll: -3}),
  S('cb_4','callback',0.82, P.pairSitS,  'MCU', 30, -4, 40, {push: 1.08}),
];

const T = (id: string) => { const row = TAKES.find((tk) => tk.name === id); if (!row) throw new Error('missing take ' + id); return row.keys[0].at; };
export const KICKS: Kick[] = [
  {t:T('reach_3')+0.04, a:0.12, z:0.14},
  {t:T('bus_1')+0.05, a:0.08, z:0.10},
  {t:T('twist_2')+0.04, a:0.12, z:0.14},
];
export const WHIPS: Whip[] = [
  {t:T('reach_3'), s:1},
  {t:T('twist_2'), s:1},
];
export const FLASHES: Flash[] = [
  {t:T('reach_3'), a:0.55},
  {t:T('bus_1'), a:0.45},
  {t:T('twist_2'), a:0.3},
];
