// 24_golden_tears — Authentic Disney-12 animations, live Gemini RMS lip-sync,
// custom red-onion & tear-shine eyes, zero character overlap, and Indianized Meenu/Puppy casting.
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

const PLAZA_CROWD: [RWho, number, number, number, string][] = [
  ['academy_blue', -3.60, -3.20,  0.40, 'hd:friendly_smile'],
  ['maya',          3.80, -3.10, -0.40, 'hd:happy_d_face'],
  ['nair',         -4.80, -6.20,  0.25, 'hd:friendly_smile'],
  ['akka',          4.60, -6.10, -0.30, 'hd:overjoyed_smile'],
];

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];

  // =========================================================================
  // ZONE A: TOWN PLAZA (0.00..19.25s & 57.60..63.00s)
  // =========================================================================
  if (t < 19.25 || t >= 57.60) {
    const isOutro = t >= 57.60;

    if (!isOutro) {
      // 1) KADHIR (leo) rubbing onion into plain water bowl at trick table
      const isOnion = t < 3.45 || (t >= 11.04 && t < 19.25);
      const isScream = t >= 14.15 && t < 16.65;
      const isFail = t >= 16.65;
      const isMockView = t >= 3.45 && t < 6.80;
      P.push({
        who: 'leo',
        p: isMockView ? [-0.25, 0, -2.55] : [-0.25, 0, -2.55],
        ry: 0.12,
        expr: isScream ? 'scared' : isFail ? 'sad' : 'grin',
        face: (isScream || isFail) ? 'TearsRedOnion+Oooh'
            : (t < 2.20 || (t >= 11.04 && t < 14.15)) ? 'TearsRedOnion+neutral'
            : 'NilluCalm+SadHalf',
        t, blink: !isScream, talk: isScream ? talk : 0,
        anim: poseAnim(t, [
          {at: 0.00, pose: {torso: [10, 0, 0], head: [14, 0, 0], armR: [102, -26, 72], armL: [98, -24, 68]}, ease: 'quick', loop: 'tremble'},
          {at: 3.45, pose: {torso: [-4, 0, 0], head: [8, -12, 0], armR: [28, 10, 18], armL: [28, 10, 18]}, ease: 'smooth'},
          {at: 11.04, pose: {torso: [4, -6, 0], head: [-4, 8, 0], armR: [88, -18, 52], armL: [84, -18, 48]}, ease: 'quick', loop: 'sway'},
          {at: 14.15, pose: {torso: [-12, 0, 0], head: [-14, 0, 0], armR: [112, -28, 76], armL: [112, -28, 76]}, ease: 'snap', loop: 'tremble'},
          {at: 16.65, pose: {torso: [10, 0, 0], head: [18, 0, 0], armR: [26, 12, 16], armL: [26, 12, 16]}, ease: 'smooth', loop: 'idle_breathe'},
        ]),
      });

      // 2) KRISHNAN (kid) narrator smirking cleanly in t04 (`3.45..6.80s`)
      P.push({
        who: 'kid',
        p: [1.15, 0, -2.25],
        ry: -0.25,
        expr: 'smile',
        face: 'NilluCalm+HappyHalf',
        t, blink: true,
        talk: (t >= 3.45 && t < 6.80) ? talk : 0,
        anim: poseAnim(t, [
          {at: 0.00, pose: {armR: [20, 8, 14], armL: [20, 8, 14]}, ease: 'smooth'},
          {at: 3.45, pose: {head: [-4, 4, -4], torso: [-2, 6, 0], armR: [62, 14, 24], armL: [24, 10, 16]}, ease: 'quick', loop: 'idle_breathe'},
          {at: 5.10, pose: {head: [-2, -8, 4], armR: [78, 18, 28], armL: [34, 12, 18]}, ease: 'snap'},
        ]),
      });

      // 3) HURT PUPPY BOY (sam) gently crying for puppy (`6.80..11.04s`) -> smiles as Gold Coin lands!
      const gotCoin = t >= 9.60;
      P.push({
        who: 'sam',
        p: [6.20, 0, -1.15],
        ry: 0.55,
        expr: gotCoin ? 'smile' : 'sad',
        face: gotCoin ? 'TearsShining+HappyHalf' : 'TearsShining+SadHalf',
        t, blink: true, talk: 0,
        anim: poseAnim(t, [
          {at: 6.80, drop: 0.34, pose: {torso: [18, 10, 0], head: [16, 12, 0], armR: [62, -10, 26], armL: [54, -10, 22]}, ease: 'smooth', loop: 'idle_breathe'},
          {at: 9.60, drop: 0.34, pose: {torso: [14, 6, 0], head: [8, 6, 0], armR: [68, -14, 34], armL: [36, 10, 18]}, ease: 'snap'},
        ]),
      });

      // Plaza onlookers
      for (const [who, cx, cz, cry, cface] of PLAZA_CROWD) {
        P.push({
          who, p: [cx, 0, cz], ry: cry, expr: 'smile', face: cface, t, blink: true, talk: 0,
          anim: poseAnim(t, [{at: 0, pose: {armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth', loop: 'idle_breathe'}]),
        });
      }
    } else {
      // 57.60..63.00s: GOLDEN HOUR OUTRO — Krishnan warm front-facing loop + reunited Arjun/Meenu/Kadhir behind!
      P.push({
        who: 'kid',
        p: [0.00, 0, 0.40],
        ry: 0.08,
        expr: 'smile',
        face: 'NilluCalm+HappyOpened',
        t, blink: true,
        talk: (t >= 57.65 && t < 62.25) ? talk : 0,
        anim: poseAnim(t, [
          {at: 57.60, pose: {head: [-3, 4, -2], armR: [36, 14, 22], armL: [20, 8, 14]}, ease: 'quick', loop: 'idle_breathe'},
          {at: 60.50, pose: {head: [-2, -4, 2], armR: [54, 18, 28], armL: [28, 12, 18]}, ease: 'smooth'},
        ]),
      });
      // Joyful reunited cast behind Krishnan in golden sunlight
      P.push({
        who: 'arjun', p: [-1.45, 0, -2.90], ry: 0.25, expr: 'smile', face: 'NilluCalm+HappyHalf', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [24, 10, 16], armL: [24, 10, 16]}, ease: 'smooth', loop: 'sway'}]),
      });
      P.push({
        who: 'meenu', p: [-0.70, 0, -2.95], ry: 0.15, expr: 'smile', face: 'NilluGoldGlow+HappyOpened', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [44, 14, 20], armL: [24, 10, 14]}, ease: 'smooth', loop: 'sway'}]),
      });
      P.push({
        who: 'leo', p: [1.35, 0, -2.85], ry: -0.28, expr: 'laugh', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: 57.60, pose: {armR: [66, 18, 22], armL: [66, 18, 22]}, ease: 'smooth', loop: 'sway'}]),
      });
    }
    return P;
  }

  // =========================================================================
  // ZONE B: COZY CLINIC PORCH (19.25..57.60s @ x = -12)
  // =========================================================================
  const meenuWalking = t >= 37.75 && t < 41.20;
  const meenuTouchCheek = t >= 40.20 && t < 44.75;
  const isHug = t >= 44.75 && t < 50.30;

  // 1) LITTLE SISTER MEENU
  {
    const sitOnBench = t < 37.75;
    const walkK = seg(t, 37.85, 40.25);
    const mx = sitOnBench ? -12.95 : t < 41.20 ? lerp(-12.75, -11.82, walkK) : isHug ? -11.80 : -11.82;
    const my = sitOnBench ? 0.50 : 0.0;
    const mz = sitOnBench ? -0.90 : t < 41.20 ? lerp(-0.55, 0.22, walkK) : 0.22;
    const mry = sitOnBench ? 0.25 : t < 44.75 ? 1.15 : 0.95;
    const loco = (meenuWalking && walkK > 0.02 && walkK < 0.98) ? locomotion(walkK * 1.1, true, 'walk', 0.38) : {walk: 0, stride: 0};
    P.push({
      who: 'meenu',
      p: [mx, my, mz],
      ry: mry,
      ...loco,
      sit: sitOnBench ? 1 : 0,
      sitFix: sitOnBench,
      expr: t >= 41.20 ? 'smile' : 'sad',
      face: t >= 44.75 ? 'TearsShining+HappyHalf'
          : t >= 41.20 ? 'NilluGoldGlow+HappyHalf'
          : 'NilluCalm+SadHalf',
      t, blink: true,
      talk: (t >= 41.30 && t < 44.10) ? talk : 0,
      hands: meenuTouchCheek ? {
        r: {at: [-11.38, 1.16, 0.36], palm: [1, 0, 0], fingers: [0, 1, 0]},
        kr: 1, space: 'world',
      } : undefined,
      anim: meenuTouchCheek ? undefined : poseAnim(t, [
        {at: 19.25, pose: {head: [10, 4, 0], torso: [6, 0, 0], armR: [24, 8, 16], armL: [24, 8, 16]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 44.75, pose: {torso: [6, 12, 0], head: [-6, -8, 0], armR: [84, -18, 42], armL: [76, -16, 36]}, ease: 'snap'},
        {at: 46.50, pose: {torso: [2, 10, 0], head: [-10, -4, 0], armR: [76, -14, 32], armL: [70, -14, 30]}, ease: 'smooth'},
      ]),
    });
  }

  // 2) BIG BROTHER ARJUN
  {
    const drySqueeze = t >= 26.60 && t < 28.75;
    const confess = t >= 30.75 && t < 37.75;
    const releaseCry = t >= 44.75 && t < 50.30;
    const ax = releaseCry ? -11.22 : -11.20;
    const az = 0.25;
    const ary = t >= 40.50 && t < 50.30 ? -0.95 : t >= 22.95 && t < 30.75 ? 0.28 : 0.08;
    P.push({
      who: 'arjun',
      p: [ax, 0, az],
      ry: ary,
      expr: releaseCry ? 'sad' : confess ? 'sad' : 'neutral',
      face: releaseCry ? 'TearsShining+yellingsad'
          : drySqueeze ? 'NilluShut+SadHalf'
          : confess ? 'TearsShining+SadHalf'
          : 'NilluCalm+neutral',
      t, blink: !drySqueeze,
      talk: (confess && t >= 32.30) ? talk : 0,
      anim: poseAnim(t, [
        {at: 19.25, pose: {head: [8, 0, 0], armR: [66, -12, 34], armL: [20, 8, 12]}, ease: 'smooth', loop: 'idle_breathe'},
        {at: 26.60, pose: {torso: [8, 0, 0], head: [12, 0, 0], armR: [36, -14, 38], armL: [36, -14, 38]}, ease: 'snap', loop: 'tremble'},
        {at: 30.75, pose: {torso: [4, -6, 0], head: [8, 6, 0], armR: [24, 10, 18], armL: [24, 10, 18]}, ease: 'smooth'},
        {at: 40.20, pose: {torso: [2, -8, 0], head: [6, 12, 0], armR: [18, 8, 14], armL: [18, 8, 14]}, ease: 'quick'},
        {at: 44.75, drop: 0.22, pose: {torso: [14, -10, 0], head: [10, 6, 0], armR: [92, -16, 48], armL: [88, -16, 44]}, ease: 'snap', loop: 'breathe_panic'},
      ]),
    });
  }

  // 3) KADHIR (leo) at Clinic Porch (`>= 0.95m` clear of Arjun!)
  {
    const nudge = t >= 22.95 && t < 30.75;
    const cornerCry = t >= 50.30;
    const kx = nudge ? -10.22 : cornerCry ? -9.80 : -9.55;
    const kz = nudge ? 0.34 : cornerCry ? 0.30 : -0.35;
    const kry = nudge ? -0.45 : t >= 54.75 ? 0.08 : -0.18;
    const isThoosu = t >= 54.75;
    P.push({
      who: 'leo',
      p: [kx, 0, kz],
      ry: kry,
      expr: isThoosu ? 'laugh' : cornerCry ? 'sad' : nudge ? 'wow' : 'neutral',
      face: isThoosu ? 'NilluGoldGlow+HappyOpened'
          : (t >= 50.30 && t < 54.75) ? 'TearsShining+SadHalf'
          : nudge ? 'NilluCalm+Oooh'
          : 'NilluCalm+neutral',
      t, blink: true,
      talk: (t >= 24.15 && t < 26.60) || (t >= 28.75 && t < 30.60) || (t >= 54.85 && t < 57.50) ? talk : 0,
      anim: poseAnim(t, [
        {at: 19.25, pose: {armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'},
        {at: 22.95, pose: {torso: [8, -10, 0], head: [-4, -8, 0], armR: [62, 16, 26], armL: [24, 10, 14]}, ease: 'quick'},
        {at: 28.75, pose: {torso: [-8, 0, 0], head: [-6, -4, 0], armR: [84, 24, 22], armL: [84, 24, 22]}, ease: 'snap'},
        {at: 30.75, pose: {torso: [4, 0, 0], armR: [18, 8, 12], armL: [18, 8, 12]}, ease: 'smooth'},
        {at: 50.30, pose: {torso: [8, 0, 0], head: [10, 0, 0], armR: [92, -26, 74], armL: [24, 10, 14]}, ease: 'quick', loop: 'idle_breathe'},
        {at: 54.75, pose: {torso: [-6, 0, 0], head: [-6, 4, 0], armR: [74, 22, 24], armL: [62, 18, 22]}, ease: 'snap'},
      ]),
    });
  }

  return P;
}
