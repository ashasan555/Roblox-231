// 09 MIDNIGHT DOSA (v1) — 52 dynamic camera takes (ALL v6 + 08 framing lessons baked in!):
//   - Closing front wall at z=20.0 -> ZERO zoom-out wall blocks
//   - All wide signs/notes centered inside vertical 9:16 middle 57% (r=0.56, fov=56)
//   - Tall 'shadow' head CUs at y=1.70, r=0.64, fov=40-42
//   - Macro ECUs for gas burner, steel idli pots, light switch, karandi spatula, crispy dosa flip, SAAPTTU PO DA note, DOSA #3 clue, FOLLOW/DOSA CTA!
//   - ZERO backs-to-camera
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {CUTS} from './cuts';

export const PROPS: Props = {};
const T = (id: string) => {
  const row = CUTS.find((c) => c[1] === id);
  if (!row) throw new Error('missing cut ' + id);
  return row[0];
};

// Kitchen coordinate reference:
//   Counter/Stove: x in [-1.95, +1.25], z=4.65, top y=0.90
//   Dosa Tawa:     [-0.25, 0.98, 4.65]
//   Idli Pots:     [-1.25, 1.15, 4.65]
//   Shadow Chef:   [-0.25, 0, 4.05] (behind stove facing +z!)
//   Note / Clue:   [-0.25, 0.95, 4.92] | DOSA #3 clue [0.72, 0.95, 4.86]
//   Fridge:        [+2.20, 0..2.05, 7.45] (faces -x)
//   Light Switch:  [-2.54, 1.25, 7.65] (faces +x)
//   Wall Note:     [+1.15, 1.58, 3.30] (faces +z)
//   Clock:         [+0.30, 2.38, 3.30] (faces +z)
//   CTA Sign:      [-0.25, 1.58, 3.34] (faces +z)
export const TAKES: Take[] = [
  // hook
  {name: 'hook_wide', why: 'moody midnight Tamil kitchen wide',          keys: [K(T('hook_wide'), ['pos:0.0,1.25,6.8,0.92'], 'MS',   6,  4, 62, {push: 1.18, settle: [0.10, 0.22]})]},
  {name: 'hook_pots', why: 'rattling steel idli pots ECU',              keys: [K(T('hook_pots'), ['pos:-1.25,1.18,4.65,0.44'],'CU', 12,  4, 38, {push: 1.32, settle: [0.12, 0.16], roll: 3.0})]},
  {name: 'hook_kid',  why: 'hero front CU shhh warning',                keys: [K(T('hook_kid'),  ['pos:0.0,1.04,8.65,0.52'],  'CU',  12, -2, 36, {push: 1.28, settle: [0.10, 0.18]})]},

  // price
  {name: 'price_stove',  why: 'glowing blue stove burner behind dark',  keys: [K(T('price_stove'),  ['pos:-0.25,1.02,4.65,0.54'],'MS',   8,  6, 46, {push: 1.26, settle: [0.08, 0.18]})]},
  {name: 'price_shadow', why: 'tall dark shadow rising behind stove',   keys: [K(T('price_shadow'), ['pos:-0.25,1.32,4.10,0.88'],'MS',  10, -2, 52, {push: 1.26, settle: [0.10, 0.18]})]},
  {name: 'price_head',   why: 'shadow void-black head CU (headroom)',   keys: [K(T('price_head'),   ['pos:-0.25,1.72,4.10,0.64'],'CU',   6, -4, 40, {push: 1.38, settle: [0.12, 0.14], roll: -3.2})]},

  // world1
  {name: 'world1_fridge', why: 'humming fridge glowing edge',           keys: [K(T('world1_fridge'), ['pos:2.10,1.18,7.45,0.68'],'MS', -86,  2, 52, {push: 1.18, settle: [0.08, 0.20]})]},
  {name: 'world1_pots',   why: 'steel idli vessels rattling ECU',       keys: [K(T('world1_pots'),   ['pos:-1.25,1.18,4.65,0.40'],'CU',  -8,  4, 38, {push: 1.34, settle: [0.10, 0.14]})]},
  {name: 'world1_flame',  why: 'gas burner snapping blue flame ECU',    keys: [K(T('world1_flame'),  ['pos:-0.25,0.96,4.65,0.34'],'ECU',  6, 18, 36, {push: 1.36, settle: [0.12, 0.14]})]},

  // world2 — BRIGHT GOLDEN MORNING!
  {name: 'world2_morn', why: 'bright golden morning kitchen wide',      keys: [K(T('world2_morn'), ['pos:-0.15,1.20,7.2,0.88'], 'MS',   8,  4, 62, {push: 1.08, settle: [0.08, 0.20]})]},
  {name: 'world2_kids', why: 'leo and hero shocked morning two-shot',   keys: [K(T('world2_kids'), ['pos:0.15,1.08,8.55,0.72'], 'MS',  16,  2, 50, {push: 1.24, settle: [0.08, 0.18]})]},
  {name: 'world2_bowl', why: 'empty chutney bowl morning counter ECU',  keys: [K(T('world2_bowl'), ['pos:0.45,0.96,4.78,0.38'], 'CU',   8, 24, 38, {push: 1.34, settle: [0.10, 0.16]})]},

  // world3
  {name: 'world3_note',   why: 'wall note DONT TURN ON LIGHT safe 9:16', keys: [K(T('world3_note'),   ['pos:1.15,1.58,3.34,0.56'], 'CU',   0,  0, 56, {push: 1.10, settle: [0.08, 0.18]})]},
  {name: 'world3_switch', why: 'chunky wall light switch red toggle ECU',keys: [K(T('world3_switch'), ['pos:-2.48,1.25,7.65,0.32'],'CU',  90,  0, 38, {push: 1.34, settle: [0.10, 0.14]})]},

  // me
  {name: 'me_cu',     why: 'hungry hero front CU headroom safe',        keys: [K(T('me_cu'),     ['pos:-0.10,1.06,8.75,0.54'],  'CU',  14, -2, 38, {push: 1.24, settle: [0.08, 0.18]})]},
  {name: 'me_pickle', why: 'oorugai pickle jar macro ECU',              keys: [K(T('me_pickle'), ['pos:0.78,0.98,4.68,0.34'],   'CU',   8, 16, 36, {push: 1.32, settle: [0.10, 0.16]})]},
  {name: 'me_sneak',  why: 'hero sneaking into dark kitchen MS',        keys: [K(T('me_sneak'),  ['pos:-0.35,1.00,8.20,0.78'],  'MS',  20,  2, 52, {push: 1.20, settle: [0.08, 0.20]})]},

  // planted — Amma warning!
  {name: 'planted_mom', why: 'amma warm warning MS',                    keys: [K(T('planted_mom'), ['pos:0.15,1.22,8.10,0.68'],  'MS',  14,  2, 48, {push: 1.20, settle: [0.08, 0.20]})]},
  {name: 'planted_cu',  why: 'amma tight serious warning CU',           keys: [K(T('planted_cu'),  ['pos:0.15,1.32,8.10,0.48'],  'CU',  10, -2, 36, {push: 1.32, settle: [0.10, 0.18]})]},

  // oneday
  {name: 'oneday_clock', why: 'digital clock flips 12:00 red ECU',      keys: [K(T('oneday_clock'), ['pos:0.30,2.38,3.32,0.38'], 'CU',   0, -4, 38, {push: 1.36, settle: [0.12, 0.14], roll: -2.8})]},
  {name: 'oneday_dark',  why: 'pitch dark kitchen establishing MS',     keys: [K(T('oneday_dark'),  ['pos:0.0,1.20,7.2,0.90'],   'MS',   4,  4, 60, {push: 1.12, settle: [0.08, 0.20]})]},
  {name: 'oneday_pots',  why: 'steel idli vessels BANG jump ECU',       keys: [K(T('oneday_pots'),  ['pos:-1.25,1.18,4.65,0.44'],'CU',  10,  4, 40, {push: 1.38, settle: [0.14, 0.12], roll: 3.2})]},

  // creep
  {name: 'creep_tiptoe', why: 'hero tiptoeing cautiously MS',           keys: [K(T('creep_tiptoe'), ['pos:-0.35,0.98,7.95,0.78'],'MS',  22,  4, 52, {push: 1.20, settle: [0.08, 0.20]})]},
  {name: 'creep_fridge', why: 'fridge crack glowing warm light ECU',    keys: [K(T('creep_fridge'), ['pos:2.10,1.15,7.45,0.62'],'MS', -86,  2, 50, {push: 1.26, settle: [0.10, 0.18]})]},
  {name: 'creep_kid',    why: 'hero gulping nervous front CU',          keys: [K(T('creep_kid'),    ['pos:-0.35,1.04,7.80,0.48'],'CU',  18, -2, 36, {push: 1.30, settle: [0.10, 0.16]})]},

  // sound
  {name: 'sound_flame', why: 'gas burner sizzling blue ring ECU',       keys: [K(T('sound_flame'), ['pos:-0.25,0.96,4.65,0.34'], 'ECU',  8, 22, 36, {push: 1.36, settle: [0.10, 0.14]})]},
  {name: 'sound_tawa',  why: 'hot black tawa sizzling steam ECU',       keys: [K(T('sound_tawa'),  ['pos:-0.25,1.02,4.65,0.42'], 'CU',   6, 26, 38, {push: 1.32, settle: [0.10, 0.16]})]},
  {name: 'sound_kid',   why: 'hero sniffing confused front CU',         keys: [K(T('sound_kid'),   ['pos:-0.35,1.04,7.70,0.48'], 'CU',  16, -2, 36, {push: 1.26, settle: [0.08, 0.18]})]},

  // shadow — horror peak!
  {name: 'shadow_loom',  why: 'tall dark figure behind stove MS',       keys: [K(T('shadow_loom'),  ['pos:-0.25,1.30,4.15,0.88'],'MS',  12, -2, 54, {push: 1.28, settle: [0.12, 0.16], roll: 3.4})]},
  {name: 'shadow_head',  why: 'faceless void head rim CU (safe)',       keys: [K(T('shadow_head'),  ['pos:-0.25,1.72,4.10,0.64'],'CU',   6, -4, 40, {push: 1.44, settle: [0.14, 0.12]})]},
  {name: 'shadow_blade', why: 'gleaming metal mystery blade glint ECU', keys: [K(T('shadow_blade'), ['pos:0.18,1.22,4.52,0.36'], 'CU',  18,  2, 38, {push: 1.40, settle: [0.12, 0.12], roll: -3.2})]},

  // panic
  {name: 'panic_legs',  why: 'hero trembling legs shaking CU',          keys: [K(T('panic_legs'),  ['pos:-1.25,0.28,7.65,0.52'], 'CU',  22, 16, 42, {push: 1.28, settle: [0.10, 0.14]})]},
  {name: 'panic_turn',  why: 'hero spinning panicked toward wall MS',   keys: [K(T('panic_turn'),  ['pos:-1.35,1.02,7.65,0.72'], 'MS',  36,  2, 52, {push: 1.32, settle: [0.12, 0.12]})]},
  {name: 'panic_elbow', why: 'elbow bumping wall light switch ECU',     keys: [K(T('panic_elbow'), ['pos:-2.46,1.25,7.65,0.36'], 'CU',  84,  2, 42, {push: 1.38, settle: [0.12, 0.12], roll: 3.0})]},

  // click — LIGHTS SNAP ON!
  {name: 'click_switch', why: 'switch toggle snapping ON ECU',          keys: [K(T('click_switch'), ['pos:-2.48,1.25,7.65,0.30'],'CU',  90,  0, 38, {push: 1.34, settle: [0.10, 0.14]})]},
  {name: 'click_tube',   why: 'ceiling tube flashing bright white',     keys: [K(T('click_tube'),   ['pos:0.0,2.85,6.4,0.82'],    'MS',   0, -18, 58, {push: 1.20, settle: [0.08, 0.16]})]},
  {name: 'click_eyes',   why: 'hero squeezing eyes shut hands up CU',   keys: [K(T('click_eyes'),   ['pos:-1.25,1.06,7.65,0.50'],'CU',  48, -2, 36, {push: 1.36, settle: [0.12, 0.14]})]},

  // twist — HILARIOUS COMEDY FLIP!!
  {name: 'twist_karandi', why: 'reveal its a stainless DOSA KARANDI!',  keys: [K(T('twist_karandi'), ['pos:0.18,1.20,4.52,0.40'],'CU',  16,  2, 40, {push: 1.28, settle: [0.10, 0.18]})]},
  {name: 'twist_apron',   why: 'shadow wearing bright white apron MS',  keys: [K(T('twist_apron'),   ['pos:-0.25,1.26,4.10,0.86'],'MS',   8,  2, 52, {push: 1.18, settle: [0.08, 0.20]})]},
  {name: 'twist_flip',    why: 'golden crispy dosa flipping mid-air!',  keys: [K(T('twist_flip'),    ['pos:-0.25,1.16,4.65,0.48'],'CU',  10, 12, 42, {push: 1.32, settle: [0.12, 0.16], roll: -2.8})]},
  {name: 'twist_kid',     why: 'hero jaw-drop amazed smile front CU',   keys: [K(T('twist_kid'),     ['pos:-0.25,1.04,7.40,0.50'],'CU',  16, -2, 36, {push: 1.28, settle: [0.10, 0.18]})]},

  // note
  {name: 'note_slide', why: 'SAAPTTU PO DA note safe 9:16 ECU',         keys: [K(T('note_slide'), ['pos:-0.25,1.02,5.02,0.46'], 'CU',   0, 26, 46, {push: 1.18, settle: [0.10, 0.18]})]},
  {name: 'note_dosa',  why: 'plate with hot dosa and chutneys ECU',     keys: [K(T('note_dosa'),  ['pos:0.42,0.98,4.78,0.46'],  'CU',  10, 24, 42, {push: 1.28, settle: [0.10, 0.16]})]},
  {name: 'note_clue',  why: 'hidden secret DOSA #3 clue tag ECU',       keys: [K(T('note_clue'),  ['pos:0.86,0.98,4.88,0.34'],  'CU',   0, 24, 44, {push: 1.22, settle: [0.10, 0.16]})]},

  // question (engagement!)
  {name: 'q_kid',  why: 'hero playful shrug asking viewers CU',         keys: [K(T('q_kid'),  ['pos:-0.25,1.04,7.40,0.52'], 'CU',  14, -2, 38, {push: 1.24, settle: [0.08, 0.18]})]},
  {name: 'q_chef', why: 'apron shadow polite nod with spatula MS',      keys: [K(T('q_chef'), ['pos:-0.25,1.28,4.10,0.82'], 'MS',  12,  0, 50, {push: 1.20, settle: [0.08, 0.18]})]},
  {name: 'q_dosa', why: 'steaming crispy dosa plate enticing ECU',      keys: [K(T('q_dosa'), ['pos:0.42,0.98,4.78,0.42'],  'CU',  -8, 22, 40, {push: 1.28, settle: [0.08, 0.18]})]},

  // share (engagement!)
  {name: 'share_both',   why: 'hero and apron shadow thumbs-up MS',     keys: [K(T('share_both'),   ['pos:0.0,1.16,5.80,0.86'],  'MS',   8,  2, 56, {push: 1.18, settle: [0.08, 0.20]})]},
  {name: 'share_fridge', why: 'glowing midnight fridge wide MS',        keys: [K(T('share_fridge'), ['pos:2.05,1.18,7.45,0.68'], 'MS', -84,  2, 52, {push: 1.22, settle: [0.08, 0.18]})]},
  {name: 'share_clue',   why: 'quick flash back to DOSA #3 tag ECU',    keys: [K(T('share_clue'),   ['pos:0.86,0.98,4.88,0.36'], 'CU',   0, 24, 44, {push: 1.24, settle: [0.10, 0.16]})]},

  // cta (Follow / Subscribe + Comment "DOSA"!)
  {name: 'cta_kid',  why: 'hero waving pointing up smiling CU',         keys: [K(T('cta_kid'),  ['pos:-0.25,1.04,7.40,0.54'], 'CU',  10, -2, 38, {push: 1.26, settle: [0.08, 0.18]})]},
  {name: 'cta_sign', why: 'FOLLOW + COMMENT DOSA readable safe 9:16',   keys: [K(T('cta_sign'), ['pos:-0.25,1.58,3.34,0.56'], 'CU',   0,  0, 56, {push: 1.14, settle: [0.10, 0.16]})]},
];

export const KICKS: Kick[] = [
  {t: T('hook_pots') + 0.04, a: 0.08, z: 0.10},
  {t: T('oneday_pots') + 0.04, a: 0.12, z: 0.14},
  {t: T('shadow_loom') + 0.06, a: 0.10, z: 0.12},
  {t: T('shadow_head') + 0.04, a: 0.11, z: 0.13},
  {t: T('panic_elbow') + 0.08, a: 0.10, z: 0.12},
  {t: T('click_switch') + 0.04, a: 0.12, z: 0.15},
  {t: T('twist_flip') + 0.08, a: 0.07, z: 0.09},
];

export const WHIPS: Whip[] = [
  {t: T('price_shadow'), d: 0.20, dir: 1},
  {t: T('shadow_loom'), d: 0.20, dir: -1},
  {t: T('click_switch'), d: 0.16, dir: 1},
  {t: T('twist_karandi'), d: 0.18, dir: -1},
  {t: T('cta_sign'), d: 0.18, dir: 1},
];

export const FLASHES: Flash[] = [
  {t: T('oneday_clock'), a: 0.45},
  {t: T('shadow_head'), a: 0.60},
  {t: T('click_tube'), a: 0.90},
  {t: T('twist_karandi'), a: 0.45},
];
