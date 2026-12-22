import {END_REAL, SHOT_REAL} from './timeline';

export type CutDef = [number, string];
const ORDER = ['hook','price','world','me','trigger','refuse','escalate','stop','storm','escape','empty','twist','callback'] as const;
export const CUTS: CutDef[] = ORDER.map((name) => [SHOT_REAL[name] ?? 0, name]);

export function cutAt(t: number): {name: string; t0: number; t1: number; u: number; i: number} {
  let i = 0;
  for (let k = 0; k < CUTS.length; k++) if (t >= CUTS[k][0]) i = k;
  const t0 = CUTS[i][0];
  const t1 = i + 1 < CUTS.length ? CUTS[i + 1][0] : END_REAL;
  const u = Math.min(1, Math.max(0, (t - t0) / Math.max(0.001, t1 - t0)));
  return {name: CUTS[i][1], t0, t1, u, i};
}
