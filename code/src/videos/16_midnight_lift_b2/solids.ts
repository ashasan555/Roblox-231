// Elevator cabin + sliding doors + Ground Lobby + B2 basement shell for gates CAMIN / OCCL / LOGIC.
// Thin wall-mounted props (sliding steel doors, mirror, LED panel, button plate) are deliberately NOT solids
// (centre-tail would false-flag); the cabin shell, door lintel, lobby shell, reception desk and B2 piers are.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // ---- elevator cabin (interior x -1.05..1.05, y 0..2.65, z -1.02..1.00; doors at z=1.00) ----
  [-1.25, 1.25, 0, 3.0, -1.22, -1.02, 'cabin back wall'],
  [-1.25, -1.05, 0, 3.0, -1.22, 1.20, 'cabin west wall'],
  [1.05, 1.25, 0, 3.0, -1.22, 1.20, 'cabin east wall'],
  [-1.25, 1.25, 2.95, 3.30, -1.22, 1.20, 'cabin ceiling'],
  [-1.25, 1.25, 2.25, 2.95, 1.00, 1.20, 'cabin door lintel'],
  // ---- Ground Lobby / B2 basement shared outer shell (outside x -4.8..4.8, z 1.20..9.55) ----
  [-4.8, -1.25, 0, 3.4, 1.00, 1.22, 'lobby north wall W'],
  [1.25, 4.8, 0, 3.4, 1.00, 1.22, 'lobby north wall E'],
  [-4.8, 4.8, 0, 3.4, 9.55, 9.80, 'lobby south wall'],
  [-5.05, -4.8, 0, 3.4, 1.00, 9.80, 'lobby west wall'],
  [4.8, 5.05, 0, 3.4, 1.00, 9.80, 'lobby east wall'],
  // ---- lobby furniture & B2 piers (kept well outside the 0..4.0 m hero lane) ----
  [-3.9, -1.7, 0, 1.05, 5.80, 6.70, 'reception desk'],
  [-3.8, -3.4, 0, 3.0, 4.10, 4.60, 'B2 pier W'],
  [3.4, 3.8, 0, 3.0, 4.10, 4.60, 'B2 pier E'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 4.5];
