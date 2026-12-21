// 07 CURRENT CUT KNOCK (v6) — powered by engine/chars/anim.ts (roblox-shorts-v3.8 authored keyframe framework):
//   - Snap-eased key poses (+10% overshoot) landing right on spoken cuts
//   - Fast wobble loops (tremble, tremble_torch, knock_beat, laugh, no_head, breathe_panic, creep_sway)
//   - Sequences (flinch_step, jump, sneak)
//   - Dark charcoal 'shadow' horror silhouette (ZERO white bloom!)
//   - Real 3D 'torch' prop mounted inside the hero's hand
//   - ZERO backs-to-camera: every character shot faces front / 3/4 / side-profile toward camera!
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide} from '../../engine/chars/anim';
import {cutAt} from './cuts';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 23.9 + f / 30 / 600, nStoryCars: 0};
}

const sm = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / Math.max(1e-4, b - a)));
  return x * x * (3 - 2 * x);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const EXT_SHOTS = new Set(['hook_wide', 'price_walk', 'price_cu', 'world1_street', 'world2_morn', 'world2_kids', 'world2_slippers', 'empty_wide', 'empty_leo', 'empty_kid']);
export const MORNING_SHOTS = new Set(['world2_morn', 'world2_kids', 'world2_slippers']);
export const KITCHEN_SHOTS = new Set(['planted_ms', 'planted_cu']);
export const DOOR_WORLD: [number, number, number] = [0.52, 0, 6.98];

/** Helper to attach authored keyframe anim + slide/spin cleanly onto a Roblox character */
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
    const kx = lerp(-1.15, -0.45, sm(0, 0.9, u));
    P.push(animChar({who: 'kid', p: [kx, 0, 7.65], ry: 0.35, walk: u * 2.8, stepLen: 0.35, stride: u < 0.88 ? 0.9 : 0, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'peek', ease: 'quick', loop: 'breathe_panic'}]));
    P.push(animChar({who: 'leo', p: [0.35, 0, 7.85], ry: -0.35, expr: 'neutral', t, blink: true},
      t, [{at: c.t0, pose: 'wave', ease: 'quick', loop: 'wave'}]));
    return P;
  }
  if (n === 'hook_door') return P;
  if (n === 'hook_kid') {
    P.push(animChar({who: 'kid', p: [-0.55, 0, 8.1], ry: 0.25, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'point_door', ease: 'snap', loop: 'shake'}]));
    return P;
  }

  // PRICE — dark charcoal faceless shadow!
  if (n === 'price_walk') {
    const gz = lerp(11.15, 10.15, sm(0, 1, u));
    P.push(animChar({who: 'shadow', p: [1.45, 0, gz], ry: Math.PI, walk: u * 2.4, stepLen: 0.5, stride: 0.8, expr: 'blank', t},
      t, [{at: c.t0, pose: 'creep_monster', ease: 'smooth', loop: 'creep_sway'}]));
    return P;
  }
  if (n === 'price_cu') {
    P.push(animChar({who: 'shadow', p: [1.45, 0, 10.1], ry: Math.PI, expr: 'blank', t},
      t, [{at: c.t0, pose: 'loom_shadow', ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }

  // WORLD 1
  if (n === 'world1_street') return P;
  if (n === 'world1_tv') return P;
  if (n === 'world1_fan') return P;

  // WORLD 2 — BRIGHT MORNING! Maya & Sam walk up & react pointing straight at the oversized slippers
  if (n === 'world2_morn') {
    const w = sm(0, 0.75, u);
    P.push(animChar({who: 'maya', p: [lerp(-2.1, -1.35, w), 0, 8.2], ry: 0.65, walk: w * 2.2, stepLen: 0.35, stride: w < 0.95 ? 0.9 : 0, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'peek', ease: 'quick'}]));
    P.push(animChar({who: 'sam', p: [lerp(-2.7, -1.9, w), 0, 8.4], ry: 0.55, walk: w * 2.0, stepLen: 0.35, stride: w < 0.95 ? 0.85 : 0, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'rest', ease: 'quick'}]));
    return P;
  }
  if (n === 'world2_kids') {
    P.push(animChar({who: 'maya', p: [-1.32, 0, 8.25], ry: 0.35, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'head_grab_point', ease: 'snap', loop: 'shake'}]));
    P.push(animChar({who: 'sam', p: [-1.88, 0, 8.38], ry: 0.25, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'hands_on_head', ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  if (n === 'world2_slippers') return P;

  // WORLD 3
  if (n === 'world3_bell' || n === 'world3_door' || n === 'world3_k1' || n === 'world3_k2') return P;
  if (n === 'world3_kid') {
    // FRONT-facing toward door-side camera (ry ≈ Math.PI so face points straight at camera on z = 7.5!)
    P.push(animChar({who: 'kid', p: [-0.35, 0, 9.85], ry: Math.PI - 0.14, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'cover_ears', ease: 'snap', loop: 'tremble'}]));
    return P;
  }

  // RULE
  if (n === 'rule_sign') return P;
  if (n === 'rule_kid') {
    P.push(animChar({who: 'kid', p: [-0.25, 0, 8.75], ry: 0.25, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'stop_both', ease: 'snap', loop: 'no_head'}]));
    return P;
  }

  // ME — Hero holding REAL 3D TORCH prop!
  if (n === 'me_cu') {
    P.push(animChar({who: 'kid', p: [-0.10, 0, 8.95], ry: 0.30, expr: 'worried', held: 'torch', t, blink: true},
      t, [{at: c.t0, pose: 'shine_torch', ease: 'quick', loop: {ch: 'armR', axis: 1, amp: 16, hz: 1.4}}]));
    return P;
  }
  if (n === 'me_table') {
    P.push(animChar({who: 'kid', p: [-0.55, 0, 9.25], ry: 0.42, expr: 'worried', held: 'torch', t, blink: true},
      t, [{at: c.t0, pose: 'shine_down', ease: 'snap', loop: 'breathe_panic'}]));
    return P;
  }
  if (n === 'me_gap') return P;

  // PLANTED (kitchen set handles mom)
  if (n === 'planted_ms' || n === 'planted_cu') return P;

  // ONEDAY
  if (n === 'oneday_storm' || n === 'oneday_fan') return P;
  if (n === 'oneday_jump') {
    // Power cuts suddenly! Both brothers FRONT JUMP recoil in sync!
    P.push(animChar({who: 'kid', p: [-0.22, 0, 9.15], ry: 0.15, expr: 'scared', t, blink: false},
      t, [{at: c.t0, seq: 'jump', loop: 'tremble'}]));
    P.push(animChar({who: 'leo', p: [0.42, 0, 9.18], ry: -0.18, expr: 'wow', t, blink: false},
      t, [{at: c.t0 + 0.05, pose: 'shock', ease: 'snap', loop: 'breathe_panic'}]));
    return P;
  }

  // KNOCK
  if (n === 'knock_dark') {
    P.push(animChar({who: 'kid', p: [-0.28, 0, 8.95], ry: 0.25, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'recoil', ease: 'snap', loop: 'tremble'}]));
    P.push(animChar({who: 'leo', p: [0.48, 0, 8.95], ry: -0.25, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'peek', ease: 'quick'}]));
    return P;
  }
  if (n === 'knock_handle' || n === 'knock_k1') return P;
  if (n === 'knock_kid') {
    P.push(animChar({who: 'kid', p: [-0.32, 0, 8.85], ry: 0.28, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'cover_ears', ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  if (n === 'knock_leo') {
    P.push(animChar({who: 'leo', p: [0.46, 0, 8.65], ry: -0.26, expr: 'grin', t, blink: true},
      t, [{at: c.t0, pose: 'think', ease: 'quick', loop: 'nod'}]));
    return P;
  }

  // DADVOICE — ZERO backs-to-camera! Both brothers face door-side camera (`ry ≈ Math.PI`)!
  if (n === 'dad_crack') return P;
  if (n === 'dad_leo') {
    P.push(animChar({who: 'leo', p: [0.35, 0, lerp(10.05, 9.65, u)], ry: Math.PI - 0.18, walk: u * 2.2, stepLen: 0.30, stride: 0.75, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'wave', ease: 'quick', loop: 'nod'}]));
    return P;
  }
  if (n === 'dad_kid') {
    P.push(animChar({who: 'kid', p: [-0.35, 0, 9.85], ry: Math.PI - 0.22, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'beg_grab', ease: 'snap', loop: 'shake'}]));
    return P;
  }

  // ARGUE — side-profile two-shot (BOTH faces clearly visible!) + MACRO hand reaching latch!
  if (n === 'argue_two') {
    // Leo stands right/forward reaching toward door (-z), kid left/back grabbing his arm begging!
    P.push(animChar({who: 'leo', p: [0.42, 0, lerp(8.75, 8.45, u)], ry: Math.PI + 0.35, walk: u * 1.8, stepLen: 0.28, stride: 0.65, expr: 'grin', t, blink: true},
      t, [{at: c.t0, pose: 'grab_latch', ease: 'quick'}]));
    P.push(animChar({who: 'kid', p: [0.18, 0, 9.12], ry: Math.PI - 0.35, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'beg_grab', ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  if (n === 'argue_latch') {
    // Leo's hand slides straight in toward the brass latch (right side of frame!)
    P.push(animChar({who: 'leo', p: [0.68, 0, lerp(7.85, 7.56, sm(0, 0.85, u))], ry: Math.PI, expr: 'grin', t, blink: true},
      t, [{at: c.t0, pose: 'grab_latch', ease: 'quick', loop: 'jitter'}]));
    return P;
  }
  if (n === 'argue_kid') {
    P.push(animChar({who: 'kid', p: [-0.25, 0, 9.75], ry: Math.PI - 0.14, expr: 'scared', t, blink: false},
      t, [{at: c.t0, pose: 'stop_both', ease: 'snap', loop: 'tremble'}]));
    return P;
  }

  // OPEN — MACRO ECU latch sliding open -> swinging door -> kid FRONT recoil!
  if (n === 'open_latch') {
    // Hand grips & twists the latch bolt right beside the ECU camera!
    P.push(animChar({who: 'leo', p: [0.68, 0, 7.58], ry: Math.PI, expr: 'smile', t, blink: true},
      t, [{at: c.t0, pose: 'grab_latch', ease: 'snap'}]));
    return P;
  }
  if (n === 'open_swing') return P;
  if (n === 'open_kid') {
    P.push(animChar({who: 'kid', p: [-0.32, 0, 9.85], ry: Math.PI - 0.12, expr: 'scared', t, blink: false},
      t, [{at: c.t0, seq: 'knocked_back', loop: 'tremble'}]));
    return P;
  }

  // EMPTY — porch rain wide -> Leo laughing shrugging -> Kid uneasy
  if (n === 'empty_wide') {
    P.push(animChar({who: 'leo', p: [0.25, 0, 7.75], ry: -0.2, expr: 'laugh', t, blink: true},
      t, [{at: c.t0, pose: 'shrug', ease: 'quick', loop: 'laugh'}]));
    P.push(animChar({who: 'kid', p: [-0.65, 0, 7.95], ry: 0.3, expr: 'worried', t, blink: true},
      t, [{at: c.t0, pose: 'peek', ease: 'quick'}]));
    return P;
  }
  if (n === 'empty_leo') {
    P.push(animChar({who: 'leo', p: [0.15, 0, 7.95], ry: -0.15, expr: 'laugh', t, blink: true},
      t, [{at: c.t0, pose: 'laugh_mock', ease: 'snap', loop: 'laugh'}]));
    return P;
  }
  if (n === 'empty_kid') {
    P.push(animChar({who: 'kid', p: [-0.65, 0, 7.95], ry: 0.28, expr: 'worried', held: 'torch', t, blink: true},
      t, [{at: c.t0, pose: 'shine_down', ease: 'quick', loop: 'tremble_torch'}]));
    return P;
  }

  // FOOT — Hero shaking glowing 3D torch!
  if (n === 'foot_hand') {
    P.push(animChar({who: 'kid', p: [-0.15, 0, 8.55], ry: 0.34, expr: 'scared', held: 'torch', t, blink: false},
      t, [{at: c.t0, pose: 'shine_torch', ease: 'snap', loop: 'tremble_torch'}]));
    return P;
  }
  if (n === 'foot_floor' || n === 'twist_slippers' || n === 'twist_trail') return P;

  // TWIST — brothers horror gasp -> dark towering shadow reveal -> blank void face ECU!
  if (n === 'twist_faces') {
    P.push(animChar({who: 'kid', p: [-0.30, 0, 8.75], ry: 0.22, expr: 'scared', held: 'torch', t, blink: false},
      t, [{at: c.t0, pose: 'shock', ease: 'snap', loop: 'tremble'}]));
    P.push(animChar({who: 'leo', p: [0.34, 0, 8.75], ry: -0.22, expr: 'wow', t, blink: false},
      t, [{at: c.t0 + 0.04, pose: 'hands_on_head', ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  if (n === 'twist_reveal') {
    const step = sm(0, 0.9, u);
    P.push(animChar({who: 'kid', p: [-0.36, 0, 8.68], ry: 0.38, expr: 'scared', held: 'torch_red', t, blink: false},
      t, [{at: c.t0, pose: 'recoil', ease: 'snap', loop: 'tremble'}]));
    P.push(animChar({who: 'leo', p: [0.22, 0, 8.52], ry: -0.18, expr: 'wow', t, blink: false},
      t, [{at: c.t0, pose: 'shock', ease: 'snap'}]));
    P.push(animChar({who: 'shadow', p: [lerp(1.18, 0.88, step), 0, lerp(8.18, 7.98, step)], ry: -0.35, expr: 'blank', t},
      t, [{at: c.t0, pose: 'loom_shadow', ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }
  if (n === 'twist_face') {
    P.push(animChar({who: 'shadow', p: [0.88, 0, 8.05], ry: -0.12, expr: 'blank', t},
      t, [{at: c.t0, pose: 'loom_shadow', ease: 'snap', loop: 'creep_sway'}]));
    return P;
  }

  // CALLBACK
  if (n === 'cb_kid') {
    P.push(animChar({who: 'kid', p: [-0.25, 0, 8.95], ry: 0.16, expr: 'scared', held: 'torch_red', t, blink: false},
      t, [{at: c.t0, pose: 'tremble_cower', ease: 'snap', loop: 'tremble'}]));
    return P;
  }
  // cb_shadow
  P.push(animChar({who: 'kid', p: [-0.28, 0, 8.90], ry: 0.22, expr: 'scared', held: 'torch_red', t, blink: false},
    t, [{at: c.t0, pose: 'cover_ears', ease: 'snap', loop: 'tremble'}]));
  P.push(animChar({who: 'shadow', p: [lerp(0.95, 0.65, u), 0, lerp(8.35, 8.05, u)], ry: -0.32, expr: 'blank', t},
    t, [{at: c.t0, pose: 'loom_shadow', ease: 'snap', loop: 'creep_sway'}]));
  return P;
}
