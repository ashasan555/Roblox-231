import {SHOT_REAL, END_REAL} from './timeline';

export const ORDER = [
  'world_courtyard', 'world_red_fire', 'world_blue_wind', 'world_gold_flower',
  'world_myth_statue', 'hero_aravind', 'hero_mocked', 'hero_threat', 'night_dad_vow', 'night_dad_leave',
  'alley_danger', 'alley_freeze', 'alley_door_shut', 'class_test',
  'class_vikram', 'class_crash', 'climax_pendant', 'climax_nillu',
  'climax_halt', 'climax_shame', 'finale_courtyard', 'finale_secret',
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
