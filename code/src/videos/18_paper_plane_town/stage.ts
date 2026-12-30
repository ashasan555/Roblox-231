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
  'tired_face',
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
export const HOOK_LAUNCH_T = 1.95;
export const HOOK_LAND_T = 4.65;
export const OFFICE_LAUNCH_T = 9.80;
export const PAROTTA_LAUNCH_T = 17.20;
export const PAROTTA_HIT_T = 19.15;
export const FAKECRY_T = 43.75;
export const FLASHBACK_START_T = 52.80;
export const FLASHBACK_END_T = 57.80;
export const SIGH_T = 58.30;
export const GOLDEN_LAUNCH_T = 61.35;
export const GOLDEN_LAND_T = 64.85;
export const SWARM_START_T = 67.70;
export const BONK_LAUNCH_T = 79.60;
export const BONK_HIT_T = 82.35;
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
  if (t >= 8.53) return {p: [0.95, 1.02, 1.64], ry: 0.65, roll: 0, amt: 0, glow: 0};
  // Clearly peeking & rising out of Krishnan's pocket seam right from 0.20s, peaking at 1.55..1.95s.
  if (t < HOOK_LAUNCH_T) {
    const pop = seg(t, 0.15, 1.80);
    return {p: [-2.08, 0.78 + pop * 0.20, 1.00 + pop * 0.08], ry: 0.45, roll: -0.14, amt: 1, glow: 0.45};
  }
  if (t < HOOK_LAND_T) {
    const u = (t - HOOK_LAUNCH_T) / (HOOK_LAND_T - HOOK_LAUNCH_T);
    // Soars across open street onto Maya's right shoulder (Maya at x=0.65, z=1.65, shoulder y=0.97).
    return {
      p: [lerp(-2.08, 0.95, u), lerp(0.98, 1.04, u) + Math.sin(Math.PI * u) * 0.62, lerp(1.08, 1.64, u)],
      ry: lerp(0.45, 0.75, u), roll: Math.sin(u * 5) * 0.16, amt: 1, glow: 0.35,
    };
  }
  return {p: [0.95, 1.04, 1.64], ry: 0.72, roll: 0.04, amt: 1 - seg(t, 8.10, 8.53), glow: 0.22};
}

/** 2 office planes descending visibly from mid-sky onto husband's shoulders (9.80..13.90). */
export function officePlanesAt(t: number): PlaneFlight[] {
  if (t < OFFICE_LAUNCH_T || t >= 13.90) return [];
  const u = seg(t, OFFICE_LAUNCH_T, 11.95);
  const land = t >= 11.95;
  return [-0.42, 0.42].map((dx, i) => ({
    p: land
      ? [0.50 + dx, 1.41, 2.22]
      : [lerp(1.65 + dx, 0.50 + dx, u), lerp(2.55, 1.41, u) + Math.sin(Math.PI * u) * 0.24, lerp(3.15, 2.22, u)],
    ry: (i === 0 ? -0.45 : 0.45) + (land ? 0 : (1 - u) * 0.35),
    roll: land ? (i === 0 ? -0.06 : 0.06) : Math.sin(u * 6 + i) * 0.18,
    amt: 1 - seg(t, 13.55, 13.90),
    glow: 0.22,
  }));
}

/** 3 colorful planes peeking out of Kadhir's bulging yellow pocket right before the 15-plane burst (15.20..17.25). */
export function kadhirPocketPlanesAt(t: number): PlaneFlight[] {
  if (t < 15.20 || t >= 17.25) return [];
  const pop = seg(t, 15.20, 16.95);
  return [-0.11, 0.0, 0.11].map((dx, i) => ({
    p: [3.20 + dx, 0.45 + pop * (0.09 + i * 0.025), -0.62 + pop * 0.08],
    ry: (i - 1) * 0.28,
    roll: (i - 1) * 0.14,
    amt: pop * (1 - seg(t, 17.15, 17.25)),
    glow: 0.18,
  }));
}

/** 15-plane comic swarm from Kadhir pocket onto Parotta Master (17.20..21.50). */
export function swarm15At(t: number): PlaneFlight[] {
  if (t < PAROTTA_LAUNCH_T || t >= 21.50) return [];
  return Array.from({length: 15}, (_, i) => {
    const delay = (i % 5) * 0.08 + Math.floor(i / 5) * 0.07;
    const hitT = PAROTTA_HIT_T + delay;
    const u = seg(t, PAROTTA_LAUNCH_T + delay, hitT);
    const jx = Math.sin(i * 3.7) * 0.40, jz = Math.cos(i * 2.3) * 0.34;
    const tx = 5.80 + jx * 0.34;
    const ty = 0.88 + (i % 5) * 0.10;
    const tz = -3.95 + jz * 0.14;
    // Stay visibly stuck/sliding across Sam's shirt & hat all the way to 21.25s.
    const after = t > hitT ? cl01((t - hitT) / 1.45) : 0;
    const stickY = ty - after * (0.26 + (i % 3) * 0.08) + Math.sin(after * Math.PI * 2.2) * (1 - after) * 0.08;
    const stickZ = tz + after * 0.12;
    return {
      p: t <= hitT
        ? [lerp(3.20 + jx * 0.2, tx, u),
            lerp(0.54, ty, u) + Math.sin(Math.PI * u) * (0.50 + (i % 3) * 0.16),
            lerp(-0.62 + jz * 0.2, tz, u)]
        : [tx + Math.sin(after * 8 + i) * 0.02 * (1 - after), stickY, stickZ],
      ry: Math.atan2(5.80 - 3.20, -3.95 + 0.62) + (i - 7) * 0.05,
      roll: t <= hitT ? Math.sin(u * 9 + i) * 0.25 : (1 - after) * 0.45,
      amt: 1 - seg(t, 21.15, 21.50),
      glow: 0.12,
    };
  });
}

/** Luminous hero Golden Plane: Krishnan pocket (-2.40, 0.20) -> Thatha right shoulder, rides cleanly with him. */
export function goldenPlaneAt(t: number): PlaneFlight {
  const tp = posAt('dad', t);
  const kp = posAt('kid', t);
  if (t < GOLDEN_LAUNCH_T) return {p: [kp[0], 0.78, kp[2] + 0.16], ry: 0, roll: 0, amt: 0, glow: 0};
  if (t < GOLDEN_LAND_T) {
    const u = seg(t, GOLDEN_LAUNCH_T, GOLDEN_LAND_T);
    return {
      p: [lerp(-2.40, tp[0] + 0.40, u), lerp(0.80, 1.44, u) + Math.sin(Math.PI * u) * 0.92, lerp(0.36, tp[2] - 0.02, u)],
      ry: lerp(-0.85, 2.52, u), roll: Math.sin(u * 6) * 0.14, amt: 1, glow: 1,
    };
  }
  // Ride Thatha's right shoulder tilted cleanly toward front-3/4 lens so both wings always silhouette clearly.
  return {p: [tp[0] + 0.40, 1.44, tp[2] - 0.02], ry: 2.52, roll: 0.04, amt: 1, glow: 1};
}

/** 120 golden planes: erupting visibly from balconies into the open street sky canyon, then floating gently in finale. */
export function goldenSwarmAt(t: number): PlaneFlight[] {
  if (t < SWARM_START_T) return [];
  const tp = posAt('dad', t);
  const count = 120;
  // Balcony window sources concentrated cleanly along street camera canyon (x -11..+5, y 2.2..5.4).
  const sources: [number, number, number][] = [
    [-11.5, 2.4, 8.6], [-8.0, 3.8, 8.6], [-4.5, 2.8, 8.6], [-1.0, 4.4, 8.6], [2.5, 3.4, 8.6], [5.8, 4.8, 8.6],
    [-11.5, 4.8, -8.6], [-8.0, 2.8, -8.6], [-4.5, 4.2, -8.6], [-1.0, 2.6, -8.6], [2.5, 4.6, -8.6], [5.8, 3.0, -8.6],
  ];
  return Array.from({length: count}, (_, i) => {
    const a = i * 2.39996; // golden angle
    const ring = 2.2 + (i % 9) * 0.65;
    const src = sources[i % sources.length];
    const startX = src[0] + Math.cos(a) * 0.35;
    const startY = src[1] + (i % 3) * 0.45;
    const startZ = src[2] + Math.sin(a) * 0.25;
    const riseDelay = (i % 10) * 0.05;
    const u = seg(t, SWARM_START_T + riseDelay, SWARM_START_T + 2.20 + (i % 6) * 0.14);
    const orbit = (t - SWARM_START_T) * (0.65 + (i % 5) * 0.12) + a;
    const converge = cl01((t - 71.2) / 4.5);
    const finale = seg(t, 88.5, 90.5);
    const streetTx = lerp(lerp(src[0] * 0.45, Math.cos(orbit) * (3.6 + (i % 5) * 0.9), 0.7), tp[0] + Math.cos(orbit) * ring * (1 - 0.35 * converge), 0.45);
    const streetTz = lerp(src[2] * 0.32, Math.sin(orbit) * (2.6 + (i % 4) * 0.6), 0.75);
    const tx = lerp(streetTx, 0.1 + Math.cos(orbit) * (1.4 + (i % 6) * 0.45), finale);
    const tz = lerp(streetTz, -0.4 + Math.sin(orbit) * (1.2 + (i % 5) * 0.35), finale);
    const skyY = 4.2 + (i % 14) * 0.38 + Math.sin(orbit * 1.2 + i) * 0.55;
    const hoverY = 2.0 + (i % 8) * 0.38 + Math.sin(orbit * 1.4 + i) * 0.28;
    const ty = lerp(t >= 73.90 ? hoverY : skyY, 1.55 + (i % 7) * 0.34, finale);
    const rise = Math.sin(Math.PI * u) * 1.3;
    return {
      p: [lerp(startX, tx, u), lerp(startY, ty, u) + rise, lerp(startZ, tz, u)],
      ry: orbit, roll: Math.sin(orbit * 2.1) * 0.24, amt: 1, glow: 1,
    };
  });
}

/** Comic nose-bonk plane: Krishnan pocket -> Kadhir nose tip (y=0.91, z+0.30, angled 3/4 so wings read clearly). */
export function bonkPlaneAt(t: number): PlaneFlight {
  const kp = posAt('leo', t);
  const noseY = 0.91;
  const noseZ = kp[2] + 0.30;
  if (t < BONK_LAUNCH_T) return {p: [-0.60, 0.77, 1.04], ry: 0, roll: 0, amt: 0, glow: 0};
  if (t < BONK_HIT_T) {
    const u = seg(t, BONK_LAUNCH_T, BONK_HIT_T);
    return {
      p: [lerp(-0.55, kp[0] + 0.04, u), lerp(0.80, noseY, u) + Math.sin(Math.PI * u) * 0.44, lerp(1.04, noseZ, u)],
      ry: Math.atan2(kp[0] + 0.55, noseZ - 1.04), roll: Math.sin(u * 7) * 0.22, amt: 1, glow: 0.28,
    };
  }
  // Funny bounce/wobble sticking clearly on his nose tip in 3/4 profile (az=38 sees wings wide!).
  const after = cl01((t - BONK_HIT_T) / 0.85);
  const bounce = Math.exp(-after * 3.8) * Math.sin(after * Math.PI * 3.0);
  return {
    p: [kp[0] + 0.04 + bounce * 0.08, noseY + Math.max(0, bounce) * 0.14 - after * 0.04, noseZ + 0.02 + after * 0.04],
    ry: 2.38 + bounce * 0.55,
    roll: 0.16 + bounce * 0.75,
    amt: 1 - seg(t, 84.80, 85.40),
    glow: 0.24,
  };
}

/** Comic *pffft* smoke puff on Kadhir waist/pocket seam (43.75..45.20). */
export function fakeCryAt(t: number): number {
  if (t < FAKECRY_T || t >= 45.20) return 0;
  return Math.sin(Math.PI * cl01((t - FAKECRY_T) / (45.20 - FAKECRY_T)));
}

/** 5 pastel neighbour planes gliding right through midground/foreground beside Stone-Heart Krishnan (y=1.22..1.58m). */
export function passingPlanesAt(t: number): PlaneFlight[] {
  if (t < 22.00 || t >= 29.50) return [];
  return Array.from({length: 5}, (_, i) => {
    const u = (t - (22.00 + i * 1.25)) / 2.60;
    if (u < 0 || u > 1) return {p: [0, 0, 0], ry: 0, roll: 0, amt: 0, glow: 0};
    return {
      p: [lerp(-2.20 + i * 0.45, 2.80 - i * 0.30, u),
          1.22 + (i % 3) * 0.16 + Math.sin(Math.PI * u) * 0.14,
          lerp(1.55 - i * 0.22, -0.35 + i * 0.18, u)],
      ry: Math.atan2(5.0 - i * 0.75, -1.90 + i * 0.40),
      roll: -0.10 + Math.sin(u * 5 + i) * 0.14,
      amt: Math.min(seg(u, 0, 0.12), 1 - seg(u, 0.86, 1)),
      glow: 0.20,
    };
  }).filter((pl) => pl.amt > 0.01);
}

/** Two subtle golden-white "siragu mulaikkum" planes drifting upward behind truth line (48.40..50.60). */
export function siraguPlanesAt(t: number): PlaneFlight[] {
  if (t < 48.40 || t >= 50.60) return [];
  const u = seg(t, 48.40, 50.60);
  return [0, 1].map((i) => ({
    p: [lerp(-0.4 + i * 1.2, -2.8 + i * 0.8, u), 1.45 + i * 0.32 + u * 0.95, -2.2 - i * 1.4],
    ry: -1.1 + i * 0.2, roll: 0.12 * Math.sin(u * 4 + i), amt: Math.min(seg(u, 0, 0.2), 1 - seg(u, 0.85, 1)), glow: 0.55,
  }));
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
// 36.9..38.6: Thatha steps to x=-7.45 out of booth doorway so bs1 shows desk props completely unobstructed.
// 58.3..67.7: Krishnan at (-2.40, 0.20) clear of z=5.40 compound wall/gate so zero wall occlusion in heart_pain/golden_launch.
// 87.2..89.1: Kadhir steps backward in z toward Annachi Bakery (1.55, -0.70) instead of sliding off right edge.
const KRISH_PATH: PathPt[] = [
  [0.00, -2.20, 0.80], [21.50, -2.20, 0.80], [22.80, 0.50, 0.80], [29.60, 0.50, 0.80],
  [30.90, -1.60, 0.40], [36.90, -1.60, 0.40], [40.40, -1.60, 0.80], [50.20, -1.60, 0.80],
  [52.80, -5.85, 3.45], [57.90, -5.85, 3.45], [58.30, -2.40, 0.20], [67.70, -2.40, 0.20],
  [77.80, -0.60, 0.88], [84.30, -0.35, 0.85], [88.80, -0.35, 0.85], [89.10, -0.20, 1.10], [95.67, -0.20, 1.10],
];
const KADHIR_PATH: PathPt[] = [
  [0.00, 3.20, -0.80], [13.90, 3.20, -0.80], [17.20, 3.20, -0.80], [21.50, 3.20, -0.80],
  [29.60, 3.20, -1.20], [40.40, 1.80, 1.00], [45.20, 1.80, 1.00], [50.60, 1.80, 1.00],
  [73.90, 2.20, 0.80], [79.50, 2.20, 0.80], [82.20, 1.95, 0.45], [84.30, 1.45, -0.15],
  [87.20, 1.55, -0.75], [89.10, 0.45, 1.10], [95.67, 0.45, 1.10],
];
const THATHA_PATH: PathPt[] = [
  [0.00, -8.00, 4.20], [36.80, -8.00, 4.20], [37.00, -7.45, 4.15], [38.60, -7.45, 4.15], [38.80, -7.80, 4.20],
  [50.60, -7.80, 4.20], [51.70, -6.95, 3.60], [52.80, -6.35, 2.30], [53.40, -6.60, 3.55],
  [57.90, -6.60, 3.55], [58.30, -6.70, 3.86], [74.50, -6.70, 3.86], [89.10, -0.82, -1.40], [95.67, -0.82, -1.40],
];

function animFor(t: number, who: string): AnimKey[] {
  if (who === 'kid') {
    if (t >= 0.0 && t < 4.0) return [
      {at: 0.2, ease: 'quick', pose: {torso: [4, -8, 0], head: [2, -10, 0], armL: [18, 10, 12], armR: [34, 16, 24]}},
      {at: 1.8, ease: 'snap', pose: {torso: [-2, 6, 0], head: [-2, 8, 0], armL: [26, 14, 18], armR: [62, 20, 28]}},
      {at: 3.0, ease: 'smooth', pose: {torso: [2, 4, 0], head: [0, 4, 0], armL: [20, 10, 14], armR: [28, 12, 18]}},
    ];
    if (t >= 21.5 && t < 29.6) return [
      {at: 21.8, ease: 'quick', pose: {torso: [2, 0, 0], head: [-2, -6, 0], armL: [46, -24, 62], armR: [46, -24, 62]}},
      {at: 25.0, ease: 'smooth', pose: {torso: [4, 4, 0], head: [2, 6, 2], armL: [46, -24, 62], armR: [46, -24, 62]}},
      {at: 27.5, ease: 'smooth', pose: {torso: [2, -2, 0], head: [-2, -4, 0], armL: [46, -24, 62], armR: [46, -24, 62]}},
    ];
    if (t >= 45.2 && t < 50.6) return [
      {at: 45.4, ease: 'quick', pose: {torso: [4, 0, 0], head: [4, 0, 0], armL: [24, 14, 24], armR: [86, 10, 14]}},
      {at: 47.8, ease: 'smooth', pose: {torso: [2, 4, 0], head: [0, 6, 0], armL: [20, 12, 20], armR: [40, 16, 24]}},
    ];
    if (t >= 57.90 && t < 62.20) return [
      {at: 57.90, ease: 'quick', drop: 0.10, pose: {torso: [10, 0, 0], head: [10, 0, 0], armL: [24, 10, 20], armR: [92, -18, 78]}},
      {at: 58.90, ease: 'smooth', pose: {torso: [8, 0, 0], head: [12, 2, 0], armL: [22, 10, 18], armR: [98, -14, 82]}},
      {at: 60.10, ease: 'smooth', pose: {torso: [6, 0, 0], head: [8, 0, 0], armL: [20, 8, 16], armR: [88, -12, 74]}},
      {at: 61.80, ease: 'smooth', pose: {torso: [4, -4, 0], head: [4, -6, 0], armL: [22, 10, 18], armR: [76, -10, 70]}},
    ];
    if (t >= 62.20 && t < 64.80) return [
      {at: 62.25, ease: 'quick', pose: {torso: [6, -8, 0], head: [2, -10, 0], armL: [28, 14, 20], armR: [56, 18, 36]}},
      ...throwActionBeat(62.40),
      {at: 63.4, ease: 'smooth', pose: {torso: [2, 0, 0], head: [-2, 0, 0], armL: [20, 10, 16], armR: [34, 14, 20]}},
    ];
    if (t >= 84.30 && t < 89.10) return [
      {at: 84.4, ease: 'quick', pose: {torso: [4, 8, 0], head: [-4, 10, 0], armL: [20, 14, 18], armR: [92, 10, 14]}},
      {at: 86.2, ease: 'smooth', pose: {torso: [2, -4, 0], head: [-2, -6, 2], armL: [24, 16, 20], armR: [44, 18, 24]}},
      {at: 87.8, ease: 'smooth', pose: {torso: [2, 6, 0], head: [-4, 8, 0], armL: [18, 12, 16], armR: [78, 12, 18]}},
    ];
    if (t >= 89.10) return [
      {at: 89.2, ease: 'quick', pose: {torso: [-2, -4, 0], head: [-4, -6, 0], armL: [34, 24, 20], armR: [44, 20, 24]}},
      {at: 91.0, ease: 'smooth', pose: {torso: [2, 4, 0], head: [-2, 4, 0], armL: [28, 20, 18], armR: [88, 18, 16]}},
      {at: 93.4, ease: 'smooth', pose: {torso: [-2, -2, 0], head: [-4, -2, 0], armL: [40, 26, 22], armR: [40, 26, 22]}},
    ];
  }
  if (who === 'leo') {
    if (t >= 13.90 && t < 17.20) return [
      ...scareBeat(14.10, 0, 0.65),
      {at: 15.8, ease: 'smooth', pose: {torso: [8, 0, 0], head: [6, 0, 0], armL: [42, 18, 30], armR: [42, 18, 30]}, loop: 'breathe_panic'},
    ];
    if (t >= 17.2 && t < 21.5) return [
      ...throwActionBeat(17.40),
      {at: 18.6, ease: 'snap', pose: {torso: [10, 8, 0], head: [4, 10, 0], armR: [110, 18, 22], armL: [44, 20, 24]}},
      {at: 20.2, ease: 'smooth', pose: {torso: [4, 0, 0], head: [0, 0, 0], armL: [30, 16, 20], armR: [36, 18, 22]}},
    ];
    if (t >= 40.40 && t < 45.20) return [
      {at: 40.60, ease: 'quick', drop: 0.20, pose: {torso: [16, 0, 0], head: [14, 0, 0], armL: [66, 18, 34], armR: [66, 18, 34]}},
      {at: 43.80, ease: 'snap', pose: {torso: [-4, 0, 0], head: [-8, 0, 0], armL: [30, 24, 20], armR: [30, 24, 20]}},
      {at: 44.6, ease: 'smooth', pose: {torso: [6, 0, 0], head: [4, 0, 0], armL: [36, 18, 24], armR: [36, 18, 24]}},
    ];
    if (t >= 73.9 && t < 79.5) return [
      // Arm reaches cleanly up to wipe happy tear near cheek/eye at 74.1s before lowering to laugh.
      {at: 74.1, ease: 'quick', pose: {torso: [4, -4, 0], head: [4, -4, 0], armL: [22, 12, 18], armR: [118, 8, 86]}},
      {at: 75.8, ease: 'smooth', pose: {torso: [2, 6, 0], head: [-2, 8, 0], armL: [28, 16, 22], armR: [46, 18, 28]}},
      {at: 77.6, ease: 'smooth', pose: {torso: [-2, -4, 0], head: [-4, -6, 0], armL: [24, 14, 18], armR: [36, 16, 24]}},
    ];
    if (t >= 79.50 && t < 84.30) return [
      ...scareBeat(82.30, 0, 1.05),
      {at: 83.2, ease: 'smooth', pose: {torso: [8, -6, 0], head: [4, -10, 0], armL: [52, 22, 28], armR: [52, 22, 28]}, loop: 'breathe_panic'},
    ];
    if (t >= 84.30 && t < 89.10) return [
      ...glanceThreatBeat(84.40, 0, false),
      {at: 86.0, ease: 'smooth', pose: {torso: [4, -10, 0], head: [2, -14, 0], armL: [30, 18, 22], armR: [46, 18, 26]}},
    ];
    if (t >= 89.10) return [
      {at: 89.2, ease: 'quick', pose: {torso: [-2, 4, 0], head: [-4, 6, 0], armL: [30, 22, 20], armR: [42, 20, 24]}},
      {at: 91.4, ease: 'smooth', pose: {torso: [2, -4, 0], head: [-2, -4, 0], armL: [26, 18, 18], armR: [88, 18, 18]}},
      {at: 93.5, ease: 'smooth', pose: {torso: [-2, 2, 0], head: [-4, 2, 0], armL: [38, 24, 20], armR: [38, 24, 20]}},
    ];
  }
  if (who === 'dad') {
    if (t >= 36.90 && t < 40.40) return [
      ...pressActionBeat(37.30, 'armR'),
      {at: 38.6, ease: 'smooth', pose: {torso: [6, 0, 0], head: [8, 0, 0], armL: [18, 10, 16], armR: [34, 12, 22]}},
    ];
    if (t >= 50.60 && t < 52.80) return [
      {at: 50.7, ease: 'quick', pose: {torso: [4, 0, 0], head: [6, 0, 0], armL: [24, 10, 18], armR: [44, 16, 26]}},
      {at: 51.8, ease: 'smooth', pose: {torso: [2, 0, 0], head: [4, 0, 0], armL: [20, 10, 16], armR: [38, 14, 24]}},
    ];
    if (t >= 52.8 && t < 57.9) return [
      {at: 53.0, ease: 'smooth', pose: {torso: [2, -6, 0], head: [0, -8, 0], armL: [24, 14, 18], armR: [52, 16, 30]}},
      {at: 55.5, ease: 'smooth', pose: {torso: [2, -4, 0], head: [-2, -4, 0], armL: [22, 12, 16], armR: [48, 14, 28]}},
    ];
    if (t >= 71.25 && t < 73.90) return [
      {at: 71.3, ease: 'quick', pose: {torso: [-2, 0, 0], head: [-6, 0, 0], armL: [34, 20, 20], armR: [42, 20, 24]}},
      {at: 72.4, ease: 'smooth', pose: {torso: [2, 4, 0], head: [-2, 6, 0], armL: [28, 18, 18], armR: [64, 20, 28]}},
    ];
    if (t >= 89.10) return [
      {at: 89.2, ease: 'smooth', pose: {torso: [0, 2, 0], head: [-2, 4, 0], armL: [24, 16, 18], armR: [30, 16, 20]}},
      {at: 92.0, ease: 'smooth', pose: {torso: [-1, -2, 0], head: [-4, -2, 0], armL: [28, 18, 18], armR: [28, 18, 18]}},
    ];
  }
  if (who === 'husband') {
    if (t >= 8.53 && t < 13.9) return [
      {at: 8.7, ease: 'quick', pose: {torso: [2, 0, 0], head: [-2, 0, 0], armL: [34, 10, 28], armR: [20, 10, 16]}},
      {at: 10.8, ease: 'smooth', pose: {torso: [1, 4, 0], head: [-2, 6, 0], armL: [36, 10, 30], armR: [26, 14, 20]}},
      {at: 12.6, ease: 'smooth', pose: {torso: [2, -2, 0], head: [-2, -4, 0], armL: [34, 10, 28], armR: [22, 12, 18]}},
    ];
  }
  if (who === 'maya') {
    if (t >= 0 && t < 8.6) return [
      // 0.5s: subtle impatient glance down at her wristwatch, before the plane arrives at 4.0s.
      {at: 0.50, ease: 'quick', pose: {torso: [2, -6, 0], head: [14, -18, 0], armL: [22, 12, 18], armR: [72, -22, 52]}},
      {at: 1.45, ease: 'smooth', pose: {torso: [2, -6, 0], head: [0, -8, 0], armL: [20, 12, 18], armR: [24, 14, 20]}},
      {at: 4.15, ease: 'quick', pose: {torso: [0, 4, 0], head: [-6, 10, 0], armL: [28, 16, 22], armR: [42, 20, 24]}},
      {at: 6.80, ease: 'smooth', pose: {torso: [2, 0, 0], head: [-2, 2, 0], armL: [22, 14, 18], armR: [30, 16, 20]}},
    ];
    if (t >= 89.1) return [
      {at: 89.2, ease: 'smooth', pose: {torso: [0, -2, 0], head: [-2, -4, 0], armL: [24, 16, 18], armR: [34, 18, 22]}},
      {at: 92.5, ease: 'smooth', pose: {torso: [1, 2, 0], head: [-2, 4, 0], armL: [22, 14, 18], armR: [28, 16, 20]}},
    ];
  }
  if (who === 'sam') {
    if (t >= 17.2 && t < 21.5) return [
      {at: 17.4, ease: 'smooth', pose: {torso: [2, 0, 0], head: [0, 0, 0], armL: [24, 16, 20], armR: [24, 16, 20]}},
      ...scareBeat(19.10, 0, 0.95),
      {at: 20.2, ease: 'smooth', pose: {torso: [10, 0, 0], head: [6, -6, 0], armL: [58, 24, 30], armR: [58, 24, 30]}, loop: 'breathe_panic'},
    ];
  }
  return [];
}

/** Per-take camera azimuth (degrees) so every rig subtly faces each 1-2s cut; bnk_3 keeps 3/4 profile for nose-bonk clarity. */
const BEAT_AZ: [number, number][] = [
  [0.00, -16], [1.55, 20], [3.15, 18], [4.50, 24], [6.40, -20],
  [8.53, -16], [10.35, -24], [12.10, 22],
  [13.90, -20], [15.55, 22], [17.20, 26], [18.45, 18], [19.65, -20],
  [21.50, -18], [23.50, 24], [25.65, -12], [27.55, -26],
  [29.60, 154], [31.65, 200], [33.60, 162], [35.20, 190],
  [36.90, 180], [38.65, 170],
  [40.40, 24], [41.90, -18], [43.65, 14],
  [45.20, -20], [46.70, -24], [48.65, -18],
  [50.60, 164], [51.70, 194],
  [52.80, 174], [54.10, 190], [55.40, 156], [56.65, 178],
  [57.90, -18], [59.60, 16],
  [61.30, 20], [62.65, 24], [63.75, 160], [64.80, 164], [66.25, 192],
  [67.70, 18], [69.45, -16],
  [71.25, 164], [72.55, 190],
  [73.90, -20], [76.05, 22], [77.95, -22],
  [79.50, 20], [81.00, 12], [82.25, 16],
  [84.30, 6], [85.85, -22], [87.45, -18],
  [89.10, -14], [91.20, 14], [93.30, -6],
];
function beatAz(t: number): number {
  let a = BEAT_AZ[0][1];
  for (const [ts, az] of BEAT_AZ) { if (t >= ts) a = az; else break; }
  return a;
}
/** Camera-facing yaw for each beat (degrees); matches takes.ts az => natural engagement on every cut. */
function facingDeg(t: number, who: string, _fallback: number): number {
  const az = beatAz(t);
  if (t >= 50.60 && t < 57.90) return who === 'dad' ? 175 : who === 'kid' ? 182 : az;
  const off = who === 'kid' ? -2 : who === 'leo' ? 3 : who === 'dad' ? -3 : who === 'maya' ? 2 : 0;
  return az + off;
}

/** Beat-locked emotional face selector (zero wrong emotions on sad/warm beats). */
function faceFor(who: 'kid' | 'leo' | 'dad' | 'husband' | 'maya' | 'sam', t: number): string {
  if (who === 'kid') {
    if (t < 8.53) return faceCycle(t, ['chill', 'friendly_smile', 'thinking'], 1.2, 0);
    if (t < 21.50) return faceCycle(t, ['friendly_smile', 'smug', 'chill'], 1.3, 0);
    if (t < 29.60) return faceCycle(t, ['smug', 'unimpressed'], 1.25, 0);
    if (t < 50.60) return faceCycle(t, ['thinking', 'suspicious', 'nervous'], 1.2, 0);
    if (t < 57.90) return faceCycle(t, ['friendly_smile', 'happy_d_face'], 1.4, 0);
    if (t < 62.20) return faceCycle(t, ['big_sad_eyes', 'nervous', 'tired_face'], 1.2, 0);
    if (t < 67.70) return faceCycle(t, ['anime_surprise', 'joyous_surprise', 'happy_d_face'], 1.1, 0);
    if (t < 77.95) return faceCycle(t, ['happy_d_face', 'super_happy_joy', 'friendly_smile'], 1.2, 0);
    if (t < 81.50) return faceCycle(t, ['smug', 'so_funny', 'friendly_smile'], 0.9, 0);
    return faceCycle(t, ['hilarious', 'laughing_fun_face', 'super_happy_joy'], 1.05, 0);
  }
  if (who === 'leo') {
    if (t < 17.20) return faceCycle(t, ['yum', 'sweat_it_out', 'uh_oh'], 1.0, 0);
    if (t < 21.5) return faceCycle(t, ['smug', 'so_funny', 'thinking'], 1.0, 0.2);
    if (t < 40.40) return faceCycle(t, ['smug', 'thinking', 'chill'], 1.2, 0);
    if (t < 41.90) return faceCycle(t, ['smug', 'so_funny'], 0.8, 0);
    if (t < 44.20) return faceCycle(t, ['crying', 'crybaby', 'sad'], 0.8, 0);
    if (t < 46.70) return faceCycle(t, ['uh_oh', 'disbelief', 'shocked'], 0.9, 0);
    if (t < 57.90) return faceCycle(t, ['sweat_it_out', 'nervous', 'uh_oh'], 1.1, 0);
    if (t < 79.50) return faceCycle(t, ['happy_d_face', 'overjoyed_smile', 'laughing_fun_face'], 1.2, 0);
    if (t < 84.30) return faceCycle(t, ['shocked', 'anime_surprise', 'zomg', 'absolutely_shocked'], 0.7, 0);
    return faceCycle(t, ['so_funny', 'hilarious', 'overjoyed_smile'], 1.0, 0);
  }
  if (who === 'dad') {
    if (t < 40.40) return faceCycle(t, ['tired_face', 'nervous'], 1.8, 0);
    if (t < 64.80) return faceCycle(t, ['tired_face', 'sad'], 1.6, 0);
    if (t < 67.70) return faceCycle(t, ['surprise', 'joyous_surprise', 'friendly_smile'], 1.0, 0);
    return faceCycle(t, ['overjoyed_smile', 'super_happy_joy', 'happy_d_face'], 1.1, 0);
  }
  if (who === 'husband') {
    return faceCycle(t, ['friendly_smile', 'happy_d_face', 'overjoyed_smile'], 1.3, 0.1);
  }
  if (who === 'maya') {
    return faceCycle(t, ['friendly_smile', 'happy_d_face', 'joyous_surprise'], 1.3, 0.3);
  }
  // sam
  if (t >= 19.1 && t < 21.5) return faceCycle(t, ['shocked', 'anime_surprise', 'zomg'], 0.55, 0);
  return faceCycle(t, ['smug', 'happy_d_face', 'surprise', 'hilarious'], 1.1, 0.2);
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
  const face = faceFor(who as any, t);
  // Subtle alive idle for standing holds (gentle weight shift / breath) when no major anim.
  const idleWave = (t >= 89.10 && (who === 'kid' || who === 'leo' || who === 'dad' || who === 'maya')) ? (0.18 + 0.08 * Math.sin(t * 1.8 + (who === 'kid' ? 0 : 1))) : 0;
  return {
    who, p: [mv.x, 0, mv.z], ry: deg * D2R,
    ...loc,
    wave: idleWave,
    waveT: t,
    talk: spk,
    face,
    blink: blink && !(t >= 57.90 && t < 67.70) && !(t >= 71.25 && t < 73.90) && !(t >= 82.0 && t < 83.2),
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
    t < 8.60 ? [0.65, 0, 1.65] : (t >= 89.10 ? [1.02, 0, -1.30] : [-14.00, 0, 3.20]);
  const husbandPos: [number, number, number] =
    t >= 8.40 && t < 14.00 ? [0.50, 0, 2.20] : [16.00, 0, 3.20];
  const samPos: [number, number, number] = [5.80, 0, -4.10];
  const dadSpec = spec('dad', t, THATHA_PATH);
  const kidSpec = spec('kid', t, KRISH_PATH);
  // During rain memory keep BOTH dad and kid visible under umbrella, smiling warmly toward camera.
  if (rain) {
    dadSpec.p = [-6.60, 0, 3.55];
    dadSpec.ry = 175 * D2R;
    dadSpec.face = faceCycle(t, ['friendly_smile', 'happy_d_face'], 1.4, 0);
    dadSpec.walk = 0; dadSpec.stride = 0; dadSpec.run = 0;
    kidSpec.p = [-5.85, 0, 3.45];
    kidSpec.ry = 182 * D2R;
    kidSpec.face = faceCycle(t, ['friendly_smile', 'happy_d_face'], 1.4, 0.2);
    kidSpec.walk = 0; kidSpec.stride = 0; kidSpec.run = 0;
  }
  return [
    kidSpec,
    spec('leo', t, KADHIR_PATH),
    dadSpec,
    // Maya in opening & outro only (soft midground in outro).
    ...(t < 8.60 || t >= 89.10 ? [{
      who: 'maya' as const, p: mayaPos, ry: 0, talk: 0, expr: 'smile' as const,
      face: faceFor('maya', t),
      blink: true, t,
      ...(t >= 4.00 && t < 8.53 ? {wave: 0.55, waveT: t} : {}),
      ...(t < 8.60 ? {anim: evalAnim(t, animFor(t, 'maya'), {walking: false, sitting: false}).anim} : {}),
      ...(t >= 89.10 ? {wave: 0.18 + 0.06 * Math.sin(t * 1.6), waveT: t} : {}),
      ...(t >= 89.10 ? {anim: evalAnim(t, [
        {at: 89.2, ease: 'smooth', pose: {torso: [0, -4, 0], head: [-2, -6, 0], armL: [22, 14, 18], armR: [30, 16, 22]}},
        {at: 92.5, ease: 'smooth', pose: {torso: [1, 4, 0], head: [-2, 4, 0], armL: [24, 16, 18], armR: [26, 14, 20]}},
      ], {walking: false, sitting: false}).anim} : {}),
    }] : []),
    // Husband in office beat only (never photobombs the 4.5s hook).
    ...(t >= 8.40 && t < 14.00 ? [{
      who: 'husband' as const, p: husbandPos, ry: 0, talk: 0, expr: 'smile' as const,
      face: faceFor('husband', t),
      blink: true, t,
      anim: evalAnim(t, animFor(t, 'husband'), {walking: false, sitting: false}).anim,
    }] : []),
    {
      who: 'sam', p: samPos, ry: 0, talk: 0, expr: 'smile' as const,
      face: faceFor('sam', t),
      blink: !(t >= 19.1 && t < 21.0),
      t,
      ...(t >= 17.2 && t < 21.5 ? {anim: evalAnim(t, animFor(t, 'sam'), {walking: false, sitting: false}).anim} : {}),
    },
  ];
}

export {MUTE_FACES, cutAt};
