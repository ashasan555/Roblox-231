import type {Tod} from '../../engine/look/look';

// Warm golden town evening -> soft rain memory blue -> golden emotional uplift
export const TOD: [number, Tod][] = [
  [0, 'rbxdayin'],
  [50.60, 'rbxnight'],   // rain memory / twilight emotional dip
  [61.30, 'rbxkitchen'], // golden plane warm uplift
  [67.70, 'rbxdayin'],   // aerial golden hour celebration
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

export const MOOD = (_f: number) => 0.45;
