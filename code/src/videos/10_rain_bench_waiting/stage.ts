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

/** Pro face pack picks a fresh expression at each cut / emotional word (never frozen > 1.5 s). */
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

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const P: RobloxP[] = [];

  // Pure prop / atmosphere beats: the bench, puddle and face-mark are the subject (no people in frame).
  if (n === 'hook' || n === 'price' || n === 'storm' || n === 'empty' || n === 'twist') return P;

  if (n === 'world') {
    // Everyone stands clear of the bench, 3/4 toward camera, anxious in the rain.
    P.push(animChar({who:'mom', p:[-1.65,0,8.95], ry:0.24, expr:'worried', face:'brow:worried', t, blink:true}, t, [{at:c.t0, pose:'arms_crossed', ease:'smooth', loop:'breathe_panic'}]));
    P.push(animChar({who:'nina', p:[1.65,0,9.05], ry:-0.24, expr:'worried', face:'wide:worried', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'smooth', loop:'tremble'}]));
    P.push(animChar({who:'kid', p:[-0.45,0,8.9], ry:0.16, expr:'worried', face:'sharp:worried', t, blink:true}, t, [{at:c.t0, pose:'slump', ease:'smooth', loop:'breathe_panic'}]));
    P.push(animChar({who:'leo', p:[0.55,0,9.05], ry:-0.20, expr:'neutral', face:'cute:sad', t, blink:true}, t, [{at:c.t0, pose:'shrug', ease:'quick', loop:'sway'}]));
    return P;
  }

  if (n === 'me') {
    // Krishnan (tired, guarding the rule) + Kulla Kadhir (restless, goofy).
    const kface = faceAt(u, [[0.34,'sleepy:sad'],[0.62,'sharp:worried']], 'sleepy:sad');
    const lface = faceAt(u, [[0.48,'cute:happy'],[0.78,'wide:smug']], 'cute:happy');
    P.push(animChar({who:'kid', p:[-0.45,0,8.9], ry:0.18, expr:exprOf(kface), face:kface, t, blink:true}, t, [
      {at:c.t0, pose:'slump', ease:'smooth', loop:'breathe_panic'},
      {at:c.t0+(c.t1-c.t0)*0.62, pose:'arms_crossed', ease:'quick'}]));
    P.push(animChar({who:'leo', p:[0.55,0,9.1], ry:-0.32, expr:exprOf(lface), face:lface, t, blink:true, wave:u<0.55?0.7:0, waveT:t}, t, [
      {at:c.t0, pose:'wave', ease:'quick', loop:'sway'},
      {at:c.t0+(c.t1-c.t0)*0.75, pose:'hands_on_hips', ease:'quick', loop:'jitter'}]));
    return P;
  }

  if (n === 'trigger') {
    const kface = faceAt(u, [[0.45,'sharp:angry'],[0.72,'sharp:shock']], 'sharp:calm');
    const lface = faceAt(u, [[0.42,'wide:smug'],[0.70,'cute:happy']], 'wide:smug');
    P.push(animChar({who:'kid', p:[-0.45,0,8.85], ry:0.26, expr:exprOf(kface), face:kface, t, blink:true}, t, [
      {at:c.t0, pose:'stop_both', ease:'snap', loop:'breathe_panic'},
      {at:c.t0+(c.t1-c.t0)*0.6, pose:'arms_crossed', ease:'quick'}]));
    P.push(animChar({who:'leo', p:[0.45,0,8.95], ry:-0.55, expr:exprOf(lface), face:lface, t, blink:true}, t, [
      {at:c.t0, pose:'slump', ease:'quick', loop:'sway'},
      {at:c.t0+(c.t1-c.t0)*0.42, pose:'point_down', ease:'snap', loop:'nod'},
      {at:c.t0+(c.t1-c.t0)*0.76, pose:'beg_grab', ease:'snap'}]));
    return P;
  }

  if (n === 'refuse') {
    const kface = faceAt(u, [[0.42,'sharp:angry_big'],[0.72,'sharp:angry']], 'sharp:angry');
    const lface = faceAt(u, [[0.48,'cute:shock'],[0.80,'wide:sad']], 'cute:shock');
    P.push(animChar({who:'kid', p:[-0.35,0,8.8], ry:0.34, expr:'angry', face:kface, t, blink:false}, t, [
      {at:c.t0, pose:'point_accuse', ease:'snap', loop:'jitter'},
      {at:c.t0+(c.t1-c.t0)*0.5, pose:'pull_open', ease:'snap'}]));
    P.push(animChar({who:'leo', p:[0.35,0,8.8], ry:-0.42, expr:'wow', face:lface, t, blink:true}, t, [
      {at:c.t0, pose:'recoil', ease:'snap', loop:'tremble'}]));
    return P;
  }

  if (n === 'escalate') {
    // Kadhir creeps closer to the bench (still 3/4 toward camera, never back-turned); Krishnan watches in dread.
    const z = lerp(9.1, 8.52, sm(0, 0.75, u));
    const kface = faceAt(u, [[0.40,'sharp:worried'],[0.68,'sharp:angry_big'],[0.88,'sharp:shock']], 'sharp:worried');
    const lface = faceAt(u, [[0.45,'wide:smug'],[0.68,'cute:happy'],[0.85,'cute:shock']], 'wide:smug');
    P.push(animChar({who:'leo', p:[0.38,0,z], ry:-0.48, walk:u*2.2, stepLen:0.32, stride:u<0.72?0.6:0.08, expr:exprOf(lface), face:lface, t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'quick'},
      {at:c.t0+(c.t1-c.t0)*0.68, pose:'reach_down', ease:'snap', loop:'tremble'}]));
    P.push(animChar({who:'kid', p:[-0.45,0,8.9], ry:0.42, expr:exprOf(kface), face:kface, t, blink:false}, t, [
      {at:c.t0, pose:'stop_both', ease:'snap', loop:'tremble'},
      {at:c.t0+(c.t1-c.t0)*0.7, pose:'rant_fist', ease:'snap'}]));
    return P;
  }

  if (n === 'stop') {
    const kface = faceAt(u, [[0.38,'sharp:angry_big'],[0.72,'sharp:shock_big']], 'sharp:angry_big');
    const lface = faceAt(u, [[0.36,'cute:shock'],[0.72,'Scared+yellingsad+TearDrop']], 'cute:shock');
    P.push(animChar({who:'leo', p:[0.28,0,8.55], ry:-0.45, expr:'wow', face:lface, t, blink:false}, t, [
      {at:c.t0, pose:'recoil', ease:'snap', loop:'tremble'}]));
    P.push(animChar({who:'kid', p:[-0.08,0,8.7], ry:0.55, expr:'angry', face:kface, t, blink:false}, t, [
      {at:c.t0, pose:'grab_latch', ease:'snap', loop:'jitter'},
      {at:c.t0+(c.t1-c.t0)*0.5, pose:'point_accuse', ease:'snap'}]));
    return P;
  }

  if (n === 'escape') {
    // Both run diagonally toward the bus while still turned 3/4 toward camera (faces readable, no backs).
    const xk = lerp(-0.25, -1.55, sm(0, 0.85, u));
    const xl = lerp(0.25, -0.95, sm(0, 0.85, u));
    const z = lerp(8.9, 10.0, sm(0, 0.85, u));
    const kface = faceAt(u, [[0.22,'sharp:shock_big'],[0.58,'sharp:angry_big']], 'sharp:shock_big');
    const lface = faceAt(u, [[0.3,'cute:shock_big'],[0.70,'cute:happy']], 'cute:shock_big');
    P.push(animChar({who:'kid', p:[xk,0,z], ry:0.52, walk:u*4.8, stepLen:0.38, stride:0.9, run:0.85, expr:'scared', face:kface, t, blink:false}, t, [{at:c.t0, pose:'run', ease:'quick', loop:'nod'}]));
    P.push(animChar({who:'leo', p:[xl,0,z+0.18], ry:-0.38, walk:u*4.6, stepLen:0.36, stride:0.9, run:0.8, expr:'scared', face:lface, t, blink:false}, t, [{at:c.t0, pose:'run', ease:'quick', loop:'nod'}]));
    return P;
  }

  if (n === 'callback') {
    // Bus-interior vignette: Kadhir is safe on the seat beside a horrified Krishnan; the bench outside keeps the mark.
    const kface = faceAt(u, [[0.55,'sharp:shock_big'],[0.80,'sharp:angry']], 'sharp:shock');
    const lface = faceAt(u, [[0.30,'cute:happy'],[0.62,'wide:smug']], 'cute:happy');
    P.push(animChar({who:'kid', p:[-0.45,0,9.0], ry:0.18, sit:0.85, sitFix:true, expr:'wow', face:kface, t, blink:true}, t, [
      {at:c.t0, pose:'hands_on_head', ease:'snap', loop:'tremble'}]));
    P.push(animChar({who:'leo', p:[0.45,0,9.05], ry:-0.22, sit:0.85, sitFix:true, expr:'grin', face:lface, t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'quick', loop:'sway'}]));
    return P;
  }

  return P;
}
