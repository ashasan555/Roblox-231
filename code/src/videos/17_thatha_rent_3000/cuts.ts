import {SHOT_REAL, END_REAL} from './timeline';

export const ORDER = [
  'hook', 'world_house', 'switch_look', 'parotta', 'flashback_owner',
  'comedy_back', 'switch_off', 'clue', 'mock_boast', 'ghost_reveal',
  'coward_vibuthi', 'emotion_light', 'emotion_story', 'climax_snap', 'cta',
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
