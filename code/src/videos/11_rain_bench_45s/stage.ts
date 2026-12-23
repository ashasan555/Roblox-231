import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide} from '../../engine/chars/anim';
import {cutAt} from './cuts';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 22.8 + f / 30 / 600, nStoryCars: 0};
}

const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / Math.max(1e-4, b - a))); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const BUS_STOP: [number, number, number] = [0, 0, 8.4];
export const BENCH: [number, number, number] = [0, 0, 8.25];

function animChar(base: Omit<RobloxP,'anim'>, t:number, keys: Parameters<typeof evalAnim>[1]): RobloxP {
  const walking = (base.stride ?? 0) > 0.08;
  const ev = evalAnim(t, keys, {walking, sitting: !!base.sit});
  const p = applySlide(base.p, base.ry, ev.slideWorld);
  return {...base, p, ry: base.ry + ev.spinRad, anim: ev.anim};
}

/** Pro face pack: fresh expression at each cut / emotional word (never frozen > 1.5 s). */
const faceAt = (u: number, picks: [number, string][], fallback: string) => {
  let f = fallback;
  for (const [at, spec] of picks) if (u >= at) f = spec;
  return f;
};
const exprOf = (face: string): RobloxP['expr'] => {
  if (/shock/.test(face)) return 'wow';
  if (/angry/.test(face)) return 'angry';
  if (/happy|smug/.test(face)) return 'grin';
  if (/sad|worried/.test(face)) return 'worried';
  if (/sleep|tired/.test(face)) return 'sad';
  return 'neutral';
};

// First-person POV throughout: Krishnan is the narrator ("Naan ...") in every beat.
export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const P: RobloxP[] = [];

  // Prop-only beats: empty bench / sign / face-mark POV (no people in frame).
  if (n === 'hook' || n === 'price' || n === 'twist') return P;

  if (n === 'tired') {
    // Tired slouch (upright rest pose, head up so the face reads) + impatient Kadhir.
    const kface = faceAt(u, [[0.55,'sharp:worried']], 'sleepy:sad');
    const lface = faceAt(u, [[0.7,'wide:smug']], 'cute:sad');
    P.push(animChar({who:'kid', p:[-0.45,0,8.9], ry:0.18, expr:exprOf(kface), face:kface, t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'},
      {at:c.t0+(c.t1-c.t0)*0.62, pose:'arms_crossed', ease:'quick'}]));
    P.push(animChar({who:'leo', p:[0.55,0,9.1], ry:-0.32, expr:exprOf(lface), face:lface, t, blink:true}, t, [
      {at:c.t0, pose:'slump', ease:'quick', loop:'sway'},
      {at:c.t0+(c.t1-c.t0)*0.7, pose:'hands_on_hips', ease:'quick', loop:'jitter'}]));
    return P;
  }

  if (n === 'reach') {
    // ONE temptation beat: Kadhir creeps to the bench and reaches; I grab his wrist as thunder cracks.
    const z = lerp(9.1, 8.55, sm(0, 0.68, u));
    const lface = faceAt(u, [[0.45,'cute:happy'],[0.68,'cute:shock']], 'wide:smug');
    const kface = faceAt(u, [[0.52,'sharp:angry_big']], 'sharp:worried');
    P.push(animChar({who:'leo', p:[0.38,0,z], ry:-0.48, walk:u*2.2, stepLen:0.32, stride:u<0.62?0.6:0.08, expr:exprOf(lface), face:lface, t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'quick'},
      {at:c.t0+(c.t1-c.t0)*0.62, pose:'reach_down', ease:'snap', loop:'tremble'}]));
    P.push(animChar({who:'kid', p:[-0.35,0,8.85], ry:0.42, expr:exprOf(kface), face:kface, t, blink:false}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'},
      {at:c.t0+(c.t1-c.t0)*0.52, pose:'grab_latch', ease:'snap', loop:'tremble'}]));
    return P;
  }

  if (n === 'bus_arrive') {
    // Headlights + horn + brake: both sprint diagonally to the open door (faces 3/4 to camera).
    const xk = lerp(-0.3, -1.5, sm(0, 0.85, u));
    const xl = lerp(0.25, -0.95, sm(0, 0.85, u));
    const z = lerp(8.9, 10.2, sm(0, 0.85, u));
    const kface = faceAt(u, [[0.3,'sharp:angry_big']], 'sharp:shock_big');
    const lface = faceAt(u, [[0.55,'cute:happy']], 'cute:shock_big');
    P.push(animChar({who:'kid', p:[xk,0,z], ry:0.5, walk:u*4.8, stepLen:0.38, stride:0.9, run:0.85, expr:'scared', face:kface, t, blink:false}, t, [{at:c.t0, pose:'run', ease:'quick', loop:'nod'}]));
    P.push(animChar({who:'leo', p:[xl,0,z+0.15], ry:-0.38, walk:u*4.6, stepLen:0.36, stride:0.9, run:0.8, expr:'scared', face:lface, t, blink:false}, t, [{at:c.t0, pose:'run', ease:'quick', loop:'nod'}]));
    return P;
  }

  if (n === 'inside') {
    // Seated inside the moving bus, looking out at the rain (faces still readable, 3/4).
    const kface = faceAt(u, [[0.6,'sharp:calm']], 'sharp:worried');
    const lface = faceAt(u, [[0.5,'cute:calm']], 'cute:sad');
    P.push(animChar({who:'kid', p:[-0.45,0,9.0], ry:0.32, sit:0.85, sitFix:true, expr:exprOf(kface), face:kface, t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    P.push(animChar({who:'leo', p:[0.45,0,9.05], ry:-0.28, sit:0.85, sitFix:true, expr:exprOf(lface), face:lface, t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'quick', loop:'sway'}]));
    return P;
  }

  if (n === 'callback') {
    // Seated beside me, safe — but Kadhir turns confused/unsettled (NO smile/blush) as the light dims.
    const kface = faceAt(u, [[0.7,'sharp:angry']], 'sharp:worried');
    const lface = faceAt(u, [[0.45,'wide:worried'],[0.72,'Scared+yellingsad+TearDrop']], 'wide:worried');
    P.push(animChar({who:'kid', p:[-0.45,0,9.0], ry:0.45, sit:0.85, sitFix:true, expr:exprOf(kface), face:kface, t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'tremble'}]));
    P.push(animChar({who:'leo', p:[0.45,0,9.05], ry:-0.3, sit:0.85, sitFix:true, expr:exprOf(lface), face:lface, t, blink:false}, t, [
      {at:c.t0, pose:'rest', ease:'quick'},
      {at:c.t0+(c.t1-c.t0)*0.7, pose:'recoil', ease:'snap', loop:'tremble'}]));
    return P;
  }

  return P;
}
