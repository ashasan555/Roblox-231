// 08 SQUEAKY LOCKER (v1) — 52 snappy word-synced cuts anchored dynamically to SHOT_REAL!
// Even after auto_voice.py regenerates timeline.ts with real Gemini Charon durations,
// every single cut stays locked onto its exact spoken beat with zero drift.
import {SHOT_REAL as R, END_REAL} from './timeline';

export type CutDef = [number, string];

const BEAT_ORDER = [
  'hook', 'price', 'world1', 'world2', 'world3', 'rule',
  'me', 'planted', 'oneday', 'bullies', 'step', 'monitor',
  'panic', 'idea', 'kick', 'trap', 'twist', 'callback',
] as const;

function bt(beat: typeof BEAT_ORDER[number], frac = 0): number {
  const i = BEAT_ORDER.indexOf(beat);
  const t0 = R[beat] ?? 0;
  const next = i + 1 < BEAT_ORDER.length ? R[BEAT_ORDER[i + 1]] : END_REAL;
  const t1 = Math.max(t0 + 0.4, next ?? END_REAL);
  return Number((t0 + (t1 - t0) * frac).toFixed(3));
}

export const CUTS: CutDef[] = [
  // hook — 3 cuts: storm corridor wide -> red 12:00 bell/clock ECU -> scared hero front CU
  [bt('hook', 0.00), 'hook_wide'],
  [bt('hook', 0.36), 'hook_bell'],
  [bt('hook', 0.72), 'hook_kid'],

  // price — 3 cuts: tall dark shadow stepping out -> chalkboard trap ECU -> shadow void head CU
  [bt('price', 0.00), 'price_walk'],
  [bt('price', 0.42), 'price_board'],
  [bt('price', 0.72), 'price_cu'],

  // world1 — 3 cuts: fluorescent tube flicker -> wall clock flips 12:00 red -> brass bell rings wildly
  [bt('world1', 0.00), 'world1_hall'],
  [bt('world1', 0.38), 'world1_clock'],
  [bt('world1', 0.70), 'world1_bell'],

  // world2 — 3 cuts: BRIGHT GOLDEN MORNING corridor -> classmates shocked -> bully Kavi bag behind chalkboard ECU
  [bt('world2', 0.00), 'world2_morn'],
  [bt('world2', 0.36), 'world2_kids'],
  [bt('world2', 0.66), 'world2_bag'],

  // world3 — 3 cuts: empty silent corridor zoom-out -> dust/locker vents ECU -> hero covering mouth shhh
  [bt('world3', 0.00), 'world3_hall'],
  [bt('world3', 0.42), 'world3_vent'],
  [bt('world3', 0.72), 'world3_kid'],

  // rule — 2 cuts: readable SILENCE chalkboard ECU -> hero shaking head NO
  [bt('rule', 0.00), 'rule_board'],
  [bt('rule', 0.56), 'rule_kid'],

  // me — 3 cuts: hero sheepish CU -> bright yellow squeaky shoes ECU -> classmates laughing pointing
  [bt('me', 0.00), 'me_cu'],
  [bt('me', 0.38), 'me_shoes'],
  [bt('me', 0.72), 'me_mock'],

  // planted — 2 cuts: Watchman uncle MS with torch -> tight serious warning CU (blind monitor hears sound!)
  [bt('planted', 0.00), 'planted_ms'],
  [bt('planted', 0.54), 'planted_cu'],

  // oneday — 3 cuts: Friday night desk/project wide -> clock flips 11:59->12:00 -> bell slam + boys JUMP!
  [bt('oneday', 0.00), 'oneday_night'],
  [bt('oneday', 0.42), 'oneday_clock'],
  [bt('oneday', 0.72), 'oneday_jump'],

  // bullies — 3 cuts: door slams shut -> leo mocking/whispering two-shot -> kid nervous glance at shoes
  [bt('bullies', 0.00), 'bullies_door'],
  [bt('bullies', 0.28), 'bullies_two'],
  [bt('bullies', 0.68), 'bullies_shoes'],

  // step — 3 cuts: hero tiptoeing MS -> heel touches tile macro ECU -> SQUEAK ring burst + hero gasp!
  [bt('step', 0.00), 'step_tiptoe'],
  [bt('step', 0.46), 'step_heel'],
  [bt('step', 0.76), 'step_gasp'],

  // monitor — 3 cuts: classroom door cracks dark -> long shadow silhouette steps out -> shadow blank head CU
  [bt('monitor', 0.00), 'monitor_door'],
  [bt('monitor', 0.38), 'monitor_step'],
  [bt('monitor', 0.72), 'monitor_head'],

  // panic — 3 cuts: brothers frozen statue MS -> shadow head snaps toward shoes -> macro shoe vibrating
  [bt('panic', 0.00), 'panic_freeze'],
  [bt('panic', 0.46), 'panic_turn'],
  [bt('panic', 0.78), 'panic_shoe'],

  // idea — 3 cuts: hero eyes spark lightbulb CU -> glance at empty Locker 12 -> wide open dark locker cavity ECU
  [bt('idea', 0.00), 'idea_cu'],
  [bt('idea', 0.42), 'idea_look'],
  [bt('idea', 0.68), 'idea_locker'],

  // kick — 3 cuts: hero yanks yellow shoe off -> powerful kick pose -> flying shoe arcs into Locker 12 SQUEAK!
  [bt('kick', 0.00), 'kick_unlace'],
  [bt('kick', 0.34), 'kick_swing'],
  [bt('kick', 0.64), 'kick_fly'],

  // trap — 4 cuts: shadow sprints straight into Locker 12 -> hero slams steel door -> MACRO brass padlock snaps -> LOCKED tag!
  [bt('trap', 0.00), 'trap_chase'],
  [bt('trap', 0.30), 'trap_slam'],
  [bt('trap', 0.56), 'trap_latch'],
  [bt('trap', 0.78), 'trap_locked'],

  // twist — 4 cuts: dead silence wide -> Locker 12 bangs from inside -> leo jaw-drop stunned -> hero smirk taps other shoe SQUEAK!
  [bt('twist', 0.00), 'twist_wide'],
  [bt('twist', 0.24), 'twist_bang'],
  [bt('twist', 0.50), 'twist_leo'],
  [bt('twist', 0.74), 'twist_smirk'],

  // callback — 2 cuts: hero cool triumphant CU -> slam zoom past Locker 12 rattling + glowing LOCKED padlock
  [bt('callback', 0.00), 'cb_kid'],
  [bt('callback', 0.56), 'cb_locker'],
];

export function cutAt(t: number): {name: string; t0: number; t1: number; u: number; i: number} {
  let i = 0;
  while (i + 1 < CUTS.length && CUTS[i + 1][0] <= t + 1e-6) i++;
  const t0 = CUTS[i][0];
  const t1 = i + 1 < CUTS.length ? CUTS[i + 1][0] : END_REAL;
  const u = Math.min(1, Math.max(0, (t - t0) / Math.max(1e-4, t1 - t0)));
  return {name: CUTS[i][1], t0, t1, u, i};
}
