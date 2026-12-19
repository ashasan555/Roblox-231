// 05 NIGHT BUS SEAT 7 — staging. Night street + bus stop. One weak hero (kid) confuses 6/9, sits on seat 9
// but a ghost passenger's feet don't touch the floor. Full 82s, one continuous night scene.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const K: CarP[] = [{p: [30.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 23.5 + f / 30 / 600, nStoryCars: K.length};
}
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// bus stop position on sidewalk
export const STOP_X = 0, STOP_Z = 6.8;
// bus (a parked car stands in for bus body; we stage people around it)
export const BUS_X = 2.5, BUS_Z = 9.8;

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const P: RobloxP[] = [];
  // CROWD extras standing at stop early (world/oneday) then gone
  if (t < 40) {
    const fade = 1 - sm(36, 40, t);
    if (fade > 0) {
      P.push({who: 'maya', p: [-2.2, 0, STOP_Z], ry: Math.PI/2, expr: 'neutral', t});
      P.push({who: 'sam', p: [-3.0, 0, STOP_Z+0.4], ry: Math.PI/2, expr: 'smile', t});
      P.push({who: 'nina', p: [-1.4, 0, STOP_Z-0.2], ry: Math.PI/2, expr: 'neutral', t});
    }
  }
  // HERO kid arrives and waits
  const kidArrive = sm(36.5, 39.5, t);
  const kidX = lerp(-10, STOP_X - 0.6, kidArrive);
  const kidSit = sm(53.5, 55.0, t); // sits down on "seat" moment
  const kidScared = sm(60.0, 62.0, t);
  // position: at stop then moves to bus seat area (represented as bench/spot near bus)
  const seatX = BUS_X - 1.2, seatZ = 7.2;
  const toSeat = sm(49.0, 53.5, t);
  const kx = lerp(kidX, seatX, toSeat);
  const kz = lerp(STOP_Z, seatZ, toSeat);
  const sitY = kidSit * 0.45; // lower when seated
  const lookDown = sm(63.5, 65.0, t);
  const relief = sm(66.5, 67.5, t);
  const terror = sm(69.0, 71.5, t);
  const expr = terror > 0.5 ? 'scared' : relief > 0.5 ? 'wow' : kidScared > 0.5 ? 'worried' : (t > 40 && t < 49 ? 'worried' : 'neutral');
  const headLook = lookDown > 0 ? -0.5 * lookDown : 0; // look down at feet
  const nod = terror > 0 ? -0.25 * terror : 0;
  // walking anim before sitting
  const walk = toSeat < 1 && toSeat > 0 ? (toSeat * 6) : (kidArrive < 1 ? kidArrive * 5 : 0);
  const stride = kidSit > 0.5 ? 0 : 1;
  P.push({who: 'kid', p: [kx, 0, kz], ry: toSeat > 0.1 ? -Math.PI/2 + sm(49,50,t)*(-Math.PI/2) : Math.PI/2, walk, stepLen: 0.5, stride, expr: expr as any, t, nod, look: 0,
    sit: kidSit > 0.5 ? 0.45 : undefined,
  });

  // GHOST PASSENGER appears next to kid after he sits (seat 7 ghost) - visible from twist onward
  if (t > 55.5) {
    const ghostIn = sm(55.5, 57.0, t);
    const gx = seatX + 0.75, gz = seatZ;
    // floating: feet don't touch floor (y lifted)
    const floatY = 0.28 + Math.sin(t * 1.5) * 0.03;
    P.push({who: 'ollie', p: [gx, floatY, gz], ry: -Math.PI/2, expr: 'blank', t, lean: 0.05,
      sit: 0.45, // sitting pose but floating
    });
  }

  // DAD in planted flashback (32-36s) standing near stop
  if (t > 32 && t < 36.5) {
    const a = sm(32,32.5,t) * (1-sm(36,36.5,t));
    if (a > 0) P.push({who: 'dad', p: [STOP_X + 1.5, 0, STOP_Z - 0.5], ry: -Math.PI/2 + 0.4, expr: 'smile', talk: 1, t});
  }

  // DRIVER silhouette hinted (static) near bus front during bus shots
  if (t > 40 && t < 60) {
    P.push({who: 'mrsgreen', p: [BUS_X + 2.2, 0, BUS_Z - 0.2], ry: Math.PI, expr: 'blank', t});
  }
  return P;
}
