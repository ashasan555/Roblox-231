import {SHOT_REAL, END_REAL} from './timeline';

export const ORDER = [
  't01_onion_hook', 't02_water_drops', 't03_sign_reveal', 't04_fake_laugh',
  't05_puppy_boy', 't06_coin_drop',
  't07_kadhir_biryani', 't08_kadhir_scream', 't09_kadhir_fail',
  't10_clinic_est', 't11_kadhir_nudge', 't12_dry_squeeze', 't13_kadhir_ask',
  't14_arjun_confess', 't15_meenu_hear', 't16_meenu_speak',
  't17_arjun_break', 't18_coin_rain',
  't19_kadhir_sniffle', 't20_kadhir_thoosu', 't21_loop_outro',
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
