import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const K: CarP[] = [];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 0.1 + f / 30 / 600, nStoryCars: K.length};
}
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// Karthi (kid, hard of hearing) walks home at night, hears his name, doesn't look back, reaches window.
// Twist: window reflection's mouth calls his name while real mouth closed.
export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const P: RobloxP[] = [];
  // flashback: paati (grandma -> use mom) warns him
  if (t > 33.8 && t < 39.0) {
    P.push({who: 'mom', p: [-1.2, 0, 6.8], ry: Math.PI/2 - 0.3, expr: 'smile', talk: 1, t});
    P.push({who: 'kid', p: [-0.2, 0, 6.9], ry: -Math.PI/2 + 0.2, expr: 'worried', t});
  }
  // main: Karthi walking along street toward "home" (window prop area) 
  const walkStart = 38.9, walkEnd = 57.0;
  const k = sm(walkStart, walkEnd, t);
  const kx = lerp(-10, 1.2, k); // walks left to right toward window at x~1.8
  const kz = 6.9;
  const frozen = (t > 43.8 && t < 46.5) ? sm(43.8,44.2,t)*(1-sm(46.0,46.5,t)) : 0; // freezes when called
  const shake = t > 50 && t < 54 ? 1 : 0;
  const stride = (t > walkStart && t < walkEnd && frozen < 0.5) ? 1 : 0;
  const walk = (kx - (-10)) / 0.5;
  const expr = (t > 60 && t < 64.5) ? 'scared' : (t > 50 && t < 54 ? 'worried' : (t > 43.8 && t < 50 ? 'scared' : 'neutral'));
  // main hero visible in most shots
  if (t < 33.8 || t >= 38.9) {
    const ry = Math.PI/2; // facing right, walking forward (does NOT turn back)
    P.push({who: 'kid', p: [kx, 0, kz], ry, walk: stride ? walk : walk, stepLen: 0.5, stride, expr: expr as any, t, nod: shake ? Math.sin(t*8)*0.08 : 0, look: 0});
  }
  // "caller" silhouette behind him (dark figure) appears during call/tempt but far back
  if (t > 43.5 && t < 54.5) {
    const a = sm(43.5,44.2,t)*(1-sm(53.5,54.5,t));
    if (a > 0.1) P.push({who: 'ollie', p: [-6.5, 0, 6.2], ry: Math.PI/2, expr: 'blank', t, lean: 0.05});
  }
  // reflection "Karthi" in window at twist - represented as another kid facing camera at window pos
  if (t > 57.5 && t < 65.0) {
    const mouthOpen = (t > 61.0 && t < 64.0);
    P.push({who: 'leo', p: [2.0, 0, 6.6], ry: -Math.PI/2 + 0.2, expr: mouthOpen ? 'smile' : 'wow', talk: mouthOpen ? 1 : 0, t});
  }
  return P;
}
