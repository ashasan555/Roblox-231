// 07 CURRENT CUT KNOCK (v4) — lively character animation across EVERY shot (walking, turning, pointing,
// reaching for the latch, recoiling on knocks, torch sweeps, creeping shadow) so nothing ever looks frozen.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 23.9 + f / 30 / 600, nStoryCars: 0};
}

const sm = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / Math.max(1e-4, b - a)));
  return x * x * (3 - 2 * x);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const EXT_SHOTS = new Set(['hook', 'price', 'world2', 'empty']);
export const KITCHEN_SHOTS = new Set(['planted']);
export const DOOR_WORLD: [number, number, number] = [0.52, 0, 6.98];

export function ROBLOX(f: number): RobloxP[] {
  const sh = shotAt(f);
  const t = f / 30;
  const n = sh.name;
  const u = Math.min(1, Math.max(0, sh.t)); // 0..1 progress inside current shot
  const P: RobloxP[] = [];

  if (n === 'hook') {
    // Kid paces nervously checking street; leo waves casually and turns
    const kx = lerp(-1.15, -0.55, sm(0, 0.85, u));
    P.push({who: 'kid', p: [kx, 0, 7.6], ry: 0.35 + Math.sin(t * 2.2) * 0.18, walk: u * 2.6, stepLen: 0.35, stride: u < 0.85 ? 0.85 : 0.0, expr: 'worried', t, blink: true, look: Math.sin(t * 2.6) * 0.38});
    P.push({who: 'leo', p: [0.25, 0, 7.9], ry: -0.35 + Math.sin(t * 1.6) * 0.12, wave: 0.75 * Math.sin(Math.min(1, u * 1.3) * Math.PI), waveT: t, expr: 'neutral', t, blink: true, look: -0.22});
    return P;
  }
  if (n === 'price') {
    // Tall faceless shadow slowly creeps closer toward camera!
    const gz = lerp(11.15, 10.1, sm(0, 1, u));
    P.push({who: 'icecream', p: [1.5, 0, gz], ry: Math.PI, walk: u * 2.2, stepLen: 0.45, stride: 0.7, expr: 'blank', lean: 0.1 + 0.08 * u, nod: 0.16, sway: 1.3, t});
    return P;
  }
  if (n === 'world2') {
    // Maya & Sam walk up carefully, stop, Maya POINTS down at the uncle's lone slippers, Sam recoils back!
    const w = sm(0, 0.52, u);
    const point = sm(0.45, 0.72, u);
    const mx = lerp(-2.15, -1.35, w);
    const sx = lerp(-2.75, -1.95, w) - 0.18 * sm(0.6, 0.9, u);
    P.push({who: 'maya', p: [mx, 0, 8.1], ry: 1.05, walk: w * 2.4, stepLen: 0.35, stride: w < 0.98 ? 0.9 : 0, expr: point > 0.3 ? 'scared' : 'worried', lean: 0.12 * point, nod: 0.25 * point, t, blink: true,
      hands: {r: {at: [-0.18, lerp(0.55, 0.68, point), lerp(0.18, 0.46, point)], fingers: [0, -0.45, 1]}, k: point}});
    P.push({who: 'sam', p: [sx, 0, 8.35], ry: 0.95, walk: w * 2.2, stepLen: 0.35, stride: w < 0.98 ? 0.85 : 0, expr: 'worried', lean: -0.06 * point, look: Math.sin(t * 4.5) * 0.25 * point, armBend: 0.4 * point, t, blink: true});
    return P;
  }
  if (n === 'empty') {
    // Leo walks out onto the porch laughing & waving wide ("nothing there!"); kid peeks cautiously scanning left/right
    const lw = sm(0, 0.7, u);
    P.push({who: 'leo', p: [lerp(0.55, 0.1, lw), 0, lerp(7.35, 7.85, lw)], ry: -0.25, walk: lw * 2.2, stepLen: 0.32, stride: lw < 0.95 ? 0.85 : 0, wave: 0.85, waveT: t * 1.4, expr: 'laugh', t, blink: true});
    P.push({who: 'kid', p: [-0.75, 0, lerp(8.15, 7.8, sm(0.2, 0.9, u))], ry: 0.32, walk: u * 1.4, stepLen: 0.35, stride: 0.45, expr: 'worried', look: Math.sin(t * 3.0) * 0.42, nod: 0.12, armBend: 0.35, t, blink: true});
    return P;
  }
  if (n === 'planted') {
    return P;
  }
  if (n === 'world1') {
    // Kid steps slowly backward tracking the dying ceiling fan overhead
    P.push({who: 'kid', p: [lerp(0.18, -0.18, u), 0, lerp(9.05, 9.4, u)], ry: 0.15, walk: u * 1.8, stepLen: 0.3, stride: 0.5, expr: 'worried', nod: -0.35 + Math.sin(t * 2) * 0.08, look: Math.sin(t * 2.4) * 0.2, armBend: 0.45, t, blink: true});
    return P;
  }
  if (n === 'world3' || n === 'rule') {
    // Kid backs away trembling watching the rattling wooden door
    const flinch = n === 'world3' && Math.sin(t * 4.5) > 0.3 ? 0.08 : 0;
    P.push({who: 'kid', p: [lerp(-0.25, -0.52, u), 0, lerp(9.15, 9.5, u)], ry: 2.35, walk: u * 1.5, stepLen: 0.3, stride: 0.45, expr: 'scared', lean: -0.06 - flinch, armBend: 0.55, t, blink: true});
    return P;
  }
  if (n === 'me') {
    // Hero walks cautiously forward sweeping his glowing yellow torch left and right!
    const sweep = Math.sin(t * 2.8) * 0.28;
    P.push({who: 'kid', p: [lerp(-0.35, 0.05, u), 0, lerp(9.45, 9.1, u)], ry: 0.25 + sweep * 0.5, walk: u * 1.6, stepLen: 0.32, stride: 0.45, expr: 'worried', nod: 0.18, look: sweep * 1.1, lean: 0.08, t, blink: true,
      hands: {r: {at: [-0.20 + sweep, 0.72 + Math.sin(t * 5) * 0.04, 0.38], fingers: [0, -0.1, 1], palm: [1, 0, 0]}, k: 0.95}});
    return P;
  }
  if (n === 'oneday') {
    // Power cuts suddenly! Both jump back looking up at the stopped fan waving hands
    const j = sm(0, 0.35, u);
    P.push({who: 'kid', p: [lerp(-0.15, -0.35, j), 0, 9.4], ry: 0.55, lean: -0.12 * j, nod: -0.3 * j, expr: 'scared', armBend: 0.75 * j, sway: 1.4, t, blink: true});
    P.push({who: 'leo', p: [lerp(0.65, 0.82, j), 0, 9.55], ry: -0.35, lean: -0.1 * j, nod: -0.28 * j, expr: 'wow', wave: 0.65 * j, waveT: t * 2, t, blink: true});
    return P;
  }
  if (n === 'knock') {
    // Both flinch backward on each knock beat turning sharply toward the rattling door
    const fl = Math.sin(t * 4.5) > 0.3 ? 1 : 0;
    P.push({who: 'kid', p: [-0.35 - 0.06 * fl, 0, 9.3], ry: 2.32, lean: -0.12 * fl, expr: 'scared', armBend: 0.65, sway: 1.3, t, blink: false});
    P.push({who: 'leo', p: [0.55, 0, 9.0 - 0.06 * fl], ry: 2.65, lean: -0.06 * fl, expr: 'worried', armBend: 0.35, t, blink: true});
    return P;
  }
  if (n === 'dadvoice') {
    // Leo walks eagerly toward door smiling; kid reaches forward trying to grab him!
    P.push({who: 'leo', p: [0.58, 0, lerp(8.9, 8.25, u)], ry: 2.95, walk: u * 2.4, stepLen: 0.3, stride: 0.8, expr: 'smile', nod: 0.08 * Math.sin(t * 6), t, blink: true});
    P.push({who: 'kid', p: [-0.3, 0, lerp(9.35, 9.05, u)], ry: 2.35, walk: u * 1.4, stepLen: 0.3, stride: 0.45, lean: 0.14, expr: 'scared', t, blink: false,
      hands: {l: {at: [0.22, 0.92, 0.42], fingers: [0, 0.1, 1]}, k: 0.9}});
    return P;
  }
  if (n === 'argue') {
    // Leo walks straight up reaching for the latch; kid chases behind waving frantically!
    P.push({who: 'leo', p: [lerp(0.62, 0.56, u), 0, lerp(8.35, 7.62, u)], ry: Math.PI, walk: u * 2.4, stepLen: 0.3, stride: 0.75, expr: 'grin', lean: 0.08, t, blink: true,
      hands: {r: {at: [-0.22, lerp(0.75, 0.98, u), 0.38], fingers: [0, 0, 1]}, k: 0.9}});
    P.push({who: 'kid', p: [-0.15, 0, lerp(9.2, 8.55, u)], ry: 2.55, walk: u * 2.6, stepLen: 0.32, stride: 0.85, expr: 'scared', lean: 0.16, wave: 0.9, waveT: t * 2.5, t, blink: false});
    return P;
  }
  if (n === 'open') {
    // Door swings open into stormy night portal! Leo steps aside pulling it; kid recoils in panic!
    P.push({who: 'leo', p: [lerp(0.52, 0.25, sm(0, 0.7, u)), 0, 7.65], ry: Math.PI - 0.5 * u, walk: u * 1.5, stepLen: 0.3, stride: 0.5, expr: 'neutral', t, blink: true,
      hands: {r: {at: [-0.24, 0.94, 0.38], fingers: [0, 0, 1]}, k: 0.85}});
    P.push({who: 'kid', p: [-0.3, 0, lerp(8.65, 9.05, sm(0, 0.8, u))], ry: 2.5, walk: u * 1.8, stepLen: 0.3, stride: 0.55, lean: -0.1, expr: 'scared', armBend: 0.7, t, blink: false});
    return P;
  }
  if (n === 'foot') {
    // Kid crouches/leans low sweeping torch smoothly left-to-right across wet slippers & footprints!
    const sw = Math.sin(t * 2.6) * 0.24;
    P.push({who: 'kid', p: [-0.18, 0, 8.5], ry: 2.45 + sw * 0.4, expr: 'scared', nod: 0.45, lean: 0.2, look: sw, t, blink: false,
      hands: {r: {at: [-0.2 + sw, 0.62, 0.4], fingers: [0, -0.5, 1]}, k: 0.95}});
    P.push({who: 'leo', p: [0.95, 0, 7.95], ry: lerp(-2.4, -1.65, u), expr: u > 0.5 ? 'worried' : 'smile', nod: 0.16, t, blink: true});
    return P;
  }
  if (n === 'twist') {
    // ONE-PICTURE HORROR TWIST: kid stumbles back, leo jumps in shock, tall faceless shadow creeps forward leaning!
    const step = sm(0.0, 0.9, u);
    P.push({who: 'kid', p: [lerp(-0.32, -0.46, step), 0, lerp(8.85, 9.08, step)], ry: 0.45, walk: step * 1.2, stepLen: 0.3, stride: step < 0.9 ? 0.5 : 0, expr: 'scared', lean: -0.12, armBend: 0.6, sway: 1.5, t, blink: false});
    P.push({who: 'leo', p: [0.25, 0, 8.65], ry: -0.25 + Math.sin(t * 3.5) * 0.08, expr: 'wow', lean: -0.08 * step, armBend: 0.45 * step, t, blink: false});
    P.push({who: 'icecream', p: [lerp(1.32, 0.98, step), 0, lerp(8.4, 8.1, step)], ry: -0.42, walk: step * 1.6, stepLen: 0.4, stride: step < 0.95 ? 0.55 : 0, expr: 'blank', lean: 0.12 + 0.1 * step, nod: 0.24, t});
    return P;
  }
  // callback: terrified close-up breathing hard, eyes darting, faceless silhouette slowly looming closer behind shoulder
  P.push({who: 'kid', p: [-0.25, 0, 8.95], ry: 0.12 + Math.sin(t * 4.2) * 0.04, look: Math.sin(t * 5.0) * 0.22, expr: 'scared', lean: -0.05 + Math.sin(t * 6.0) * 0.025, nod: 0.05, armBend: 0.5, t, blink: false});
  P.push({who: 'icecream', p: [lerp(0.88, 0.68, u), 0, lerp(8.48, 8.22, u)], ry: -0.35, expr: 'blank', lean: 0.16 + 0.1 * u, nod: 0.28, sway: 1.2, t});
  return P;
}
