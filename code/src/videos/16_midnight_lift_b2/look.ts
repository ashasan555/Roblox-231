import type {Tod} from '../../engine/look/look';

// Crisp morning daylight ONLY for the morning lift-floor whistle discovery [12.096..14.800];
// dark midnight lift & Ground Lobby everywhere else.
export const TOD: [number, Tod][] = [
  [0, 'rbxnight'],
  [12.096, 'rbxdayin'],
  [14.800, 'rbxnight'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 4] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.6, 0] as [number, number, number],
  lampPt: [0, 2.55, 0] as [number, number, number],
  cool: [0, 2.6, 0] as [number, number, number],
  warm: [0, 2.8, 0] as [number, number, number],
};

export const MOOD = (_f: number) => 0.62;
