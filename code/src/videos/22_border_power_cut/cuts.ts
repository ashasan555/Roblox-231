import {SHOT_REAL, END_REAL} from './timeline';

export const ORDER = [
  'hook_setup', 'intro_powers', 'bully_paati', 'thrown_out',
  'power_crash', 'in_out_test', 'tea_master_truth', 'guilt_apology',
  'border_deal', 'finale_laugh',
] as const;

export type BeatName = typeof ORDER[number];
export type Cut = {name: BeatName; t0: number; t1: number};

export const CUTS: Cut[] = ORDER.map((name, i) => ({
  name,
  t0: SHOT_REAL[name],
  t1: i + 1 < ORDER.length ? SHOT_REAL[ORDER[i + 1]] : END_REAL,
}));

export function cutAt(t: number): Cut {
  for (let i = CUTS.length - 1; i >= 0; i--) if (t >= CUTS[i].t0) return CUTS[i];
  return CUTS[0];
}
