// 23_nillu_white_voice — Crowded colorful Academy & 4-zone film choreography (95.50s).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP, RWho} from '../../engine/chars/roblox';
import {evalAnim} from '../../engine/chars/anim';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {locomotion} from '../../engine/chars/anim_framework';
import {MOUTH} from './mouth';
import {cutAt} from './cuts';

preloadHdFaces([
  'happy_d_face', 'smug', 'chill', 'hilarious', 'laughing_fun_face', 'super_happy_joy',
  'overjoyed_smile', 'friendly_smile', 'joyous_surprise', 'nervous', 'thinking', 'shocked',
  'tired_face', 'crying', 'p22_guilt_sorry',
  'nillu_aravind_calm', 'nillu_white_eyes', 'nillu_dad_tear', 'nillu_akka_fear',
  'nillu_vikram_mock', 'nillu_warm_smile',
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
const poseAnim = (t: number, keys: Parameters<typeof evalAnim>[1]) => evalAnim(t, keys).anim;

// 14 crowded Academy & town background students/townsfolk placed across Zone 1 Courtyard (distinct from featured heroes).
const CROWD_COURTYARD: [RWho, number, number, number, string, number][] = [
  ['academy_blue', -2.85, -1.85, 0.45, 'hd:friendly_smile', 0],
  ['academy_gold', -3.60, -3.20, 0.35, 'hd:happy_d_face', 1],
  ['sam',          -4.20, -5.80, -0.20, 'hd:chill', 0],
  ['academy_blue',  2.65, -1.95, -0.50, 'hd:happy_d_face', 1],
  ['academy_gold',  3.45, -3.40, -0.35, 'hd:friendly_smile', 0],
  ['academy_blue',  4.10, -5.50, 0.25, 'hd:chill', 1],
  ['leo',          -5.20, -4.10, 0.80, 'hd:super_happy_joy', 0],
  ['kid',           5.10, -4.25, -0.75, 'hd:happy_d_face', 1],
  ['maya',         -1.95, -6.40, 0.15, 'hd:friendly_smile', 0],
  ['sam',           1.85, -6.20, -0.20, 'hd:chill', 1],
  ['nina',         -6.40, -6.80, 0.50, 'hd:happy_d_face', 0],
  ['mrsgreen',      6.20, -7.20, -0.60, 'hd:friendly_smile', 1],
  ['nair',         -7.20, -8.10, 0.40, 'hd:friendly_smile', 0],
  ['arjun',         7.00, -8.20, -0.40, 'hd:happy_d_face', 1],
];

// 8 seated uniformed classmates inside Packed Classroom (kept clear of c2 foreground right!)
const CLASS_CROWD: [RWho, number, number, string][] = [
  ['academy_blue', -1.85, -26.80, 'hd:chill'],
  ['academy_blue', -1.85, -25.40, 'hd:thinking'],
  ['academy_gold', -0.95, -25.40, 'hd:friendly_smile'],
  ['academy_blue',  0.05, -25.40, 'hd:chill'],
  ['academy_gold',  2.05, -26.80, 'hd:happy_d_face'],
  ['academy_blue',  2.15, -25.55, 'hd:thinking'],
  ['leo',          -0.95, -28.00, 'hd:chill'],
  ['maya',         -1.85, -28.00, 'hd:friendly_smile'],
];

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];

  // =========================================================================
  // ZONE 1: CROWDED COLORFUL ACADEMY COURTYARD (0.00..23.60s & 85.00..95.50s)
  // =========================================================================
  if (t < 23.60 || t >= 85.00) {
    const isFinale = t >= 85.00;

    // Featured Heroes FIRST so set.tsx chars.find() always locks onto foreground heroes!
    let ax = 0.00; let az = 0.00; let ary = 0.08; let walk = 0; let stride = 0;
    let aFace = 'hd:nillu_aravind_calm'; let aExpr: RobloxP['expr'] = 'neutral';
    let aPose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [12, 6, 10], armL: [12, 6, 10]};
    let aLoop: Parameters<typeof evalAnim>[1][number]['loop'] = 'idle_breathe';

    if (t >= 3.00 && t < 13.55) {
      ax = -8.50; az = 8.50; // parked completely off-stage so w1..w4 tight power shots stay 100% clear!
    } else if (t >= 13.55 && t < 18.90) {
      ax = 0.00; az = 0.20; ary = 0.10;
    } else if (t >= 18.90 && t < 21.15) {
      const k = seg(t, 18.95, 21.05);
      ax = lerp(-0.55, 0.45, k); az = 0.10; ary = 1.48;
      ({walk, stride} = locomotion(k * 1.0, true, 'walk', 0.48));
    } else if (t >= 21.15 && t < 23.60) {
      ax = 0.00; az = 0.20; ary = 0.06;
      aPose = {head: [-4, 0, 0], armR: [86, -28, 62], armL: [14, 8, 12]}; // gentle hand near chest pendant
    } else if (t >= 85.00 && t < 89.35) {
      ax = 0.28; az = 0.40; ary = -0.65;
      aFace = 'hd:nillu_warm_smile'; aExpr = 'smile';
      aPose = {armR: [56, 12, 22], armL: [52, 12, 22]};
    } else if (t >= 89.35) {
      ax = 0.54; az = 0.45; ary = 0.06;
      const walkOff = t >= 93.30 ? seg(t, 93.30, 95.40) : 0;
      az = lerp(0.45, -1.10, walkOff);
      if (walkOff > 0) { ary = 2.85; ({walk, stride} = locomotion(walkOff * 1.6, true, 'walk', 0.48)); }
      aFace = 'hd:nillu_warm_smile'; aExpr = 'smile';
      // Signature custom hand sign: right hand lifted straight inward to smiling lips ("Shhh... Namma secret!")
      const shh2 = seg(t, 89.55, 90.30);
      aPose = walkOff > 0
        ? {armR: [18, 6, 10], armL: [18, 6, 10]}
        : {head: [-4, 4, 0], armR: [105 * shh2, 45 * shh2, 80 * shh2], armL: [14, 8, 12]};
    }
    P.push({
      who: 'aravind_nillu', p: [ax, 0, az], ry: ary, walk, stride,
      expr: aExpr, face: aFace, t, blink: true, talk: t >= 92.2 && t < 93.5 ? talk : 0,
      anim: poseAnim(t, [{at: c.t0, pose: aPose, ease: 'smooth', loop: aLoop}]),
    });

    if (!isFinale) {
      const isW1 = t >= 3.00 && t < 4.75;
      const isW4 = t >= 10.25 && t < 13.55;
      const isW6 = t >= 18.90 && t < 21.15;
      P.push({
        who: 'vikram_red',
        p: isW1 ? [-1.65, 0, -0.80] : isW4 ? [-4.20, 0, -4.50] : isW6 ? [-0.95, 0, -0.45] : [-1.55, 0, -0.60],
        ry: isW1 ? 0.16 : isW6 ? 0.65 : 0.25,
        expr: isW6 ? 'laugh' : 'grin', face: 'hd:nillu_vikram_mock', t, blink: true, talk: 0,
        anim: poseAnim(t, [{
          at: c.t0,
          pose: isW1 ? {torso: [-10, 0, 0], armR: [122, 16, 18], armL: [38, 12, 18]} : isW6 ? {armR: [88, 10, 14], armL: [24, 10, 14]} : {armR: [72, 12, 14], armL: [20, 10, 12]},
          ease: 'smooth', loop: isW6 ? 'laugh_bounce' : 'idle_breathe',
        }]),
      });

      const isW2 = t >= 4.75 && t < 7.60;
      P.push({
        who: 'academy_blue',
        p: isW2 ? [1.40, 0, -0.65] : isW4 ? [-3.10, 0, -3.60] : [1.45, 0, -0.65],
        ry: isW2 ? -0.15 : -0.25,
        expr: 'smile', face: 'hd:happy_d_face', t, blink: true, talk: 0,
        anim: poseAnim(t, [{
          at: c.t0,
          pose: isW2 ? {head: [-6, 0, 0], armR: [116, 26, 72], armL: [72, 22, 24]} : {armR: [62, 10, 14], armL: [34, 10, 14]},
          ease: 'smooth', loop: 'idle_breathe',
        }]),
      });

      const isW3 = t >= 7.60 && t < 10.25;
      P.push({
        who: 'academy_gold',
        p: isW3 ? [0.15, 0, 1.15] : isW4 ? [3.20, 0, -3.50] : (t >= 3.00 && t < 7.60) ? [-4.50, 0, -4.50] : [0.95, 0, 0.85],
        ry: isW3 ? 0.08 : -0.35,
        expr: 'smile', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [{
          at: c.t0,
          pose: isW3 ? {torso: [8, 0, 0], head: [12, 0, 0], armR: [64, -18, 48], armL: [64, -18, 48]} : {armR: [42, 8, 12], armL: [42, 8, 12]},
          ease: 'smooth', loop: 'idle_breathe',
        }]),
      });
    } else {
      const runK = seg(t, 85.15, 87.20);
      const ax2 = t < 89.35 ? lerp(-0.92, -0.32, runK) : -0.50;
      const az2 = t < 89.35 ? lerp(0.95, 0.45, runK) : t >= 93.30 ? lerp(0.45, -1.05, seg(t, 93.30, 95.40)) : 0.45;
      const moving = t < 87.20 || t >= 93.30;
      const loco = moving ? locomotion(t < 87.20 ? runK * 1.1 : (t - 93.30) * 0.9, true, t < 87.20 ? 'run' : 'walk', 0.44) : {walk: 0, stride: 0, run: 0};
      P.push({
        who: 'academy_gold', p: [ax2, 0, az2], ry: t < 89.35 ? 1.15 : t >= 93.30 ? 2.85 : 0.25,
        ...loco, expr: 'laugh', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
        anim: poseAnim(t, [{at: c.t0, pose: t >= 89.35 && t < 93.30 ? {armR: [44, -16, 56], armL: [44, -16, 56]} : {armR: [64, 12, 18], armL: [58, 12, 18]}, ease: 'smooth', loop: 'idle_breathe'}]),
      });
    }

    // Bustling background Academy crowd rendered after heroes (pulled cleanly back during w4 statue low angle!)
    const isW4Cam = t >= 10.25 && t < 13.55;
    for (const [who, cx, cz, cry, cface, wave] of CROWD_COURTYARD) {
      const zCrowd = isW4Cam && cz > -7.0 ? cz - 4.0 : cz;
      P.push({
        who, p: [cx, 0, zCrowd], ry: cry,
        expr: 'smile', face: cface, t, blink: true, talk: 0,
        anim: poseAnim(t, [{
          at: c.t0,
          pose: wave ? {armR: [44, 12, 16], armL: [20, 10, 12]} : {armR: [18, 8, 12], armL: [28, 12, 14]},
          ease: 'smooth', loop: 'idle_breathe',
        }]),
      });
    }
    return P;
  }

  // =========================================================================
  // ZONE 2: WARM NIGHT BEDROOM FLASHBACK (23.60..38.85s @ x=-28)
  // =========================================================================
  if (t >= 23.60 && t < 38.85) {
    // Young Aravind sitting cleanly ON TOP of bed edge (x=-28.15, z=0.05)
    const nod = t >= 34.00 && t < 36.45 ? Math.sin((t - 34.00) * 5) * 6 : 0;
    P.push({
      who: 'aravind_pajama', p: [-28.15, 0.34, 0.05], ry: 1.35, sit: 1, sitFix: true,
      expr: 'sad', face: t >= 33.5 ? 'hd:nillu_aravind_calm' : 'hd:tired_face', t, blink: true, talk: 0,
      anim: poseAnim(t, [{at: 23.60, pose: {head: [8 + nod, 0, 0], armR: [28, 8, 22], armL: [28, 8, 22]}, ease: 'smooth', loop: 'idle_breathe'}]),
    });

    // Father turned 3/4 toward young Aravind & camera so tearful face + hands placing pendant are clearly seen!
    const leaveK = t >= 36.45 ? seg(t, 36.45, 38.75) : 0;
    const dx = t < 36.45 ? -27.45 : lerp(-27.25, -25.10, leaveK);
    const dz = t < 36.45 ? 0.10 : lerp(0.10, -0.75, leaveK);
    const dry = t < 36.45 ? -0.68 : 1.35;
    const loco = t >= 36.45 ? locomotion(leaveK * 2.2, true, 'walk', 0.54) : {walk: 0, stride: 0};
    P.push({
      who: 'aravind_dad', p: [dx, 0, dz], ry: dry, ...loco,
      expr: 'sad', face: 'hd:nillu_dad_tear', t, blink: true, talk: t >= 28.45 && t < 35.95 ? talk : 0,
      anim: poseAnim(t, [{
        at: c.t0,
        pose: t < 28.45
          ? {torso: [20, 0, 0], head: [10, 0, 0], armR: [76, -12, 24], armL: [76, -12, 24]}
          : t < 36.45
          ? {torso: [14, 0, 0], head: [8, 0, 0], armR: [68, -12, 24], armL: [34, 10, 14]}
          : {head: [0, -28, 0], armR: [14, 8, 12], armL: [14, 8, 12]},
        ease: 'smooth', loop: 'idle_breathe',
      }]),
    });
    return P;
  }

  // =========================================================================
  // ZONE 3: DUSK ALLEY & SAKTHI STORES GLASS DOORWAY (38.85..55.00s @ x=+28)
  // =========================================================================
  if (t >= 38.85 && t < 55.00) {
    // Aravind walking dusk lane -> sudden gasp freeze!
    const wK = seg(t, 38.90, 42.50);
    const ax = t < 42.50 ? lerp(26.60, 27.65, wK) : 27.65;
    const loco = t < 42.50 ? locomotion(wK * 1.1, true, 'walk', 0.48) : {walk: 0, stride: 0};
    const gasped = t >= 44.30;
    P.push({
      who: 'aravind_nillu', p: [ax, 0, 0.25], ry: 0.95, ...loco,
      expr: gasped ? 'wow' : 'neutral', face: gasped ? 'hd:shocked' : 'hd:nillu_aravind_calm',
      t, blink: true, talk: 0,
      anim: poseAnim(t, [{
        at: c.t0,
        pose: gasped ? {torso: [-6, 0, 0], armR: [82, 16, 28], armL: [74, 16, 28]} : {armR: [16, 8, 12], armL: [16, 8, 12]},
        ease: 'smooth', loop: 'idle_breathe',
      }]),
    });

    // Little kid (arjun) standing right beneath snapping iron signboard!
    const scaredKid = t >= 42.50;
    P.push({
      who: 'arjun', p: [28.65, 0, -0.10], ry: -0.45,
      expr: scaredKid ? 'scared' : 'smile', face: scaredKid ? 'hd:p22_shock_freeze' : 'hd:happy_d_face',
      t, blink: true, talk: 0,
      anim: poseAnim(t, [{
        at: c.t0,
        pose: scaredKid ? {torso: [-12, 0, 0], head: [-24, 0, 0], armR: [122, 22, 26], armL: [122, 22, 26]} : {armR: [36, 10, 14], armL: [24, 10, 14]},
        ease: 'smooth', loop: scaredKid ? 'breathe_panic' : 'idle_breathe',
      }]),
    });

    // Terrified Shop Neighbor Akka (mrsgreen warm Tamil saree) waiting inside dim shop until a3 (51.45s)!
    P.push({
      who: 'mrsgreen', p: [29.55, 0, t < 51.45 ? -1.85 : -1.25], ry: 0.15,
      expr: 'scared', face: 'hd:nillu_akka_fear', t, blink: true, talk: 0,
      anim: poseAnim(t, [{
        at: 51.45, pose: {armR: [78, 14, 24], armL: [74, 14, 24]}, ease: 'smooth', loop: 'breathe_panic',
      }]),
    });
    return P;
  }

  // =========================================================================
  // ZONE 4: PACKED ACADEMY CLASSROOM (55.00..85.00s @ z=-28)
  // =========================================================================
  // Foreground heroes pushed BEFORE CLASS_CROWD so set.tsx chars.find() locks cleanly!
  // Academy Professor at chalkboard podium ([-0.20, 0, -30.80])
  P.push({
    who: 'academy_teacher', p: [-0.20, 0, -30.80], ry: 0.15,
    expr: t >= 64.20 ? 'wow' : 'neutral', face: t >= 64.20 ? 'hd:shocked' : 'hd:thinking',
    t, blink: true, talk: 0,
    anim: poseAnim(t, [{at: c.t0, pose: {armR: [84, 14, 18], armL: [24, 10, 12]}, ease: 'smooth', loop: 'idle_breathe'}]),
  });

  // Hero Classmate Ananya (front row right-center [-0.95, 0, -26.80] directly beneath ceiling beam!)
  {
    const ananyaPanic = t >= 64.00 && t < 76.20;
    const ananyaAwe = t >= 76.20;
    P.push({
      who: 'academy_gold', p: [-0.95, 0, -26.80], ry: Math.PI, sit: 1, sitFix: true,
      expr: ananyaPanic ? 'scared' : ananyaAwe ? 'wow' : 'smile',
      face: ananyaPanic ? 'hd:p22_shock_freeze' : ananyaAwe ? 'hd:joyous_surprise' : 'hd:friendly_smile',
      t, blink: true, talk: 0,
      anim: poseAnim(t, [{
        at: c.t0,
        pose: ananyaPanic ? {torso: [-14, 0, 0], head: [-28, 0, 0], armR: [148, 16, 22], armL: [148, 16, 22]} : {head: [-10, 12, 0], armR: [44, 12, 18], armL: [44, 12, 18]},
        ease: 'smooth', loop: ananyaPanic ? 'breathe_panic' : 'idle_breathe',
      }]),
    });
  }

  // Cocky Fire Bully Vikram in Classroom ([1.55, 0, -28.05], unobstructed front-right!)
  {
    const throwK = t >= 63.85 && t < 65.50 ? seg(t, 63.85, 64.45) : 0;
    const humbled = t >= 76.30;
    P.push({
      who: 'vikram_red', p: t < 57.85 ? [1.65, 0, -28.75] : [1.55, 0, -28.05], ry: -0.55,
      expr: humbled ? 'sad' : 'grin',
      face: humbled ? 'hd:p22_guilt_sorry' : t >= 64.20 ? 'hd:shocked' : 'hd:nillu_vikram_mock',
      t, blink: true, talk: t >= 61.30 && t < 63.65 ? talk : 0,
      anim: poseAnim(t, [{
        at: c.t0,
        pose: humbled
          ? {torso: [16, 0, 0], head: [24, 0, 0], armR: [12, 10, 14], armL: [12, 10, 14]}
          : throwK > 0
          ? {torso: [18, -18, 0], armR: [112, 18, 22], armL: [42, 16, 18]}
          : {armR: [96, 12, 18], armL: [72, 14, 16]},
        ease: 'smooth', loop: 'idle_breathe',
      }]),
    });
  }

  // Hero Aravind in Classroom ([0.05, 0, -26.40]) — Seated -> Stands facing front-chamber (ry~2.92) touching pendant -> Radiant NILLU!
  {
    const standUp = t >= 69.25;
    const nilluGlow = t >= 74.45;
    P.push({
      who: 'aravind_nillu', p: [0.05, 0, -26.40], ry: 2.92, sit: standUp ? 0 : 1, sitFix: !standUp,
      expr: nilluGlow ? 'wow' : 'neutral',
      face: nilluGlow ? 'hd:nillu_white_eyes' : 'hd:nillu_aravind_calm',
      t, blink: !nilluGlow, talk: t >= 75.05 && t < 75.60 ? 0.85 : 0,
      anim: poseAnim(t, [{
        at: c.t0,
        pose: nilluGlow
          ? {head: [-4, 0, 0], armR: [112, 18, 22], armL: [24, 10, 14]}
          : standUp
          ? {torso: [4, 0, 0], armR: [42, -55, 38], armL: [18, 8, 12]}
          : {armR: [36, 10, 18], armL: [36, 10, 18]},
        ease: 'smooth', loop: 'idle_breathe',
      }]),
    });
  }

  // Packed 8 seated uniformed classmates across rows!
  for (const [who, cx, cz, cface] of CLASS_CROWD) {
    const awe = t >= 75.50;
    const panic = t >= 64.20 && t < 75.50;
    P.push({
      who, p: [cx, 0, cz], ry: Math.PI, sit: 1, sitFix: true,
      expr: panic ? 'scared' : awe ? 'wow' : 'neutral',
      face: panic ? 'hd:p22_shock_freeze' : awe ? 'hd:joyous_surprise' : cface,
      t, blink: true, talk: 0,
      anim: poseAnim(t, [{
        at: c.t0,
        pose: panic ? {torso: [-12, 0, 0], armR: [110, 18, 22], armL: [110, 18, 22]} : awe ? {head: [-14, 0, 0], armR: [36, 12, 18], armL: [36, 12, 18]} : {armR: [36, 10, 18], armL: [36, 10, 18]},
        ease: 'smooth', loop: panic ? 'breathe_panic' : 'idle_breathe',
      }]),
    });
  }

  return P;
}
