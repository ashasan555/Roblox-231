// 16_midnight_lift_b2 — locked to 87.800s voice.mp3, frame-0 true red B2 button ECU (x=-0.39),
// cabin cameras guarded safely inside x -0.95..0.95 z -0.90..+0.90 or outside lobby z >= 1.45,
// calm 1.6-2.8s shot rhythm + sharp vertical low-angle horror framing + smooth:0 on sharp impact cuts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (name: string, at: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Parameters<typeof K>[6] = {}): Take =>
  ({name, why: `${at.toFixed(2)}s: ${name}`, keys: [K(at, [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.03, 0.20], push: 1.05, ...o})]});

const P = {
  // ---- cabin interior (x -1.05..1.05, z -1.02..1.00; closed doors z=1.00 -> ALL closed-door cameras MUST keep cam.z <= 0.88!) ----
  b2Btn:         'pos:-0.39,1.20,-0.94,0.08',
  panel:         'pos:-0.52,1.38,-0.94,0.14',
  panelBtn:      'pos:-0.38,1.16,-0.65,0.26',
  ledIn:         'pos:0.0,2.40,0.96,0.14',
  mirror:        'pos:0.32,1.45,-0.96,0.22',
  doors:         'pos:0.0,1.25,0.98,0.24',
  cabinTwo:      'pos:0.02,1.24,-0.42,0.27',
  krishCabin:    'pos:0.34,1.46,-0.42,0.20',
  kadhCabin:     'pos:-0.30,1.04,-0.42,0.20',
  kadhRight:     'pos:-0.32,1.04,-0.42,0.20',
  kadhPanicHide: 'pos:0.02,1.22,-0.42,0.27',
  watchFlash:    'pos:-0.08,1.36,-0.58,0.27',
  whistleFloor:  'pos:0.12,0.20,0.22,0.22',
  // ---- Ground Lobby (z 1.20..9.55) ----
  lobbyEntry:    'pos:0.00,1.18,4.25,0.42',
  lobbyDoorsIn:  'pos:0.00,1.25,1.95,0.52',
  lobbyBoysOut:  'pos:0.02,1.32,2.45,0.46',
  watchTwist:    'pos:-1.45,1.45,4.90,0.38',
  watchBiryani:  'pos:-1.33,1.12,4.56,0.28',
  watchFaceCu:   'pos:-1.45,1.58,4.90,0.30',
  watchSubCard:  'pos:-1.45,1.76,4.90,0.52',
  // ---- B2 basement (z 1.20..9.55) ----
  b2Doors:       'pos:0.0,1.35,1.25,0.26',
  entity:        'pos:0.0,1.22,3.60,0.62',
  entityCu:      'pos:0.0,1.38,3.25,0.44',
  boysB2:        'pos:0.00,1.32,0.45,0.34',
  biryaniThrow:  'pos:-0.15,1.05,2.80,0.55',
};

export const TAKES: Take[] = [
  // [hook] 0.00..4.46: true taped red B2 button ECU -> taped panel -> panicked Krishnan
  S('hook_1',       0.00, P.b2Btn,         'ECU',  0,  2, 42, {push: 1.05, arc: 0, smooth: 0}),
  S('hook_2',       1.50, P.panel,         'MCU',  4,  4, 48, {push: 1.05, arc: 0, smooth: 0}),
  S('hook_3',       3.00, P.krishCabin,    'CU',  -10,  3, 60, {push: 1.06, arc: 0, smooth: 0}),

  // [price] 4.46..12.10: red B2 button warning -> dark B2 shadow corridor -> watchman pressing B2 flashback
  S('price_1',      4.46, P.b2Btn,         'CU',   -8,  2, 30, {push: 1.07, arc: 0, smooth: 0}),
  S('price_2',      6.90, P.b2Doors,       'MS',  180,-10, 56, {push: 1.07, arc: 0, smooth: 0}),
  S('price_3',      9.38, P.watchFlash,    'MS',   10,  3, 66, {push: 1.04, arc: 0, smooth: 0}),

  // [morning] 12.10..14.80: rbxdayin sunny cabin open doors -> metallic watchman whistle alone on lift floor
  S('morning_1',   12.10, P.whistleFloor,  'MS',   10, 26, 46, {push: 1.05, smooth: 0}),
  S('morning_2',   13.30, P.whistleFloor,  'ECU',  14, 32, 32, {push: 1.07, smooth: 0}),

  // [night] 14.80..19.46: 12:15 AM front-3/4 lobby walk with hot biryani -> entering lift -> doors close
  S('night_1',     14.80, P.lobbyEntry,    'MS',  166,  6, 54, {push: 1.05, arc: 0, smooth: 0}),
  S('night_2',     16.30, P.lobbyDoorsIn,  'MS',   14,  6, 46, {push: 1.06}),
  S('night_3',     18.25, P.doors,         'MS',    0,  2, 48, {push: 1.05, arc: 0, smooth: 0}),

  // [comedy] 19.46..32.22: Krishnan scared, Kadhir smug Aadhaar joke, Kadhir presses red B2 button!
  S('comedy_1',    19.46, P.krishCabin,    'CU',  -12,  3, 56, {push: 1.05, arc: 0, smooth: 0}),
  S('comedy_2',    22.25, P.kadhCabin,     'CU',   12,  3, 56, {push: 1.05, arc: 0, smooth: 0}),
  S('comedy_3',    24.60, P.cabinTwo,      'MS',    0,  2, 68, {push: 1.04, arc: 0, smooth: 0}),
  S('comedy_4',    27.30, P.kadhCabin,     'MCU',  10,  2, 56, {push: 1.05, arc: 0, smooth: 0}),
  S('comedy_5',    29.85, P.panelBtn,      'MS',   18,  3, 66, {push: 1.05, arc: 0, smooth: 0}),

  // [panic] 32.22..42.46: ceiling power cut + red strobe -> Kadhir Vadivelu U-turn behind Krishnan!
  S('panic_1',     32.22, P.cabinTwo,      'MS',    0, -4, 68, {push: 1.04, arc: 0, smooth: 0}),
  S('panic_2',     34.95, P.kadhPanicHide, 'MS',   -6, -4, 68, {push: 1.04, arc: 0, smooth: 0}),
  S('panic_3',     38.20, P.kadhPanicHide, 'MS',   -8, -4, 68, {push: 1.04, arc: 0, smooth: 0}),
  S('panic_4',     40.40, P.cabinTwo,      'MS',    2, -4, 68, {push: 1.04, arc: 0, smooth: 0}),

  // [descent] 42.46..55.64: LED countdown 4..3..2..1..G -> DING bright white light -> Kadhir smug again!
  S('descent_1',   42.46, P.ledIn,         'CU',  180, -8, 34, {push: 1.06, arc: 0, smooth: 0}),
  S('descent_2',   44.80, P.ledIn,         'ECU', 180, -8, 30, {push: 1.08, arc: 0, smooth: 0}),
  S('descent_3',   47.76, P.cabinTwo,      'MS',    0,  2, 68, {push: 1.04, arc: 0, smooth: 0}),
  S('descent_4',   50.40, P.kadhRight,     'CU',   10,  3, 56, {push: 1.05, arc: 0, smooth: 0}),
  S('descent_5',   53.20, P.doors,         'MS',  180,  0, 68, {push: 1.05, arc: 0, smooth: 0}),

  // [b2] 55.64..63.66: doors open onto dark wet B2 corridor -> faceless watchman shadow reaches out!
  S('b2_1',        55.64, P.b2Doors,       'MS',    0, -2, 48, {push: 1.05, arc: 0, smooth: 0}),
  S('b2_2',        58.30, P.entity,        'MS',  180, -8, 50, {push: 1.07, arc: 0, smooth: 0}),
  S('b2_3',        60.20, P.entityCu,      'MCU', 180, -8, 44, {push: 1.08, arc: 0, smooth: 0}),
  S('b2_4',        61.80, P.boysB2,        'MS',    0,-10, 48, {push: 1.06, arc: 0, smooth: 0}),

  // [throw] 63.66..70.50: Kadhir hurls Rs.499 hot biryani at B2 entity -> slams door close!
  S('throw_1',     63.66, P.boysB2,        'MS',  -14,-10, 48, {push: 1.06, arc: 0, smooth: 0}),
  S('throw_2',     67.15, P.biryaniThrow,  'MS',  118, -4, 58, {push: 1.08, arc: 0, smooth: 0}),
  S('throw_3',     68.80, P.panel,         'MCU',  48,  4, 46, {push: 1.07, arc: 0, smooth: 0}),

  // [escape] 70.50..74.40: climb G -> bright Ground Lobby doors open -> relieved walk -> horror gasp!
  S('escape_1',    70.50, P.ledIn,         'CU',  180, -8, 34, {push: 1.06, arc: 0, smooth: 0}),
  S('escape_2',    71.85, P.lobbyBoysOut,  'MS',   14,  5, 48, {push: 1.05, smooth: 0}),

  // [twist] 74.40..87.80: Watchman Uncle at Ground Lobby opening the exact B2 biryani box + Subscribe!
  S('twist_1',     74.40, P.watchTwist,    'MS',  166, -8, 46, {push: 1.07, smooth: 0}),
  S('twist_2',     77.78, P.watchBiryani,  'CU',  146, 10, 38, {push: 1.06, smooth: 0}),
  S('twist_3',     81.12, P.watchFaceCu,   'CU',  164, -4, 40, {push: 1.07, smooth: 0}),
  S('twist_4',     83.90, P.lobbyBoysOut,  'CU',   14, -8, 38, {push: 1.06, smooth: 0}),
  S('twist_5',     84.82, P.watchSubCard,  'MS',  184, -6, 52, {push: 1.06, arc: 0, smooth: 0}),
];

export const KICKS: Kick[] = [
  {t: 10.35, a: 0.06, z: 0.08},
  {t: 30.35, a: 0.07, z: 0.09},
  {t: 32.25, a: 0.07, z: 0.09},
  {t: 47.76, a: 0.05, z: 0.07},
  {t: 58.30, a: 0.07, z: 0.09},
  {t: 68.00, a: 0.08, z: 0.10},
  {t: 73.95, a: 0.07, z: 0.09},
  {t: 84.80, a: 0.09, z: 0.11},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 47.76, a: 0.22},
  {t: 84.80, a: 0.18},
];
