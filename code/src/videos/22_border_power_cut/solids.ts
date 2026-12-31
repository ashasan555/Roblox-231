// 22_border_power_cut — Open 360-deg Tamil town plaza + familiar Nair Tea Stall + Oor Border arch.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Familiar Nair Tea Stall on NW plaza (road & east border line remain 100% open!)
  [-8.20, -2.80, 0, 3.40, -9.40, -6.20, 'tea stall structure'],
  // Twin Oor Border stone pillars placed clear on sidewalks outside all road cameras (z=+/-4.65)
  [4.55, 5.05, 0, 4.10, -4.95, -4.35, 'border pillar north'],
  [4.55, 5.05, 0, 4.10, 4.35, 4.95, 'border pillar south'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
