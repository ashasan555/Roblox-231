import {SHOT_REAL, END_REAL} from './timeline';

export const ORDER = [
  'world_drone', 'world_red_ecu', 'world_gold_ecu',
  'world_red_fire', 'world_blue_wind', 'world_gold_flower',
  'world_courtyard_high', 'world_statue_arc', 'world_statue_face',
  'hero_doorway', 'hero_mock_bullies', 'hero_mock_walk', 'hero_threat',
  'night_dad_shoulder', 'night_dad_talk1', 'night_son_react', 'night_dad_talk2', 'night_dad_leave',
  'alley_walk_lead', 'alley_sign_creak', 'alley_sign_drop', 'alley_breath_cu', 'alley_boy_reaction', 'alley_freeze_dutch', 'alley_akka_gasp', 'alley_door_slam',
  'class_test', 'class_vikram', 'class_aravind_worried', 'class_taunt_ots', 'class_throw', 'class_crash_pan',
  'climax_ananya_slowmo', 'climax_pendant_grip', 'climax_rise_pullpush', 'climax_nillu',
  'climax_pencil_freeze', 'climax_halt_beam', 'climax_ananya_relief', 'climax_shame',
  'finale_run', 'finale_notebook', 'finale_secret',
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
