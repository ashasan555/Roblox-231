import {SHOT_REAL, END_REAL} from './timeline';

export const ORDER = [
  't01_onion_hook', 't02_tear_proof', 't03_fake_water',
  't04_puppy_boy', 't05_coin_drop',
  't06_kadhir_biryani', 't07_kadhir_scream', 't08_kadhir_fail',
  't09_clinic_est', 't10_ots_nudge', 't11_dry_squeeze', 't12_kadhir_ask',
  't13_arjun_confess', 't14_meenu_listen', 't15_arjun_eye',
  't16_meenu_cheek', 't17_meenu_comfort',
  't18_sibling_hug', 't19_coin_rain',
  't20_kadhir_sniffle', 't21_kadhir_thoosu', 't22_town_loop',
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
