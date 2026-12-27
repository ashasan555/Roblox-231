// 17_thatha_rent_3000 — 125.5s ASR-locked camera directing (Phase-2, 3765 frames @30fps).
// Multi-key continuous moves inside hero takes (arc / dolly / pullpush), smooth:0 on the
// tak-tak-tak switchboard cuts & sharp vertical transitions, camera-aware dynamic wall culling
// in set.tsx (west wall x=0, south wall z=3.5) matching SOLIDS. Finale: continuous Quicksilver
// arc orbit (az -92..-128) around the boys outside frozen time, ghost/broom/packet behind them.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (name: string, at: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Partial<Setup> = {}): Take =>
  ({name, why: `${at.toFixed(2)}s: ${name}`, keys: [K(at, [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.02, 0.25], push: 1.02, ...o})]});

const T = (name: string, keys: Setup[]): Take => ({name, why: `${keys[0].at.toFixed(2)}s: ${name}`, keys});

const P = {
  // ---- Exterior Veranda & Gate Lane (x -14..0, z -6..+6) ----
  doorIn:       'pos:-0.60,1.15,0.00,0.55',
  doorMid:      'pos:0.20,1.15,0.00,0.55',
  owner:        'pos:-10.20,1.25,0.00,0.55',
  keyArc:       'pos:-5.50,1.15,0.00,0.55',
  ownerFlee:    'pos:-13.50,1.15,0.00,0.65',
  chaseLane:    'pos:-4.50,1.15,0.00,0.85',
  // ---- Room 1 — Main Bachelor Hall (x 0..6.5, z -3.5..+3.5) ----
  houseWide:    'pos:2.60,1.20,-0.20,0.72',
  houseWide2:   'pos:2.80,1.25,-0.50,0.72',
  split:        'pos:0.65,1.34,1.25,1.02',       // Krishnan LEFT + Switchboard+Note RIGHT (zero edge clip)
  switch:       'pos:0.12,1.44,2.04,0.38',       // Centered plate + uncut Tamil sticky note
  note:         'pos:0.12,1.52,2.10,0.38',
  krishFace:    'pos:1.15,1.28,0.40,0.32',
  kadhirFace:   'pos:2.20,0.95,0.70,0.30',
  parotta:      'pos:2.55,0.66,0.65,0.26',
  boysHall:     'pos:2.20,1.20,-0.60,0.80',
  kadhirSwitch: 'pos:0.85,1.30,1.35,0.48',
  boysOff:      'pos:1.60,1.18,-0.40,0.90',
  photo:        'pos:4.70,1.80,-3.42,0.34',
  boysPhoto:    'pos:3.10,1.28,-0.85,1.12',
  mock:         'pos:1.70,1.28,-0.60,0.55',
  doorArch:     'pos:6.50,1.25,0.00,0.55',
  cower:        'pos:3.80,1.10,-0.20,0.75',
  vibuthi:      'pos:3.10,0.75,0.55,0.35',
  ashFace:      'pos:3.40,0.98,0.55,0.36',
  emotWide:     'pos:3.20,1.25,-0.30,0.85',
  cot1:         'pos:1.85,1.00,2.45,0.60',
  chaseHall:    'pos:1.20,1.15,-0.10,0.85',
  // ---- Room 2 — Mirror & Almirah Bedroom (x 6.5..12.0, z -3.5..+3.5) ----
  room2Wide:    'pos:9.20,1.30,-0.60,0.90',
  mirrorGhost:  'pos:9.20,1.55,-3.15,0.40',
  cot2:         'pos:8.60,1.05,2.55,0.65',
  cot2Smile:    'pos:8.60,1.15,2.30,0.50',
  lamp:         'pos:9.60,1.00,2.75,0.36',
  room2Arch:    'pos:6.95,1.25,0.00,0.45',
  lunge:        'pos:5.40,1.25,-0.15,1.02',
  boysRoom2:    'pos:8.20,1.20,0.75,0.90',
  krishRoom2:   'pos:7.80,1.30,0.60,0.42',
  // ---- Quicksilver freeze finale (boys facing west/camera, frozen Thatha+broom left-back, CtaCards upper-right) ----
  freezeWide:   'pos:0.25,1.44,0.05,1.42',
  freezeBoys:   'pos:0.10,1.36,0.10,1.28',
  freezeKrish:  'pos:-0.35,1.32,0.18,0.72',
  freezeKadhir: 'pos:-0.15,1.15,0.55,0.75',
};

export const TAKES: Take[] = [
  // [hook 0.00..2.10] happy doorway entry (locomotion walk, hd:super_happy_joy)
  T('hook_1', [
    K(0.00, [P.doorIn],  'MS',  70,  2, 54, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(1.40, [P.doorMid], 'MS',  55,  2, 56, {move: 'dolly', dur: 0.90, smooth: 2, push: 1.02, arc: 0}),
  ]),

  // [world_house 2.10..5.13] sweeping wide world-reveal of slightly old house interior + veranda
  T('world_1', [
    K(2.10, [P.houseWide],  'WS', 15,  4, 52, {ease: 'ref', settle: [0.02, 0.30], push: 1.04, arc: 0}),
    K(4.10, [P.houseWide2], 'WS',-18,  2, 56, {move: 'arc', dur: 1.00, smooth: 2, push: 1.04, arc: 0}),
  ]),

  // [switch_look 5.13..13.09] Krishnan LEFT + switchboard RIGHT, tak-tak-tak triple-cut at 10.44..12.78
  S('switch_1', 5.13,  P.split,     'MS',  -82, 2, 56, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_2', 6.89,  P.switch,    'ECU', -90, 1, 46, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_3', 8.70,  P.note,      'ECU', -90, 0, 44, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_4', 10.44, P.krishFace, 'ECU', -76, 0, 36, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_5', 10.86, P.switch,    'ECU', -90, 1, 46, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_6', 11.28, P.krishFace, 'ECU', -76, 0, 36, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_7', 11.70, P.note,      'ECU', -90, 0, 44, {push: 1.02, arc: 0, smooth: 0}),

  // [parotta 13.09..16.48] Kadhir deadpan parotta foil counter
  S('parotta_1', 13.09, P.kadhirFace, 'MCU',  0,  3, 42, {push: 1.03, arc: 0, smooth: 0}),
  S('parotta_2', 14.80, P.parotta,    'ECU', 10, 16, 38, {push: 1.02, arc: 0, smooth: 0}),

  // [flashback_owner 16.48..22.07] rbxdayin gate lane: key arc throw -> fearful sprint away
  S('flash_1', 16.48, P.owner,  'MS', 48, 3, 52, {push: 1.02, arc: 0, smooth: 0}),
  S('flash_2', 17.13, P.owner,  'MS', 45, 4, 54, {push: 1.02, arc: 0, smooth: 0}),
  S('flash_3', 19.50, P.keyArc, 'MS', 35, 6, 56, {push: 1.04, arc: 0, smooth: 0}),
  S('flash_4', 20.90, P.ownerFlee, 'MS', -50, 2, 54, {push: 1.02, arc: 0, smooth: 0}),

  // [comedy_back 22.07..29.43] 0:22 PHOTO CLUE behind Kadhir (22.0..23.6), then bulb/micham comedy
  S('comedy_1', 22.07, P.boysPhoto, 'MS',   0, 2, 54, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_2', 23.60, P.photo,     'MCU',  0, 0, 42, {push: 1.03, arc: 0, smooth: 0}),
  S('comedy_3', 25.87, P.boysPhoto, 'MS',  20, 2, 52, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_4', 27.45, P.kadhirFace,'MCU', 15, 3, 42, {push: 1.02, arc: 0, smooth: 0}),

  // [switch_off 29.43..34.38] Kadhir slams switch OFF at 33.45, cold blue plunge, fan spins down
  S('off_1', 29.43, P.kadhirSwitch, 'MCU', -72, 2, 46, {push: 1.02, arc: 0, smooth: 0}),
  S('off_2', 32.78, P.switch,       'ECU', -85, 1, 36, {push: 1.02, arc: 0, smooth: 0}),

  // [clue 34.38..44.94] fan stops (35.5-38.7), then 39.83 photo + 41.72 blink/turn pullpush peak
  S('clue_1', 34.38, P.boysHall,  'MS',  15, 2, 52, {push: 1.02, arc: 0, smooth: 0}),
  S('clue_2', 37.32, P.boysPhoto, 'MS',   0, 2, 54, {push: 1.02, arc: 0, smooth: 0}),
  T('clue_3', [
    K(39.83, [P.photo], 'MCU',  0, 0, 42, {ease: 'ref', settle: [0.02, 0.25], push: 1.03, arc: 0}),
    K(41.72, [P.photo], 'CU',  -8, 0, 38, {move: 'pullpush', bump: 0.35, dur: 1.20, smooth: 2, push: 1.10, arc: 0}),
  ]),
  S('clue_4', 43.26, P.boysPhoto, 'MS', 0, 2, 54, {push: 1.02, arc: 0, smooth: 0}),

  // [mock_boast 44.94..49.75] Krishnan mockPointBeat -> dash through arch to Room 2
  S('mock_1', 44.94, P.mock,      'MS',   8, 2, 48, {push: 1.06, arc: 0, smooth: 0}),
  S('mock_2', 46.62, P.krishFace, 'MCU',  0, 2, 42, {push: 1.02, arc: 0, smooth: 0}),
  T('mock_3', [
    K(48.85, [P.doorArch],  'MS', -25, 2, 52, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(49.30, [P.room2Arch], 'MS', -40, 4, 54, {move: 'dolly', dur: 0.45, smooth: 0, push: 1.02, arc: 0}), // cam stays Room-1 side (az-40, |ry-az|<=50): dolly must NOT cross the z>=1.02 partition segment
  ]),

  // [ghost_reveal 49.75..54.59] Thatha Ghost rises behind Mirror in cold blue
  S('ghost_1', 49.75, P.room2Wide, 'MS', 0, 4, 52, {push: 1.02, arc: 0, smooth: 0}),
  T('ghost_2', [
    K(51.59, [P.mirrorGhost], 'CU',   0, 0, 38, {ease: 'ref', settle: [0.02, 0.25], push: 1.06, arc: 0}),
    K(52.80, [P.mirrorGhost], 'CU', -12, 0, 36, {move: 'pullpush', bump: 0.35, dur: 1.00, smooth: 2, push: 1.10, arc: 0}),
  ]),

  // [coward_vibuthi 54.59..69.38] coward hide -> plea -> flee to table -> blind vibuthi fling (61.35) -> ash on Kadhir (63.71) -> angry
  S('coward_1', 54.59, P.boysRoom2,  'MS',   0, 2, 52, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_2', 57.28, P.krishRoom2, 'MCU', -15, 4, 44, {push: 1.03, arc: 0, smooth: 0}),
  S('coward_3', 59.81, P.vibuthi, 'MCU', -25, 6, 44, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_4', 62.20, P.ashFace, 'CU',  -25, 2, 38, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_5', 64.27, P.kadhirFace, 'MCU', -18, 3, 42, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_6', 67.36, P.ashFace, 'CU',  -25, 2, 38, {push: 1.02, arc: 0, smooth: 0}),

  // [emotion_light 69.38..84.13] Thatha turns light BACK ON warm amber (73.90), sits sadly with son photo
  S('emot_1', 69.98, P.emotWide,     'MS',  -35, 2, 52, {push: 1.02, arc: 0, smooth: 0}), // az-35: ghost ry transit -35..-85 stays |diff|<=50 until emot_2 cut
  S('emot_2', 72.75, P.kadhirSwitch, 'MCU', -35, 0, 42, {push: 1.02, arc: 0, smooth: 0}),
  T('emot_3', [
    K(75.81, [P.cot1], 'MS', -20, 6, 50, {ease: 'ref', settle: [0.02, 0.30], push: 1.02, arc: 0}),
    K(77.00, [P.cot1], 'MS', -10, 4, 48, {move: 'arc', dur: 1.00, smooth: 2, push: 1.03, arc: 0}),
  ]),
  S('emot_4', 78.32, P.cot1, 'MS',  -15, 4, 50, {push: 1.02, arc: 0, smooth: 0}),
  S('emot_5', 81.84, P.cot1, 'MCU', -12, 4, 44, {push: 1.02, arc: 0, smooth: 0}),

  // [emotion_story 84.13..92.89] boys melt, Kadhir walks to Room 2 and turns bedside lamp ON (87.80)
  S('story_1', 84.13, P.cot1,      'MS',   0, 4, 50, {push: 1.02, arc: 0, smooth: 0}),
  S('story_2', 86.67, P.lamp,      'MCU', -25, 6, 42, {push: 1.02, arc: 0, smooth: 0}),
  S('story_3', 89.19, P.cot2Smile, 'MCU',  0, 0, 40, {push: 1.02, arc: 0, smooth: 0}),
  S('story_4', 91.52, P.cot2,      'MS',   0, 4, 50, {push: 1.02, arc: 0, smooth: 0}),

  // [climax_snap 92.89..106.50] warm smile -> RED EYES (97.70) + giant Broomstick lunge -> sprint out -> FREEZE
  S('clim_1', 92.89, P.cot2Smile, 'MCU',  0,  0, 40, {push: 1.03, arc: 0, smooth: 0}),
  S('clim_2', 95.86, P.cot2Smile, 'MCU',  5,  0, 40, {push: 1.02, arc: 0, smooth: 0}),
  S('clim_3', 98.32, P.lunge,     'MS', -25, -4, 54, {push: 1.04, arc: 0, roll: -4, smooth: 0}),
  S('clim_4', 100.12, P.lunge,    'MS', -30, -2, 54, {push: 1.02, arc: 0, smooth: 0}),
  S('clim_5', 102.61, P.lunge,    'MS', -35, -3, 56, {push: 1.02, arc: 0, smooth: 0}),
  T('clim_6', [
    K(104.00, [P.chaseHall], 'MS', -60, -8, 54, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(105.42, [P.chaseLane], 'MS', -70, -4, 54, {move: 'dolly', dur: 1.00, smooth: 2, push: 1.02, arc: 0}),
  ]),

  // [cta / QUICKSILVER FREEZE 106.50..125.50] boys act outside frozen time; ghost+broom+packet+ash frozen behind;
  // continuous arc orbit az -85..-110 weaving past the suspended broom; 0:22 / A / B / SUBSCRIBE / FOLLOW / LIKE / COMMENT cards visible.
  T('freeze_1', [
    K(107.41, [P.freezeWide], 'FS', -88,  2, 56, {ease: 'ref', settle: [0.02, 0.30], push: 1.02, arc: 0}),
    K(108.13, [P.freezeBoys], 'MS', -108, 2, 56, {move: 'arc', dur: 2.20, smooth: 2, push: 1.02, arc: 0}),
  ]),
  S('freeze_2', 110.88, P.freezeBoys, 'MS',  -90, 2, 56, {push: 1.02, arc: 0, smooth: 2}),
  T('freeze_3', [
    K(112.22, [P.freezeKrish], 'MS', -84, 2, 52, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(113.19, [P.freezeBoys],  'MS', -102, 2, 56, {move: 'arc', dur: 1.20, smooth: 2, push: 1.02, arc: 0}),
  ]),
  S('freeze_4', 115.06, P.freezeBoys, 'MS', -112, 3, 56, {push: 1.02, arc: 0, smooth: 2}),
  T('freeze_5', [
    K(117.76, [P.freezeKadhir], 'MS', -96, 2, 52, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(118.09, [P.freezeBoys],   'MS', -88, 2, 56, {move: 'arc', dur: 1.40, smooth: 2, push: 1.02, arc: 0}),
  ]),
  S('freeze_6', 119.97, P.freezeBoys, 'MS', -106, 2, 56, {push: 1.02, arc: 0, smooth: 2}),
  T('freeze_7', [
    K(123.74, [P.freezeWide],  'FS', -98, 2, 56, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(124.05, [P.freezeBoys],  'MS', -90, 2, 56, {move: 'arc', dur: 1.20, smooth: 2, push: 1.04, arc: 0}),
  ]),
];

export const KICKS: Kick[] = [
  {t: 10.44, a: 0.04, z: 0.04},   // tak-tak-tak switchboard stare snaps
  {t: 20.90, a: 0.04, z: 0.05},   // owner sprint burst
  {t: 33.45, a: 0.05, z: 0.05},   // switch OFF snap
  {t: 41.95, a: 0.04, z: 0.04},   // photo blink/turn snap
  {t: 51.59, a: 0.06, z: 0.06},   // ghost rise behind mirror
  {t: 61.35, a: 0.05, z: 0.05},   // vibuthi fling
  {t: 63.71, a: 0.05, z: 0.05},   // ash hits Kadhir's face
  {t: 72.75, a: 0.03, z: 0.03},   // warm light ON pop
  {t: 95.85, a: 0.07, z: 0.08},   // red-eye + broom snap
  {t: 102.61, a: 0.05, z: 0.06},  // broom lunge
  {t: 104.00, a: 0.04, z: 0.05},  // ODRA sprint burst
  {t: 107.41, a: 0.06, z: 0.06},  // TIME FREEZE snap
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 33.45, a: 0.12},            // light-off plunge tick
  {t: 72.75, a: 0.16},            // warm light ON pop
  {t: 95.85, a: 0.22},            // red-eye horror sting
  {t: 107.41, a: 0.18},           // Quicksilver freeze flash
];
