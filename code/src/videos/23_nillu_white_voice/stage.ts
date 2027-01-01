// 23_nillu_white_voice — Studio-Grade Animation, Real Modular Lip Sync & Zero Prop Clipping (95.50s).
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
  'nillu_akka_fear', 'nillu_vikram_mock', 'nillu_warm_smile',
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

// Dense bustling 26-character Academy Courtyard crowd placed cleanly clear of fountains (x=2.4..4.2,z=1.0..2.6), cafe & statue!
const CROWD_COURTYARD: [RWho, number, number, number, string, number][] = [
  ['academy_blue', -3.20, -2.60,  0.40, 'hd:friendly_smile', 0],
  ['academy_gold', -4.40, -3.90,  0.30, 'hd:happy_d_face', 1],
  ['sam',          -5.20, -5.80, -0.20, 'hd:chill', 0],
  ['academy_blue',  3.10, -2.40, -0.45, 'hd:happy_d_face', 1],
  ['academy_gold',  4.30, -3.80, -0.35, 'hd:friendly_smile', 0],
  ['academy_blue',  4.90, -5.60,  0.25, 'hd:chill', 1],
  ['leo',          -5.60, -4.60,  0.75, 'hd:super_happy_joy', 0],
  ['kid',           5.50, -4.40, -0.75, 'hd:happy_d_face', 1],
  ['maya',         -2.50, -7.20,  0.15, 'hd:friendly_smile', 0],
  ['sam',           2.50, -7.00, -0.20, 'hd:chill', 1],
  ['nina',         -6.60, -7.40,  0.50, 'hd:happy_d_face', 0],
  ['akka',          6.40, -7.50, -0.60, 'hd:friendly_smile', 1],
  ['nair',         -7.50, -8.30,  0.40, 'hd:friendly_smile', 0],
  ['arjun',         7.30, -8.40, -0.40, 'hd:happy_d_face', 1],
  ['academy_blue', -2.65,  3.20,  0.80, 'hd:happy_d_face', 1],
  ['academy_gold', -3.60,  4.10,  1.20, 'hd:overjoyed_smile', 0],
  ['leo',          -6.20, -1.20,  0.55, 'hd:chill', 0],
  ['maya',          6.20, -1.40, -0.55, 'hd:friendly_smile', 1],
  ['academy_blue', -7.20,  3.50,  0.90, 'hd:chill', 0],
  ['academy_gold',  7.10,  3.40, -0.90, 'hd:happy_d_face', 1],
  ['sam',          -1.80,  5.60,  2.80, 'hd:friendly_smile', 0],
  ['nina',          0.80,  6.10, -2.90, 'hd:happy_d_face', 1],
  ['kid',          -4.80,  6.40,  2.40, 'hd:super_happy_joy', 1],
  ['arjun',         4.90,  6.20, -2.40, 'hd:friendly_smile', 0],
  ['academy_blue', -8.40, -5.20,  0.45, 'hd:chill', 0],
  ['academy_gold',  8.40, -5.00, -0.45, 'hd:happy_d_face', 1],
];

// Seated uniformed classmates inside Enclosed Classroom (front & back sightlines for Ananya & Aravind kept 100% OPEN!)
const CLASS_CROWD: [RWho, number, number, string][] = [
  ['academy_blue', -1.85, -26.80, 'hd:chill'],
  ['academy_blue', -1.85, -25.40, 'hd:thinking'],
  ['academy_gold',  1.05, -25.40, 'hd:friendly_smile'],
  ['academy_blue',  1.85, -25.40, 'hd:chill'],
  ['academy_gold', -2.75, -26.80, 'hd:happy_d_face'],
  ['academy_blue', -2.75, -25.40, 'hd:thinking'],
  ['leo',          -2.75, -28.00, 'hd:chill'],
  ['maya',         -1.85, -29.10, 'hd:friendly_smile'],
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
    const isW0 = t < 1.70;
    const isW0b = t >= 1.70 && t < 2.35;
    const isW0c = t >= 2.35 && t < 3.00;
    const isW1 = t >= 3.00 && t < 4.75;
    const isW2 = t >= 4.75 && t < 7.60;
    const isW3 = t >= 7.60 && t < 10.25;
    const isW3b = t >= 10.25 && t < 11.40;
    const isW4 = t >= 11.40 && t < 16.50;
    const isH1 = t >= 16.50 && t < 18.90;
    const isH2a = t >= 18.90 && t < 20.05;
    const isH2b = t >= 20.05 && t < 21.15;
    const isH3 = t >= 21.15 && t < 23.60;

    // 1) HERO ARAVIND
    let ax = 0.00; let az = -0.15; let ary = 0.14; let walk = 0; let stride = 0; let wave = 0;
    let aFace = 'NilluCalm+neutral'; let aExpr: RobloxP['expr'] = 'neutral';
    let aKeys: AnimKey[] = [{at: 0, pose: {armR: [14, 8, 12], armL: [14, 8, 12]}, ease: 'smooth', loop: 'idle_breathe'}];

    if (isW0) {
      const k = seg(t, 0.25, 1.55);
      az = lerp(-0.65, -0.15, k);
      ary = lerp(2.25, 0.16, seg(t, 0.45, 1.35));
      ({walk, stride} = locomotion(k * 0.9, true, 'walk', 0.48));
      aKeys = [
        {at: 0.00, pose: {head: [-8, 0, 0], armR: [18, 10, 14], armL: [18, 10, 14]}, ease: 'smooth'},
        {at: 0.95, pose: {head: [-2, -6, 0], armR: [22, 10, 16], armL: [16, 8, 12]}, ease: 'quick'},
      ];
    } else if (isW0b || isW0c || isW1 || isW2 || isW3 || isW4 || isH2a) {
      ax = -11.50; az = 11.50; // clearly off-stage during dedicated cutouts
    } else if (isW3b) {
      const k = seg(t, 10.25, 11.40);
      ax = lerp(-1.20, 0.30, k); az = -1.60; ary = 1.40;
      ({walk, stride} = locomotion(k * 1.1, true, 'walk', 0.48));
      aKeys = [{at: 10.25, pose: {head: [-8, -14, 0], armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'}];
    } else if (isH1) {
      ax = -4.75; az = 2.10; ary = 0.85;
      aFace = 'NilluCalm+HappyHalf'; aExpr = 'smile';
      wave = seg(t, 16.65, 17.25);
      aKeys = [{at: 16.50, pose: {torso: [2, -8, 0], head: [-2, 8, 0], armL: [16, 10, 14]}, ease: 'quick'}];
    } else if (isH2b) {
      const k = seg(t, 20.05, 21.15);
      ax = 0.55; az = lerp(0.90, 1.55, k); ary = 0.14;
      ({walk, stride} = locomotion(k * 1.2, true, 'walk', 0.48));
      aFace = 'NilluCalm+SadHalf'; aExpr = 'sad';
      aKeys = [{at: 20.05, pose: {head: [8, 0, 0], torso: [4, 0, 0], armR: [14, 8, 12], armL: [14, 8, 12]}, ease: 'smooth'}];
    } else if (isH3) {
      ax = 0.05; az = 0.95; ary = 0.12;
      aFace = 'NilluCalm+neutral'; aExpr = 'neutral';
      aKeys = [
        {at: 21.15, pose: {torso: [6, -6, 0], head: [4, 6, 0], armR: [36, 16, 24], armL: [16, 8, 12]}, ease: 'quick'},
        {at: 21.65, pose: {torso: [-2, 4, 0], head: [-4, 0, 0], armR: [92, -32, 68], armL: [20, 10, 16]}, ease: 'snap'},
      ];
    } else if (t >= 85.00 && t < 87.35) {
      ax = 0.46; az = 0.48; ary = -0.35;
      aFace = 'NilluCalm+HappyHalf'; aExpr = 'smile';
      aKeys = [{at: 85.00, pose: {torso: [2, -8, 0], head: [-4, 12, 0], armR: [34, 12, 18], armL: [24, 10, 16]}, ease: 'quick'}];
    } else if (t >= 87.35 && t < 89.35) {
      // Separated cleanly right of Ananya (0.94m spacing) + angled slightly so White Voice Badge & notebook shine cleanly!
      ax = 0.46; az = 0.48; ary = -0.44;
      aFace = 'NilluCalm+HappyOpened'; aExpr = 'smile';
      aKeys = [
        {at: 87.35, pose: {torso: [4, -4, 0], armR: [62, -6, 26], armL: [58, -8, 24]}, ease: 'quick'},
        {at: 88.05, pose: {torso: [2, 2, 0], head: [0, -6, 0], armR: [68, -10, 30], armL: [66, -10, 28]}, ease: 'snap'},
      ];
    } else if (t >= 89.35) {
      // Warm glowing front-facing finale through 95.50s — clean finger near chin ("Shhh..."), gleaming White Badge clearly visible!
      ax = 0.42; az = 0.52; ary = 0.06;
      aFace = 'NilluCalm+HappyOpened'; aExpr = 'smile';
      aKeys = [
        {at: 89.35, pose: {head: [-2, 4, 0], armR: [28, 12, 20], armL: [14, 8, 12]}, ease: 'quick'},
        {at: 89.85, pose: {head: [-4, 2, -3], torso: [-2, 2, 0], armR: [96, -24, 86], armL: [16, 8, 12]}, ease: 'snap'},
      ];
    }
    const useShhhIK = t >= 90.20;
    P.push({
      who: 'aravind_nillu', p: [ax, 0, az], ry: ary, walk, stride, wave, waveT: t,
      expr: aExpr, face: aFace, t, blink: true, talk: (t >= 89.6 && t < 93.5) ? talk : 0,
      hands: useShhhIK ? {
        r: {at: [ax + 0.02, 1.21, az + 0.16], palm: [0, 0, -1], fingers: [0, 1, 0]},
        kr: 1, space: 'world',
      } : undefined,
      anim: useShhhIK ? undefined : (wave > 0.1 ? undefined : poseAnim(t, aKeys)),
    });

    if (!isFinale) {
      // 2) VIKRAM RED FIRE
      let vx = -1.65; let vz = -1.10; let vry = 0.20;
      let vKeys: AnimKey[] = [{at: 0.00, pose: {torso: [-4, 6, 0], armR: [68, 14, 18], armL: [22, 10, 14]}, ease: 'smooth'}];
      if (isW0b) {
        vry = 0.14;
        vKeys = [
          {at: 1.70, pose: {head: [8, 10, 0], armR: [24, 10, 14], armL: [16, 10, 12]}, ease: 'quick'},
          {at: 1.92, pose: {head: [-6, -4, -4], torso: [-6, -4, 0], armR: [54, 14, 18], armL: [18, 10, 12]}, ease: 'snap'},
        ];
      } else if (isW1) {
        vx = -3.15; vz = -2.25; vry = 0.32;
        vKeys = [
          {at: 3.00, pose: {torso: [10, 12, 0], head: [6, 0, 0], armR: [36, 12, 22], armL: [20, 10, 14]}, ease: 'quick'},
          {at: 3.28, pose: {torso: [-14, -8, 0], head: [-10, -4, 4], armR: [128, 22, 18], armL: [36, 16, 20]}, ease: 'snap', loop: 'shake'},
        ];
      } else if (isW4 || isW3b) {
        vx = -4.20; vz = -9.20;
      } else if (isH2a) {
        vx = -0.78; vz = 0.45; vry = 0.22;
        vKeys = [
          {at: 18.90, pose: 'point_accuse', ease: 'snap'},
          {at: 19.45, pose: 'laugh_mock', ease: 'quick', loop: 'laugh'},
        ];
      } else if (!isW0) {
        vx = -11.50; vz = 11.50;
      }
      P.push({
        who: 'vikram_red', p: [vx, 0, vz], ry: vry,
        expr: isH2a ? 'laugh' : 'grin',
        face: (isW0 || isW0b || isW1) ? 'NilluVikramRed+angryteeth' : 'hd:nillu_vikram_mock',
        t, blink: true, talk: 0,
        anim: poseAnim(t, vKeys),
      });

      // 3) ACADEMY BLUE WHISTLE (Blows whistle cleanly in w2 with floating books centered in view!)
      let bx = 2.20; let bz = -1.25; let bry = -0.25; let bWalk = 0; let bStride = 0;
      let bKeys: AnimKey[] = [{at: 0.00, pose: {armR: [62, 10, 14], armL: [34, 10, 14]}, ease: 'smooth'}];
      if (isW2) {
        const k = seg(t, 4.75, 7.55);
        bx = lerp(2.55, 1.85, k); bz = lerp(-1.15, -0.45, k); bry = -0.18;
        ({walk: bWalk, stride: bStride} = locomotion(k * 1.45, true, 'walk', 0.46));
        bKeys = [
          {at: 4.75, pose: {head: [-4, 4, 0], torso: [4, 6, 0], armR: [112, 34, 78], armL: [84, 12, 24]}, ease: 'quick'},
          {at: 5.85, pose: {head: [-8, -6, 0], torso: [2, 10, 0], armR: [114, 34, 78], armL: [96, 16, 28]}, ease: 'smooth'},
        ];
      } else if (isW4 || isW3b) {
        bx = 3.60; bz = -9.20;
      } else if (!isW0) {
        bx = 11.50; bz = 11.50;
      }
      P.push({
        who: 'academy_blue', p: [bx, 0, bz], ry: bry, walk: bWalk, stride: bStride,
        expr: 'smile', face: (isW0 || isW2) ? 'NilluBlueGlow+neutral' : 'hd:happy_d_face',
        t, blink: true, talk: 0,
        anim: poseAnim(t, bKeys),
      });

      // 4) ACADEMY GOLD HARMONIC ANANYA (Clean open-ground planter crouch — zero stone clipping!)
      let gx = 1.25; let gz = -0.95; let gry = -0.20;
      let gKeys: AnimKey[] = [{at: 0.00, pose: {armR: [42, 8, 12], armL: [42, 8, 12]}, ease: 'smooth'}];
      if (isW0c) {
        gry = -0.12;
        gKeys = [
          {at: 2.35, pose: {head: [4, 8, 8], torso: [0, 0, 4], armR: [28, 10, 14], armL: [28, 10, 14]}, ease: 'quick'},
          {at: 2.65, pose: {head: [-4, -8, -6], torso: [0, 0, -4], armR: [34, 12, 16], armL: [34, 12, 16]}, ease: 'snap'},
        ];
      } else if (isW3) {
        // Seated/crouching 0.85m behind-left of open garden planter ([2.30, 2.40]), zero fountain overlap!
        gx = 1.72; gz = 1.72; gry = 0.62;
        gKeys = [
          {at: 7.60, drop: 0.28, pose: {torso: [14, 0, 0], head: [10, 0, 0], armR: [64, -10, 24], armL: [64, -10, 24]}, ease: 'quick'},
          {at: 8.25, drop: 0.36, pose: {torso: [20, 0, 0], head: [14, 4, 0], armR: [76, -12, 32], armL: [76, -12, 32]}, ease: 'smooth'},
        ];
      } else if (isW4 || isW3b) {
        gx = -3.40; gz = -9.20;
      } else if (!isW0) {
        gx = 11.50; gz = 11.50;
      }
      P.push({
        who: 'academy_gold', p: [gx, 0, gz], ry: gry,
        expr: 'smile', face: (isW0 || isW0c || isW3) ? 'NilluGoldGlow+HappyOpened' : 'hd:overjoyed_smile',
        t, blink: true, talk: 0,
        anim: poseAnim(t, gKeys),
      });

      if (isH2a) {
        P.push({
          who: 'leo', p: [-0.08, 0, 0.42], ry: -0.22,
          expr: 'laugh', face: 'hd:hilarious', t, blink: true, talk: 0,
          anim: poseAnim(t, [
            {at: 18.90, pose: 'laugh_mock', ease: 'snap'},
            {at: 19.45, pose: {torso: [-10, 4, 0], head: [-10, 0, 4], armR: [76, 18, 24], armL: [44, 14, 18]}, ease: 'quick', loop: 'laugh'},
          ]),
        });
      }
    } else {
      // Finale Joyful Reunion -> Clean 0.94m side-by-side separation in f1b (ZERO overlap!) + clear beside Aravind in f2!
      const runK = seg(t, 85.05, 87.25);
      const ax2 = t < 87.35 ? lerp(-1.25, -0.48, runK) : t < 89.35 ? -0.48 : -0.64;
      const az2 = t < 87.35 ? lerp(0.95, 0.48, runK) : 0.46;
      const moving = t < 87.25;
      const loco = moving ? locomotion(runK * 1.25, true, 'run', 0.44) : {walk: 0, stride: 0, run: 0};
      P.push({
        who: 'academy_gold', p: [ax2, 0, az2], ry: t < 87.35 ? 1.15 : t < 89.35 ? 0.52 : 0.16,
        ...loco, expr: 'laugh', face: 'NilluGoldGlow+HappyOpened', t, blink: true, talk: 0,
        anim: poseAnim(t, moving ? [
          {at: 85.00, pose: {head: [-4, 4, 0], armR: [48, 12, 18], armL: [48, 12, 18]}, ease: 'smooth'},
        ] : [
          {at: 87.35, pose: {torso: [6, 0, 0], head: [-2, 0, 0], armR: [78, -12, 26], armL: [72, -10, 24]}, ease: 'snap'},
          {at: 89.35, pose: {head: [-2, 6, 0], armR: [36, 12, 24], armL: [36, 12, 24]}, ease: 'smooth', loop: 'sway'},
        ]),
      });
    }

    const hideCrowd = isW0b || isW0c || isW1 || isW2 || isW3 || isH1 || isH3;
    if (!hideCrowd) {
      CROWD_COURTYARD.forEach(([who, cx, cz, cry, cface, wave], ci) => {
        const zCrowd = (isW4 || isW3b) && cz > -8.6 ? cz - 4.5 : cz;
        const xShift = (isW0 || isW3b || isFinale) && ci % 3 === 0 ? Math.sin(t * 2.2 + ci) * 0.75 : 0;
        const walkBg = (isW0 || isW3b || isFinale) && ci % 3 === 0 ? locomotion(t * 1.1 + ci, true, isFinale ? 'run' : 'walk', 0.45) : {};
        P.push({
          who, p: [cx + xShift, 0, zCrowd], ry: cry, ...walkBg,
          expr: 'smile', face: cface, t, blink: true, talk: 0,
          anim: poseAnim(t, [{
            at: c.t0,
            rise: isFinale && ci % 3 === 1 ? 0.28 : 0,
            pose: isFinale && ci % 2 === 0 ? 'arms_up' : wave ? {armR: [48, 14, 18], armL: [20, 10, 12]} : {armR: [18, 8, 12], armL: [28, 12, 14]},
            ease: 'smooth', loop: isFinale ? 'sway' : 'idle_breathe',
          }]),
        });
      });
    }
    return P;
  }

  // =========================================================================
  // ZONE 2: COZY WALLPAPERED NIGHT BEDROOM + OTS CONVERSATION (23.60..38.85s @ x=-28)
  // =========================================================================
  if (t >= 23.60 && t < 38.85) {
    // Young Aravind seated ON TOP of bed mattress (y = 0.56!) clearly separated left of Father!
    const nod = t >= 29.85 && t < 32.00 ? Math.sin((t - 29.85) * 3.0) * 5 : 0;
    P.push({
      who: 'aravind_pajama',
      p: [-28.45, 0.56, 0.15],
      ry: 0.42,
      sit: 1, sitFix: true,
      expr: 'sad', face: t >= 33.0 ? 'NilluCalm+neutral' : 'NilluCalm+SadHalf', t, blink: true, talk: 0,
      anim: poseAnim(t, [
        {at: 23.60, pose: {head: [-4, 18, 0], armR: [28, 8, 22], armL: [28, 8, 22]}, ease: 'smooth'},
        {at: 29.85, pose: {head: [8 + nod, 14, 0], armR: [28, 8, 22], armL: [28, 8, 22]}, ease: 'smooth'},
        {at: 35.95, pose: {head: [-4, -22, 0], armR: [28, 8, 22], armL: [28, 8, 22]}, ease: 'quick'},
      ]),
    });

    // Father sitting/standing bedside RIGHT of son ([-27.55, 0, 0.10], ry=-0.42):
    // Hand gently placed ON Aravind's shoulder via IK (`23.60..35.95s`) + REAL syllable lip-sync + ZERO head-shake!
    const leaveK = t >= 35.95 ? seg(t, 35.95, 38.75) : 0;
    const dx = t < 35.95 ? -27.28 : lerp(-27.05, -23.60, leaveK);
    const dz = t < 35.95 ? 0.16 : lerp(0.05, -0.75, leaveK);
    const dry = t < 35.95 ? -0.42 : t < 36.85 ? 2.40 : 1.48;
    const loco = t >= 35.95 ? locomotion(leaveK * 2.5, true, 'walk', 0.54) : {walk: 0, stride: 0};
    const dadHoldingShoulder = t < 35.95;
    P.push({
      who: 'aravind_dad', p: [dx, 0, dz], ry: dry, ...loco,
      nod: dadHoldingShoulder ? 0.12 : 0, tilt: dadHoldingShoulder ? -0.05 : 0,
      hands: dadHoldingShoulder ? {
        r: {at: [-28.20, 0.94, 0.18], palm: [0, -1, 0], fingers: [-1, 0, 0]},
        l: {at: [-27.85, 0.92, 0.28]},
        kr: 1, kl: t < 26.35 ? 1 : 0.35, space: 'world',
      } : undefined,
      expr: 'sad', face: 'NilluDadGreen+SadHalf2',
      t, blink: true, talk: (t >= 28.45 && t < 35.95) ? talk : 0,
      anim: dadHoldingShoulder ? undefined : poseAnim(t, [{at: 35.95, seq: 'look_back', ease: 'quick'}]),
    });
    return P;
  }

  // =========================================================================
  // ZONE 3: DUSK STREET & SAKTHI STORES HINGED DOORWAY (38.85..55.00s @ x=+28)
  // =========================================================================
  if (t >= 38.85 && t < 55.00) {
    const wK = seg(t, 38.85, 41.75);
    const ax = t < 41.80 ? lerp(25.80, 27.15, wK) : 27.68;
    const loco = t < 41.80 ? locomotion(wK * 1.45, true, 'walk', 0.48) : {walk: 0, stride: 0};
    const gasped = t >= 45.20;
    P.push({
      who: 'aravind_nillu', p: [ax, 0, 0.25], ry: t < 41.80 ? 1.48 : 0.85, ...loco,
      expr: gasped ? 'wow' : 'neutral',
      face: gasped ? 'NilluCalm+Oooh' : 'NilluCalm+neutral',
      t, blink: true, talk: (t >= 45.40 && t < 48.50) ? Math.max(0.65, talk) : 0,
      anim: poseAnim(t, [
        {at: 38.85, pose: {armR: [16, 8, 12], armL: [16, 8, 12]}, ease: 'smooth'},
        {at: 45.20, pose: {torso: [-10, -10, 0], head: [-8, 16, 0], armR: [84, 18, 28], armL: [76, 18, 28]}, ease: 'snap', loop: 'breathe_panic'},
      ]),
    });

    const scaredKid = t >= 44.15;
    P.push({
      who: 'arjun', p: [28.65, 0, -0.10], ry: -0.35,
      expr: scaredKid ? 'scared' : 'smile', face: scaredKid ? 'hd:p22_shock_freeze' : 'hd:happy_d_face',
      t, blink: !scaredKid, talk: 0,
      anim: poseAnim(t, [
        {at: 41.80, pose: {head: [-24, 0, 0], armR: [24, 10, 14], armL: [24, 10, 14]}, ease: 'smooth'},
        {at: 44.20, drop: 0.28, pose: {torso: [-16, 0, 0], head: [-28, 0, 0], armR: [148, 24, 34], armL: [148, 24, 34]}, ease: 'snap', loop: 'tremble'},
      ]),
    });

    // Real Tamil Shopkeeper Saree AKKA inside Sakthi Stores doorway grabbing brass handle & slamming door shut!
    const doorSlam = t >= 53.15 ? seg(t, 53.15, 54.45) : 0;
    P.push({
      who: 'akka', p: [29.55, 0, lerp(-1.72, -1.32, doorSlam)], ry: 0.14,
      expr: 'scared', face: 'NilluCalm+Oooh', t, blink: true, talk: 0,
      anim: poseAnim(t, [
        {at: 51.45, pose: {torso: [-8, 0, 0], armR: [86, 14, 24], armL: [78, 14, 24]}, ease: 'snap', loop: 'breathe_panic'},
        {at: 53.15, pose: {torso: [14, -10, 0], armR: [98, -14, 22], armL: [72, 16, 26]}, ease: 'quick'},
        {at: 53.95, pose: {torso: [-8, 14, 0], armR: [76, -24, 68], armL: [76, 18, 28]}, ease: 'snap', loop: 'tremble'},
      ]),
    });
    return P;
  }

  // =========================================================================
  // ZONE 4: ENCLOSED VOICE ARTS CLASSROOM & BULLET-TIME CLIMAX (55.00..85.00s @ z=-28)
  // =========================================================================
  const isFrozen = t >= 76.30 && t < 82.65;

  P.push({
    who: 'academy_teacher', p: [-0.20, 0, -30.80], ry: 0.15,
    expr: t >= 64.00 ? 'wow' : 'neutral', face: t >= 64.00 ? 'hd:shocked' : 'hd:thinking',
    t, blink: !isFrozen, talk: 0,
    anim: poseAnim(t, [
      {at: 55.00, pose: {armR: [88, 14, 18], armL: [24, 10, 12]}, ease: 'smooth'},
      {at: 64.00, pose: 'shock', ease: 'snap', loop: isFrozen ? null : 'breathe_panic'},
    ]),
  });

  // Hero Classmate Ananya
  {
    const ananyaPanic = t >= 65.20 && t < 76.30;
    const ananyaAwe = t >= 76.30;
    P.push({
      who: 'academy_gold', p: [-0.95, 0, -26.75], ry: Math.PI, sit: 1, sitFix: true,
      expr: ananyaPanic ? 'scared' : ananyaAwe ? 'wow' : 'smile',
      face: ananyaPanic ? 'hd:p22_shock_freeze' : ananyaAwe ? 'hd:joyous_surprise' : 'NilluGoldGlow+HappyOpened',
      t, blink: !isFrozen && !ananyaPanic, talk: 0,
      anim: poseAnim(t, [
        {at: 55.00, pose: {head: [-10, 12, 0], armR: [44, 12, 18], armL: [44, 12, 18]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 65.30, pose: {torso: [-18, 0, 0], head: [-28, 0, 0], armR: [155, 16, 48], armL: [155, 16, 48]}, ease: 'snap', loop: t >= 67.80 ? null : 'tremble'},
        {at: 80.40, pose: {torso: [-6, 0, 0], head: [-16, 8, 0], armR: [54, 18, 34], armL: [54, 18, 34]}, ease: 'smooth'},
      ]),
    });
  }

  // Cocky Fire Bully Vikram with REAL OTS taunt lip-sync -> fire throw -> humbled remorse!
  {
    const isOTS = t >= 61.55 && t < 63.85;
    const isShame = t >= 82.65;
    const humbled = t >= 76.30;
    P.push({
      who: 'vikram_red', p: [1.52, 0, -28.15], ry: isOTS ? -2.45 : isShame ? 0.14 : -0.42,
      expr: humbled ? 'sad' : 'angry',
      face: t >= 82.65 ? 'hd:p22_guilt_sorry' : t >= 64.00 ? 'hd:shocked' : isOTS ? 'NilluVikramRed+AngryOpened' : 'NilluVikramRed+angryteeth',
      t, blink: !isFrozen, talk: (t >= 61.30 && t < 63.65) ? talk : 0,
      anim: poseAnim(t, [
        {at: 57.85, pose: {torso: [-6, -8, 0], armR: [112, 16, 18], armL: [42, 14, 16]}, ease: 'snap', loop: 'sway'},
        {at: 61.55, pose: {torso: [10, -10, 0], armR: [118, 18, 22], armL: [72, 14, 16]}, ease: 'quick'},
        {at: 63.85, pose: {torso: [-14, 24, 0], armR: [152, 26, 42], armL: [54, 18, 22]}, ease: 'quick'},
        {at: 64.15, pose: {torso: [24, -26, 0], armR: [54, -28, 12], armL: [34, 16, 18]}, ease: 'snap'},
        {at: 76.30, pose: {torso: [-6, 0, 0], head: [-14, 0, 0], armR: [62, 18, 28], armL: [62, 18, 28]}, ease: 'snap', loop: null},
        {at: 82.65, pose: 'slump', ease: 'smooth', loop: 'idle_breathe'},
      ]),
    });
  }

  // Hero Aravind in Classroom: Calm -> Fingers grip pendant -> Stands eyes shut -> Exact 75.02s NILLU radiant eyes + lip-sync!
  {
    const standUp = t >= 71.45;
    const eyesShut = t >= 69.40 && t < 75.02;
    const nilluGlow = t >= 75.02 && t < 82.65;
    P.push({
      who: 'aravind_nillu', p: [0.05, 0, -26.40], ry: 2.92, sit: standUp ? 0 : 1, sitFix: !standUp,
      expr: nilluGlow ? 'wow' : 'neutral',
      face: nilluGlow ? 'NilluWhiteGlow+Oooh' : eyesShut ? 'NilluShut+SadHalf' : 'NilluCalm+neutral',
      t, blink: !nilluGlow && !eyesShut, talk: (t >= 75.02 && t < 75.60) ? Math.max(0.85, talk) : 0,
      anim: poseAnim(t, [
        {at: 55.00, pose: {armR: [36, 10, 18], armL: [36, 10, 18]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 69.40, pose: {torso: [6, 0, 0], head: [10, 0, 0], armR: [96, -34, 72], armL: [24, 8, 16]}, ease: 'quick'},
        {at: 71.45, pose: {torso: [-2, 0, 0], head: [4, 0, 0], armR: [24, 10, 16], armL: [24, 10, 16]}, ease: 'smooth'},
        {at: 75.02, pose: {torso: [-6, 0, 0], head: [-6, 0, 0], armR: [108, 16, 16], armL: [24, 10, 14]}, ease: 'snap'},
      ]),
    });
  }

  // Packed seated classmates (Truly FROZEN during 76.30..82.65s!)
  for (const [who, cx, cz, cface] of CLASS_CROWD) {
    const awe = t >= 75.50;
    const panic = t >= 65.20 && t < 75.50;
    P.push({
      who, p: [cx, 0, cz], ry: Math.PI, sit: 1, sitFix: true,
      expr: panic ? 'scared' : awe ? 'wow' : 'neutral',
      face: panic ? 'hd:p22_shock_freeze' : awe ? 'hd:joyous_surprise' : cface,
      t, blink: !isFrozen, talk: 0,
      anim: poseAnim(t, [
        {at: 55.00, pose: {armR: [36, 10, 18], armL: [36, 10, 18]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 65.20, pose: {torso: [-14, 0, 0], head: [-20, 0, 0], armR: [118, 18, 22], armL: [118, 18, 22]}, ease: 'snap', loop: isFrozen ? null : 'breathe_panic'},
        {at: 76.30, pose: {torso: [-6, 0, 0], head: [-14, 0, 0], armR: [42, 14, 20], armL: [42, 14, 20]}, ease: 'quick', loop: isFrozen ? null : 'idle_breathe'},
      ]),
    });
  }

  return P;
}
