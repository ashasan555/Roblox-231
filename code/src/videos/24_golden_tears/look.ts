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
  if (t >= 19.25 && t < 45.50) return 0.28; // Kollywood emotional late-afternoon cool/warm contrast at clinic
  if (t >= 45.50) return 0.02;               // radiant golden-hour release & finale
  return 0.00;                               // sunlit Tamil bazaar street opening
};
