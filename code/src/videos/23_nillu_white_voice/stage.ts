// 23_nillu_white_voice — Film-grade dynamic multi-keyframe boning & character choreography
// synchronized frame-for-frame with reference motion patterns, sequences & 95.50s Tamil VO.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP, RWho} from '../../engine/chars/roblox';
import {evalAnim, type AnimKey} from '../../engine/chars/anim';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {locomotion} from '../../engine/chars/anim_framework';
import {MOUTH} from './mouth';
import {cutAt} from './cuts';

preloadHdFaces([
  'happy_d_face', 'smug', 'chill', 'hilarious', 'laughing_fun_face', 'super_happy_joy',
  'overjoyed_smile', 'friendly_smile', 'joyous_surprise', 'nervous', 'thinking', 'shocked',
  'tired_face', 'crying', 'p22_guilt_sorry', 'p22_shock_freeze',
  'nillu_aravind_calm', 'nillu_white_eyes', 'nillu_dad_tear', 'nillu_akka_fear',
  'nillu_vikram_mock', 'nillu_warm_smile',
  'nillu_vikram_red_glow', 'nillu_blue_glow', 'nillu_gold_glow', 'nillu_dad_green_glow',
  'nillu_aravind_shut', 'nillu_white_glow',
]);

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10.5 + f / 30 / 3600, nStoryCars: 0};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / Math.max(0.001, b - a));
const mouthAt = (t: number) => MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;
const poseAnim = (t: number, keys: AnimKey[]) => evalAnim(t, keys).anim;

// Lively Academy & town background crowd in Zone 1 Courtyard (always pushed AFTER heroes!)
const CROWD_COURTYARD: [RWho, number, number, number, string, number][] = [
  ['academy_blue', -3.40, -3.20,  0.45, 'hd:friendly_smile', 0],
  ['academy_gold', -4.20, -4.40,  0.35, 'hd:happy_d_face', 1],
  ['sam',          -4.90, -6.40, -0.20, 'hd:chill', 0],
  ['academy_blue',  3.15, -3.10, -0.50, 'hd:happy_d_face', 1],
  ['academy_gold',  4.10, -4.50, -0.35, 'hd:friendly_smile', 0],
  ['academy_blue',  4.65, -6.20,  0.25, 'hd:chill', 1],
  ['leo',          -5.50, -4.80,  0.80, 'hd:super_happy_joy', 0],
  ['kid',           5.30, -4.60, -0.75, 'hd:happy_d_face', 1],
  ['maya',         -2.35, -7.10,  0.15, 'hd:friendly_smile', 0],
  ['sam',           2.25, -6.90, -0.20, 'hd:chill', 1],
  ['nina',         -6.60, -7.50,  0.50, 'hd:happy_d_face', 0],
  ['mrsgreen',      6.40, -7.60, -0.60, 'hd:friendly_smile', 1],
  ['nair',         -7.40, -8.30,  0.40, 'hd:friendly_smile', 0],
  ['arjun',         7.20, -8.40, -0.40, 'hd:happy_d_face', 1],
];

// 8 seated uniformed classmates inside Packed Classroom (right-aisle rows shifted cleanly left so c2 Vikram sightline is 100% open!)
const CLASS_CROWD: [RWho, number, number, string][] = [
  ['academy_blue', -1.85, -26.80, 'hd:chill'],
  ['academy_blue', -1.85, -25.40, 'hd:thinking'],
  ['academy_gold', -0.95, -25.40, 'hd:friendly_smile'],
  ['academy_blue',  0.05, -25.40, 'hd:chill'],
  ['academy_gold', -2.75, -26.80, 'hd:happy_d_face'],
  ['academy_blue', -2.75, -25.40, 'hd:thinking'],
  ['leo',          -0.95, -28.00, 'hd:chill'],
  ['maya',         -1.85, -28.00, 'hd:friendly_smile'],
];

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];

  // =========================================================================
  // ZONE 1: CASTLE ACADEMY PLAZA (0.00..23.60s & 85.00..95.50s)
  // =========================================================================
  if (t < 23.60 || t >= 85.00) {
    const isFinale = t >= 85.00;
    const isW0 = t < 1.45;
    const isW0b = t >= 1.45 && t < 2.25;
    const isW0c = t >= 2.25 && t < 3.00;
    const isW1 = t >= 3.00 && t < 4.75;
    const isW2 = t >= 4.75 && t < 7.60;
    const isW3 = t >= 7.60 && t < 10.25;
    const isW3b = t >= 10.25 && t < 11.40;
    const isW4 = t >= 11.40 && t < 16.50;
    const isH1 = t >= 16.50 && t < 18.90;
    const isH2 = t >= 18.90 && t < 21.15;
    const isH3 = t >= 21.15 && t < 23.60;

    // 1) HERO ARAVIND (Dynamic multi-keyframe sequences!)
    let ax = 0.00; let az = -0.15; let ary = 0.14; let walk = 0; let stride = 0; let wave = 0;
    let aFace = 'hd:nillu_aravind_calm'; let aExpr: RobloxP['expr'] = 'neutral';
    let aKeys: AnimKey[] = [{at: 0, pose: {armR: [14, 8, 12], armL: [14, 8, 12]}, ease: 'smooth', loop: 'idle_breathe'}];

    if (isW0) {
      // Ref #2 opening reveal: starts facing 3/4 back toward statue/courtyard, then pivots toward camera
      const k = seg(t, 0.00, 1.15);
      az = lerp(-0.55, -0.15, k);
      ary = lerp(2.15, 0.16, seg(t, 0.08, 0.90));
      ({walk, stride} = locomotion(k * 0.85, true, 'walk', 0.48));
      aKeys = [
        {at: 0.00, pose: {head: [-8, 0, 0], armR: [18, 10, 14], armL: [18, 10, 14]}, ease: 'smooth'},
        {at: 0.72, pose: {head: [-2, -8, 3], armR: [22, 10, 16], armL: [16, 8, 12]}, ease: 'quick', loop: 'sway'},
      ];
    } else if (isW0b || isW0c || isW1 || isW2 || isW3 || isW4) {
      ax = -9.50; az = 9.50;
    } else if (isW3b) {
      const k = seg(t, 10.25, 11.40);
      ax = lerp(-1.20, 0.25, k); az = -1.60; ary = 1.40;
      ({walk, stride} = locomotion(k * 1.1, true, 'walk', 0.48));
      aKeys = [{at: 10.25, pose: {head: [-6, -18, 0], armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'}];
    } else if (isH1) {
      // Standing cleanly on front porch step of Brick Townhouse Doorway (x=-4.75, z=2.10), waving warmly
      ax = -4.75; az = 2.10; ary = 0.92;
      aFace = 'hd:friendly_smile'; aExpr = 'smile';
      wave = seg(t, 16.65, 17.20);
      aKeys = [
        {at: 16.50, pose: {torso: [4, -12, 0], head: [-4, 10, -4], armL: [16, 10, 14]}, ease: 'quick'},
        {at: 17.05, pose: {torso: [-4, 8, 4], head: [-2, -4, 4], armL: [20, 12, 18]}, ease: 'smooth', loop: 'sway'},
      ];
    } else if (isH2) {
      const k = seg(t, 18.95, 21.10);
      ax = lerp(0.15, 0.72, k); az = lerp(0.95, 1.35, k); ary = 0.88;
      ({walk, stride} = locomotion(k * 1.15, true, 'walk', 0.48));
      aKeys = [
        {at: 18.90, pose: {head: [10, 0, 0], torso: [6, 0, 0], armR: [14, 8, 12], armL: [14, 8, 12]}, ease: 'smooth'},
        {at: 19.90, pose: {head: [14, -12, 0], torso: [8, 0, 0], armR: [14, 8, 12], armL: [14, 8, 12]}, ease: 'smooth'},
      ];
    } else if (isH3) {
      // Two-keyframe dynamic pendant toss/lift -> knowing eye flick!
      ax = 0.05; az = 0.95; ary = 0.16;
      aKeys = [
        {at: 21.15, pose: {torso: [6, -6, 0], head: [6, 8, 0], armR: [32, 16, 22], armL: [16, 8, 12]}, ease: 'quick'},
        {at: 21.55, pose: {torso: [-4, 8, -3], head: [-6, -4, 4], armR: [104, -24, 62], armL: [20, 10, 16]}, ease: 'snap', loop: 'shake'},
      ];
    } else if (t >= 85.00 && t < 89.35) {
      ax = 0.34; az = 0.48; ary = -0.58;
      aFace = 'hd:nillu_warm_smile'; aExpr = 'smile';
      aKeys = [
        {at: 85.00, pose: {torso: [4, -10, 0], head: [-4, 14, 0], armR: [36, 12, 20], armL: [26, 10, 18]}, ease: 'quick'},
        {at: 87.20, pose: {torso: [8, 4, 0], head: [4, -6, 4], armR: [68, -14, 34], armL: [62, -12, 30]}, ease: 'snap', loop: 'nod'},
      ];
    } else if (t >= 89.35) {
      const walkOff = t >= 93.35 ? seg(t, 93.35, 95.40) : 0;
      ax = 0.42; az = lerp(0.52, -0.95, walkOff); ary = walkOff > 0 ? 2.85 : 0.12;
      if (walkOff > 0) ({walk, stride} = locomotion(walkOff * 1.5, true, 'walk', 0.48));
      aFace = 'hd:nillu_warm_smile'; aExpr = 'smile';
      const shhK = walkOff > 0 ? 0 : seg(t, 89.45, 90.15);
      P.push({
        who: 'aravind_nillu', p: [ax, 0, az], ry: ary, walk, stride,
        nod: walkOff > 0 ? 0 : -0.06, tilt: walkOff > 0 ? 0 : -0.08, look: walkOff > 0 ? 0 : 0.06,
        hands: shhK > 0.05 ? {
          r: {at: [-0.01, 1.34, 0.25], palm: [0, 0, -1], fingers: [0, 1, 0], elbow: [-1, -0.5, 0.2]},
          l: {at: [-0.36, 0.72, 0.08]},
          kr: shhK, kl: 0.7, space: 'local',
        } : undefined,
        expr: aExpr, face: aFace, t, blink: true, talk: t >= 92.2 && t < 93.5 ? talk : 0,
        anim: walkOff > 0 ? poseAnim(t, [{at: 93.35, pose: {armR: [18, 6, 10], armL: [18, 6, 10]}, ease: 'quick'}]) : undefined,
      });
      aKeys = [];
    }
    if (aKeys.length > 0) {
      P.push({
        who: 'aravind_nillu', p: [ax, 0, az], ry: ary, walk, stride, wave, waveT: t,
        expr: aExpr, face: aFace, t, blink: true, talk: t >= 92.2 && t < 93.5 ? talk : 0,
        anim: wave > 0.1 ? undefined : poseAnim(t, aKeys),
      });
    }

    if (!isFinale) {
      // 2) VIKRAM RED FIRE (Dynamic snap ignition & celebratory laugh/bounce)
      let vx = -1.65; let vz = -1.10; let vry = 0.20;
      let vKeys: AnimKey[] = [
        {at: 0.00, pose: {torso: [-4, 6, 0], armR: [68, 14, 18], armL: [22, 10, 14]}, ease: 'smooth', loop: 'sway'},
      ];
      if (isW0b) {
        vry = 0.12;
        vKeys = [
          {at: 1.45, pose: {head: [8, 10, 0], armR: [24, 10, 14], armL: [16, 10, 12]}, ease: 'quick'},
          {at: 1.68, pose: {head: [-6, -4, -5], torso: [-6, -4, 0], armR: [54, 14, 18], armL: [18, 10, 12]}, ease: 'snap'},
        ];
      } else if (isW1) {
        vx = -3.15; vz = -2.25; vry = 0.48;
        vKeys = [
          {at: 3.00, pose: {torso: [10, 12, 0], head: [6, 0, 0], armR: [36, 12, 22], armL: [20, 10, 14]}, ease: 'quick'},
          {at: 3.28, pose: {torso: [-14, -10, 0], head: [-10, -4, 4], armR: [132, 24, 18], armL: [36, 16, 20]}, ease: 'snap', loop: 'shake'},
        ];
      } else if (isW4 || isW3b) {
        vx = -4.20; vz = -8.50;
      } else if (isH2) {
        vx = -0.62; vz = 0.28; vry = 0.92;
        vKeys = [
          {at: 18.90, pose: 'point_accuse', ease: 'snap'},
          {at: 19.65, pose: 'laugh_mock', ease: 'quick', loop: 'laugh'},
        ];
      } else if (isH1 || isH3 || isW2 || isW3 || isW0c) {
        vx = -9.50; vz = 8.00;
      }
      P.push({
        who: 'vikram_red', p: [vx, 0, vz], ry: vry,
        expr: isH2 ? 'laugh' : 'grin',
        face: (isW0 || isW0b || isW1) ? 'hd:nillu_vikram_red_glow' : 'hd:nillu_vikram_mock',
        t, blink: true, talk: 0,
        anim: poseAnim(t, vKeys),
      });

      // 3) ACADEMY BLUE WHISTLE (Walking lane while arms swing whistle & books dynamically!)
      let bx = 2.20; let bz = -1.25; let bry = -0.25; let bWalk = 0; let bStride = 0;
      let bKeys: AnimKey[] = [{at: 0.00, pose: {armR: [62, 10, 14], armL: [34, 10, 14]}, ease: 'smooth', loop: 'sway'}];
      if (isW2) {
        const k = seg(t, 4.75, 7.55);
        bx = lerp(3.35, 2.35, k); bz = lerp(-1.75, -0.75, k); bry = -0.65;
        ({walk: bWalk, stride: bStride} = locomotion(k * 1.45, true, 'walk', 0.46));
        bKeys = [
          {at: 4.75, pose: {head: [-4, 10, 0], torso: [4, 12, 0], armR: [116, 26, 72], armL: [62, 24, 24]}, ease: 'quick'},
          {at: 5.85, pose: {head: [-8, -8, -5], torso: [2, 16, 4], armR: [118, 26, 72], armL: [92, 28, 28]}, ease: 'smooth', loop: 'sway'},
        ];
      } else if (isW4 || isW3b) {
        bx = 3.60; bz = -8.60;
      } else if (!isW0) {
        bx = 9.50; bz = 8.50;
      }
      P.push({
        who: 'academy_blue', p: [bx, 0, bz], ry: bry, walk: bWalk, stride: bStride,
        expr: 'smile', face: (isW0 || isW2) ? 'hd:nillu_blue_glow' : 'hd:happy_d_face',
        t, blink: true, talk: 0,
        anim: poseAnim(t, bKeys),
      });

      // 4) ACADEMY GOLD HARMONIC ANANYA (Playful head sway in w0c, deep flower-heal bow in w3!)
      let gx = 1.25; let gz = -0.95; let gry = -0.20;
      let gKeys: AnimKey[] = [{at: 0.00, pose: {armR: [42, 8, 12], armL: [42, 8, 12]}, ease: 'smooth', loop: 'sway'}];
      if (isW0c) {
        gry = -0.10;
        gKeys = [
          {at: 2.25, pose: {head: [4, 8, 10], torso: [0, 0, 6], armR: [28, 10, 14], armL: [28, 10, 14]}, ease: 'quick'},
          {at: 2.58, pose: {head: [-4, -8, -8], torso: [0, 0, -6], armR: [34, 12, 16], armL: [34, 12, 16]}, ease: 'snap'},
        ];
      } else if (isW3) {
        gx = 2.10; gz = 2.35; gry = 0.35;
        gKeys = [
          {at: 7.60, drop: 0.20, pose: {torso: [14, 0, 0], head: [10, 0, 0], armR: [58, -10, 32], armL: [58, -10, 32]}, ease: 'quick'},
          {at: 8.20, drop: 0.32, pose: {torso: [24, 0, 0], head: [12, 4, -4], armR: [84, -18, 46], armL: [84, -18, 46]}, ease: 'smooth', loop: 'nod'},
        ];
      } else if (isW4 || isW3b) {
        gx = -3.40; gz = -8.50;
      } else if (!isW0) {
        gx = 9.50; gz = 8.50;
      }
      P.push({
        who: 'academy_gold', p: [gx, 0, gz], ry: gry,
        expr: 'smile', face: (isW0 || isW0c || isW3) ? 'hd:nillu_gold_glow' : 'hd:overjoyed_smile',
        t, blink: true, talk: 0,
        anim: poseAnim(t, gKeys),
      });

      if (isH2) {
        P.push({
          who: 'leo', p: [-0.92, 0, 0.72], ry: 0.96,
          expr: 'laugh', face: 'hd:hilarious', t, blink: true, talk: 0,
          anim: poseAnim(t, [
            {at: 18.90, pose: 'laugh_mock', ease: 'snap'},
            {at: 19.50, pose: {torso: [-12, 6, 0], head: [-14, 0, 8], armR: [76, 18, 24], armL: [44, 14, 18]}, ease: 'quick', loop: 'laugh'},
          ]),
        });
      }
    } else {
      // Finale Joyful Reunion
      const runK = seg(t, 85.10, 87.35);
      const ax2 = t < 89.35 ? lerp(-0.92, -0.25, runK) : -0.45;
      const az2 = t < 89.35 ? lerp(0.95, 0.45, runK) : t >= 93.35 ? lerp(0.45, -0.90, seg(t, 93.35, 95.40)) : 0.45;
      const moving = t < 87.35 || t >= 93.35;
      const loco = moving ? locomotion(t < 87.35 ? runK * 1.15 : (t - 93.35) * 0.95, true, t < 87.35 ? 'run' : 'walk', 0.44) : {walk: 0, stride: 0, run: 0};
      P.push({
        who: 'academy_gold', p: [ax2, 0, az2], ry: t < 89.35 ? 1.15 : t >= 93.35 ? 2.85 : 0.25,
        ...loco, expr: 'laugh', face: 'hd:nillu_gold_glow', t, blink: true, talk: 0,
        anim: poseAnim(t, moving ? [
          {at: c.t0, pose: {head: [-4, 4, 0], armR: [42, 10, 18], armL: [42, 10, 18]}, ease: 'smooth'},
        ] : [
          {at: 87.35, pose: {torso: [10, 0, 0], head: [-4, 0, 0], armR: [84, -12, 24], armL: [52, 10, 22]}, ease: 'snap', loop: 'nod'},
          {at: 89.35, pose: {head: [-2, 8, -4], armR: [44, -16, 56], armL: [44, -16, 56]}, ease: 'smooth', loop: 'sway'},
        ]),
      });
    }

    // Bustling Background Academy Crowd (running/playing in w3b!)
    const hideCrowd = isW0b || isW0c || isW1 || isW2 || isW3 || isH1 || isH3;
    if (!hideCrowd) {
      CROWD_COURTYARD.forEach(([who, cx, cz, cry, cface, wave], ci) => {
        const zCrowd = (isW4 || isW3b) && cz > -8.2 ? cz - 4.5 : cz;
        const xShift = isW3b && ci % 3 === 0 ? Math.sin(t * 2.5 + ci) * 0.85 : 0;
        const walkBg = isW3b && ci % 3 === 0 ? locomotion((t - 10.25) * 1.4, true, 'run', 0.45) : {};
        P.push({
          who, p: [cx + xShift, 0, zCrowd], ry: cry, ...walkBg,
          expr: 'smile', face: cface, t, blink: true, talk: 0,
          anim: poseAnim(t, [{
            at: c.t0,
            rise: isFinale && ci % 3 === 1 ? 0.35 : 0,
            pose: isFinale && ci % 2 === 0 ? 'arms_up' : wave ? {armR: [54, 16, 20], armL: [22, 10, 14]} : {armR: [18, 8, 12], armL: [28, 12, 14]},
            ease: 'smooth', loop: isFinale ? 'sway' : wave ? 'sway' : 'idle_breathe',
          }]),
        });
      });
    }
    return P;
  }

  // =========================================================================
  // ZONE 2: WARM COZY NIGHT BEDROOM FLASHBACK (23.60..38.85s @ x=-28)
  // =========================================================================
  if (t >= 23.60 && t < 38.85) {
    const isTwoShot = t >= 28.45 && t < 36.45;
    P.push({
      who: 'aravind_pajama',
      p: isTwoShot ? [-27.84, 0.34, 0.44] : [-28.15, 0.34, 0.05],
      ry: isTwoShot ? -0.15 : 1.32,
      sit: 1, sitFix: true,
      expr: 'sad', face: t >= 33.5 ? 'hd:nillu_aravind_calm' : 'hd:tired_face', t, blink: true, talk: 0,
      anim: poseAnim(t, [
        {at: 23.60, pose: {head: [-12, 0, 0], armR: [28, 8, 22], armL: [28, 8, 22]}, ease: 'smooth', loop: 'breathe_panic'},
        {at: 28.45, pose: {head: [10, 0, 0], armR: [28, 8, 22], armL: [28, 8, 22]}, ease: 'smooth', loop: 'nod'},
        {at: 36.45, pose: {head: [6, 22, 0], armR: [32, 10, 24], armL: [32, 10, 24]}, ease: 'quick'},
      ]),
    });

    const leaveK = t >= 36.45 ? seg(t, 36.45, 38.75) : 0;
    const dx = t < 28.45 ? -27.52 : isTwoShot ? -27.72 : lerp(-27.20, -24.80, leaveK);
    const dz = t < 28.45 ? 0.12 : isTwoShot ? 0.04 : lerp(0.05, -0.75, leaveK);
    const dry = t < 28.45 ? -1.15 : isTwoShot ? -0.22 : 1.38;
    const loco = t >= 36.45 ? locomotion(leaveK * 2.2, true, 'walk', 0.54) : {walk: 0, stride: 0};
    P.push({
      who: 'aravind_dad', p: [dx, 0, dz], ry: dry, ...loco,
      expr: 'sad', face: 'hd:nillu_dad_green_glow', t, blink: true, talk: t >= 28.45 && t < 35.95 ? talk : 0,
      anim: poseAnim(t, [
        {at: 23.60, drop: 0.25, pose: {torso: [24, 0, 0], head: [14, 0, 0], armR: [86, -22, 34], armL: [86, -22, 34]}, ease: 'smooth'},
        {at: 26.20, drop: 0.20, pose: {torso: [20, 0, 0], head: [12, 0, 0], armR: [64, -14, 48], armL: [64, -14, 48]}, ease: 'smooth'},
        {at: 28.45, drop: 0.00, pose: {torso: [14, 0, 0], head: [10, 4, -5], armR: [68, -14, 24], armL: [42, 10, 14]}, ease: 'smooth', loop: 'nod'},
        {at: 32.05, pose: {torso: [18, -6, 4], head: [14, -4, 4], armR: [74, -16, 26], armL: [46, 12, 16]}, ease: 'smooth'},
        {at: 36.45, seq: 'look_back', ease: 'quick'},
      ]),
    });
    return P;
  }

  // =========================================================================
  // ZONE 3: DUSK ALLEY & SAKTHI STORES DOORWAY (38.85..55.00s @ x=+28)
  // =========================================================================
  if (t >= 38.85 && t < 55.00) {
    const wK = seg(t, 38.85, 42.50);
    const ax = t < 42.50 ? lerp(25.95, 27.68, wK) : 27.68;
    const loco = t < 42.50 ? locomotion(wK * 1.35, true, 'walk', 0.48) : {walk: 0, stride: 0};
    const gasped = t >= 45.40;
    P.push({
      who: 'aravind_nillu', p: [ax, 0, 0.25], ry: t < 42.50 ? 1.48 : 0.92, ...loco,
      expr: gasped ? 'wow' : 'neutral', face: gasped ? 'hd:shocked' : 'hd:nillu_aravind_calm',
      t, blink: true, talk: t >= 45.80 && t < 48.50 ? 0.65 : 0,
      anim: poseAnim(t, [
        {at: 38.85, pose: {armR: [16, 8, 12], armL: [16, 8, 12]}, ease: 'smooth'},
        {at: 45.40, pose: {torso: [-10, -12, 0], head: [-8, 22, 0], armR: [84, 18, 28], armL: [76, 18, 28]}, ease: 'snap', loop: 'breathe_panic'},
      ]),
    });

    const scaredKid = t >= 41.80;
    P.push({
      who: 'arjun', p: [28.65, 0, -0.10], ry: -0.45,
      expr: scaredKid ? 'scared' : 'smile', face: scaredKid ? 'hd:p22_shock_freeze' : 'hd:happy_d_face',
      t, blink: true, talk: 0,
      anim: poseAnim(t, [
        {at: 38.85, pose: {armR: [36, 10, 14], armL: [24, 10, 14]}, ease: 'smooth', loop: 'sway'},
        {at: 41.80, seq: 'flinch_step', ease: 'snap'},
        {at: 42.60, drop: 0.25, pose: {torso: [-14, 0, 0], head: [-24, 0, 0], armR: [138, 22, 32], armL: [138, 22, 32]}, ease: 'snap', loop: 'tremble'},
      ]),
    });

    P.push({
      who: 'mrsgreen', p: [29.55, 0, t < 53.05 ? -1.85 : -1.40], ry: 0.15,
      expr: 'scared', face: 'hd:nillu_akka_fear', t, blink: true, talk: 0,
      anim: poseAnim(t, [
        {at: 51.45, pose: 'shock', ease: 'snap', loop: 'breathe_panic'},
        {at: 53.05, pose: {torso: [14, -8, 0], armR: [96, 8, 20], armL: [68, 12, 24]}, ease: 'quick'},
        {at: 53.65, pose: {torso: [-10, 16, 0], armR: [62, -24, 72], armL: [74, 18, 28]}, ease: 'snap', loop: 'tremble'},
      ]),
    });
    return P;
  }

  // =========================================================================
  // ZONE 4: PACKED VOICE ARTS CLASSROOM & MONOCHROME FREEZE (55.00..85.00s @ z=-28)
  // =========================================================================
  const isFrozen = t >= 76.30 && t < 82.65;

  P.push({
    who: 'academy_teacher', p: [-0.20, 0, -30.80], ry: 0.15,
    expr: t >= 64.00 ? 'wow' : 'neutral', face: t >= 64.00 ? 'hd:shocked' : 'hd:thinking',
    t, blink: !isFrozen, talk: 0,
    anim: poseAnim(t, [
      {at: 55.00, pose: {armR: [86, 14, 18], armL: [24, 10, 12]}, ease: 'smooth', loop: 'nod'},
      {at: 64.00, pose: 'shock', ease: 'snap', loop: isFrozen ? null : 'breathe_panic'},
    ]),
  });

  // Hero Classmate Ananya
  {
    const ananyaPanic = t >= 64.20 && t < 76.30;
    const ananyaAwe = t >= 76.30;
    P.push({
      who: 'academy_gold', p: [-0.95, 0, -26.75], ry: Math.PI, sit: 1, sitFix: true,
      expr: ananyaPanic ? 'scared' : ananyaAwe ? 'wow' : 'smile',
      face: ananyaPanic ? 'hd:p22_shock_freeze' : ananyaAwe ? 'hd:joyous_surprise' : 'hd:nillu_gold_glow',
      t, blink: !isFrozen, talk: 0,
      anim: poseAnim(t, [
        {at: 55.00, pose: {head: [-10, 12, 0], armR: [44, 12, 18], armL: [44, 12, 18]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 64.20, pose: {torso: [-18, 0, 0], head: [-28, 0, 0], armR: [155, 16, 48], armL: [155, 16, 48]}, ease: 'snap', loop: isFrozen ? null : 'tremble'},
        {at: 76.30, pose: {torso: [-8, 0, 0], head: [-22, 8, 0], armR: [128, 18, 36], armL: [128, 18, 36]}, ease: 'quick', loop: isFrozen ? null : 'idle_breathe'},
      ]),
    });
  }

  // Cocky Fire Bully Vikram (2-step wind-up + whip throw -> stunned -> ashamed!)
  {
    const isOTS = t >= 61.25 && t < 63.85;
    const isShame = t >= 82.65;
    const humbled = t >= 76.30;
    P.push({
      who: 'vikram_red', p: [1.52, 0, -28.15], ry: isOTS ? -2.45 : isShame ? 0.12 : -0.48,
      expr: humbled ? 'sad' : 'grin',
      face: t >= 82.65 ? 'hd:p22_guilt_sorry' : t >= 64.00 ? 'hd:shocked' : 'hd:nillu_vikram_red_glow',
      t, blink: !isFrozen, talk: t >= 61.30 && t < 63.65 ? talk : 0,
      anim: poseAnim(t, [
        {at: 57.85, pose: {torso: [-6, -8, 0], armR: [112, 16, 18], armL: [42, 14, 16]}, ease: 'snap', loop: 'sway'},
        {at: 61.25, pose: {torso: [10, -10, 0], armR: [118, 18, 22], armL: [72, 14, 16]}, ease: 'quick', loop: 'shake'},
        {at: 63.85, pose: {torso: [-14, 24, 0], armR: [152, 26, 42], armL: [54, 18, 22]}, ease: 'quick'},
        {at: 64.15, pose: {torso: [24, -26, 0], armR: [54, -28, 12], armL: [34, 16, 18]}, ease: 'snap'},
        {at: 76.30, pose: {torso: [-6, 0, 0], head: [-14, 0, 0], armR: [62, 18, 28], armL: [62, 18, 28]}, ease: 'snap', loop: null},
        {at: 82.65, pose: 'slump', ease: 'smooth', loop: 'idle_breathe'},
      ]),
    });
  }

  // Hero Aravind in Classroom: Calm seated -> Stands + BOTH hands grip collar pendant (c4) -> Hands sweep down -> SNAP "NILLU."!
  {
    const standUp = t >= 69.25;
    const eyesShut = t >= 69.25 && t < 74.45;
    const nilluGlow = t >= 74.45 && t < 82.65;
    P.push({
      who: 'aravind_nillu', p: [0.05, 0, -26.40], ry: 2.92, sit: standUp ? 0 : 1, sitFix: !standUp,
      expr: nilluGlow ? 'wow' : 'neutral',
      face: nilluGlow ? 'hd:nillu_white_glow' : eyesShut ? 'hd:nillu_aravind_shut' : 'hd:nillu_aravind_calm',
      t, blink: !nilluGlow && !eyesShut, talk: t >= 75.05 && t < 75.60 ? 0.85 : 0,
      anim: poseAnim(t, [
        {at: 55.00, pose: {armR: [36, 10, 18], armL: [36, 10, 18]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 69.25, pose: {torso: [6, 0, 0], head: [12, 0, 0], armR: [116, -32, 72], armL: [42, -55, 38]}, ease: 'quick'},
        {at: 72.40, pose: {torso: [-4, 0, 0], head: [6, 0, 0], armR: [22, 12, 16], armL: [22, 12, 16]}, ease: 'smooth'},
        {at: 74.85, pose: {torso: [-6, 0, 0], head: [-8, 0, 0], armR: [108, 16, 16], armL: [24, 10, 14]}, ease: 'snap', loop: 'idle_breathe'},
      ]),
    });
  }

  // Packed 8 seated classmates (Truly FROZEN during 76.30..82.65s!)
  for (const [who, cx, cz, cface] of CLASS_CROWD) {
    const awe = t >= 75.50;
    const panic = t >= 64.20 && t < 75.50;
    P.push({
      who, p: [cx, 0, cz], ry: Math.PI, sit: 1, sitFix: true,
      expr: panic ? 'scared' : awe ? 'wow' : 'neutral',
      face: panic ? 'hd:p22_shock_freeze' : awe ? 'hd:joyous_surprise' : cface,
      t, blink: !isFrozen, talk: 0,
      anim: poseAnim(t, [
        {at: 55.00, pose: {armR: [36, 10, 18], armL: [36, 10, 18]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 64.20, pose: {torso: [-14, 0, 0], head: [-20, 0, 0], armR: [118, 18, 22], armL: [118, 18, 22]}, ease: 'snap', loop: isFrozen ? null : 'breathe_panic'},
        {at: 76.30, pose: {torso: [-6, 0, 0], head: [-14, 0, 0], armR: [42, 14, 20], armL: [42, 14, 20]}, ease: 'quick', loop: isFrozen ? null : 'idle_breathe'},
      ]),
    });
  }

  return P;
}
