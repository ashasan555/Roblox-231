import {SHOT_REAL, END_REAL} from './timeline';

export const ORDER = [
  'hook_pocket','hook_land','world_husband','kadhir_hungry','parotta_swarm',
  'hero_stone','watchman_lonely','gate_depart','kadhir_fakecry','truth_line',
  'rain_memory','heart_pain','golden_launch','golden_land','aerial_swarm',
  'thatha_joy','kadhir_tease','nose_bonk','comedy_two','outro',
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
