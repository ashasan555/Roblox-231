// 21_2026_pattaasu_box — Audio-locked choreography for Krishnan, Kulla Kadhir, Karthik, Nair & Arjun (89.87s).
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
  'tired_face', 'adoration', 'ny_soot_cough', 'ny_soot_shocked', 'ny_soot_respect',
  'ny_depressed_empty', 'ny_broken_resign', 'ny_teary_open_smile', 'ny_teary_healing_smile',
]);

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 23.92 + f / 30 / 3600, nStoryCars: 0};
}

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm01 = (x: number) => { const v = cl01(x); return v * v * (3 - 2 * v); };
const seg = (t: number, a: number, b: number) => sm01((t - a) / Math.max(0.001, b - a));
const mouthAt = (t: number) => MOUTH[Math.min(MOUTH.length - 1, Math.max(0, Math.round(t * 30)))] ?? 0;

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const c = cutAt(t);
  const talk = mouthAt(t);
  const P: RobloxP[] = [];

  // ---- 39.00..46.80s: Sepia MEMORY_WINDOWS flashback — lone depressed Karthik sitting by rejected letter & coin bowl
  if (t >= 39.00 && t < 46.80) {
    const wipe = seg(t, 42.20, 44.20);
    P.push({
      who: 'karthik', p: [-3.15, 0.10, -2.55], ry: 0.25, sit: 1, sitFix: true,
      expr: 'sad', face: wipe > 0.35 ? 'hd:ny_depressed_empty' : 'hd:tired_face',
      t, blink: false,
      anim: evalAnim(t, [{
        at: 39.00,
        pose: wipe > 0.35
          ? {torso: [20, 0, 0], head: [22, 0, -4], armR: [104, 14, -26], armL: [46, 18, -24]}
          : {torso: [24, 0, 0], head: [24, 0, 0], armR: [58, 18, -28], armL: [58, -18, 28]},
        ease: 'smooth', loop: 'breathe_panic',
      }]),
      talk: 0,
    });
    return P;
  }

  // ---- Background townsfolk near familiar Nair Tea Kadai (x=-5.2..-3.6, z=-6.2..-5.0)
  const skyLook = t >= 63.40 && t < 68.55;
  const cheer = t >= 64.00 || (t >= 19.35 && t < 21.30);
  P.push({
    who: 'nair', p: [-4.65, 0, -6.45], ry: skyLook ? 3.10 : 0.36,
    expr: cheer ? 'laugh' : 'smile', face: cheer ? 'hd:overjoyed_smile' : 'hd:friendly_smile',
    t, blink: false,
    anim: evalAnim(t, [{
      at: c.t0,
      pose: skyLook
        ? {head: [-24, 0, 0], torso: [-8, 0, 0], armR: [92, -16, 22], armL: [88, 16, -22]}
        : {armR: [40, -12, 16], armL: [24, 10, -14]},
      ease: 'smooth', loop: cheer ? 'laugh_bounce' : 'idle_breathe',
    }]),
    talk: 0,
  });
  P.push({
    who: 'arjun', p: [-3.40, 0, -5.85], ry: skyLook ? 3.05 : 0.42,
    expr: cheer ? 'laugh' : 'smile', face: cheer ? 'hd:super_happy_joy' : 'hd:happy_d_face',
    t, blink: false,
    anim: evalAnim(t, [{
      at: c.t0,
      pose: skyLook
        ? {head: [-26, 0, 0], torso: [-10, 0, 0], armR: [108, -18, 22], armL: [104, 18, -22]}
        : {armR: [28, -8, 12], armL: [26, 8, -12]},
      ease: 'smooth', loop: cheer ? 'laugh_bounce' : 'idle_breathe',
    }]),
    talk: 0,
  });

  // ---- Hero 1: Krishnan (kid)
  {
    let x = 1.45; let z = -3.10; let ry = 0.22; let walk = 0; let stride = 0; let run = 0;
    let face = 'hd:happy_d_face'; let expr: RobloxP['expr'] = 'smile';
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [22, -10, 14], armL: [18, 10, -12]};

    if (t < 7.10) {
      x = 1.75; z = -3.45; ry = -0.25;
      face = 'hd:chill';
    } else if (t < 16.05) {
      x = 1.45; z = -3.10; ry = 0.22;
      const pointVent = seg(t, 13.30, 14.50);
      face = t > 13.30 ? 'hd:smug' : 'hd:happy_d_face';
      pose = pointVent > 0.2
        ? {torso: [8, 18, 0], head: [-4, 12, 0], armR: [72, -16, 18], armL: [22, 10, -12]}
        : {armR: [56, -16, 20], armL: [44, 14, -18], head: [-4, 0, 3]};
    } else if (t < 19.35) {
      const goDrop = seg(t, 17.65, 19.10);
      x = lerp(-0.95, -0.15, goDrop);
      z = lerp(-3.35, -3.88, goDrop);
      ry = goDrop < 0.15 ? -0.18 : 2.95;
      if (goDrop > 0.04 && goDrop < 0.85) {
        const loco = locomotion(goDrop * 1.35, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      }
      face = 'hd:happy_d_face';
      pose = goDrop > 0.55
        ? {torso: [12, 0, 0], armR: [84 * seg(t, 18.4, 19.1), -8, 12], armL: [24, 8, -12]}
        : {armR: [62, -12, 18], armL: [22, 10, -12]};
    } else if (t < 21.30) {
      // Behind-the-back low wide shot watching golden firework explode in sky!
      x = -0.35; z = -3.20; ry = 3.12;
      face = 'hd:joyous_surprise';
      pose = {head: [-26, 0, 0], torso: [-8, 0, 0], armR: [112, -20, 24], armL: [108, 20, -24]};
    } else if (t < 34.55) {
      x = 1.95; z = -3.35; ry = -0.35;
      const laugh = t >= 31.20;
      face = laugh ? 'hd:hilarious' : 'hd:smug';
      expr = laugh ? 'laugh' : 'smile';
      pose = laugh
        ? {torso: [-10, -16, 0], head: [-10, -12, 5], armR: [68, -22, 22], armL: [54, 18, -18]}
        : {armR: [32, -12, 16], armL: [20, 8, -12]};
    } else if (t < 63.40) {
      x = 1.65; z = -3.20; ry = -0.45;
      face = t > 52.65 ? 'hd:nervous' : 'hd:thinking';
      expr = t > 52.65 ? 'worried' : 'neutral';
      pose = {head: [8, -18, 0], armR: [24, -8, 12], armL: [22, 8, -12]};
    } else if (t < 68.55) {
      // 12:00 sky eruption behind-cast low wide shot!
      x = -1.15; z = -2.45; ry = 3.12;
      face = 'hd:joyous_surprise'; expr = 'laugh';
      pose = {head: [-28, 0, 0], torso: [-10, 0, 0], armR: [118, -22, 24], armL: [114, 22, -24]};
    } else if (t < 74.30) {
      x = -1.25; z = -2.95; ry = t < 70.75 ? 2.90 : 0.25;
      face = 'hd:adoration'; expr = 'smile';
      pose = {head: [-16, 0, 0], torso: [-4, 0, 0], armR: [42, -14, 16], armL: [34, 14, -16]};
    } else if (t < 84.00) {
      x = -0.85; z = -2.85; ry = 0.16;
      face = 'hd:overjoyed_smile'; expr = 'laugh';
      pose = {torso: [-4, 10, 0], head: [-6, 8, 4], armR: [76, -18, 22], armL: [52, 16, -18]};
    } else {
      // Finale low wide sky loop
      x = -1.05; z = -2.45; ry = 3.08;
      face = 'hd:overjoyed_smile'; expr = 'laugh';
      pose = {head: [-26, 0, 0], torso: [-8, 0, 0], armR: [112, -20, 22], armL: [108, 20, -22]};
    }
    P.push({
      who: 'kid', p: [x, 0, z], ry, walk, stride, run, expr, face, t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose, ease: 'smooth', loop: t >= 74.3 || (t >= 31.2 && t < 34.5) ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: t >= 7.10 && t < 16.05 ? talk * 0.55 : 0,
    });
  }

  // ---- Hero 2: Kulla Kadhir (leo) with soot continuity!
  {
    let x = 0.95; let z = -3.35; let ry = 0.12; let walk = 0; let stride = 0; let run = 0;
    let face = 'hd:happy_d_face'; let expr: RobloxP['expr'] = 'grin';
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {armR: [22, -10, 12], armL: [20, 10, -12]};

    if (t < 19.35) {
      x = 1.95; z = -3.65; ry = -0.35;
      face = 'hd:chill'; expr = 'smile';
    } else if (t < 21.30) {
      x = 0.75; z = -3.05; ry = 3.10;
      face = 'hd:joyous_surprise';
      pose = {head: [-28, 0, 0], torso: [-8, 0, 0], armR: [112, -22, 24], armL: [108, 22, -24]};
    } else if (t < 27.70) {
      x = 1.15; z = -3.10; ry = 0.18;
      face = 'hd:smug'; expr = 'grin';
      pose = {torso: [-6, -8, 0], head: [-6, 4, 4], armR: [68, -16, 18], armL: [62, 16, -18]};
    } else if (t < 29.75) {
      const jam = seg(t, 27.80, 29.40);
      x = lerp(1.15, 0.25, jam); z = lerp(-3.10, -3.92, jam); ry = jam < 0.15 ? 0.18 : 2.98;
      if (jam > 0.04 && jam < 0.85) {
        const loco = locomotion(jam * 1.25, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      }
      face = 'hd:smug';
      pose = {torso: [14 * jam, 0, 0], armR: [88 * jam + 30 * (1 - jam), -10, 12], armL: [84 * jam + 24 * (1 - jam), 10, -12]};
    } else if (t < 34.55) {
      // POOF!! Soot explosion blasts Kadhir backward facing camera with custom ny_soot_cough!
      const recoil = seg(t, 29.75, 30.35);
      x = 0.35; z = lerp(-3.80, -3.50, recoil); ry = 0.15;
      face = 'hd:ny_soot_cough'; expr = 'scared';
      pose = {torso: [-16 * recoil, 0, 0], head: [-14 * recoil, 0, 6], armR: [74, -28, 36], armL: [72, 28, -36], drop: 0.10 * recoil};
    } else if (t < 63.40) {
      // Soot smudge remains subtly! Wait: keeps ny_soot_shocked or nervous soot look while watching Karthik
      x = -0.75; z = -3.45; ry = -0.18;
      face = t > 54.0 ? 'hd:ny_soot_shocked' : 'hd:nervous';
      expr = 'neutral';
      pose = {head: [6, -12, 0], armR: [20, -6, 12], armL: [20, 6, -12]};
    } else if (t < 68.55) {
      // 12:00 sky eruption behind cast low wide shot
      x = 0.05; z = -2.35; ry = 3.12;
      face = 'hd:ny_soot_shocked';
      pose = {head: [-28, 0, 0], torso: [-8, 0, 0], armR: [110, -20, 22], armL: [106, 20, -22]};
    } else if (t < 74.30) {
      x = -0.55; z = -3.05; ry = t < 72.75 ? 2.95 : 0.22;
      face = 'hd:ny_soot_shocked'; expr = 'wow';
      pose = {head: [-14, 0, 0], torso: [-6, 0, 0], armR: [54, -18, 22], armL: [48, 18, -22]};
    } else if (t < 84.00) {
      // Runs enthusiastically over to Karthik saying "Respect maamey!" -> warm handshake + smile!
      const runTo = seg(t, 74.35, 75.80);
      x = lerp(-0.55, 0.05, runTo); z = lerp(-3.05, -2.50, runTo);
      ry = runTo < 0.88 ? 0.95 : 0.65;
      if (runTo > 0.02 && runTo < 0.90) {
        const loco = locomotion(runTo * 1.15, true, 'run');
        walk = loco.walk; stride = loco.stride; run = loco.run;
      }
      face = 'hd:ny_soot_respect'; expr = 'laugh';
      pose = {torso: [6, 16, 0], head: [-6, 14, 4], armR: [82, -10, 14], armL: [38, 14, -16]};
    } else {
      x = -0.10; z = -2.45; ry = 3.12;
      face = 'hd:ny_soot_respect'; expr = 'laugh';
      pose = {head: [-26, 0, 0], torso: [-8, 0, 0], armR: [116, -22, 24], armL: [108, 20, -22]};
    }
    P.push({
      who: 'leo', p: [x, 0, z], ry, walk, stride, run, expr, face, t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose, ease: 'smooth', loop: t >= 75.8 ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: 0,
    });
  }

  // ---- Hero 3: Karthik (relatable depressed young man -> teary healing smile!)
  {
    let x = -3.15; let y = 0.10; let z = -2.55; let ry = 0.25;
    let sit = 1; let sitFix = true; let walk = 0; let stride = 0;
    let face = 'hd:ny_depressed_empty'; let expr: RobloxP['expr'] = 'sad';
    let pose: Parameters<typeof evalAnim>[1][number]['pose'] = {torso: [22, 0, 0], head: [22, 0, 0], armR: [54, -14, 20], armL: [54, 14, -20]};

    if (t < 47.00) {
      x = -3.15; y = 0.10; z = -2.55; ry = 0.25; sit = 1; sitFix = true;
      face = t < 36.80 ? 'hd:tired_face' : 'hd:ny_depressed_empty';
      pose = {torso: [22, 0, 0], head: [22, 0, -3], armR: [56, -12, 22], armL: [56, 12, -22]};
    } else if (t < 52.65) {
      // Stands up trembling at 11:59, writes tiny line, walks to Pattaasu Box and drops note
      sit = 0; sitFix = false; y = 0;
      const walkDrop = seg(t, 49.60, 51.80);
      x = lerp(-2.20, -0.15, walkDrop);
      z = lerp(-2.95, -3.88, walkDrop);
      ry = walkDrop < 0.15 ? 0.22 : (walkDrop < 0.85 ? 1.85 : 2.98);
      if (walkDrop > 0.04 && walkDrop < 0.86) {
        const loco = locomotion(walkDrop * 2.35, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      }
      face = 'hd:nervous'; expr = 'worried';
      pose = walkDrop > 0.82
        ? {torso: [12, 0, 0], armR: [80 * seg(t, 51.6, 52.2), -10, 14], armL: [24, 10, -14], head: [10, 0, 0]}
        : {torso: [14, 0, 0], head: [16, 0, 0], armR: [62, -10, 18], armL: [58, 10, -18]};
    } else if (t < 61.10) {
      // False failure! Light goes off -> heartbroken resignation -> walks slowly away toward camera/exit!
      sit = 0; sitFix = false; y = 0;
      const turnAway = seg(t, 56.80, 58.00);
      const walkAway = seg(t, 58.90, 61.10);
      x = lerp(0.25, 1.35, walkAway);
      z = lerp(-3.20, -2.15, walkAway);
      ry = lerp(2.60, 0.28, turnAway);
      if (walkAway > 0.04) {
        const loco = locomotion(walkAway * 1.65, true, 'walk');
        walk = loco.walk; stride = loco.stride;
      }
      face = 'hd:ny_broken_resign'; expr = 'sad';
      pose = {torso: [18, 0, 0], head: [20, 0, -4], armR: [20, -6, 10], armL: [20, 6, -10]};
    } else if (t < 68.55) {
      // Pauses at "Twelve o'clock!", spins around in wonder as entire sky erupts in GOLD!
      sit = 0; sitFix = false; y = 0;
      const spin = seg(t, 63.10, 64.10);
      x = lerp(1.35, 1.10, spin); z = -2.45;
      ry = lerp(0.28, 3.12, spin);
      face = spin > 0.5 ? 'hd:ny_teary_open_smile' : 'hd:shocked';
      expr = spin > 0.5 ? 'smile' : 'wow';
      pose = {head: [-26 * spin, 0, 0], torso: [-6 * spin, 0, 0], armR: [44, -14, 16], armL: [40, 14, -16]};
    } else if (t < 74.30) {
      sit = 0; sitFix = false; y = 0;
      x = 1.10; z = -2.65; ry = 2.90;
      face = 'hd:ny_teary_open_smile'; expr = 'smile';
      pose = {head: [-14, 0, 0], torso: [-4, 0, 0], armR: [32, -10, 14], armL: [30, 10, -14]};
    } else if (t < 84.00) {
      // Shakes hands with Kadhir ("Respect maamey!") -> bright genuine healing smile!
      sit = 0; sitFix = false; y = 0;
      x = 0.98; z = -2.45; ry = t < 77.6 ? -0.52 : 0.14;
      const smileDeep = seg(t, 77.60, 78.60);
      face = smileDeep > 0.35 ? 'hd:ny_teary_healing_smile' : 'hd:ny_teary_open_smile';
      expr = 'laugh';
      pose = t < 77.6
        ? {torso: [4, -16, 0], head: [-4, -14, 4], armR: [76, -12, 16], armL: [28, 12, -14]}
        : {torso: [-4, 0, 0], head: [-8, 0, 4], armR: [54, -16, 20], armL: [50, 16, -20]};
    } else {
      // Finale low wide sky loop with all friends looking up smiling under 2027 fireworks!
      sit = 0; sitFix = false; y = 0;
      x = 0.85; z = -2.45; ry = 3.12;
      face = 'hd:ny_teary_healing_smile'; expr = 'laugh';
      pose = {head: [-26, 0, 0], torso: [-8, 0, 0], armR: [108, -18, 22], armL: [104, 18, -22]};
    }

    P.push({
      who: 'karthik', p: [x, y, z], ry, walk, stride, sit, sitFix, expr, face, t, blink: false,
      anim: evalAnim(t, [{at: c.t0, pose, ease: 'smooth', loop: t >= 78.2 ? 'laugh_bounce' : 'idle_breathe'}]),
      talk: 0,
    });
  }

  return P;
}
