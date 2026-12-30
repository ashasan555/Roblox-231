// 19_nizhal_unmai_town — 360-deg open-horizon coastal/town solids for camera & logic gates.
// Landmarks kept well clear of street center & courtyard sightlines so elevated cameras never graze walls.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Annachi bakery block (x 5.5..10.5, z -9.2..-5.8)
  [5.50, 10.50, 0, 3.20, -9.20, -5.80, 'annachi bakery'],
  // Sarla Aunty house back & west walls only (east & front porch stay completely open for clean veranda shots!)
  [-17.50, -10.50, 0, 3.40, -10.40, -9.80, 'sarla back wall'],
  [-17.50, -17.10, 0, 3.40, -10.40, -4.40, 'sarla west wall'],
  // Open courtyard brick gate pillars at z=-3.60 (wide 3.2m clear gate gap x -13.6..-10.4)
  [-14.00, -13.60, 0, 2.30, -3.85, -3.35, 'sarla pillar west'],
  [-10.40, -10.00, 0, 2.30, -3.85, -3.35, 'sarla pillar east'],
  [-16.80, -14.00, 0, 0.90, -3.72, -3.48, 'sarla low wall west'],
  [-10.00, -7.80, 0, 0.90, -3.72, -3.48, 'sarla low wall east'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
