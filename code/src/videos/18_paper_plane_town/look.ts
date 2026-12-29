import type {Tod} from '../../engine/look/look';

// Minecraft-shader outdoor realism: roblox/rbxnight drive outdoor sun/sky/DOF/bloom in engine.
export const TOD: [number, Tod][] = [
  [0, 'roblox'],
  [50.60, 'rbxnight'],   // rain memory / twilight emotional dip
  [61.30, 'roblox'],     // golden uplift through finale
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
