// 20_kaasu_sellaadha_kadai — Audio-locked choreography for Nair, Krishnan, Kulla Kadhir & Little Arjun (64.75s).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim} from '../../engine/chars/anim';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {locomotion, MUTE_FACES} from '../../engine/chars/anim_framework';
import {MOUTH} from './mouth';
import {cutAt} from './cuts';

preloadHdFaces([
  'fearless', 'smug', 'unimpressed', 'chill', 'thinking', 'nervous', 'sweat_it_out',
  'uh_oh', 'shocked', 'anime_surprise', 'zomg', 'disbelief',
  'sad', 'sad_d', 'big_sad_eyes', 'crying', 'grr', 'friendly_smile',
  'happy_d_face', 'overjoyed_smile', 'super_happy_joy', 'joyous_surprise',
  'laughing_fun_face', 'hilarious',
]);

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17.5 + f / 30 / 3600, nStoryCars: 0};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / Math.max(0.001, b - a));
const mouthAt = (t: number) => MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];

  // Midnight Tea Shop Nair behind open counter (x=-0.10, z=-6.20, facing South +z toward plaza)
  let nairFace = 'hd:unimpressed';
  let nairExpr: RobloxP['expr'] = 'neutral';
  let nairRy = 0.04;
  let nairPose: Parameters<typeof evalAnim>[1][number]['pose'] = 'rest';
  if (t < 3.79) {
    const push = seg(t, 1.35, 2.25);
    nairFace = push > 0.35 ? 'hd:grr' : 'hd:unimpressed';
    nairExpr = 'angry';
    nairPose = push > 0.1
      ? {torso: [14 * push, 0, 0], armR: [86 * push, -22 * push, 24 * push], armL: [14, 10, -14], head: [-4, 0, 0]}
      : {armR: [32, -8, 12], armL: [14, 8, -14]};
  } else if (t < 11.15) {
    nairFace = 'hd:smug'; nairExpr = 'smile';
    nairPose = {armR: [44, -18, 22], armL: [24, 12, -16], torso: [6, 0, 0]};
  } else if (t < 19.65) {
    nairFace = 'hd:chill'; nairExpr = 'neutral';
    nairPose = {armR: [42, 0, 12], armL: [14, 10, -12]};
  } else if (t < 25.10) {
    // Deadpan dropping half biscuit onto Kadhir's giant plate
    const drop = seg(t, 22.10, 23.20);
    nairFace = 'hd:unimpressed'; nairExpr = 'neutral';
    nairPose = {armR: [58 * drop + 22 * (1 - drop), -14, 18], armL: [12, 8, -12], torso: [10 * drop, 0, 0]};
  } else if (t < 38.60) {
    // Seeing Arjun -> softening -> gently sliding Rs 10 coin back & waving toward bench
    const soft = seg(t, 31.40, 34.00);
    nairFace = soft > 0.45 ? 'hd:friendly_smile' : 'hd:thinking';
    nairExpr = soft > 0.45 ? 'smile' : 'neutral';
    nairRy = -0.22;
    nairPose = soft > 0.35
      ? {torso: [14, -12, 0], head: [8, -14, 4], armR: [52, -16, 18], armL: [62 * seg(t, 34.8, 36.2), 26, -24]}
      : {torso: [6, -10, 0], armR: [28, -8, 12]};
  } else if (t < 49.15) {
    nairFace = t > 46.8 ? 'hd:friendly_smile' : 'hd:sad_d';
    nairExpr = t > 46.8 ? 'smile' : 'sad'; nairRy = -0.18;
    nairPose = {torso: [10, -10, 0], head: [10, -12, -4], armR: [36, -6, 10], armL: [24, 10, -10]};
  } else if (t < 52.25) {
    const give = seg(t, 49.40, 51.20);
    nairFace = 'hd:happy_d_face'; nairExpr = 'smile'; nairRy = -0.16;
    nairPose = {torso: [14 * give, -8, 0], armR: [72 * give + 26 * (1 - give), -14, 16], armL: [64 * give + 20 * (1 - give), 14, -16]};
  } else {
    // Laughing wholeheartedly at Kadhir sweeping clean & winking at the loop ending
    nairFace = t > 56.2 ? 'hd:overjoyed_smile' : 'hd:laughing_fun_face';
    nairExpr = 'laugh'; nairRy = 0.06;
    nairPose = {torso: [-6, 0, 0], head: [-10, 0, 5], armR: [56, -20, 26], armL: [54, 18, -24]};
  }
  const nAnim = evalAnim(t, [{at: c.t0, pose: nairPose, ease: 'smooth', loop: t > 56.2 ? 'laugh_bounce' : 'idle_breathe'}]);
  P.push({
    who: 'nair', p: [-0.10, 0, -6.20], ry: nairRy, expr: nairExpr, face: nairFace,
    t, blink: t > 25.0 && t < 52.0, anim: nAnim, talk: t >= 33.9 && t < 37.3 ? talk * 0.55 : 0,
  });

  // ---------------------------------------------------------------- Hero 1: Krishnan (kid)
  if (t < 11.15) {
    const atStall = t < 3.79;
    const kx = -0.82;
    const kz = atStall ? -4.65 : -4.45;
    const kxBench = -3.45;
    const flinch = atStall ? seg(t, 2.05, 2.95) : 0;
    const pushCash = atStall ? seg(t, 0.35, 1.35) : 0;
    const kPose: Parameters<typeof evalAnim>[1][number]['pose'] = atStall
      ? (flinch > 0.1
        ? {torso: [-14 * flinch, 0, 0], head: [-10, 8, -8], armR: [36, -28, 38], armL: [34, 26, -34], drop: 0.08 * flinch}
        : {armR: [76 * pushCash + 25 * (1 - pushCash), -12, 12], armL: [18, 10, -10]})
      : {armR: [62, -20, 18], armL: [62, 20, -18], head: [14, -6, 6], torso: [4, 0, 0]};
    P.push({
      who: 'kid', p: [atStall ? kx : kxBench, 0, kz], ry: atStall ? 0.42 : 0.14,
      expr: atStall ? (flinch > 0.3 ? 'scared' : 'smile') : 'grin',
      face: atStall ? (flinch > 0.3 ? 'hd:shocked' : 'hd:smug') : 'hd:happy_d_face',
      t, blink: !atStall, anim: evalAnim(t, [{at: c.t0, pose: kPose, ease: 'smooth', loop: 'idle_breathe'}]),
      talk: 0,
    });
  } else if (t < 14.30) {
    // 11.15-14.30: Smug Krishnan chuckling & flipping newspaper
    P.push({
      who: 'kid', p: [-3.45, 0, -4.45], ry: 0.14, expr: 'grin', face: 'hd:happy_d_face',
      t, blink: false, anim: evalAnim(t, [{at: c.t0, pose: {armR: [62, -20, 18], armL: [62, 20, -18], head: [10, -4, 4]}, ease: 'smooth', loop: 'laugh_bounce'}]),
      talk: 0,
    });
  } else {
    const kx = t >= 52.25 ? 1.25 : 2.15;
    const kz = t >= 52.25 ? -4.45 : -4.35;
    let kFace = 'hd:chill'; let kExpr: RobloxP['expr'] = 'neutral';
    let kPose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [18, -8, 12], armL: [16, 8, -12]};
    if (t >= 19.65 && t < 25.10) {
      kFace = 'hd:hilarious'; kExpr = 'laugh';
      kPose = {armR: [44, -22, 22], armL: [38, 18, -18], torso: [-6, -12, 0]};
    } else if (t >= 25.10 && t < 49.15) {
      kFace = t > 38.60 ? 'hd:sad' : 'hd:thinking'; kExpr = t > 38.60 ? 'sad' : 'neutral';
      kPose = {armR: [54, 18, 22], armL: [12, 6, -12], head: [10, -24, 0], torso: [4, -18, 0]};
    } else if (t >= 49.15) {
      kFace = t > 56.2 ? 'hd:overjoyed_smile' : 'hd:friendly_smile'; kExpr = 'laugh';
      kPose = {armR: [66, -22, 24], armL: [54, 22, -22], torso: [-4, -10, 0]};
    }
    P.push({
      who: 'kid', p: [kx, 0, kz], ry: -0.34, expr: kExpr, face: kFace,
      t, blink: t < 49.1, anim: evalAnim(t, [{at: c.t0, pose: kPose, ease: 'smooth', loop: t >= 56.2 ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: 0,
    });
  }

  // ---------------------------------------------------------------- Hero 2: Kulla Kadhir (leo)
  if (t >= 14.30) {
    let lx = -4.25; let lz = -4.55; let lry = 0.25; let walk = 0; let stride = 0; let run = 0;
    let lFace = 'hd:smug'; let lExpr: RobloxP['expr'] = 'grin';
    let lPose: Parameters<typeof evalAnim>[1][number]['pose'] = 'rest';
    if (t < 19.65) {
      const flick = seg(t, 17.10, 18.25);
      const runTo = seg(t, 18.45, 19.60);
      lx = lerp(-4.30, 0.35, runTo);
      lz = lerp(-4.55, -4.52, runTo);
      lry = runTo > 0.05 && runTo < 0.92 ? 0.55 : 0.14;
      if (runTo > 0.02 && runTo < 0.96) {
        const loco = locomotion(runTo * 4.65, true, 'run');
        walk = loco.walk; stride = loco.stride; run = loco.run;
      }
      lFace = flick > 0.4 ? 'hd:happy_d_face' : 'hd:smug';
      lPose = runTo > 0.1
        ? {armR: [76, -12, 14], armL: [72, 12, -14], head: [-4, 0, 0]}
        : {torso: [24 * flick, -12, 0], armR: [78 * flick, -24, 18], head: [14 * flick, 0, 0]};
    } else if (t < 25.10) {
      lx = 0.35; lz = -4.52; lry = 0.16;
      const drop = seg(t, 22.65, 23.45);
      lFace = drop > 0.25 ? 'hd:crying' : 'hd:happy_d_face';
      lExpr = drop > 0.25 ? 'sad' : 'grin';
      lPose = drop > 0.08
        ? {drop: 0.32 * drop, torso: [22 * drop, 0, 0], head: [16 * drop, 0, 0], armR: [54, -22, 32], armL: [54, 22, -32]}
        : {armR: [68, -14, 14], armL: [68, 14, -14]};
    } else if (t < 52.25) {
      lx = 1.25; lz = -4.25; lry = -0.38;
      lFace = t > 49.15 ? 'hd:nervous' : (t > 38.60 ? 'hd:sad' : 'hd:thinking');
      lExpr = t > 38.60 ? 'sad' : 'neutral';
      lPose = t > 49.15
        ? {torso: [14, -12, 0], head: [18, -16, 4], armR: [32, -8, 16], armL: [26, 8, -16]}
        : {head: [8, -22, 0], armR: [18, -8, 10]};
    } else {
      // Ashamed (52.25-54.65) -> energetically sweeps whole sunset courtyard (54.70-56.25) -> "Bonus vada!" laugh & wink (56.25-64.75)
      const ashamed = t < 54.65;
      const swp = seg(t, 54.70, 56.25);
      const waveUp = seg(t, 56.25, 57.10);
      lx = ashamed ? 1.25 : lerp(1.10, -1.10, Math.sin(swp * Math.PI));
      lz = ashamed ? -4.25 : -4.05 + Math.sin(swp * Math.PI * 2) * 0.22;
      lry = ashamed ? -0.32 : 0.18;
      if (swp > 0.02 && swp < 0.96) {
        const loco = locomotion(swp * 3.8, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      }
      const sweepOsc = Math.sin(t * 12) * (1 - waveUp);
      lFace = ashamed ? 'hd:sad' : (waveUp > 0.35 ? 'hd:super_happy_joy' : 'hd:happy_d_face');
      lExpr = ashamed ? 'sad' : 'laugh';
      lPose = ashamed
        ? {torso: [18, -10, 0], head: [22, -12, 6], armR: [24, -4, 12], armL: [24, 4, -12]}
        : (waveUp > 0.3
          ? {armR: [115 * waveUp, -18, 22], armL: [95 * waveUp, 18, -22], torso: [-6, 0, 0], head: [-8, 0, 4]}
          : {torso: [20, sweepOsc * 14, 0], armR: [62, -16 + sweepOsc * 22, 18], armL: [52, 12, -12], head: [12, sweepOsc * 8, 0]});
    }
    P.push({
      who: 'leo', p: [lx, 0, lz], ry: lry, walk, stride, run,
      expr: lExpr, face: lFace, t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose: lPose, ease: 'smooth', loop: t >= 56.2 ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: 0,
    });
  }

  // ---------------------------------------------------------------- Hero 3: Little Arjun (Indianized village schoolboy)
  if (t >= 25.10) {
    let ax = -5.80; let az = -4.45; let ary = 0.42; let walk = 0; let stride = 0;
    let sit = 0; let sitFix = false;
    let aFace: string = MUTE_FACES.scared_sad ?? 'hd:sad'; let aExpr: RobloxP['expr'] = 'sad';
    let aPose: Parameters<typeof evalAnim>[1][number]['pose'] = 'rest';
    if (t < 31.10) {
      const u = seg(t, 25.30, 30.80);
      ax = lerp(-5.80, -1.55, u);
      az = lerp(-4.35, -4.60, u);
      ary = lerp(0.55, 0.34, u);
      const loco = locomotion(u * 4.25, u < 0.96, 'walk');
      walk = loco.walk; stride = loco.stride;
      aFace = 'hd:nervous'; aExpr = 'sad';
      aPose = {head: [18, 0, 0], torso: [12, 0, 0], armR: [56, -12, 16]};
    } else if (t < 38.60) {
      const walkBench = seg(t, 34.80, 37.60);
      ax = lerp(-1.55, -4.25, walkBench);
      az = lerp(-4.60, -5.18, walkBench);
      ary = walkBench > 0.05 && walkBench < 0.92 ? -0.35 : 0.28;
      if (walkBench > 0.02 && walkBench < 0.94) {
        const loco = locomotion(walkBench * 2.8, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      }
      if (walkBench > 0.94) { sit = 1; sitFix = true; }
      aFace = walkBench > 0.55 ? 'hd:friendly_smile' : 'hd:anime_surprise';
      aExpr = walkBench > 0.55 ? 'smile' : 'wow';
      aPose = walkBench > 0.94
        ? {torso: [6, 0, 0], armR: [36, -12, 14], armL: [36, 12, -14]}
        : {armR: [48, -10, 14], head: [6, 0, 0]};
    } else if (t < 49.15) {
      ax = -4.25; az = -5.18; ary = 0.28; sit = 1; sitFix = true;
      aFace = 'hd:happy_d_face'; aExpr = 'smile';
      aPose = {armR: [52, -16, 20], armL: [38, 14, -16], head: [-4, 12, 4]};
    } else {
      const stepOut = seg(t, 49.30, 50.60);
      ax = lerp(-4.25, -1.75, stepOut);
      az = lerp(-5.18, -4.55, stepOut);
      ary = 0.24;
      if (stepOut > 0.02 && stepOut < 0.95) {
        const loco = locomotion(stepOut * 1.8, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      } else if (stepOut <= 0.02) {
        sit = 1; sitFix = true;
      }
      aFace = 'hd:super_happy_joy'; aExpr = 'laugh';
      aPose = {armR: [68, -14, 18], armL: [68, 14, -18], head: [-6, 0, 4]};
    }
    P.push({
      who: 'arjun', p: [ax, 0, az], ry: ary, walk, stride, sit, sitFix,
      expr: aExpr, face: aFace, t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose: aPose, ease: 'smooth', loop: t >= 49.15 ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: 0,
    });
  }

  return P;
}
