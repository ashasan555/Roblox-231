import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim, applySlide, type AnimKey} from '../../engine/chars/anim';
import {cutAt} from './cuts';
import {MOUTH} from './mouth';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {
  locomotion, scareBeat, cowardHideBeat, mockPointBeat, pressActionBeat,
  throwActionBeat, glanceThreatBeat, MUTE_FACES,
} from '../../engine/chars/anim_framework';

preloadHdFaces([
  'super_happy_joy', 'happy_d_face', 'overjoyed_smile', 'joyous_surprise', 'yum', 'smug',
  'suspicious', 'nervous', 'sweat_it_out', 'uh_oh', 'thinking', 'shocked', 'anime_surprise',
  'absolutely_shocked', 'not_again', 'crying', 'crybaby', 'aghast', 'zomg', 'd', 'nowai',
  'grr', 'furious_george_face', 'drill_sergeant', 'sad', 'sad_d', 'big_sad_eyes', 'woebegone',
  'old_man_jenkins', 'old_timer', 'friendly_smile', 'crimson_evil_eye', 'eyes_of_crimsonwrath',
  'sinister', 'stare', 'disbelief', 'unimpressed', 'tired_face', 'so_funny', 'epic_face', 'hilarious', 'toughguy',
]);

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  // Roblox scenes use ROBLOX(f) in SetAfter; st.people stays empty (no double rigs).
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0.0 + f / 30 / 3600, nStoryCars: 0};
}

function animChar(base: Omit<RobloxP, 'anim'>, t: number, keys: AnimKey[]): RobloxP {
  const walking = (base.stride ?? 0) > 0.08;
  const ev = evalAnim(t, keys, {walking, sitting: !!base.sit});
  const p = applySlide(base.p, base.ry, ev.slideWorld);
  return {...base, p, ry: base.ry + ev.spinRad, anim: ev.anim};
}

const RAD = Math.PI / 180;
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / (b - a));

// ---- Phase-2 locked story cues @125.5s ASR islands (shared with takes.ts, set.tsx, look.ts) ----
export const SWITCH_OFF_T = 33.45;      // "switch-ai OFF pannittaan!" (dakkunu ~32.78s, "off" token 33.36-33.50)
export const PHOTO_SUBTLE_T = 22.07;    // 0:22 subtle wall-photo blink+tilt behind Kadhir, window 22.07..23.6 (frame 660)
export const PHOTO_CLUE_T = 41.72;      // 41.7s full turn/blink: "medhuvaa kan simitti..."
export const FLASH_START_T = 16.48;     // "Machan, house owner saaviya..." daylight flashback
export const FLASH_END_T = 22.05;       // flashback ends cleanly 21.8s; snap back Room 1 for 0:22 clue shot
export const OWNER_THROW_T = 19.50;     // House Owner throws metallic key ("thookki pottu")
export const OWNER_SPRINT_T = 20.90;    // Owner sprints away on "odunaare..."
export const GHOST_REVEAL_T = 51.59;    // Thatha Ghost rises behind Mirror ("pazhaya kannaadiyoda oru uruvam")
export const VIBUTHI_THROW_T = 61.35;   // Krishnan blindly flings vibuthi ("alli erinjen—")
export const VIBUTHI_HIT_T = 63.71;     // Ash cloud lands on Kadhir's face ("moonjiyila vizhundhuchu!")
export const LIGHT_ON_T = 72.75;        // Thatha switches light BACK ON (warm amber TOD 72.75..95.85)
export const BEDSIDE_LAMP_T = 87.80;    // Kadhir switches on bedside lamp ("bed lamp ON panni")
export const CLIMAX_FLIP_T = 95.85;     // RED EYES flip + broom lunge (dark horror TOD from 95.85)
export const FREEZE_T = 107.41;         // X-Men Quicksilver bullet-time freeze begins on "Wait!"
export const CTA_START_T = FREEZE_T;    // freeze beat: 0:22 clue + A/B + LIKE/COMMENT cards outside frozen time

/** frozen-world clock: after 107.41s the world creeps at 0.015x while the boys act in real time. */
export const frozenT = (t: number) => (t >= FREEZE_T ? FREEZE_T + (t - FREEZE_T) * 0.015 : t);

/** Alternating conversational talking outside frozen time (mouth + gesture turns). */
export const krishTalkAt = (t: number) => (t >= 107.41 && t < 115.0) || (t >= 118.0 && t < 123.7);
export const kadhirTalkAt = (t: number) => (t >= 115.06 && t < 117.8) || (t >= 123.8 && t < 124.7);

/** Room1 ceiling light state: on at entry, off 33.45..72.75, warmly on afterwards (incl. freeze). */
export function lightOnAt(t: number): boolean {
  return t < SWITCH_OFF_T || t >= LIGHT_ON_T;
}

/** Global world time scale: 0 on photo snap beats, 0.015 inside the Quicksilver freeze. */
export function worldTimeScale(t: number): number {
  if (t >= FREEZE_T) return 0.015;
  if (t >= PHOTO_SUBTLE_T && t < PHOTO_SUBTLE_T + 0.30) return 0;
  if (t >= 41.95 && t < 42.35) return 0;
  if (t >= CLIMAX_FLIP_T && t < CLIMAX_FLIP_T + 0.35) return 0;
  return 1;
}

/** Ceiling fan angle (rad): decelerates to a halt over 33.45..~38.7 after switch-off, resumes gently on warm light-on, creeps in freeze. */
export function fanSpinAt(t: number): number {
  const tf = frozenT(t);
  if (tf < SWITCH_OFF_T) return tf * 9.5;
  if (tf < LIGHT_ON_T) {
    const u = Math.min(1, (tf - SWITCH_OFF_T) / 4.3);
    return SWITCH_OFF_T * 9.5 + 9.5 * 4.3 * (1 - Math.pow(1 - u, 3)) / 3;
  }
  return SWITCH_OFF_T * 9.5 + 9.5 * 4.3 / 3 + (tf - LIGHT_ON_T) * 3.4;
}

/** Wall clock reads 11:59 -> 12:00 right on the switch-off beat. */
export function clockHandAt(t: number): {hour: number; minute: number} {
  const midnight = t >= SWITCH_OFF_T;
  return {hour: (midnight ? 0 : 11) * 30, minute: (midnight ? 0 : 59) * 6};
}

/** Framed B&W Thatha wall photo: subtle 0:22 blink+tilt, full 41.7s turn/blink, freeze replay blink. */
export function photoClueAt(t: number): {blink: number; turn: number; lit: number} {
  const pulse = (a: number, b: number) => {
    if (t < a || t > b) return 0;
    const u = (t - a) / (b - a);
    return Math.sin(Math.PI * u);
  };
  const blink = Math.max(
    pulse(PHOTO_SUBTLE_T + 0.02, PHOTO_SUBTLE_T + 0.42),
    pulse(23.05, 23.45),
    pulse(41.95, 42.50),
    pulse(109.20, 109.70),
  );
  const turn = Math.max(
    seg(t, PHOTO_SUBTLE_T, PHOTO_SUBTLE_T + 0.35) * (1 - seg(t, 23.20, 23.60)) * 0.35,
    seg(t, 42.20, 43.20) * (1 - seg(t, 44.00, 44.40)),
    seg(t, 109.10, 109.70) * (1 - seg(t, 110.60, 111.00)) * 0.5,
  );
  const lit = (t >= 22.07 && t < 23.60) || (t >= 39.83 && t < 44.40) || (t >= 108.13 && t < 111.00) ? 1 : 0;
  return {blink, turn, lit};
}

/** Front door stays swung open inside NW corner (entry, chase stay cleanly inside Room 1/2). */
export function doorCrackAt(t: number): number {
  void t;
  return 1;
}

/** Metallic key thrown by the House Owner in the daylight gate-lane flashback (16.48..22.07). */
export function ownerKeyAt(t: number): {p: [number, number, number]; ry: number; amt: number; glint: number} {
  if (t < FLASH_START_T || t >= FLASH_END_T) return {p: [-10.1, 1.25, 0], ry: 0, amt: 0, glint: 0};
  if (t < OWNER_THROW_T) return {p: [-10.10, 1.25, 0.10], ry: 0.2, amt: 1, glint: 0.6};
  if (t < OWNER_THROW_T + 1.20) {
    const u = (t - OWNER_THROW_T) / 1.20;
    return {
      p: [lerp(-10.10, -2.40, u), lerp(1.25, 0.06, u) + Math.sin(Math.PI * u) * 1.35, lerp(0.10, 0.15, u)],
      ry: u * 12, amt: 1, glint: 1.0,
    };
  }
  return {p: [-2.40, 0.06, 0.15], ry: 0.4, amt: 1, glint: 0.8};
}

/** Vibuthi packet: hurled at the ghost (bursts, ash drifts onto Kadhir + face smudges), then a loose
 *  packet kicked airborne during the broom lunge that freezes mid-air inside Room 1 in the Quicksilver finale. */
export function vibuthiAt(t: number): {
  packet: [number, number, number]; packetAmt: number;
  cloud: [number, number, number]; cloudAmt: number; smudge: number;
} {
  const kp = kadhirPosAt(t);
  const ghostSide: [number, number, number] = [4.55, 1.18, -1.15];
  if (t >= 101.50) {  // loose packet knocked flying by broom lunge, frozen mid-air inside Room 1 between Thatha & boys
    const tf = frozenT(t);
    const u = seg(tf, 101.50, 105.60);
    const px = lerp(3.10, 2.42, u) + (t >= FREEZE_T ? (t - FREEZE_T) * 0.003 : 0);
    const py = lerp(0.62, 1.42, u) + Math.sin(Math.PI * u) * 0.42 - (t >= FREEZE_T ? (t - FREEZE_T) * 0.002 : 0);
    const pz = lerp(0.50, -1.05, u);
    return {packet: [px, py, pz], packetAmt: 1, cloud: [px, py - 0.12, pz], cloudAmt: 0.52 * u, smudge: 0};
  }
  if (t < VIBUTHI_THROW_T) {
    return {packet: [3.10, 0.62, 0.50], packetAmt: 1, cloud: [3.10, 0.62, 0.50], cloudAmt: 0, smudge: 0};
  }
  if (t < VIBUTHI_THROW_T + 0.55) {  // packet arcs Krishnan -> ghost-side, bursts there
    const u = (t - VIBUTHI_THROW_T) / 0.55;
    return {
      packet: [lerp(2.75, ghostSide[0], u), lerp(0.85, ghostSide[1], u) + Math.sin(Math.PI * u) * 0.38, lerp(0.0, ghostSide[2], u)],
      packetAmt: 1 - seg(t, VIBUTHI_THROW_T + 0.40, VIBUTHI_THROW_T + 0.55),
      cloud: [lerp(2.75, ghostSide[0], u), lerp(0.85, ghostSide[1], u), lerp(0.0, ghostSide[2], u)],
      cloudAmt: 0.35 * u, smudge: 0,
    };
  }
  if (t < VIBUTHI_HIT_T) {  // ash poof drifts ghost-side -> Kadhir face ("paei mela padaama...")
    const u = seg(t, VIBUTHI_THROW_T + 0.55, VIBUTHI_HIT_T);
    return {
      packet: [ghostSide[0], 0.06, ghostSide[2]], packetAmt: 0,
      cloud: [lerp(ghostSide[0], kp.x + 0.06, u), lerp(ghostSide[1], 0.98, u), lerp(ghostSide[2], kp.z + 0.18, u)],
      cloudAmt: 0.35 + 0.65 * u, smudge: 0.35 * u,
    };
  }
  const fade = 1 - seg(t, VIBUTHI_HIT_T + 0.55, VIBUTHI_HIT_T + 1.30);
  return {
    packet: [kp.x + 0.35, 0.06, kp.z + 0.35], packetAmt: 0,
    cloud: [kp.x + 0.06, 0.98, kp.z + 0.18], cloudAmt: fade,
    smudge: 1 - seg(t, 90.00, 91.80),
  };
}

export type GhostState = {
  p: [number, number, number]; ry: number; amt: number; hover: number;
  warm: number; redEyes: number; broom: number; broomSwing: number; sit: number; photo: number;
  brow: number; mouth: number; mouthMood: 'neutral' | 'sad' | 'warm' | 'roar';
  blink: number; headTilt: number; headYaw: number; squash: number; armL: number; armR: number;
};

/** Expressive animated elderly Thatha Ghost: articulated brows, blinking eyelids, speech-synced mouth,
 *  emotional head tilts & squash/stretch, transitioning smoothly from tearful confession to crimson broom rage. */
export function ghostAt(t: number): GhostState {
  const spk = MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;
  const gBlink = (Math.sin(t * 1.9 + 0.7) > 0.96 || (t > 95.82 && t < 96.02)) ? 1 : 0;
  const zero: GhostState = {
    p: [9.2, 0, -3.10], ry: 0, amt: 0, hover: 0,
    warm: 0, redEyes: 0, broom: 0, broomSwing: 0, sit: 0, photo: 0,
    brow: 0, mouth: 0, mouthMood: 'neutral', blink: 0, headTilt: 0, headYaw: 0, squash: 1, armL: 0, armR: 0,
  };
  if (t < GHOST_REVEAL_T) return zero;

  if (t >= FREEZE_T) {  // Quicksilver freeze: Thatha + raised broom suspended inside Room 1 facing the boys/camera
    const swing0 = Math.sin((FREEZE_T - CLIMAX_FLIP_T) * 8.5) * 0.42;
    return {
      p: [1.65, 0.46, -1.68], ry: 22, amt: 1,
      hover: 0.05 * Math.sin(FREEZE_T * 6) + Math.sin((t - FREEZE_T) * 0.40) * 0.008,
      warm: 0, redEyes: 1, broom: 1,
      broomSwing: swing0 + Math.sin((t - FREEZE_T) * 0.35) * 0.025,
      sit: 0, photo: 0,
      brow: -1.0, mouth: 0.72, mouthMood: 'roar', blink: 0,
      headTilt: 0.06, headYaw: -0.05, squash: 1.05, armL: 0.15, armR: 0.10,
    };
  }

  // 51.59..53.00: rises slowly in front of Room 2 Mirror facing South (ry=0)
  if (t < 53.00) {
    const u = seg(t, GHOST_REVEAL_T, 53.00);
    return {
      ...zero, p: [9.2, lerp(-0.45, 0.26, u), -3.02], ry: 0,
      amt: sm01((t - GHOST_REVEAL_T) / 0.45), hover: 0.06 * Math.sin(t * 2.2),
      brow: -0.75, mouth: 0.15, mouthMood: 'neutral', blink: gBlink,
      headTilt: lerp(0.18, -0.04, u), squash: 0.92 + 0.12 * u, armL: -0.18, armR: -0.18,
    };
  }
  // 53.00..56.50: floats through doorway arch into Room 1 behind boys
  if (t < 56.50) {
    const u = seg(t, 53.00, 56.50);
    return {
      ...zero, p: [lerp(9.2, 4.55, u), lerp(0.26, 0.30, u), lerp(-3.02, -1.15, u)], ry: lerp(0, 20, u),
      amt: 1, hover: 0.07 * Math.sin(t * 2.0),
      brow: -0.85, mouth: 0.12, mouthMood: 'neutral', blink: gBlink,
      headTilt: -0.04, headYaw: 0.10 * Math.sin(t * 1.6), squash: 1.0 + 0.03 * Math.sin(t * 2.4), armL: -0.22, armR: -0.22,
    };
  }
  // 56.50..69.38: hovers ghost-side during vibuthi throw & comedy aftermath (turns slightly -10 toward Room 1 boys/cam)
  if (t < 69.38) {
    const gr = lerp(20, -10, seg(t, 57.50, 59.50));
    return {
      ...zero, p: [4.55, 0.30, -1.15], ry: gr, amt: 1, hover: 0.07 * Math.sin(t * 2.0),
      brow: -0.65, mouth: 0.10, mouthMood: 'neutral', blink: gBlink,
      headTilt: 0.04 * Math.sin(t * 1.4), headYaw: 0.14 * Math.sin(t * 1.2), armL: -0.12, armR: -0.12,
    };
  }
  // 69.38..72.75: drifts gently toward switchboard & switches warm light BACK ON ("Medhuvaa poi...")
  if (t < LIGHT_ON_T) {
    const u = seg(t, 69.38, 72.55);
    const reach = seg(t, 71.90, 72.65);
    return {
      ...zero, p: [lerp(4.55, 1.30, u), 0.24, lerp(-1.15, 1.45, u)], ry: lerp(-10, 38, u),
      amt: 1, hover: 0.04 * Math.sin(t * 1.8),
      brow: lerp(-0.4, 0.65, u), mouth: 0.08, mouthMood: 'sad', blink: gBlink,
      headTilt: 0.08, headYaw: -0.12 * reach, armR: -0.75 * reach,
    };
  }
  // 72.75..84.13: warm amber confession seated on Room 1 cot facing NNE (+155) toward Room 1 interior & boys
  if (t < 84.13) {
    const u = seg(t, LIGHT_ON_T, 76.20);
    const sit = seg(t, 75.40, 76.90);
    return {
      ...zero, p: [lerp(1.30, 1.85, u), lerp(0.24, 0.0, u), lerp(1.45, 2.45, u)],
      ry: lerp(38, 155, u), amt: 1, warm: 1, sit, photo: 1,
      brow: 0.88, mouth: t >= 75.80 ? spk * 0.95 : 0.06, mouthMood: 'sad', blink: gBlink,
      headTilt: 0.05 + 0.07 * Math.sin(t * 2.1) * spk, headYaw: 0.12 * Math.sin(t * 1.2),
      squash: 0.96 + 0.04 * (1 - sit), armL: -0.18 * spk, armR: -0.22 * spk,
    };
  }
  // 84.13..88.50: rises and floats through arch to Room 2 cot facing NW (+155 -> +210 = -150)
  if (t < 88.50) {
    const u = seg(t, 84.13, 88.50);
    return {
      ...zero, p: [lerp(1.85, 8.60, u), lerp(0.05, 0.18, u), 2.45],
      ry: lerp(155, 210, u), amt: 1, warm: 1,
      sit: (1 - seg(t, 84.13, 85.40)) + seg(t, 87.40, 88.50), photo: 1,
      brow: 0.72, mouth: 0.06, mouthMood: 'sad', blink: gBlink,
      headTilt: 0.04, squash: 1.03 - 0.04 * seg(t, 87.5, 88.5),
    };
  }
  // 88.50..95.85: warm seated on Room 2 cot facing NW (-150), smiles & speaks "Nandrippa" at 94.28
  if (t < CLIMAX_FLIP_T) {
    const speaking = t >= 93.80;
    return {
      ...zero, p: [8.60, 0.0, 2.45], ry: -150, amt: 1, warm: 1, sit: 1, photo: t < 95.60 ? 1 : 0,
      brow: 0.75, mouth: speaking ? Math.max(0.22, spk) : 0.18, mouthMood: 'warm', blink: gBlink,
      headTilt: -0.04 + 0.05 * Math.sin(t * 1.8), headYaw: 0.06 * Math.sin(t * 1.4),
      armL: -0.15, armR: -0.25,
    };
  }
  // 95.85..102.61: RED-EYE SNAP -> roaring warning ("Raathiri 12 manikku mela... maatten daa!!") + broom lunge
  if (t < 102.61) {
    const snapU = seg(t, CLIMAX_FLIP_T, 97.60);
    const moveU = seg(t, 97.60, 102.20);
    const ryTurn = t < 97.60 ? -150 : lerp(-150, -88, seg(t, 97.60, 99.60));
    return {
      ...zero,
      p: [lerp(8.60, 5.80, moveU), lerp(0.05, 0.38, moveU), lerp(2.45, -0.30, moveU)],
      ry: ryTurn, amt: 1, hover: moveU > 0.05 ? 0.05 * Math.sin(t * 5) : 0,
      warm: 0, redEyes: 1, broom: 1, broomSwing: Math.sin((t - CLIMAX_FLIP_T) * 8.5) * 0.42,
      sit: 1 - snapU, photo: 0,
      brow: -1.0, mouth: Math.max(0.45, spk), mouthMood: 'roar', blink: gBlink,
      headTilt: -0.14 + 0.06 * Math.sin(t * 9), headYaw: 0.08 * Math.sin(t * 6),
      squash: 1.09 - 0.06 * snapU, armL: 0.15, armR: 0.15,
    };
  }
  // 102.61..FREEZE_T: giant broom lunge West through Room 1, pivoting smoothly alongside camera arc
  const lu = seg(t, 102.61, 106.70);
  const pivot = seg(t, 104.80, 106.90);
  return {
    ...zero,
    p: [lerp(5.80, 1.65, lu), lerp(0.38, 0.46, seg(t, 102.61, 103.50)), lerp(-0.30, -1.68, lu)],
    ry: lerp(-82, 16, pivot), amt: 1, hover: 0.05 * Math.sin(t * 6),
    warm: 0, redEyes: 1, broom: 1, broomSwing: Math.sin((t - CLIMAX_FLIP_T) * 8.5) * 0.42,
    sit: 0, photo: 0,
    brow: -1.0, mouth: Math.max(0.55, spk), mouthMood: 'roar', blink: 0,
    headTilt: 0.06, headYaw: -0.05, squash: 1.05, armL: 0.15, armR: 0.10,
  };
}

// ---- movement paths (doorway-safe, furniture-safe, distance-driven leg switching) ----
type PathPt = [number, number, number]; // t, x, z
function cumLens(pts: PathPt[]): number[] {
  const out = [0];
  for (let i = 1; i < pts.length; i++) out.push(out[i - 1] + Math.hypot(pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  return out;
}
function pathEval(pts: PathPt[], cum: number[], t: number): {x: number; z: number; dist: number; ang: number} {
  if (t <= pts[0][0]) return {x: pts[0][1], z: pts[0][2], dist: 0, ang: Math.atan2(pts[1][1] - pts[0][1], pts[1][2] - pts[0][2])};
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    if (t <= b[0] || i + 2 === pts.length) {
      const u = sm01((t - a[0]) / Math.max(0.001, b[0] - a[0]));
      const dx = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dz);
      const nextAng = i + 2 < pts.length && Math.hypot(pts[i + 2][1] - b[1], pts[i + 2][2] - b[2]) > 0.01
        ? Math.atan2(pts[i + 2][1] - b[1], pts[i + 2][2] - b[2])
        : (i > 0 ? Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]) : 0);
      return {
        x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), dist: cum[i] + len * u,
        ang: len > 0.01 ? Math.atan2(dx, dz) : nextAng,
      };
    }
  }
  const L = pts[pts.length - 1];
  return {x: L[1], z: L[2], dist: cum[cum.length - 1], ang: 0};
}

// Entry cleanly passes through West doorway z∈[-0.85..-0.15]; room crosses stay inside Room 1/2 arch z∈[-0.85..+0.85].
const KRISH_PATH: PathPt[] = [
  [0.00, -2.00, -0.72], [2.10, 0.70, -0.58], [5.13, 1.45, -0.25],
  [5.13, 1.05, 1.15], [13.09, 1.05, 1.15], [16.48, 1.75, 0.45],
  [22.07, 3.20, -1.95], [27.45, 2.65, -0.80], [29.43, 2.05, 0.90],
  [34.38, 2.05, 0.90], [36.50, 3.45, -1.60], [44.94, 3.45, -1.60],
  [46.62, 2.10, -0.45], [48.85, 5.20, -0.15], [49.75, 7.90, 0.05],
  [59.60, 7.90, 0.05], [61.35, 2.60, -0.15], [84.92, 2.60, -0.15],
  [86.67, 7.80, 0.15], [104.00, 7.80, 0.15], [105.50, 4.40, 0.05],
  [106.20, 2.35, -0.35], [125.50, 2.35, -0.35],
];
const KRISH_CUM = cumLens(KRISH_PATH);
export function krishPosAt(t: number) { return pathEval(KRISH_PATH, KRISH_CUM, t); }

const KADHIR_PATH: PathPt[] = [
  [0.00, -2.50, -0.22], [2.10, 0.55, -0.18], [5.13, 2.45, 0.10],
  [13.09, 2.45, 0.45], [16.48, 2.45, 0.65], [22.07, 4.15, -2.15],
  [27.45, 2.40, 0.70], [29.43, 2.25, 0.85], [31.66, 0.95, 1.45],
  [34.38, 0.95, 1.45], [36.50, 4.25, -1.85], [44.94, 4.25, -1.85],
  [46.62, 2.95, -0.35], [48.85, 5.60, 0.25], [50.50, 8.85, 0.15],
  [59.60, 8.85, 0.15], [61.35, 3.45, 0.30], [84.92, 3.45, 0.30],
  [87.58, 9.15, 2.05], [91.52, 8.75, 0.15], [92.89, 8.75, 0.15],
  [104.00, 8.75, 0.15], [105.50, 4.80, 0.15], [106.20, 3.05, -0.25],
  [125.50, 3.05, -0.25],
];
const KADHIR_CUM = cumLens(KADHIR_PATH);
export function kadhirPosAt(t: number) { return pathEval(KADHIR_PATH, KADHIR_CUM, t); }

export const OWNER_POS: [number, number, number] = [-10.50, 0, 0.00];
export function ownerPosAt(t: number): {x: number; z: number; dist: number; ang: number; moving: boolean} {
  if (t < OWNER_SPRINT_T) return {x: OWNER_POS[0], z: OWNER_POS[2], dist: 0, ang: 50 * RAD, moving: false};
  const u = seg(t, OWNER_SPRINT_T, 21.90);
  return {x: lerp(-10.50, -17.50, u), z: 0, dist: 7.0 * u, ang: -90 * RAD, moving: true};
}

const krishMoving = (t: number) =>
  (t > 0.05 && t < 5.13) || (t > 13.09 && t < 22.07) || (t > 24.80 && t < 29.43) ||
  (t > 34.38 && t < 36.50) || (t > 44.94 && t < 49.75) || (t > 59.60 && t < 61.35) ||
  (t > 84.92 && t < 86.67) || (t > 104.00 && t < 107.41);
const kadhirMoving = (t: number) =>
  (t > 0.05 && t < 5.13) || (t > 16.48 && t < 22.07) || (t > 25.55 && t < 31.66) ||
  (t > 34.38 && t < 36.50) || (t > 44.94 && t < 50.50) || (t > 59.60 && t < 61.35) ||
  (t > 84.92 && t < 91.52) || (t > 104.00 && t < 107.41);

/** Beat-locked hero facing in DEGREES (converted to radians for Roblox; matches camera az within <= 48 deg). */
export const FACING: Record<string, {krish: number; kadhir: number; owner: number; ghost: number}> = {
  hook:            {krish: 76,  kadhir: 76,  owner: 0,   ghost: 0},
  world_house:     {krish: 12,  kadhir: 8,   owner: 0,   ghost: 0},
  switch_look:     {krish: 40,  kadhir: 30,  owner: 0,   ghost: 0},
  parotta:         {krish: 18,  kadhir: 10,  owner: 0,   ghost: 0},
  flashback_owner: {krish: 0,   kadhir: 0,   owner: 50,  ghost: 0},
  comedy_back:     {krish: 12,  kadhir: 6,   owner: 0,   ghost: 0},
  switch_off:      {krish: 42,  kadhir: 48,  owner: 0,   ghost: 0},
  clue:            {krish: 10,  kadhir: 6,   owner: 0,   ghost: 0},
  mock_boast:      {krish: 16,  kadhir: 12,  owner: 0,   ghost: 0},
  ghost_reveal:    {krish: -18, kadhir: -18, owner: 0,   ghost: 0},
  coward_vibuthi:  {krish: -24, kadhir: -22, owner: 0,   ghost: -30},
  emotion_light:   {krish: 20,  kadhir: 18,  owner: 0,   ghost: 155},
  emotion_story:   {krish: 22,  kadhir: 24,  owner: 0,   ghost: -150},
  climax_snap:     {krish: -78, kadhir: -78, owner: 0,   ghost: -150},
  cta:             {krish: 8,   kadhir: -8,  owner: 0,   ghost: 22},
};

const face = (group: readonly string[], t: number, speed = 1.2, offset = 0) =>
  'hd:' + group[Math.floor((t * speed + offset) % group.length) % group.length].replace(/^hd:/, '');

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const F = FACING[n];
  const P: RobloxP[] = [];
  const kp = krishPosAt(t), dp = kadhirPosAt(t);
  const kW = krishMoving(t), dW = kadhirMoving(t);

  const krishAt = (ry: number, faceSpec: string, expr: RobloxP['expr'], keys: AnimKey[], o: Partial<RobloxP> = {}) =>
    animChar({who: 'kid', p: [kp.x, 0, kp.z], ry, expr, face: faceSpec, t, blink: true, ...o}, t, keys);
  const kadhirAt = (ry: number, faceSpec: string, expr: RobloxP['expr'], keys: AnimKey[], o: Partial<RobloxP> = {}) =>
    animChar({who: 'leo', p: [dp.x, 0, dp.z], ry, expr, face: faceSpec, t, blink: true, ...o}, t, keys);

  // ---- X-Men Quicksilver freeze finale (107.41..125.50): boys OUTSIDE frozen time, facing camera smoothly ----
  if (n === 'cta') {
    const kFace = t < 108.13 ? 'hd:shocked'
      : t < 111.19 ? face(['thinking', 'suspicious', 'thinking'], t, 1.2)
      : t < 115.06 ? face(['unimpressed', 'thinking'], t, 1.1)
      : t < 118.09 ? 'hd:smug'
      : t < 120.18 ? 'hd:super_happy_joy'
      : t < 124.05 ? 'hd:joyous_surprise' : 'hd:friendly_smile';
    const dFace = t < 110.88 ? 'hd:aghast'
      : t < 113.19 ? 'hd:smug'
      : t < 115.06 ? 'hd:grr'
      : t < 118.09 ? 'hd:friendly_smile'
      : t < 120.18 ? 'hd:overjoyed_smile'
      : t < 124.05 ? 'hd:super_happy_joy' : 'hd:happy_d_face';
    P.push(krishAt(F.krish * RAD, kFace, t < 108.13 ? 'scared' : (t >= 118.09 ? 'smile' : 'worried'), [
      ...scareBeat(107.41, 0, 0.8),
      ...mockPointBeat(108.13, 28),
      {at: 111.19, ease: 'snap', pose: {torso: [2, 14, 0], head: [2, -18, 0], armL: [70, 30, 40], armR: [72, 28, 42]}},
      {at: 115.06, ease: 'smooth', pose: {torso: [0, 8, 0], head: [2, 18, 0], armL: [36, 16, 24], armR: [88, 20, 30]}},
      {at: 118.09, ease: 'snap', pose: {torso: [-3, 0, 0], head: [-4, 0, 0], armR: [126, 12, 18], armL: [30, 14, 20]}},
      {at: 120.18, ease: 'smooth', pose: {torso: [2, 0, 0], head: [6, 0, 0], armL: [44, 18, 26], armR: [48, 18, 26]}, loop: 'nod'},
      {at: 124.05, ease: 'smooth', pose: {torso: [-2, 0, 0], head: [-3, 0, 0], armL: [52, 22, 26], armR: [54, 22, 26]}, loop: 'sway'},
    ]));
    P.push(kadhirAt(F.kadhir * RAD, dFace, t < 110.88 ? 'scared' : (t < 115.06 && t >= 113.19 ? 'angry' : 'smile'), [
      ...scareBeat(107.50, 0, 0.7),
      {at: 108.13, ease: 'snap', pose: {torso: [4, -14, 0], head: [0, 24, 0], armR: [96, 24, 40], armL: [58, 20, 34]}},
      {at: 113.19, ease: 'snap', pose: {torso: [2, 12, 0], head: [4, -14, 0], armL: [92, 26, 44], armR: [30, 14, 20]}},
      {at: 115.06, ease: 'smooth', pose: {torso: [0, -10, 0], head: [2, 16, 0], armL: [62, 22, 34], armR: [64, 22, 34]}, loop: 'sway'},
      {at: 118.09, ease: 'snap', pose: {torso: [-3, 12, 0], head: [-4, 20, 0], armR: [104, 22, 36], armL: [40, 16, 24]}},
      {at: 120.18, ease: 'smooth', pose: {torso: [0, 0, 0], head: [4, 0, 0], armL: [78, 26, 38], armR: [80, 26, 38]}, loop: 'sway'},
      {at: 124.05, ease: 'smooth', pose: {torso: [-2, 0, 0], head: [-3, 0, 0], armL: [58, 24, 28], armR: [60, 24, 28]}, loop: 'sway'},
    ]));
    return P;
  }

  // Daylight House Owner flashback ONLY (unmounted after 22.07s)
  if (n === 'flashback_owner') {
    const op = ownerPosAt(t);
    const throwing = t >= OWNER_THROW_T - 0.10 && t < OWNER_THROW_T + 0.75;
    const fleeing = t >= OWNER_SPRINT_T;
    P.push(animChar({
      who: 'dad', p: [op.x, 0, op.z], ry: (fleeing ? -90 : 50) * RAD,
      expr: fleeing ? 'scared' : (throwing ? 'worried' : 'neutral'),
      face: fleeing ? 'hd:sweat_it_out' : (throwing ? 'hd:nervous' : 'hd:thinking'),
      t, blink: true,
    }, t, [
      {at: 16.48, ease: 'quick', pose: {torso: [4, 0, 0], armL: [26, 16, 18], armR: [34, 14, 20]}},
      ...throwActionBeat(OWNER_THROW_T),
      ...glanceThreatBeat(OWNER_SPRINT_T - 0.25, 28, true),
      ...scareBeat(OWNER_SPRINT_T, -18, 0.9),
    ], locomotion(op.dist, op.moving, 'sprint')));
    return P;
  }

  // ---- Krishnan & Kadhir (every beat, varied hd: faces + front-facing reactions) ----
  let kFace = 'hd:suspicious', kExpr: RobloxP['expr'] = 'worried', kKeys: AnimKey[] = [];
  let dFace = 'hd:smug', dExpr: RobloxP['expr'] = 'smile', dKeys: AnimKey[] = [];

  if (n === 'hook') {
    kFace = face(['super_happy_joy', 'joyous_surprise', 'happy_d_face'], t, 1.5); kExpr = 'smile';
    kKeys = [{at: 0, ease: 'smooth', pose: {torso: [-4, 0, 0], head: [-6, 8, 0], armL: [52, 24, 26], armR: [56, 22, 24]}, loop: 'sway'}];
    dFace = face(['overjoyed_smile', 'yum', 'happy_d_face'], t, 1.4, 1); dExpr = 'smile';
    dKeys = [{at: 0, ease: 'smooth', pose: {torso: [-2, 0, 0], head: [-4, -8, 0], armL: [62, 28, 28], armR: [58, 26, 26]}, loop: 'sway'}];
  } else if (n === 'world_house') {
    kFace = face(['super_happy_joy', 'joyous_surprise'], t, 1.2); kExpr = 'smile';
    kKeys = [{at: 2.10, ease: 'smooth', pose: {torso: [-4, 0, 0], head: [-4, 12, 0], armL: [44, 22, 22], armR: [42, 20, 22]}}];
    dFace = 'hd:yum'; dExpr = 'smile';
    dKeys = [{at: 2.10, ease: 'smooth', pose: {torso: [-2, 0, 0], head: [-4, -10, 0], armL: [48, 24, 24], armR: [46, 20, 22]}}];
  } else if (n === 'switch_look') {
    kFace = face(MUTE_FACES.dreadTense, t, 1.5); kExpr = 'worried';
    kKeys = [...glanceThreatBeat(5.60, -28, true), {at: 10.40, ease: 'snap', drop: 0.12, pose: {torso: [8, -8, 0], head: [4, -26, 0], armL: [32, 20, 20], armR: [30, 18, 20]}, loop: 'breathe_panic'}];
    dFace = face(MUTE_FACES.mockSarcastic, t, 1.1, 1); dExpr = 'smile';
    dKeys = [...mockPointBeat(6.40, 12)];
  } else if (n === 'parotta') {
    kFace = 'hd:nervous'; kExpr = 'worried';
    kKeys = [...glanceThreatBeat(13.50, -18, true)];
    dFace = face(['smug', 'yum', 'unimpressed'], t, 1.3); dExpr = 'smile';
    dKeys = [{at: 13.09, ease: 'smooth', pose: {torso: [6, 0, 0], head: [10, -6, 0], armL: [68, 22, 58], armR: [76, 20, 64]}, loop: 'nod'}];
  } else if (n === 'comedy_back') {
    kFace = t < 23.60 ? face(['uh_oh', 'suspicious'], t, 1.4) : face(MUTE_FACES.dreadTense, t, 1.5); kExpr = 'worried';
    kKeys = [...glanceThreatBeat(22.40, 20, true), ...mockPointBeat(25.87, -14)];
    dFace = t < 24.41 ? face(['smug', 'hilarious'], t, 1.3) : face(MUTE_FACES.mockSarcastic, t, 1.2, 1); dExpr = 'smile';
    dKeys = [...mockPointBeat(22.07, -10), {at: 24.41, ease: 'snap', pose: {torso: [0, 0, 0], head: [2, -12, 0], armL: [70, 28, 40], armR: [34, 16, 22]}}, ...mockPointBeat(25.87, 14)];
  } else if (n === 'switch_off') {
    kFace = face(['nervous', 'uh_oh', 'sweat_it_out'], t, 1.4); kExpr = 'worried';
    kKeys = [...glanceThreatBeat(29.60, -18, true)];
    dFace = t < SWITCH_OFF_T ? 'hd:thinking' : MUTE_FACES.dreadTense[3];
    dExpr = t < SWITCH_OFF_T ? 'neutral' : 'worried';
    dKeys = [...pressActionBeat(SWITCH_OFF_T - 0.16, 'armR')];
  } else if (n === 'clue') {
    kFace = face(['uh_oh', 'shocked', 'suspicious'], t, 1.1); kExpr = 'worried';
    kKeys = [...glanceThreatBeat(35.54, 12, true), ...scareBeat(PHOTO_CLUE_T, 8, 0.85), ...glanceThreatBeat(43.26, 14, true)];
    dFace = face(['suspicious', 'absolutely_shocked', 'nervous'], t, 1.2, 1); dExpr = 'worried';
    dKeys = [...glanceThreatBeat(35.64, -10, true), ...scareBeat(PHOTO_CLUE_T + 0.10, -8, 0.85), ...glanceThreatBeat(43.36, -12, true)];
  } else if (n === 'mock_boast') {
    kFace = face(['toughguy', 'smug', 'so_funny'], t, 1.6); kExpr = 'grin';
    kKeys = [...mockPointBeat(45.84, -12), ...mockPointBeat(46.62, -6)];
    dFace = 'hd:unimpressed'; dExpr = 'neutral';
    dKeys = [{at: 44.94, pose: {torso: [4, 0, 0], head: [6, 0, 0], armL: [22, 12, 18], armR: [24, 12, 18]}, ease: 'quick'}];
  } else if (n === 'ghost_reveal') {
    kFace = MUTE_FACES.horrorPeak[2]; kExpr = 'scared';
    kKeys = [...scareBeat(GHOST_REVEAL_T, -12, 1.25), ...glanceThreatBeat(53.50, -18, true)];
    dFace = 'hd:absolutely_shocked'; dExpr = 'scared';
    dKeys = [...scareBeat(GHOST_REVEAL_T + 0.12, 10, 1.20)];
  } else if (n === 'coward_vibuthi') {
    kFace = face(MUTE_FACES.cowardPlead, t, 1.5); kExpr = 'scared';
    kKeys = [...cowardHideBeat(54.59, -18),
      {at: 55.33, ease: 'snap', pose: {torso: [6, 0, 0], head: [4, 16, 0], armL: [84, 24, 36], armR: [86, 22, 36]}, loop: 'breathe_panic'},
      ...throwActionBeat(VIBUTHI_THROW_T), ...cowardHideBeat(64.27, 16)];
    dFace = t < VIBUTHI_HIT_T ? 'hd:sweat_it_out' : face(MUTE_FACES.angryShout, t, 1.6);
    dExpr = t < VIBUTHI_HIT_T ? 'scared' : 'angry';
    dKeys = [...scareBeat(54.71, 14, 1.1), ...scareBeat(VIBUTHI_HIT_T, 16, 1.25),
      {at: 64.27, ease: 'snap', pose: {torso: [12, 0, 0], head: [6, -14, 0], armL: [96, 24, 44], armR: [98, 22, 42]}, loop: 'breathe_panic'}];
  } else if (n === 'emotion_light') {
    kFace = face(['sad', 'big_sad_eyes', 'uh_oh'], t, 0.9); kExpr = 'sad';
    kKeys = [{at: 69.98, ease: 'smooth', pose: {torso: [8, 0, 0], head: [10, 8, 0], armL: [20, 14, 18], armR: [22, 14, 18]}, loop: 'sway'},
      {at: 72.75, ease: 'smooth', pose: {torso: [2, 0, 0], head: [-4, 6, 0], armL: [30, 16, 22], armR: [32, 16, 22]}}];
    dFace = face(['sad', 'woebegone'], t, 0.9, 1); dExpr = 'sad';
    dKeys = [{at: 69.98, ease: 'smooth', pose: {torso: [8, 0, 0], head: [10, -8, 0], armL: [22, 14, 18], armR: [20, 14, 18]}},
      {at: 72.75, ease: 'smooth', pose: {torso: [2, 0, 0], head: [-4, -6, 0], armL: [32, 16, 22], armR: [30, 16, 22]}}];
  } else if (n === 'emotion_story') {
    kFace = face(['sad_d', 'big_sad_eyes', 'crying'], t, 1.0); kExpr = 'sad';
    kKeys = [{at: 84.13, ease: 'smooth', pose: {torso: [10, 0, 0], head: [14, 8, 0], armL: [18, 12, 18], armR: [18, 12, 18]}, loop: 'breathe_panic'}];
    dFace = t < 89.19 ? face(['sad', 'woebegone'], t, 0.9, 1) : face(['sad', 'friendly_smile', 'overjoyed_smile'], t, 1.0, 1); dExpr = 'sad';
    dKeys = [...pressActionBeat(BEDSIDE_LAMP_T - 0.16, 'armR'),
      {at: 89.19, ease: 'smooth', pose: {torso: [4, 0, 0], head: [4, -8, 0], armL: [66, 20, 36], armR: [68, 20, 36]}}];
  } else if (n === 'climax_snap') {
    kFace = t < CLIMAX_FLIP_T ? 'hd:friendly_smile' : face(MUTE_FACES.horrorPeak, t, 2.0);
    kExpr = t < CLIMAX_FLIP_T ? 'smile' : 'scared';
    kKeys = [...scareBeat(CLIMAX_FLIP_T, 20, 1.35), ...glanceThreatBeat(102.61, 30, true)];
    dFace = t < CLIMAX_FLIP_T ? 'hd:happy_d_face' : face(MUTE_FACES.horrorPeak, t, 2.0, 2);
    dExpr = t < CLIMAX_FLIP_T ? 'smile' : 'scared';
    dKeys = [...scareBeat(CLIMAX_FLIP_T + 0.08, 18, 1.35), ...glanceThreatBeat(102.71, 28, true)];
  }

  const sprinting = t >= 104.00 && t < FREEZE_T;
  const fleeing = (n === 'coward_vibuthi' && t >= 59.60 && t < 61.50);
  const mode = sprinting ? 'sprint' as const : (fleeing ? 'run' as const : 'walk' as const);
  const kLoco = locomotion(kp.dist, kW, mode);
  const dLoco = locomotion(dp.dist, dW, mode);

  // ROBLOX takes RADIANS! Walk/sprint locomotion keeps kp.ang/dp.ang radians; dramatic beats convert F.* degrees -> RAD.
  const kTurnEnd = t >= 105.00 && t < FREEZE_T ? lerp(kp.ang, FACING.cta.krish * RAD, seg(t, 105.00, 106.80)) : null;
  const dTurnEnd = t >= 105.00 && t < FREEZE_T ? lerp(dp.ang, FACING.cta.kadhir * RAD, seg(t, 105.00, 106.80)) : null;
  const emotPreTurnK = t >= 69.00 && t < 69.40 ? lerp(F.krish, FACING.emotion_light.krish, seg(t, 69.00, 69.38)) * RAD : null;
  const emotPreTurnD = t >= 69.00 && t < 69.40 ? lerp(F.kadhir, FACING.emotion_light.kadhir, seg(t, 69.00, 69.38)) * RAD : null;
  const storyKadhirRy = (n === 'emotion_story' && t >= 86.67 && t < 89.19) ? -142 * RAD : null;
  const kRy = kTurnEnd ?? emotPreTurnK ?? ((kW && (n === 'hook' || sprinting || t >= 48.50 && t < 49.75)) ? kp.ang : F.krish * RAD);
  const dRy = dTurnEnd ?? emotPreTurnD ?? storyKadhirRy ?? ((dW && (n === 'hook' || sprinting || t >= 48.50 && t < 49.75)) ? dp.ang : F.kadhir * RAD);

  P.push(krishAt(kRy, kFace, kExpr, kKeys, kLoco));
  P.push(kadhirAt(dRy, dFace, dExpr, dKeys, dLoco));
  return P;
}
