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

  // 38.90-43.80s: Full 3D nostalgic sepia flashback (Young starving Annachi outside harsh old stall owner)
  if (t >= 38.90 && t < 43.80) {
    const wipe = seg(t, 41.20, 42.60);
    // Strict old vendor behind counter wagging hand "No!"
    P.push({
      who: 'ollie', p: [-0.10, 0, -6.20], ry: 0.08, expr: 'angry', face: 'hd:grr', t, blink: false,
      anim: evalAnim(t, [{at: 38.90, pose: {torso: [12, 0, 0], armR: [84, -18, 22], armL: [24, 12, -16], head: [8, 6, 0]}, ease: 'smooth', loop: 'idle_breathe'}]),
      talk: 0,
    });
    // Young hungry boy Annachi outside doorstep clutching empty stomach & wiping tear
    P.push({
      who: 'young_nair', p: [-0.45, 0, -4.55], ry: 0.14, expr: 'sad', face: wipe > 0.3 ? 'hd:crying' : 'hd:big_sad_eyes',
      t, blink: false,
      anim: evalAnim(t, [{
        at: 38.90,
        pose: wipe > 0.25
          ? {torso: [18, 0, 0], head: [22, 0, -6], armR: [108, 12, -32], armL: [46, 22, -32]}
          : {torso: [20, 0, 0], head: [20, 0, 0], armR: [48, 26, -34], armL: [48, -26, 34]},
        ease: 'smooth', loop: 'breathe_panic',
      }]),
      talk: 0,
    });
    return P;
  }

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
    const drop = seg(t, 22.10, 23.20);
    nairFace = 'hd:unimpressed'; nairExpr = 'neutral';
    nairPose = {armR: [58 * drop + 22 * (1 - drop), -14, 18], armL: [12, 8, -12], torso: [10 * drop, 0, 0]};
  } else if (t < 38.90) {
    const soft = seg(t, 31.40, 34.00);
    nairFace = soft > 0.45 ? 'hd:friendly_smile' : 'hd:thinking';
    nairExpr = soft > 0.45 ? 'smile' : 'neutral';
    nairRy = -0.22;
    nairPose = soft > 0.35
      ? {torso: [14, -12, 0], head: [8, -14, 4], armR: [52, -16, 18], armL: [62 * seg(t, 34.8, 36.2), 26, -24]}
      : {torso: [6, -10, 0], armR: [28, -8, 12]};
  } else if (t < 49.15) {
    nairFace = t > 46.8 ? 'hd:friendly_smile' : 'hd:sad_d';
    nairExpr = t > 46.8 ? 'smile' : 'sad'; nairRy = -0.24;
    nairPose = {torso: [10, -12, 0], head: [10, -14, -4], armR: [36, -6, 10], armL: [24, 10, -10]};
  } else if (t < 52.25) {
    const give = seg(t, 49.40, 51.20);
    nairFace = 'hd:happy_d_face'; nairExpr = 'smile'; nairRy = -0.16;
    nairPose = {torso: [14 * give, -8, 0], armR: [72 * give + 26 * (1 - give), -14, 16], armL: [64 * give + 20 * (1 - give), 14, -16]};
  } else {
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
  if (t < 3.79) {
    const flinch = seg(t, 2.05, 2.95);
    const pushCash = seg(t, 0.35, 1.35);
    const kPose: Parameters<typeof evalAnim>[1][number]['pose'] = flinch > 0.1
      ? {torso: [-14 * flinch, 0, 0], head: [-10, 8, -8], armR: [36, -28, 38], armL: [34, 26, -34], drop: 0.08 * flinch}
      : {armR: [76 * pushCash + 25 * (1 - pushCash), -12, 12], armL: [18, 10, -10]};
    P.push({
      who: 'kid', p: [-0.75, 0, -4.70], ry: 0.44, expr: flinch > 0.3 ? 'scared' : 'smile',
      face: flinch > 0.3 ? 'hd:shocked' : 'hd:smug', t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose: kPose, ease: 'smooth', loop: 'idle_breathe'}]), talk: 0,
    });
  } else if (t < 14.30) {
    // 3.79-14.30: Standing facing camera holding BIG open V-folded newspaper cleanly below chin with both hands reading
    P.push({
      who: 'kid', p: [1.45, 0, -3.55], ry: 0.22, expr: 'grin', face: 'hd:happy_d_face',
      t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose: {armR: [62, -16, 24], armL: [62, 16, -24], head: [14, -4, 4], torso: [4, 0, 0]}, ease: 'smooth', loop: t >= 11.15 ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: 0,
    });
  } else {
    const kx = t >= 52.25 ? 1.85 : 2.15;
    const kz = -4.45;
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
    let lx = -1.62; let lz = -3.40; let lry = 0.08; let walk = 0; let stride = 0; let run = 0;
    let lFace = 'hd:smug'; let lExpr: RobloxP['expr'] = 'grin';
    let lPose: Parameters<typeof evalAnim>[1][number]['pose'] = 'rest';
    if (t < 19.65) {
      // Stands PARALLEL beside bench (ry=0.08 along Z), reaches right arm sideways onto bench speck -> flicks dust -> runs to stall!
      const flick = seg(t, 17.50, 18.45);
      const runTo = seg(t, 18.85, 19.60);
      lx = lerp(-1.62, 0.35, runTo);
      lz = lerp(-3.40, -4.52, runTo);
      lry = runTo > 0.05 && runTo < 0.92 ? 0.85 : (runTo >= 0.92 ? 0.14 : 0.08);
      if (runTo > 0.02 && runTo < 0.96) {
        const loco = locomotion(runTo * 2.25, true, 'run');
        walk = loco.walk; stride = loco.stride; run = loco.run;
      }
      lFace = flick > 0.4 ? 'hd:happy_d_face' : 'hd:smug';
      lPose = runTo > 0.1
        ? {armR: [76, -12, 14], armL: [72, 12, -14], head: [-4, 0, 0]}
        : {torso: [14 * flick, 0, -14 * flick], armR: [40 * flick, 60 * flick, 20 * flick], armL: [14, 10, -10], head: [14 * flick, -26 * flick, 0]};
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
      const ashamed = t < 54.65;
      const swp = seg(t, 54.70, 56.25);
      const waveUp = seg(t, 56.25, 57.10);
      lx = ashamed ? 0.75 : lerp(0.75, -0.55, Math.sin(swp * Math.PI));
      lz = ashamed ? -4.15 : -4.05 + Math.sin(swp * Math.PI * 2) * 0.22;
      lry = ashamed ? -0.22 : 0.16;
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

  // ---------------------------------------------------------------- Hero 3: Little Arjun (dim, hungry, sits ON TOP of perpendicular bench turned toward Nair)
  if (t >= 25.10) {
    let ax = -5.20; let ay = 0; let az = -4.55; let ary = 0.42; let walk = 0; let stride = 0;
    let sit = 0; let sitFix = false; let aLook = 0;
    let aFace = 'hd:big_sad_eyes'; let aExpr: RobloxP['expr'] = 'sad';
    let aPose: Parameters<typeof evalAnim>[1][number]['pose'] = 'rest';
    if (t < 31.10) {
      const u = seg(t, 25.30, 30.80);
      ax = lerp(-5.20, -1.45, u);
      az = lerp(-4.45, -4.55, u);
      ary = lerp(0.55, 0.34, u);
      const loco = locomotion(u * 3.85, u < 0.96, 'walk');
      walk = loco.walk; stride = loco.stride;
      aFace = 'hd:big_sad_eyes'; aExpr = 'sad';
      aPose = {head: [22, 0, 0], torso: [18, 0, 0], armR: [54, -22, 24], armL: [46, 22, -24]};
    } else if (t < 38.90) {
      // Walks to perpendicular bench (-2.04, -3.35), sits cleanly ON TOP (ay=0.20, sitFix=true) turned toward Nair
      const walkBench = seg(t, 34.80, 37.30);
      ax = lerp(-1.45, -2.04, walkBench);
      az = lerp(-4.55, -3.35, walkBench);
      ary = walkBench < 0.90 ? -0.35 : 1.98;
      if (walkBench > 0.02 && walkBench < 0.92) {
        const loco = locomotion(walkBench * 1.45, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      }
      if (walkBench >= 0.92) { ay = 0.20; sit = 1; sitFix = true; aLook = 0.22; }
      aFace = walkBench > 0.65 ? 'hd:friendly_smile' : 'hd:nervous';
      aExpr = walkBench > 0.65 ? 'smile' : 'sad';
      aPose = walkBench >= 0.92
        ? {torso: [4, 18, 0], armR: [42, -14, 18], armL: [36, 14, -18], head: [-4, 16, 4]}
        : {armR: [46, -12, 14], head: [14, 0, 0], torso: [10, 0, 0]};
    } else if (t < 49.15) {
      // Present at 43.80+: seated ON bench turning warmly toward Nair behind Tea Stall telling school story
      ax = -2.04; ay = 0.20; az = -3.35; ary = 1.98; sit = 1; sitFix = true; aLook = 0.25;
      aFace = 'hd:happy_d_face'; aExpr = 'smile';
      aPose = {torso: [4, 22, 0], armR: [58, -18, 22], armL: [42, 16, -18], head: [-4, 18, 4]};
    } else {
      // Steps off bench cheerfully carrying heaped hot golden vada plate!
      const stepOut = seg(t, 49.30, 50.60);
      ax = lerp(-1.92, -1.25, stepOut);
      ay = lerp(0.20, 0, sm01(stepOut * 2));
      az = lerp(-3.35, -4.45, stepOut);
      ary = 0.24;
      if (stepOut > 0.02 && stepOut < 0.95) {
        const loco = locomotion(stepOut * 1.4, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      } else if (stepOut <= 0.02) {
        ay = 0.20; sit = 1; sitFix = true;
      }
      aFace = 'hd:super_happy_joy'; aExpr = 'laugh';
      aPose = {armR: [68, -14, 18], armL: [68, 14, -18], head: [-6, 0, 4]};
    }
    P.push({
      who: 'arjun', p: [ax, ay, az], ry: ary, walk, stride, sit, sitFix, look: aLook,
      expr: aExpr, face: aFace, t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose: aPose, ease: 'smooth', loop: t >= 49.15 ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: 0,
    });
  }

  return P;
}
