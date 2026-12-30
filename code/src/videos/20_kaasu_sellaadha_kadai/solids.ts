// 20_kaasu_sellaadha_kadai — Open 360-deg sunset plaza solids (all cameras sit in clean open +z plaza).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Open-front Tea Stall back wall & side posts only (front +z counter & plaza stay wide open!)
  [-2.85, 2.85, 0, 3.20, -8.80, -8.40, 'stall back wall'],
  [-2.85, -2.55, 0, 3.20, -8.60, -5.20, 'stall west post wall'],
  [2.55, 2.85, 0, 3.20, -8.60, -5.20, 'stall east post wall'],
  // Marble tea counter block (low 0.92m so Nair chest/arms/props stay crisp above)
  [-2.50, 2.50, 0, 0.92, -5.80, -5.10, 'tea counter'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
