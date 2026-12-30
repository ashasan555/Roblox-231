// 18_paper_plane_town — town street/plaza open-air world bounds for gates.
// Open sky world: no interior ceiling/wall enclosure. Apartment facades line z=+/-9.0,
// leaving a wide plaza (z 2.4..9.0) and street (|z| <= 2.4) for unobstructed cameras.
// The security cabin is modelled as individual walls so its open doorway (x -9.65..-8.55)
// remains a genuine see-through aperture for the booth-desk shot.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Apartment row north facade mass
  [-18.5, 22.5, 0, 7.2, 9.0, 13.0, 'north apartment row'],
  // Apartment row south facade mass
  [-18.5, 22.5, 0, 7.2, -13.0, -9.0, 'south apartment row'],
  // Annachi parotta stall back wall block
  [3.0, 9.0, 0, 3.2, -9.0, -5.6, 'annachi stall block'],
  // Security cabin walls (open doorway x -9.65..-8.55 on the street-facing z=5.64 wall)
  [-10.45, -7.75, 0, 2.90, 7.47, 7.65, 'security cabin back wall'],
  [-10.45, -10.27, 0, 2.90, 5.56, 7.65, 'security cabin west wall'],
  [-7.93, -7.75, 0, 2.90, 5.56, 7.65, 'security cabin east wall'],
  [-10.45, -9.65, 0, 2.90, 5.56, 5.72, 'security cabin front west'],
  [-8.55, -7.75, 0, 2.90, 5.56, 5.72, 'security cabin front east'],
  [-9.65, -8.55, 2.04, 2.90, 5.56, 5.72, 'security cabin doorway lintel'],
  // Gate pillars, swung-open iron gate leaves, & low compound walls at z=5.40 (must never block cameras)
  [-7.81, -7.39, 0, 2.66, 5.19, 5.61, 'gate pillar west'],
  [-5.21, -4.79, 0, 2.66, 5.19, 5.61, 'gate pillar east'],
  [-7.85, -7.25, 0, 2.15, 5.30, 6.60, 'gate leaf west'],
  [-5.35, -4.75, 0, 2.15, 5.30, 6.60, 'gate leaf east'],
  [-14.95, -12.05, 0, 0.92, 5.28, 5.52, 'compound wall west'],
  [-5.20, -2.00, 0, 0.92, 5.28, 5.52, 'compound wall east'],
  [-3.60, -2.80, 0, 1.25, 5.25, 6.05, 'compound kerb planter'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
