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

const MASTER_P: [number, number, number] = [0.15, 0, 8.9];
const MASTER_SIDE: [number, number, number] = [2.65, 0.26, 9.45]; // T8 hovering veshti clear of stall corner post
const KRISH_STOP: [number, number] = [-1.15, 10.05];
const GATE_POS: [number, number] = [-13.05, 9.85]; // Isolated Scene 2 gate zone (~12m away from TeaStall!)
export const GATE_SCENE_T = 50.32;

function master(t: number, c: ReturnType<typeof cutAt>, pose: Parameters<typeof evalAnim>[1][number]['pose'], loop?: string, p: [number, number, number] = MASTER_P, ry = 0.08, face: RobloxP['face'] = 'sleepy:calm', noFeet = false): RobloxP {
  return animChar({who:'dad', p, ry, expr:'neutral', face, t, blink:true, noFeet}, t, [
    {at:c.t0, pose, ease:'smooth', ...(loop ? {loop} : {})}]);
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const P: RobloxP[] = [];
  const dur = c.t1 - c.t0;

  if (n === 't1' || n === 't2') {
    // Opening dolly: streetlight reflection -> kettle. Owner a dim silhouette deep in the stall.
    P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't3') {
    // Stall wide: owner waiting inside, street empty.
    P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't4') {
    // Krishnan sprints in fast from street-left under lantern light, panting hard as he slows to a stop.
    const runK = sm01(u / 0.68);
    const kx = lerp(-4.2, KRISH_STOP[0], runK);
    const moving = u < 0.68;
    const bobY = moving ? Math.abs(Math.sin(t * 9.5)) * 0.055 : 0;
    const ry = lerp(1.32, 1.95, sm01((u - 0.56) / 0.40));
    P.push(animChar({who:'kid', p:[kx, bobY, KRISH_STOP[1]], ry, expr:'neutral', face:'sharp:worried', t, blink:true, stride: moving ? 1.50 : 0}, t, [
      {at:c.t0, pose:{torso:[18,0,0], head:[10,0,0]}, ease:'smooth', loop:'breathe_panic'},
      {at:c.t0 + dur * 0.68, pose:{torso:[10,0,0], head:[6,-12,0]}, ease:'smooth', loop:'breathe_panic'}]));
    P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't5') {
    // Watch check (24.48..27.0s): bent arm up to check 3:14 watch dial, then lowers arm worried as footsteps stop.
    const face = u < 0.38 ? 'brow:calm' : 'wide:worried';
    P.push(animChar({who:'kid', p:[KRISH_STOP[0], 0, KRISH_STOP[1]], ry: 1.95, expr:'neutral', face, t, blink:true}, t, [
      {at:c.t0, pose:{armR:[58,-18,78], torso:[10,0,0], head:[24,12,0]}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + dur * 0.36, pose:{armR:[12,-10,20], torso:[6,0,0], head:[6,-14,0]}, ease:'smooth', loop:'breathe_panic'}]));
    P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't6') {
    // Counter silhouette (0..0.34) -> high-arc luminous tea pour right on "Piththala tumbler-larundhu..." (0.34..1.0).
    P.push(animChar({who:'kid', p:[KRISH_STOP[0], 0, KRISH_STOP[1]], ry: 2.45, expr:'neutral', face:'brow:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[18,-10,25], torso:[8,0,0], head:[10,6,0]}, ease:'smooth'}]));
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.08, expr:'neutral', face:'sleepy:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[20,6,22], armL:[10,10,20], torso:[4,0,0], head:[12,0,0]}, ease:'smooth'},
      {at:c.t0 + dur * 0.34, pose:{armR:[128,6,30], armL:[10,10,20], torso:[6,0,0], head:[16,0,0]}, ease:'smooth',
       loop:{ch:'armR', axis:0, amp:3, hz:0.9}}]));
    return P;
  }
  if (n === 't7') {
    // Owner lean-in whisper (mouth sync here); Krishnan locked still.
    P.push(animChar({who:'kid', p:[KRISH_STOP[0], 0, KRISH_STOP[1]], ry: 2.45, expr:'neutral', face:'wide:worried', t, blink:true}, t, [
      {at:c.t0, pose:'rest', ease:'smooth'}]));
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.06, expr:'neutral', face:'sharp:angry', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[42,10,22], armL:[12,12,20], torso:[17,0,0], head:[20,0,0]}, ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }
  if (n === 't8') {
    // No-feet reveal: owner hovers at y=0.26 clear of stall post (noFeet hides thighs+shins+feet inside wide veshti);
    // Krishnan faces MASTER_SIDE (ry=1.72), looks down, then backward-jumps with wide terrified eyes (no blink!).
    const jump = sm01((u - 0.42) / 0.14);
    const kFace = u < 0.42 ? 'wide:shock' : 'wide:shock_big';
    const kExpr = u < 0.42 ? 'neutral' : 'scared';
    P.push(animChar({who:'kid', p:[KRISH_STOP[0] - 0.30 * jump, 0, KRISH_STOP[1] + 0.35 * jump], ry: 1.72, expr:kExpr, face:kFace, t, blink:false}, t, [
      {at:c.t0, pose:{head:[24,8,0], torso:[12,0,0]}, ease:'quick'},
      {at:c.t0 + dur * 0.42, pose:{armL:[118,42,22], armR:[118,42,22], torso:[-8,0,0], head:[-14,0,0]}, ease:'snap', rise:0.35},
      {at:c.t0 + dur * 0.62, pose:{armL:[90,35,25], armR:[90,35,25], torso:[-4,0,0], head:[-8,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    P.push(master(t, c, {torso:[8,0,0], head:[16,0,0], armL:[8,10,18], armR:[8,10,18]}, undefined, MASTER_SIDE, -1.25, 'sharp:smug', true));
    return P;
  }
  if (n === 't9') {
    // Two-scene rapid chase:
    // Part A (t < 50.30, Tea Scene): bursts from stall (-1.15 -> -6.8) with TeaStall behind, zero gate ahead.
    // Part B (t >= 50.30, Forest Gate Scene): sprints down dark muddy forest trail (-7.0 -> -13.05) into isolated gate, zero tea stall!
    const inGate = t >= GATE_SCENE_T;
    let kx = -1.15, kz = 10.05, moving = false;
    if (!inGate) {
      const u1 = cl01((t - 47.65) / (GATE_SCENE_T - 47.65));
      kx = lerp(KRISH_STOP[0], -6.8, Math.pow(u1, 1.15));
      kz = 10.05;
      moving = t > 47.72;
    } else {
      const u2 = cl01((t - GATE_SCENE_T) / 5.75);
      kx = lerp(-7.0, GATE_POS[0], Math.pow(u2, 1.05));
      kz = lerp(10.02, GATE_POS[1], u2);
      moving = u2 < 0.96;
    }
    const bobY = moving ? Math.abs(Math.sin(t * 10.5)) * 0.07 : 0;
    P.push(animChar({who:'kid', p:[kx, bobY, kz], ry: -Math.PI / 2 - 0.15, expr:'scared', face:'wide:shock_big', t, blink:false, stride: moving ? 1.60 : 0}, t, [
      {at:c.t0, pose:{torso:[26,0,0], head:[14,0,0], drop:0.25}, ease:'quick'},
      {at:c.t0 + dur * 0.08, pose:{torso:[24,0,0], head:[6,0,0]}, ease:'quick', loop:'breathe_panic'},
      {at:GATE_SCENE_T + 0.15, pose:{torso:[18,0,0], head:[0,-60,0]}, ease:'quick'},
      {at:GATE_SCENE_T + 1.85, pose:{torso:[16,-16,0], head:[0,-56,0]}, ease:'quick'},
      {at:GATE_SCENE_T + 3.20, pose:{torso:[26,0,0], head:[8,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    if (!inGate) P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't10') {
    // Gate impact at isolated Forest Gate Scene (no Tea Master mounted!)
    P.push(animChar({who:'kid', p:[GATE_POS[0] + 0.04, 0, GATE_POS[1]], ry: -Math.PI / 2 - 0.15, expr:'scared', face:'wide:shock_big', t, blink:false}, t, [
      {at:c.t0, pose:{armL:[70,30,20], armR:[70,-30,20], torso:[-6,0,0], head:[-10,0,0]}, ease:'cut'}]));
    return P;
  }
  if (n === 't11') {
    // Frozen world at isolated Forest Gate Scene: crouch beside gate facing brass key (-13.15, 9.35).
    P.push(animChar({who:'kid', p:[-12.82, 0, 8.75], ry: -0.45, expr:'neutral', face:'wide:worried', t, blink:true}, t, [
      {at:c.t0, pose:{torso:[20,0,0], head:[24,0,0], armR:[34,-10,24], drop:0.20}, ease:'cut'},
      {at:c.t0 + dur * 0.35, pose:{torso:[24,0,0], head:[26,0,0], armR:[74,-12,18]}, ease:'quick'},
      {at:c.t0 + dur * 0.62, pose:{torso:[16,0,0], head:[18,0,0], armR:[48,-10,50]}, ease:'quick'}]));
    return P;
  }
  if (n === 't12') {
    // Frozen world: stepped back behind frame so legs never block NotePaper macro.
    P.push(animChar({who:'kid', p:[-12.40, 0, 10.95], ry: -2.35, expr:'neutral', face:'wide:shock', t, blink:false}, t, [
      {at:c.t0, pose:{torso:[20,0,0], head:[28,0,0], armR:[38,-10,40], drop:0.25}, ease:'cut'}]));
    return P;
  }
  return P;
}
