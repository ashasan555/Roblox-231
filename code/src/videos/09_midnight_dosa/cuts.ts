// 09 MIDNIGHT DOSA (v1) — 52 snappy word-synced cuts anchored dynamically to SHOT_REAL!
// Zero drift even after auto_voice.py replaces timeline.ts with real Gemini Charon timestamps.
import {SHOT_REAL as R, END_REAL} from './timeline';

export type CutDef = [number, string];

const BEAT_ORDER = [
  'hook', 'price', 'world1', 'world2', 'world3', 'me',
  'planted', 'oneday', 'creep', 'sound', 'shadow', 'panic',
  'click', 'twist', 'note', 'question', 'share', 'cta',
] as const;

function bt(beat: typeof BEAT_ORDER[number], frac = 0): number {
  const i = BEAT_ORDER.indexOf(beat);
  const t0 = R[beat] ?? 0;
  const next = i + 1 < BEAT_ORDER.length ? R[BEAT_ORDER[i + 1]] : END_REAL;
  const t1 = Math.max(t0 + 0.4, next ?? END_REAL);
  return Number((t0 + (t1 - t0) * frac).toFixed(3));
}

export const CUTS: CutDef[] = [
  // hook (3)
  [bt('hook', 0.00), 'hook_wide'],
  [bt('hook', 0.36), 'hook_pots'],
  [bt('hook', 0.72), 'hook_kid'],
  // price (3)
  [bt('price', 0.00), 'price_stove'],
  [bt('price', 0.40), 'price_shadow'],
  [bt('price', 0.72), 'price_head'],
  // world1 (3)
  [bt('world1', 0.00), 'world1_fridge'],
  [bt('world1', 0.36), 'world1_pots'],
  [bt('world1', 0.70), 'world1_flame'],
  // world2 (3) — BRIGHT GOLDEN MORNING!
  [bt('world2', 0.00), 'world2_morn'],
  [bt('world2', 0.36), 'world2_kids'],
  [bt('world2', 0.68), 'world2_bowl'],
  // world3 (2)
  [bt('world3', 0.00), 'world3_note'],
  [bt('world3', 0.54), 'world3_switch'],
  // me (3)
  [bt('me', 0.00), 'me_cu'],
  [bt('me', 0.38), 'me_pickle'],
  [bt('me', 0.70), 'me_sneak'],
  // planted (2)
  [bt('planted', 0.00), 'planted_mom'],
  [bt('planted', 0.54), 'planted_cu'],
  // oneday (3)
  [bt('oneday', 0.00), 'oneday_clock'],
  [bt('oneday', 0.38), 'oneday_dark'],
  [bt('oneday', 0.72), 'oneday_pots'],
  // creep (3)
  [bt('creep', 0.00), 'creep_tiptoe'],
  [bt('creep', 0.42), 'creep_fridge'],
  [bt('creep', 0.74), 'creep_kid'],
  // sound (3)
  [bt('sound', 0.00), 'sound_flame'],
  [bt('sound', 0.42), 'sound_tawa'],
  [bt('sound', 0.74), 'sound_kid'],
  // shadow (3)
  [bt('shadow', 0.00), 'shadow_loom'],
  [bt('shadow', 0.42), 'shadow_head'],
  [bt('shadow', 0.74), 'shadow_blade'],
  // panic (3)
  [bt('panic', 0.00), 'panic_legs'],
  [bt('panic', 0.36), 'panic_turn'],
  [bt('panic', 0.70), 'panic_elbow'],
  // click (3)
  [bt('click', 0.00), 'click_switch'],
  [bt('click', 0.34), 'click_tube'],
  [bt('click', 0.68), 'click_eyes'],
  // twist (4) — HILARIOUS APRON SHADOW + DOSA FLIP!
  [bt('twist', 0.00), 'twist_karandi'],
  [bt('twist', 0.28), 'twist_apron'],
  [bt('twist', 0.56), 'twist_flip'],
  [bt('twist', 0.80), 'twist_kid'],
  // note (3)
  [bt('note', 0.00), 'note_slide'],
  [bt('note', 0.38), 'note_dosa'],
  [bt('note', 0.72), 'note_clue'],
  // question (3)
  [bt('question', 0.00), 'q_kid'],
  [bt('question', 0.38), 'q_chef'],
  [bt('question', 0.72), 'q_dosa'],
  // share (3)
  [bt('share', 0.00), 'share_both'],
  [bt('share', 0.38), 'share_fridge'],
  [bt('share', 0.72), 'share_clue'],
  // cta (2)
  [bt('cta', 0.00), 'cta_kid'],
  [bt('cta', 0.52), 'cta_sign'],
];

export function cutAt(t: number): {name: string; t0: number; t1: number; u: number; i: number} {
  let i = 0;
  while (i + 1 < CUTS.length && CUTS[i + 1][0] <= t + 1e-6) i++;
  const t0 = CUTS[i][0];
  const t1 = i + 1 < CUTS.length ? CUTS[i + 1][0] : END_REAL;
  const u = Math.min(1, Math.max(0, (t - t0) / Math.max(1e-4, t1 - t0)));
  return {name: CUTS[i][1], t0, t1, u, i};
}
