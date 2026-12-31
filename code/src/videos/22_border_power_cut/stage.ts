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
  if (t >= 32.25 && t < 37.30) return lerp(4.25, 5.15, seg(t, 34.00, 35.80)); // thrown out across border at 34-35.8s
  if (t >= 37.30 && t < 43.00) return 5.15;                                   // outside during chaos crashes
  if (t >= 43.00 && t < 46.15) return lerp(5.12, 4.32, seg(t, 43.80, 44.60)); // step 1 foot IN -> POWER ON!
  if (t >= 46.15 && t < 49.40) return lerp(4.32, 5.16, seg(t, 46.60, 47.40)); // step 1 foot OUT -> POWER CUT!
  if (t >= 70.90 && t < 74.95) return 4.42 + Math.sin((t - 70.90) * 4.5) * 0.14; // playful toe tease right on border!
  if (t >= 74.95 && t < 82.65) return 3.85;
  return 0.0;
}

export function powersActiveAt(t: number): boolean {
  if (t >= 36.40 && t < 44.30) return false; // power died at "TAMAAR!" until Karthik steps back in
  if (t >= 47.00 && t < 63.30) return false; // stepped outside at 47.0s -> stays cut during truth & guilt
  return true;
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];
  const pwrOn = powersActiveAt(t);
  const laughAudio = t >= 81.20 && t < 82.55;

  // ------------------------------------------------------------------ 1. Karthik (0% Zero-Power Kurta Rig)
  {
    let x = -2.35; let z = 0.45; let ry = 0.20; let walk = 0; let stride = 0; let sit = 0;
    let face = 'hd:tired_face'; let expr: RobloxP['expr'] = 'sad'; let talkVal = 0;
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [10, -8, 12], armL: [10, 8, -12]};
    let loop: Parameters<typeof evalAnim>[1][number]['loop'] = 'idle_breathe';

    if (t < 1.35) {
      x = -2.35; z = 0.45; ry = 0.20;
    } else if (t < 2.75) {
      x = -2.35; z = 0.45; ry = 0.22;
      pose = {head: [14, 0, 0], armR: [12, -8, 12], armL: [12, 8, -12]};
    } else if (t < 5.40) {
      // Quietly turns and walks away (3/4 back view)
      const k = seg(t, 2.85, 5.30);
      x = lerp(-1.15, -0.05, k); z = 0.45; ry = 1.57;
      ({walk, stride} = locomotion(k * 1.1, true, 'walk', 0.50));
      face = 'hd:tired_face';
    } else if (t < 14.55) {
      x = -8.80; z = 8.40; ry = 1.57; // parked completely out of pw1..pw3
    } else if (t >= 14.55 && t < 19.65) {
      // pw4: chest 0% grey showcase
      x = 0.00; z = 0.45; ry = 0.14;
      pose = {head: [12, 0, 0], armR: [20, -14, 18], armL: [20, 14, -18]};
    } else if (t >= 19.65 && t < 25.00) {
      // bl1: books knocked down by bullies!
      x = -0.55; z = 0.25; ry = 1.10;
      const drop = seg(t, 21.80, 23.00);
      pose = drop > 0.3
        ? {torso: [26, 0, 0], head: [18, 0, 0], armR: [74, -12, 16], armL: [52, 12, -16]}
        : {armR: [44, -10, 14], armL: [44, 10, -14]};
    } else if (t >= 25.00 && t < 29.15) {
      // bl2: Paati bench tea at familiar Tea Kadai
      x = -4.05; z = -4.75; ry = -0.25; sit = 1;
      face = 'hd:friendly_smile'; expr = 'smile';
      pose = {armR: [58, 12, -18], armL: [18, 10, -10], head: [6, -12, 0]};
    } else if (t >= 29.15 && t < 32.25) {
      // bo1: shoved forward toward Oor Border
      const k = seg(t, 29.60, 32.10);
      x = lerp(2.90, 4.25, k); z = 0.05; ry = 1.48;
      ({walk, stride} = locomotion(k * 1.35, true, 'walk', 0.50));
      face = 'hd:nervous'; expr = 'scared';
      pose = {torso: [14, 0, 0], armR: [62, -14, 18], armL: [46, 14, -18]};
    } else if (t >= 32.25 && t < 37.30) {
      // bo2: CLOSE-UP TO FEET stumbling over Oor Border line!
      x = karthikBorderX(t); z = 0.00; ry = 1.54;
      const stepK = seg(t, 33.80, 35.80);
      ({walk, stride} = locomotion(stepK * 0.90, true, 'walk', 0.50));
      face = 'hd:shocked'; expr = 'scared';
      pose = {torso: [12, 0, 0], armR: [48, -12, 16], armL: [36, 12, -16]};
    } else if (t >= 37.30 && t < 43.00) {
      x = 5.20; z = 0.00; ry = -1.50; // outside during crashes
    } else if (t >= 43.00 && t < 49.40) {
      // io1 & io2: step 1 foot IN (power ON) -> step 1 foot OUT (power CUT)!
      x = karthikBorderX(t); z = 0.00; ry = -1.35;
      const kInOut = t < 46.15 ? seg(t, 43.80, 44.60) : seg(t, 46.60, 47.40);
      ({walk, stride} = locomotion(kInOut * 0.80, true, 'walk', 0.50));
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:shocked';
      expr = pwrOn ? 'wow' : 'scared';
      pose = {head: [0, -18, 0], armR: [32, -14, 14], armL: [24, 14, -14]};
    } else if (t >= 49.40 && t < 53.50) {
      x = -3.75; z = -4.20; ry = -2.20;
      face = 'hd:thinking'; expr = 'neutral';
    } else if (t >= 53.50 && t < 63.30) {
      // MEMORY_WINDOWS Flashback: Silent Engine soaking overload sparks cleanly!
      x = 0.05; z = 0.10; ry = 0.15;
      face = t > 59.50 ? 'hd:friendly_smile' : 'hd:tired_face';
      expr = t > 59.50 ? 'smile' : 'sad';
      pose = {torso: [8, 0, 0], armR: [68, -28, 34], armL: [68, 28, -34]};
      loop = 'breathe_panic';
    } else if (t >= 63.30 && t < 67.35) {
      x = 3.20; z = 0.25; ry = -1.45; // off-frame while gl1 shoots bullies' guilt faces
    } else if (t >= 67.35 && t < 70.90) {
      // gl2: gently receiving returned books
      x = 1.05; z = 0.05; ry = -1.45;
      face = 'hd:friendly_smile'; expr = 'smile';
      pose = {armR: [62, 10, -16], armL: [60, -10, 16]};
    } else if (t >= 70.90 && t < 74.95) {
      // dl1: playful toe hovering over Oor Border line!
      x = karthikBorderX(t); z = 0.00; ry = -1.45;
      walk = Math.sin((t - 70.90) * 6.0) * 0.45; stride = 0.65;
      face = 'hd:p22_karthik_deal_grin'; expr = 'smile';
    } else if (t >= 74.95 && t < 82.65) {
      // dl2: tight cheeky grin talking & laughing!
      x = 3.85; z = 0.05; ry = -0.15;
      face = laughAudio ? 'hd:overjoyed_smile' : 'hd:p22_karthik_deal_grin';
      expr = laughAudio ? 'laugh' : 'smile';
      talkVal = talk;
      pose = {head: [-4, 4, 0], armR: [76, -12, 22], armL: [24, 10, -12]};
      loop = laughAudio ? 'laugh_bounce' : 'idle_breathe';
    } else if (t >= 82.65 && t < 89.80) {
      x = -8.80; z = 8.20; ry = -0.10; // parked clear off-frustum so fn1/fn2 stay 100% clean
    } else if (t >= 89.80) {
      // fn3: hearty belly laugh beside Paati!
      x = -3.85; z = -4.75; ry = 0.12; sit = 1;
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

    if (t < 1.35) {
      x = -1.05; z = -0.45; ry = 0.12; face = 'hd:smug';
    } else if (t >= 5.40 && t < 8.35) {
      x = -0.70; z = -0.55; ry = 0.10; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {torso: [-6, 0, 0], armR: [52, -24, 26], armL: [52, 24, -26]}; loop = 'breathe_panic';
    } else if (t >= 8.35 && t < 10.85) {
      // pw1: Fire Suit showcase!
      x = -1.25; z = -0.35; ry = 0.18; face = 'hd:super_happy_joy'; expr = 'grin';
      pose = {torso: [-8, 0, 0], armR: [105, -18, 26], armL: [102, 18, -26]};
    } else if (t >= 19.65 && t < 25.00) {
      x = 0.55; z = -0.25; ry = -0.70; face = 'hd:hilarious'; expr = 'laugh';
      pose = {torso: [12, 0, 0], armR: [88, -16, 12], armL: [24, 10, -10]}; loop = 'laugh_bounce';
    } else if (t >= 29.15 && t < 32.25) {
      const k = seg(t, 29.60, 32.10);
      x = lerp(2.15, 3.25, k); z = -0.35; ry = 1.40;
      ({walk, stride} = locomotion(k * 1.15, true, 'walk', 0.38));
      face = 'hd:smug'; expr = 'angry';
      pose = {torso: [16, 0, 0], armR: [92, -10, 12], armL: [92, 10, -12]};
    } else if (t >= 41.15 && t < 43.00) {
      // cr3: staring horrified at smoke puffs where fire used to be!
      x = -1.35; z = -0.40; ry = 0.15; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {head: [18, 0, 0], armR: [88, 12, -18], armL: [88, -12, 18]}; loop = 'breathe_panic';
    } else if (t >= 43.00 && t < 49.40) {
      x = 2.35; z = -0.55; ry = 1.20;
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:p22_shock_freeze'; expr = pwrOn ? 'wow' : 'scared';
      pose = pwrOn ? {armR: [98, -16, 20], armL: [95, 16, -20]} : {armR: [44, 12, -14], armL: [44, -12, 14]};
    } else if (t >= 49.40 && t < 53.50) {
      x = -4.20; z = -4.60; ry = -2.30; face = 'hd:p22_shock_freeze'; expr = 'scared';
    } else if (t >= 53.50 && t < 63.30) {
      x = -0.85; z = -0.45; ry = 0.18;
      face = t < 58.50 ? 'hd:p22_shock_freeze' : 'hd:friendly_smile'; expr = t < 58.50 ? 'scared' : 'smile';
      pose = t < 58.50 ? {head: [-10, 0, 0], armR: [110, 14, -22], armL: [110, -14, 22]} : {armR: [36, -12, 14], armL: [36, 12, -14]};
    } else if (t >= 63.30 && t < 67.35) {
      x = -0.70; z = -0.50; ry = 0.12; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [14, 0, 0], head: [20, 0, 0], armR: [18, 12, -14], armL: [18, -12, 14]};
    } else if (t >= 67.35 && t < 70.90) {
      x = 0.25; z = -0.15; ry = 1.45; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [16, 0, 0], head: [18, 0, 0], armR: [74, 14, -18], armL: [74, -14, 18]};
    } else if (t >= 85.85 && t < 89.80) {
      // fn2: Tea Kadai stove lighting -> POOF soot face!
      x = -3.85; z = -6.05; ry = 0.12;
      const poof = t >= 86.50;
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
    let x = 0.00; let z = -0.60; let ry = 0.05; let walk = 0; let stride = 0; let run = 0;
    let face = 'hd:chill'; let expr: RobloxP['expr'] = 'smile'; let y = 0;
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [36, -12, 16], armL: [30, 12, -16]};
    let loop: Parameters<typeof evalAnim>[1][number]['loop'] = 'idle_breathe';

    if (t < 1.35) {
      x = 0.00; z = -0.60; ry = 0.05;
    } else if (t >= 5.40 && t < 8.35) {
      x = 0.05; z = -0.55; ry = 0.05; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {armR: [48, -22, 24], armL: [48, 22, -24]}; loop = 'breathe_panic';
    } else if (t >= 10.85 && t < 12.35) {
      // pw2: Super-Silver Speed dashing across plaza with cyan lines!
      const u = (t - 10.85) / 1.50;
      x = Math.sin(u * Math.PI * 2.2) * 0.95; z = -0.25;
      ry = Math.cos(u * Math.PI * 2.2) >= 0 ? 1.55 : -1.55;
      run = 1; ({walk, stride} = locomotion(u * 4.5, true, 'sprint', 0.50));
      face = 'hd:super_happy_joy'; expr = 'grin';
    } else if (t >= 19.65 && t < 25.00) {
      x = 0.95; z = 0.25; ry = -1.15; face = 'hd:smug'; expr = 'laugh';
      pose = {armR: [84, -12, 18], armL: [24, 12, -14]}; loop = 'laugh_bounce';
    } else if (t >= 37.30 && t < 39.25) {
      // cr1: Krishnan flying sideways & splatting into stacked cardboard boxes!
      const fall = seg(t, 37.35, 38.40);
      x = lerp(0.90, 2.05, fall); z = lerp(0.80, 1.70, fall);
      y = Math.sin(fall * Math.PI) * 0.55; ry = 1.15;
      face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {torso: [-65 * fall, 18, 24], armR: [115, -32, 34], armL: [110, 32, -34], legR: [55 * fall, 0, 14], legL: [-28 * fall, 0, -14]};
    } else if (t >= 43.00 && t < 49.40) {
      x = 2.15; z = 0.45; ry = 1.15;
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:p22_shock_freeze'; expr = pwrOn ? 'wow' : 'scared';
      pose = pwrOn ? {armR: [68, -20, 24], armL: [-34, 14, -18]} : {armR: [18, -10, 14], armL: [18, 10, -14]};
    } else if (t >= 49.40 && t < 53.50) {
      x = -3.50; z = -4.45; ry = -2.25; face = 'hd:p22_shock_freeze'; expr = 'scared';
    } else if (t >= 53.50 && t < 63.30) {
      x = 0.00; z = -0.55; ry = 0.05;
      face = t < 58.50 ? 'hd:p22_shock_freeze' : 'hd:friendly_smile'; expr = t < 58.50 ? 'scared' : 'smile';
      pose = t < 58.50 ? {armR: [106, -16, 20], armL: [106, 16, -20]} : {armR: [28, -10, 14], armL: [28, 10, -14]};
    } else if (t >= 63.30 && t < 67.35) {
      x = 0.05; z = -0.50; ry = 0.08; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [14, 0, 0], head: [20, 0, 0], armR: [16, 12, -14], armL: [16, -12, 14]};
    } else if (t >= 67.35 && t < 70.90) {
      x = 0.00; z = 0.40; ry = 1.45; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [16, 0, 0], head: [18, 0, 0], armR: [68, 12, -16], armL: [68, -12, 16]};
    } else if (t >= 82.65 && t < 85.85) {
      // fn1: Super-speed cup washing back & forth along Tea Kadai counter!
      const u = (t - 82.65) / 3.20;
      x = -5.15 + Math.sin(u * Math.PI * 5.0) * 0.65; z = -5.75;
      ry = Math.cos(u * Math.PI * 5.0) >= 0 ? 1.50 : -1.50;
      run = 1; ({walk, stride} = locomotion(u * 8.0, true, 'sprint', 0.50));
      face = 'hd:happy_d_face'; expr = 'smile';
      pose = {armR: [86, 12, -16], armL: [72, -12, 16]};
    } else {
      x = -7.80; z = 8.40; ry = 0;
    }

    P.push({
      who: 'krishnan_silver', p: [x, y, z], ry, walk, stride, run,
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

    if (t < 1.35) {
      x = 1.10; z = -0.45; ry = -0.10;
    } else if (t >= 5.40 && t < 8.35) {
      x = 0.80; z = -0.55; ry = -0.08; face = 'hd:p22_shock_freeze'; expr = 'scared';
      pose = {armR: [50, -24, 24], armL: [50, 24, -24]}; loop = 'breathe_panic';
    } else if (t >= 12.35 && t < 14.55) {
      // pw3: Arjun lifting scooter overhead with green particles!
      x = 1.35; z = -0.45; ry = 0.12; face = 'hd:super_happy_joy'; expr = 'grin';
      pose = {torso: [-6, 0, 0], armR: [164, -8, 10], armL: [164, 8, -10]};
    } else if (t >= 29.15 && t < 32.25) {
      const k = seg(t, 29.60, 32.10);
      x = lerp(2.05, 3.15, k); z = 0.45; ry = 1.55;
      ({walk, stride} = locomotion(k * 1.15, true, 'walk', 0.42));
      face = 'hd:smug'; expr = 'angry';
      pose = {torso: [14, 0, 0], armR: [86, -12, 14], armL: [86, 12, -14]};
    } else if (t >= 39.25 && t < 41.15) {
      // cr2: Scooter crashed onto Arjun foot -> hopping in shock!
      x = 0.25; z = -0.20; ry = 0.18; face = 'hd:p22_shock_freeze'; expr = 'scared';
      const hop = Math.abs(Math.sin((t - 39.25) * 10));
      pose = {torso: [18, 0, 8], armR: [78, 16, -24], armL: [84, -18, 22], legR: [64 * hop, 0, 12]};
    } else if (t >= 43.00 && t < 49.40) {
      x = 2.60; z = -0.05; ry = 1.25;
      face = pwrOn ? 'hd:joyous_surprise' : 'hd:p22_shock_freeze'; expr = pwrOn ? 'wow' : 'scared';
      pose = pwrOn ? {armR: [142, -12, 16], armL: [142, 12, -16]} : {armR: [24, -10, 14], armL: [24, 10, -14]};
    } else if (t >= 49.40 && t < 53.50) {
      x = -3.15; z = -4.65; ry = -2.35; face = 'hd:p22_shock_freeze'; expr = 'scared';
    } else if (t >= 53.50 && t < 63.30) {
      x = 0.90; z = -0.45; ry = -0.15;
      face = t < 58.50 ? 'hd:p22_shock_freeze' : 'hd:friendly_smile'; expr = t < 58.50 ? 'scared' : 'smile';
      pose = t < 58.50 ? {armR: [108, -14, 18], armL: [108, 14, -18]} : {armR: [26, -10, 14], armL: [26, 10, -14]};
    } else if (t >= 63.30 && t < 67.35) {
      x = 0.80; z = -0.50; ry = -0.08; face = 'hd:p22_guilt_sorry'; expr = 'sad';
      pose = {torso: [14, 0, 0], head: [20, 0, 0], armR: [18, 12, -14], armL: [18, -12, 14]};
    } else if (t >= 82.65 && t < 85.85) {
      // fn1: Helping carry water pot cheerfully beside Tea Kadai counter
      x = -6.20; z = -5.80; ry = 0.45; face = 'hd:friendly_smile'; expr = 'smile';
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
  if (t >= 25.00 && t < 29.15) {
    // Paati giving warm hot tea to Karthik on bench
    P.push({
      who: 'mrsgreen', p: [-4.80, 0, -4.75], ry: 0.42, sit: 1, sitFix: true,
      expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: 25.00, pose: {head: [4, 14, 0], armR: [66, -14, 18], armL: [24, 10, -12]}, ease: 'smooth', loop: 'idle_breathe'}]),
    });
    P.push({
      who: 'nair', p: [-5.40, 0, -5.85], ry: 0.25,
      expr: 'smile', face: 'hd:friendly_smile', t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: 25.00, pose: {armR: [54, -10, 14], armL: [26, 8, -12]}, ease: 'smooth', loop: 'idle_breathe'}]),
    });
  } else if (t >= 49.40 && t < 53.50) {
    // Tea Master Nair dropping truth bomb sternly outside Tea Kadai!
    P.push({
      who: 'nair', p: [-4.65, 0, -5.60], ry: 0.35,
      expr: 'angry', face: 'hd:shocked', t, blink: true, talk,
      anim: evalAnim(t, [{at: 49.40, pose: {torso: [8, 0, 0], armR: [96, -14, 16], armL: [42, 12, -16]}, ease: 'smooth', loop: 'idle_breathe'}]),
    });
  } else if (t >= 82.65) {
    if (t >= 89.80) {
      // fn3: Paati belly-laughing beside Karthik on wooden tea bench!
      P.push({
        who: 'mrsgreen', p: [-4.62, 0, -4.75], ry: 0.18, sit: 1, sitFix: true,
        expr: 'laugh', face: 'hd:laughing_fun_face', t, blink: false, talk: 0,
        anim: evalAnim(t, [{at: 89.80, pose: {head: [-10, 10, 0], armR: [58, -14, 18], armL: [42, 10, -14]}, ease: 'smooth', loop: 'laugh_bounce'}]),
      });
    }
    P.push({
      who: 'nair', p: [-5.80, 0, -5.90], ry: 0.25,
      expr: 'laugh', face: 'hd:overjoyed_smile', t, blink: true, talk: 0,
      anim: evalAnim(t, [{at: 82.65, pose: {armR: [44, -12, 14], armL: [34, 10, -12]}, ease: 'smooth', loop: 'laugh_bounce'}]),
    });
  }

  return P;
}
