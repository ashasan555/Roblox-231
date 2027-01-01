import type {Tod} from '../../engine/look/look';

// Dynamic time-of-day mood per beat:
//   0.00 = crisp bright sunlit Academy Courtyard
//   0.76 = warm dim night Bedroom Flashback
//   0.48 = moody twilight Dusk Alley
//   0.06 = sunlit Voice Arts Classroom
//   0.94 = chilling icy-monochrome "NILLU" Time-Freeze (76.30..82.65s)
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
  if (t >= 23.60 && t < 38.85) return 0.76;
  if (t >= 38.85 && t < 55.00) return 0.48;
  if (t >= 76.30 && t < 82.65) return 0.94;
  if (t >= 55.00 && t < 85.00) return 0.06;
  return 0.00;
};
