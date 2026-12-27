import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide} from '../../engine/chars/anim';
import {cutAt} from './cuts';
import {preloadHdFaces} from '../../engine/chars/facepack';

preloadHdFaces([
  'suspicious', 'nervous', 'sweat_it_out', 'uh_oh', 'd', 'nowai', 'not_again',
  'crying', 'crybaby', 'disbelief', 'zomg', 'shocked', 'anime_surprise',
  'toughguy', 'fearless', 'grr', 'drill_sergeant', 'furious_george_face',
  'yum', 'epic_face', 'super_happy_joy', 'hilarious', 'smug',
]);

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
// Roblox cast rendered via ROBLOX() in SetAfter; camera subjects use synchronized `pos:` anchors.
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 2.0 + f / 30 / 3600, nStoryCars: 0};
}

function animChar(base: Omit<RobloxP, 'anim'>, t: number, keys: Parameters<typeof evalAnim>[1]): RobloxP {
  const walking = (base.stride ?? 0) > 0.08;
  const ev = evalAnim(t, keys, {walking, sitting: !!base.sit});
  const p = applySlide(base.p, base.ry, ev.slideWorld);
  return {...base, p, ry: base.ry + ev.spinRad, anim: ev.anim};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / (b - a));
const turnTo = (a: number, b: number, u: number) => {
  const d = ((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
  return a + d * u;
};

// ---- shared world anchors ----
export const KRISH_STUDY: [number, number, number] = [-1.85, 0, 7.85];
export const KADHIR_STUDY: [number, number, number] = [-0.95, 0, 8.75];
export const KRISH_COOK: [number, number, number] = [-0.82, 0, 6.22];
export const KADHIR_COOK: [number, number, number] = [-1.88, 0, 7.05];
export const SENIOR_SPOT: [number, number, number] = [4.35, 0, 6.35];
export const KADHIR_DOOR: [number, number, number] = [4.18, 0, 6.22];
export const KRISH_TWIST: [number, number, number] = [2.80, 0, 7.85];
export const KADHIR_TWIST: [number, number, number] = [3.82, 0, 7.55];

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

// Kadhir: study -> arch -> bathroom door [4.18, 6.22] by 33.65 -> twist spot [3.82, 7.55] -> recoil slightly SW
const KADHIR_PATH: PathPt[] = [
  [0, -0.95, 8.75], [31.742, -0.95, 8.75], [32.35, 0.7, 8.8], [32.85, 1.85, 8.35],
  [33.35, 3.1, 7.25], [33.65, 4.18, 6.22], [35.294, 4.18, 6.22], [36.10, 3.82, 7.55],
  [45.071, 3.82, 7.55], [49.40, 3.72, 7.90], [50.77, 3.72, 7.90],
];
const KADHIR_CUM = cumLens(KADHIR_PATH);
export function kadhirPosAt(t: number) { return pathEval(KADHIR_PATH, KADHIR_CUM, t); }

// Krishnan: study -> archway -> twist spot [2.80, 7.85] -> slight recoil in CTA keeping both boys framed cleanly
const KRISH_PATH: PathPt[] = [
  [0, -1.85, 7.85], [32.15, -1.85, 7.85], [33.10, -0.4, 8.4], [34.10, 1.35, 8.6],
  [35.294, 2.80, 7.85], [45.071, 2.80, 7.85], [49.40, 2.72, 8.12], [50.77, 2.72, 8.12],
];
const KRISH_CUM = cumLens(KRISH_PATH);
export function krishPosAt(t: number) { return pathEval(KRISH_PATH, KRISH_CUM, t); }

// Echo Warden: STRICTLY HIDDEN (amt = 0) until 43.62s ("engalukku nera pinnaadi irundhu!") — zero early spoiler!
export function wardenAt(t: number): {p: [number, number, number]; ry: number; amt: number} {
  const ry = -0.15;
  if (t < 43.62) return {p: [3.32, 1.66, 6.75], ry, amt: 0};
  const pop = sm01((t - 43.62) / 0.24);
  const drift = seg(t, 44.0, 49.5);
  return {p: [lerp(3.35, 3.25, drift), lerp(1.64, 1.72, drift), lerp(6.65, 6.95, drift)], ry, amt: pop};
}

const kadhirMoving = (t: number) => (t > 31.742 && t < 33.65) || (t > 35.294 && t < 36.10) || (t > 45.071 && t < 49.40);
const krishMoving = (t: number) => (t > 32.15 && t < 35.294) || (t > 45.071 && t < 49.40);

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
    const faceK = t < 2.695 ? 'hd:suspicious' : t < 3.76 ? 'hd:uh_oh' : 'hd:nowai';
    const faceD = t < 2.695 ? 'hd:smug' : 'hd:nervous';
    P.push(krishAt(-0.24, faceK, 'worried', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [4, -18, 0], armL: [18, 16, 14], armR: [18, 16, 14]}, ease: 'smooth'},
      {at: c.t0 + 2.55, pose: {torso: [12, 0, 0], head: [4, -44, 0], armL: [34, 22, 20], armR: [36, 20, 24], drop: 0.14}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 3.76, pose: {torso: [6, 0, 0], head: [0, 8, 0], armR: [92, 14, 20], armL: [28, 18, 16]}, ease: 'snap'}]));
    P.push(kadhirAt(-0.28, faceD, 'neutral', [
      {at: c.t0, pose: {torso: [4, 0, 0], head: [2, -10, 0]}, ease: 'smooth'},
      {at: c.t0 + 2.55, pose: {torso: [8, 0, 0], head: [2, -32, 0], armR: [28, 18, 20]}, ease: 'quick'}]));
    return P;
  }

  if (n === 'price') {
    const faceK = t < 8.514 ? 'hd:nervous' : 'hd:d';
    const faceD = t < 8.514 ? 'hd:sweat_it_out' : 'hd:zomg';
    P.push(krishAt(-0.38, faceK, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -20, 0], armL: [28, 20, 18], armR: [28, 20, 18], drop: 0.12}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 2.98, pose: {torso: [2, 0, 0], head: [-4, 28, 0], armL: [62, 30, 26], armR: [62, 30, 26]}, ease: 'snap', rise: 0.08}]));
    P.push(kadhirAt(-0.28, faceD, 'scared', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [4, -14, 0], drop: 0.12}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 2.98, pose: {torso: [2, 0, 0], head: [-4, 30, 0], armL: [54, 26, 24], armR: [54, 26, 24]}, ease: 'snap'}]));
    return P;
  }

  if (n === 'world') {
    // ZERO DELAY: Senior vanishes cleanly BEFORE "Kaalaila..." (14.24s) so bright cold morning shows ONLY fallen cracked glasses!
    if (t >= 14.24) return P;
    const face = t < 12.15 ? 'hd:toughguy' : t < 13.70 ? 'hd:grr' : 'hd:d';
    P.push(animChar({who: 'dad', p: SENIOR_SPOT, ry: -0.35, expr: t >= 13.70 ? 'scared' : 'angry', face, t, blink: false}, t, [
      {at: c.t0, pose: {armR: [84, 12, 24], torso: [10, -8, 0], head: [2, -14, 0], drop: 0.1}, ease: 'quick'},
      {at: c.t0 + 2.00, pose: {armR: [108, 6, 36], armL: [72, 24, 30], torso: [16, 0, 0], head: [-2, -6, 0]}, ease: 'snap'},
      {at: c.t0 + 3.55, pose: {armL: [68, 30, 28], armR: [68, 30, 28], torso: [-6, 0, 0], head: [-10, 0, 0], drop: 0.22}, ease: 'snap', loop: 'breathe_panic'}]));
    return P;
  }

  if (n === 'setup') {
    // Night 2 AM cooking: Krishnan stands right beside desk stove stirring the bubbling Maggi pot; Kadhir leans in drooling!
    const stir = Math.sin(t * 9.5) * 14;
    const faceK = t < 19.40 ? 'hd:super_happy_joy' : 'hd:epic_face';
    const faceD = t < 19.40 ? 'hd:yum' : 'hd:hilarious';
    P.push(animChar({who: 'kid', p: KRISH_COOK, ry: -0.52, expr: 'smile', face: faceK, t, blink: true}, t, [
      {at: c.t0, pose: {torso: [14, -10, 0], head: [10, -14, 0], armR: [72 + stir * 0.5, 22, 34], armL: [24, 14, 16]}, ease: 'quick'},
      {at: c.t0 + 0.90, pose: {torso: [16, -6, 0], head: [12, -8, 0], armR: [66 - stir * 0.5, 26, 30], armL: [32, 16, 20]}, ease: 'smooth'},
      {at: c.t0 + 1.80, pose: {torso: [14, -10, 0], head: [8, 4, 0], armR: [74 + stir * 0.5, 20, 34], armL: [38, 18, 22]}, ease: 'smooth'}]));
    P.push(animChar({who: 'leo', p: KADHIR_COOK, ry: 0.52, expr: 'smile', face: faceD, t, blink: true}, t, [
      {at: c.t0, pose: {torso: [14, 8, 0], head: [8, 12, 0], armL: [46, 22, 26], armR: [42, 24, 24]}, ease: 'smooth'},
      {at: c.t0 + 1.25, pose: {torso: [10, 4, 0], head: [-6, 8, 0], armL: [56, 26, 30], armR: [54, 26, 30]}, ease: 'quick', loop: 'laugh'}]));
    return P;
  }

  if (n === 'comedy') {
    // Krishnan looks East/NE toward the bathroom door while shivering ("kadhavai paarthu nadunga"); Kadhir laughs coolly!
    const faceK = t < 22.74 ? 'hd:nervous' : t < 24.50 ? 'hd:sweat_it_out' : 'hd:disbelief';
    const faceD = t < 23.10 ? 'hd:smug' : t < 26.20 ? 'hd:hilarious' : 'hd:epic_face';
    P.push(krishAt(0.75, faceK, 'worried', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [6, -32, 0], armL: [34, 22, 20], armR: [34, 22, 20], drop: 0.16}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 2.00, pose: {torso: [12, 0, 0], head: [4, -42, 0], armL: [40, 24, 22], armR: [40, 24, 22]}, ease: 'smooth', loop: 'breathe_panic'},
      {at: c.t0 + 4.80, pose: {torso: [10, -8, 0], head: [6, -12, 0], armL: [42, 26, 24], armR: [46, 20, 26]}, ease: 'snap'}]));
    P.push(kadhirAt(-0.26, faceD, 'smile', [
      {at: c.t0, pose: {torso: [4, 0, 0], head: [-4, -10, 0], armL: [20, 18, 18], armR: [20, 18, 18]}, ease: 'smooth'},
      {at: c.t0 + 2.08, pose: {torso: [-4, 0, 0], head: [-14, 0, 4], armL: [64, 34, 30], armR: [96, 6, 24]}, ease: 'snap', loop: 'laugh'},
      {at: c.t0 + 4.80, pose: {torso: [4, 0, 0], head: [-6, -8, 0], armR: [74, -12, 30]}, ease: 'smooth'}]));
    return P;
  }

  if (n === 'knock') {
    const faceK = t < 30.15 ? 'hd:sweat_it_out' : t < 30.94 ? 'hd:zomg' : 'hd:d';
    const faceD = t < 30.15 ? 'hd:uh_oh' : 'hd:shocked';
    P.push(krishAt(0.55, faceK, 'scared', [
      {at: c.t0, pose: {torso: [12, 0, 0], head: [4, -36, 0], drop: 0.18}, ease: 'cut', loop: 'breathe_panic'},
      {at: c.t0 + 2.67, pose: {torso: [2, 0, 0], head: [-8, -28, 0], armL: [84, 34, 28], armR: [84, 34, 28]}, ease: 'snap', rise: 0.12},
      {at: c.t0 + 3.55, pose: {torso: [10, 0, 0], head: [4, -34, 0], armL: [56, 28, 26], armR: [56, 28, 26]}, ease: 'quick', loop: 'breathe_panic'}]));
    P.push(kadhirAt(-0.26, faceD, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -34, 0], drop: 0.16}, ease: 'cut', loop: 'breathe_panic'},
      {at: c.t0 + 2.67, pose: {torso: [0, 0, 0], head: [-6, -24, 0], armL: [76, 30, 26], armR: [76, 30, 26]}, ease: 'snap', rise: 0.10}]));
    return P;
  }

  if (n === 'prank') {
    // Kadhir struts East-North-East toward bathroom door facing 3/4 toward East-side camera (az 82..94),
    // hits the door at 33.801 with right fist, and STAYS facing the door while calling "Hello... yaaru?"!
    const walkingD = kadhirMoving(t);
    const ryD = t < 33.50 ? kp.ang : turnTo(kp.ang, 2.22, seg(t, 33.50, 33.80));
    const faceD = t < 33.801 ? 'hd:hilarious' : 'hd:smug';
    P.push(kadhirAt(ryD, faceD, 'smile', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [2, -16, 0]}, ease: 'quick'},
      {at: c.t0 + 2.05, pose: {armR: [108, 6, 34], torso: [14, -8, 0], head: [0, -14, 0]}, ease: 'snap'},
      {at: c.t0 + 2.33, pose: {armR: [82, -10, 30], armL: [34, 18, 22], torso: [8, 0, 0], head: [-2, -12, 0]}, ease: 'quick'}],
      {walk: kp.dist / 0.34, stepLen: 0.34, stride: walkingD ? 0.95 : 0, run: walkingD ? 0.45 : 0}));
    const walkingK = krishMoving(t);
    const ryK = t < 34.40 ? np.ang : turnTo(np.ang, -0.35, seg(t, 34.40, 35.0));
    P.push(krishAt(ryK, t < 33.801 ? 'hd:nervous' : 'hd:sweat_it_out', 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -18, 0], drop: 0.12}, ease: 'quick', loop: 'breathe_panic'}],
      {walk: np.dist / 0.5, stepLen: 0.5, stride: walkingK ? 0.9 : 0, run: walkingK ? 0.2 : 0}));
    return P;
  }

  if (n === 'twist') {
    // 35.29..43.62: NO Warden! Kadhir freezes at door -> both stare toward empty bathroom -> cut to empty door -> Warden pops @43.62!
    const kadhAtDoor = t < 36.10;
    const walkingD = kadhirMoving(t);
    const ryD = kadhAtDoor ? 2.10 : turnTo(2.10, -0.45, seg(t, 35.60, 36.25));
    const faceK = t < 37.818 ? 'hd:uh_oh' : t < 43.62 ? 'hd:zomg' : 'hd:crying';
    const faceD = t < 37.818 ? 'hd:d' : t < 43.62 ? 'hd:not_again' : 'hd:aghast';
    P.push(krishAt(-0.32, faceK, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [4, -14, 0], armL: [26, 18, 18], armR: [26, 18, 18], drop: 0.14}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 2.52, pose: {torso: [0, 0, 0], head: [-8, -10, 0], armL: [92, 34, 28], armR: [92, 34, 28], drop: 0.20}, ease: 'snap'},
      {at: c.t0 + 8.33, pose: {torso: [8, 0, 0], head: [-4, 24, 0], armL: [62, 26, 26], armR: [62, 26, 26]}, ease: 'snap', loop: 'breathe_panic'}]));
    P.push(kadhirAt(ryD, faceD, 'scared', [
      {at: c.t0, pose: {torso: [6, 0, 0], head: [-6, -12, 0], armL: [52, 24, 22], armR: [52, 24, 22]}, ease: 'snap', loop: 'breathe_panic'},
      {at: c.t0 + 2.52, pose: {torso: [-2, 0, 0], head: [-8, -8, 0], armL: [88, 32, 26], armR: [88, 32, 26], drop: 0.18}, ease: 'snap'},
      {at: c.t0 + 8.33, pose: {torso: [6, 0, 0], head: [-6, -22, 0], armL: [58, 26, 24], armR: [58, 26, 24]}, ease: 'snap', loop: 'breathe_panic'}],
      {walk: kp.dist / 0.34, stepLen: 0.34, stride: walkingD ? 0.5 : 0, run: 0}));
    return P;
  }

  if (n === 'cta') {
    const walking = t < 49.40;
    const faceK = t < 47.756 ? 'hd:crying' : 'hd:d';
    const faceD = t < 47.756 ? 'hd:not_again' : 'hd:crybaby';
    P.push(krishAt(-0.28, faceK, 'scared', [
      {at: c.t0, pose: {torso: [10, 0, 0], head: [-4, 20, 0], armL: [54, 24, 26], armR: [54, 24, 26]}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 1.00, pose: {torso: [12, 0, 0], head: [-2, 16, 0], armL: [74, -12, 42], armR: [74, -12, 42], drop: 0.18}, ease: 'snap'},
      {at: c.t0 + 2.685, pose: {torso: [8, 0, 0], head: [-6, 22, 0], armL: [62, 24, 26], armR: [62, 24, 26]}, ease: 'quick', loop: 'breathe_panic'}],
      {walk: np.dist / 0.5, stepLen: 0.5, stride: walking ? 0.45 : 0, run: 0}));
    P.push(kadhirAt(-0.42, faceD, 'scared', [
      {at: c.t0, pose: {torso: [8, 0, 0], head: [-4, -16, 0], armL: [50, 22, 24], armR: [50, 22, 24]}, ease: 'quick', loop: 'breathe_panic'},
      {at: c.t0 + 1.00, pose: {torso: [10, 0, 0], head: [-2, -12, 0], armL: [68, -10, 38], armR: [68, -10, 38], drop: 0.16}, ease: 'snap'},
      {at: c.t0 + 2.685, pose: {torso: [6, 0, 0], head: [-6, -18, 0]}, ease: 'quick', loop: 'breathe_panic'}],
      {walk: kp.dist / 0.34, stepLen: 0.34, stride: walking ? 0.45 : 0, run: 0}));
    return P;
  }

  return P;
}
