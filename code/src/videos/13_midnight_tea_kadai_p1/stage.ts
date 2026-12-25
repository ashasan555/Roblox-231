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
const MASTER_SIDE: [number, number, number] = [2.05, 0, 9.2]; // T8 no-feet reveal standing position
const KRISH_STOP: [number, number] = [-1.15, 10.05];
const GATE_POS: [number, number] = [-4.35, 9.85];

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
    // Krishnan runs in from street-left facing East-South-East so his front-3/4 silhouette & stride read cleanly.
    const runK = sm01(u / 0.62);
    const kx = lerp(-3.6, KRISH_STOP[0], runK);
    const moving = u < 0.62;
    const ry = lerp(1.32, 1.95, sm01((u - 0.50) / 0.45));
    P.push(animChar({who:'kid', p:[kx, 0, KRISH_STOP[1]], ry, expr:'neutral', face:'sharp:worried', t, blink:true, stride: moving ? 1.35 : 0}, t, [
      {at:c.t0, pose:{torso:[10,0,0], head:[12,0,0]}, ease:'smooth', loop:'breathe_panic'}]));
    P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't5') {
    // Watch check (3:14): bent arm up facing East-North-East toward camera, head down to wrist dial, then snaps up worried.
    const face = u < 0.68 ? 'brow:calm' : 'wide:worried';
    P.push(animChar({who:'kid', p:[KRISH_STOP[0], 0, KRISH_STOP[1]], ry: 1.95, expr:'neutral', face, t, blink:true}, t, [
      {at:c.t0, pose:{armR:[58,-18,78], torso:[10,0,0], head:[24,12,0]}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + dur * 0.68, pose:{armR:[42,-12,58], torso:[6,0,0], head:[6,-14,0]}, ease:'smooth', loop:'breathe_panic'}]));
    P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't6') {
    // Sudden stop -> high-arc pour. Krishnan frozen facing the master.
    P.push(animChar({who:'kid', p:[KRISH_STOP[0], 0, KRISH_STOP[1]], ry: 2.45, expr:'neutral', face:'brow:calm', t, blink:true}, t, [
      {at:c.t0, pose:{armR:[40,-10,55], torso:[8,0,0], head:[10,6,0]}, ease:'smooth'}]));
    P.push(animChar({who:'dad', p:MASTER_P, ry:0.08, expr:'neutral', face:'sleepy:calm', t, blink:true}, t, [
      {at:c.t0 + dur * 0.08, pose:{armR:[128,6,30], armL:[10,10,20], torso:[6,0,0], head:[16,0,0]}, ease:'smooth',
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
    // No-feet reveal: owner hovers at y=0.24 beside counter (noFeet hides shins+feet completely inside hovering veshti);
    // Krishnan faces MASTER_SIDE (ry=1.78), looks down, then backward-jumps shocked.
    const jump = sm01((u - 0.42) / 0.14);
    const kFace = u < 0.42 ? 'wide:shock' : 'wide:shock_big';
    const kExpr = u < 0.42 ? 'neutral' : 'scared';
    P.push(animChar({who:'kid', p:[KRISH_STOP[0] - 0.30 * jump, 0, KRISH_STOP[1] + 0.35 * jump], ry: 1.78, expr:kExpr, face:kFace, t, blink:true}, t, [
      {at:c.t0, pose:{head:[24,8,0], torso:[12,0,0]}, ease:'quick'},
      {at:c.t0 + dur * 0.42, pose:{armL:[118,42,22], armR:[118,42,22], torso:[-8,0,0], head:[-14,0,0]}, ease:'snap', rise:0.35},
      {at:c.t0 + dur * 0.62, pose:{armL:[90,35,25], armR:[90,35,25], torso:[-4,0,0], head:[-8,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    P.push(master(t, c, {torso:[8,0,0], head:[16,0,0], armL:[8,10,18], armR:[8,10,18]}, undefined, [MASTER_SIDE[0], 0.24, MASTER_SIDE[2]], -1.25, 'sharp:smug', true));
    return P;
  }
  if (n === 't9') {
    // Panicked chase: anticipation crouch, then accelerating sprint to the friend gate, backward glance mid-run.
    const runRaw = cl01((u - 0.08) / 0.70);
    const runK = Math.pow(runRaw, 1.6);
    const kx = lerp(KRISH_STOP[0], GATE_POS[0], runK);
    const kz = lerp(KRISH_STOP[1], GATE_POS[1], runK);
    const moving = u > 0.08 && u < 0.78;
    const bobY = moving ? Math.abs(Math.sin(t * 7.5)) * 0.06 : 0; // sprint hip bob synced to stride
    P.push(animChar({who:'kid', p:[kx, bobY, kz], ry: -Math.PI / 2 - 0.15, expr:'scared', face:'wide:shock_big', t, blink:true, stride: moving ? 1.4 : 0}, t, [
      {at:c.t0, pose:{torso:[26,0,0], head:[16,0,0], drop:0.3}, ease:'quick'},
      {at:c.t0 + dur * 0.14, pose:{torso:[21,0,0], head:[6,0,0]}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + dur * 0.44, pose:{torso:[14,0,0], head:[0,-55,0]}, ease:'quick'},
      {at:c.t0 + dur * 0.54, pose:{torso:[12,-18,0], head:[0,-52,0]}, ease:'quick'},
      {at:c.t0 + dur * 0.68, pose:{torso:[20,0,0], head:[8,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    P.push(master(t, c, 'rest', 'breathe_panic'));
    return P;
  }
  if (n === 't10') {
    // Gate impact, 0-frame hard stop: 0.04m recoil, world frozen (no loops).
    P.push(animChar({who:'kid', p:[GATE_POS[0] + 0.04, 0, GATE_POS[1]], ry: -Math.PI / 2 - 0.15, expr:'scared', face:'wide:shock_big', t, blink:true}, t, [
      {at:c.t0, pose:{armL:[70,30,20], armR:[70,-30,20], torso:[-6,0,0], head:[-10,0,0]}, ease:'cut'}]));
    P.push(master(t, c, 'rest'));
    return P;
  }
  if (n === 't11') {
    // Frozen world: crouch facing KeyAtGate (-4.45, 9.35) and camera cleanly, reach & grab key.
    P.push(animChar({who:'kid', p:[-4.02, 0, 8.65], ry: -0.55, expr:'neutral', face:'wide:worried', t, blink:true}, t, [
      {at:c.t0, pose:{torso:[20,0,0], head:[26,0,0], armR:[34,-10,24], drop:0.22}, ease:'cut'},
      {at:c.t0 + dur * 0.35, pose:{torso:[24,0,0], head:[28,0,0], armR:[74,-12,18]}, ease:'quick'},
      {at:c.t0 + dur * 0.62, pose:{torso:[16,0,0], head:[18,0,0], armR:[48,-10,50]}, ease:'quick'}]));
    P.push(master(t, c, 'rest'));
    return P;
  }
  if (n === 't12') {
    // Frozen world: stepped back behind frame so legs never block NotePaper macro.
    P.push(animChar({who:'kid', p:[-3.70, 0, 10.85], ry: -2.35, expr:'neutral', face:'wide:shock', t, blink:true}, t, [
      {at:c.t0, pose:{torso:[20,0,0], head:[28,0,0], armR:[38,-10,40], drop:0.25}, ease:'cut'}]));
    P.push(master(t, c, 'rest'));
    return P;
  }
  return P;
}
