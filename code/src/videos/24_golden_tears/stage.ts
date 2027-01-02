// 24_golden_tears v3 — Logical interiors (Home Kitchen x=+18, Seva Clinic x=-18),
// dense 360° Tamil town (x=0), Arjun reading Rx downward, intense tears & STRICT_GATES exports.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, type AnimKey} from '../../engine/chars/anim';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {locomotion} from '../../engine/chars/anim_framework';
import {MOUTH} from './mouth';
import {cutAt} from './cuts';

preloadHdFaces([
  'crying', 'crybaby', 'anguished', 'big_sad_eyes', 'nillu_dad_tear',
  'ny_teary_healing_smile', 'yum', 'sad_d', 'laughing_fun_face',
  'overjoyed_smile', 'happy_d_face', 'friendly_smile', 'shocked',
]);

export const STRICT_GATES = true;
export const HORIZON_ORIGINS: [number, number][] = [[0, 0], [18, 0], [-18, 0]];

export function SUBJECT_AT(t: number): string | undefined {
  if (t < 1.85) return 'leo';
  if (t < 3.45) return 'maya';
  if (t < 7.20) return 'kid';
  if (t < 11.00) return 'sam';
  if (t < 19.25) return 'leo';
  if (t < 22.90) return undefined; // wide clinic establishing showing both Arjun & seated Meenu
  if (t < 28.70) return 'arjun';
  if (t < 30.70) return 'leo';
  if (t < 34.10) return 'arjun';
  if (t < 35.45) return 'meenu';
  if (t < 37.85) return 'arjun';
  if (t < 41.25) return undefined; // walking two-shot Meenu approaching Arjun
  if (t < 45.50) return 'meenu';
  if (t < 50.90) return undefined; // sibling hug & coin rain two-shot
  if (t < 57.60) return 'leo';
  return undefined; // finale reunion rule-of-thirds
}

export function OTS_ALLOW(t: number, who: string): boolean {
  if (t >= 22.90 && t < 26.70 && who === 'leo') return true;
  if (t >= 28.70 && t < 30.70 && who === 'arjun') return true;
  if (t >= 41.25 && t < 45.50 && who === 'arjun') return true;
  return false;
}

export function PROP_GAZES(t: number): {who: string; target: [number, number, number]; minDot?: number}[] {
  if (t >= 19.25 && t < 26.70) {
    return [{who: 'arjun', target: arjunRxGripPos(t), minDot: 0.55}];
  }
  return [];
}

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16.5 + f / 30 / 3600, nStoryCars: 0};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / Math.max(0.001, b - a));
const mouthAt = (t: number) => MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;
const poseAnim = (t: number, keys: AnimKey[]) => evalAnim(t, keys).anim;

export function arjunRxGripPos(t: number): [number, number, number] {
  const isOts = t >= 22.90 && t < 26.70;
  return isOts ? [-17.30, 0.78, -1.08] : [-17.32, 0.78, -1.06];
}
export const ARJUN_CHEEK_POS: [number, number, number] = [-17.52, 0.99, -1.42];

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];

  // =========================================================================
  // 1) ZONE C: TAMIL HOME KITCHEN (0.00..1.85s & 11.00..19.25s @ x = +18.0)
  // =========================================================================
  if (t < 1.85 || (t >= 11.00 && t < 19.25)) {
    const isScream = t >= 14.15 && t < 16.65;
    const isFail = t >= 16.65;
    const isDream = t >= 11.00 && t < 14.15;
    P.push({
      who: 'leo',
      p: [18.00, 0, -2.58],
      ry: 0.08,
      expr: isScream ? 'scared' : isFail ? 'sad' : 'grin',
      face: isScream ? 'TearsRedOnion+yellingsad+TearDrops'
          : isFail ? 'hd:sad_d'
          : isDream ? 'hd:yum'
          : 'hd:crybaby',
      t, blink: !isScream && !isFail,
      talk: isScream ? talk : 0,
      anim: poseAnim(t, [
        {at: 0.00, pose: {torso: [4, 4, 0], head: [10, 4, 0], armR: [72, -20, 82], armL: [62, -14, 72]}, ease: 'quick', loop: 'tremble'},
        {at: 11.00, pose: {torso: [2, -10, 0], head: [4, -14, 0], armR: [66, -16, 76], armL: [54, -14, 66]}, ease: 'quick', loop: 'sway'},
        {at: 14.15, pose: {torso: [-10, 0, 0], head: [-12, 0, 0], armR: [98, -24, 86], armL: [94, -24, 82]}, ease: 'snap', loop: 'tremble'},
        {at: 16.65, pose: {torso: [6, 8, 0], head: [10, 12, 0], armR: [40, 12, 32], armL: [34, 12, 26]}, ease: 'smooth', loop: 'idle_breathe'},
      ]),
    });
    return P;
  }

  // =========================================================================
  // 2) ZONE A: DENSE 360° TAMIL TOWN BAZAAR (1.85..11.00s & 57.60..63.00s)
  // =========================================================================
  if ((t >= 1.85 && t < 11.00) || t >= 57.60) {
    if (t < 11.00) {
      // t02 (1.85..3.45): Genuine crying villager Maya on bazaar sidewalk proving rule visually!
      P.push({
        who: 'maya',
        p: [0.25, 0, -2.05],
        ry: 0.14,
        expr: 'sad',
        face: t < 3.45 ? 'hd:crying' : 'hd:overjoyed_smile',
        t, blink: t >= 3.45, talk: 0,
        anim: poseAnim(t, [
          {at: 1.85, pose: {torso: [8, 0, 0], head: [12, 0, 0], armR: [84, -22, 68], armL: [46, 12, 24]}, ease: 'smooth', loop: 'tremble'},
          {at: 3.45, pose: {torso: [0, 0, 0], head: [0, 0, 0], armR: [24, 8, 16], armL: [24, 8, 16]}, ease: 'smooth'},
        ]),
      });

      // t03 (3.45..7.20): Krishnan pouring water from clear glass tumbler ("Nadichaa? Verum thanni!")
      P.push({
        who: 'kid',
        p: [2.40, 0, -1.90],
        ry: -0.22,
        expr: 'laugh',
        face: (t >= 3.45 && t < 6.50) ? 'NilluCalm+HappyOpened+Blush' : 'hd:laughing_fun_face',
        t, blink: t < 5.0 || t > 6.5,
        talk: (t >= 3.45 && t < 6.50) ? talk : 0,
        hands: (t >= 3.45 && t < 7.20) ? {
          r: {at: [2.16, 1.04, -1.56], palm: [-1, 0, 0], fingers: [0, 1, 0]},
          kr: 1, space: 'world',
        } : undefined,
        anim: (t >= 3.45 && t < 7.20) ? undefined : poseAnim(t, [
          {at: 1.85, pose: {armR: [22, 8, 14], armL: [22, 8, 14]}, ease: 'smooth'},
        ]),
      });

      // t04-t05 (7.20..11.00): Hurt Puppy Boy Sam weeping genuinely -> gold coin drops into open upturned palm
      const gotCoin = t >= 9.80;
      P.push({
        who: 'sam',
        p: [6.12, 0, -1.06],
        ry: 0.65,
        expr: gotCoin ? 'smile' : 'sad',
        face: gotCoin ? 'hd:ny_teary_healing_smile' : 'hd:big_sad_eyes',
        t, blink: !gotCoin, talk: 0,
        hands: {
          r: {at: [6.34, gotCoin ? 0.56 : 0.44, -0.92], palm: gotCoin ? [0, 1, 0] : [0, -1, 0], fingers: [0, 0, 1]},
          kr: 1, space: 'world',
        },
        anim: poseAnim(t, [
          {at: 7.20, drop: 0.34, pose: {torso: [14, 8, 0], head: [14, 10, 0], armL: [58, -10, 32]}, ease: 'smooth', loop: 'idle_breathe'},
          {at: 9.80, drop: 0.34, pose: {torso: [10, 6, 0], head: [6, 6, 0], armL: [42, 10, 22]}, ease: 'snap'},
        ]),
      });

      // Background living bazaar life (strictly behind hero sightlines so ROBLOX_OCCL = 0)
      P.push({
        who: 'nair', p: [-5.20, 0, -6.30], ry: 0.16, expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 0, pose: {torso: [4, 0, 0], armR: [58, -12, 44], armL: [34, 8, 24]}, ease: 'smooth', loop: 'sway'}]),
      });
      const wA = seg(t, 1.85, 11.00);
      P.push({
        who: 'akka', p: [lerp(-6.0, 1.8, wA), 0, -5.35], ry: Math.PI / 2,
        ...locomotion(wA * 7.8, true, 'walk', 0.42),
        expr: 'smile', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
      });
      P.push({
        who: 'academy_blue', p: [7.85, 0, -2.55], ry: gotCoin ? -0.92 : -0.35,
        expr: gotCoin ? 'wow' : 'smile', face: gotCoin ? 'hd:shocked' : 'hd:friendly_smile',
        t, blink: !gotCoin, talk: 0,
        anim: poseAnim(t, [
          {at: 0, pose: {armR: [24, 10, 16], armL: [20, 8, 14]}, ease: 'smooth', loop: 'idle_breathe'},
          {at: 9.80, pose: {armR: [78, 18, 28], armL: [54, 12, 20]}, ease: 'snap'},
        ]),
      });
    } else {
      // t22 (57.60..63.00): Golden-Hour Rule-of-Thirds Town Finale (Krishnan left + Arjun/Meenu/Kadhir/Puppy right)
      P.push({
        who: 'kid', p: [-0.62, 0, 0.48], ry: 0.24, expr: 'smile',
        face: 'NilluCalm+HappyOpened', t, blink: true,
        talk: (t >= 57.64 && t < 62.20) ? talk : 0,
        anim: poseAnim(t, [
          {at: 57.60, pose: {head: [-3, 6, -2], armR: [44, 16, 26], armL: [22, 8, 14]}, ease: 'quick', loop: 'idle_breathe'},
          {at: 60.50, pose: {head: [-2, -4, 2], armR: [62, 20, 30], armL: [30, 12, 18]}, ease: 'smooth'},
        ]),
      });
      P.push({
        who: 'arjun', p: [0.46, 0, -2.35], ry: -0.14, expr: 'smile', face: 'hd:ny_teary_healing_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [24, 10, 16], armL: [42, -16, 24]}, ease: 'smooth', loop: 'sway'}]),
      });
      P.push({
        who: 'meenu', p: [0.96, 0, -2.28], ry: -0.18, expr: 'smile', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [54, 16, 22], armL: [26, 10, 14]}, ease: 'smooth', loop: 'sway'}]),
      });
      P.push({
        who: 'leo', p: [1.62, 0, -2.55], ry: -0.26, expr: 'laugh', face: 'hd:laughing_fun_face', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [72, 20, 24], armL: [68, 18, 22]}, ease: 'smooth', loop: 'sway'}]),
      });
    }
    return P;
  }

  // =========================================================================
  // 3) ZONE B: ENCLOSED SEVA CLINIC WAITING ROOM (19.25..57.60s @ x = -18.0)
  // =========================================================================
  const meenuWalking = t >= 37.85 && t < 41.25;
  const meenuTouchCheek = t >= 40.35 && t < 45.50;
  const isHug = t >= 45.50 && t < 50.90;

  // Little Sister Meenu (0.87m): seated on clinic bench -> walks gently to Arjun's cheek -> hugs
  {
    const sitOnBench = t < 37.85;
    const walkK = seg(t, 37.90, 40.35);
    const mx = sitOnBench ? -18.95 : t < 41.25 ? lerp(-18.70, -17.96, walkK) : -17.92;
    const my = sitOnBench ? 0.50 : 0.0;
    const mz = sitOnBench ? -2.06 : t < 41.25 ? lerp(-1.58, -1.42, walkK) : -1.42;
    const mry = sitOnBench ? (t >= 34.10 && t < 35.45 ? 0.48 : 0.28) : t < 45.50 ? 1.18 : 1.02;
    const loco = (meenuWalking && walkK > 0.02 && walkK < 0.98) ? locomotion(walkK * 1.1, true, 'walk', 0.36) : {walk: 0, stride: 0};
    P.push({
      who: 'meenu',
      p: [mx, my, mz],
      ry: mry,
      ...loco,
      sit: sitOnBench ? 1 : 0,
      sitFix: sitOnBench,
      expr: t >= 41.25 ? 'smile' : 'sad',
      face: t >= 45.50 ? 'hd:ny_teary_healing_smile'
          : (t >= 41.25 && t < 44.20) ? 'NilluGoldGlow+HappyHalf+TearDrops'
          : t >= 41.25 ? 'hd:ny_teary_healing_smile'
          : 'hd:big_sad_eyes',
      t, blink: t < 34.10 || t > 44.20,
      talk: (t >= 41.34 && t < 44.10) ? talk : 0,
      hands: meenuTouchCheek ? {
        r: {at: ARJUN_CHEEK_POS, palm: [1, 0, 0], fingers: [0, 1, 0]},
        kr: 1, space: 'world',
      } : undefined,
      anim: meenuTouchCheek ? undefined : poseAnim(t, [
        {at: 19.25, pose: {head: [10, 8, 0], torso: [6, 0, 0], armR: [24, 8, 16], armL: [24, 8, 16]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 34.10, pose: {head: [-4, 14, 0], torso: [2, 8, 0], armR: [32, 10, 20], armL: [28, 10, 18]}, ease: 'quick'},
        {at: 45.50, pose: {torso: [4, 12, 0], head: [-14, -8, 0], armR: [92, -18, 42], armL: [84, -16, 38]}, ease: 'snap'},
        {at: 47.65, pose: {torso: [2, 10, 0], head: [-16, -4, 0], armR: [84, -14, 34], armL: [78, -14, 32]}, ease: 'smooth'},
      ]),
    });
  }

  // Big Brother Arjun (1.23m): looking DOWN reading Seva Clinic Rx (`PROP_GAZE >= 0.55`) -> dry squeeze -> confession -> breakdown sob!
  {
    const drySqueeze = t >= 26.70 && t < 28.70;
    const confess = t >= 30.70 && t < 37.85;
    const holdRx = t >= 19.25 && t < 26.70;
    const releaseCry = t >= 45.50 && t < 50.90;
    const ax = releaseCry ? -17.50 : -17.45;
    const az = releaseCry ? -1.42 : -1.45;
    const ary = t >= 40.35 && t < 50.90 ? -0.96 : holdRx ? 0.24 : 0.14;
    const rxAt = arjunRxGripPos(t);
    const rxLookAnim = poseAnim(t, [
      {at: 19.25, pose: {torso: [8, 0, 0], head: [28, -4, 0], armL: [34, 10, 20]}, ease: 'smooth', loop: 'idle_breathe'},
      {at: 22.90, pose: {torso: [8, 2, 0], head: [26, -2, 0], armL: [34, 10, 20]}, ease: 'quick'},
    ]);
    P.push({
      who: 'arjun',
      p: [ax, 0, az],
      ry: ary,
      expr: releaseCry ? 'sad' : confess ? 'sad' : drySqueeze ? 'sad' : 'worried',
      face: releaseCry ? (t < 47.65 ? 'TearsShining+yellingsad+TearDrops' : 'hd:crying')
          : drySqueeze ? 'NilluShut+Sad2'
          : (confess && t >= 32.30 && t < 35.45) ? 'concerned+SadHalf+Blush'
          : (confess && t >= 35.45) ? 'hd:anguished'
          : confess ? 'hd:nillu_dad_tear'
          : 'hd:anguished',
      t, blink: !drySqueeze && !confess && !releaseCry,
      talk: (confess && t >= 32.30 && t < 35.45) ? talk : (releaseCry && t < 47.65) ? talk : 0,
      hands: holdRx ? {
        r: {at: rxAt, palm: [0, 1, 0], fingers: [0, 0, 1]},
        kr: 1, space: 'world',
      } : undefined,
      anim: holdRx ? rxLookAnim : poseAnim(t, [
        {at: 26.70, pose: {torso: [8, 0, 0], head: [14, 0, 0], armR: [36, -14, 38], armL: [36, -14, 38]}, ease: 'snap', loop: 'tremble'},
        {at: 30.70, pose: {torso: [4, -6, 0], head: [8, 6, 0], armR: [24, 10, 18], armL: [24, 10, 18]}, ease: 'smooth'},
        {at: 40.35, pose: {torso: [2, -8, 0], head: [12, 12, 0], armR: [18, 8, 14], armL: [18, 8, 14]}, ease: 'quick'},
        {at: 45.50, drop: 0.28, pose: {torso: [14, -10, 0], head: [16, 8, 0], armR: [90, -16, 48], armL: [86, -16, 44]}, ease: 'snap', loop: 'breathe_panic'},
      ]),
    });
  }

  // Kulla Kadhir at Clinic Waiting Room (`t10` OTS partner, `t12` ask, `t20-t21` corner sniffle & thoosu laugh!)
  {
    const nudge = t >= 22.90 && t < 30.70;
    const cornerCry = t >= 50.90;
    const kx = nudge ? -16.52 : cornerCry ? -15.85 : -15.55;
    const kz = nudge ? -1.22 : cornerCry ? -1.18 : -1.65;
    const kry = nudge ? -0.62 : t >= 55.40 ? 0.08 : -0.20;
    const isThoosu = t >= 55.40;
    const kadhirTalking = (t >= 24.36 && t < 26.55) || (t >= 28.80 && t < 30.60) || (t >= 55.45 && t < 57.50);
    P.push({
      who: 'leo',
      p: [kx, 0, kz],
      ry: kry,
      expr: isThoosu ? 'laugh' : cornerCry ? 'sad' : nudge ? 'wow' : 'neutral',
      face: (isThoosu && t < 56.60) ? 'NilluGoldGlow+HappyOpened+Blush+TearDrops'
          : isThoosu ? 'hd:laughing_fun_face'
          : (t >= 50.90 && t < 55.40) ? 'hd:big_sad_eyes'
          : (nudge && kadhirTalking) ? 'sadsquint+yellingsadteeth+TearDrops'
          : nudge ? 'concerned+Normal'
          : 'hd:friendly_smile',
      t, blink: !cornerCry,
      talk: kadhirTalking ? talk : 0,
      anim: poseAnim(t, [
        {at: 19.25, pose: {armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'},
        {at: 22.90, pose: {torso: [8, -10, 0], head: [-4, -8, 0], armR: [62, 16, 26], armL: [24, 10, 14]}, ease: 'quick'},
        {at: 28.70, pose: {torso: [-8, 0, 0], head: [-6, -4, 0], armR: [84, 24, 22], armL: [84, 24, 22]}, ease: 'snap'},
        {at: 30.70, pose: {torso: [4, 0, 0], armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'},
        {at: 50.90, pose: {torso: [8, 0, 0], head: [10, 0, 0], armR: [92, -26, 74], armL: [24, 10, 14]}, ease: 'quick', loop: 'idle_breathe'},
        {at: 55.40, pose: {torso: [-6, 0, 0], head: [-6, 4, 0], armR: [74, 22, 24], armL: [62, 18, 22]}, ease: 'snap'},
      ]),
    });
  }

  // Passerby visible OUTSIDE clinic windows along opposite town sidewalk (`z = +7.0`, never occluding clinic interior)
  const wB = seg(t, 19.25, 57.60);
  P.push({
    who: 'maya', p: [lerp(-22.0, -12.0, wB), 0, 7.0], ry: Math.PI / 2,
    ...locomotion(wB * 11.0, true, 'walk', 0.42),
    expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
  });

  return P;
}
