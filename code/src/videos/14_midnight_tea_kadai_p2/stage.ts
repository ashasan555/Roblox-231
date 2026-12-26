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
const seg = (t: number, a: number, b: number) => sm01((t - a) / (b - a));

// ---- shared world paths (stage + set props stay in lockstep) ----
export const MASTER_P: [number, number, number] = [0.15, 0, 8.9];      // inside TeaStall behind counter
export const SHUTTER_SPOT: [number, number] = [-3.55, 8.55];              // Krishnan south of TempleShutter
export const GATE_WATCH_SPOT: [number, number] = [-12.35, 10.95];         // stepped back SE of gate (p1 t12 staging)
export const GATE_UNLOCK_SPOT: [number, number] = [-12.80, 10.55];        // crouch at padlocks (south-east of latch)

// T3 backward sprint east: gate-road -> shutter front. x(t), z(t)
export function krishEastAt(t: number): {x: number; z: number} {
  const run = Math.pow(cl01((t - 31.60) / (38.94 - 31.60)), 1.10);
  return {x: lerp(-10.80, -4.75, run), z: lerp(10.15, 9.70, run)};
}
// T6 sprint west back to gate
export function krishWestAt(t: number): {x: number; z: number} {
  const run = Math.pow(cl01((t - 67.90) / (73.04 - 67.90)), 1.08);
  return {x: lerp(-3.55, -12.55, run), z: lerp(8.55, 9.90, run)};
}
// KovilNizhal ghost: advances when unobserved, stone-freezes when looked at, dissolves in shutter light.
export function ghostAt(t: number): {x: number; y: number; z: number; scale: number; moving: number; visible: boolean} {
  let x = -14.2, y = 0.16, z = 9.30, moving = 0;
  if (t < 16.64) return {x, y, z, scale: 1, moving: 0, visible: false};
  if (t < 21.02) { moving = 0.35; }                                     // dragging shuffle in mist
  else if (t < 24.24) { moving = 0; }                                   // frozen under his stare
  else if (t < 25.80) { const u = sm01((t - 24.24) / 1.56); x = lerp(-14.2, -11.7, u); y = 0.16 + Math.sin(u * Math.PI) * 0.55; moving = 1; }
  else if (t < 31.60) { x = -11.7; }
  else if (t < 38.94) { const kx = krishEastAt(t).x; x = kx - 2.6; z = 9.42; moving = 0.8; }
  else if (t < 49.46) { x = -7.35; z = 9.48; }
  else if (t < 52.44) { const u = sm01((t - 49.46) / 2.98); return {x: -7.35, y: y - 0.35 * u, z, scale: 1 - 0.72 * u, moving: 0, visible: u < 0.98}; }
  else return {x, y, z, scale: 1, moving: 0, visible: false};
  return {x, y, z, scale: 1, moving, visible: true};
}
// Tea Master trail (T6 lunge -> T7 halt east of gate -> golden fade behind gate)
export function masterTrailAt(t: number): {p: [number, number, number]; ry: number} | null {
  if (t < 67.90) return null;
  if (t < 73.04) { const k = krishWestAt(t); const bob = Math.abs(Math.sin(t * 9.0)) * 0.05; return {p: [k.x + 2.9, 0.30 + bob, k.z - 0.45], ry: -1.55}; }
  const adv = sm01((t - 73.04) / 2.5);
  return {p: [lerp(-9.65, -10.55, adv), 0.28, 9.55], ry: -1.55};
}
// Krishnan world pos helper for carried-key props in set.tsx (t4-t9)
export function krishPosAt(t: number): {p: [number, number, number]; ry: number} {
  if (t < 16.64) return {p: [GATE_WATCH_SPOT[0], 0, GATE_WATCH_SPOT[1]], ry: 0.35};
  if (t < 25.80) return {p: [-11.0 + (t > 24.24 ? 0.15 : 0), 0, 10.15], ry: -1.66};
  if (t < 39.10) { const e = krishEastAt(t); return {p: [e.x, 0, e.z], ry: -1.66}; }
  if (t < 67.78) return {p: [SHUTTER_SPOT[0], 0, SHUTTER_SPOT[1]], ry: 0.55};
  if (t < 73.04) { const w = krishWestAt(t); return {p: [w.x, Math.abs(Math.sin(t * 10.5)) * 0.06, w.z], ry: -1.62}; }
  if (t < 77.18) return {p: [-14.15, 0, 10.35], ry: -1.57};
  return {p: [-15.25, 0, 10.10], ry: 0.62};
}

function masterStall(t: number, c: ReturnType<typeof cutAt>, pose: Parameters<typeof evalAnim>[1][number]['pose']): RobloxP {
  return animChar({who:'dad', p:MASTER_P, ry:0.08, expr:'neutral', face:'sleepy:calm', t, blink:true}, t, [
    {at:c.t0, pose, ease:'smooth', loop:'breathe_panic'}]);
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const P: RobloxP[] = [];

  if (n === 't1') {
    if (t < 3.84) {
      // WS callback opener: Mylapore Tea Kadai + flickering streetlamp + footless Tea Master behind counter.
      P.push(masterStall(t, c, 'rest'));
      return P;
    }
    if (t < 6.08) {
      // Gate scene: crouch SE of padlock#1, first key turns (padlock opens in set at ~5.3s).
      const turn = seg(t, 5.0, 5.6);
      P.push(animChar({who:'kid', p:[-12.80, 0, 9.28], ry: -0.55, expr:'neutral', face: turn > 0.5 ? 'brow:calm' : 'sharp:worried', t, blink:true}, t, [
        {at:c.t0 + 3.84, pose:{torso:[22,0,0], head:[26,0,0], armR:[52,-14,26], drop:0.25}, ease:'cut'},
        {at:c.t0 + 5.0, pose:{torso:[20,0,0], head:[22,0,0], armR:[62,-10,34]}, ease:'quick'},
        {at:c.t0 + 5.6, pose:{torso:[14,0,0], head:[16,0,0], armR:[38,-12,30]}, ease:'smooth'}]));
      return P;
    }
    if (t < 8.78) {
      // Steps back SE as note slides out at gate base; crouch-read from behind frame (p1 macro staging).
      const back = seg(t, 6.08, 6.70);
      const px = lerp(-12.80, GATE_WATCH_SPOT[0], back), pz = lerp(9.28, GATE_WATCH_SPOT[1], back);
      const ry = lerp(-0.55, -2.35, back);
      P.push(animChar({who:'kid', p:[px, 0, pz], ry, expr:'neutral', face:'wide:worried', t, blink:true}, t, [
        {at:c.t0 + 6.08, pose:{torso:[20,0,0], head:[28,0,0], armR:[38,-10,40], drop:0.25}, ease:'cut'}]));
      return P;
    }
    if (t < 10.98) {
      // Rises, turns south to camera holding the note: "Thappikka innum rendu saavi venum."
      const turn = seg(t, 8.78, 9.40);
      const ry = lerp(-2.35, 0.35, turn);
      P.push(animChar({who:'kid', p:[GATE_WATCH_SPOT[0], 0, GATE_WATCH_SPOT[1]], ry, expr:'worried', face:'wide:shock', t, blink:false}, t, [
        {at:c.t0 + 8.78, pose:{torso:[16,0,0], head:[18,0,0], armR:[46,-16,52], drop:0.18}, ease:'smooth'},
        {at:c.t0 + 9.60, pose:{torso:[10,0,0], head:[12,-8,0], armR:[40,-14,48]}, ease:'quick', loop:'breathe_panic'}]));
      return P;
    }
    // 10.98..16.64 WORLD FREEZE: wrist raised to stopped 3:15 watch, rain hanging mid-air (set fxT frozen).
    P.push(animChar({who:'kid', p:[GATE_WATCH_SPOT[0], 0, GATE_WATCH_SPOT[1]], ry: 0.50, expr:'neutral', face:'brow:calm', t, blink:true}, t, [
      {at:c.t0 + 10.98, pose:{armR:[58,-18,78], torso:[10,0,0], head:[24,12,0]}, ease:'quick'},
      {at:c.t0 + 12.30, pose:{armR:[58,-18,78], torso:[8,0,0], head:[20,10,0]}, ease:'smooth'}]));
    return P;
  }

  if (n === 't2') {
    // Lane road: dragging sound -> turn -> distant uruvam -> blinkless freeze -> fly-in -> stone freeze.
    const turn = seg(t, 17.10, 19.30);
    const ry = lerp(0.85, -1.66, turn);
    const flinch = seg(t, 24.24, 24.70) * (t < 25.80 ? 1 : 0.4);
    const face = t < 21.02 ? 'wide:worried' : (t < 25.80 ? 'wide:shock_big' : 'wide:shock');
    const blink = t >= 21.02 && t < 29.36 ? false : true;
    P.push(animChar({who:'kid', p:[-11.0 + 0.18 * flinch, 0, 10.15], ry, expr: t >= 21.02 ? 'scared' : 'worried', face, t, blink}, t, [
      {at:c.t0, pose:{armL:[30,24,20], armR:[30,24,20], torso:[12,0,0], head:[8,0,0], drop:0.22}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + 2.56, pose:{armL:[18,18,18], armR:[54,-14,30], torso:[12,0,0], head:[6,-18,0]}, ease:'smooth'},
      {at:c.t0 + 7.60, pose:{armL:[118,42,22], armR:[118,42,22], torso:[-8,0,0], head:[-12,0,0]}, ease:'snap', rise:0.30},
      {at:c.t0 + 9.16, pose:{armL:[70,30,24], armR:[70,30,24], torso:[4,0,0], head:[2,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    return P;
  }

  if (n === 't3') {
    // Backward eye-locked sprint east (facing ghost west, 20deg lean, Disney bob), panic glances.
    const e = krishEastAt(t);
    const moving = t > 31.55 && t < 38.55;
    const bobY = moving ? Math.abs(Math.sin(t * 10.5)) * 0.07 : 0;
    const glance = (t > 33.40 && t < 34.60) || (t > 36.20 && t < 37.10);
    const face = t < 31.60 ? 'wide:shock' : 'wide:shock_big';
    P.push(animChar({who:'kid', p:[e.x, bobY, e.z], ry: -1.66, expr:'scared', face, t, blink:false, stride: moving ? 1.55 : 0}, t, [
      {at:c.t0, pose:{torso:[20,0,0], head:[8,0,0], drop:0.25}, ease:'quick'},
      {at:c.t0 + 2.24, pose:{torso:[24,0,0], head:[6,0,0]}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + 4.04, pose:{torso:[20,0,0], head:[4,-58,0]}, ease:'quick'},
      {at:c.t0 + 5.24, pose:{torso:[22,0,0], head:[4,0,0]}, ease:'quick'},
      {at:c.t0 + 6.84, pose:{torso:[20,0,0], head:[4,-52,0]}, ease:'quick'},
      {at:c.t0 + 7.90, pose:{torso:[20,0,0], head:[10,0,0]}, ease:'quick'}]));
    void glance;
    return P;
  }

  if (n === 't4') {
    // Arrive at shutter -> turn -> yank it up (arms overhead) -> golden orb in hands -> Key#2 -> search.
    const faceK = t < 49.46 ? 'wide:shock' : (t < 55.44 ? 'brow:calm' : 'wide:worried');
    const blink = t >= 43.28 && t < 49.46 ? false : true;
    const turnRy = lerp(Math.PI, 0.55, seg(t, 41.94, 42.90));
    const ry = t < 41.94 ? Math.PI - 0.25 * seg(t, 39.10, 41.94) : turnRy;
    const stepIn = seg(t, 38.90, 39.60);
    P.push(animChar({who:'kid', p:[lerp(-4.75, SHUTTER_SPOT[0], stepIn), 0, lerp(9.70, SHUTTER_SPOT[1], stepIn)], ry, expr:'scared', face:faceK, t, blink}, t, [
      {at:c.t0, pose:{torso:[14,0,0], head:[16,0,0], armR:[40,-12,20]}, ease:'quick'},
      {at:c.t0 + 2.84, pose:{armL:[150,26,18], armR:[150,26,18], torso:[-10,0,0], head:[-16,0,0]}, ease:'quick'},
      {at:c.t0 + 4.18, pose:{armL:[172,20,14], armR:[172,20,14], torso:[-14,0,0], head:[-20,0,0]}, ease:'snap', rise:0.12},
      {at:c.t0 + 6.20, pose:{armL:[150,24,18], armR:[150,24,18], torso:[-8,0,0], head:[-14,10,0]}, ease:'smooth'},
      {at:c.t0 + 10.36, pose:{armL:[70,30,24], armR:[96,-12,26], torso:[6,0,0], head:[16,0,0]}, ease:'smooth', loop:'breathe_panic'},
      {at:c.t0 + 13.74, pose:{armL:[40,20,20], armR:[64,-14,34], torso:[8,0,0], head:[14,-38,0]}, ease:'smooth'},
      {at:c.t0 + 16.34, pose:{armL:[40,20,20], armR:[58,-14,30], torso:[8,0,0], head:[12,34,0]}, ease:'smooth'}]));
    return P;
  }

  if (n === 't5') {
    // Watch raised to golden light -> dial cracks -> Key#3 emerges -> realization.
    const cracked = t >= 63.40;
    P.push(animChar({who:'kid', p:[SHUTTER_SPOT[0], 0, SHUTTER_SPOT[1]], ry: 0.55, expr: cracked ? 'scared' : 'neutral', face: cracked ? 'wide:shock_big' : 'brow:calm', t, blink: !cracked}, t, [
      {at:c.t0, pose:{armR:[58,-18,78], armL:[24,14,22], torso:[10,0,0], head:[24,12,0]}, ease:'quick'},
      {at:c.t0 + 4.78, pose:{armR:[58,-18,78], armL:[30,16,24], torso:[8,0,0], head:[22,10,0]}, ease:'smooth'},
      {at:c.t0 + 5.30, pose:{armR:[72,-16,70], armL:[66,20,30], torso:[2,0,0], head:[-8,4,0]}, ease:'snap', rise:0.10},
      {at:c.t0 + 7.60, pose:{armR:[62,-16,66], armL:[44,18,28], torso:[6,0,0], head:[6,0,0]}, ease:'smooth', loop:'breathe_panic'}]));
    return P;
  }

  if (n === 't6') {
    // Sprint west to gate, 3 keys in hand; Tea Master lunges behind (noFeet hover).
    const w = krishWestAt(t);
    const bobY = Math.abs(Math.sin(t * 10.5)) * 0.07;
    const mt = masterTrailAt(t);
    const glanceBack = t > 70.40 && t < 71.60;
    P.push(animChar({who:'kid', p:[w.x, bobY, w.z], ry: -1.62, expr:'scared', face:'wide:shock_big', t, blink:false, stride: 1.60}, t, [
      {at:c.t0, pose:{torso:[26,0,0], head:[10,0,0], drop:0.28}, ease:'quick'},
      {at:c.t0 + 0.35, pose:{torso:[24,0,0], head:[8,0,0]}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + 2.62, pose:{torso:[20,0,0], head:[0,-56,0]}, ease:'quick'},
      {at:c.t0 + 3.82, pose:{torso:[22,0,0], head:[6,0,0]}, ease:'quick'}]));
    void glanceBack;
    if (mt) P.push(animChar({who:'dad', p:mt.p, ry:mt.ry, expr:'angry', face:'sharp:angry', t, blink:true, noFeet:true}, t, [
      {at:c.t0, pose:{armL:[96,30,16], armR:[104,24,16], torso:[20,0,0], head:[12,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    return P;
  }

  if (n === 't7') {
    const mt = masterTrailAt(t);
    if (t < 75.90) {
      // Crouch unlocking padlocks #2/#3 (set shackles pop at ~73.9 / ~75.3).
      const work = t > 74.6 ? 1 : 0;
      P.push(animChar({who:'kid', p:[GATE_UNLOCK_SPOT[0], 0, GATE_UNLOCK_SPOT[1]], ry: -0.45, expr:'neutral', face: work ? 'wide:worried' : 'brow:calm', t, blink:true}, t, [
        {at:c.t0, pose:{torso:[24,0,0], head:[28,0,0], armR:[56,-16,28], armL:[30,16,20], drop:0.28}, ease:'cut'},
        {at:c.t0 + 1.70, pose:{torso:[22,0,0], head:[24,0,0], armR:[66,-12,36], armL:[30,16,20]}, ease:'quick'},
        {at:c.t0 + 2.86, pose:{torso:[20,0,0], head:[20,0,0], armR:[48,-14,30], armL:[36,14,22]}, ease:'quick'}]));
    } else if (t < 76.35) {
      // Rise + spin west for the kick.
      const spin = seg(t, 75.90, 76.30);
      P.push(animChar({who:'kid', p:[GATE_UNLOCK_SPOT[0] - 0.22 * spin, 0, GATE_UNLOCK_SPOT[1] - 0.10 * spin], ry: lerp(-0.45, -1.62, spin), expr:'scared', face:'wide:shock_big', t, blink:false}, t, [
        {at:c.t0 + 2.86, pose:{torso:[10,0,0], head:[10,0,0], armR:[40,-20,30], armL:[40,20,30], rise:0.18}, ease:'quick'}]));
    } else {
      // KICK + step through swinging gate.
      const step = seg(t, 76.35, 77.18);
      P.push(animChar({who:'kid', p:[lerp(-13.02, -14.15, step), 0, lerp(10.45, 10.35, step)], ry: -1.62, expr:'scared', face:'wide:shock_big', t, blink:false, stride: step < 0.9 ? 1.2 : 0}, t, [
        {at:c.t0 + 3.31, pose:{legR:[78,0,6], armL:[70,36,24], armR:[30,-30,20], torso:[-12,0,0], head:[-6,0,0]}, ease:'snap'},
        {at:c.t0 + 3.75, pose:{torso:[16,0,0], head:[6,0,0], armL:[40,24,20], armR:[40,24,20]}, ease:'quick', loop:'breathe_panic'}]));
    }
    if (mt) P.push(animChar({who:'dad', p:mt.p, ry:mt.ry, expr:'angry', face:'sharp:angry', t, blink:true, noFeet:true}, t, [
      {at:c.t0, pose:{armL:[96,30,16], armR:[104,24,16], torso:[20,0,0], head:[12,0,0]}, ease:'quick', loop:'breathe_panic'}]));
    return P;
  }

  if (n === 't8') {
    // Golden hour: steps west out of gate, decelerates, turns back SE panting in dawn light.
    const ease = seg(t, 77.18, 79.40);
    const px = lerp(-14.15, -15.25, ease), pz = lerp(10.35, 10.10, ease);
    const ry = lerp(-1.62, 0.62, seg(t, 79.60, 82.20));
    const moving = t < 79.40;
    P.push(animChar({who:'kid', p:[px, moving ? Math.abs(Math.sin(t * 9.5)) * 0.04 : 0, pz], ry, expr:'worried', face:'wide:worried', t, blink:true, stride: moving ? 1.1 : 0}, t, [
      {at:c.t0, pose:{torso:[18,0,0], head:[8,0,0]}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + 5.52, pose:{torso:[10,-10,0], head:[4,-24,0]}, ease:'smooth'}]));
    const mt = masterTrailAt(t);
    if (mt) P.push(animChar({who:'dad', p:mt.p, ry:mt.ry, expr:'neutral', face:'sharp:smug', t, blink:true, noFeet:true}, t, [
      {at:c.t0, pose:{armL:[30,18,18], armR:[30,18,18], torso:[6,0,0], head:[10,0,0]}, ease:'smooth'}]));
    return P;
  }

  if (n === 't9') {
    // Panting CU -> raises wrist -> 3:15 ticking to 3:16 over dawn street. Master faded behind gate.
    const raise = seg(t, 84.20, 85.10);
    const face = t < 86.95 ? 'brow:calm' : 'wide:shock';
    P.push(animChar({who:'kid', p:[-15.25, 0, 10.10], ry: 0.62, expr:'neutral', face, t, blink:true}, t, [
      {at:c.t0, pose:{torso:[14,0,0], head:[16,0,0], armL:[20,16,18], armR:[20,16,18]}, ease:'quick', loop:'breathe_panic'},
      {at:c.t0 + 0.90, pose:{armR:[58,-18,78], torso:[10,0,0], head:[24,12,0]}, ease:'smooth', loop:'breathe_panic'},
      {at:c.t0 + 3.60, pose:{armR:[58,-18,78], torso:[8,0,0], head:[18,8,0]}, ease:'smooth'}]));
    void raise;
    const mt = masterTrailAt(t);
    if (mt) P.push(animChar({who:'dad', p:mt.p, ry:mt.ry, expr:'neutral', face:'sharp:smug', t, blink:true, noFeet:true}, t, [
      {at:c.t0, pose:{armL:[30,18,18], armR:[30,18,18], torso:[6,0,0], head:[10,0,0]}, ease:'smooth'}]));
    return P;
  }

  return P;
}
