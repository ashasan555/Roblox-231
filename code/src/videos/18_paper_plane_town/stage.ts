// 18_paper_plane_town — "The Paper Plane Town" visual stage (Roblox rigs, Disney-12 acting, locomotion).
// All characters stay clear of street buildings/footpath props and >=1.2 m apart.
// Camera directs strictly to what the narrator says; see takes.ts for exact shot anchors.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide, type AnimKey} from '../../engine/chars/anim';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {
  locomotion, scareBeat, mockPointBeat, throwActionBeat, pressActionBeat,
  glanceThreatBeat, MUTE_FACES,
} from '../../engine/chars/anim_framework';
import {MOUTH} from './mouth';
import {cutAt} from './cuts';

preloadHdFaces([
  'friendly_smile', 'happy_d_face', 'overjoyed_smile', 'super_happy_joy', 'joyous_surprise',
  'smug', 'unimpressed', 'chill', 'suspicious', 'thinking', 'nervous', 'sweat_it_out',
  'uh_oh', 'shocked', 'anime_surprise', 'absolutely_shocked', 'zomg', 'disbelief',
  'sad', 'sad_d', 'big_sad_eyes', 'woebegone', 'crying', 'crybaby', 'aghast',
  'old_man_jenkins', 'old_timer', 'so_funny', 'hilarious', 'epic_face', 'yum',
  'grr', 'stare', 'so_super_excited_blue', 'laughing_fun_face', 'true_love_smile',
  'cheerful_grin', 'winning_smile', 'surprise', 'o_face', 'it_s_so_beautiful',
]);

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
};
export function stage(f: number): Stage {
  // Roblox scenes use ROBLOX(f) in SetAfter; st.people stays empty (no double rigs).
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17.0 + f / 30 / 3600, nStoryCars: 0};
}

const D2R = Math.PI / 180;
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / (b - a));
const mouthAt = (t: number) => MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;

// ---- Story cue constants shared with set.tsx / takes.ts / look.ts ----
export const HOOK_LAUNCH_T = 1.80;
export const HOOK_LAND_T = 4.20;
export const OFFICE_LAUNCH_T = 9.00;
export const PAROTTA_LAUNCH_T = 17.50;
export const PAROTTA_HIT_T = 19.20;
export const FAKECRY_T = 43.80;
export const FLASHBACK_START_T = 52.80;
export const FLASHBACK_END_T = 57.80;
export const SIGH_T = 58.30;
export const GOLDEN_LAUNCH_T = 61.60;
export const GOLDEN_LAND_T = 65.30;
export const SWARM_START_T = 67.70;
export const BONK_LAUNCH_T = 80.00;
export const BONK_HIT_T = 82.40;
export const GOLDEN_HOUR_T = 67.70;

/** Luminous glowing apartment windows switch on as 100+ planes rise across town. */
export function windowsOnAt(t: number): number {
  return t >= GOLDEN_HOUR_T ? seg(t, GOLDEN_HOUR_T, 69.20) : 0;
}

/** Rain umbrella memory window (52.80..57.80s only). */
export function rainAmtAt(t: number): number {
  if (t < FLASHBACK_START_T || t >= FLASHBACK_END_T) return 0;
  return Math.min(seg(t, FLASHBACK_START_T, 53.20), 1 - seg(t, 57.20, FLASHBACK_END_T));
}

/** Paper-plane flight states (world coordinates). */
export type PlaneFlight = {p: [number, number, number]; ry: number; roll: number; amt: number; glow: number};
export function hookPlaneAt(t: number): PlaneFlight {
  if (t >= 8.40) return {p: [-0.52, 1.24, 1.56], ry: 0, roll: 0, amt: 0, glow: 0};
  // Visible peeking out of Krishnan's pocket right from Frame 0!
  if (t < HOOK_LAUNCH_T) {
    const pop = seg(t, 0.30, 1.65);
    return {p: [-1.88, 0.88 + pop * 0.10, 1.05 + pop * 0.12], ry: 0.55, roll: -0.14, amt: 1, glow: 0.35};
  }
  if (t < HOOK_LAND_T) {
    const u = (t - HOOK_LAUNCH_T) / (HOOK_LAND_T - HOOK_LAUNCH_T);
    return {
      p: [lerp(-1.88, -0.52, u), lerp(0.98, 1.24, u) + Math.sin(Math.PI * u) * 0.42, lerp(1.17, 1.56, u)],
      ry: lerp(0.55, 2.75, u), roll: Math.sin(u * 5) * 0.18, amt: 1, glow: 0.30,
    };
  }
  return {p: [-0.52, 1.24, 1.56], ry: 2.75, roll: 0.04, amt: 1 - seg(t, 7.80, 8.40), glow: 0.15};
}

/** 2 office planes descending onto Mrs Green's shoulders on the open East plaza (8.53..13.73). */
export function officePlanesAt(t: number): PlaneFlight[] {
  if (t < OFFICE_LAUNCH_T || t >= 13.73) return [];
  const u = seg(t, OFFICE_LAUNCH_T, 10.80);
  const land = t >= 10.80;
  return [-0.46, 0.46].map((dx, i) => ({
    p: land
      ? [0.50 + dx, 1.30, 2.20]
      : [lerp(2.40 + dx, 0.50 + dx, u), lerp(4.40, 1.30, u) + Math.sin(Math.PI * u) * 0.35, lerp(4.20, 2.20, u)],
    ry: 0.3 + i * 0.2, roll: land ? 0.02 : Math.sin(u * 6 + i) * 0.2, amt: 1 - seg(t, 13.30, 13.73), glow: 0,
  }));
}

/** 15-plane comic swarm from Kadhir pocket onto Parotta Master (17.20..21.50). */
export function swarm15At(t: number): PlaneFlight[] {
  if (t < PAROTTA_LAUNCH_T || t >= 21.50) return [];
  return Array.from({length: 15}, (_, i) => {
    const delay = (i % 5) * 0.09 + Math.floor(i / 5) * 0.08;
    const u = seg(t, PAROTTA_LAUNCH_T + delay, PAROTTA_HIT_T + delay);
    const jx = Math.sin(i * 3.7) * 0.42, jz = Math.cos(i * 2.3) * 0.35;
    const hitT = PAROTTA_HIT_T + delay;
    const fall = t > hitT ? seg(t, hitT, hitT + 0.45) : 0;
    return {
      p: [lerp(3.20 + jx * 0.2, 5.80 + jx * 0.35, u),
          lerp(0.82, 1.52, u) + Math.sin(Math.PI * u) * (0.45 + (i % 3) * 0.16) - fall * 1.25,
          lerp(-0.80 + jz * 0.2, -4.10 + jz * 0.35, u)],
      ry: Math.atan2(5.80 - 3.20, -4.10 + 0.80) + (i - 7) * 0.04,
      roll: Math.sin(u * 9 + i) * 0.25,
      amt: 1 - seg(t, 20.60, 21.50),
      glow: 0,
    };
  });
}

/** Luminous hero Golden Plane: Krishnan pocket -> Thatha right shoulder (61.30..67.70), rides cleanly with him. */
export function goldenPlaneAt(t: number): PlaneFlight {
  const tp = posAt('dad', t);
  if (t < GOLDEN_LAUNCH_T) return {p: [-4.80, 0.86, 1.28], ry: 0, roll: 0, amt: 0, glow: 0};
  if (t < GOLDEN_LAND_T) {
    const u = seg(t, GOLDEN_LAUNCH_T, GOLDEN_LAND_T);
    return {
      p: [lerp(-4.70, tp[0] + 0.36, u), lerp(0.86, 1.44, u) + Math.sin(Math.PI * u) * 0.78, lerp(1.28, tp[2] - 0.06, u)],
      ry: lerp(0.3, 3.05, u), roll: Math.sin(u * 6) * 0.14, amt: 1, glow: 1,
    };
  }
  return {p: [tp[0] + 0.36, 1.44, tp[2] - 0.06], ry: 3.05, roll: 0.03, amt: 1, glow: 1};
}

/** 120 golden planes pouring from town windows/balconies and swirling toward Thatha (67.70s+). */
export function goldenSwarmAt(t: number): PlaneFlight[] {
  if (t < SWARM_START_T) return [];
  const tp = posAt('dad', t);
  const count = 120;
  return Array.from({length: count}, (_, i) => {
    const a = i * 2.39996; // golden angle
    const ring = 3.2 + (i % 12) * 1.35;
    const startX = Math.cos(a) * (6 + (i % 8) * 1.6);
    const startZ = (i % 2 === 0 ? 1 : -1) * (5.4 + (i % 5) * 1.1);
    const startY = 1.8 + (i % 4) * 1.45;
    const u = seg(t, SWARM_START_T + (i % 10) * 0.10, SWARM_START_T + 2.60 + (i % 6) * 0.18);
    const orbit = (t - SWARM_START_T) * (0.55 + (i % 5) * 0.12) + a;
    const tx = tp[0] + Math.cos(orbit) * ring * (1 - 0.42 * cl01((t - 71.2) / 4));
    const tz = tp[2] + Math.sin(orbit) * ring * 0.52;
    const ty = (t >= 73.90 ? 2.45 : 1.35) + Math.sin(orbit * 1.4 + i) * 0.45 + (i % 6) * 0.25;
    return {
      p: [lerp(startX, tx, u), lerp(startY, ty, u) + Math.sin(Math.PI * u) * 0.6, lerp(startZ, tz, u)],
      ry: orbit, roll: Math.sin(orbit * 2) * 0.22, amt: 1, glow: 1,
    };
  });
}

/** Comic nose-bonk plane: Krishnan pocket -> Kadhir nose tip (y=0.72, z+0.30, zero eyeball clip). */
export function bonkPlaneAt(t: number): PlaneFlight {
  const kp = posAt('leo', t);
  if (t < BONK_LAUNCH_T) return {p: [-0.60, 0.86, 0.88], ry: 0, roll: 0, amt: 0, glow: 0};
  if (t < BONK_HIT_T) {
    const u = seg(t, BONK_LAUNCH_T, BONK_HIT_T);
    return {
      p: [lerp(-0.55, kp[0], u), lerp(0.86, 0.72, u) + Math.sin(Math.PI * u) * 0.38, lerp(0.88, kp[2] + 0.30, u)],
      ry: Math.atan2(kp[0] + 0.55, kp[2] - 0.58), roll: Math.sin(u * 7) * 0.2, amt: 1, glow: 0.15,
    };
  }
  return {p: [kp[0], 0.72, kp[2] + 0.30], ry: 3.05, roll: 0.06, amt: 1 - seg(t, 88.20, 89.10), glow: 0};
}

/** Comic *pffft* smoke puff on Kadhir fake-cry (43.80..45.20). */
export function fakeCryAt(t: number): number {
  if (t < FAKECRY_T || t >= 45.20) return 0;
  return Math.sin(Math.PI * cl01((t - FAKECRY_T) / (45.20 - FAKECRY_T)));
}

/** Watchman Thatha brass torch/key + bag placed on booth desk (36.90..40.40). */
export function thathaDeskAt(t: number): number {
  return t >= 36.90 && t < 40.40 ? 1 : 0;
}

/** Facial expression switching every 0.5..1.8s (dark-ink HD faces, varied beats). */
function faceCycle(t: number, faces: string[], period = 1.15, phase = 0): string {
  const i = Math.floor((t + phase) / period) % faces.length;
  return 'hd:' + faces[i];
}

/** Piecewise path evaluation with distance-driven leg switch (locomotion()). */
type PathPt = [number, number, number]; // [t, x, z]
function pathEval(pts: PathPt[], t: number): {x: number; z: number; dist: number; ry: number; moving: boolean} {
  let acc = 0;
  if (t <= pts[0][0]) return {x: pts[0][1], z: pts[0][2], dist: 0, ry: 0, moving: false};
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const dx = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dz);
    if (t <= b[0] || i + 2 === pts.length) {
      const u = sm01((t - a[0]) / Math.max(0.001, b[0] - a[0]));
      return {x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), dist: acc + L * u,
        ry: L > 0.01 ? Math.atan2(dx, dz) : 0, moving: L > 0.01 && u > 0.01 && u < 0.99};
    }
    acc += L;
  }
  const last = pts[pts.length - 1];
  return {x: last[1], z: last[2], dist: acc, ry: 0, moving: false};
}

// Paths stay on open street/footpath (|z| < 4.8), holding position cleanly across every dialogue beat.
const KRISH_PATH: PathPt[] = [
  [0.00, -2.00, 0.80], [21.50, -2.00, 0.80], [22.80, 0.50, 0.80], [29.60, 0.50, 0.80],
  [30.90, -1.20, 0.40], [36.90, -1.20, 0.40], [40.40, -0.40, 1.00], [45.20, 0.00, 0.80],
  [50.20, 0.00, 0.80], [52.80, -5.45, 3.10], [57.90, -4.80, 1.20], [61.30, -4.80, 1.20],
  [67.70, -4.00, 1.00], [79.50, -0.60, 0.88], [88.60, -0.60, 0.88], [89.10, 0.10, 1.25], [95.67, 0.10, 1.25],
];
const KADHIR_PATH: PathPt[] = [
  [0.00, 3.20, -0.80], [13.90, 3.20, -0.80], [17.20, 3.20, -0.80], [21.50, 3.20, -0.80],
  [29.60, 3.20, -1.20], [40.40, 1.80, 1.00], [45.20, 1.80, 1.00], [50.60, 1.80, 1.00],
  [73.90, 2.20, 0.80], [79.50, 2.20, 0.80], [84.20, 4.20, -1.60], [87.20, 4.20, -1.60], [89.10, 1.35, 1.30], [95.67, 1.35, 1.30],
];
const THATHA_PATH: PathPt[] = [
  [0.00, -8.00, 4.20], [50.60, -8.00, 4.20], [52.80, -6.80, 4.20], [57.90, -6.70, 3.86],
  [74.50, -6.70, 3.86], [89.10, -2.35, 1.35], [95.67, -2.35, 1.35],
];

function animFor(t: number, who: string): AnimKey[] {
  if (who === 'kid') {
    if (t >= 57.90 && t < 61.30) return [
      {at: 57.90, ease: 'quick', drop: 0.12, pose: {torso: [10, 0, 0], head: [8, 0, 0], armL: [28, 12, 16], armR: [28, 12, 16]}},
      {at: 58.70, ease: 'smooth', pose: {torso: [4, 0, 0], head: [2, 0, 0], armL: [20, 8, 14], armR: [20, 8, 14]}},
    ];
    if (t >= 61.30 && t < 64.80) return throwActionBeat(61.40);
    if (t >= 84.30 && t < 89.10) return mockPointBeat(84.50, -10);
    if (t >= 89.10) return mockPointBeat(89.30, 0);
    if (t >= 21.50 && t < 29.60) return mockPointBeat(21.80, 0);
  }
  if (who === 'leo') {
    if (t >= 13.90 && t < 17.20) return scareBeat(14.20, 0, 0.7);
    if (t >= 40.40 && t < 45.20) return [
      {at: 40.60, ease: 'quick', drop: 0.22, pose: {torso: [18, 0, 0], head: [14, 0, 0], armL: [64, 18, 30], armR: [64, 18, 30]}},
      {at: 43.80, ease: 'snap', pose: {torso: [-6, 0, 0], head: [-8, 0, 0], armL: [30, 24, 20], armR: [30, 24, 20]}},
    ];
    if (t >= 79.50 && t < 84.30) return scareBeat(82.30, 0, 0.8);
    if (t >= 84.30 && t < 89.10) return glanceThreatBeat(84.40, 0, false);
  }
  if (who === 'dad') {
    if (t >= 71.25 && t < 73.90) return mockPointBeat(71.40, 0);
    if (t >= 89.10) return mockPointBeat(89.30, 0);
    if (t >= 36.90 && t < 40.40) return pressActionBeat(37.30, 'armR');
  }
  return [];
}

/** Camera-facing yaw for each beat (degrees); matches takes.ts az => |ry - az| <= 50deg. */
function facingDeg(t: number, who: string, fallback: number): number {
  if (t < 4.00) return who === 'kid' ? 0 : fallback;
  if (t < 8.53) return who === 'maya' ? 0 : fallback;
  if (t < 13.90) return who === 'mrsgreen' ? 0 : fallback;
  if (t < 17.20) return who === 'leo' ? 0 : fallback;
  if (t < 21.50) return who === 'sam' ? 0 : fallback;
  if (t < 29.60) return who === 'kid' ? -9 : fallback;
  if (t < 36.90) return who === 'dad' ? 180 : fallback;
  if (t < 40.40) return who === 'dad' ? 180 : fallback;
  if (t < 45.20) return who === 'leo' ? 6 : fallback;
  if (t < 50.60) return who === 'kid' ? 0 : fallback;
  if (t < 57.90) return who === 'dad' ? 180 : who === 'kid' ? 165 : fallback;
  if (t < 61.30) return who === 'kid' ? -11 : fallback;
  if (t < 64.80) return who === 'kid' ? 0 : fallback;
  if (t < 67.70) return who === 'dad' ? 180 : fallback;
  if (t < 71.25) return who === 'dad' ? 180 : fallback;
  if (t < 73.90) return who === 'dad' ? 180 : fallback;
  if (t < 79.50) return who === 'leo' ? 0 : fallback;
  if (t < 84.30) return who === 'kid' ? 0 : who === 'leo' ? 0 : fallback;
  if (t < 89.10) return who === 'kid' ? 0 : fallback;
  return 0;
}

/** Beat-locked emotional face selector (zero wrong emotions on sad/warm beats). */
function faceFor(who: 'kid' | 'leo' | 'dad', t: number): string {
  if (who === 'kid') {
    if (t < 8.53) return faceCycle(t, ['chill', 'friendly_smile'], 1.4, 0);
    if (t < 21.50) return faceCycle(t, ['friendly_smile', 'smug'], 1.5, 0);
    if (t < 29.60) return faceCycle(t, ['smug', 'unimpressed', 'chill'], 1.35, 0);
    if (t < 50.60) return faceCycle(t, ['thinking', 'suspicious'], 1.4, 0);
    if (t < 57.90) return faceCycle(t, ['friendly_smile', 'happy_d_face'], 1.5, 0);
    if (t < 61.30) return faceCycle(t, ['sad_d', 'big_sad_eyes'], 1.4, 0);
    if (t < 67.70) return faceCycle(t, ['anime_surprise', 'joyous_surprise'], 1.3, 0);
    if (t < 84.30) return faceCycle(t, ['happy_d_face', 'super_happy_joy'], 1.3, 0);
    return faceCycle(t, ['hilarious', 'laughing_fun_face', 'super_happy_joy'], 1.15, 0);
  }
  if (who === 'leo') {
    if (t < 17.20) return faceCycle(t, ['yum', 'sweat_it_out', 'uh_oh'], 1.0, 0);
    if (t < 40.40) return faceCycle(t, ['smug', 'thinking'], 1.3, 0);
    if (t < 43.80) return faceCycle(t, ['crying', 'crybaby'], 0.9, 0);
    if (t < 57.90) return faceCycle(t, ['sweat_it_out', 'nervous'], 1.3, 0);
    if (t < 79.50) return faceCycle(t, ['happy_d_face', 'overjoyed_smile'], 1.3, 0);
    if (t < 84.30) return faceCycle(t, ['shocked', 'anime_surprise', 'absolutely_shocked'], 0.85, 0);
    return faceCycle(t, ['so_funny', 'hilarious', 'overjoyed_smile'], 1.15, 0);
  }
  // Watchman Thatha ('dad')
  if (t < 40.40) return faceCycle(t, ['old_man_jenkins', 'tired_face', 'woebegone'], 1.45, 0);
  if (t < 64.80) return faceCycle(t, ['tired_face', 'sad'], 1.4, 0);
  if (t < 67.70) return faceCycle(t, ['surprise', 'joyous_surprise', 'friendly_smile'], 1.1, 0);
  return faceCycle(t, ['overjoyed_smile', 'super_happy_joy', 'happy_d_face'], 1.15, 0);
}

/** Make one Roblox spec with locomotion + Disney-12 acting + beat-locked HD expressions. */
function spec(
  who: RobloxP['who'], t: number, path: PathPt[], blink = true,
): RobloxP {
  const mv = pathEval(path, t);
  const loc = locomotion(mv.dist, mv.moving, 'walk');
  const deg = facingDeg(t, who, mv.ry / D2R);
  const spk = mouthAt(t);
  const animKeys = animFor(t, who);
  const ev = animKeys.length ? evalAnim(t, animKeys, {walking: mv.moving, sitting: false}) : null;
  const p = ev ? applySlide([mv.x, 0, mv.z], deg * D2R, ev.slideWorld) : ([mv.x, 0, mv.z] as [number, number, number]);
  const hdSlug = who === 'kid' || who === 'leo' || who === 'dad' ? faceFor(who, t) : 'hd:friendly_smile';
  return {
    who, p, ry: deg * D2R,
    ...loc,
    wave: t >= 89.10 ? 0.75 : 0,
    waveT: t,
    talk: spk,
    face: hdSlug,
    blink: blink && !(t >= 57.90 && t < 61.30) && !(t >= 61.30 && t < 67.70) && !(t >= 71.25 && t < 73.90),
    expr: 'smile',
    t,
    ...(ev ? {anim: ev.anim} : {}),
  };
}

/** Live character anchor for synchronized takes (matches ROBLOX(f) exactly). */
export function posAt(who: 'kid' | 'leo' | 'dad', t: number): [number, number, number] {
  const path = who === 'kid' ? KRISH_PATH : who === 'leo' ? KADHIR_PATH : THATHA_PATH;
  const mv = pathEval(path, t);
  return [mv.x, 0, mv.z];
}

/** Roblox cast specs consumed by SetAfter (gates.ts validates who/expr/talk/face). */
export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const rain = rainAmtAt(t) > 0.1;
  const mayaPos: [number, number, number] =
    t < 8.60 ? [-0.85, 0, 1.55] : (t >= 89.10 ? [-1.15, 0, 1.50] : [-12.00, 0, 3.20]);
  const mrsPos: [number, number, number] =
    t < 14.00 ? [0.50, 0, 2.20] : [14.00, 0, 3.20];
  return [
    spec('kid', t, KRISH_PATH),
    spec('leo', t, KADHIR_PATH),
    ...(rain ? [] : [spec('dad', t, THATHA_PATH)]),
    {
      who: 'maya', p: mayaPos, ry: t < 8.60 ? -0.35 : 0, talk: 0, expr: 'smile',
      face: faceCycle(t, ['friendly_smile', 'happy_d_face', 'joyous_surprise'], 1.30, 0.30),
      blink: true, t,
      ...(t >= 4.00 && t < 8.53 || t >= 89.10 ? {wave: 0.6, waveT: t} : {}),
    },
    {
      who: 'mrsgreen', p: mrsPos, ry: 0, talk: 0, expr: 'smile',
      face: faceCycle(t, ['cheerful_grin', 'friendly_smile', 'happy_d_face'], 1.40, 0.85),
      blink: true, t,
    },
    {
      who: 'sam', p: [5.80, 0, -4.10], ry: 0, talk: 0, expr: 'smile',
      face: faceCycle(t, ['smug', 'happy_d_face', 'surprise', 'hilarious'], 1.10, 0.20),
      blink: true, t,
      ...(t >= 19.10 && t < 20.20 ? {anim: evalAnim(t, scareBeat(19.10, 0, 0.6), {walking: false, sitting: false}).anim} : {}),
    },
    // Rain flashback: Thatha holds yellow umbrella over Krishnan outside gate (only 52.80..57.80)
    ...(rain ? [{
      who: 'ollie' as const, p: [-6.55, 0, 3.65], ry: 3.00, talk: 0, expr: 'smile' as const,
      face: 'hd:friendly_smile', blink: false, t,
    }] : []),
  ];
}

export {MUTE_FACES, cutAt};
