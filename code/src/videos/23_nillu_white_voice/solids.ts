// 23_nillu_white_voice — Clean multi-zone stage (Academy Courtyard at origin, Night Bedroom at x=-28, Dusk Shop Alley at x=+28, Classroom at z=-28).
// Keeping each set separated cleanly by ~28m prevents ANY cross-set camera occlusion or wall intrusion!
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Academy Heritage Building back facade (far north of plaza z=-11)
  [-11.0, 11.0, 0, 7.5, -13.5, -11.2, 'academy hall back'],
  // Night Bedroom back wall (at x=-28, z=-3.6)
  [-32.0, -24.0, 0, 4.0, -4.2, -3.5, 'bedroom back wall'],
  // Classroom back wall behind teacher chalkboard (moved cleanly north to z=-33.6 so c3/c6 cameras sit well inside room)
  [-6.5, 6.5, 0, 4.5, -34.2, -33.3, 'classroom chalkboard wall'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
