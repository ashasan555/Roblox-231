// 17_thatha_rent_3000 — Locked static close-ups & non-cramped framing (Render #4 overhaul).
// Zero sweeping camera arcs/dollies/pullpushes: crisp locked static MCU/CU/MS shots with smooth:0
// cuts, generous headroom (topY <= 0.78) and side margins (|top.x| <= 0.76), solid enclosed
// walls across all interior shots, and a calm locked Quicksilver outro clear of all CTA cards.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (name: string, at: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Partial<Setup> = {}): Take =>
  ({name, why: `${at.toFixed(2)}s: ${name}`, keys: [K(at, [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.02, 0.20], push: 1.00, smooth: 0, arc: 0, ...o})]});

const P = {
  // ---- Exterior Veranda & Gate Lane ONLY (far west flashback x < -1.5) ----
  owner:        'pos:-10.20,1.18,0.00,0.62',
  keyArc:       'pos:-5.50,1.10,0.00,0.62',
  ownerFlee:    'pos:-12.20,1.05,0.00,0.92',
  // ---- Room 1 — Solid Enclosed Bachelor Hall (x 0.15..6.35, z -3.40..+3.40) ----
  doorIn:       'pos:0.25,0.95,-0.40,1.02',       // frames BOTH Krishnan & Kadhir walking side-by-side cleanly
  houseWide:    'pos:1.50,1.05,-0.25,1.08',       // spacious static overview centered on walking boys
  split:        'pos:0.62,1.32,1.52,0.88',       // Krishnan + uncut sticky note + switchboard inside Room 1
  switch:       'pos:0.10,1.42,1.98,0.56',       // uncut Switchboard + Tamil sticky note on solid West wall
  note:         'pos:0.10,1.50,2.14,0.50',       // sticky note readable close-up (zero left/right edge clip)
  krishSwitch:  'pos:1.15,1.14,1.15,0.48',       // spacious tight close-up of Krishnan's face + upper chest
  kadhirFace:   'pos:2.45,0.98,0.55,0.48',       // expressive close-up of Kadhir (no head/top crop)
  parotta:      'pos:2.90,0.64,0.57,0.34',       // clean parotta foil + table edge close-up
  boysHall:     'pos:3.15,1.02,-1.25,1.12',       // non-cramped two-shot near North photo wall
  comedyBoys:   'pos:2.85,1.02,-1.38,1.12',       // centered on both boys cleanly inside Room 1 South wall
  cowerFan:     'pos:1.05,1.05,1.40,0.56',       // Kadhir stunned MCU in cold blue plunge right at 34.38s
  kadhirSwitch: 'pos:1.90,1.05,1.05,0.56',       // Kadhir deadpan MCU before slamming switch off
  switchHand:   'pos:0.42,1.32,1.65,0.58',       // Switchboard + reaching hand CU (31.66s)
  photo:        'pos:4.70,1.82,-3.38,0.44',       // Thatha wall photo + clock bottom
  photoCU:      'pos:4.70,1.82,-3.38,0.40',       // tighter beat on blinking eyes at 41.72s
  boysPhoto:    'pos:3.65,1.18,-1.85,0.96',       // both boys + wall photo clearly inside Room 1
  mock:         'pos:2.95,1.02,-1.05,1.26',       // low-angle boast with full side margin across 44.94..46.62
  krishMock:    'pos:2.10,1.14,-0.45,0.48',       // expressive smug chest close-up of Krishnan
  archEntry:    'pos:6.45,1.02,0.05,1.02',        // walking through partition doorway toward camera
  cower:        'pos:3.05,0.98,-0.05,0.82',       // non-cramped cower reaction two-shot
  archRun:      'pos:5.40,1.02,-0.25,0.96',        // sprint dash through partition arch back into Room 1 (cam strictly inside Room 1)
  vibuthi:      'pos:3.05,1.00,0.05,0.98',        // blind vibuthi throw reaction
  ashFace:      'pos:3.45,1.00,0.30,0.52',        // Kadhir close-up as ash lands across face
  kadhirAngry:  'pos:3.45,1.00,0.30,0.56',        // furious ash-faced Kadhir close-up
  emotWide:     'pos:2.95,1.06,-0.15,0.90',       // cold blue isolation high-angle two-shot
  emotBoys:     'pos:3.25,1.00,0.05,0.92',        // warm amber stunned faces
  cot1Ghost:    'pos:1.85,1.52,2.45,0.54',        // centered on seated Thatha's face/brows/mouth + son photo
  cot1GhostCU:  'pos:1.85,1.62,2.45,0.46',        // tighter tearful confession close-up on Thatha's speaking face
  // ---- Room 2 — Solid Enclosed Bedroom (x 6.65..11.85, z -3.40..+3.40) ----
  room2Wide:    'pos:8.35,1.02,0.05,0.96',        // non-cramped Room 2 entry reaction
  mirrorGhost:  'pos:9.20,1.88,-3.02,0.52',       // centered on rising Ghost face/spectacles + Mirror
  boysRoom2:    'pos:8.35,1.02,0.05,0.92',        // non-cramped coward reaction in Room 2
  krishRoom2:   'pos:7.90,1.08,0.05,0.50',        // Krishnan crying close-up (no head crop)
  lampSwitch:   'pos:9.15,1.06,2.05,0.74',        // Kadhir + warm bedside lamp + Thatha clear headroom
  cot2Ghost:    'pos:8.60,1.55,2.45,0.52',        // centered on seated Thatha's smiling face + son photo
  cot2Snap:     'pos:8.60,1.58,2.45,0.56',        // red-eye horror snap close-up with room for brows + broom
  room2Boys:    'pos:8.30,1.04,-0.05,0.88',       // both boys reacting warmly in Room 2
  lungeChase:   'pos:5.45,1.28,-0.20,0.88',       // flying broom chase inside Room 1 (clear Ghost headroom)
  sprintHall:   'pos:4.45,1.32,-0.15,0.92',       // boys sprinting West ahead of red-eyed broom lunge (clear Ghost headroom)
  sprintEnd:    'pos:2.75,1.08,-0.80,1.02',       // sprint arrival + turn inside Room 1 (safe CAMIN inside South wall)
  // ---- Static Locked Quicksilver Finale inside SOLID Room 1 ----
  freezeHero:   'pos:2.65,1.28,-1.45,1.24',       // locked spacious frame: boys + frozen Thatha + ALL 6 CTA cards 100% clear
};

export const TAKES: Take[] = [
  // [hook 0.00..2.10] static joyful front-facing doorway frame (both boys clearly visible)
  S('hook_1',  0.00, P.doorIn,    'FS', 64,  2, 62),
  // [world_house 2.10..5.13] clean static high-corner overview inside enclosed Room 1
  S('world_1', 2.10, P.houseWide, 'FS', 14, 12, 62),

  // [switch_look 5.13..13.09] locked static OTS + clean tight static CU cuts on tak-tak-tak
  S('switch_1', 5.13,  P.split,       'FS',  56, 2, 62),
  S('switch_2', 6.89,  P.switch,      'CU',  88, 0, 50),
  S('switch_3', 8.70,  P.note,        'CU',  88, 0, 50),
  S('switch_4', 10.44, P.krishSwitch, 'MCU', 38, 0, 46),
  S('switch_5', 10.86, P.switch,      'CU',  88, 0, 50),
  S('switch_6', 11.28, P.krishSwitch, 'MCU', 38, 0, 46),
  S('switch_7', 11.70, P.note,        'CU',  88, 0, 50),

  // [parotta 13.09..16.48] static tight MCU on deadpan Kadhir + crisp ECU on parotta foil
  S('parotta_1', 13.09, P.kadhirFace, 'MCU', 12,  2, 48),
  S('parotta_2', 14.80, P.parotta,    'CU',  14, 16, 44),

  // [flashback_owner 16.48..22.07] daylight veranda lane: clean static shots (zero drift)
  S('flash_1', 16.48, P.owner,     'MS',  48, 2, 54),
  S('flash_2', 17.13, P.owner,     'MCU', 44, 2, 50),
  S('flash_3', 19.50, P.keyArc,    'MS',  35, 5, 56),
  S('flash_4', 20.90, P.ownerFlee, 'FS', -52, 2, 60),

  // [comedy_back 22.07..29.43] 0:22 photo clue behind Kadhir + clean front reaction close-ups
  S('comedy_1', 22.07, P.boysPhoto,  'FS',   6, 1, 62),
  S('comedy_2', 23.60, P.photo,      'CU',   0, 0, 46),
  S('comedy_3', 25.87, P.comedyBoys, 'FS',   4, 2, 62),
  S('comedy_4', 27.45, P.kadhirFace, 'MCU', 12, 2, 48),

  // [switch_off 29.43..34.38] Kadhir deadpan MCU -> Switchboard + reaching hand CU -> OFF snap
  S('off_1', 29.43, P.kadhirSwitch, 'MCU', 36, 2, 50),
  S('off_1b',31.66, P.switchHand,   'CU',  78, 2, 52),
  S('off_2', 32.78, P.switch,       'CU',  86, 0, 50),

  // [clue 34.38..44.94] stunned Kadhir MCU right as switch snaps -> move to photo wall -> blinking photo punch-in
  S('clue_0', 34.38, P.cowerFan,  'MCU', 42, 14, 54),
  S('clue_1', 35.65, P.boysHall,  'FS',  14, 14, 62),
  S('clue_2', 37.32, P.boysPhoto, 'FS',   6,  2, 62),
  S('clue_3', 39.83, P.photo,     'CU',   0,  0, 46),
  S('clue_4', 41.72, P.photoCU,   'CU',  -8, -2, 44),
  S('clue_5', 43.26, P.boysPhoto, 'FS',  10,  4, 62),

  // [mock_boast 44.94..49.75] static low-angle boast -> clean close-up -> static Room-2 arch entry
  S('mock_1', 44.94, P.mock,      'FS',  12, -8, 62),
  S('mock_2', 46.62, P.krishMock, 'MCU', 12, -4, 48),
  S('mock_3', 48.85, P.archEntry, 'FS',  64,  3, 62),

  // [ghost_reveal 49.75..54.59] static low-angle Ghost face + spectacles centered cleanly in Room 2 mirror
  S('ghost_1', 49.75, P.room2Wide,   'FS', -16,  4, 62),
  S('ghost_2', 51.59, P.mirrorGhost, 'MCU',  4, -8, 48),
  S('ghost_3', 53.00, P.mirrorGhost, 'MCU', -8, -8, 48),

  // [coward_vibuthi 54.59..69.38] clean tight coward/ash/angry close-ups with zero head clip or side cramp
  S('coward_1', 54.59, P.boysRoom2,   'FS',  -20, 6, 62),
  S('coward_2', 57.28, P.krishRoom2,  'MCU', -18, 2, 48),
  S('coward_3', 60.35, P.vibuthi,     'FS',  -24, 4, 62),
  S('coward_4', 62.20, P.ashFace,     'MCU', -10, 0, 50),
  S('coward_5', 64.27, P.kadhirAngry, 'MCU', -12, 2, 50),
  S('coward_6', 67.36, P.cower,       'FS',  -22, 5, 62),

  // [emotion_light 69.38..84.13] static high-angle isolation -> warm ON -> centered Grandpa face close-ups
  S('emot_1', 69.38, P.emotWide,    'FS',   24, 14, 62),
  S('emot_2', 72.75, P.emotBoys,    'FS',   20,  0, 62),
  S('emot_3', 75.81, P.cot1Ghost,   'MS',  154,  4, 54),
  S('emot_4', 78.32, P.cot1GhostCU, 'MCU', 155,  2, 48),
  S('emot_5', 81.84, P.cot1GhostCU, 'MCU', 152,  0, 46),

  // [emotion_story 84.13..92.89] static warm lamp ON + centered Grandpa smile close-up
  S('story_1', 84.13, P.emotBoys,   'FS',    20, 4, 62),
  S('story_2', 86.67, P.lampSwitch, 'FS',  -142, 4, 60),
  S('story_3', 89.19, P.cot2Ghost,  'MCU', -150, 0, 48),
  S('story_4', 91.52, P.room2Boys,  'FS',    24, 3, 62),

  // [climax_snap 92.89..107.41] static warm smile -> LOW-ANGLE RED-EYE SNAP -> static hallway chase cuts
  S('clim_1', 92.89,  P.cot2Ghost,  'MCU', -150,   0, 48),
  S('clim_2', 95.86,  P.cot2Snap,   'MCU', -152, -10, 50, {roll: -5}),
  S('clim_3', 98.32,  P.lungeChase, 'FS',   -84, -10, 62, {roll: -4}),
  S('clim_4', 100.12, P.lungeChase, 'FS',   -86,  -8, 62),
  S('clim_5', 102.61, P.sprintHall, 'FS',   -82,  -6, 62),
  S('clim_6', 105.65, P.sprintEnd,  'FS',   -10,   2, 62),

  // [cta / QUICKSILVER FINALE 107.41..125.50] 100% LOCKED static wide frame inside solid Room 1
  // so CTA cards, boys' reactions, frozen Thatha, and flying ash stay razor-sharp & stationary.
  S('freeze_1', 107.41, P.freezeHero, 'FS', 0, 2, 62),
];

export const KICKS: Kick[] = [
  {t: 10.44, a: 0.04, z: 0.04},
  {t: 20.90, a: 0.04, z: 0.05},
  {t: 33.45, a: 0.05, z: 0.05},
  {t: 41.72, a: 0.04, z: 0.04},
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
