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

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const P: RobloxP[] = [];

  if (n === 'hook' || n === 'price' || n === 'storm' || n === 'empty' || n === 'twist') return P;

  if (n === 'world') {
    P.push(animChar({who:'mom', p:[-1.6,0,8.9], ry:0.2, expr:'worried', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    P.push(animChar({who:'nina', p:[1.7,0,9.0], ry:-0.2, expr:'worried', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'smooth', loop:'shake'}]));
    P.push(animChar({who:'kid', p:[-0.4,0,9.1], ry:0.1, expr:'tired', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'smooth', loop:'breathe_panic'}]));
    P.push(animChar({who:'leo', p:[0.5,0,9.25], ry:-0.1, expr:'neutral', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'quick', loop:'nod'}]));
    return P;
  }

  if (n === 'me') {
    P.push(animChar({who:'kid', p:[-0.45,0,8.9], ry:0.18, expr:'worried', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'quick', loop:'breathe_panic'}]));
    P.push(animChar({who:'leo', p:[0.55,0,9.1], ry:-0.35, expr:'smile', t, blink:true}, t, [{at:c.t0, pose:'wave', ease:'quick', loop:'wave'}]));
    return P;
  }

  if (n === 'trigger') {
    P.push(animChar({who:'kid', p:[-0.45,0,8.85], ry:0.25, expr:'worried', t, blink:true}, t, [{at:c.t0, pose:'stop_both', ease:'snap', loop:'shake'}]));
    P.push(animChar({who:'leo', p:[0.45,0,8.95], ry:-0.65, expr:'grin', t, blink:true}, t, [{at:c.t0, pose:'point_door', ease:'snap', loop:'nod'}]));
    return P;
  }

  if (n === 'refuse') {
    P.push(animChar({who:'kid', p:[-0.35,0,8.8], ry:0.35, expr:'scared', t, blink:false}, t, [{at:c.t0, pose:'beg_grab', ease:'snap', loop:'shake'}]));
    P.push(animChar({who:'leo', p:[0.35,0,8.8], ry:-0.45, expr:'smile', t, blink:true}, t, [{at:c.t0, pose:'shrug', ease:'quick'}]));
    return P;
  }

  if (n === 'escalate') {
    const z = lerp(9.0, 8.45, sm(0,0.8,u));
    P.push(animChar({who:'leo', p:[0.35,0,z], ry:Math.PI, walk:u*2.0, stepLen:0.32, stride:u<0.85?0.8:0.1, expr:'grin', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'quick'},{at:c.t0+0.7, pose:'reach', ease:'snap'}]));
    P.push(animChar({who:'kid', p:[-0.45,0,8.9], ry:0.6, expr:'scared', t, blink:false}, t, [{at:c.t0, pose:'shock', ease:'snap', loop:'tremble'}]));
    return P;
  }

  if (n === 'stop') {
    P.push(animChar({who:'leo', p:[0.25,0,8.55], ry:Math.PI+0.4, expr:'wow', t, blink:false}, t, [{at:c.t0, pose:'recoil', ease:'snap'}]));
    P.push(animChar({who:'kid', p:[-0.05,0,8.7], ry:0.8, expr:'angry', t, blink:false}, t, [{at:c.t0, pose:'grab_latch', ease:'snap', loop:'shake'}]));
    return P;
  }

  if (n === 'escape') {
    const xk = lerp(-0.2, -1.8, sm(0,1,u));
    const xl = lerp(0.2, -1.4, sm(0,1,u));
    const z = lerp(8.9, 10.2, sm(0,1,u));
    P.push(animChar({who:'kid', p:[xk,0,z], ry:Math.PI+0.1, walk:u*5, stepLen:0.38, stride:1.0, expr:'scared', t, blink:false}, t, [{at:c.t0, pose:'run', ease:'quick', loop:'nod'}]));
    P.push(animChar({who:'leo', p:[xl,0,z+0.2], ry:Math.PI+0.05, walk:u*4.8, stepLen:0.36, stride:1.0, expr:'scared', t, blink:false}, t, [{at:c.t0, pose:'run', ease:'quick', loop:'nod'}]));
    return P;
  }

  if (n === 'callback') {
    P.push(animChar({who:'kid', p:[-0.25,0,9.1], ry:0.1, expr:'scared', t, blink:false}, t, [{at:c.t0, pose:'hands_on_head', ease:'snap', loop:'tremble'}]));
    P.push(animChar({who:'leo', p:[0.45,0,9.2], ry:-0.2, expr:'smile', t, blink:true}, t, [{at:c.t0, pose:'rest', ease:'smooth'}]));
    return P;
  }

  return P;
}
