// Midnight Tea Kadai — 4 scenes x 8s, translated from the supplied Lua camera plan.
// FOV clamped 24-55 (Tier 3), easeInOutCubic-style settle/push, subjects are literal pos: points.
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
  stallWide:  'pos:0.0,1.25,8.6,1.5',
  doorway:    'pos:0.1,1.3,8.8,1.05',
  bulb:       'pos:0.0,1.85,8.85,0.40',
  boiler:     'pos:0.75,1.35,9.5,0.55',
  pour:       'pos:-0.05,1.30,9.55,0.62',
  glass:      'pos:-0.25,1.18,9.65,0.34',
  glassLip:   'pos:-0.25,1.22,9.65,0.28',
  hands:      'pos:0.05,1.12,9.55,0.45',
  counter:    'pos:0.0,1.05,9.45,1.0',
  townWide:   'pos:0.0,1.2,9.0,1.7',
};

export const TAKES: Take[] = [
  // Scene 1 — Beacon in the Rain: low dolly-in through rain, focus rain -> bulb (FOV 42->36 concept)
  S('bcn_1','beacon',0.00, P.stallWide, 'WS',   6,  2, 55, {arc: 4, push: 1.15}),
  S('bcn_2','beacon',0.36, P.doorway,   'MS',  -8,  6, 44, {arc: -5, push: 1.18}),
  S('bcn_3','beacon',0.70, P.bulb,      'CU',   8, -6, 36, {push: 1.12}),

  // Scene 2 — The Golden Pour: arc orbit + push into the stretched pour (v1 audit: ECU/head-filled frames -> wider CU/MS on the pour area)
  S('pour_1','pour',0.00, P.boiler, 'MS', -16, 10, 40, {arc: 12, push: 1.12, settle: [0.08,0.3]}),
  S('pour_2','pour',0.36, P.pour,   'CU',  10,  8, 34, {arc: -8, push: 1.20}),
  S('pour_3','pour',0.72, P.glass,  'CU', -10, 12, 32, {push: 1.12}),

  // Scene 3 — Steam & Stillness: macro rack focus glass lip -> wiping hands (widened CU so glass/hands stay centred, head stays background)
  S('stl_1','stillness',0.00, P.glassLip, 'CU', -18, 14, 28, {push: 1.10}),
  S('stl_2','stillness',0.38, P.hands,    'CU',  12, 10, 32, {push: 1.15, arc: 5}),
  S('stl_3','stillness',0.72, P.counter,  'MS', -16, 14, 40, {crane: -5, push: 1.08}),

  // Scene 4 — The Midnight Promise: crane pull-back + tilt-up, gentle fade (lights dim last 10%); lower finale elevation keeps the stall large
  S('prm_1','promise',0.00, P.counter,  'MS',   6, 10, 44, {push: 1.06}),
  S('prm_2','promise',0.36, P.stallWide,'WS',  -8, 12, 50, {crane: 6, push: 0.95}),
  S('prm_3','promise',0.72, P.townWide, 'WS',   4, 16, 55, {push: 0.88, arc: -4}),
];

const T = (id: string) => { const row = TAKES.find((tk) => tk.name === id); if (!row) throw new Error('missing take ' + id); return row.keys[0].at; };
export const KICKS: Kick[] = [
  {t:T('pour_2')+0.05, a:0.06, z:0.08},
  {t:T('prm_3')+0.05, a:0.05, z:0.06},
];
export const WHIPS: Whip[] = [
  {t:T('pour_1'), s:1},
  {t:T('stl_2'), s:-1},
  {t:T('prm_2'), s:1},
];
export const FLASHES: Flash[] = [];
