// 07 CURRENT CUT KNOCK — staging & Roblox character states (spoken vernacular Tanglish horror).
// Uses Bedroom interior (ROOM_P = [0,0,9]), Kitchen interior (ROOM_P = [0,0,9]), and Suburb night exterior.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 23.9 + f / 30 / 600, nStoryCars: 0};
}

const sm = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / Math.max(1e-4, b - a)));
  return x * x * (3 - 2 * x);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const EXT_SHOTS = new Set(['hook', 'price', 'world2', 'empty']);
export const KITCHEN_SHOTS = new Set(['planted']);
// All other shots happen in the dark bedroom/hallway interior at ROOM_P = [0, 0, 9]
export const DOOR_WORLD: [number, number, number] = [0.52, 0, 6.88];

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const n = shotAt(f).name;
  const P: RobloxP[] = [];

  if (n === 'hook') {
    // Tense street establishing: kid watching the dark porch nervously
    P.push({who: 'kid', p: [-0.8, 0, 7.6], ry: 0.4, expr: 'worried', t, blink: true, look: -0.25});
    P.push({who: 'leo', p: [0.2, 0, 7.9], ry: -0.35, expr: 'neutral', t, blink: true});
    return P;
  }
  if (n === 'price') {
    // Shadowy faceless figure lurking near the curb behind a glowing streetlamp
    P.push({who: 'icecream', p: [1.5, 0, 10.6], ry: -Math.PI * 0.85, expr: 'blank', lean: 0.08, nod: 0.14, t});
    return P;
  }
  if (n === 'world2') {
    // Neighbor uncle's empty slippers on porch; maya & sam peeking scared from afar
    P.push({who: 'maya', p: [-1.4, 0, 8.2], ry: Math.PI * 0.35, expr: 'scared', t, blink: true});
    P.push({who: 'sam', p: [-2.1, 0, 8.5], ry: Math.PI * 0.32, expr: 'worried', t, blink: true});
    return P;
  }
  if (n === 'empty') {
    // Porch looks completely empty; leo smirks relieved while kid stays tense
    P.push({who: 'leo', p: [0.25, 0, 7.6], ry: -0.2, expr: 'grin', t, blink: true});
    P.push({who: 'kid', p: [-0.65, 0, 7.85], ry: 0.35, expr: 'worried', t, blink: true, nod: 0.1});
    return P;
  }
  if (n === 'planted') {
    // Kitchen flashback: mom warning kid seriously (mouth anim driven in set.tsx)
    return P;
  }
  if (n === 'world1') {
    // Kid alone under slowing ceiling fan looking up scared
    P.push({who: 'kid', p: [0.0, 0, 9.2], ry: 0.15, expr: 'worried', nod: -0.32, t, blink: true});
    return P;
  }
  if (n === 'world3' || n === 'rule') {
    // Focused on the door + warning note; kid backs away watching door gap
    P.push({who: 'kid', p: [-0.45, 0, 9.35], ry: 2.35, expr: 'scared', t, blink: true, lean: -0.05});
    return P;
  }
  if (n === 'me') {
    // Weak hero with torch peeking near table/floor
    P.push({who: 'kid', p: [-0.15, 0, 9.35], ry: 0.35, expr: 'worried', nod: 0.18, lean: 0.08, t, blink: true,
      hands: {r: {at: [-0.22, 0.72, 0.34], fingers: [0, -0.1, 1], palm: [1, 0, 0]}, k: 0.9}});
    return P;
  }
  if (n === 'oneday') {
    // Power cuts suddenly, ceiling fan dies; kid & leo startled in bed area
    P.push({who: 'kid', p: [-0.2, 0, 9.45], ry: 0.6, expr: 'scared', nod: -0.22, t, blink: true});
    P.push({who: 'leo', p: [0.75, 0, 9.65], ry: -0.35, expr: 'wow', nod: -0.2, t, blink: true});
    return P;
  }
  if (n === 'knock') {
    // Door rattles; both freeze staring at the front door
    P.push({who: 'kid', p: [-0.35, 0, 9.35], ry: 2.3, expr: 'scared', t, blink: false});
    P.push({who: 'leo', p: [0.55, 0, 9.1], ry: 2.65, expr: 'worried', t, blink: true});
    return P;
  }
  if (n === 'dadvoice') {
    // Brother smiles thinking it's Dad; kid terrified
    P.push({who: 'leo', p: [0.65, 0, 8.75], ry: 2.85, expr: 'smile', t, blink: true});
    P.push({who: 'kid', p: [-0.35, 0, 9.4], ry: 2.35, expr: 'scared', t, blink: false});
    return P;
  }
  if (n === 'argue') {
    // Kid tries reaching out warning brother; brother laughs walking toward latch
    P.push({who: 'leo', p: [0.95, 0, 8.15], ry: 2.9, expr: 'grin', lean: 0.06, t, blink: true,
      hands: {r: {at: [-0.2, 0.95, 0.35], fingers: [0, 0, 1]}, k: 0.8}});
    P.push({who: 'kid', p: [-0.15, 0, 9.2], ry: 2.35, expr: 'scared', lean: 0.14, t, blink: false,
      hands: {l: {at: [0.22, 0.9, 0.38], fingers: [0, 0.1, 1]}, k: 0.9}});
    return P;
  }
  if (n === 'open') {
    // Door swings open; leo stands right at the doorway smiling
    P.push({who: 'leo', p: [0.52, 0, 7.65], ry: Math.PI, expr: 'neutral', t, blink: true});
    P.push({who: 'kid', p: [-0.25, 0, 8.7], ry: 2.55, expr: 'scared', t, blink: false});
    return P;
  }
  if (n === 'foot') {
    // Kid shakes, aims torch straight DOWN at the doorway floor
    P.push({who: 'kid', p: [-0.15, 0, 8.55], ry: 2.45, expr: 'scared', nod: 0.42, lean: 0.16, t, blink: false,
      hands: {r: {at: [-0.2, 0.62, 0.36], fingers: [0, -0.5, 1]}, k: 0.95}});
    P.push({who: 'leo', p: [0.95, 0, 7.95], ry: -2.4, expr: 'smile', nod: 0.1, t, blink: true});
    return P;
  }
  if (n === 'twist') {
    // ONE-PICTURE HORROR TWIST: wet muddy slippers point INSIDE, and tall faceless shadow stands frozen in corner right behind them!
    const peek = sm(0.0, 0.8, (t % 10));
    P.push({who: 'kid', p: [-0.4, 0, 8.95], ry: 0.45, expr: 'scared', lean: -0.06, nod: -0.08, t, blink: false});
    P.push({who: 'leo', p: [0.25, 0, 8.65], ry: -0.25, expr: 'wow', t, blink: false});
    P.push({who: 'icecream', p: [lerp(1.25, 1.05, peek), 0, 8.2], ry: -0.45, expr: 'blank', lean: 0.14, nod: 0.22, t});
    return P;
  }
  // callback: terrified close-up + faceless silhouette looming directly behind shoulder
  P.push({who: 'kid', p: [-0.25, 0, 8.95], ry: 0.12, expr: 'scared', nod: 0.05, t, blink: false});
  P.push({who: 'icecream', p: [0.75, 0, 8.35], ry: -0.35, expr: 'blank', lean: 0.18, nod: 0.25, t});
  return P;
}
