// 19_nizhal_unmai_town — "Sarla Aunty Shadow Ragasiyam" staging + Truth-Shadow choreography.
// Zero overlap landmarks across wide open 360-deg sunset coastal town.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, type AnimKey} from '../../engine/chars/anim';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {locomotion, scareBeat, MUTE_FACES} from '../../engine/chars/anim_framework';
import {MOUTH} from './mouth';
import {cutAt} from './cuts';

preloadHdFaces([
  'fearless', 'smug', 'unimpressed', 'chill', 'thinking', 'nervous', 'sweat_it_out',
  'uh_oh', 'shocked', 'anime_surprise', 'absolutely_shocked', 'zomg', 'disbelief',
  'sad', 'sad_d', 'big_sad_eyes', 'crying', 'crybaby', 'grr', 'friendly_smile',
  'happy_d_face', 'overjoyed_smile', 'super_happy_joy', 'joyous_surprise',
  'laughing_fun_face', 'hilarious', 'tired_face',
]);

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17.5 + f / 30 / 3600, nStoryCars: 0};
}

const D2R = Math.PI / 180;
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / Math.max(0.001, b - a));
const mouthAt = (t: number) => MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;

export const MEMORY_START_T = 45.00;
export const MEMORY_END_T = 50.54;
export const BALL_HIT_T = 21.60;
export const BALL_LAND_T = 24.10;
export const TWIST_SUN_T = 33.88;

export function inMemoryAt(t: number): boolean {
  return t >= MEMORY_START_T && t < MEMORY_END_T;
}

/** Cricket ball trajectory: Kadhir bat (-4.40, 0.72, 0.60) -> over brick gate -> Sarla Aunty courtyard (-12.4, 0.16, -5.8). */
export function ballAt(t: number): {p: [number, number, number]; vis: boolean; inHand: boolean} {
  if (t < 17.80) return {p: [-4.40, 0.55, 0.60], vis: false, inHand: false};
  if (t < BALL_HIT_T) {
    const hop = Math.abs(Math.sin(t * 4.5)) * 0.18;
    return {p: [-4.25, 0.45 + hop, 0.80], vis: true, inHand: false};
  }
  if (t < BALL_LAND_T) {
    const u = (t - BALL_HIT_T) / (BALL_LAND_T - BALL_HIT_T);
    return {
      p: [lerp(-4.25, -12.30, u), lerp(0.55, 0.18, u) + Math.sin(Math.PI * u) * 2.60, lerp(0.80, -5.60, u)],
      vis: true, inHand: false,
    };
  }
  if (t < 30.20) {
    const b = Math.max(0, 1 - (t - BALL_LAND_T) / 0.9) * Math.abs(Math.sin((t - BALL_LAND_T) * 7)) * 0.35;
    return {p: [-12.10, 0.14 + b, -5.60], vis: true, inHand: false};
  }
  if (t < 34.00) {
    // Held tightly in Sarla Aunty's left hand at porch!
    const sp = posAt('mrsgreen', t);
    return {p: [sp[0] - 0.34, 0.88, sp[2] + 0.18], vis: true, inHand: true};
  }
  if (t < 64.50) {
    // Held low near waist / courtyard visible during sunset reveal & busted moment.
    const sp = posAt('mrsgreen', t);
    return {p: [sp[0] - 0.32, 0.72, sp[2] + 0.24], vis: true, inHand: true};
  }
  // Tossed playfully / held in finale!
  return {p: [-11.30, 0.25 + Math.abs(Math.sin(t * 3.8)) * 0.22, -4.70], vis: true, inHand: false};
}

/** Articulated 3D Truth Shadow state for each character (independent of spoken dialogue!). */
export type ShadowPose = {
  who: 'leo' | 'sam' | 'kid' | 'mrsgreen';
  origin: [number, number, number];
  dir: [number, number]; // ground projection forward vector
  pose: 'tremble' | 'give_vada' | 'beg_parotta' | 'hug_ball' | 'cheer_jump' | 'idle';
  t: number;
  amt: number;
};

export function shadowsAt(t: number): ShadowPose[] {
  const out: ShadowPose[] = [];
  // Kadhir flexing fearless (0..8.27s) while his 3D shadow kneels trembling covering eyes!
  if (t < 8.40) {
    const kp = posAt('leo', t);
    out.push({who: 'leo', origin: kp, dir: [0.22, 0.96], pose: 'tremble', t, amt: 1});
  }
  // Strict Annachi (8.27..13.13s) scowls while shadow secretly hands over a vada!
  if (t >= 7.80 && t < 13.40) {
    out.push({who: 'sam', origin: [7.60, 0, -5.00], dir: [0.15, 0.98], pose: 'give_vada', t, amt: 1});
  }
  // Aloof Krishnan (12.80..17.85s) pretends he's not hungry while shadow begs on knees!
  if (t >= 12.60 && t < 18.00) {
    const kp = posAt('kid', t);
    out.push({who: 'kid', origin: kp, dir: [0.35, 0.92], pose: 'beg_parotta', t, amt: 1});
  }
  // Sarla Aunty Sunset Reveal -> Hug Ball & Wipe Tears (33.5..62.0s) -> Happy Cheer Jump (62.0..76.1s)!
  if (t >= 29.00 && !inMemoryAt(t)) {
    const sp = posAt('mrsgreen', t);
    const pose = t < 33.80 ? 'idle' : (t < 62.00 ? 'hug_ball' : 'cheer_jump');
    out.push({who: 'mrsgreen', origin: sp, dir: [0.28, 0.95], pose, t, amt: 1});
  }
  return out;
}

type PathPt = [number, number, number];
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

// Clean separation >= 1.2m across every beat; bright sunlit plaza ground under Truth Shadows; clear courtyard lane 28..58s.
const KADHIR_PATH: PathPt[] = [
  [0.00, 0.00, 5.40], [8.20, 0.00, 5.40], [17.80, -4.40, 0.60], [24.20, -4.40, 0.60],
  [25.80, -9.60, -2.50], [28.20, -9.60, -2.50], [28.60, -8.40, -2.00], [58.00, -8.40, -2.00],
  [58.40, -10.20, -4.40], [67.00, -10.40, -4.40], [67.50, -11.00, -4.30], [76.10, -11.00, -4.30],
];
const KRISH_PATH: PathPt[] = [
  [0.00, -5.40, 5.40], [17.80, -5.40, 5.40], [18.20, -6.20, 0.40], [24.50, -6.20, 0.40],
  [25.80, -10.90, -2.60], [28.20, -10.90, -2.60], [28.60, -9.30, -2.20], [58.00, -9.30, -2.20],
  [58.40, -11.30, -4.50], [67.00, -11.40, -4.50], [67.50, -12.30, -4.30], [76.10, -12.30, -4.30],
];
const SARLA_PATH: PathPt[] = [
  [0.00, -12.40, -6.80], [28.00, -12.40, -6.80], [29.20, -12.40, -5.80], [58.00, -12.40, -5.80],
  [62.20, -12.40, -5.60], [67.50, -12.00, -5.70], [76.10, -12.00, -5.70],
];

function faceCycle(t: number, faces: string[], period = 1.1, phase = 0): string {
  const i = Math.floor((t + phase) / period) % faces.length;
  return 'hd:' + faces[i];
}

function animFor(t: number, who: string): AnimKey[] {
  if (who === 'leo') {
    if (t < 8.30) return [
      // Proud cocky double-arm chest flex bragging!
      {at: 0.1, ease: 'quick', pose: {torso: [-4, 0, 0], head: [-4, 0, 0], armL: [85, -30, 88], armR: [85, -30, 88]}},
      {at: 2.2, ease: 'smooth', pose: {torso: [-6, 4, 0], head: [-4, 6, 0], armL: [92, -32, 92], armR: [92, -32, 92]}},
      {at: 4.5, ease: 'smooth', pose: {torso: [-4, -4, 0], head: [-2, -4, 0], armL: [78, -24, 82], armR: [78, -24, 82]}},
    ];
    if (t >= 17.80 && t < 24.50) return [
      // Cricket bat anticipation -> big swing at 21.60s!
      {at: 18.0, ease: 'smooth', pose: {torso: [8, -14, 0], head: [2, -14, 0], armL: [42, 16, 35], armR: [52, 22, 42]}},
      {at: 21.0, ease: 'quick', pose: {torso: [12, -38, 0], head: [0, -30, 0], armL: [54, 18, 45], armR: [98, 28, 30]}},
      {at: 21.6, ease: 'snap', pose: {torso: [2, 32, 0], head: [-6, 20, 0], armL: [65, 22, 30], armR: [110, -25, 20]}},
    ];
    if (t >= 25.50 && t < 33.80) return [
      ...scareBeat(30.40, 0, 0.85),
      {at: 31.6, ease: 'smooth', pose: {torso: [10, 4, 0], head: [6, 8, 0], armL: [55, 22, 30], armR: [55, 22, 30]}, loop: 'breathe_panic'},
    ];
    if (t >= 58.00 && t < 67.20) return [
      {at: 58.2, ease: 'quick', pose: {torso: [2, -6, 0], head: [-2, -8, 0], armL: [24, 14, 18], armR: [88, 12, 18]}},
      {at: 62.5, ease: 'smooth', pose: {torso: [-2, 4, 0], head: [-4, 6, 0], armL: [44, 22, 24], armR: [54, 24, 26]}},
    ];
    if (t >= 67.20) return [
      {at: 67.5, ease: 'smooth', pose: {torso: [-2, 4, 0], head: [-4, 4, 0], armL: [40, 22, 22], armR: [58, 24, 26]}},
      {at: 71.0, ease: 'smooth', pose: {torso: [2, -4, 0], head: [-2, -4, 0], armL: [46, 24, 22], armR: [46, 24, 22]}},
    ];
  }
  if (who === 'kid') {
    if (t >= 12.60 && t < 17.85) return [
      // Aloof cool crossed arms pretending not hungry!
      {at: 12.8, ease: 'quick', pose: {torso: [2, 0, 0], head: [-4, -6, 0], armL: [46, -24, 62], armR: [46, -24, 62]}},
      {at: 15.2, ease: 'smooth', pose: {torso: [3, 4, 0], head: [-2, 6, 0], armL: [46, -24, 62], armR: [46, -24, 62]}},
    ];
    if (t >= 25.50 && t < 33.80) return [
      ...scareBeat(30.45, 0, 0.90),
      {at: 31.8, ease: 'smooth', pose: {torso: [8, -4, 0], head: [4, -6, 0], armL: [52, 20, 28], armR: [52, 20, 28]}, loop: 'breathe_panic'},
    ];
    if (t >= 62.00) return [
      {at: 62.2, ease: 'quick', pose: {torso: [-2, 4, 0], head: [-4, 6, 0], armL: [36, 20, 22], armR: [58, 22, 26]}},
      {at: 68.5, ease: 'smooth', pose: {torso: [2, -4, 0], head: [-2, -4, 0], armL: [44, 24, 24], armR: [44, 24, 24]}},
    ];
  }
  if (who === 'mrsgreen') {
    if (t >= 28.00 && t < 36.80) return [
      // Fierce Sarla Aunty swinging wooden broomstick overhead!
      {at: 28.3, ease: 'quick', pose: {torso: [6, 0, 0], head: [2, 0, 0], armL: [54, 14, 48], armR: [112, 16, 24]}},
      {at: 30.5, ease: 'snap', pose: {torso: [12, -8, 0], head: [4, -8, 0], armL: [58, 12, 52], armR: [128, 18, 18]}},
      {at: 33.5, ease: 'smooth', pose: {torso: [8, 0, 0], head: [2, 0, 0], armL: [56, 12, 52], armR: [96, 14, 26]}},
    ];
    if (t >= 36.80 && t < 58.00) return [
      // Softens gently holding ball & lowering broomstick!
      {at: 37.0, ease: 'smooth', pose: {torso: [4, 0, 0], head: [6, 0, 0], armL: [52, -10, 48], armR: [24, 12, 18]}},
    ];
    if (t >= 58.00 && t < 62.20) return [
      // Caught busted -> shy surprise!
      {at: 58.3, ease: 'quick', pose: {torso: [-2, 0, 0], head: [-4, 0, 0], armL: [48, -10, 44], armR: [46, 20, 32]}},
    ];
    if (t >= 62.20) return [
      // Warm joyful welcome waving kids inside to snacks!
      {at: 62.3, ease: 'quick', pose: {torso: [-2, 4, 0], head: [-4, 4, 0], armL: [34, 18, 22], armR: [76, 24, 28]}},
      {at: 68.0, ease: 'smooth', pose: {torso: [0, -2, 0], head: [-2, -2, 0], armL: [36, 20, 22], armR: [48, 22, 24]}},
    ];
  }
  return [];
}

/** Per-take azimuths (degrees) matching takes.ts strictly so every subject faces camera naturally. */
const TAKE_AZ: [number, number][] = [
  [0.00, 14], [2.25, -20], [5.40, 24],
  [8.27, -16], [10.60, 18],
  [13.13, 18], [15.30, -22],
  [17.85, -18], [21.00, 22], [23.50, 20],
  [25.89, 152], [28.35, 16], [30.45, 18],
  [33.88, 14], [36.80, -18], [39.60, 14],
  [43.08, 28], [45.00, 6], [47.80, -4],
  [50.88, 24], [54.20, -20],
  [58.26, 22], [60.20, -24], [62.14, -12], [64.80, 12],
  [67.28, -16], [70.20, 18], [73.20, 0],
];
function takeAz(t: number): number {
  let a = TAKE_AZ[0][1];
  for (const [ts, az] of TAKE_AZ) { if (t >= ts) a = az; else break; }
  return a;
}
function facingDeg(t: number, who: string): number {
  const az = takeAz(t);
  if (who === 'mrsgreen') return az;
  const off = who === 'kid' ? -2 : who === 'leo' ? 2 : 0;
  return az + off;
}

function faceFor(who: 'kid' | 'leo' | 'mrsgreen' | 'sam' | 'maya', t: number): string {
  if (who === 'leo') {
    if (t < 8.30) return faceCycle(t, ['fearless', 'smug'], 1.3, 0);
    if (t < 25.50) return faceCycle(t, ['chill', 'fearless', 'smug'], 1.2, 0);
    if (t < 33.80) return faceCycle(t, ['nervous', 'uh_oh', 'shocked', 'zomg'], 0.85, 0);
    if (t < 45.00) return faceCycle(t, ['anime_surprise', 'disbelief'], 1.1, 0);
    if (t < 58.20) return faceCycle(t, ['happy_d_face', 'friendly_smile'], 1.2, 0);
    if (t < 67.20) return faceCycle(t, ['friendly_smile', 'overjoyed_smile'], 1.1, 0);
    return faceCycle(t, ['hilarious', 'laughing_fun_face', 'super_happy_joy'], 1.0, 0);
  }
  if (who === 'kid') {
    if (t < 17.85) return faceCycle(t, ['unimpressed', 'smug', 'chill'], 1.2, 0);
    if (t < 25.50) return faceCycle(t, ['happy_d_face', 'friendly_smile'], 1.2, 0);
    if (t < 33.80) return faceCycle(t, ['sweat_it_out', 'shocked', 'anime_surprise'], 0.9, 0);
    if (t < 58.20) return faceCycle(t, ['sad', 'big_sad_eyes', 'thinking'], 1.2, 0);
    return faceCycle(t, ['happy_d_face', 'super_happy_joy', 'laughing_fun_face'], 1.1, 0);
  }
  if (who === 'mrsgreen') {
    if (t < 36.80) return faceCycle(t, ['grr', 'tired_face'], 1.4, 0);
    if (t < 50.54) return faceCycle(t, ['friendly_smile', 'happy_d_face'], 1.3, 0);
    if (t < 58.20) return faceCycle(t, ['sad', 'big_sad_eyes'], 1.3, 0);
    if (t < 62.10) return faceCycle(t, ['uh_oh', 'joyous_surprise'], 1.0, 0);
    return faceCycle(t, ['overjoyed_smile', 'super_happy_joy', 'laughing_fun_face'], 1.1, 0);
  }
  if (who === 'sam') {
    return faceCycle(t, ['grr', 'unimpressed', 'smug'], 1.1, 0);
  }
  return faceCycle(t, ['friendly_smile', 'happy_d_face', 'overjoyed_smile'], 1.2, 0);
}

function spec(who: 'kid' | 'leo' | 'mrsgreen', t: number, path: PathPt[], blink = true): RobloxP {
  const mv = pathEval(path, t);
  const loc = locomotion(mv.dist, mv.moving, 'walk');
  const deg = facingDeg(t, who);
  const spk = mouthAt(t);
  const animKeys = animFor(t, who);
  const ev = animKeys.length ? evalAnim(t, animKeys, {walking: mv.moving, sitting: false}) : null;
  return {
    who, p: [mv.x, 0, mv.z], ry: deg * D2R,
    ...loc,
    wave: (t >= 67.20 ? 0.20 + 0.08 * Math.sin(t * 1.9 + who.length) : 0),
    waveT: t,
    talk: spk,
    face: faceFor(who, t),
    blink: blink && !(t >= 30.0 && t < 33.8),
    expr: 'smile',
    t,
    ...(ev ? {anim: ev.anim} : {}),
  };
}

export function posAt(who: 'kid' | 'leo' | 'mrsgreen', t: number): [number, number, number] {
  const path = who === 'kid' ? KRISH_PATH : who === 'leo' ? KADHIR_PATH : SARLA_PATH;
  const mv = pathEval(path, t);
  return [mv.x, 0, mv.z];
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const mem = inMemoryAt(t);
  const leoSpec = spec('leo', t, KADHIR_PATH);
  const kidSpec = spec('kid', t, KRISH_PATH);
  const sarlaSpec = spec('mrsgreen', t, SARLA_PATH);

  // During 45.00..50.54 sepia memory flash, show young Karthik (leo stand-in) playing cricket happily in Sarla Aunty's yard!
  if (mem) {
    leoSpec.p = [-11.50, 0, -5.00];
    leoSpec.ry = 16 * D2R;
    leoSpec.walk = 0; leoSpec.stride = 0; leoSpec.run = 0;
    leoSpec.face = faceCycle(t, ['overjoyed_smile', 'super_happy_joy', 'laughing_fun_face'], 1.1, 0);
    kidSpec.p = [22.00, 0, 22.00];
    sarlaSpec.p = [-13.10, 0, -6.20];
    sarlaSpec.ry = 14 * D2R;
    sarlaSpec.face = faceCycle(t, ['overjoyed_smile', 'friendly_smile'], 1.2, 0);
  }

  return [
    leoSpec,
    kidSpec,
    sarlaSpec,
    {
      who: 'sam', p: [7.60, 0, -5.00], ry: 0, talk: 0, expr: 'smile',
      face: faceFor('sam', t), blink: true, t,
      anim: evalAnim(t, [
        {at: 8.3, ease: 'quick', pose: {torso: [4, 0, 0], head: [2, 0, 0], armL: [30, 12, 20], armR: [76, 18, 28]}},
        {at: 10.6, ease: 'smooth', pose: {torso: [2, -6, 0], head: [0, -6, 0], armL: [40, 14, 24], armR: [54, 16, 24]}},
      ], {walking: false, sitting: false}).anim,
    },
    ...(t >= 66.50 ? [{
      who: 'maya' as const, p: [-10.20, 0, -5.60] as [number, number, number],
      ry: takeAz(t) * D2R, talk: 0, expr: 'smile' as const,
      face: faceFor('maya', t), blink: true, t,
      wave: 0.22 + 0.06 * Math.sin(t * 2.0), waveT: t,
    }] : []),
  ];
}

export {MUTE_FACES, cutAt};
