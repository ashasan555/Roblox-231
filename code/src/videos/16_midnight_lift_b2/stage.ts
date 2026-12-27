import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide, type AnimKey} from '../../engine/chars/anim';
import {cutAt} from './cuts';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {
  locomotion, scareBeat, cowardHideBeat, mockPointBeat, pressActionBeat,
  throwActionBeat, glanceThreatBeat, MUTE_FACES,
} from '../../engine/chars/anim_framework';

preloadHdFaces([
  'suspicious', 'nervous', 'sweat_it_out', 'uh_oh', 'd', 'nowai', 'not_again',
  'crying', 'crybaby', 'aghast', 'zomg', 'shocked', 'anime_surprise',
  'toughguy', 'smug', 'hilarious', 'epic_face', 'friendly_smile', 'happy_d_face',
  'yum', 'super_happy_joy', 'sinister', 'stare', 'evil_skeptic', 'frightful',
]);

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0.0 + f / 30 / 3600, nStoryCars: 0};
}

function animChar(base: Omit<RobloxP, 'anim'>, t: number, keys: AnimKey[]): RobloxP {
  const walking = (base.stride ?? 0) > 0.08;
  const ev = evalAnim(t, keys, {walking, sitting: !!base.sit});
  const p = applySlide(base.p, base.ry, ev.slideWorld);
  return {...base, p, ry: base.ry + ev.spinRad, anim: ev.anim};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / (b - a));

// ---- world anchors (cabin x -1.05..1.05, z -1.02..1.00; doors z=1.00; lobby/B2 z 1.20..9.55) ----
export const RED_B2_BUTTON: [number, number, number] = [-0.39, 1.30, -0.94];
export const LED_IN: [number, number, number] = [0.0, 2.42, 0.98];
export const WHISTLE_FLOOR: [number, number, number] = [0.12, 0.03, 0.22];
export const BIRYANI_IMPACT: [number, number, number] = [0.0, 0.08, 3.65];
export const B2_ENTITY_SPOT: [number, number, number] = [0.0, 0, 4.30];
export const WATCHMAN_TWIST_POS: [number, number, number] = [-1.45, 0, 4.90];

// ---- locked 87.80s story cues (shared with takes.ts and set.tsx) ----
export const MORNING_START = 12.096;
export const MORNING_END = 14.800;
export const DOOR_CLOSE1 = [18.40, 19.25] as const;   // boys entered night cabin
export const KADHIR_B2_PRESS_T = 30.10;               // Kadhir slams B2 button
export const POWER_CUT_T = 32.25;                     // cabin ceiling cuts off
export const EMERGENCY_ON_1 = 33.60;                  // red strobe flips ON
export const WHITE_LIGHT_T = 47.76;                   // "DING!" bright white light back ON
export const DOOR_OPEN_B2 = [55.70, 56.55] as const;  // opens onto dark B2
export const B2_THROW_T = 67.15;                      // Kadhir throws Rs.499 biryani box
export const B2_HIT_T = 68.15;
export const DOOR_CLOSE2 = [69.25, 70.05] as const;   // slam close doors leaving B2
export const DOOR_OPEN_LOBBY = [71.85, 72.55] as const; // opens onto bright Ground Lobby
export const TWIST_FLIP_T = 84.80;                    // red horror pulse + SUBSCRIBE TO ESCAPE

/** Sliding steel doors: 0 = shut, 1 = fully open. */
export function doorOpenAt(t: number): number {
  if (t < 6.40) return 0;                             // hook + early price inside lift
  if (t < 9.35) return seg(t, 6.40, 6.95);            // price: reveal dark basement door vision
  if (t < 12.096) return 0;                           // watchman flashback inside closed lift
  if (t < DOOR_CLOSE1[0]) return 1;                   // morning whistle discovery + night entry
  if (t < DOOR_CLOSE1[1]) return 1 - seg(t, DOOR_CLOSE1[0], DOOR_CLOSE1[1]);
  if (t < DOOR_OPEN_B2[0]) return 0;                  // comedy + panic + descent + DING!
  if (t < DOOR_OPEN_B2[1]) return seg(t, DOOR_OPEN_B2[0], DOOR_OPEN_B2[1]);
  if (t < DOOR_CLOSE2[0]) return 1;                   // B2 standoff + biryani throw
  if (t < DOOR_CLOSE2[1]) return 1 - seg(t, DOOR_CLOSE2[0], DOOR_CLOSE2[1]);
  if (t < DOOR_OPEN_LOBBY[0]) return 0;               // climbing back up
  if (t < DOOR_OPEN_LOBBY[1]) return seg(t, DOOR_OPEN_LOBBY[0], DOOR_OPEN_LOBBY[1]);
  return 1;                                           // bright Ground Lobby + Watchman finale
}

/** Animated LED floor indicator synced syllable-by-syllable to the Tamil countdown. */
export function ledFloorAt(t: number): string {
  if (t < 4.46) return 'G';
  if (t < 12.10) return 'B2';                         // warning flashback
  if (t < 19.46) return 'G';                          // morning + night lobby entry
  if (t < 24.50) return '1';
  if (t < 30.35) return '2';                          // rising before Kadhir hits B2
  if (t < 42.46) return '4';                          // red stall after pressing B2
  if (t < 44.85) return '4';                          // "Naangu..." (44.02)
  if (t < 45.70) return '3';                          // "moondru..." (44.86)
  if (t < 46.50) return '2';                          // "irandu..." (45.72)
  if (t < 47.30) return '1';                          // "ondru..." (46.52)
  if (t < 55.64) return 'G';                          // "DING!" false-safety Ground Floor gag!
  if (t < 70.40) return 'B2';                         // real B2 door open!
  if (t < 70.95) return '1';
  if (t < 71.40) return '2';
  if (t < TWIST_FLIP_T) return 'G';                   // back on Ground Floor
  return 'B2';
}

/** Ceiling white power cut (off during 32.25..47.76 "current cut", snapped bright on "DING!"). */
export function powerCutAt(t: number): boolean {
  return (t >= POWER_CUT_T && t < WHITE_LIGHT_T) || (t >= 55.64 && t < 70.30);
}

/** Red emergency strobe lamp flip (0..1). */
export function emergencyAt(t: number): number {
  if (t >= 6.80 && t < 9.30) return 1;                // price warning
  if (t >= 10.35 && t < MORNING_START) return 1;      // watchman disappears
  if (t >= EMERGENCY_ON_1 && t < WHITE_LIGHT_T) return 1; // panic + descent red light
  if (t >= 55.64 && t < 70.20) return 1;              // B2 open doors
  if (t >= TWIST_FLIP_T) return 1;                    // finale sting
  return 0;
}

/** Missing-watchman B2 entity: visible ONLY during B2 doors open (55.70..70.05) + early warning shadow. */
export function b2EntityAt(t: number): {p: [number, number, number]; ry: number; amt: number; recoil: number} {
  const ry = Math.PI; // faces -z toward cabin
  if (t >= 6.90 && t < 9.25) {
    return {p: [0.0, 0, 3.60], ry, amt: 0.72 * sm01((t - 6.90) / 0.35), recoil: 0};
  }
  if (t < 58.20 || t >= 70.10) return {p: B2_ENTITY_SPOT, ry, amt: 0, recoil: 0};
  const approach = sm01((t - 58.20) / 2.60);
  const recoil = seg(t, B2_HIT_T, B2_HIT_T + 0.75);
  const fade = 1 - seg(t, 69.30, 70.10);
  const z = lerp(4.45, 3.25, approach) + recoil * 1.15;
  return {p: [0.0, 0, z], ry, amt: sm01((t - 58.20) / 0.35) * fade * (1 - 0.20 * recoil), recoil};
}

/** Steaming biryani box: carried cleanly in FRONT of Kadhir's hands (y=0.66), thrown at B2, held by Watchman in twist! */
export function biryaniAt(t: number): {p: [number, number, number]; ry: number; mode: 'desk' | 'carried' | 'fly' | 'spilled' | 'hidden'; spin: number} {
  const dp = kadhirPosAt(t);
  if (t < MORNING_END) return {p: [0, 0, 0], ry: 0, mode: 'hidden', spin: 0};
  if (t < B2_THROW_T) {
    const faceAng = (t > 14.85 && t < 18.30) || (t > 71.85 && t < 74.10) ? dp.ang : 0.12;
    const offerLift = (t >= 40.4 && t < 42.4) ? 0.18 : 0;
    return {
      p: [dp.x + Math.sin(faceAng) * 0.30, 0.66 + offerLift, dp.z + Math.cos(faceAng) * 0.30],
      ry: faceAng, mode: 'carried', spin: 0,
    };
  }
  if (t < B2_HIT_T) {
    const u = (t - B2_THROW_T) / (B2_HIT_T - B2_THROW_T);
    return {
      p: [lerp(dp.x, BIRYANI_IMPACT[0], u), lerp(0.84, 1.15, u) + Math.sin(Math.PI * u) * 0.60, lerp(dp.z + 0.35, 3.30, u)],
      ry: 0.2, mode: 'fly', spin: u * 10.0,
    };
  }
  if (t < 70.10) return {p: [BIRYANI_IMPACT[0], 0.08, 3.05], ry: 0.55, mode: 'spilled', spin: 0};
  if (t < 74.40) return {p: [0, 0, 0], ry: 0, mode: 'hidden', spin: 0};
  return {p: [WATCHMAN_TWIST_POS[0] + 0.12, 0.96, WATCHMAN_TWIST_POS[2] - 0.34], ry: Math.PI + 0.25, mode: 'desk', spin: 0};
}

/** Metallic Watchman whistle ONLY during the bright morning cabin reveal (12.096..14.800). */
export function whistleAt(t: number): {visible: boolean; p: [number, number, number]; drop: number} {
  if (t < MORNING_START || t >= MORNING_END) return {visible: false, p: WHISTLE_FLOOR, drop: 0};
  return {visible: true, p: WHISTLE_FLOOR, drop: 1};
}

// ---- movement paths (zero body overlap; distance-driven leg switching) ----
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
      return {
        x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), dist: cum[i] + len * u,
        ang: len > 0.01 ? Math.atan2(dx, dz) : (i > 0 ? Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]) : 0),
      };
    }
  }
  const L = pts[pts.length - 1];
  return {x: L[1], z: L[2], dist: cum[cum.length - 1], ang: 0};
}

// Krishnan stays at x=+0.34, z=-0.42 inside closed cabin so MS two-shot (cam.z ~ +0.70) frames BOTH boys cleanly!
const KRISH_PATH: PathPt[] = [
  [0, 0.58, 0.52], [2.40, 0.58, 0.52], [2.95, 0.34, -0.42], [14.80, 0.34, -0.42],
  [14.81, 0.42, 4.80], [16.50, 0.38, 2.80], [18.25, 0.34, -0.42],
  [29.00, 0.34, -0.42], [29.80, 0.38, -0.34],
  [34.90, 0.38, -0.34], [35.60, 0.24, -0.22], // steps front-right so Kadhir hides cleanly behind left!
  [47.80, 0.24, -0.22], [48.60, 0.34, -0.42],
  [54.20, 0.34, -0.42], [55.50, 0.46, -0.12],
  [57.20, 0.46, 0.45],
  [68.30, 0.46, 0.45], [69.25, 0.40, -0.25],
  [71.85, 0.40, -0.25], [74.10, 0.38, 2.45],
  [87.80, 0.38, 2.45],
];
const KRISH_CUM = cumLens(KRISH_PATH);
export function krishPosAt(t: number) { return pathEval(KRISH_PATH, KRISH_CUM, t); }

// Kadhir stays at x=-0.30, z=-0.42 inside closed cabin -> steps slightly up to B2 -> hides visibly behind Krishnan!
const KADHIR_PATH: PathPt[] = [
  [0, -0.58, 0.58], [14.80, -0.58, 0.58],
  [14.81, -0.45, 5.10], [16.50, -0.40, 3.00], [18.25, -0.30, -0.42],
  [29.00, -0.30, -0.42], [30.05, -0.32, -0.52],
  [34.90, -0.32, -0.52], [35.75, -0.24, -0.58],
  [47.80, -0.24, -0.58], [48.65, -0.32, -0.42],
  [54.20, -0.32, -0.42], [55.50, -0.46, -0.12],
  [57.20, -0.46, 0.45],
  [68.30, -0.46, 0.45], [69.25, -0.40, -0.25],
  [71.85, -0.40, -0.25], [74.10, -0.42, 2.55],
  [87.80, -0.42, 2.55],
];
const KADHIR_CUM = cumLens(KADHIR_PATH);
export function kadhirPosAt(t: number) { return pathEval(KADHIR_PATH, KADHIR_CUM, t); }

const krishMoving = (t: number) =>
  (t > 2.40 && t < 2.95) || (t > 14.85 && t < 18.30) || (t > 34.90 && t < 35.60) || (t > 47.80 && t < 48.60) ||
  (t > 56.20 && t < 57.20) || (t > 68.30 && t < 69.25) || (t > 71.85 && t < 74.10);

const kadhirMoving = (t: number) =>
  (t > 14.85 && t < 18.30) || (t > 29.10 && t < 30.05) || (t > 34.90 && t < 35.75) ||
  (t > 47.80 && t < 48.65) || (t > 56.20 && t < 57.20) || (t > 68.30 && t < 69.25) || (t > 71.85 && t < 74.10);

const face = (group: readonly string[], t: number, speed = 1.1, offset = 0) =>
  'hd:' + group[Math.floor((t * speed + offset) % group.length) % group.length].replace(/^hd:/, '');

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const P: RobloxP[] = [];
  const kp = krishPosAt(t), dp = kadhirPosAt(t);

  const krishAt = (ry: number, faceSpec: string, expr: RobloxP['expr'], keys: AnimKey[], o: Partial<RobloxP> = {}) =>
    animChar({who: 'kid', p: [kp.x, 0, kp.z], ry, expr, face: faceSpec, t, blink: false, ...o}, t, keys);
  const kadhirAt = (ry: number, faceSpec: string, expr: RobloxP['expr'], keys: AnimKey[], o: Partial<RobloxP> = {}) =>
    animChar({who: 'leo', p: [dp.x, 0, dp.z], ry, expr, face: faceSpec, t, blink: false, ...o}, t, keys);

  if (n === 'hook') {
    P.push(krishAt(-0.15, face(MUTE_FACES.dreadTense, t, 1.4), 'worried', [
      ...glanceThreatBeat(0.3, -46, true),
      ...scareBeat(2.90, -34, 0.9),
      ...glanceThreatBeat(3.65, -24, true),
    ]));
    P.push(kadhirAt(0.12, face(MUTE_FACES.mockSarcastic, t, 1.2, 1), 'smile', [
      ...mockPointBeat(1.5, -14),
    ]));
    return P;
  }

  if (n === 'price') {
    // 9.38..12.096: Watchman Uncle inside closed cabin (z=-0.42) pressing B2 button cleanly in frame!
    if (t >= 9.38) {
      P.push(animChar({
        who: 'dad', p: [0.16, 0, -0.42], ry: Math.PI + 0.95,
        expr: t < 10.35 ? 'worried' : 'scared',
        face: t < 10.35 ? MUTE_FACES.dreadTense[1] : MUTE_FACES.horrorPeak[2], t, blink: false,
      }, t, [
        {at: 9.38, pose: {torso: [6, 0, 0], head: [4, -10, 0], armL: [24, 18, 16], armR: [28, 18, 16]}, ease: 'quick'},
        ...pressActionBeat(9.60, 'armR'),
        ...scareBeat(10.35, -24, 1.15),
      ]));
    }
    return P;
  }

  if (n === 'morning') {
    // Nobody inside bright morning cabin — ONLY Watchman's whistle on the floor!
    return P;
  }

  if (n === 'night') {
    const wk = krishMoving(t), wd = kadhirMoving(t);
    const ryK = wk ? kp.ang : -0.15;
    const ryD = wd ? dp.ang : 0.12;
    P.push(krishAt(ryK, face(MUTE_FACES.dreadTense, t, 0.9), 'worried', [
      {at: c.t0, pose: {torso: [6, 0, 0], head: [4, -14, 0], armL: [24, 16, 16], armR: [24, 16, 16]}, ease: 'quick'},
      ...pressActionBeat(17.85, 'armR'),
    ], locomotion(kp.dist, wk, 'walk')));
    P.push(kadhirAt(ryD, face(MUTE_FACES.foodJoy, t, 1.1), 'smile', [
      {at: c.t0, pose: {torso: [4, 0, 0], head: [-4, 6, 0], armL: [52, 22, 32], armR: [54, 20, 30]}, ease: 'smooth'},
    ], locomotion(dp.dist, wd, 'walk')));
    return P;
  }

  if (n === 'comedy') {
    const wd = kadhirMoving(t);
    const ryD = t >= 29.10 ? Math.PI - 0.55 : 0.20;
    P.push(krishAt(-0.18, face(MUTE_FACES.dreadTense, t, 1.3), 'worried', [
      ...glanceThreatBeat(19.50, -32, true),
      ...glanceThreatBeat(24.00, -40, true),
      ...scareBeat(30.35, -38, 1.0),
    ]));
    P.push(kadhirAt(ryD, t < 30.80 ? face(MUTE_FACES.mockSarcastic, t, 1.2, 1) : MUTE_FACES.horrorPeak[3], 'smile', [
      ...mockPointBeat(22.30, -14),
      ...mockPointBeat(25.10, -18),
      ...mockPointBeat(27.50, -12),
      {at: KADHIR_B2_PRESS_T, ease: 'quick', rise: 0.12, pose: {torso: [8, -8, 0], armR: [54, -10, 20]}},
      {at: KADHIR_B2_PRESS_T + 0.15, ease: 'snap', rise: 0.16, pose: {torso: [14, -12, 0], head: [2, -10, 0], armR: [126, -6, 18]}},
      {at: KADHIR_B2_PRESS_T + 0.48, ease: 'smooth', pose: {torso: [8, 0, 0], head: [0, 0, 0], armR: [52, 16, 20]}},
    ], locomotion(dp.dist, wd, 'walk')));
    return P;
  }

  if (n === 'panic') {
    const wk = krishMoving(t), wd = kadhirMoving(t);
    P.push(krishAt(wk ? kp.ang : -0.10, face(MUTE_FACES.horrorPeak, t, 1.4), 'scared', [
      ...scareBeat(32.30, -24, 1.05),
      ...glanceThreatBeat(35.00, 18, true),
      ...cowardHideBeat(38.00, -26),
    ], locomotion(kp.dist, wk, 'walk')));
    P.push(kadhirAt(wd ? dp.ang : 0.14, face(MUTE_FACES.cowardPlead, t, 1.3), 'scared', [
      ...scareBeat(32.35, -20, 1.05),
      ...cowardHideBeat(35.10, 22),
      ...cowardHideBeat(38.50, -18),
      {at: 40.40, pose: {torso: [14, 0, 0], head: [2, 12, 0], armL: [72, 20, 28], armR: [72, 20, 28]}, ease: 'quick', loop: 'breathe_panic'},
    ], locomotion(dp.dist, wd, 'run')));
    return P;
  }

  if (n === 'descent') {
    const wk = krishMoving(t), wd = kadhirMoving(t);
    P.push(krishAt(wk ? kp.ang : -0.12, t < WHITE_LIGHT_T ? face(MUTE_FACES.horrorPeak, t, 1.5) : face(MUTE_FACES.dreadTense, t, 1.1), t < WHITE_LIGHT_T ? 'scared' : 'worried', [
      ...glanceThreatBeat(42.50, 26, true),
      ...glanceThreatBeat(48.00, -14, false),
    ], locomotion(kp.dist, wk, 'walk')));
    P.push(kadhirAt(wd ? dp.ang : 0.15, t < WHITE_LIGHT_T ? MUTE_FACES.cowardPlead[0] : face(MUTE_FACES.mockSarcastic, t, 1.3), t < WHITE_LIGHT_T ? 'scared' : 'smile', [
      ...cowardHideBeat(42.55, 20),
      ...mockPointBeat(49.60, -12),
      ...mockPointBeat(52.40, -16),
    ], locomotion(dp.dist, wd, 'walk')));
    return P;
  }

  if (n === 'b2') {
    const wk = krishMoving(t), wd = kadhirMoving(t);
    P.push(krishAt(wk ? kp.ang : 0.08, face(MUTE_FACES.horrorPeak, t, 1.4), 'scared', [
      ...glanceThreatBeat(55.80, 6, true),
      ...scareBeat(58.40, 4, 1.15),
      ...cowardHideBeat(60.50, -18),
    ], locomotion(kp.dist, wk, 'walk')));
    P.push(kadhirAt(wd ? dp.ang : -0.08, t < 57.50 ? MUTE_FACES.dreadTense[3] : face(MUTE_FACES.horrorPeak, t, 1.5, 1), 'scared', [
      ...glanceThreatBeat(55.90, -8, true),
      ...scareBeat(58.50, 6, 1.2),
      ...cowardHideBeat(61.20, 16),
    ], locomotion(dp.dist, wd, 'walk')));
    return P;
  }

  if (n === 'throw') {
    const wk = krishMoving(t), wd = kadhirMoving(t);
    P.push(krishAt(wk ? kp.ang : 0.10, MUTE_FACES.horrorPeak[0], 'scared', [
      ...scareBeat(63.70, 8, 1.0),
      ...pressActionBeat(68.90, 'armR'),
    ], locomotion(kp.dist, wk, 'sprint')));
    P.push(kadhirAt(wd ? dp.ang : -0.06, MUTE_FACES.angryShout[0], 'scared', [
      ...throwActionBeat(B2_THROW_T),
    ], locomotion(dp.dist, wd, 'sprint')));
    return P;
  }

  if (n === 'escape') {
    const wk = krishMoving(t), wd = kadhirMoving(t);
    const ryEnd = t >= 73.90 ? 0.25 : (wk ? kp.ang : 0.08);
    P.push(krishAt(ryEnd, t < 73.90 ? face(MUTE_FACES.foodJoy, t, 1.2) : MUTE_FACES.horrorPeak[3], t < 73.90 ? 'smile' : 'scared', [
      ...glanceThreatBeat(72.00, 10, false),
      ...scareBeat(73.95, 28, 1.25),
    ], locomotion(kp.dist, wk, 'walk')));
    P.push(kadhirAt(t >= 73.90 ? 0.30 : (wd ? dp.ang : -0.08), t < 73.90 ? MUTE_FACES.foodJoy[1] : MUTE_FACES.horrorPeak[4], t < 73.90 ? 'smile' : 'scared', [
      ...glanceThreatBeat(72.10, -10, false),
      ...scareBeat(74.00, 24, 1.20),
    ], locomotion(dp.dist, wd, 'walk')));
    return P;
  }

  if (n === 'twist') {
    // Boys frozen looking back across Ground Lobby (toward Watchman Uncle at [-1.45, 4.90]);
    // Watchman holds & eats the exact Rs.499 biryani box with sinister smile!
    P.push(krishAt(0.35, face(MUTE_FACES.horrorPeak, t, 1.2), 'scared', [
      ...cowardHideBeat(74.50, 24),
      ...scareBeat(84.80, 28, 1.15),
    ]));
    P.push(kadhirAt(0.45, face(MUTE_FACES.cowardPlead, t, 1.2, 1), 'scared', [
      ...cowardHideBeat(74.60, 28),
      ...scareBeat(84.85, 24, 1.15),
    ]));
    P.push(animChar({
      who: 'dad', p: WATCHMAN_TWIST_POS, ry: Math.PI + 0.28,
      expr: 'smile', face: t >= 84.80 ? MUTE_FACES.villainCreep[2] : MUTE_FACES.villainCreep[0], t, blink: false,
    }, t, [
      {at: 74.40, pose: {torso: [6, 0, 0], head: [-4, -8, 0], armL: [54, 16, 22], armR: [56, 14, 22]}, ease: 'smooth'},
      {at: 78.20, pose: {torso: [8, 0, 0], head: [-8, 0, 0], armL: [62, 18, 22], armR: [64, 16, 22]}, ease: 'quick'},
      {at: 81.90, pose: {torso: [4, -4, 0], head: [-10, -4, 3], armL: [58, 16, 20], armR: [60, 14, 20]}, ease: 'smooth'},
      {at: 84.80, pose: {torso: [8, 0, 0], head: [-12, 0, 0], armL: [64, 18, 22], armR: [64, 18, 22]}, ease: 'snap'},
    ]));
    return P;
  }

  return P;
}
