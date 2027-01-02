// 24_golden_tears — Clean sunlit town plaza (x=0) & open-front clinic porch (x=-12) solids.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Town Plaza wooden trick table
  [-0.95, 0.95, 0, 0.78, -2.45, -1.55, 'plaza trick table'],
  // Town Hook Archway back wall
  [-3.80, 3.80, 0, 4.40, -5.20, -4.40, 'plaza hook arch'],
  // Clinic building back & side walls (porch +Z front completely open!)
  [-16.00, -8.00, 0, 4.20, -5.80, -2.20, 'clinic building'],
  // Clinic porch wooden bench (top at y=0.50)
  [-13.50, -11.35, 0, 0.50, -1.25, -0.55, 'clinic bench'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const ROOM_P: [number, number, number] = [0, 0, 0];
