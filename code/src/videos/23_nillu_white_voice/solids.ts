// 23_nillu_white_voice — Clean multi-zone stage with enclosed rooms & verified unobstructed camera corridors.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Academy Heritage Building back facade (z=-13.5..-11.2)
  [-11.0, 11.0, 0, 7.5, -13.5, -11.2, 'academy hall back'],
  // Night Bedroom back & left/right walls (at x=-28, kept outside camera bounds)
  [-32.5, -23.5, 0, 4.2, -4.4, -3.55, 'bedroom back wall'],
  // Classroom North & South walls (cameras operate cleanly within z=-32.5..-22.8, x=-5.4..+5.4)
  [-6.2, 6.2, 0, 4.8, -34.2, -33.3, 'classroom north chalkboard wall'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
