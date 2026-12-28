// 17_thatha_rent_3000 — Fixed static cameras with subtle slight push/dolly zoom (`push: 1.08..1.20`)
// ONLY for this video (no following pans), unobstructed key-throw + open exterior gate sprint,
// crisp 2-shot locker-throw Vibuthi beat, boys sprinting OUT ahead of Grandpa chasing BEHIND.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (name: string, at: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Partial<Setup> = {}): Take =>
  ({name, why: `${at.toFixed(2)}s: ${name}`, keys: [K(at, [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.08, 0.18], push: 1.10, smooth: 0, arc: 0, ...o})]});

const P = {
  // ---- Exterior Veranda & Open Gate Lane ONLY (far west flashback x < -1.5) ----
  owner:        'pos:-10.20,1.18,0.00,0.68',
  keyArc:       'pos:-9.20,1.12,0.05,1.45',       // BOTH Owner in locker-throw pose & flying metallic key inside frame!
  ownerFlee:    'pos:-13.00,1.12,0.00,1.48',      // Owner running cleanly out open gate onto exterior street
  // ---- Room 1 — Solid Enclosed Bachelor Hall (x 0.15..6.35, z -3.40..+3.40) ----
  doorIn:       'pos:0.75,0.95,-0.45,1.22',       // crisp entry through open doorway center (zero jamb overlap)
  houseWide:    'pos:1.70,1.05,-0.35,1.25',
  split:        'pos:1.55,1.24,0.65,1.12',        // Krishnan + uncut sticky note + switchboard inside Room 1 (cam z < 3.40)
  switch:       'pos:0.10,1.42,1.98,0.56',
  note:         'pos:0.10,1.50,2.14,0.50',
  krishSwitch:  'pos:1.25,1.14,0.95,0.48',
  kadhirFace:   'pos:2.45,1.08,0.45,0.52',
  kadhirBanter: 'pos:2.85,1.04,0.18,0.56',
  parotta:      'pos:2.90,0.64,0.57,0.34',
  boysHall:     'pos:3.45,1.02,-1.35,1.12',
  comedyBoys:   'pos:2.85,1.02,-1.25,1.14',
  cowerFan:     'pos:1.05,1.05,1.40,0.58',
  kadhirSwitch: 'pos:1.95,1.05,1.10,0.58',
  switchHand:   'pos:0.42,1.32,1.65,0.58',
  photo:        'pos:4.70,1.82,-3.38,0.44',
  photoCU:      'pos:4.70,1.82,-3.38,0.40',
  boysPhoto:    'pos:3.55,1.18,-1.75,1.00',
  mock:         'pos:2.95,1.02,-1.05,1.42',
  krishMock:    'pos:2.10,1.14,-0.45,0.48',
  archEntry:    'pos:6.00,1.02,0.00,1.28',
  krishThrow:   'pos:2.45,1.04,-0.25,0.62',       // Shot 1 of Vibuthi: crisp Krishnan locker-throw close-up
  kadhirGhostBack: 'pos:4.15,1.12,-0.65,1.02',    // Shot 2 of Vibuthi: Kadhir foreground + Thatha BEHIND him
  ashFace:      'pos:3.85,1.00,0.35,0.54',        // Angry ash-covered Kadhir close-up
  kadhirAngry:  'pos:3.85,1.00,0.35,0.58',
  cower:        'pos:3.15,1.02,-0.15,1.26',       // both boys cowering before warm light returns
  emotWide:     'pos:2.95,1.06,-0.15,0.96',
  emotBoys:     'pos:3.15,1.00,0.05,0.96',
  emotWalk:     'pos:6.45,1.02,0.00,1.45',       // boys walking East through arch centerline (zero partition occl)
  cot1Ghost:    'pos:1.85,1.52,2.45,0.54',
  cot1GhostCU:  'pos:1.85,1.62,2.45,0.46',
  // ---- Room 2 — Solid Enclosed Bedroom (x 6.65..11.85, z -3.40..+3.40) ----
  room2Wide:    'pos:8.35,1.02,-0.45,1.24',
  mirrorGhost:  'pos:9.20,1.88,-3.02,0.54',
  boysRoom2:    'pos:8.35,1.02,0.05,0.96',
  krishRoom2:   'pos:7.80,1.08,-0.35,0.50',
  lampSwitch:   'pos:9.15,1.06,1.65,0.86',
  cot2Ghost:    'pos:8.60,1.55,2.45,0.54',
  cot2Snap:     'pos:8.60,1.58,2.45,0.58',
  room2Boys:    'pos:7.85,1.04,-0.35,0.98',       // boys clearly visible before lunge (NW/Center Room 2)
  chaseBoysOut: 'pos:6.45,1.16,-0.25,1.18',       // boys sprinting West through arch ahead of Grandpa
  lungeChase:   'pos:3.40,1.15,-0.10,1.14',       // boys FIRST foreground + Grandpa broom BEHIND (cam safely inside Room 1)
  sprintEnd:    'pos:3.05,1.12,-0.45,1.36',       // boys reach foreground + freeze turnaround
  // ---- Static Locked Quicksilver Finale inside SOLID Room 1 ----
  freezeHero:   'pos:2.65,1.28,-1.45,1.24',
};

export const TAKES: Take[] = [
  // [hook 0.00..2.10] single-file entry straight through open doorway center (gentle slight settle zoom)
  S('hook_1',  0.00, P.doorIn,    'FS', 52,  2, 70, {push: 1.06}),
  // [world_house 2.10..5.13] fixed interior overview
  S('world_1', 2.10, P.houseWide, 'FS', 12, 12, 74, {push: 1.04}),

  // [switch_look 5.13..13.09] locked fixed cuts + dead-still readable sticky note
  S('switch_1', 5.13,  P.split,       'FS',  54, 2, 72, {push: 1.06}),
  S('switch_2', 6.89,  P.switch,      'CU',  88, 0, 50, {push: 1.00}),
  S('switch_3', 8.70,  P.note,        'CU',  88, 0, 50, {push: 1.00}),
  S('switch_4', 10.44, P.krishSwitch, 'MCU', 38, 0, 46, {push: 1.14}),
  S('switch_5', 10.86, P.switch,      'CU',  88, 0, 50, {push: 1.00}),
  S('switch_6', 11.28, P.krishSwitch, 'MCU', 38, 0, 46, {push: 1.16}),
  S('switch_7', 11.70, P.note,        'CU',  88, 0, 50, {push: 1.00}),

  // [parotta 13.09..16.48] static tight MCU on deadpan Kadhir + crisp parotta ECU
  S('parotta_1', 13.09, P.kadhirFace, 'MCU', 12,  2, 48, {push: 1.10}),
  S('parotta_2', 14.80, P.parotta,    'CU',  44, 38, 44, {push: 1.10}),

  // [flashback_owner 16.48..22.07] Owner inside frame doing locker-throw + flying key + exits open gate!
  S('flash_1', 16.48, P.owner,     'MS',  36, 2, 54, {push: 1.08}),
  S('flash_2', 17.13, P.owner,     'MCU', 36, 2, 50, {push: 1.12}),
  S('flash_3', 19.30, P.keyArc,    'FS',   6, 4, 76, {push: 1.06}),
  S('flash_4', 20.85, P.ownerFlee, 'WS', -62, 2, 76, {push: 1.04}),

  // [comedy_back 22.07..29.43] 0:22 photo clue behind Kadhir + banter close-ups
  S('comedy_1', 22.07, P.boysPhoto,    'FS',   6, 1, 62, {push: 1.06}),
  S('comedy_2', 23.60, P.photo,        'CU',   0, 0, 46, {push: 1.10}),
  S('comedy_3', 25.87, P.comedyBoys,   'FS',   4, 2, 62, {push: 1.06}),
  S('comedy_4', 27.45, P.kadhirBanter, 'MCU', 12, 0, 50, {push: 1.06}),

  // [switch_off 29.43..34.38] Kadhir MCU -> Switchboard hand CU -> OFF snap
  S('off_1', 29.43, P.kadhirSwitch, 'MCU', 36, 2, 50, {push: 1.10}),
  S('off_1b',31.66, P.switchHand,   'CU',  78, 2, 52, {push: 1.12}),
  S('off_2', 32.78, P.switch,       'CU',  86, 0, 50, {push: 1.00}),

  // [clue 34.38..44.94] stunned Kadhir -> high-angle Room 1 -> photo subtle punch zoom
  S('clue_0', 34.38, P.cowerFan,  'MCU', 42, 14, 54, {push: 1.12}),
  S('clue_1', 35.65, P.boysHall,  'FS',  14, 14, 62, {push: 1.06}),
  S('clue_2', 37.32, P.boysPhoto, 'FS',   6,  2, 62, {push: 1.06}),
  S('clue_3', 39.83, P.photo,     'CU',   0,  0, 46, {push: 1.10}),
  S('clue_4', 41.72, P.photoCU,   'CU',  -8, -2, 44, {push: 1.18}),
  S('clue_5', 43.26, P.boysPhoto, 'FS',  10,  4, 62, {push: 1.08}),

  // [mock_boast 44.94..49.75] low-angle slight push zoom -> Krishnan smug MCU -> partition entry
  S('mock_1', 44.94, P.mock,      'FS',  12, -8, 74, {push: 1.08}),
  S('mock_2', 46.62, P.krishMock, 'MCU', 12, -4, 48, {push: 1.14}),
  S('mock_3', 48.85, P.archEntry, 'FS',  64,  3, 66, {push: 1.06}),

  // [ghost_reveal 49.75..54.59] low-angle slight push zoom as Ghost rises in Mirror!
  S('ghost_1', 49.75, P.room2Wide,   'FS', -10,  4, 74, {push: 1.04}),
  S('ghost_2', 51.59, P.mirrorGhost, 'MCU',  4, -8, 48, {push: 1.22, settle: [0.10, 0.14]}),
  S('ghost_3', 53.00, P.mirrorGhost, 'MCU', -8, -8, 48, {push: 1.16}),

  // [coward_vibuthi 54.59..69.38] snappy 2-shot locker-throw Vibuthi sequence!
  S('coward_1', 54.59, P.boysRoom2,       'FS',  -20, 6, 62, {push: 1.08}),
  S('coward_2', 57.28, P.krishRoom2,      'MCU', -18, 2, 48, {push: 1.12}),
  S('coward_2b',59.80, P.archEntry,       'FS',  -56, 4, 62, {push: 1.08}),  // quick panic dash Room 2->1
  S('coward_3', 60.45, P.krishThrow,      'MS',  -12,-4, 52, {push: 1.16}),  // Shot 1: Krishnan ONLY locker throw!
  S('coward_4', 61.85, P.kadhirGhostBack, 'FS',  -22, 2, 58, {push: 1.12}),  // Shot 2: Kadhir foreground + Thatha BEHIND!
  S('coward_5', 64.27, P.kadhirAngry,     'MCU', -12, 2, 50, {push: 1.18}),  // Frustrated ash-covered Kadhir glare
  S('coward_6', 67.36, P.cower,           'FS',  -24, 5, 74, {push: 1.04}),

  // [emotion_light 69.38..84.13] high-angle cold isolation -> warm light ON -> Grandpa confession MCUs
  S('emot_1', 69.38, P.emotWide,    'FS',   24, 14, 62, {push: 1.06}),
  S('emot_2', 72.75, P.emotBoys,    'FS',   20,  0, 62, {push: 1.10}),
  S('emot_3', 75.81, P.cot1Ghost,   'MS',  154,  4, 54, {push: 1.08}),
  S('emot_4', 78.32, P.cot1GhostCU, 'MCU', 155,  2, 48, {push: 1.10}),
  S('emot_5', 81.84, P.cot1GhostCU, 'MCU', 152,  0, 46, {push: 1.12}),

  // [emotion_story 84.13..92.89] warm bedside lamp ON + centered Grandpa smile
  S('story_1', 84.13, P.emotWalk,   'FS',    88, 4, 74, {push: 1.04}),
  S('story_2', 86.67, P.lampSwitch, 'FS',  -142, 4, 62, {push: 1.06}),
  S('story_3', 89.19, P.cot2Ghost,  'MCU', -150, 0, 48, {push: 1.10}),
  S('story_4', 91.52, P.room2Boys,  'FS',    20, 3, 62, {push: 1.08}),

  // [climax_snap 92.89..107.41] clean UNOBSTRUCTED red-eye snap -> boys sprint OUT FIRST with Grandpa BEHIND!
  S('clim_1', 92.89,  P.cot2Ghost,    'MCU', -150,   0, 48, {push: 1.08}),
  S('clim_2', 95.86,  P.cot2Snap,     'MCU', -145, -10, 50, {push: 1.24, settle: [0.10, 0.14], roll: -5}),
  S('clim_3', 98.32,  P.chaseBoysOut, 'FS',   -52,  -6, 66, {push: 1.08, roll: -3}),
  S('clim_4', 101.20, P.lungeChase,   'FS',   -62,  -6, 74, {push: 1.08}),
  S('clim_5', 103.65, P.sprintEnd,    'FS',   -30,   2, 72, {push: 1.06}),

  // [cta / QUICKSILVER FINALE 107.41..125.50] 100% locked static camera: crisp cards + boys + frozen Thatha
  S('freeze_1', 107.41, P.freezeHero, 'FS', 0, 2, 62, {push: 1.00, settle: [0.02, 0.20]}),
];

export const KICKS: Kick[] = [
  {t: 10.44, a: 0.04, z: 0.04},
  {t: 20.90, a: 0.04, z: 0.05},
  {t: 33.45, a: 0.05, z: 0.05},
  {t: 41.72, a: 0.04, z: 0.04},
  {t: 51.59, a: 0.06, z: 0.06},
  {t: 61.15, a: 0.05, z: 0.05},
  {t: 61.68, a: 0.05, z: 0.05},
  {t: 72.75, a: 0.03, z: 0.03},
  {t: 95.85, a: 0.07, z: 0.08},
  {t: 98.32, a: 0.05, z: 0.06},
  {t: 101.20, a: 0.04, z: 0.05},
  {t: 107.41, a: 0.05, z: 0.05},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 33.45, a: 0.12},
  {t: 72.75, a: 0.16},
  {t: 95.85, a: 0.22},
  {t: 107.41, a: 0.18},
];
