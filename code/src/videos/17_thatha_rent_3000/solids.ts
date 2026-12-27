// Slightly-old Tamil bachelor house shell for gates CAMIN / OCCL / LOGIC.
// All interior shots stay strictly inside enclosed solid walls (Room 1 x 0.15..6.35,
// Room 2 x 6.65..11.85, z -3.40..+3.40) so HouseShell NEVER looks hollowed out or glitched.
// Only far exterior gate-lane flashback shots (cam.x < -0.25) sit outdoors west of West wall.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-0.15, 12.15, 0, 3.25, -3.68, -3.50, 'house north wall'],
  [12.00, 12.20, 0, 3.25, -3.68, 3.68, 'room2 east wall'],
  [-0.08, 0.08, 0, 3.25, -3.50, -1.02, 'west wall north'],
  [-0.08, 0.08, 0, 3.25, 0.02, 3.50, 'west wall south'],
  [-0.15, 4.00, 0, 3.25, 3.50, 3.68, 'south wall west'],
  [5.00, 12.15, 0, 3.25, 3.50, 3.68, 'south wall east'],
  [6.42, 6.58, 0, 3.25, -3.50, -1.02, 'hall partition north'],
  [6.42, 6.58, 0, 3.25, 1.02, 3.50, 'hall partition south'],
  [4.00, 9.50, 0, 3.25, 7.20, 7.38, 'kitchen south wall'],
  [-14.00, 0.00, 0, 2.40, -7.00, -6.80, 'lane north wall'],
  [-14.00, 0.00, 0, 2.40, 6.80, 7.00, 'lane south wall'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [3, 0, 0];
