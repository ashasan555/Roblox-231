// 07 CURRENT CUT KNOCK (v6) — 46 snappy word-synced cuts (avg 1.9 s/shot, zero circular imports).
// Shared cleanly by takes.ts, stage.ts, and set.tsx.
import {END_REAL} from './timeline';

export type CutDef = [number, string];

export const CUTS: CutDef[] = [
  // hook (0.00 - 3.57)
  [0.00,  'hook_wide'],
  [1.60,  'hook_door'],
  [2.52,  'hook_kid'],
  // price (3.57 - 6.64)
  [3.57,  'price_walk'],
  [5.08,  'price_cu'],
  // world1 (6.64 - 11.13)
  [6.64,  'world1_street'],
  [8.60,  'world1_tv'],
  [9.69,  'world1_fan'],
  // world2 (11.13 - 16.02) — BRIGHT MORNING!
  [11.13, 'world2_morn'],
  [13.19, 'world2_kids'],
  [14.09, 'world2_slippers'],
  // world3 (16.02 - 22.00)
  [16.02, 'world3_bell'],
  [18.35, 'world3_door'],
  [20.36, 'world3_k1'],
  [20.85, 'world3_k2'],
  [21.33, 'world3_kid'],
  // rule (22.00 - 26.12)
  [22.00, 'rule_sign'],
  [24.75, 'rule_kid'],
  // me (26.12 - 31.31)
  [26.12, 'me_cu'],
  [28.07, 'me_table'],
  [29.88, 'me_gap'],
  // planted (31.31 - 36.45)
  [31.31, 'planted_ms'],
  [34.76, 'planted_cu'],
  // oneday (36.45 - 41.33)
  [36.45, 'oneday_storm'],
  [38.40, 'oneday_jump'],
  [39.77, 'oneday_fan'],
  // knock (41.33 - 47.59)
  [41.33, 'knock_dark'],
  [44.19, 'knock_handle'],
  [45.34, 'knock_k1'],
  [46.03, 'knock_kid'],
  [46.71, 'knock_leo'],
  // dadvoice (47.59 - 53.23)
  [47.59, 'dad_crack'],
  [50.28, 'dad_leo'],
  [51.86, 'dad_kid'],
  // argue (53.23 - 58.43)
  [53.23, 'argue_two'],
  [54.17, 'argue_latch'],
  [55.51, 'argue_kid'],
  // open (58.43 - 62.76)
  [58.43, 'open_latch'],
  [60.43, 'open_swing'],
  [61.74, 'open_kid'],
  // empty (62.76 - 69.62)
  [62.76, 'empty_wide'],
  [65.81, 'empty_leo'],
  [67.85, 'empty_kid'],
  // foot (69.62 - 73.98)
  [69.62, 'foot_hand'],
  [71.45, 'foot_floor'],
  // twist (73.98 - 83.49)
  [73.98, 'twist_slippers'],
  [75.94, 'twist_trail'],
  [77.74, 'twist_faces'],
  [79.79, 'twist_reveal'],
  [81.34, 'twist_face'],
  // callback (83.49 - 88.58)
  [83.49, 'cb_kid'],
  [86.18, 'cb_shadow'],
];

export function cutAt(t: number): {name: string; t0: number; t1: number; u: number; i: number} {
  let i = 0;
  while (i + 1 < CUTS.length && CUTS[i + 1][0] <= t + 1e-6) i++;
  const t0 = CUTS[i][0];
  const t1 = i + 1 < CUTS.length ? CUTS[i + 1][0] : END_REAL;
  const u = Math.min(1, Math.max(0, (t - t0) / Math.max(1e-4, t1 - t0)));
  return {name: CUTS[i][1], t0, t1, u, i};
}
