// 22_border_power_cut — Visual-storytelling choreography synced 1-to-1 with 94.65s Muthu narration.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {evalAnim} from '../../engine/chars/anim';
import {preloadHdFaces} from '../../engine/chars/facepack';
import {locomotion} from '../../engine/chars/anim_framework';
import {MOUTH} from './mouth';
import {cutAt} from './cuts';

preloadHdFaces([
  'happy_d_face', 'smug', 'chill', 'hilarious', 'laughing_fun_face', 'super_happy_joy',
  'overjoyed_smile', 'friendly_smile', 'joyous_surprise', 'nervous', 'thinking', 'shocked',
  'tired_face', 'crying', 'ny_soot_cough', 'ny_soot_shocked',
  'p22_shock_freeze', 'p22_guilt_sorry', 'p22_karthik_deal_grin',
]);

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17.25 + f / 30 / 3600, nStoryCars: 0};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / Math.max(0.001, b - a));
const mouthAt = (t: number) => MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;

/** Shared power state: ON whenever Karthik is inside border (x < 4.80), OFF once past x >= 4.80. */
export function karthikBorderX(t: number): number {
  if (t >= 27.33 && t < 31.61) return lerp(4.25, 5.15, seg(t, 28.81, 30.34)); // thrown out across border at 34-35.8s
  if (t >= 31.61 && t < 36.44) return 5.15;                                   // outside during chaos crashes
  if (t >= 36.44 && t < 39.11) return lerp(5.12, 4.32, seg(t, 37.12, 37.80)); // step 1 foot IN -> POWER ON!
  if (t >= 39.11 && t < 41.86) return lerp(4.32, 5.16, seg(t, 39.49, 40.17)); // step 1 foot OUT -> POWER CUT!
  if (t >= 60.09 && t < 63.52) return 4.42 + Math.sin((t - 60.09) * 4.5) * 0.14; // playful toe tease right on border!
  if (t >= 63.52 && t < 70.04) return 3.85;
  return 0.0;
}

export function powersActiveAt(t: number): boolean {
  if (t >= 30.85 && t < 37.54) return false; // power died at "TAMAAR!" until Karthik steps back in
  if (t >= 39.83 && t < 53.64) return false; // stepped outside at 47.0s -> stays cut during truth & guilt
  return true;
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];
  const pwrOn = powersActiveAt(t);
  const laughAudio = t >= 68.81 && t < 69.96;

  // ------------------------------------------------------------------ 1. Karthik (0% Zero-Power Kurta Rig)
  {
    let x = -2.35; let z = 0.45; let ry = 0.20; let walk = 0; let stride = 0; let sit = 0;
    let face = 'hd:tired_face'; let expr: RobloxP['expr'] = 'sad'; let talkVal = 0;
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [10, -8, 12], armL: [10, 8, -12]};
    let loop: Parameters<typeof evalAnim>[1][number]['loop'] = 'idle_breathe';

    if (t < 1.14) {
      x = -2.35; z = 0.45; ry = 0.20;
    } else if (t < 2.33) {
      x = -2.35; z = 0.45; ry = 0.22;
      pose = {head: [14, 0, 0], armR: [12, -8, 12], armL: [12, 8, -12]};
    } else if (t < 4.58) {
      // Quietly turns and walks away (3/4 back view)
      const k = seg(t, 2.42, 4.49);
      x = lerp(-1.15, -0.05, k); z = 0.45; ry = 1.57;
      ({walk, stride} = locomotion(k * 1.1, true, 'walk', 0.50));
      face = 'hd:tired_face';
    } else if (t < 12.33) {
      x = -8.80; z = 8.40; ry = 1.57; // parked completely out of pw1..pw3
    } else if (t >= 12.33 && t < 16.65) {
      // pw4: chest 0% grey showcase
      x = 0.00; z = 0.45; ry = 0.14;
      pose = {head: [12, 0, 0], armR: [20, -14, 18], armL: [20, 14, -18]};
    } else if (t >= 16.65 && t < 21.19) {
      // bl1: books knocked down by bullies!
      x = -0.55; z = 0.25; ry = 1.10;
      const drop = seg(t, 18.48, 19.49);
      pose = drop > 0.3
        ? {torso: [26, 0, 0], head: [18, 0, 0], armR: [74, -12, 16], armL: [52, 12, -16]}
        : {armR: [44, -10, 14], armL: [44, 10, -14]};
    } else if (t >= 21.19 && t < 24.70) {
      // bl2: Paati bench tea at familiar Tea Kadai (bench moved slightly forward to z=-4.25)
      x = -4.05; z = -4.25; ry = -0.25; sit = 1;
      face = 'hd:friendly_smile'; expr = 'smile';
      pose = {armR: [58, 12, -18], armL: [18, 10, -10], head: [6, -12, 0]};
    } else if (t >= 24.70 && t < 27.33) {
      // bo1: shoved forward toward Oor Border
      const k = seg(t, 25.09, 27.20);
      x = lerp(2.90, 4.25, k); z = 0.05; ry = 1.48;
      ({walk, stride} = locomotion(k * 1.35, true, 'walk', 0.50));
      face = 'hd:nervous'; expr = 'scared';
      pose = {torso: [14, 0, 0], armR: [62, -14, 18], armL: [46, 14, -18]};
    } else if (t >= 27.33 && t < 31.61) {
      // bo2: CLOSE-UP TO FEET stumbling over Oor Border line!
      x = karthikBorderX(t); z = 0.00; ry = 1.54;
      const stepK = seg(t, 28.64, 30.34);
      ({walk, stride} = locomotion(stepK * 0.90, true, 'walk', 0.50));
      face = 'hd:shocked'; expr = 'scared';
      pose = {torso: [12, 0, 0], armR: [48, -12, 16], armL: [36, 12, -16]};
    } else if (t >= 31.61 && t < 36.44) {
      x = 5.20; z = 0.00; ry = -1.50; // outside during crashes
    } else if (t >= 36.44 && t < 41.86) {
      // io1 & io2: step 1 foot IN (power ON) -> step 1 foot OUT (power CUT)!
      x = karthikBorderX(t); z = 0.00; ry = -1.35;
      const kInOut = t < 39.11 ? seg(t, 37.12, 37.80) : seg(t, 39.49, 40.17);
      ({walk, stride} = locomotion(kInOut * 0.80, true, 'walk', 0.50));
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:shocked';
      expr = pwrOn ? 'wow' : 'scared';
      pose = {head: [0, -18, 0], armR: [32, -14, 14], armL: [24, 14, -14]};
    } else if (t >= 41.86 && t < 45.34) {
      // tm1: open listening triangle cleanly to right of Tea Master Nair
      x = -2.85; z = -4.60; ry = -1.65;
      face = 'hd:thinking'; expr = 'neutral';
    } else if (t >= 45.34 && t < 53.64) {
      // MEMORY_WINDOWS Flashback: Silent Engine soaking overload sparks cleanly in front of trio!
      x = 0.05; z = 0.35; ry = 0.15;
      face = t > 50.42 ? 'hd:friendly_smile' : 'hd:tired_face';
      expr = t > 50.42 ? 'smile' : 'sad';
      pose = {torso: [8, 0, 0], armR: [68, -28, 34], armL: [68, 28, -34]};
      loop = 'breathe_panic';
    } else if (t >= 53.64 && t < 57.08) {
      x = 3.20; z = 0.25; ry = -1.45; // off-frame while gl1 shoots bullies' guilt faces
    } else if (t >= 57.08 && t < 60.09) {
      // gl2: gently receiving returned books
      x = 1.05; z = 0.05; ry = -1.45;
      face = 'hd:friendly_smile'; expr = 'smile';
      pose = {armR: [62, 10, -16], armL: [60, -10, 16]};
    } else if (t >= 60.09 && t < 63.52) {
      // dl1: playful toe hovering over Oor Border line!
      x = karthikBorderX(t); z = 0.00; ry = -1.45;
      walk = Math.sin((t - 60.09) * 6.0) * 0.45; stride = 0.65;
      face = 'hd:p22_karthik_deal_grin'; expr = 'smile';
    } else if (t >= 63.52 && t < 70.04) {
      // dl2: tight cheeky grin talking & laughing!
      x = 3.85; z = 0.05; ry = -0.15;
      face = laughAudio ? 'hd:overjoyed_smile' : 'hd:p22_karthik_deal_grin';
      expr = laughAudio ? 'laugh' : 'smile';
      talkVal = talk;
      pose = {head: [-4, 4, 0], armR: [76, -12, 22], armL: [24, 10, -12]};
      loop = laughAudio ? 'laugh_bounce' : 'idle_breathe';
    } else if (t >= 70.04 && t < 76.10) {
      x = -8.80; z = 8.20; ry = -0.10; // parked clear off-frustum so fn1/fn2 stay 100% clean
    } else if (t >= 76.10) {
      // fn3: hearty belly laugh beside Paati!
      x = -3.85; z = -4.25; ry = 0.12; sit = 1;
      face = 'hd:overjoyed_smile'; expr = 'laugh';
      pose = {head: [-10, -8, 0], armR: [62, 10, -18], armL: [46, -12, 16]};
      loop = 'laugh_bounce';
    }

    P.push({
      who: 'karthik_zero', p: [x, 0, z], ry, walk, stride, sit, sitFix: sit > 0,
      expr, face, t, blink: !laughAudio && t > 8 && t < 88, talk: talkVal,
      anim: evalAnim(t, [{at: c.t0, pose, ease: 'smooth', loop}]),
    });
  }

  // ------------------------------------------------------------------ 2. Kadhir (Fire-Themed Hero Suit)
  {
    let x = -1.05; let z = -0.45; let ry = 0.12; let walk = 0; let stride = 0;
    let face = 'hd:smug'; let expr: RobloxP['expr'] = 'smile';
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [84, -14, 24], armL: [80, 14, -24]};
    let loop: Parameters<typeof evalAnim>[1][number]['loop'] = 'idle_breathe';

    if (t < 1.14) {
      x = -1.05; z = -0.45; ry = 0.12; face = 'hd:smug';
    } else if (t >= 4.58 && t < 7.08) {
      x = -0.70; z = -0.55; ry = 0.10; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {torso: [-6, 0, 0], armR: [52, -24, 26], armL: [52, 24, -26]}; loop = 'breathe_panic';
    } else if (t >= 7.08 && t < 9.20) {
      // pw1: Fire Suit showcase!
      x = -1.25; z = -0.35; ry = 0.18; face = 'hd:super_happy_joy'; expr = 'grin';
      pose = {torso: [-8, 0, 0], armR: [105, -18, 26], armL: [102, 18, -26]};
    } else if (t >= 16.65 && t < 21.19) {
      x = 0.55; z = -0.25; ry = -0.70; face = 'hd:hilarious'; expr = 'laugh';
      pose = {torso: [12, 0, 0], armR: [88, -16, 12], armL: [24, 10, -10]}; loop = 'laugh_bounce';
    } else if (t >= 24.70 && t < 27.33) {
      const k = seg(t, 25.09, 27.20);
      x = lerp(2.15, 3.25, k); z = -0.35; ry = 1.40;
      ({walk, stride} = locomotion(k * 1.15, true, 'walk', 0.38));
      face = 'hd:smug'; expr = 'angry';
      pose = {torso: [16, 0, 0], armR: [92, -10, 12], armL: [92, 10, -12]};
    } else if (t >= 34.87 && t < 36.44) {
      // cr3: staring horrified at smoke puffs where fire used to be!
      x = -1.35; z = -0.40; ry = 0.15; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {head: [18, 0, 0], armR: [88, 12, -18], armL: [88, -12, 18]}; loop = 'breathe_panic';
    } else if (t >= 36.44 && t < 41.86) {
      x = 2.85; z = -0.50; ry = 1.15;
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:p22_shock_freeze'; expr = pwrOn ? 'wow' : 'scared';
      pose = pwrOn ? {armR: [98, -16, 20], armL: [95, 16, -20]} : {armR: [44, 12, -14], armL: [44, -12, 14]};
    } else if (t >= 41.86 && t < 45.34) {
      x = -3.40; z = -5.10; ry = -1.35; face = 'hd:p22_shock_freeze'; expr = 'scared';
    } else if (t >= 45.34 && t < 53.64) {
      x = -0.95; z = -0.35; ry = 0.18;
      face = t < 49.58 ? 'hd:p22_shock_freeze' : 'hd:friendly_smile'; expr = t < 49.58 ? 'scared' : 'smile';
      pose = t < 49.58 ? {head: [-10, 0, 0], armR: [110, 14, -22], armL: [110, -14, 22]} : {armR: [36, -12, 14], armL: [36, 12, -14]};
    } else if (t >= 53.64 && t < 57.08) {
      x = -0.70; z = -0.50; ry = 0.12; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [14, 0, 0], head: [20, 0, 0], armR: [18, 12, -14], armL: [18, -12, 14]};
    } else if (t >= 57.08 && t < 60.09) {
      x = 0.25; z = -0.15; ry = 1.45; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [16, 0, 0], head: [18, 0, 0], armR: [74, 14, -18], armL: [74, -14, 18]};
    } else if (t >= 72.75 && t < 76.10) {
      // fn2: Tea Kadai stove lighting -> POOF soot face!
      x = -4.10; z = -5.75; ry = 0.14;
      const poof = t >= 73.31;
      face = poof ? 'hd:ny_soot_cough' : 'hd:friendly_smile';
      expr = poof ? 'wow' : 'smile';
      pose = poof ? {head: [-8, 0, 6], armR: [74, -20, 26], armL: [68, 20, -24]} : {armR: [76, 10, -16], armL: [32, 10, -12]};
    } else {
      x = -8.80; z = 8.20; ry = 0; // parked clear off-frustum when not in active scene
    }

    P.push({
      who: 'kadhir_fire', p: [x, 0, z], ry, walk, stride,
      expr, face, t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: c.t0, pose, ease: 'smooth', loop}]),
    });
  }

  // ------------------------------------------------------------------ 3. Krishnan (Super-Silver Speed Suit)
  {
    let x = 0.00; let z = -0.60; let ry = 0.05; let walk = 0; let stride = 0; let run = 0; let sit = 0;
    let face = 'hd:chill'; let expr: RobloxP['expr'] = 'smile'; let y = 0;
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [36, -12, 16], armL: [30, 12, -16]};
    let loop: Parameters<typeof evalAnim>[1][number]['loop'] = 'idle_breathe';

    if (t < 1.14) {
      x = 0.00; z = -0.60; ry = 0.05;
    } else if (t >= 4.58 && t < 7.08) {
      x = 0.05; z = -0.55; ry = 0.05; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {armR: [48, -22, 24], armL: [48, 22, -24]}; loop = 'breathe_panic';
    } else if (t >= 9.20 && t < 10.47) {
      // pw2: Super-Silver Speed dashing center-stage with cyan lines!
      const u = (t - 9.20) / 1.27;
      x = Math.sin(u * Math.PI * 2.4) * 0.55; z = -0.25;
      ry = Math.cos(u * Math.PI * 2.4) >= 0 ? 1.55 : -1.55;
      run = 1; ({walk, stride} = locomotion(u * 4.5, true, 'sprint', 0.50));
      face = 'hd:super_happy_joy'; expr = 'grin';
    } else if (t >= 16.65 && t < 21.19) {
      x = 0.95; z = 0.25; ry = -1.15; face = 'hd:smug'; expr = 'laugh';
      pose = {armR: [84, -12, 18], armL: [24, 12, -14]}; loop = 'laugh_bounce';
    } else if (t >= 31.61 && t < 33.26) {
      // cr1: Krishnan flying north-east and sprawling/crashing flat into the stacked cardboard boxes!
      const fall = seg(t, 31.64, 32.02);
      x = lerp(1.20, 2.08, fall); z = lerp(-0.65, -1.78, fall);
      y = fall < 0.75 ? Math.sin(fall * Math.PI) * 0.45 : 0.14;
      sit = fall > 0.45 ? 1 : 0;
      ry = 0.72;
      face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {torso: [-80 * fall, 18, 22], head: [-28 * fall, 12, 0], armR: [132, -32, 34], armL: [128, 32, -34], legR: [82 * fall, 0, 18], legL: [68 * fall, 0, -18]};
    } else if (t >= 36.44 && t < 41.86) {
      x = 2.75; z = 0.45; ry = 1.15;
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:p22_shock_freeze'; expr = pwrOn ? 'wow' : 'scared';
      pose = pwrOn ? {armR: [68, -20, 24], armL: [-34, 14, -18]} : {armR: [18, -10, 14], armL: [18, 10, -14]};
    } else if (t >= 41.86 && t < 45.34) {
      x = -3.10; z = -4.20; ry = -1.55; face = 'hd:p22_shock_freeze'; expr = 'scared';
    } else if (t >= 45.34 && t < 53.64) {
      x = 0.00; z = -0.45; ry = 0.05;
      face = t < 49.58 ? 'hd:p22_shock_freeze' : 'hd:friendly_smile'; expr = t < 49.58 ? 'scared' : 'smile';
      pose = t < 49.58 ? {armR: [106, -16, 20], armL: [106, 16, -20]} : {armR: [28, -10, 14], armL: [28, 10, -14]};
    } else if (t >= 53.64 && t < 57.08) {
      x = 0.05; z = -0.50; ry = 0.08; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [14, 0, 0], head: [20, 0, 0], armR: [16, 12, -14], armL: [16, -12, 14]};
    } else if (t >= 57.08 && t < 60.09) {
      x = 0.00; z = 0.40; ry = 1.45; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [16, 0, 0], head: [18, 0, 0], armR: [68, 12, -16], armL: [68, -12, 16]};
    } else if (t >= 70.04 && t < 72.75) {
      // fn1: Super-speed cup washing back & forth clearly in front of counter
      const u = (t - 70.04) / 2.71;
      x = -5.10 + Math.sin(u * Math.PI * 5.0) * 0.52; z = -5.60;
      ry = Math.cos(u * Math.PI * 5.0) >= 0 ? 1.50 : -1.50;
      run = 1; ({walk, stride} = locomotion(u * 8.0, true, 'sprint', 0.50));
      face = 'hd:happy_d_face'; expr = 'smile';
      pose = {armR: [86, 12, -16], armL: [72, -12, 16]};
    } else {
      x = -7.80; z = 8.40; ry = 0;
    }

    P.push({
      who: 'krishnan_silver', p: [x, y, z], ry, walk, stride, run, sit, sitFix: sit > 0,
      expr, face, t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: c.t0, pose, ease: 'smooth', loop}]),
    });
  }

  // ------------------------------------------------------------------ 4. Arjun (Emerald-Green Strength Suit)
  {
    let x = 1.10; let z = -0.45; let ry = -0.10; let walk = 0; let stride = 0;
    let face = 'hd:happy_d_face'; let expr: RobloxP['expr'] = 'smile';
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [158, -10, 12], armL: [158, 10, -12]};
    let loop: Parameters<typeof evalAnim>[1][number]['loop'] = 'idle_breathe';

    if (t < 1.14) {
      x = 1.10; z = -0.45; ry = -0.10;
    } else if (t >= 4.58 && t < 7.08) {
      x = 0.80; z = -0.55; ry = -0.08; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {armR: [50, -24, 24], armL: [50, 24, -24]}; loop = 'breathe_panic';
    } else if (t >= 10.47 && t < 12.33) {
      // pw3: Arjun lifting scooter overhead with green particles!
      x = 1.35; z = -0.45; ry = 0.12; face = 'hd:super_happy_joy'; expr = 'grin';
      pose = {torso: [-6, 0, 0], armR: [164, -8, 10], armL: [164, 8, -10]};
    } else if (t >= 24.70 && t < 27.33) {
      const k = seg(t, 25.09, 27.20);
      x = lerp(2.05, 3.15, k); z = 0.45; ry = 1.55;
      ({walk, stride} = locomotion(k * 1.15, true, 'walk', 0.42));
      face = 'hd:smug'; expr = 'angry';
      pose = {torso: [14, 0, 0], armR: [86, -12, 14], armL: [86, 12, -14]};
    } else if (t >= 33.26 && t < 34.87) {
      // cr2: Scooter crashed onto Arjun foot -> dramatic hop!
      x = 0.25; z = -0.20; ry = 0.18; face = 'hd:p22_shock_freeze'; expr = 'scared';
      const hop = Math.abs(Math.sin((t - 33.26) * 10));
      pose = {torso: [20, 0, 10], armR: [82, 16, -24], armL: [88, -18, 22], legR: [74 * hop, 0, 16]};
    } else if (t >= 36.44 && t < 41.86) {
      x = 3.05; z = -0.05; ry = 1.15;
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:p22_shock_freeze'; expr = pwrOn ? 'wow' : 'scared';
      pose = pwrOn ? {armR: [142, -12, 16], armL: [142, 12, -16]} : {armR: [24, -10, 14], armL: [24, 10, -14]};
    } else if (t >= 41.86 && t < 45.34) {
      x = -2.95; z = -4.95; ry = -1.55; face = 'hd:p22_shock_freeze'; expr = 'scared';
    } else if (t >= 45.34 && t < 53.64) {
      x = 0.95; z = -0.35; ry = -0.15;
      face = t < 49.58 ? 'hd:p22_shock_freeze' : 'hd:friendly_smile'; expr = t < 49.58 ? 'scared' : 'smile';
      pose = t < 49.58 ? {armR: [108, -14, 18], armL: [108, 14, -18]} : {armR: [26, -10, 14], armL: [26, 10, -14]};
    } else if (t >= 53.64 && t < 57.08) {
      x = 0.80; z = -0.50; ry = -0.08; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [14, 0, 0], head: [20, 0, 0], armR: [18, 12, -14], armL: [18, -12, 14]};
    } else if (t >= 70.04 && t < 72.75) {
      // fn1: Helping carry water pot beside Tea Kadai counter (clear inside left margin)
      x = -5.95; z = -5.75; ry = 0.55; face = 'hd:friendly_smile'; expr = 'smile';
      pose = {armR: [76, 14, -16], armL: [76, -14, 16]};
    } else {
      x = -6.80; z = 8.40; ry = 0;
    }

    P.push({
      who: 'arjun_green', p: [x, 0, z], ry, walk, stride,
      expr, face, t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: c.t0, pose, ease: 'smooth', loop}]),
    });
  }

  // ------------------------------------------------------------------ 5. Paati (mrsgreen) & Tea Master (nair) at Familiar Tea Kadai
  if (t >= 21.19 && t < 24.70) {
    // Paati giving warm hot tea to Karthik on bench
    P.push({
      who: 'mrsgreen', p: [-4.80, 0, -4.25], ry: 0.42, sit: 1, sitFix: true,
      expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: 21.19, pose: {head: [4, 14, 0], armR: [66, -14, 18], armL: [24, 10, -12]}, ease: 'smooth', loop: 'idle_breathe'}]),
    });
    P.push({
      who: 'nair', p: [-5.40, 0, -5.85], ry: 0.25,
      expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: 21.19, pose: {armR: [54, -10, 14], armL: [26, 8, -12]}, ease: 'smooth', loop: 'idle_breathe'}]),
    });
  } else if (t >= 41.86 && t < 45.34) {
    // Tea Master Nair standing clearly left-of-center unobstructed facing boys on right!
    P.push({
      who: 'nair', p: [-4.55, 0, -5.05], ry: 0.92,
      expr: 'angry', face: 'hd:shocked', t, blink: true, talk,
      anim: evalAnim(t, [{at: 41.86, pose: {torso: [8, 0, 0], armR: [96, -14, 16], armL: [42, 12, -16]}, ease: 'smooth', loop: 'idle_breathe'}]),
    });
  } else if (t >= 70.04) {
    if (t >= 76.10) {
      // fn3: Paati belly-laughing beside Karthik on wooden tea bench!
      P.push({
        who: 'mrsgreen', p: [-4.62, 0, -4.25], ry: 0.18, sit: 1, sitFix: true,
        expr: 'laugh', face: 'hd:laughing_fun_face', t, blink: false, talk: 0,
        anim: evalAnim(t, [{at: 76.10, pose: {head: [-10, 10, 0], armR: [58, -14, 18], armL: [42, 10, -14]}, ease: 'smooth', loop: 'laugh_bounce'}]),
      });
    }
    P.push({
      who: 'nair', p: [-5.60, 0, -6.15], ry: 0.25,
      expr: 'laugh', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: 70.04, pose: {armR: [44, -12, 14], armL: [34, 10, -12]}, ease: 'smooth', loop: 'laugh_bounce'}]),
    });
  }

  return P;
}
