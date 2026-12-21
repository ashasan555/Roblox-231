// 09 MIDNIGHT DOSA (v1) — Authored keyframe animations via engine/chars/anim.ts!
// Custom kitchen comedy-horror poses: flip_dosa, elbow_bump, cover_eyes, chef_wave, tiptoe_sneak.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide, type LimbPose} from '../../engine/chars/anim';
import {cutAt} from './cuts';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 23.98 + f / 30 / 600, nStoryCars: 0};
}

const sm = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / Math.max(1e-4, b - a)));
  return x * x * (3 - 2 * x);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const MORNING_SHOTS = new Set(['world2_morn', 'world2_kids', 'world2_bowl']);
export const LIGHTS_ON_SHOTS = new Set([
  'world2_morn', 'world2_kids', 'world2_bowl', 'planted_mom', 'planted_cu',
  'click_tube', 'click_eyes', 'twist_karandi', 'twist_apron', 'twist_flip', 'twist_kid',
  'note_slide', 'note_dosa', 'note_clue', 'q_kid', 'q_chef', 'q_dosa',
  'share_both', 'share_fridge', 'share_clue', 'cta_kid', 'cta_sign',
]);

const POSE_COVER_EYES: Partial<LimbPose> = {
  snap: true, armL: [148, -14, 92], armR: [148, -14, 92], head: [10, 0, 0], torso: [-8, 0, 0],
};
const POSE_ELBOW_BUMP: Partial<LimbPose> = {
  snap: true, armL: [54, 62, 108], armR: [62, 34, 48], torso: [-10, -28, 8], head: [-8, -22, 0],
};
const POSE_CHEF_FLIP: Partial<LimbPose> = {
  snap: true, armR: [104, 14, 24], armL: [34, 18, 42], torso: [12, -10, 0], head: [16, 0, 6],
};
const POSE_CHEF_NOD: Partial<LimbPose> = {
  armR: [84, 20, 32], armL: [18, 18, 28], torso: [8, 0, 0], head: [6, 0, 0],
};
const POSE_TIPTOE: Partial<LimbPose> = {
  armL: [36, 28, 52], armR: [36, 28, 52], torso: [14, 0, 0], head: [12, 0, 0], drop: 0.14,
};

function animChar(
  base: Omit<RobloxP, 'anim'>,
  t: number,
  keys: Parameters<typeof evalAnim>[1],
): RobloxP {
  const walking = (base.stride ?? 0) > 0.08;
  const ev = evalAnim(t, keys, {walking, sitting: !!base.sit});
  const p = applySlide(base.p, base.ry, ev.slideWorld);
  return {...base, p, ry: base.ry + ev.spinRad, anim: ev.anim};
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const P: RobloxP[] = [];

  if (n === 'hook_wide') {
    P.push(animChar({who: 'kid', p: [0.0, 0, 8.65], ry: 0.12, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'peek', ease: 'quick', loop: 'breathe_panic'}]));
    return P;
  }
  if (n === 'hook_kid') {
    P.push(animChar({who: 'kid', p: [0.0, 0, 8.65], ry: 0.18, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'stop_both', ease: 'snap', loop: 'no_head'}]));
    return P;
  }

  // price
  if (n === 'price_shadow') {
    P.push(animChar({who: 'shadow', p: [-0.25, 0, 4.10], ry: 0.10, expr: 'blank', t},
      t, [{at: c.t0, pose: 'loom_shadow', ease: 'smooth', loop: 'creep_sway'}]));
    return P;
  }
  if (n === 'price_head') {
    P.push(animChar({who: 'shadow', p: [-0.25, 0, 4.10], ry: 0.06, expr: 'blank', t},
      t, [{at: c.t0, pose: 'loom_shadow', ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }

  // world2 bright morning
  if (n === 'world2_morn' || n === 'world2_kids') {
    P.push(animChar({who: 'kid', p: [-0.20, 0, 8.55], ry: 0.22, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'hands_on_head', ease: 'snap', loop: 'tremble'}]));
    P.push(animChar({who: 'leo', p: [0.52, 0, 8.52], ry: -0.22, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'head_grab_point', ease: 'snap', loop: 'shake'}]));
    return P;
  }

  // me
  if (n === 'me_cu') {
    P.push(animChar({who: 'kid', p: [-0.10, 0, 8.75], ry: 0.18, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'shrug', ease: 'quick', loop: 'sway'}]));
    return P;
  }
  if (n === 'me_sneak') {
    const kz = lerp(8.55, 7.80, sm(0, 1, u));
    P.push(animChar({who: 'kid', p: [-0.35, 0, kz], ry: 0.25, walk: u * 2.2, stepLen: 0.22, stride: 0.55, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: POSE_TIPTOE, ease: 'smooth'}]));
    return P;
  }

  // planted (Amma warning!)
  if (n === 'planted_mom') {
    P.push(animChar({who: 'mom', p: [0.15, 0, 8.10], ry: 0.14, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'warn_mom', ease: 'quick', loop: 'nod'}]));
    return P;
  }
  if (n === 'planted_cu') {
    P.push(animChar({who: 'mom', p: [0.15, 0, 8.10], ry: 0.12, expr: 'angry', t, blink: false},
      t, [{at: c.t0, pose: 'warn_mom', ease: 'snap', loop: 'no_head'}]));
    return P;
  }

  // creep
  if (n === 'creep_tiptoe') {
    const kz = lerp(8.30, 7.65, sm(0, 1, u));
    P.push(animChar({who: 'kid', p: [-0.35, 0, kz], ry: 0.22, walk: u * 1.8, stepLen: 0.18, stride: 0.4, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_TIPTOE, ease: 'smooth'}]));
    return P;
  }
  if (n === 'creep_kid' || n === 'sound_kid') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 7.75], ry: 0.20, expr: n === 'sound_kid' ? 'wow' : 'scared', t, blink: false},
      t, [{at: c.t0, pose: n === 'sound_kid' ? 'think' : 'tremble_cower', ease: 'snap', loop: 'breathe_panic'}]));
    return P;
  }

  // shadow horror peak
  if (n === 'shadow_loom' || n === 'shadow_head') {
    P.push(animChar({who: 'shadow', p: [-0.25, 0, 4.10], ry: 0.10, expr: 'blank', t},
      t, [{at: c.t0, pose: 'creep_monster', ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }
  if (n === 'shadow_blade') {
    P.push(animChar({who: 'shadow', p: [-0.25, 0, 4.10], ry: 0.14, expr: 'blank', t},
      t, [{at: c.t0, pose: POSE_CHEF_FLIP, ease: 'snap'}]));
    return P;
  }

  // panic + elbow bump!
  if (n === 'panic_legs') {
    P.push(animChar({who: 'kid', p: [-1.25, 0, 7.65], ry: 0.28, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'tremble_cower', ease: 'snap', loop: 'jitter'}]));
    return P;
  }
  if (n === 'panic_turn') {
    P.push(animChar({who: 'kid', p: [-1.35, 0, 7.65], ry: -0.95, expr: 'scared', t, blink: false},
      t, [{at: c.t0, seq: 'flinch_step', loop: 'tremble'}]));
    return P;
  }
  if (n === 'panic_elbow') {
    P.push(animChar({who: 'kid', p: [-1.85, 0, 7.65], ry: -1.45, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: POSE_ELBOW_BUMP, ease: 'snap'}]));
    return P;
  }
  if (n === 'click_eyes') {
    P.push(animChar({who: 'kid', p: [-1.25, 0, 7.65], ry: 0.62, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_COVER_EYES, ease: 'snap', loop: 'tremble'}]));
    return P;
  }

  // twist! — friendly apron chef shadow flipping crispy golden dosa!!
  if (n === 'twist_karandi' || n === 'twist_apron' || n === 'twist_flip') {
    P.push(animChar({who: 'shadow', p: [-0.25, 0, 4.10], ry: 0.08, expr: 'blank', t},
      t, [{at: c.t0, pose: POSE_CHEF_FLIP, ease: 'snap', loop: 'shake'}]));
    return P;
  }
  if (n === 'twist_kid') {
    P.push(animChar({who: 'kid', p: [-0.25, 0, 7.40], ry: 0.16, expr: 'wow', t, blink: true},
      t, [{at: c.t0, pose: 'arms_up', ease: 'snap', loop: 'laugh'}]));
    return P;
  }

  // question / share / cta
  if (n === 'q_kid') {
    P.push(animChar({who: 'kid', p: [-0.25, 0, 7.40], ry: 0.16, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'shrug', ease: 'snap', loop: 'sway'}]));
    return P;
  }
  if (n === 'q_chef') {
    P.push(animChar({who: 'shadow', p: [-0.25, 0, 4.10], ry: 0.08, expr: 'blank', t},
      t, [{at: c.t0, pose: POSE_CHEF_NOD, ease: 'quick', loop: 'nod'}]));
    return P;
  }
  if (n === 'share_both') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 6.95], ry: 0.18, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'wave', ease: 'snap', loop: 'wave'}]));
    P.push(animChar({who: 'shadow', p: [0.25, 0, 4.15], ry: 0.08, expr: 'blank', t},
      t, [{at: c.t0, pose: POSE_CHEF_NOD, ease: 'quick', loop: 'nod'}]));
    return P;
  }
  if (n === 'cta_kid') {
    P.push(animChar({who: 'kid', p: [-0.25, 0, 7.40], ry: 0.14, expr: 'laugh', t, blink: true},
      t, [{at: c.t0, pose: 'point_accuse', ease: 'snap', loop: 'nod'}]));
    return P;
  }
  return P;
}
