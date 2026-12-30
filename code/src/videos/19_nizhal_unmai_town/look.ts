import type {Tod} from '../../engine/look/look';

// Warm golden-hour sunset across 360-deg open horizon, dipping deeper golden at 33.8s reveal.
export const TOD: [number, Tod][] = [
  [0, 'roblox'],
  [33.80, 'roblox'],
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
