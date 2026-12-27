import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide} from '../../engine/chars/anim';
import {cutAt} from './cuts';
import {preloadHdFaces} from '../../engine/chars/facepack';

preloadHdFaces([
  'suspicious', 'nervous', 'awkward_grin', 'laughing_fun_face', 'chill',
  'sweat_it_out', 'classic_scared_noob', 'zomg', 'aghast', 'uh_oh',
  'frightful', 'fearless', 'roblox_madness_face', 'happy_d_face', 'smug',
  'anime_surprise', 'overjoyed_smile', 'thinking',
]);

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
// Roblox cast is rendered from ROBLOX() in SetAfter (14_P2 convention): stage().people stays empty,
// camera subjects are `pos:` anchors synced to ROBLOX positions in world space.
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 2.0 + f / 30 / 3600, nStoryCars: 0};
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
const turnTo = (a: number, b: number, u: number) => { let d = ((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * u; };

// ---- shared world anchors (stage + set + takes stay in lockstep) ----
export const KRISH_STUDY: [number, number, number] = [-1.85, 0, 7.85];
export const KADHIR_STUDY: [number, number, number] = [-0.95, 0, 8.75];
export const SENIOR_SPOT: [number, number, number] = [4.35, 0, 6.55];
export const KADHIR_DOOR: [number, number, number] = [4.05, 0, 6.55];
export const KRISH_TWIST: [number, number, number] = [2.85, 0, 7.75];
export const KADHIR_TWIST: [number, number, number] = [4.0, 0, 6.9];

type PathPt = [number, number, number]; // t, x, z
function cumLens(pts: PathPt[]): number[] {
  const out = [0];
  for (let i = 1; i < pts.length; i++) out.push(out[i - 1] + Math.hypot(pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  return out;
}
function pathEval(pts: PathPt[], cum: number[], t: number): {x: number; z: number; dist: number; ang: number} {
  if (t <= pts[0][0]) return {x: pts[0][1], z: pts[0][2], dist: 0, ang: pts.length > 1 ? Math.atan2(pts[1][1] - pts[0][1], pts[1][2] - pts[0][2]) : 0};
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    if (t <= b[0] || i + 2 === pts.length) {
      const u = sm01((t - a[0]) / Math.max(0.001, b[0] - a[0]));
      const dx = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dz);
      return {x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), dist: cum[i] + len * u, ang: len > 0.01 ? Math.atan2(dx, dz) : (i > 0 ? Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]) : 0)};
    }
  }
  const L = pts[pts.length - 1];
  return {x: L[1], z: L[2], dist: cum[cum.length - 1], ang: 0};
}

// Kadhir: study -> arch -> bathroom door (arrive 33.801 = 'thatti,' word) -> twist spot -> CTA backpedal SW
const KADHIR_PATH: PathPt[] = [
  [0, -0.95, 8.75], [31.742, -0.95, 8.75], [32.4, 0.6, 8.8], [32.9, 1.4, 8.55],
  [33.4, 2.8, 7.5], [33.801, 4.05, 6.55], [35.294, 4.05, 6.55], [35.9, 4.0, 6.9],
  [45.071, 4.0, 6.9], [49.6, 3.0, 7.85], [50.77, 3.0, 7.85],
];
const KADHIR_CUM = cumLens(KADHIR_PATH);
export function kadhirPosAt(t: number) { return pathEval(KADHIR_PATH, KADHIR_CUM, t); }

// Krishnan: study -> follows Kadhir in prank -> twist spot -> CTA backpedal SW
const KRISH_PATH: PathPt[] = [
  [0, -1.85, 7.85], [32.2, -1.85, 7.85], [33.2, -0.6, 8.35], [34.2, 1.35, 8.6],
  [35.294, 2.85, 7.75], [45.071, 2.85, 7.75], [49.6, 1.85, 8.55], [50.77, 1.85, 8.55],
];
const KRISH_CUM = cumLens(KRISH_PATH);
export function krishPosAt(t: number) { return pathEval(KRISH_PATH, KRISH_CUM, t); }

// Echo Warden (custom set prop): faint behind bathroom door -> emerges at twist -> glides behind Krishnan.
export function wardenAt(t: number): {p: [number, number, number]; ry: number; amt: number} {
  const ry = -0.45;
  if (t < 5.535) return {p: [5.0, 1.42, 5.3], ry, amt: 0};
  if (t < 10.147) return {p: [5.0, 1.42, 5.3], ry, amt: 0.18 + 0.35 * seg(t, 5.535, 9.8)};
  if (t < 18.161) return {p: [5.0, 1.42, 5.3], ry, amt: 0.5};
  if (t < 27.487) return {p: [5.0, 1.42, 5.3], ry, amt: 0};
  if (t < 31.742) return {p: [5.0, 1.42, 5.3], ry, amt: 0.3 + 0.45 * seg(t, 29.0, 31.22)};
  if (t < 35.294) return {p: [5.0, 1.42, 5.3], ry, amt: 0.75};
  if (t < 36.7) { const u = seg(t, 35.294, 36.7); return {p: [lerp(5.0, 4.55, u), 1.52, lerp(5.3, 5.95, u)], ry, amt: 0.75 + 0.25 * u}; }
  if (t < 40.0) return {p: [4.55, 1.52, 5.95], ry, amt: 1};
  if (t < 41.2) { const u = seg(t, 40.0, 41.2); return {p: [lerp(4.55, 3.55, u), 1.5, lerp(5.95, 6.85, u)], ry, amt: 1}; }
  const u = seg(t, 41.2, 43.5);
  return {p: [lerp(3.55, 3.42, u), 1.52, lerp(6.85, 6.98, u)], ry, amt: 1};
}

const kadhirMoving = (t: number) => (t > 31.742 && t < 33.801) || (t > 35.294 && t < 35.9) || (t > 45.071 && t < 49.6);
const krishMoving = (t: number) => (t > 32.2 && t < 35.294) || (t > 45.071 && t < 49.6);

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const P: RobloxP[] = [];
  const kp = kadhirPosAt(t), np = krishPosAt(t);

  const krishAt = (ry: number, face: string, expr: RobloxP['expr'], keys: Parameters<typeof evalAnim>[1], o: Partial<RobloxP> = {}) =>
    animChar({who: 'kid', p: [np.x, 0, np.z], ry, expr, face, t, blink: false, ...o}, t, keys);
  const kadhirAt = (ry: number, face: string, expr: RobloxP['expr'], keys: Parameters<typeof evalAnim>[1], o: Partial<RobloxP> = {}) =>
    animChar({who: 'leo', p: [kp.x, 0, kp.z], ry, expr, face, t, blink: false, ...o}, t, keys);

  if (n === 'hook') {
    const faceK = t < 2.695 ? 'hd:suspicious' : 'hd:nervous';
    const faceD = t < 2.695 ? 'hd:chill' : 'hd:suspicious';
    P.push(krishAt(-0.38, faceK, 'worried', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [4, -18, 0], armL: [18, 16, 14], armR: [18, 16, 14]}, ease: 'smooth'},
      {at: c.t0 + 2.695, pose: {torso: [14, 0, 0], head: [6, -38, 0], armL: [34, 22, 20], armR: [38, 20, 24], drop: 0.16}, ease: 'quick', loop: 'breathe_panic'}]));
    P.push(kadhirAt(-0.28, faceD, 'neutral', [
      {at: c.t0, pose: {torso: [6, 0, 0], head: [2, -10, 0]}, ease: 'smooth'},
      {at: c.t0 + 2.695, pose: {torso: [10, 0, 0], head: [4, -30, 0], armR: [30, 18, 20]}, ease: 'quick'}]));
    return P;
  }

  if (n === 'price') {
    const faceK = t < 8.514 ? 'hd:nervous' : 'hd:aghast';
    const faceD = t < 8.514 ? 'hd:sweat_it_out' : 'hd:classic_scared_noob';
    P.push(krishAt(-0.42, faceK, 'scared', [
      {at: c.t0, pose: {torso: [12, 0, 0], head: [6, -20, 0], armL: [26, 20, 18], armR: [26, 20, 18], drop: 0.12}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 2.979, pose: {torso: [4, 0, 0], head: [-6, 14, 0], armL: [58, 30, 26], armR: [58, 30, 26]}, ease: 'snap', rise: 0.08},
      {at: c.t0 + 3.75, pose: {torso: [10, 0, 0], head: [2, -8, 0], armL: [40, 24, 22], armR: [40, 24, 22]}, ease: 'quick', loop: 'breathe_panic'}]));
    P.push(kadhirAt(-0.30, faceD, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -14, 0], drop: 0.14}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 2.979, pose: {torso: [2, 0, 0], head: [-4, 18, 0], armL: [52, 26, 24], armR: [52, 26, 24]}, ease: 'snap'}]));
    return P;
  }

  if (n === 'world') {
    // Senior flashback at the bathroom door: shout at the door -> turn to camera -> glasses fall (set prop @16.415 tiles-la).
    const back = seg(t, 13.70, 14.20);
    const px = lerp(SENIOR_SPOT[0], 4.5, back), pz = lerp(SENIOR_SPOT[2], 6.85, back);
    const face = t < 12.166 ? 'hd:fearless' : t < 13.823 ? 'hd:roblox_madness_face' : t < 16.415 ? 'hd:aghast' : 'hd:frightful';
    P.push(animChar({who: 'dad', p: [px, 0, pz], ry: -0.45, expr: t >= 16.415 ? 'scared' : 'angry', face, t, blink: false}, t, [
      {at: c.t0, pose: {armR: [96, 10, 30], torso: [12, -8, 0], head: [4, -16, 0], drop: 0.14}, ease: 'quick'},
      {at: c.t0 + 2.02, pose: {armR: [104, 8, 36], armL: [70, 26, 30], torso: [16, 0, 0], head: [2, 0, 0]}, ease: 'snap', loop: 'breathe_panic'},
      {at: c.t0 + 6.27, pose: {armL: [66, 30, 28], armR: [66, 30, 28], torso: [-4, 0, 0], head: [-8, 0, 0], drop: 0.2}, ease: 'snap'},
      {at: c.t0 + 7.0, pose: {torso: [10, 0, 0], head: [10, 0, 0], armL: [30, 20, 20], armR: [30, 20, 20]}, ease: 'smooth', loop: 'breathe_panic'}]));
    return P;
  }

  if (n === 'setup') {
    const faceK = t < 18.372 ? 'hd:suspicious' : t < 19.43 ? 'hd:thinking' : t < 20.106 ? 'hd:awkward_grin' : 'hd:happy_d_face';
    const faceD = t < 19.43 ? 'hd:chill' : t < 20.106 ? 'hd:awkward_grin' : 'hd:laughing_fun_face';
    P.push(krishAt(-0.38, faceK, 'neutral', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [6, -16, 0], armR: [44, -10, 30], armL: [16, 14, 16]}, ease: 'smooth'},
      {at: c.t0 + 1.69, pose: {torso: [12, 0, 0], head: [10, -8, 0], armR: [52, -14, 34], armL: [24, 16, 20], drop: 0.1}, ease: 'quick'},
      {at: c.t0 + 1.95, pose: {torso: [6, 0, 0], head: [-2, 0, 0], armR: [40, -12, 28], armL: [36, 18, 22]}, ease: 'snap'}], {blink: true}));
    P.push(kadhirAt(-0.28, faceD, 'smile', [
      {at: c.t0, pose: {torso: [5, 0, 0], head: [2, -8, 0]}, ease: 'smooth'},
      {at: c.t0 + 1.27, pose: {torso: [4, 0, 0], head: [-10, 0, 0], armL: [44, 26, 30], armR: [44, 26, 30]}, ease: 'quick', loop: 'laugh'},
      {at: c.t0 + 1.69, pose: {torso: [6, 0, 0], head: [0, 0, 0]}, ease: 'snap'}], {blink: true}));
    return P;
  }

  if (n === 'comedy') {
    const faceK = t < 22.075 ? 'hd:nervous' : t < 24.237 ? 'hd:sweat_it_out' : 'hd:awkward_grin';
    const faceD = t < 24.237 ? 'hd:chill' : t < 26.123 ? 'hd:laughing_fun_face' : 'hd:smug';
    P.push(krishAt(-0.38, faceK, 'worried', [
      {at: c.t0, pose: {torso: [12, 0, 0], head: [8, -34, 0], armL: [30, 22, 20], armR: [30, 22, 20], drop: 0.18}, ease: 'cut', loop: 'breathe_panic'},
      {at: c.t0 + 1.73, pose: {torso: [10, 0, 0], head: [6, -44, 0], armL: [38, 24, 22], armR: [38, 24, 22]}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 5.11, pose: {torso: [14, 0, 0], head: [8, -20, 0], armL: [42, 26, 24], armR: [46, 20, 26]}, ease: 'snap'}]));
    P.push(kadhirAt(-0.28, faceD, 'smile', [
      {at: c.t0, pose: {torso: [4, 0, 0], head: [-4, -10, 0], armL: [20, 18, 18], armR: [20, 18, 18]}, ease: 'smooth'},
      {at: c.t0 + 3.23, pose: {torso: [-4, 0, 0], head: [-16, 0, 4], armL: [64, 34, 30], armR: [96, 6, 24]}, ease: 'snap', loop: 'laugh'},
      {at: c.t0 + 5.11, pose: {torso: [4, 0, 0], head: [-6, -8, 0], armR: [70, -12, 30]}, ease: 'smooth'}]));
    return P;
  }

  if (n === 'knock') {
    const faceK = t < 30.159 ? 'hd:classic_scared_noob' : t < 30.943 ? 'hd:zomg' : 'hd:aghast';
    const faceD = t < 30.159 ? 'hd:uh_oh' : 'hd:classic_scared_noob';
    P.push(krishAt(-0.38, faceK, 'scared', [
      {at: c.t0, pose: {torso: [12, 0, 0], head: [6, -40, 0], drop: 0.2}, ease: 'cut', loop: 'breathe_panic'},
      {at: c.t0 + 2.672, pose: {torso: [2, 0, 0], head: [-8, -30, 0], armL: [84, 34, 28], armR: [84, 34, 28]}, ease: 'snap', rise: 0.14},
      {at: c.t0 + 3.75, pose: {torso: [10, 0, 0], head: [4, -36, 0], armL: [56, 28, 26], armR: [56, 28, 26]}, ease: 'quick', loop: 'breathe_panic'}]));
    P.push(kadhirAt(-0.28, faceD, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -36, 0], drop: 0.18}, ease: 'cut', loop: 'breathe_panic'},
      {at: c.t0 + 2.672, pose: {torso: [0, 0, 0], head: [-6, -26, 0], armL: [76, 30, 26], armR: [76, 30, 26]}, ease: 'snap', rise: 0.12},
      {at: c.t0 + 3.75, pose: {torso: [8, 0, 0], head: [2, -32, 0]}, ease: 'quick', loop: 'breathe_panic'}]));
    return P;
  }

  if (n === 'prank') {
    // Kadhir: playful run east to door, knocks (@32.72), turns SW to camera for "Hello... yaar adhu?"
    const walkingD = kadhirMoving(t);
    const ryD = t < 33.90 ? kp.ang : turnTo(kp.ang, -0.5, seg(t, 33.90, 34.30));
    const faceD = t < 33.801 ? 'hd:laughing_fun_face' : 'hd:happy_d_face';
    P.push(kadhirAt(ryD, faceD, 'smile', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, 0, 0]}, ease: 'quick'},
      {at: c.t0 + 2.06, pose: {armR: [104, 4, 32], torso: [12, -8, 0], head: [2, -12, 0]}, ease: 'snap'},
      {at: c.t0 + 2.33, pose: {armR: [52, -10, 28], torso: [8, 0, 0], head: [0, 0, 0]}, ease: 'quick'},
      {at: c.t0 + 2.67, pose: {armR: [66, -18, 40], armL: [30, 20, 24], torso: [6, 0, 0], head: [0, 10, 0]}, ease: 'smooth'}],
      {walk: kp.dist / 0.34, stepLen: 0.34, stride: walkingD ? 0.95 : 0, run: walkingD ? 0.45 : 0}));
    // Krishnan follows nervously to the twist spot.
    const walkingK = krishMoving(t);
    const ryK = t < 34.415 ? np.ang : turnTo(np.ang, -0.4, seg(t, 34.415, 35.0));
    const faceK = t < 33.801 ? 'hd:nervous' : 'hd:sweat_it_out';
    P.push(krishAt(ryK, faceK, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -20, 0], drop: 0.12}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 2.33, pose: {torso: [12, 0, 0], head: [6, -30, 0]}, ease: 'quick'}],
      {walk: np.dist / 0.5, stepLen: 0.5, stride: walkingK ? 0.9 : 0, run: walkingK ? 0.2 : 0}));
    return P;
  }

  if (n === 'twist') {
    const backStep = kadhirMoving(t);
    const faceK = t < 37.818 ? 'hd:suspicious' : t < 42.066 ? 'hd:zomg' : t < 44.124 ? 'hd:aghast' : 'hd:frightful';
    const faceD = t < 37.818 ? 'hd:suspicious' : t < 42.066 ? 'hd:uh_oh' : t < 44.124 ? 'hd:classic_scared_noob' : 'hd:sweat_it_out';
    P.push(krishAt(-0.38, faceK, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -12, 0], armL: [24, 18, 18], armR: [24, 18, 18], drop: 0.14}, ease: 'cut', loop: 'breathe_panic'},
      {at: c.t0 + 2.524, pose: {torso: [0, 0, 0], head: [-10, 0, 0], armL: [96, 36, 28], armR: [96, 36, 28], drop: 0.22}, ease: 'snap'},
      {at: c.t0 + 6.772, pose: {torso: [8, 0, 0], head: [6, 22, 0], armL: [48, 26, 24], armR: [48, 26, 24]}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 8.83, pose: {torso: [10, 0, 0], head: [4, 34, 0], armL: [40, 24, 22], armR: [40, 24, 22]}, ease: 'quick', loop: 'breathe_panic'}]));
    P.push(kadhirAt(-0.48, faceD, 'scared', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [2, -8, 0], drop: 0.16}, ease: 'cut', loop: 'breathe_panic'},
      {at: c.t0 + 2.524, pose: {torso: [-2, 0, 0], head: [-8, 0, 0], armL: [88, 32, 26], armR: [88, 32, 26], drop: 0.2}, ease: 'snap'},
      {at: c.t0 + 6.772, pose: {torso: [6, 0, 0], head: [4, 26, 0]}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 8.83, pose: {torso: [8, 0, 0], head: [2, 38, 0], armL: [44, 24, 24], armR: [44, 24, 24]}, ease: 'quick', loop: 'breathe_panic'}],
      {walk: kp.dist / 0.34, stepLen: 0.34, stride: backStep ? 0.45 : 0, run: 0}));
    return P;
  }

  if (n === 'cta') {
    const walking = t < 49.6;
    const faceK = t < 46.072 ? 'hd:uh_oh' : t < 47.756 ? 'hd:awkward_grin' : 'hd:zomg';
    const faceD = t < 46.072 ? 'hd:classic_scared_noob' : t < 47.756 ? 'hd:aghast' : 'hd:frightful';
    P.push(krishAt(-0.42, faceK, 'scared', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [4, -10, 0], armL: [36, 22, 24], armR: [36, 22, 24]}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 1.0, pose: {torso: [14, 0, 0], head: [10, 0, 0], armL: [72, -14, 44], armR: [72, -14, 44], drop: 0.2}, ease: 'snap'},
      {at: c.t0 + 2.685, pose: {torso: [10, 0, 0], head: [2, 24, 0], armL: [44, 24, 24], armR: [44, 24, 24]}, ease: 'quick', loop: 'breathe_panic'}],
      {walk: np.dist / 0.5, stepLen: 0.5, stride: walking ? 0.85 : 0, run: walking ? 0.3 : 0}));
    P.push(kadhirAt(-0.5, faceD, 'scared', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [2, -8, 0], armL: [34, 20, 22], armR: [34, 20, 22]}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 1.0, pose: {torso: [12, 0, 0], head: [8, 0, 0], armL: [66, -12, 40], armR: [66, -12, 40], drop: 0.18}, ease: 'snap'},
      {at: c.t0 + 2.685, pose: {torso: [8, 0, 0], head: [0, 28, 0]}, ease: 'quick', loop: 'breathe_panic'}],
      {walk: kp.dist / 0.34, stepLen: 0.34, stride: walking ? 0.9 : 0, run: walking ? 0.3 : 0}));
    return P;
  }

  return P;
}
