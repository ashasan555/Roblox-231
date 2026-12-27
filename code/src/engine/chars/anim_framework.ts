/**
 * Reusable Disney-12 + Mute-Proof Visual Acting & Locomotion Framework (`01–16+`).
 * Enforces `walk = dist / stepLen` (forward) and `walk = -(dist / stepLen)` (backward)
 * whenever `active` is true so legs ALWAYS switch cleanly during runs/walks, and supplies
 * multi-phase anticipation -> action snap -> follow-through acting beats so muted viewers
 * immediately read every scare, joke, coward U-turn, press, and throw on frame 1.
 */
import type {AnimKey} from './anim';
import type {RobloxP} from './roblox';

export type LocomotionMode = 'walk' | 'run' | 'sprint' | 'backpedal';

const LOCO_SPEC: Record<LocomotionMode, {stepLen: number; stride: number; run: number; sign: 1 | -1}> = {
  walk:      {stepLen: 0.56, stride: 0.72, run: 0.00, sign: 1},
  run:       {stepLen: 0.52, stride: 0.95, run: 0.55, sign: 1},
  sprint:    {stepLen: 0.48, stride: 1.00, run: 1.00, sign: 1},
  backpedal: {stepLen: 0.50, stride: 0.85, run: 0.35, sign: -1},
};

/** Guaranteed leg-switching locomotion props to spread into `ROBLOX(f)` character specs. */
export function locomotion(
  dist: number,
  active: boolean,
  mode: LocomotionMode = 'run',
  stepLenOverride?: number,
): Pick<RobloxP, 'walk' | 'stepLen' | 'stride' | 'run'> {
  if (!active) return {walk: 0, stepLen: LOCO_SPEC[mode].stepLen, stride: 0, run: 0};
  const s = LOCO_SPEC[mode];
  const stepLen = stepLenOverride ?? s.stepLen;
  return {
    walk: s.sign * (dist / Math.max(0.2, stepLen)),
    stepLen,
    stride: s.stride,
    run: s.run,
  };
}

/** Visually verified high-contrast HD face sets from `HD_FACES_CATALOG.md` (zero goofy smiles on terror). */
export const MUTE_FACES = {
  horrorPeak:    ['hd:crying', 'hd:crybaby', 'hd:d', 'hd:aghast', 'hd:zomg'] as const,
  dreadTense:    ['hd:suspicious', 'hd:nervous', 'hd:sweat_it_out', 'hd:uh_oh'] as const,
  mockSarcastic: ['hd:smug', 'hd:hilarious', 'hd:epic_face'] as const,
  cowardPlead:   ['hd:not_again', 'hd:crying', 'hd:disbelief'] as const,
  angryShout:    ['hd:grr', 'hd:drill_sergeant', 'hd:furious_george_face'] as const,
  foodJoy:       ['hd:yum', 'hd:super_happy_joy', 'hd:happy_d_face'] as const,
  villainCreep:  ['hd:sinister', 'hd:stare', 'hd:evil_skeptic'] as const,
};

/** 3-phase shock beat: 0.14s anticipation crouch -> snap-throw arms + recoil -> `breathe_panic` tremble. */
export function scareBeat(at: number, headYaw = 0, intensity = 1): AnimKey[] {
  return [
    {at, ease: 'quick', drop: 0.14 * intensity, pose: {torso: [14, 0, 0], head: [6, headYaw, 0], armL: [24, 14, 16], armR: [24, 14, 16]}},
    {at: at + 0.14, ease: 'snap', rise: 0.08 * intensity, drop: 0.18 * intensity, pose: {torso: [-4, 0, 0], head: [-10, headYaw, 0], armL: [92, 34, 28], armR: [92, 34, 28]}},
    {at: at + 0.55, ease: 'smooth', drop: 0.14 * intensity, loop: 'breathe_panic', pose: {torso: [10, 0, 0], head: [4, headYaw, 0], armL: [56, 26, 24], armR: [56, 26, 24]}},
  ];
}

/** Vadivelu-style cowardly instant U-turn: drops down hugging chest + nervous peek toward partner/threat. */
export function cowardHideBeat(at: number, peekYaw = 18): AnimKey[] {
  return [
    {at, ease: 'snap', drop: 0.24, pose: {torso: [18, -12, 0], head: [4, peekYaw, 0], armL: [62, -16, 40], armR: [62, -16, 40]}, loop: 'breathe_panic'},
    {at: at + 0.65, ease: 'quick', drop: 0.20, pose: {torso: [14, -8, 0], head: [-2, -peekYaw, 0], armL: [68, -12, 44], armR: [68, -12, 44]}, loop: 'breathe_panic'},
  ];
}

/** Santhanam-style cocky skeptic mock: leans back laughing with pointing gesture. */
export function mockPointBeat(at: number, pointYaw = -12): AnimKey[] {
  return [
    {at, ease: 'quick', pose: {torso: [-2, pointYaw, 0], head: [-10, pointYaw * 0.5, 4], armR: [92, -8, 22], armL: [34, 28, 24]}, loop: 'laugh'},
    {at: at + 0.75, ease: 'smooth', pose: {torso: [4, 0, 0], head: [-6, 0, 2], armR: [68, -14, 28], armL: [24, 20, 20]}, loop: 'laugh'},
  ];
}

/** Explicit mute-proof button press / door knock: wind-up anticipation -> snappy extend -> settle. */
export function pressActionBeat(at: number, arm: 'armR' | 'armL' = 'armR'): AnimKey[] {
  return [
    {at, ease: 'quick', pose: {torso: [6, -6, 0], [arm]: [38, -12, 22]}},
    {at: at + 0.16, ease: 'snap', pose: {torso: [14, -10, 0], head: [2, -8, 0], [arm]: [106, -4, 18]}},
    {at: at + 0.48, ease: 'smooth', pose: {torso: [8, 0, 0], head: [0, 0, 0], [arm]: [44, 16, 20]}},
  ];
}

/** Mute-proof panicked throw (e.g. throwing biryani parcel): wind-back -> snap sling forward -> shield recoil. */
export function throwActionBeat(at: number): AnimKey[] {
  return [
    {at, ease: 'quick', drop: 0.14, pose: {torso: [-8, -18, 0], head: [0, 10, 0], armR: [32, -24, 24], armL: [44, 22, 22]}},
    {at: at + 0.16, ease: 'snap', rise: 0.08, pose: {torso: [20, 14, 0], head: [4, -6, 0], armR: [122, 10, 28], armL: [72, 28, 26]}},
    {at: at + 0.45, ease: 'quick', drop: 0.16, loop: 'breathe_panic', pose: {torso: [10, 0, 0], head: [2, -12, 0], armL: [62, 24, 24], armR: [58, 24, 24]}},
  ];
}

/** Clear threat glance (so muted viewers immediately follow where the character is terrified of). */
export function glanceThreatBeat(at: number, headYaw: number, tremble = true): AnimKey[] {
  return [
    {at, ease: 'snap', drop: tremble ? 0.14 : 0, loop: tremble ? 'breathe_panic' : undefined,
      pose: {torso: [10, headYaw * 0.25, 0], head: [4, headYaw, 0], armL: [36, 20, 20], armR: [36, 20, 20]}},
  ];
}
