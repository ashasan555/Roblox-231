// Slightly-old Tamil bachelor house shell for gates CAMIN / OCCL / LOGIC.
// Dynamic camera-aware wall culling (set.tsx, following 16_midnight_lift_b2) hides the west
// front wall (cam.x < 0) and the south wall (cam.z > 3.5) whenever the camera sits outside
// them; those cutaway walls are deliberately NOT in SOLIDS so cutaway veranda / wide reveal
// shots have 0 OCCL and 0 CAMIN. North wall, Room1/Room2 partition, Room2 east wall,
// kitchenette back wall and lane kerb walls remain solid and are never crossed by our cameras.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-0.15, 12.15, 0, 3.25, -3.68, -3.50, 'house north wall'],
  [12.00, 12.20, 0, 3.25, -3.68, 3.68, 'room2 east wall'],
  [6.42, 6.58, 0, 3.25, -3.50, -1.02, 'hall partition north'],
  [6.42, 6.58, 0, 3.25, 1.02, 3.50, 'hall partition south'],
  [4.00, 9.50, 0, 3.25, 7.20, 7.38, 'kitchen south wall'],
  [-14.00, 0.00, 0, 2.40, -7.00, -6.80, 'lane north wall'],
  [-14.00, 0.00, 0, 2.40, 6.80, 7.00, 'lane south wall'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [3, 0, 0];
