// ENGINE chars/anim: Authored keyframe animation framework ported from roblox-shorts-v3.8 (anim.js + act.js).
// Designed for snappy Roblox story shorts:
//   - One crisp key pose per beat, landing right on the stressed word (±0.05 s)
//   - Mood-driven easing: snap (0.10 s + 10% overshoot), quick (0.20 s), smooth (0.45 s), cut (0 s)
//   - Whole-body keys: rise (jumps/hops), drop (crouch/kneel), slide [right, fwd] (recoil/lunge), tilt [fwd, side], spin
//   - Fast wobble loops on held poses (tremble, shake, wave, nod, laugh, jitter, sway, breathe_panic)
//   - Multi-step sequences (jump, knocked_back, turn_around, look_back, sneak, door_knock, flinch_step)
// Angles are degrees: arm/leg = [forward, out, elbow?]; head/torso = [nodOrLean (+down/+fwd), turn (+left), tilt (+left)].

const D = (d: number) => (d * Math.PI) / 180;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export type PoseEase = 'snap' | 'quick' | 'smooth' | 'cut';
export type V2 = [number, number];
export type V3 = [number, number, number];
export type ArmSpec = [number, number] | [number, number, number]; // [fwd, out, elbow?]
export type LimbPose = {
  armL?: ArmSpec;
  armR?: ArmSpec;
  legL?: V2;
  legR?: V2;
  head?: V3;
  torso?: V3;
  rise?: number;   // studs up (+y)
  drop?: number;   // studs down (-y)
  slide?: V2;      // [right (-x), forward (+z)] studs in character frame
  tilt?: V2;       // [forward, side] deg whole body
  spin?: number;   // deg whole-body yaw turn
  snap?: boolean;
};

export type AnimLoop = {
  ch: 'armL' | 'armR' | 'legL' | 'legR' | 'head' | 'torso';
  axis: 0 | 1 | 2;
  amp: number; // degrees
  hz: number;
  head?: boolean;
};

export type AnimKey = {
  at: number;            // absolute video time (s) when this key triggers
  pose?: string | Partial<LimbPose>;
  seq?: string;
  ease?: PoseEase;
  intensity?: number;
  mirror?: boolean;
  loop?: string | AnimLoop | null;
  rise?: number;
  drop?: number;
  slide?: V2;
  tilt?: V2;
  spin?: number;
};

/** Final evaluated pose passed into <Roblox c={{..., anim}} /> */
export type AnimFrame = {
  armL?: V3;   // rad: [flex, abd, elbow]
  armR?: V3;   // rad: [flex, abd, elbow]
  legL?: V2;   // rad: [thighFwd, out]
  legR?: V2;   // rad: [thighFwd, out]
  head?: V3;   // rad: [nod, turn, tilt]
  torso?: V3;  // rad: [lean, turn, tilt]
  rise: number; // studs
  drop: number; // studs
  tilt: V2;     // rad: [fwd, side]
  keepLegs: boolean;
  k: number;    // 0..1 blend weight
};

export const REST: Required<Pick<LimbPose, 'armL' | 'armR' | 'legL' | 'legR' | 'head' | 'torso'>> = {
  armL: [0, 5, 10],
  armR: [0, 5, 10],
  legL: [0, 0],
  legR: [0, 0],
  head: [0, 0, 0],
  torso: [0, 0, 0],
};

const CHANNELS = ['armL', 'armR', 'legL', 'legR', 'head', 'torso'] as const;

export const GESTURES: Record<string, Partial<LimbPose>> = {
  // Hook & panic / shock
  bro_hook:        {snap: true, armL: [120, 48, 25], armR: [120, 48, 25], torso: [10, 0, 0]},
  tada:            {snap: true, armL: [70, 58, 18], armR: [70, 58, 18]},
  arms_up:         {snap: true, armL: [150, 28, 16], armR: [150, 28, 16], head: [-10, 0, 0], torso: [-4, 0, 0]},
  shock:           {snap: true, armL: [76, 56, 36], armR: [76, 56, 36], head: [-10, 0, 0], torso: [-10, 0, 0]},
  recoil:          {snap: true, armL: [62, 42, 48], armR: [62, 42, 48], head: [-12, 0, 0], torso: [-16, 0, 0], slide: [0, -0.5]},
  hands_on_head:   {snap: true, armL: [160, 22, 58], armR: [160, 22, 58], head: [14, 0, 0]},
  cover_ears:      {snap: true, armL: [148, 16, 85], armR: [148, 16, 85], head: [12, 0, 0], torso: [8, 0, 0]},
  head_grab_point: {snap: true, armR: [150, -14, 65], armL: [88, 34, 10]},
  tremble_cower:   {snap: true, armL: [84, -18, 86], armR: [84, -18, 86], head: [8, 0, 0], torso: [12, 0, 0], drop: 0.25},
  // Authority / anger / warning
  arms_crossed:    {armL: [72, -46, 85], armR: [72, -46, 85], head: [8, -14, 6]},
  point_accuse:    {snap: true, armR: [92, 10, 8], armL: [16, 12, 22], head: [4, 8, 0], torso: [6, -6, 0]},
  point_down:      {snap: true, armR: [54, 12, 10], armL: [10, 14, 20], head: [20, 0, 0], torso: [10, 0, 0]},
  point_door:      {snap: true, armR: [102, 22, 8], armL: [18, 18, 22], head: [-2, -16, 0], torso: [6, -12, 0]},
  warn_mom:        {snap: true, armR: [74, 8, 52], armL: [40, 10, 62], head: [8, 0, 0], torso: [8, 0, 0]},
  rant_fist:       {snap: true, armR: [145, 45, 55], armL: [68, -36, 65], head: [-5, 0, 10]},
  hands_on_hips:   {armL: [-8, 38, 60], armR: [-8, 38, 60], head: [-4, 0, 0]},
  stop_both:       {snap: true, armL: [95, 22, 12], armR: [95, 22, 12], torso: [12, 0, 0], head: [-4, 0, 0]},
  beg_grab:        {snap: true, armL: [102, -6, 18], armR: [96, 8, 18], torso: [16, 0, 0], head: [-6, 0, 0]},
  // Relaxed / cocky / sad
  hands_behind_head: {armL: [165, 32, 70], armR: [165, 32, 70], head: [-5, 0, 10]},
  slump:           {armL: [14, 32, 18], armR: [14, 32, 18], head: [24, 0, 0], torso: [12, 0, 0]},
  shrug:           {armL: [26, 48, 42], armR: [26, 48, 42], head: [-4, 0, 12], torso: [-2, 0, 0]},
  facepalm:        {armR: [152, -24, 72], head: [18, 0, 0]},
  think:           {armR: [125, -28, 72], armL: [54, -32, 55], head: [-6, 0, 10]},
  wave:            {armR: [152, 28, 32]},
  laugh_mock:      {snap: true, armL: [24, 24, 52], armR: [24, 24, 52], head: [-14, 0, 6], torso: [-10, 0, 0]},
  // Horror / door / torch actions
  knock:           {snap: true, armR: [102, 4, 35], armL: [14, 10, 18], torso: [8, -6, 0], head: [2, 0, 0]},
  grab_latch:      {armR: [92, 6, 18], armL: [18, 16, 28], torso: [12, -8, 0], head: [6, 0, 0]},
  pull_open:       {snap: true, armR: [80, 34, 48], armL: [18, 18, 22], torso: [-8, 18, 0], slide: [0.3, -0.35]},
  shine_torch:     {armR: [88, 6, 18], armL: [28, 18, 48], torso: [8, 0, 0], head: [6, 0, 0]},
  shine_down:      {armR: [54, 4, 16], armL: [34, 14, 58], torso: [18, 0, 0], head: [28, 0, 0], drop: 0.35},
  shine_up:        {snap: true, armR: [118, 8, 14], armL: [42, 26, 62], torso: [-8, 0, 0], head: [-20, 0, 0]},
  peek:            {armL: [42, 22, 40], armR: [42, 22, 40], torso: [14, 0, 10], head: [0, 18, 10]},
  creep_monster:   {armL: [62, 16, 36], armR: [62, 16, 36], torso: [16, 0, 0], head: [14, 0, -6]},
  loom_shadow:     {armL: [36, 26, 28], armR: [36, 26, 28], torso: [22, 0, 0], head: [20, 0, 8]},
  reach_down:      {armR: [76, 4, 14], torso: [42, 0, 0], head: [18, 0, 0]},
  kneel:           {armL: [52, 8, 28], armR: [52, 8, 28], torso: [26, 0, 0], legL: [80, 0], legR: [-20, 0], drop: 1.0},
  rest:            {...REST},
};

export const LOOPS: Record<string, AnimLoop> = {
  shake:          {ch: 'armR', axis: 0, amp: 10, hz: 5.5},
  tremble:        {ch: 'torso', axis: 2, amp: 4.5, hz: 10, head: true},
  tremble_torch:  {ch: 'armR', axis: 1, amp: 5, hz: 11, head: false},
  sway:           {ch: 'torso', axis: 2, amp: 8, hz: 1.6, head: true},
  jitter:         {ch: 'torso', axis: 0, amp: 5, hz: 6.5},
  wave:           {ch: 'armR', axis: 1, amp: 24, hz: 3.2},
  nod:            {ch: 'head', axis: 0, amp: 10, hz: 3.2},
  no_head:        {ch: 'head', axis: 1, amp: 22, hz: 3.8},
  laugh:          {ch: 'torso', axis: 0, amp: 6, hz: 5.2, head: true},
  knock_beat:     {ch: 'armR', axis: 0, amp: 24, hz: 3.6},
  breathe_panic:  {ch: 'torso', axis: 0, amp: 3.5, hz: 2.8, head: true},
  creep_sway:     {ch: 'torso', axis: 2, amp: 5, hz: 0.9, head: true},
};

type SeqStep = Partial<AnimKey> & {t: number};
export const SEQUENCES: Record<string, SeqStep[]> = {
  jump: [
    {t: 0, drop: 0.45, pose: {armL: [-18, 12, 22], armR: [-18, 12, 22]}, ease: 'quick'},
    {t: 0.14, drop: 0, rise: 2.2, pose: {armL: [152, 28, 16], armR: [152, 28, 16], legL: [26, 0], legR: [12, 0]}, ease: 'snap'},
    {t: 0.44, rise: 0, pose: {armL: [50, 32, 36], armR: [50, 32, 36], legL: [0, 0], legR: [0, 0]}, ease: 'quick'},
  ],
  knocked_back: [
    {t: 0, slide: [0, -1.6], tilt: [-14, 0], pose: {armL: [68, 46, 36], armR: [68, 46, 36], head: [-14, 0, 0]}, ease: 'snap'},
    {t: 0.34, slide: [0, -0.7], tilt: [-5, 0], ease: 'smooth'},
  ],
  flinch_step: [
    {t: 0, slide: [0, -0.55], tilt: [-9, 0], pose: 'recoil', ease: 'snap'},
    {t: 0.28, slide: [0, -0.25], tilt: [-3, 0], pose: 'tremble_cower', ease: 'quick'},
  ],
  turn_around: [
    {t: 0, pose: {head: [0, 62, 0], torso: [0, 24, 0]}, ease: 'quick'},
    {t: 0.18, spin: 180, pose: {head: [0, 0, 0], torso: [0, 0, 0]}, ease: 'quick'},
  ],
  look_back: [
    {t: 0, pose: {head: [0, 68, 0], torso: [0, 32, 0], armL: [24, 24, 30]}, ease: 'quick'},
  ],
  sneak: [
    {t: 0, drop: 0.3, pose: {armL: [34, 14, 48], armR: [34, 14, 48], torso: [16, 0, 0], head: [-10, 0, 0]}, ease: 'smooth'},
  ],
};

/** Mood-driven ease timings: snap carries 10% overshoot, nothing feels mushy */
const EASES: Record<PoseEase, [number, number]> = {
  snap:   [0.10, 0.10],
  quick:  [0.20, 0.00],
  smooth: [0.45, 0.00],
  cut:    [0.00, 0.00],
};

const curve = (e: PoseEase, x: number) => {
  if (x >= 1) return 1;
  if (e === 'cut') return 1;
  if (e === 'smooth') return 0.5 - 0.5 * Math.cos(Math.PI * x);
  const o = EASES[e][1];
  const k = 1 - Math.pow(1 - x, 3);
  return o ? k + o * Math.sin(Math.PI * x) * (x > 0.6 ? 1 : x / 0.6) : k;
};

type NormPose = {
  armL: V3; armR: V3; legL: V2; legR: V2; head: V3; torso: V3;
  rise: number; drop: number; slide: V2; tilt: V2; spin: number; snap: boolean;
};

function resolveKeyPose(key: AnimKey): {pose: Partial<Record<typeof CHANNELS[number], number[]>>; rise?: number; drop?: number; slide?: V2; tilt?: V2; spin?: number; snap: boolean} {
  const g = typeof key.pose === 'string' ? (GESTURES[key.pose] ?? {}) : {};
  const raw = typeof key.pose === 'object' && key.pose ? key.pose : {};
  const k = key.intensity ?? 1;
  const pose: Partial<Record<typeof CHANNELS[number], number[]>> = {};
  for (const ch of CHANNELS) {
    const v = (raw as any)[ch] ?? (g as any)[ch];
    if (!v) continue;
    const arr = [...v] as number[];
    if (ch.startsWith('arm') && arr.length < 3) arr.push(14);
    pose[ch] = arr.map((a, i) => (ch.startsWith('arm') && i === 1 ? a : a * k));
  }
  if (key.mirror) {
    const m3 = (v?: number[]) => (v ? [v[0], -(v[1] ?? 0), -(v[2] ?? 0)] : undefined);
    [pose.armL, pose.armR] = [pose.armR, pose.armL];
    [pose.legL, pose.legR] = [pose.legR, pose.legL];
    if (pose.head) pose.head = m3(pose.head);
    if (pose.torso) pose.torso = m3(pose.torso);
  }
  const mir2 = (v?: V2): V2 | undefined => (v && key.mirror ? [-v[0], v[1]] : v);
  const tilt = key.tilt ?? g.tilt;
  return {
    pose,
    rise: key.rise ?? g.rise,
    drop: key.drop ?? g.drop,
    slide: mir2(key.slide ?? g.slide),
    tilt: tilt ? [tilt[0], tilt[1] * (key.mirror ? -1 : 1)] : undefined,
    spin: key.spin ?? g.spin,
    snap: !!g.snap,
  };
}

/**
 * Evaluate a character's keyframe timeline at absolute time `t` (s).
 * Returns { anim, slide [right, fwd] studs, spinRad } so caller can apply slide/spin directly to `p` and `ry`!
 */
export function evalAnim(
  t: number,
  keys: AnimKey[],
  opts: {walking?: boolean; sitting?: boolean; stud?: number} = {},
): {anim: AnimFrame; slideWorld: [number, number]; spinRad: number} {
  const flat: AnimKey[] = [];
  for (const k of keys) {
    if (k.seq && SEQUENCES[k.seq]) {
      for (const st of SEQUENCES[k.seq]) {
        flat.push({
          ...st,
          at: k.at + st.t,
          mirror: k.mirror ?? st.mirror,
          intensity: k.intensity ?? st.intensity,
          loop: k.loop !== undefined && st.t === 0 ? k.loop : st.loop,
        });
      }
    } else {
      flat.push(k);
    }
  }
  flat.sort((a, b) => a.at - b.at);

  const cur: NormPose = {
    armL: [...REST.armL] as V3,
    armR: [...REST.armR] as V3,
    legL: [...REST.legL] as V2,
    legR: [...REST.legR] as V2,
    head: [...REST.head] as V3,
    torso: [...REST.torso] as V3,
    rise: 0,
    drop: 0,
    slide: [0, 0],
    tilt: [0, 0],
    spin: 0,
    snap: false,
  };
  let loop: AnimLoop | null = null;
  let any = false;
  let spinLift = 0;

  for (const k of flat) {
    if (t < k.at) break;
    any = true;
    const rk = resolveKeyPose(k);
    const e: PoseEase = k.ease ?? (rk.snap ? 'snap' : 'quick');
    const [dur] = EASES[e];
    const x = dur > 0 ? cl((t - k.at) / dur) : 1;
    const f = curve(e, x);

    for (const ch of CHANNELS) {
      const to = rk.pose[ch];
      if (!to) continue;
      const from = cur[ch] as number[];
      cur[ch] = to.map((v, i) => (from[i] ?? 0) + (v - (from[i] ?? 0)) * f) as any;
    }
    if (rk.drop !== undefined) cur.drop = cur.drop + (rk.drop - cur.drop) * f;
    if (rk.rise !== undefined) cur.rise = cur.rise + (rk.rise - cur.rise) * f;
    if (rk.slide) {
      cur.slide = [
        cur.slide[0] + (rk.slide[0] - cur.slide[0]) * f,
        cur.slide[1] + (rk.slide[1] - cur.slide[1]) * f,
      ];
    }
    if (rk.tilt) {
      cur.tilt = [
        cur.tilt[0] + (rk.tilt[0] - cur.tilt[0]) * f,
        cur.tilt[1] + (rk.tilt[1] - cur.tilt[1]) * f,
      ];
    }
    if (rk.spin) {
      const sd = Math.max(dur, Math.abs(rk.spin) / 540);
      const sx = cl((t - k.at) / sd);
      const sf = sx * sx * (3 - 2 * sx);
      cur.spin += rk.spin * sf;
      if (sx > 0 && sx < 1) {
        const w = Math.sin(sx * Math.PI);
        cur.armL = [12, 68 * w, 18];
        cur.armR = [12, 68 * w, 18];
        spinLift = Math.max(spinLift, 0.35 * w);
      }
    }
    if (k.loop !== undefined) {
      loop = k.loop ? (typeof k.loop === 'string' ? (LOOPS[k.loop] ?? null) : k.loop) : null;
    }
  }

  if (loop && any) {
    const w = Math.sin(t * Math.PI * 2 * loop.hz) * loop.amp;
    const arr = cur[loop.ch] as number[];
    arr[loop.axis] = (arr[loop.axis] ?? 0) + w;
    if (loop.head) {
      cur.head[loop.axis] = (cur.head[loop.axis] ?? 0) + w * 0.75;
    }
  }

  const keepLegs = !!(opts.walking || opts.sitting);
  const anim: AnimFrame = {
    armL: [D(cur.armL[0]), D(cur.armL[1]), D(cur.armL[2] ?? 12)],
    armR: [D(cur.armR[0]), D(cur.armR[1]), D(cur.armR[2] ?? 12)],
    legL: keepLegs ? undefined : [D(cur.legL[0]), D(cur.legL[1])],
    legR: keepLegs ? undefined : [D(cur.legR[0]), D(cur.legR[1])],
    head: [D(cur.head[0]), D(cur.head[1]), D(cur.head[2])],
    torso: [D(cur.torso[0]), D(cur.torso[1]), D(cur.torso[2])],
    rise: cl(cur.rise + spinLift, 0, 14),
    drop: keepLegs ? 0 : cl(cur.drop, 0, 3),
    tilt: [D(Math.max(-90, Math.min(90, cur.tilt[0]))), D(Math.max(-90, Math.min(90, cur.tilt[1])))],
    keepLegs,
    k: any ? 1 : 0,
  };

  return {
    anim,
    slideWorld: cur.slide,
    spinRad: D(cur.spin),
  };
}

/** Tiny helper to apply slide [right, fwd] studs in character space onto a world position [x, y, z]. */
export function applySlide(p: V3, ry: number, slide: V2, stud = 0.29): V3 {
  const [sx, sz] = slide;
  if (!sx && !sz) return p;
  // In Roblox rig space: +z forward, +x left -> right is -x
  return [
    p[0] + (-sx * Math.cos(ry) + sz * Math.sin(ry)) * stud,
    p[1],
    p[2] + (sx * Math.sin(ry) + sz * Math.cos(ry)) * stud,
  ];
}
