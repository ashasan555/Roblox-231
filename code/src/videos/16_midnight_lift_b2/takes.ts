// 16_midnight_lift_b2 — locked to 87.800s voice.mp3, frame-0 true red B2 button,
// dynamic 4th-wall cutaway (west wall culls when cam.x < -1.16) for breathy spacious framing across all cabin scenes,
// soft camera drift (push 1.02) & spacious MS/MCU framing across Lobby/B2/Watchman finale.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (name: string, at: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Parameters<typeof K>[6] = {}): Take =>
  ({name, why: `${at.toFixed(2)}s: ${name}`, keys: [K(at, [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.02, 0.25], push: 1.02, ...o})]});

const P = {
  // ---- cabin interior (x -1.20..1.20, z -1.35..1.00; doors z=1.00; west wall culls when cam.x < -1.16) ----
  b2Btn:         'pos:-0.42,1.20,-1.27,0.22',
  panel:         'pos:-0.46,1.34,-1.05,0.40',
  panelBtn:      'pos:-0.36,1.18,-1.02,0.44',
  ledIn:         'pos:0.0,2.38,0.96,0.32',
  doors:         'pos:0.0,1.26,-0.45,0.46',
  cabinTwo:      'pos:0.04,1.26,-0.72,0.50',
  krishCabin:    'pos:0.38,1.36,-0.74,0.40',
  kadhCabin:     'pos:-0.30,1.08,-0.70,0.40',
  kadhRight:     'pos:-0.30,1.10,-0.70,0.42',
  kadhPanicHide: 'pos:0.04,1.22,-0.68,0.50',
  watchFlash:    'pos:-0.08,1.34,-0.92,0.46',
  whistleFloor:  'pos:0.12,0.22,0.22,0.34',
  // ---- Ground Lobby (z 1.20..9.55) ----
  lobbyEntry:    'pos:0.00,1.18,4.25,0.58',
  lobbyDoorsIn:  'pos:0.00,1.25,1.95,0.64',
  lobbyBoysOut:  'pos:0.02,1.28,2.45,0.60',
  watchTwist:    'pos:-1.45,1.24,4.90,0.62',
  watchBiryani:  'pos:-1.33,1.12,4.62,0.48',
  watchFaceCu:   'pos:-1.45,1.36,4.90,0.48',
  watchSubCard:  'pos:-1.45,1.56,4.90,0.66',
  // ---- B2 basement (z 1.20..9.55) ----
  b2Doors:       'pos:0.0,1.32,1.55,0.44',
  entity:        'pos:0.0,1.22,3.60,0.76',
  entityCu:      'pos:0.0,1.34,3.25,0.58',
  boysB2:        'pos:0.00,1.28,0.45,0.52',
  biryaniThrow:  'pos:-0.12,1.05,2.65,0.68',
};

export const TAKES: Take[] = [
  // [hook] 0.00..4.46: readable red B2 tape -> cutaway panel & Kadhir -> spacious Krishnan dread
  S('hook_1',       0.00, P.b2Btn,         'MS',   8,  2, 50, {push: 1.02, arc: 0, smooth: 0}),
  S('hook_2',       1.50, P.panel,         'MS', -52,  3, 58, {push: 1.02, arc: 0, smooth: 0}),
  S('hook_3',       3.00, P.krishCabin,    'MS', -54,  2, 62, {push: 1.02, arc: 0, smooth: 0}),

  // [price] 4.46..12.10: red B2 button warning -> dark B2 corridor -> Watchman flashback in cutaway lift
  S('price_1',      4.46, P.b2Btn,         'MCU',-12,  2, 46, {push: 1.03, arc: 0, smooth: 0}),
  S('price_2',      6.90, P.b2Doors,       'MS', 180, -6, 62, {push: 1.03, arc: 0, smooth: 0}),
  S('price_3',      9.38, P.watchFlash,    'MS', -54,  2, 62, {push: 1.02, arc: 0, smooth: 0}),

  // [morning] 12.10..14.80: rbxdayin sunny cabin open doors -> whistle on floor with spacious floor tiles
  S('morning_1',   12.10, P.whistleFloor,  'MS',  12, 24, 50, {push: 1.02, smooth: 0}),
  S('morning_2',   13.30, P.whistleFloor,  'MCU', 14, 28, 44, {push: 1.03, smooth: 0}),

  // [night] 14.80..19.46: 12:15 AM spacious lobby walk -> entering lift -> doors close
  S('night_1',     14.80, P.lobbyEntry,    'MS', 166,  5, 56, {push: 1.02, arc: 0, smooth: 0}),
  S('night_2',     16.30, P.lobbyDoorsIn,  'MS',  14,  5, 52, {push: 1.02}),
  S('night_3',     18.25, P.doors,         'MS', -68,  2, 62, {push: 1.02, arc: 0, smooth: 0}),

  // [comedy] 19.46..32.22: left-wall cutaway -> spacious reactions & hand gestures without cramping!
  S('comedy_1',    19.46, P.krishCabin,    'MS', -56,  2, 62, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_2',    22.25, P.kadhCabin,     'MS', -58,  2, 62, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_3',    24.60, P.cabinTwo,      'MS', -62,  2, 64, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_4',    27.30, P.kadhCabin,     'MS', -56,  2, 62, {push: 1.02, arc: 0, smooth: 0}),
  S('comedy_5',    29.85, P.panelBtn,      'MS', -64,  2, 64, {push: 1.02, arc: 0, smooth: 0}),

  // [panic] 32.22..42.46: ceiling power cut + red strobe -> spacious two-shot of Kadhir hiding behind Krishnan
  S('panic_1',     32.22, P.cabinTwo,      'MS', -60, -2, 64, {push: 1.02, arc: 0, smooth: 0}),
  S('panic_2',     34.95, P.kadhPanicHide, 'MS', -64, -2, 64, {push: 1.02, arc: 0, smooth: 0}),
  S('panic_3',     38.20, P.kadhPanicHide, 'MS', -66, -2, 64, {push: 1.02, arc: 0, smooth: 0}),
  S('panic_4',     40.40, P.cabinTwo,      'MS', -60, -2, 64, {push: 1.02, arc: 0, smooth: 0}),

  // [descent] 42.46..55.64: LED 4..3..2..1 with clean border -> DING bright white cutaway -> doors about to open
  S('descent_1',   42.46, P.ledIn,         'MS', 180, -6, 50, {push: 1.02, arc: 0, smooth: 0}),
  S('descent_2',   44.80, P.ledIn,         'MCU',180, -6, 48, {push: 1.02, arc: 0, smooth: 0}),
  S('descent_3',   47.76, P.cabinTwo,      'MS', -60,  2, 64, {push: 1.02, arc: 0, smooth: 0}),
  S('descent_4',   50.40, P.kadhRight,     'MS', -56,  2, 62, {push: 1.02, arc: 0, smooth: 0}),
  S('descent_5',   53.20, P.doors,         'MS', -70,  0, 64, {push: 1.02, arc: 0, smooth: 0}),

  // [b2] 55.64..63.66: doors open onto dark wet B2 corridor -> faceless watchman shadow
  S('b2_1',        55.64, P.b2Doors,       'MS',   0, -2, 58, {push: 1.02, arc: 0, smooth: 0}),
  S('b2_2',        58.30, P.entity,        'MS', 180, -6, 58, {push: 1.03, arc: 0, smooth: 0}),
  S('b2_3',        60.20, P.entityCu,      'MCU',180, -6, 54, {push: 1.03, arc: 0, smooth: 0}),
  S('b2_4',        61.80, P.boysB2,        'MS',   0, -6, 62, {push: 1.02, arc: 0, smooth: 0}),

  // [throw] 63.66..70.50: Kadhir hurls Rs.499 hot biryani -> wide throw -> cutaway door-close slam
  S('throw_1',     63.66, P.boysB2,        'MS', -14, -6, 62, {push: 1.02, arc: 0, smooth: 0}),
  S('throw_2',     67.15, P.biryaniThrow,  'MS',  78, -4, 62, {push: 1.03, arc: 0, smooth: 0}),
  S('throw_3',     68.80, P.panel,         'MS', -62,  2, 64, {push: 1.02, arc: 0, smooth: 0}),

  // [escape] 70.50..74.40: climb G -> bright Ground Lobby walk -> horror turn
  S('escape_1',    70.50, P.ledIn,         'MS', 180, -6, 50, {push: 1.02, arc: 0, smooth: 0}),
  S('escape_2',    71.85, P.lobbyBoysOut,  'MS',  16,  4, 56, {push: 1.02, smooth: 0}),

  // [twist] 74.40..87.80: spacious Ground Lobby Watchman + biryani reveal + Subscribe card!
  S('twist_1',     74.40, P.watchTwist,    'MS', 164, -6, 54, {push: 1.02, smooth: 0}),
  S('twist_2',     77.78, P.watchBiryani,  'MS', 148,  8, 50, {push: 1.02, smooth: 0}),
  S('twist_3',     81.12, P.watchFaceCu,   'MCU',164, -3, 50, {push: 1.02, smooth: 0}),
  S('twist_4',     83.90, P.lobbyBoysOut,  'MS',  16, -6, 54, {push: 1.02, smooth: 0}),
  S('twist_5',     84.82, P.watchSubCard,  'MS', 182, -4, 62, {push: 1.02, arc: 0, smooth: 0}),
];

export const KICKS: Kick[] = [
  {t: 32.25, a: 0.05, z: 0.06},
  {t: 58.30, a: 0.05, z: 0.07},
  {t: 68.00, a: 0.06, z: 0.08},
  {t: 84.80, a: 0.06, z: 0.08},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 47.76, a: 0.22},
  {t: 84.80, a: 0.18},
];
