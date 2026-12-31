// 21_2026_pattaasu_box — Open 360-deg New Year town plaza solids (every camera sits in open clear space).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Overhead LED Screen backing wall & pedestal placed strictly behind z=-4.35 so front-plaza targets stay clear
  [-1.95, 1.95, 0, 4.10, -5.30, -4.85, 'pattaasu screen wall'],
  [-0.90, 0.90, 0, 1.28, -4.85, -4.40, 'pattaasu box pedestal'],
  // Familiar Nair Tea Stall on northwest corner
  [-9.60, -3.90, 0, 3.20, -10.40, -7.80, 'tea stall back'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
