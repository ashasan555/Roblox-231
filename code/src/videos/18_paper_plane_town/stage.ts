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
  if (t >= 8.40) return {p: [-0.62, 1.00, 1.50], ry: 0, roll: 0, amt: 0, glow: 0};
  // Visible peeking out of Krishnan's kangaroo pocket seam right from Frame 0.
  if (t < HOOK_LAUNCH_T) {
    const pop = seg(t, 0.20, 1.65);
    return {p: [-1.88, 0.77 + pop * 0.17, 1.02 + pop * 0.04], ry: 0.55, roll: -0.12, amt: 1, glow: 0.35};
  }
  if (t < HOOK_LAND_T) {
    const u = (t - HOOK_LAUNCH_T) / (HOOK_LAND_T - HOOK_LAUNCH_T);
    // Lands directly on Maya's right shoulder (shoulder top y~0.98m).
    return {
      p: [lerp(-1.88, -0.62, u), lerp(0.94, 1.00, u) + Math.sin(Math.PI * u) * 0.38, lerp(1.06, 1.50, u)],
      ry: lerp(0.55, 2.85, u), roll: Math.sin(u * 5) * 0.16, amt: 1, glow: 0.28,
    };
  }
  return {p: [-0.62, 1.00, 1.50], ry: 2.85, roll: 0.03, amt: 1 - seg(t, 7.90, 8.40), glow: 0.14};
}

/** 2 office planes descending onto husband's shoulders (9.00..13.73). */
export function officePlanesAt(t: number): PlaneFlight[] {
  if (t < OFFICE_LAUNCH_T || t >= 13.73) return [];
  const u = seg(t, OFFICE_LAUNCH_T, 10.90);
  const land = t >= 10.90;
  return [-0.34, 0.34].map((dx, i) => ({
    p: land
      ? [0.50 + dx, 1.35, 2.20]
      : [lerp(2.40 + dx, 0.50 + dx, u), lerp(4.40, 1.35, u) + Math.sin(Math.PI * u) * 0.32, lerp(4.20, 2.20, u)],
    ry: 0.25 + i * 0.18, roll: land ? 0.02 : Math.sin(u * 6 + i) * 0.18, amt: 1 - seg(t, 13.30, 13.73), glow: 0,
  }));
}

/** 15-plane comic swarm from Kadhir pocket onto Parotta Master (17.20..21.50). */
export function swarm15At(t: number): PlaneFlight[] {
  if (t < PAROTTA_LAUNCH_T || t >= 21.50) return [];
  return Array.from({length: 15}, (_, i) => {
    const delay = (i % 5) * 0.09 + Math.floor(i / 5) * 0.08;
    const hitT = PAROTTA_HIT_T + delay;
    const u = seg(t, PAROTTA_LAUNCH_T + delay, hitT);
    const jx = Math.sin(i * 3.7) * 0.42, jz = Math.cos(i * 2.3) * 0.35;
    const tx = 5.80 + jx * 0.32;
    const ty = 0.86 + (i % 5) * 0.10;
    const tz = -3.95 + jz * 0.14;
    // Linger visibly stuck/bouncing/sliding down for 0.85s after impact.
    const after = t > hitT ? cl01((t - hitT) / 0.85) : 0;
    const stickY = ty - after * (0.28 + (i % 3) * 0.08) + Math.sin(after * Math.PI * 2.2) * (1 - after) * 0.08;
    const stickZ = tz + after * 0.10;
    return {
      p: t <= hitT
        ? [lerp(3.20 + jx * 0.2, tx, u),
            lerp(0.50, ty, u) + Math.sin(Math.PI * u) * (0.45 + (i % 3) * 0.16),
            lerp(-0.65 + jz * 0.2, tz, u)]
        : [tx + Math.sin(after * 8 + i) * 0.02 * (1 - after), stickY, stickZ],
      ry: Math.atan2(5.80 - 3.20, -3.95 + 0.65) + (i - 7) * 0.04,
      roll: t <= hitT ? Math.sin(u * 9 + i) * 0.25 : (1 - after) * 0.45,
      amt: 1 - seg(t, 20.90, 21.50),
      glow: 0,
    };
  });
}

/** Luminous hero Golden Plane: Krishnan pocket -> Thatha right shoulder (61.30..67.70), rides cleanly with him. */
export function goldenPlaneAt(t: number): PlaneFlight {
  const tp = posAt('dad', t);
  if (t < GOLDEN_LAUNCH_T) return {p: [-4.68, 0.77, 1.42], ry: 0, roll: 0, amt: 0, glow: 0};
  if (t < GOLDEN_LAND_T) {
    const u = seg(t, GOLDEN_LAUNCH_T, GOLDEN_LAND_T);
    return {
      p: [lerp(-4.68, tp[0] + 0.35, u), lerp(0.78, 1.42, u) + Math.sin(Math.PI * u) * 0.85, lerp(1.42, tp[2] - 0.02, u)],
      ry: lerp(0.3, 3.05, u), roll: Math.sin(u * 6) * 0.14, amt: 1, glow: 1,
    };
  }
  // Ride Thatha's shoulder as he walks toward the group in finale.
  return {p: [tp[0] + 0.35, 1.42, tp[2] - 0.02], ry: 3.05, roll: 0.03, amt: 1, glow: 1};
}

/** 120 golden planes: dramatic 3D vertical rising glowing vortex from apartment windows into sky (67.70s+). */
export function goldenSwarmAt(t: number): PlaneFlight[] {
  if (t < SWARM_START_T) return [];
  const tp = posAt('dad', t);
  const count = 120;
  // Window sources (front faces of apartment rows, y 2.0..5.8m).
  const sources: [number, number, number][] = [
    [-15.5, 2.6, 8.7], [-9.0, 4.2, 8.7], [-2.4, 3.4, 8.7], [4.2, 5.2, 8.7], [11.0, 3.8, 8.7], [17.6, 4.8, 8.7],
    [-15.5, 5.4, -8.7], [-9.0, 3.0, -8.7], [-2.4, 4.8, -8.7], [4.2, 2.8, -8.7], [11.0, 5.0, -8.7], [17.6, 3.6, -8.7],
  ];
  return Array.from({length: count}, (_, i) => {
    const a = i * 2.39996; // golden angle
    const ring = 2.8 + (i % 10) * 0.95;
    const src = sources[i % sources.length];
    const startX = src[0] + Math.cos(a) * 0.35;
    const startY = src[1] + (i % 3) * 0.45;
    const startZ = src[2] + Math.sin(a) * 0.25;
    const riseDelay = (i % 12) * 0.08;
    const u = seg(t, SWARM_START_T + riseDelay, SWARM_START_T + 2.80 + (i % 7) * 0.16);
    const orbit = (t - SWARM_START_T) * (0.65 + (i % 5) * 0.12) + a;
    const converge = cl01((t - 71.2) / 4.5);
    const tx = lerp(Math.cos(orbit) * (5.5 + (i % 6) * 1.4), tp[0] + Math.cos(orbit) * ring * (1 - 0.35 * converge), 0.55);
    const tz = lerp(Math.sin(orbit) * (4.2 + (i % 5) * 0.8), tp[2] + Math.sin(orbit) * ring * 0.45, 0.55);
    const skyY = 5.5 + (i % 18) * 0.48 + Math.sin(orbit * 1.2 + i) * 0.65;
    const hoverY = 2.8 + (i % 8) * 0.55 + Math.sin(orbit * 1.4 + i) * 0.35;
    const ty = t >= 73.90 ? hoverY : skyY;
    // Rise out of windows, spiral upward, then gather above town/Thatha.
    const rise = Math.sin(Math.PI * u) * 1.8;
    return {
      p: [lerp(startX, tx, u), lerp(startY, ty, u) + rise, lerp(startZ, tz, u)],
      ry: orbit, roll: Math.sin(orbit * 2.1) * 0.24, amt: 1, glow: 1,
    };
  });
}

/** Comic nose-bonk plane: Krishnan pocket -> Kadhir nose tip (y=0.91, z+0.24, zero eyeball clip). */
export function bonkPlaneAt(t: number): PlaneFlight {
  const kp = posAt('leo', t);
  const noseY = 0.91;
  const noseZ = kp[2] + 0.24;
  if (t < BONK_LAUNCH_T) return {p: [-0.60, 0.77, 1.04], ry: 0, roll: 0, amt: 0, glow: 0};
  if (t < BONK_HIT_T) {
    const u = seg(t, BONK_LAUNCH_T, BONK_HIT_T);
    return {
      p: [lerp(-0.55, kp[0], u), lerp(0.77, noseY, u) + Math.sin(Math.PI * u) * 0.42, lerp(1.04, noseZ, u)],
      ry: Math.atan2(kp[0] + 0.55, noseZ - 1.04), roll: Math.sin(u * 7) * 0.22, amt: 1, glow: 0.18,
    };
  }
  // Funny bounce/wobble off the nose, then dangle.
  const after = cl01((t - BONK_HIT_T) / 0.75);
  const bounce = Math.exp(-after * 4.2) * Math.sin(after * Math.PI * 3.2);
  return {
    p: [kp[0] + bounce * 0.10, noseY + Math.max(0, bounce) * 0.18 - after * 0.08, noseZ + 0.03 + after * 0.05],
    ry: 3.05 + bounce * 0.8,
    roll: 0.10 + bounce * 0.9,
    amt: 1 - seg(t, 88.20, 89.10),
    glow: 0.12,
  };
}

/** Comic *pffft* smoke puff on Kadhir fake-cry (43.80..45.20). */
export function fakeCryAt(t: number): number {
  if (t < FAKECRY_T || t >= 45.20) return 0;
  return Math.sin(Math.PI * cl01((t - FAKECRY_T) / (45.20 - FAKECRY_T)));
}

/** 4 soft pastel neighbour planes gliding diagonally OVER/PAST Stone-Heart Krishnan (y=1.7..2.2m), never touching him. */
export function passingPlanesAt(t: number): PlaneFlight[] {
  if (t < 22.50 || t >= 29.40) return [];
  return Array.from({length: 4}, (_, i) => {
    const u = (t - (22.50 + i * 1.50)) / 2.80;
    if (u < 0 || u > 1) return {p: [0, 0, 0], ry: 0, roll: 0, amt: 0, glow: 0};
    return {
      p: [lerp(-3.40 + i * 0.55, 3.60 - i * 0.35, u),
          1.72 + i * 0.15 + Math.sin(Math.PI * u) * 0.12,
          lerp(2.00 - i * 0.20, -0.65 + i * 0.15, u)],
      ry: Math.atan2(7.0 - i * 0.9, -2.65 + i * 0.35),
      roll: -0.08 + Math.sin(u * 5 + i) * 0.12,
      amt: Math.min(seg(u, 0, 0.12), 1 - seg(u, 0.86, 1)),
      glow: 0.08,
    };
  }).filter((pl) => pl.amt > 0.01);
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
  [50.20, 0.00, 0.80], [52.80, -5.85, 3.45], [57.90, -5.85, 3.45], [58.30, -4.80, 1.20], [61.30, -4.80, 1.20],
  [67.70, -4.00, 1.00], [79.50, -0.60, 0.88], [84.30, -0.25, 0.85], [88.80, -0.25, 0.85], [89.10, -0.35, 1.20], [95.67, -0.35, 1.20],
];
const KADHIR_PATH: PathPt[] = [
  [0.00, 3.20, -0.80], [13.90, 3.20, -0.80], [17.20, 3.20, -0.80], [21.50, 3.20, -0.80],
  [29.60, 3.20, -1.20], [40.40, 1.80, 1.00], [45.20, 1.80, 1.00], [50.60, 1.80, 1.00],
  [73.90, 2.20, 0.80], [79.50, 2.20, 0.80], [82.20, 1.95, 0.45], [84.30, 1.65, -0.35],
  [87.20, 2.25, -0.95], [89.10, 0.55, 1.20], [95.67, 0.55, 1.20],
];
const THATHA_PATH: PathPt[] = [
  [0.00, -8.00, 4.20], [50.60, -8.00, 4.20], [51.70, -6.95, 3.60], [52.80, -6.35, 2.30], [53.40, -6.60, 3.55],
  [57.90, -6.60, 3.55], [58.30, -6.70, 3.86], [74.50, -6.70, 3.86], [89.10, -1.05, -1.65], [95.67, -1.05, -1.65],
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
      {at: 74.1, ease: 'quick', pose: {torso: [8, 0, 0], head: [10, 0, 0], armL: [24, 12, 18], armR: [84, -10, 70]}},
      {at: 76.0, ease: 'smooth', pose: {torso: [4, 6, 0], head: [2, 8, 0], armL: [28, 16, 22], armR: [48, 18, 30]}},
      {at: 77.8, ease: 'smooth', pose: {torso: [2, -4, 0], head: [-2, -6, 0], armL: [22, 14, 18], armR: [36, 16, 24]}},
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

/** Primary camera azimuth per SHOT_REAL beat (degrees); every rig faces the lens, zero back-of-head shots. */
const BEAT_AZ: [number, number][] = [
  [0.00, 14], [4.00, 12], [8.53, -8], [13.90, -14], [17.20, 6],
  [21.50, -16], [29.60, 176], [36.90, 178], [40.40, 8], [45.20, 22],
  [50.60, 178], [57.90, -14], [61.30, 8], [64.80, 174], [67.70, 0],
  [71.25, 174], [73.90, -14], [79.50, -18], [84.30, 6], [89.10, -14],
];
function beatAz(t: number): number {
  let a = BEAT_AZ[0][1];
  for (const [ts, az] of BEAT_AZ) { if (t >= ts) a = az; else break; }
  return a;
}
/** Camera-facing yaw for each beat (degrees); matches takes.ts az => |ry - az| <= 50deg. */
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
    if (t < 84.30) return faceCycle(t, ['happy_d_face', 'super_happy_joy', 'friendly_smile'], 1.2, 0);
    return faceCycle(t, ['hilarious', 'laughing_fun_face', 'super_happy_joy'], 1.05, 0);
  }
  if (who === 'leo') {
    if (t < 17.20) return faceCycle(t, ['yum', 'sweat_it_out', 'uh_oh'], 1.0, 0);
    if (t < 21.5) return faceCycle(t, ['smug', 'so_funny', 'thinking'], 1.0, 0.2);
    if (t < 40.40) return faceCycle(t, ['smug', 'thinking', 'chill'], 1.2, 0);
    if (t < 43.80) return faceCycle(t, ['crying', 'crybaby', 'sad'], 0.8, 0);
    if (t < 57.90) return faceCycle(t, ['sweat_it_out', 'nervous', 'uh_oh'], 1.1, 0);
    if (t < 79.50) return faceCycle(t, ['happy_d_face', 'overjoyed_smile', 'friendly_smile'], 1.2, 0);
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
    t < 8.60 ? [-0.85, 0, 1.55] : (t >= 89.10 ? [1.20, 0, -1.60] : [-14.00, 0, 3.20]);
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
