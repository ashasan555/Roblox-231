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
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 3.0 + f / 30 / 3600, nStoryCars: 0};
}

function animChar(base: Omit<RobloxP,'anim'>, t:number, keys: Parameters<typeof evalAnim>[1]): RobloxP {
  const walking = (base.stride ?? 0) > 0.08;
  const ev = evalAnim(t, keys, {walking, sitting: !!base.sit});
  const p = applySlide(base.p, base.ry, ev.slideWorld);
  return {...base, p, ry: base.ry + ev.spinRad, anim: ev.anim};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };

// Master behind the counter (present in stall beats); Krishnan arrives in `arrival`, freezes facing him after.
const MASTER_P: [number, number, number] = [0.15, 0, 8.9];
const KRISH_STOP: [number, number] = [-1.15, 10.05];

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const P: RobloxP[] = [];

  if (n === 'hook') {
    // Black + stove flare macro; master is a dim silhouette deep behind the counter.
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.1, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  if (n === 'setup') {
    // Deserted street: nobody. Only the stall glow far right (master tiny inside).
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.1, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  if (n === 'arrival') {
    // Krishnan walks in breathless from street-left, stops abruptly (~55%), checks wristwatch (3:14 AM).
    const walkK = sm01(u / 0.55);
    const kx = lerp(-3.4, KRISH_STOP[0], walkK);
    const moving = u < 0.55;
    P.push(animChar({who:'leo', p:[kx, 0, KRISH_STOP[1]], ry: Math.PI - 0.5, expr:'neutral', face:'classic:calm', t, blink:true, stride: moving ? 0.85 : 0}, t, [
      {at:c.t0, pose:{torso:[8,0,0], head:[10,0,0]}, ease:'smooth', loop:'breathe_panic'},
      {at:c.t0 + (c.t1 - c.t0) * 0.58, pose:{armR:[58,-18,78], torso:[10,0,0], head:[26,12,0]}, ease:'quick'},
      {at:c.t0 + (c.t1 - c.t0) * 0.82, pose:{armR:[40,-10,55], torso:[8,0,0], head:[18,8,0]}, ease:'smooth', loop:'breathe_panic'}]));
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.1, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  if (n === 'encounter') {
    // Krishnan frozen front-left (back to camera); master pours from a high arc.
    P.push(animChar({who:'leo', p:[KRISH_STOP[0], 0, KRISH_STOP[1]], ry: Math.PI - 0.35, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[40,-10,55], torso:[8,0,0], head:[14,6,0]}, ease:'smooth'}]));
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.08, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0 + (c.t1 - c.t0) * 0.08, pose:{armR:[128,6,30], armL:[10,10,20], torso:[6,0,0], head:[16,0,0]}, ease:'smooth',
       loop:{ch:'armR', axis:0, amp:3, hz:0.9}}]));
    return P;
  }
  if (n === 'whisper') {
    // Tea Master leans in, raspy whisper (mouth sync here); Krishnan locked still.
    P.push(animChar({who:'leo', p:[KRISH_STOP[0], 0, KRISH_STOP[1]], ry: Math.PI - 0.35, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth'}]));
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.06, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[42,10,22], armL:[12,12,20], torso:[17,0,0], head:[20,0,0]}, ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  if (n === 'shadow') {
    // Freeze. Krishnan recoils a half-step as the taller wall shadow reveals behind him.
    const rec = sm01((u - 0.3) / 0.3);
    P.push(animChar({who:'leo', p:[KRISH_STOP[0] - 0.18 * rec, 0, KRISH_STOP[1] + 0.28 * rec], ry: Math.PI - 0.3, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[30,-12,40], torso:[-4,0,0], head:[-8,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.08, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  return P;
}
