// 24_golden_tears v3 — Physical solids & 360-deg 3-ring Tamil town horizon footprints.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];

export const ROBLOX_SOLIDS: {
  x0: number; x1: number; y0: number; y1: number; z0: number; z1: number;
  t0?: number; t1?: number; whoAllow?: string[]; name: string;
}[] = [
  // Zone C Home Kitchen granite counter & stove (x=+18)
  {x0: 16.55, x1: 19.65, y0: 0, y1: 0.79, z0: -2.28, z1: -1.42, t0: 0.00, t1: 1.85, name: 'kitchen counter'},
  {x0: 16.55, x1: 19.65, y0: 0, y1: 0.79, z0: -2.28, z1: -1.42, t0: 11.00, t1: 19.25, name: 'kitchen counter'},
  // Zone C Kitchen walls (N/W/E)
  {x0: 14.0, x1: 22.0, y0: 0, y1: 3.3, z0: -5.1, z1: -4.75, t0: 0.00, t1: 1.85, name: 'kitchen back wall'},
  {x0: 14.0, x1: 22.0, y0: 0, y1: 3.3, z0: -5.1, z1: -4.75, t0: 11.00, t1: 19.25, name: 'kitchen back wall'},

  // Zone B Seva Clinic waiting room bench (x=-18) & reception desk
  {x0: -20.05, x1: -17.95, y0: 0, y1: 0.50, z0: -2.42, z1: -1.74, t0: 19.25, t1: 57.60, name: 'clinic waiting bench'},
  {x0: -21.75, x1: -19.75, y0: 0, y1: 1.05, z0: -4.50, z1: -3.15, t0: 19.25, t1: 57.60, name: 'clinic reception desk'},
  {x0: -22.5, x1: -13.5, y0: 0, y1: 3.3, z0: -5.75, z1: -5.35, t0: 19.25, t1: 57.60, name: 'clinic north wall'},
];

// 360-degree 3-ring town architecture & skyline silhouettes (`[x0, x1, z0, z1]`)
export const HORIZON_BOXES: [number, number, number, number][] = [
  // North Bazaar row & extensions
  [-13.5, -8.5, -10.0, -7.0], [-8.0, -2.5, -10.0, -7.0], [1.8, 7.6, -10.0, -7.0],
  [8.0, 13.6, -10.0, -7.0], [-22.5, -14.0, -10.5, -7.2], [14.2, 22.2, -10.5, -7.2],
  // South Bazaar row & extensions (opposite street side)
  [-13.5, -7.0, 8.6, 12.2], [-6.2, 0.2, 8.6, 12.2], [0.8, 6.8, 8.6, 12.2],
  [7.4, 13.6, 8.6, 12.2], [-22.5, -14.2, 8.8, 12.6], [14.4, 22.4, 8.8, 12.6],
  // Ring 2 side neighborhoods closing East & West ends of main lane + cross streets
  [-36.0, -24.0, -14.0, 14.0], [24.0, 36.0, -14.0, 14.0],
  [-34.0, -16.0, -32.0, -16.0], [-14.0, 14.0, -34.0, -18.0], [16.0, 34.0, -32.0, -16.0],
  [-34.0, -16.0, 16.0, 32.0], [-14.0, 14.0, 18.0, 34.0], [16.0, 34.0, 16.0, 32.0],
  // Ring 3 outer 360° town & hill silhouettes closing every diagonal ray cleanly
  [-58.0, -36.0, -48.0, -14.0], [-58.0, -36.0, 14.0, 48.0],
  [36.0, 58.0, -48.0, -14.0], [36.0, 58.0, 14.0, 48.0],
  [-36.0, 36.0, -56.0, -34.0], [-36.0, 36.0, 34.0, 56.0],
];
