import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'roblox'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3, 0] as [number, number, number],
  lampPt: [0, 3, 0] as [number, number, number],
  cool: [0, 3, 0] as [number, number, number],
  warm: [0, 3, 0] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= 19.25 && t < 44.75) return 0.36; // warm emotional late-afternoon clinic mood
  if (t >= 44.75) return 0.02;               // glowing golden-hour warmth on release & finale
  return 0.00;                               // crisp sunny plaza opening
};
