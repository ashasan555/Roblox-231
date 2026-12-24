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
export const STALL: [number, number, number] = [0, 0, 8.3];

function animChar(base: Omit<RobloxP,'anim'>, t:number, keys: Parameters<typeof evalAnim>[1]): RobloxP {
  const walking = (base.stride ?? 0) > 0.08;
  const ev = evalAnim(t, keys, {walking, sitting: !!base.sit});
  const p = applySlide(base.p, base.ry, ev.slideWorld);
  return {...base, p, ry: base.ry + ev.spinRad, anim: ev.anim};
}

// The tea master ("MasterTeaHand"): one calm figure behind the counter in every scene.
export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const P: RobloxP[] = [];

  if (n === 'beacon') {
    // Distant silhouette inside the glowing stall (upright, barely breathing).
    P.push(animChar({who:'dad', p:[0.3,0,8.85], ry:0.1, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  if (n === 'pour') {
    // Mid-pour: arm raised forward holding the tumbler over the glass, head upright.
    // (reach_down bends the torso 42deg — head filled close frames in v1 audit; custom gentle pose instead.)
    P.push(animChar({who:'dad', p:[0.15,0,8.9], ry:0.08, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[105,8,25], armL:[10,10,20], torso:[8,0,0], head:[12,0,0]}, ease:'smooth',
       loop:{ch:'armR', axis:0, amp:4, hz:1.2}}]));
    return P;
  }
  if (n === 'stillness') {
    // Wiping the counter: gentle forward arm with a slow side-to-side wipe, head upright; rest at the end.
    P.push(animChar({who:'dad', p:[0.1,0,8.95], ry:0.05, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[62,18,12], armL:[10,10,20], torso:[14,0,0], head:[16,0,0]}, ease:'smooth',
       loop:{ch:'armR', axis:1, amp:10, hz:0.8}},
      {at:c.t0+(c.t1-c.t0)*0.65, pose:'rest', ease:'smooth'}]));
    return P;
  }
  if (n === 'promise') {
    // Still, watching the rain — the lone warm figure in the wide pull-back.
    P.push(animChar({who:'dad', p:[0.2,0,8.9], ry:0.12, expr:'neutral', face:'classic:calm', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  return P;
}
