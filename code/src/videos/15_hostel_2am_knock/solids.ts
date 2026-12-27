// Hostel interior solids for gates CAMIN/OCCL. Thin wall-mounted props (door, mirror) are
// deliberately NOT solids (centre-tail would false-flag); room shell + desk + bunk + partition are.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-6.4, 7.6, 0, 3.0, 4.72, 5.0, 'north wall'],
  [-6.4, 7.6, 0, 3.0, 15.2, 15.48, 'south wall'],
  [-6.45, -6.2, 0, 3.0, 4.72, 15.48, 'west wall'],
  [7.4, 7.65, 0, 3.0, 4.72, 15.48, 'east wall'],
  [1.28, 1.52, 0, 3.0, 4.72, 7.9, 'partition N'],
  [1.28, 1.52, 0, 3.0, 9.7, 15.48, 'partition S'],
  [1.28, 1.52, 2.25, 3.0, 7.9, 9.7, 'partition lintel'],
  [-3.85, -1.15, 0, 0.78, 5.92, 6.78, 'study desk'],
  [-6.05, -4.12, 0, 1.62, 5.02, 6.38, 'bunk bed'],
  [-1.0, 0.42, 0, 1.92, 4.95, 5.35, 'bookshelf'],
  [2.52, 3.58, 0, 0.84, 4.98, 5.58, 'sink cabinet'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 9];
