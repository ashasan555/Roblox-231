import type {Tod} from '../../engine/look/look';

// Crisp morning daylight ONLY for the morning lift-floor whistle discovery [12.096..14.800];
// dark midnight lift & Ground Lobby everywhere else.
export const TOD: [number, Tod][] = [
  [0, 'rbxnight'],
  [12.096, 'rbxdayin'],
  [14.800, 'rbxnight'],
];
