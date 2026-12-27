import type {Tod} from '../../engine/look/look';

// Phase-2 TOD (seconds, ASR-locked): night house -> bright daylight owner key-throw flashback
// (16.48..22.07, ends right at the bulb joke) -> cold-blue night dread -> warm amber 'rbxkitchen'
// emotional light-on (72.75 = LIGHT_ON_T in stage.ts) -> cold horror red-eye climax (95.85 =
// CLIMAX_FLIP_T) -> dreamy warm Quicksilver freeze orbit (107.41 = FREEZE_T).
export const TOD: [number, Tod][] = [
  [0, 'rbxnight'],
  [16.48, 'rbxdayin'],
  [22.07, 'rbxnight'],
  [72.75, 'rbxkitchen'],
  [95.85, 'rbxnight'],
  [107.41, 'rbxkitchen'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [3, 0] as [number, number],
  pool: [3, 0, 0] as [number, number, number],
  lamp: [3, 2.6, 0] as [number, number, number],
  lampPt: [3, 2.6, 0] as [number, number, number],
  cool: [3, 2.6, 0] as [number, number, number],
  warm: [3, 2.8, 0] as [number, number, number],
};

export const MOOD = (_f: number) => 0.55;
