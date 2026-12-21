// 08 SQUEAKY LOCKER (v1) — Authored keyframe animations powered by engine/chars/anim.ts!
// Custom inline poses: cover_mouth, tiptoe_freeze, yank_shoe, kick_shoe, slam_shut, lock_padlock, smirk_tap.
// ZERO backs-to-camera; hero parked aside on padlock ECUs so the brass lock is 100% unobstructed!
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

export const MORNING_SHOTS = new Set(['world2_morn', 'world2_kids', 'world2_bag']);

// Custom Squeaky Locker keyframe poses
const POSE_COVER_MOUTH: Partial<LimbPose> = {
  snap: true, armL: [132, -18, 92], armR: [132, -18, 92], head: [6, 0, 0], torso: [8, 0, 0], drop: 0.14,
};
const POSE_TIPTOE: Partial<LimbPose> = {
  armL: [32, 34, 48], armR: [32, 34, 48], torso: [14, 0, 0], head: [14, 0, 0], drop: 0.16,
};
const POSE_YANK_SHOE: Partial<LimbPose> = {
  snap: true, armL: [72, -12, 32], armR: [84, -8, 22], torso: [42, 0, 0], head: [26, 0, 0], drop: 0.92, legR: [54, 0], legL: [-12, 0],
};
const POSE_KICK_WIND: Partial<LimbPose> = {
  snap: true, armL: [54, 48, 24], armR: [-28, 42, 22], torso: [-14, 18, 0], head: [-4, 12, 0], legR: [-38, 0], legL: [6, 0],
};
const POSE_KICK_FOLLOW: Partial<LimbPose> = {
  snap: true, armL: [-22, 52, 22], armR: [82, 36, 18], torso: [-16, -24, 0], head: [-2, -18, 0], legR: [84, 0], legL: [-8, 0], rise: 0.18,
};
const POSE_SLAM_DOOR: Partial<LimbPose> = {
  snap: true, armL: [98, 24, 16], armR: [112, 12, 14], torso: [22, -14, 0], head: [6, -10, 0],
};
const POSE_LOCK_SIDE: Partial<LimbPose> = {
  armR: [96, 10, 12], armL: [24, 18, 36], torso: [10, -28, 0], head: [4, -22, 0],
};
const POSE_SMIRK_HOLD: Partial<LimbPose> = {
  snap: true, armR: [112, 18, 32], armL: [-8, 34, 52], torso: [-6, 0, 0], head: [-6, 8, 8],
};
const POSE_STATUE: Partial<LimbPose> = {
  snap: true, armL: [46, 28, 52], armR: [46, 28, 52], torso: [-4, 0, 0], head: [0, 0, 0],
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

  // HOOK
  if (n === 'hook_wide') {
    P.push(animChar({who: 'kid', p: [-0.25, 0, 8.75], ry: 0.12, walk: u * 2.2, stepLen: 0.25, stride: u < 0.7 ? 0.5 : 0, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: POSE_COVER_MOUTH, ease: 'quick', loop: 'breathe_panic'}]));
    return P;
  }
  if (n === 'hook_bell') return P;
  if (n === 'hook_kid') {
    P.push(animChar({who: 'kid', p: [0.0, 0, 8.65], ry: 0.18, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_COVER_MOUTH, ease: 'snap', loop: 'tremble'}]));
    return P;
  }

  // PRICE
  if (n === 'price_walk') {
    const gz = lerp(4.8, 5.95, sm(0, 1, u));
    P.push(animChar({who: 'shadow', p: [0.45, 0, gz], ry: 0.1, walk: u * 2.4, stepLen: 0.5, stride: 0.85, expr: 'blank', t},
      t, [{at: c.t0, pose: 'creep_monster', ease: 'smooth', loop: 'creep_sway'}]));
    return P;
  }
  if (n === 'price_board') return P;
  if (n === 'price_cu') {
    P.push(animChar({who: 'shadow', p: [0.45, 0, 5.85], ry: 0.12, expr: 'blank', t},
      t, [{at: c.t0, pose: 'loom_shadow', ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }

  // WORLD 1
  if (n === 'world1_hall' || n === 'world1_clock' || n === 'world1_bell') return P;

  // WORLD 2 — bright golden morning!
  if (n === 'world2_morn') {
    const w = sm(0, 0.8, u);
    P.push(animChar({who: 'maya', p: [lerp(-1.1, -0.75, w), 0, 8.65], ry: 0.45, walk: w * 2.0, stepLen: 0.35, stride: w < 0.9 ? 0.85 : 0, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'peek', ease: 'quick'}]));
    P.push(animChar({who: 'sam', p: [lerp(-0.4, -0.15, w), 0, 8.78], ry: 0.38, walk: w * 1.9, stepLen: 0.35, stride: w < 0.9 ? 0.8 : 0, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'rest', ease: 'quick'}]));
    return P;
  }
  if (n === 'world2_kids') {
    P.push(animChar({who: 'maya', p: [-0.72, 0, 8.65], ry: 0.32, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'head_grab_point', ease: 'snap', loop: 'shake'}]));
    P.push(animChar({who: 'sam', p: [-0.15, 0, 8.72], ry: 0.24, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'hands_on_head', ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  if (n === 'world2_bag') return P;

  // WORLD 3
  if (n === 'world3_hall' || n === 'world3_vent') return P;
  if (n === 'world3_kid') {
    P.push(animChar({who: 'kid', p: [-0.15, 0, 8.85], ry: 0.18, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_COVER_MOUTH, ease: 'snap', loop: 'breathe_panic'}]));
    return P;
  }

  // RULE
  if (n === 'rule_board') return P;
  if (n === 'rule_kid') {
    P.push(animChar({who: 'kid', p: [0.0, 0, 8.65], ry: 0.15, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'stop_both', ease: 'snap', loop: 'no_head'}]));
    return P;
  }

  // ME
  if (n === 'me_cu') {
    P.push(animChar({who: 'kid', p: [-0.10, 0, 8.75], ry: 0.20, expr: 'sad', t, blink: true},
      t, [{at: c.t0, pose: 'shrug', ease: 'quick', loop: 'sway'}]));
    return P;
  }
  if (n === 'me_shoes') {
    P.push(animChar({who: 'kid', p: [-0.10, 0, 8.75], ry: 0.18, walk: u * 3.0, stepLen: 0.18, stride: 0.45, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'rest', ease: 'quick'}]));
    return P;
  }
  if (n === 'me_mock') {
    P.push(animChar({who: 'leo', p: [0.55, 0, 8.20], ry: -0.30, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'laugh_mock', ease: 'snap', loop: 'laugh'}]));
    P.push(animChar({who: 'maya', p: [-0.12, 0, 8.32], ry: -0.18, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'point_down', ease: 'snap', loop: 'laugh'}]));
    return P;
  }

  // PLANTED — Watchman uncle with 3D glowing torch!
  if (n === 'planted_ms') {
    P.push(animChar({who: 'dad', p: [0.20, 0, 8.10], ry: 0.16, expr: 'worried', held: 'torch', t, blink: true},
      t, [{at: c.t0, pose: 'shine_torch', ease: 'quick', loop: 'nod'}]));
    return P;
  }
  if (n === 'planted_cu') {
    P.push(animChar({who: 'dad', p: [0.20, 0, 8.10], ry: 0.14, expr: 'angry', held: 'torch', t, blink: false},
      t, [{at: c.t0, pose: 'warn_mom', ease: 'snap', loop: 'shake'}]));
    return P;
  }

  // ONEDAY
  if (n === 'oneday_night') {
    const w = sm(0, 0.9, u);
    P.push(animChar({who: 'kid', p: [lerp(-0.45, -0.25, w), 0, 8.55], ry: 0.15, walk: w * 2.2, stepLen: 0.30, stride: w < 0.9 ? 0.75 : 0, expr: 'neutral', t, blink: true},
      t, [{at: c.t0, pose: 'think', ease: 'quick'}]));
    P.push(animChar({who: 'leo', p: [lerp(0.65, 0.45, w), 0, 8.45], ry: -0.15, walk: w * 2.2, stepLen: 0.30, stride: w < 0.9 ? 0.75 : 0, expr: 'neutral', t, blink: true},
      t, [{at: c.t0, pose: 'hands_behind_head', ease: 'quick'}]));
    return P;
  }
  if (n === 'oneday_clock') return P;
  if (n === 'oneday_jump') {
    P.push(animChar({who: 'kid', p: [-0.28, 0, 8.65], ry: 0.18, expr: 'scared', t, blink: false},
      t, [{at: c.t0, seq: 'jump', loop: 'tremble'}]));
    P.push(animChar({who: 'leo', p: [0.46, 0, 8.62], ry: -0.18, expr: 'wow', t, blink: false},
      t, [{at: c.t0 + 0.05, seq: 'jump', loop: 'tremble'}]));
    return P;
  }

  // BULLIES
  if (n === 'bullies_door') return P;
  if (n === 'bullies_two') {
    P.push(animChar({who: 'kid', p: [-0.30, 0, 8.55], ry: 0.32, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'tremble_cower', ease: 'quick', loop: 'tremble'}]));
    P.push(animChar({who: 'leo', p: [0.46, 0, 8.50], ry: -0.35, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'point_down', ease: 'snap', loop: 'shake'}]));
    return P;
  }
  if (n === 'bullies_shoes') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 8.55], ry: 0.22, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'rest', ease: 'quick'}]));
    return P;
  }

  // STEP
  if (n === 'step_tiptoe') {
    const kz = lerp(8.65, 8.20, sm(0, 1, u));
    P.push(animChar({who: 'kid', p: [-0.35, 0, kz], ry: 0.28, walk: u * 2.0, stepLen: 0.16, stride: 0.35, expr: 'worried', t, blink: false},
      t, [{at: c.t0, pose: POSE_TIPTOE, ease: 'smooth'}]));
    return P;
  }
  if (n === 'step_heel') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 8.25], ry: 0.26, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_TIPTOE, ease: 'quick'}]));
    return P;
  }
  if (n === 'step_gasp') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 8.25], ry: 0.22, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'hands_on_head', ease: 'snap', loop: 'tremble'}]));
    return P;
  }

  // MONITOR
  if (n === 'monitor_door') return P;
  if (n === 'monitor_step') {
    const sx = lerp(2.15, 1.05, sm(0, 1, u));
    P.push(animChar({who: 'shadow', p: [sx, 0, 5.55], ry: -0.35, walk: u * 2.4, stepLen: 0.45, stride: 0.75, expr: 'blank', t},
      t, [{at: c.t0, pose: 'creep_monster', ease: 'smooth', loop: 'creep_sway'}]));
    return P;
  }
  if (n === 'monitor_head') {
    P.push(animChar({who: 'shadow', p: [1.05, 0, 5.65], ry: -0.10, expr: 'blank', t},
      t, [{at: c.t0, pose: 'loom_shadow', ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }

  // PANIC
  if (n === 'panic_freeze') {
    P.push(animChar({who: 'kid', p: [-0.28, 0, 8.55], ry: 0.14, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_STATUE, ease: 'snap', loop: 'jitter'}]));
    P.push(animChar({who: 'leo', p: [0.54, 0, 8.55], ry: -0.18, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_STATUE, ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  if (n === 'panic_turn') {
    P.push(animChar({who: 'shadow', p: [0.75, 0, 5.95], ry: 0.25, expr: 'blank', t},
      t, [{at: c.t0, pose: {head: [18, -24, 14], armL: [52, 18, 28], armR: [52, 18, 28], torso: [14, -14, 0]}, ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }
  if (n === 'panic_shoe') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 8.25], ry: 0.22, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: POSE_STATUE, ease: 'quick', loop: 'tremble'}]));
    return P;
  }

  // IDEA
  if (n === 'idea_cu') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 8.25], ry: 0.22, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'think', ease: 'snap'}]));
    return P;
  }
  if (n === 'idea_look') {
    P.push(animChar({who: 'kid', p: [-0.55, 0, 8.10], ry: -1.15, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'point_accuse', ease: 'snap'}]));
    return P;
  }
  if (n === 'idea_locker') return P;

  // KICK
  if (n === 'kick_unlace') {
    P.push(animChar({who: 'kid', p: [-0.45, 0, 8.10], ry: -0.75, expr: 'angry', t, blink: false},
      t, [{at: c.t0, pose: POSE_YANK_SHOE, ease: 'snap'}]));
    return P;
  }
  if (n === 'kick_swing') {
    P.push(animChar({who: 'kid', p: [-0.55, 0, 7.95], ry: -1.25, expr: 'angry', t, blink: false},
      t, [
        {at: c.t0, pose: POSE_KICK_WIND, ease: 'quick'},
        {at: c.t0 + 0.16, pose: POSE_KICK_FOLLOW, ease: 'snap'},
      ]));
    return P;
  }
  if (n === 'kick_fly') {
    P.push(animChar({who: 'kid', p: [-0.45, 0, 8.05], ry: -1.15, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: POSE_KICK_FOLLOW, ease: 'quick'}]));
    return P;
  }

  // TRAP — Hero stands ASIDE on trap_latch / trap_locked so 100% of brass padlock shows!
  if (n === 'trap_chase') {
    const sx = lerp(0.15, -2.05, sm(0, 0.92, u));
    const sz = lerp(6.80, 7.45, sm(0, 0.92, u));
    P.push(animChar({who: 'shadow', p: [sx, 0, sz], ry: -1.45, walk: u * 4.5, stepLen: 0.45, stride: 1.0, expr: 'blank', t},
      t, [{at: c.t0, pose: 'creep_monster', ease: 'snap', loop: 'jitter'}]));
    P.push(animChar({who: 'kid', p: [-0.75, 0, 8.45], ry: -1.10, expr: 'angry', t, blink: false},
      t, [{at: c.t0, pose: 'point_accuse', ease: 'snap'}]));
    return P;
  }
  if (n === 'trap_slam') {
    P.push(animChar({who: 'kid', p: [-1.42, 0, 8.32], ry: -1.25, expr: 'angry', t, blink: false},
      t, [{at: c.t0, pose: POSE_SLAM_DOOR, ease: 'snap'}]));
    // Shadow partially visible inside shrinking door gap before closing
    if (u < 0.42) {
      P.push(animChar({who: 'shadow', p: [-2.32, 0, 7.44], ry: 1.57, expr: 'blank', t},
        t, [{at: c.t0, pose: 'recoil', ease: 'snap', loop: 'jitter'}]));
    }
    return P;
  }
  if (n === 'trap_latch') {
    // Positioned cleanly aside at z=8.45 reaching sideways — ZERO hair/head blocking brass padlock!
    P.push(animChar({who: 'kid', p: [-1.45, 0, 8.45], ry: -1.95, expr: 'smile', t, blink: false},
      t, [{at: c.t0, pose: POSE_LOCK_SIDE, ease: 'snap'}]));
    return P;
  }
  if (n === 'trap_locked') return P;

  // TWIST
  if (n === 'twist_wide') {
    P.push(animChar({who: 'kid', p: [-0.55, 0, 8.45], ry: 0.25, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'hands_on_hips', ease: 'quick'}]));
    P.push(animChar({who: 'leo', p: [0.75, 0, 8.65], ry: -0.25, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'hands_on_head', ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  if (n === 'twist_bang') return P;
  if (n === 'twist_leo') {
    P.push(animChar({who: 'leo', p: [0.75, 0, 8.65], ry: -0.22, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'hands_on_head', ease: 'snap', loop: 'no_head'}]));
    return P;
  }
  if (n === 'twist_smirk') {
    P.push(animChar({who: 'kid', p: [-0.55, 0, 8.45], ry: 0.20, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: POSE_SMIRK_HOLD, ease: 'snap', loop: 'nod'}]));
    return P;
  }

  // CALLBACK
  if (n === 'cb_kid') {
    P.push(animChar({who: 'kid', p: [-0.55, 0, 8.45], ry: 0.18, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'point_accuse', ease: 'snap', loop: 'nod'}]));
    return P;
  }
  return P;
}
