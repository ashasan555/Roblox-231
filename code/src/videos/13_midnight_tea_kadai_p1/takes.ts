// Midnight Tea Kadai Part 1 — 3 AM Brew. Beats: hook 0-5, setup 5-25, arrival 25-45, encounter 45-55, whisper 55-62, shadow 62-75.
// Translated from the supplied Lua/CFrame camera specs (hard-cut stove macro, lateral street dolly, handwritten follow to wristwatch,
// low OTS pour, Dutch whip-pan to wall shadow). FOV clamped 24-55, subjects are literal pos: points.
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
  stove:      'pos:-1.35,1.30,9.55,0.34',
  stoveGlass: 'pos:-1.05,1.18,9.60,0.42',
  counterDk:  'pos:-0.6,1.15,9.55,0.9',
  streetWest: 'pos:-2.6,1.05,9.9,1.7',
  streetMid:  'pos:-0.4,1.05,9.85,1.5',
  shutter:    'pos:-3.35,1.05,7.15,0.95',
  stallWide:  'pos:0.0,1.25,8.6,1.6',
  krish:      'pos:-1.15,1.25,10.05,0.75',
  wrist:      'pos:-1.02,1.22,9.90,0.50',
  master:     'pos:0.15,1.45,8.9,0.80',
  boiler:     'pos:0.75,1.35,9.5,0.55',
  pour:       'pos:-0.05,1.32,9.55,0.62',
  masterFace: 'pos:0.15,1.55,8.92,0.42',
  ots:        'pos:-0.7,1.30,9.85,1.10',
  wallShadow: 'pos:1.35,1.55,6.95,1.25',
};

export const TAKES: Take[] = [
  // Hook 0-5s: black -> kerosene stove flare macro, spoon/glass clink, push to counter dark
  S('hk_1','hook',0.00, P.stove,      'ECU',   4, 12, 30, {push: 1.30}),
  S('hk_2','hook',0.40, P.stoveGlass, 'CU',  -14, 16, 34, {arc: -8, push: 1.18}),
  S('hk_3','hook',0.72, P.counterDk,  'MS',   10, 10, 42, {push: 1.10}),

  // Setup 5-25s: slow lateral dolly along misty Mylapore street -> temple shutter slit
  S('st_1','setup',0.00, P.streetWest, 'WS', -24,  6, 55, {arc: 10, push: 1.06}),
  S('st_2','setup',0.34, P.streetMid,  'WS', -12,  8, 52, {arc: 8, push: 1.10}),
  S('st_3','setup',0.62, P.shutter,    'MS',  16,  6, 40, {push: 1.18}),
  S('st_4','setup',0.84, P.stallWide,  'WS',   6,  4, 55, {push: 1.12}),

  // Arrival 25-45s: wide entrance -> handheld-feel follow -> wristwatch 3:14 AM CU
  S('ar_1','arrival',0.00, P.streetWest, 'WS', -18,  8, 55, {arc: 8, push: 1.10}),
  S('ar_2','arrival',0.34, P.krish,      'MS', -35, 10, 44, {arc: 12, push: 1.22}),
  S('ar_3','arrival',0.62, P.krish,      'CU',  45, 10, 36, {push: 1.15, settle: [0.04,0.2]}),
  S('ar_4','arrival',0.84, P.krish,      'CU',  55, 12, 34, {push: 1.12}),

  // Encounter 45-55s: low OTS pour — boiler MS, high-arc pour CU, master through steam
  S('en_1','encounter',0.00, P.boiler, 'MS', -16, 10, 40, {arc: 12, push: 1.12}),
  S('en_2','encounter',0.38, P.pour,   'CU',  10,  6, 34, {arc: -8, push: 1.22}),
  S('en_3','encounter',0.72, P.master, 'MS', -10,  2, 42, {push: 1.14}),

  // Whisper 55-62s: low-angle master face CU, then OTS two-shot
  S('wh_1','whisper',0.00, P.masterFace, 'CU',   6, -8, 30, {push: 1.16}),
  S('wh_2','whisper',0.50, P.ots,        'MS', -14,  6, 44, {push: 1.10}),

  // Shadow 62-75s: freeze OTS -> Dutch whip-pan to tall wall shadow -> shadow CU
  S('sh_1','shadow',0.00, P.ots,        'MS', -12,  8, 44, {push: 1.08}),
  S('sh_2','shadow',0.34, P.wallShadow, 'MS',  -8,  6, 42, {roll: -8, push: 1.12}),
  S('sh_3','shadow',0.68, P.wallShadow, 'CU',  -4,  8, 34, {roll: -5, push: 1.14}),
];

const T = (id: string) => { const row = TAKES.find((tk) => tk.name === id); if (!row) throw new Error('missing take ' + id); return row.keys[0].at; };
export const KICKS: Kick[] = [
  {t:T('hk_1')+0.9, a:0.10, z:0.12},
  {t:T('ar_3')+0.05, a:0.06, z:0.08},
  {t:T('sh_2')+0.05, a:0.08, z:0.10},
];
export const WHIPS: Whip[] = [
  {t:T('st_3'), s:-1},
  {t:T('ar_2'), s:1},
  {t:T('wh_2'), s:1},
  {t:T('sh_2'), s:-1},
];
export const FLASHES: Flash[] = [];
