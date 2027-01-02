// 24_golden_tears — Kollywood-grade blocking, authentic taller Arjun (1.23m) vs tiny Meenu (0.87m),
// hand-locked Seva Clinic Rx receipt, clean onion chopping clearance (zero table intersection), & living street life.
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
  'happy_d_face', 'friendly_smile', 'overjoyed_smile', 'hilarious',
  'shocked', 'thinking', 'nervous', 'p22_guilt_sorry', 'sad_d',
]);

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

// World grip coordinate for Arjun's medical receipt (19.25..26.70s) & Meenu's cheek touch (40.40..45.50s)
export function arjunRxGripPos(t: number): [number, number, number] {
  const isOts = t >= 23.10 && t < 26.70;
  return isOts ? [-13.94, 0.86, -0.94] : [-13.96, 0.84, -0.95];
}
export const ARJUN_CHEEK_POS: [number, number, number] = [-13.92, 0.99, -1.24];

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];

  // =========================================================================
  // ZONE A: LIVING TAMIL BAZAAR STREET (0.00..19.25s & 57.60..63.00s)
  // =========================================================================
  if (t < 19.25 || t >= 57.60) {
    const isOutro = t >= 57.60;

    if (!isOutro) {
      // 1) KADHIR (leo) safely behind table (z=-2.68; table back is -2.35 -> 0.33m clearance, forearms > y=0.84)
      const isScream = t >= 14.15 && t < 16.65;
      const isFail = t >= 16.65;
      P.push({
        who: 'leo',
        p: [-0.24, 0, -2.68],
        ry: 0.14,
        expr: isScream ? 'scared' : isFail ? 'sad' : 'grin',
        face: (isScream || isFail) ? 'TearsRedOnion+Oooh'
            : (t < 1.85 || (t >= 11.00 && t < 14.15)) ? 'TearsRedOnion+neutral'
            : 'NilluCalm+SadHalf',
        t, blink: !isScream, talk: isScream ? talk : 0,
        anim: poseAnim(t, [
          {at: 0.00, pose: {torso: [2, 4, 0], head: [6, 4, 0], armR: [68, -20, 82], armL: [56, -14, 72]}, ease: 'quick', loop: 'tremble'},
          {at: 3.45, pose: {torso: [-2, -8, 0], head: [6, -14, 0], armR: [28, 12, 22], armL: [28, 12, 22]}, ease: 'smooth'},
          {at: 11.00, pose: {torso: [2, 8, 0], head: [2, 10, 0], armR: [66, -16, 76], armL: [56, -14, 68]}, ease: 'quick', loop: 'sway'},
          {at: 14.15, pose: {torso: [-8, 0, 0], head: [-10, 0, 0], armR: [96, -24, 84], armL: [92, -24, 80]}, ease: 'snap', loop: 'tremble'},
          {at: 16.65, pose: {torso: [2, 10, 0], head: [6, 16, 0], armR: [42, 12, 34], armL: [34, 12, 28]}, ease: 'smooth', loop: 'idle_breathe'},
        ]),
      });

      // 2) KRISHNAN (kid) narrator at market lane edge (`t03`: 3.45..7.20s)
      P.push({
        who: 'kid',
        p: [1.22, 0, -2.02],
        ry: -0.22,
        expr: 'smile',
        face: 'NilluCalm+HappyHalf',
        t, blink: true,
        talk: (t >= 3.45 && t < 6.60) ? talk : 0,
        anim: poseAnim(t, [
          {at: 0.00, pose: {armR: [22, 8, 14], armL: [22, 8, 14]}, ease: 'smooth'},
          {at: 3.45, pose: {head: [-4, 4, -4], torso: [-2, 6, 0], armR: [64, 16, 26], armL: [24, 10, 16]}, ease: 'quick', loop: 'idle_breathe'},
          {at: 5.10, pose: {head: [-2, -8, 4], armR: [80, 18, 28], armL: [38, 12, 20]}, ease: 'snap'},
        ]),
      });

      // 3) HURT PUPPY BOY (sam) gently petting puppy -> receives Gold Coin straight into upturned right palm!
      const gotCoin = t >= 9.80;
      P.push({
        who: 'sam',
        p: [6.08, 0, -1.06],
        ry: 0.65,
        expr: gotCoin ? 'smile' : 'sad',
        face: gotCoin ? 'TearsShining+HappyHalf' : 'TearsShining+SadHalf',
        t, blink: true, talk: 0,
        hands: {
          r: {at: [6.30, gotCoin ? 0.56 : 0.44, -0.92], palm: gotCoin ? [0, 1, 0] : [0, -1, 0], fingers: [0, 0, 1]},
          kr: 1, space: 'world',
        },
        anim: poseAnim(t, [
          {at: 7.20, drop: 0.34, pose: {torso: [14, 8, 0], head: [14, 10, 0], armL: [58, -10, 32]}, ease: 'smooth', loop: 'idle_breathe'},
          {at: 9.80, drop: 0.34, pose: {torso: [10, 6, 0], head: [6, 6, 0], armL: [42, 10, 22]}, ease: 'snap'},
        ]),
      });

      // 4) LIVING TAMIL BAZAAR CROWD (Tea master at Annachi Tea Kadai + walking villagers!)
      P.push({
        who: 'nair', p: [-4.80, 0, -6.40], ry: 0.18, expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [
          {at: 0, pose: {torso: [4, 0, 0], armR: [58, -12, 44], armL: [34, 8, 24]}, ease: 'smooth', loop: 'sway'},
        ]),
      });
      // Akka walking along background bazaar shopfront lane (-z=-5.45, clear of all cameras!)
      const wA = seg(t, 0.0, 19.0);
      const axWalk = lerp(-6.2, 2.8, wA);
      P.push({
        who: 'akka', p: [axWalk, 0, -5.45], ry: Math.PI / 2,
        ...locomotion(wA * 9.0, true, 'walk', 0.42),
        expr: 'smile', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
      });
      // Maya walking opposite sidewalk east->west
      const mxWalk = lerp(8.8, -1.8, wA);
      P.push({
        who: 'maya', p: [mxWalk, 0, 5.42], ry: -Math.PI / 2,
        ...locomotion(wA * 10.5, true, 'walk', 0.42),
        expr: 'smile', face: 'hd:happy_d_face', t, blink: true, talk: 0,
      });
      // Local bystander reacting in amazement when puppy's gold coin drops
      P.push({
        who: 'academy_blue', p: [7.65, 0, -2.55], ry: t >= 9.80 ? -0.85 : -0.35,
        expr: t >= 9.80 ? 'wow' : 'smile', face: t >= 9.80 ? 'hd:shocked' : 'hd:friendly_smile',
        t, blink: true, talk: 0,
        anim: poseAnim(t, [
          {at: 0, pose: {armR: [24, 10, 16], armL: [20, 8, 14]}, ease: 'smooth', loop: 'idle_breathe'},
          {at: 9.80, pose: {armR: [76, 18, 28], armL: [52, 12, 20]}, ease: 'snap'},
        ]),
      });
    } else {
      // 57.60..63.00s: RULE-OF-THIRDS GOLDEN HOUR OUTRO — Krishnan on LEFT third, Reunited Trio + Puppy UNOBSTRUCTED on RIGHT!
      P.push({
        who: 'kid',
        p: [-0.62, 0, 0.48],
        ry: 0.24,
        expr: 'smile',
        face: 'NilluCalm+HappyOpened',
        t, blink: true,
        talk: (t >= 57.64 && t < 62.20) ? talk : 0,
        anim: poseAnim(t, [
          {at: 57.60, pose: {head: [-3, 6, -2], armR: [44, 16, 26], armL: [22, 8, 14]}, ease: 'quick', loop: 'idle_breathe'},
          {at: 60.50, pose: {head: [-2, -4, 2], armR: [62, 20, 30], armL: [30, 12, 18]}, ease: 'smooth'},
        ]),
      });
      // Reunited big brother Arjun (1.23m) + tiny sister Meenu (0.87m) + laughing Kadhir clearly framed right of Krishnan!
      P.push({
        who: 'arjun', p: [0.46, 0, -2.35], ry: -0.14, expr: 'smile', face: 'NilluCalm+HappyHalf', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [24, 10, 16], armL: [42, -16, 24]}, ease: 'smooth', loop: 'sway'}]),
      });
      P.push({
        who: 'meenu', p: [0.96, 0, -2.28], ry: -0.18, expr: 'smile', face: 'NilluGoldGlow+HappyOpened', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [54, 16, 22], armL: [26, 10, 14]}, ease: 'smooth', loop: 'sway'}]),
      });
      P.push({
        who: 'leo', p: [1.62, 0, -2.55], ry: -0.26, expr: 'laugh', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [72, 20, 24], armL: [68, 18, 22]}, ease: 'smooth', loop: 'sway'}]),
      });
    }
    return P;
  }

  // =========================================================================
  // ZONE B: OPEN-VERANDA TAMIL NEIGHBORHOOD CLINIC (19.25..57.60s @ x = -14.5)
  // =========================================================================
  const meenuWalking = t >= 37.85 && t < 41.25;
  const meenuTouchCheek = t >= 40.35 && t < 45.50;
  const isHug = t >= 45.50 && t < 50.90;

  // 1) LITTLE SISTER MEENU (stud: 0.195 -> ~0.87m tall, unmistakably younger sister!)
  {
    const sitOnBench = t < 37.85;
    const walkK = seg(t, 37.90, 40.35);
    const mx = sitOnBench ? -15.15 : t < 41.25 ? lerp(-14.95, -14.32, walkK) : isHug ? -14.28 : -14.32;
    const my = sitOnBench ? 0.50 : 0.0;
    const mz = sitOnBench ? -2.05 : t < 41.25 ? lerp(-1.82, -1.26, walkK) : -1.24;
    const mry = sitOnBench ? (t >= 34.10 && t < 35.45 ? 0.52 : 0.28) : t < 45.50 ? 1.18 : 0.96;
    const loco = (meenuWalking && walkK > 0.02 && walkK < 0.98) ? locomotion(walkK * 1.1, true, 'walk', 0.36) : {walk: 0, stride: 0};
    P.push({
      who: 'meenu',
      p: [mx, my, mz],
      ry: mry,
      ...loco,
      sit: sitOnBench ? 1 : 0,
      sitFix: sitOnBench,
      expr: t >= 41.25 ? 'smile' : 'sad',
      face: t >= 45.50 ? 'TearsShining+HappyHalf'
          : t >= 41.25 ? 'NilluGoldGlow+HappyHalf'
          : 'NilluCalm+SadHalf',
      t, blink: true,
      talk: (t >= 41.34 && t < 44.10) ? talk : 0,
      hands: meenuTouchCheek ? {
        r: {at: ARJUN_CHEEK_POS, palm: [1, 0, 0], fingers: [0, 1, 0]},
        kr: 1, space: 'world',
      } : undefined,
      anim: meenuTouchCheek ? undefined : poseAnim(t, [
        {at: 19.25, pose: {head: [8, 8, 0], torso: [6, 0, 0], armR: [24, 8, 16], armL: [24, 8, 16]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 34.10, pose: {head: [-4, 14, 0], torso: [2, 8, 0], armR: [32, 10, 20], armL: [28, 10, 18]}, ease: 'quick'},
        {at: 45.50, pose: {torso: [4, 12, 0], head: [-14, -8, 0], armR: [92, -18, 42], armL: [84, -16, 38]}, ease: 'snap'},
        {at: 47.65, pose: {torso: [2, 10, 0], head: [-16, -4, 0], armR: [84, -14, 34], armL: [78, -14, 32]}, ease: 'smooth'},
      ]),
    });
  }

  // 2) BIG BROTHER ARJUN (stud: 0.268 -> ~1.23m tall, cradling Seva Clinic Rx receipt in world-locked right hand!)
  {
    const drySqueeze = t >= 26.70 && t < 28.70;
    const confess = t >= 30.70 && t < 37.85;
    const holdRx = t >= 19.25 && t < 26.70;
    const releaseCry = t >= 45.50 && t < 50.90;
    const ax = releaseCry ? -13.86 : -13.80;
    const az = releaseCry ? -1.24 : -1.30;
    const ary = t >= 40.35 && t < 50.90 ? -0.96 : t >= 23.10 && t < 30.70 ? 0.34 : 0.08;
    const rxAt = arjunRxGripPos(t);
    P.push({
      who: 'arjun',
      p: [ax, 0, az],
      ry: ary,
      expr: releaseCry ? 'sad' : confess ? 'sad' : 'neutral',
      face: releaseCry ? 'TearsShining+yellingsad'
          : drySqueeze ? 'NilluShut+SadHalf'
          : confess ? 'TearsShining+SadHalf'
          : 'NilluCalm+neutral',
      t, blink: !drySqueeze && !(t >= 35.45 && t < 37.85),
      talk: (confess && t >= 32.30) ? talk : 0,
      hands: holdRx ? {
        r: {at: rxAt, palm: [0, 1, 0], fingers: [0, 0, 1]},
        kr: 1, space: 'world',
      } : undefined,
      anim: holdRx ? undefined : poseAnim(t, [
        {at: 26.70, pose: {torso: [8, 0, 0], head: [12, 0, 0], armR: [36, -14, 38], armL: [36, -14, 38]}, ease: 'snap', loop: 'tremble'},
        {at: 30.70, pose: {torso: [4, -6, 0], head: [8, 6, 0], armR: [24, 10, 18], armL: [24, 10, 18]}, ease: 'smooth'},
        {at: 40.35, pose: {torso: [2, -8, 0], head: [10, 12, 0], armR: [18, 8, 14], armL: [18, 8, 14]}, ease: 'quick'},
        {at: 45.50, drop: 0.28, pose: {torso: [14, -10, 0], head: [16, 8, 0], armR: [90, -16, 48], armL: [86, -16, 44]}, ease: 'snap', loop: 'breathe_panic'},
      ]),
    });
  }

  // 3) KADHIR (leo) at Clinic Veranda (OTS interrogation partner & corner comedy payoff!)
  {
    const nudge = t >= 23.10 && t < 30.70;
    const cornerCry = t >= 50.90;
    const kx = nudge ? -12.92 : cornerCry ? -12.40 : -12.10;
    const kz = nudge ? -1.06 : cornerCry ? -1.05 : -1.55;
    const kry = nudge ? -0.58 : t >= 55.40 ? 0.08 : -0.20;
    const isThoosu = t >= 55.40;
    P.push({
      who: 'leo',
      p: [kx, 0, kz],
      ry: kry,
      expr: isThoosu ? 'laugh' : cornerCry ? 'sad' : nudge ? 'wow' : 'neutral',
      face: isThoosu ? 'NilluGoldGlow+HappyOpened'
          : (t >= 50.90 && t < 55.40) ? 'TearsShining+SadHalf'
          : nudge ? 'NilluCalm+Oooh'
          : 'NilluCalm+neutral',
      t, blink: true,
      talk: (t >= 24.36 && t < 26.55) || (t >= 28.80 && t < 30.60) || (t >= 55.45 && t < 57.50) ? talk : 0,
      anim: poseAnim(t, [
        {at: 19.25, pose: {armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'},
        {at: 23.10, pose: {torso: [8, -10, 0], head: [-4, -8, 0], armR: [62, 16, 26], armL: [24, 10, 14]}, ease: 'quick'},
        {at: 28.70, pose: {torso: [-8, 0, 0], head: [-6, -4, 0], armR: [84, 24, 22], armL: [84, 24, 22]}, ease: 'snap'},
        {at: 30.70, pose: {torso: [4, 0, 0], armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'},
        {at: 50.90, pose: {torso: [8, 0, 0], head: [10, 0, 0], armR: [92, -26, 74], armL: [24, 10, 14]}, ease: 'quick', loop: 'idle_breathe'},
        {at: 55.40, pose: {torso: [-6, 0, 0], head: [-6, 4, 0], armR: [74, 22, 24], armL: [62, 18, 22]}, ease: 'snap'},
      ]),
    });
  }

  // Walking passerby along far opposite curb in deep background
  const wB = seg(t, 19.25, 57.60);
  P.push({
    who: 'maya', p: [lerp(-18.5, -9.5, wB), 0, 5.65], ry: Math.PI / 2,
    ...locomotion(wB * 14.0, true, 'walk', 0.42),
    expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
  });

  return P;
}
