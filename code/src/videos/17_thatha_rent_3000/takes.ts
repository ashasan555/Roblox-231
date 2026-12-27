// 17_thatha_rent_3000 — 125.5s ASR-locked cinematic camera directing (Render #3 overhaul).
// Strict interior framing inside SOLID enclosed walls (no skeleton house wall culling),
// zero backs-of-heads (|wrap(deg(char.ry) - az)| <= 48 deg), Pixar/Spider-Verse high & low
// angles + OTS reverse reaction shots, and 1 calm Quicksilver drift (107.41..125.50s) with
// all 6 CTA cards + boys + frozen Thatha + flying vibuthi 100% visible inside 9:16 frame.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (name: string, at: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Partial<Setup> = {}): Take =>
  ({name, why: `${at.toFixed(2)}s: ${name}`, keys: [K(at, [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.02, 0.25], push: 1.02, ...o})]});

const T = (name: string, keys: Setup[]): Take => ({name, why: `${keys[0].at.toFixed(2)}s: ${name}`, keys});

const P = {
  // ---- Exterior Veranda & Gate Lane ONLY (far west flashback x < -1.5) ----
  owner:        'pos:-10.20,1.25,0.00,0.55',
  keyArc:       'pos:-5.50,1.15,0.00,0.55',
  ownerFlee:    'pos:-13.50,1.15,0.00,0.65',
  // ---- Room 1 — Solid Enclosed Bachelor Hall (x 0.15..6.35, z -3.40..+3.40) ----
  doorIn:       'pos:-0.50,1.10,-0.45,0.60',
  doorMid:      'pos:0.65,1.10,-0.38,0.60',
  houseWide:    'pos:2.25,1.25,-0.95,0.82',
  houseWide2:   'pos:2.55,1.25,-0.95,0.82',
  split:        'pos:0.75,1.34,1.35,0.48',       // Krishnan + Switchboard inside Room 1 (d≈1.85m -> solid West/South walls)
  switch:       'pos:0.10,1.42,1.90,0.34',       // Switchboard on West wall facing +X (az +88 -> camera inside Room 1)
  note:         'pos:0.10,1.50,2.14,0.32',       // Tamil sticky note on Switchboard facing +X (az +88)
  krishSwitch:  'pos:1.05,1.25,1.15,0.32',
  kadhirFace:   'pos:2.45,1.02,0.55,0.34',
  parotta:      'pos:2.90,0.62,0.57,0.25',
  boysHall:     'pos:3.10,1.25,-0.65,0.72',
  kadhirSwitch: 'pos:0.95,1.18,1.55,0.50',
  photo:        'pos:4.70,1.80,-3.38,0.32',
  boysPhoto:    'pos:3.85,1.32,-2.15,0.76',
  mock:         'pos:2.55,1.18,-0.40,0.62',
  krishMock:    'pos:2.10,1.22,-0.45,0.34',
  archEntry:    'pos:5.40,1.15,0.05,0.58',
  room2Enter:   'pos:7.60,1.15,0.25,0.58',
  cower:        'pos:3.05,1.08,-0.05,0.56',
  vibuthi:      'pos:2.95,1.05,0.10,0.55',
  ashFace:      'pos:3.45,1.02,0.30,0.34',
  kadhirAngry:  'pos:3.45,1.00,0.30,0.38',
  emotWide:     'pos:2.85,1.18,-0.15,0.72',
  emotBoys:     'pos:2.95,1.05,0.10,0.62',
  cot1Ghost:    'pos:1.85,1.15,2.45,0.55',       // Thatha seated on Cot 1 facing +155 NNE (camera inside Room 1 z≈0.4)
  // ---- Room 2 — Solid Enclosed Bedroom (x 6.65..11.85, z -3.40..+3.40) ----
  room2Wide:    'pos:8.40,1.20,-0.25,0.72',
  mirrorGhost:  'pos:9.20,1.45,-3.02,0.38',
  boysRoom2:    'pos:8.35,1.15,-0.15,0.66',
  krishRoom2:   'pos:7.90,1.18,0.05,0.36',
  lampSwitch:   'pos:9.15,1.00,2.05,0.46',       // Kadhir + bedside lamp viewed from NW inside Room 2 (az -142)
  cot2Ghost:    'pos:8.60,1.15,2.45,0.50',       // Thatha seated on Cot 2 facing -150 NW (camera inside Room 2 z≈0.6)
  room2Boys:    'pos:8.30,1.15,-0.15,0.62',
  lungeChase:   'pos:5.45,1.25,-0.20,0.64',
  sprintHall:   'pos:4.45,1.15,-0.15,0.60',
  // ---- Calm Quicksilver Finale inside SOLID Room 1 (camera z≈+3.00 looking North at boys + frozen Thatha + CtaCards) ----
  freezeHero:   'pos:2.55,1.28,-1.40,1.20',
};

export const TAKES: Take[] = [
  // [hook 0.00..2.10] front-facing doorway entry inside solid Room 1 (looking West at happy walking faces)
  T('hook_1', [
    K(0.00, [P.doorIn],  'MS', 76, 3, 52, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(1.30, [P.doorMid], 'MS', 62, 3, 54, {move: 'dolly', dur: 0.75, smooth: 2, push: 1.02, arc: 0}),
  ]),

  // [world_house 2.10..5.13] breathable high-angle interior sweep inside Room 1
  T('world_1', [
    K(2.10, [P.houseWide],  'FS',  20, 12, 62, {ease: 'ref', settle: [0.02, 0.28], push: 1.00, arc: 0}),
    K(3.90, [P.houseWide2], 'FS', -14, 10, 62, {move: 'arc', dur: 1.15, smooth: 2, push: 1.00, arc: 0}),
  ]),

  // [switch_look 5.13..13.09] OTS Krishnan + Switchboard on solid West wall, then crisp tak-tak-tak reverse cuts
  S('switch_1', 5.13,  P.split,       'FS',  56, 2, 60, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_2', 6.89,  P.switch,      'ECU', 88, 0, 44, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_3', 8.70,  P.note,        'ECU', 88, 0, 42, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_4', 10.44, P.krishSwitch, 'ECU', 38, 0, 38, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_5', 10.86, P.switch,      'ECU', 88, 0, 44, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_6', 11.28, P.krishSwitch, 'ECU', 38, 0, 38, {push: 1.02, arc: 0, smooth: 0}),
  S('switch_7', 11.70, P.note,        'ECU', 88, 0, 42, {push: 1.02, arc: 0, smooth: 0}),

  // [parotta 13.09..16.48] Kadhir deadpan comedy + crisp foil parotta ECU
  S('parotta_1', 13.09, P.kadhirFace, 'MCU', 12,  3, 44, {push: 1.02, arc: 0, smooth: 0}),
  S('parotta_2', 14.80, P.parotta,    'ECU', 14, 18, 38, {push: 1.02, arc: 0, smooth: 0}),

  // [flashback_owner 16.48..22.07] daylight gate lane: owner throws gleaming key, then panics past camera
  S('flash_1', 16.48, P.owner,     'MS',  48, 2, 52, {push: 1.02, arc: 0, smooth: 0}),
  S('flash_2', 17.13, P.owner,     'MCU', 44, 3, 48, {push: 1.02, arc: 0, smooth: 0}),
  S('flash_3', 19.50, P.keyArc,    'MS',  35, 5, 54, {push: 1.04, arc: 0, smooth: 0}),
  S('flash_4', 20.90, P.ownerFlee, 'MS', -52, 2, 52, {push: 1.02, arc: 0, smooth: 0}),

  // [comedy_back 22.07..29.43] 0:22 PHOTO CLUE visibly blinking behind Kadhir (front-facing boys!), then banter
  S('comedy_1', 22.07, P.boysPhoto,  'MS',   6, 1, 56, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_2', 23.60, P.photo,      'MCU',  0, 0, 42, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_3', 25.87, P.boysHall,   'MS',  16, 2, 52, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_4', 27.45, P.kadhirFace, 'MCU', 12, 2, 44, {push: 1.02, arc: 0, smooth: 0}),

  // [switch_off 29.43..34.38] Kadhir reaches solid-wall switchboard & slams light OFF at 33.45s
  S('off_1', 29.43, P.kadhirSwitch, 'MCU', 48, 3, 48, {push: 1.02, arc: 0, smooth: 0}),
  S('off_2', 32.78, P.switch,       'ECU', 86, 0, 38, {push: 1.02, arc: 0, smooth: 0}),

  // [clue 34.38..44.94] high-angle dread under stopping fan -> 41.72 pullpush on creepy blinking wall photo
  S('clue_1', 34.38, P.boysHall,  'FS', 14, 16, 60, {push: 1.02, arc: 0, smooth: 0}),
  S('clue_2', 37.32, P.boysPhoto, 'MS',  6,  2, 54, {push: 1.02, arc: 0, smooth: 0}),
  T('clue_3', [
    K(39.83, [P.photo], 'MCU',   0,  0, 42, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(41.72, [P.photo], 'CU',  -10, -2, 38, {move: 'pullpush', bump: 0.32, dur: 1.20, smooth: 2, push: 1.08, arc: 0}),
  ]),
  S('clue_4', 43.26, P.boysPhoto, 'MS',  10, 4, 52, {push: 1.02, arc: 0, smooth: 0}),

  // [mock_boast 44.94..49.75] low-angle cocky boast -> reverse Room-2 arch walk-in facing camera
  S('mock_1', 44.94, P.mock,      'MS',  14, -10, 50, {push: 1.04, arc: 0, smooth: 0}),
  S('mock_2', 46.62, P.krishMock, 'MCU', 12,  -4, 42, {push: 1.02, arc: 0, smooth: 0}),
  T('mock_3', [
    K(48.85, [P.archEntry],  'MS', 68, 3, 52, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(49.25, [P.room2Enter], 'MS', 60, 4, 52, {move: 'dolly', dur: 0.45, smooth: 1, push: 1.02, arc: 0}),
  ]),

  // [ghost_reveal 49.75..54.59] low-angle intimidation as ThathaGhost rises in front of Room 2 mirror
  S('ghost_1', 49.75, P.room2Wide,   'FS', -16,  4, 60, {push: 1.02, arc: 0, smooth: 0}),
  T('ghost_2', [
    K(51.59, [P.mirrorGhost], 'CU',   4, -10, 40, {ease: 'ref', settle: [0.02, 0.25], push: 1.04, arc: 0}),
    K(52.80, [P.mirrorGhost], 'CU', -10, -11, 38, {move: 'pullpush', bump: 0.30, dur: 1.00, smooth: 2, push: 1.08, arc: 0}),
  ]),

  // [coward_vibuthi 54.59..69.38] coward shrink -> Room 1 vibuthi toss -> ash splatter on Kadhir -> angry glare
  S('coward_1', 54.59, P.boysRoom2,   'FS',  -20,  6, 60, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_2', 57.28, P.krishRoom2,  'MCU', -18,  2, 42, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_3', 59.81, P.vibuthi,     'MS',  -26,  4, 54, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_4', 62.20, P.ashFace,     'CU',  -22,  0, 38, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_5', 64.27, P.kadhirAngry, 'MCU', -20,  3, 44, {push: 1.02, arc: 0, smooth: 0}),
  S('coward_6', 67.36, P.cower,       'FS',  -22,  5, 58, {push: 1.02, arc: 0, smooth: 0}),

  // [emotion_light 69.38..84.13] high-angle cold isolation -> warm amber ON -> tearful speaking Grandpa on Cot 1
  S('emot_1', 69.38, P.emotWide,  'FS',  24, 14, 62, {push: 1.02, arc: 0, smooth: 0}),
  S('emot_2', 72.75, P.emotBoys,  'MCU', 20, -2, 44, {push: 1.02, arc: 0, smooth: 0}),
  T('emot_3', [
    K(75.81, [P.cot1Ghost], 'MS',  152, 5, 48, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(77.00, [P.cot1Ghost], 'MCU', 158, 3, 44, {move: 'arc', dur: 1.05, smooth: 2, push: 1.02, arc: 0}),
  ]),
  S('emot_4', 78.32, P.cot1Ghost, 'MCU', 155, 2, 42, {push: 1.02, arc: 0, smooth: 0}),
  S('emot_5', 81.84, P.cot1Ghost, 'CU',  152, 1, 38, {push: 1.02, arc: 0, smooth: 0}),

  // [emotion_story 84.13..92.89] boys melt -> Kadhir bedside lamp ON -> Grandpa warm smile on Cot 2
  S('story_1', 84.13, P.emotBoys,   'MS',    20, 4, 52, {push: 1.02, arc: 0, smooth: 0}),
  S('story_2', 86.67, P.lampSwitch, 'MS',  -142, 4, 48, {push: 1.02, arc: 0, smooth: 0}),
  S('story_3', 89.19, P.cot2Ghost,  'MCU', -150, 1, 42, {push: 1.02, arc: 0, smooth: 0}),
  S('story_4', 91.52, P.room2Boys,  'FS',    24, 3, 60, {push: 1.02, arc: 0, smooth: 0}),

  // [climax_snap 92.89..107.41] warm "Nandrippa" -> 95.85s LOW-ANGLE RED-EYE SNAP -> roaring broom lunge West
  S('clim_1', 92.89, P.cot2Ghost, 'MCU', -150,   0, 40, {push: 1.02, arc: 0, smooth: 0}),
  S('clim_2', 95.86, P.cot2Ghost, 'MCU', -152, -12, 44, {push: 1.06, arc: 0, roll: -5, smooth: 0}),
  S('clim_3', 98.32, P.lungeChase,'FS',   -84, -10, 62, {push: 1.04, arc: 0, roll: -4, smooth: 0}),
  S('clim_4', 100.12,P.lungeChase,'FS',   -86,  -8, 62, {push: 1.02, arc: 0, smooth: 0}),
  T('clim_5', [
    K(102.61, [P.sprintHall], 'FS', -82, -6, 62, {ease: 'ref', settle: [0.02, 0.25], push: 1.02, arc: 0}),
    K(105.00, [P.freezeHero], 'FS', -18,  2, 62, {move: 'arc', dur: 2.10, smooth: 2, push: 1.00, arc: 0}),
  ]),

  // [cta / CALM QUICKSILVER FINALE 107.41..125.50] 1 gentle wide glide inside SOLID Room 1;
  // zero fast whips, boys + frozen Thatha + flying vibuthi + all 6 CTA cards 100% framed & legible.
  T('freeze_1', [
    K(107.41, [P.freezeHero], 'FS', -8, 2, 62, {ease: 'ref', settle: [0.02, 0.35], push: 1.00, arc: 0}),
    K(116.50, [P.freezeHero], 'FS',  7, 2, 62, {move: 'arc', dur: 8.50, smooth: 2, push: 1.00, arc: 0}),
  ]),
];

export const KICKS: Kick[] = [
  {t: 10.44, a: 0.04, z: 0.04},
  {t: 20.90, a: 0.04, z: 0.05},
  {t: 33.45, a: 0.05, z: 0.05},
  {t: 41.95, a: 0.04, z: 0.04},
  {t: 51.59, a: 0.06, z: 0.06},
  {t: 61.35, a: 0.05, z: 0.05},
  {t: 63.71, a: 0.05, z: 0.05},
  {t: 72.75, a: 0.03, z: 0.03},
  {t: 95.85, a: 0.07, z: 0.08},
  {t: 102.61, a: 0.05, z: 0.06},
  {t: 104.00, a: 0.04, z: 0.05},
  {t: 107.41, a: 0.05, z: 0.05},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 33.45, a: 0.12},
  {t: 72.75, a: 0.16},
  {t: 95.85, a: 0.22},
  {t: 107.41, a: 0.18},
];
