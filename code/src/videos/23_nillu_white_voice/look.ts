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
  if (t >= 23.60 && t < 38.85) return 0.68; // cozy warm night bedroom
  if (t >= 38.85 && t < 55.00) return 0.44; // atmospheric dusk market street
  if (t >= 76.30 && t < 82.65) return 0.84; // dramatic monochrome time-freeze
  if (t >= 55.00 && t < 85.00) return 0.04; // sunlit classroom
  return 0.00;                              // radiant sunlit plaza & golden finale
};
