// Hostel 2AM Knock — calmer 24-take storytelling grammar (1.8-2.8s holds, gentle pushes, big impact KICKS on knocks & reveal).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {span} from '../../engine/core/clock';

export const PROPS: Props = {};

const D = (beat: string) => Math.max(1, span(beat)[1] - span(beat)[0]);
const A = (beat: string, f: number) => span(beat)[0] + D(beat) * f;
const S = (name: string, beat: string, f: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Parameters<typeof K>[6] = {}): Take =>
  ({name, why: `${beat} @${f}: ${name}`, keys: [K(A(beat, f), [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.03, 0.20], push: 1.05, ...o})]});

const P = {
  // study & Maggi station (east end of desk [-1.35, 0.79, 6.45])
  boysStudy:   'pos:-1.4,1.0,8.3,0.95',
  krishHead:   'pos:-1.85,1.22,7.85,0.38',
  kadhHead:    'pos:-0.95,0.90,8.75,0.34',
  kadhMS:      'pos:-0.95,0.72,8.75,0.68',
  maggiCook:   'pos:-1.38,0.92,6.55,0.52',
  // bathroom & morning glasses
  door:        'pos:5.0,1.15,5.12,0.82',
  latch:       'pos:4.62,1.08,5.22,0.28',
  mirror:      'pos:3.05,1.45,5.18,0.65',
  seniorHead:  'pos:4.35,1.58,6.35,0.40',
  seniorMS:    'pos:4.35,1.05,6.35,0.78',
  glassesDrop: 'pos:4.55,0.24,5.92,0.46',
  glassesECU:  'pos:4.55,0.06,5.92,0.28',
  // prank east-side camera (inside bathroom x < 7.4 looking NW/WNW at Kadhir face + door)
  walk1:       'pos:1.85,0.82,8.35,0.48',
  walk3:       'pos:3.55,0.82,6.95,0.48',
  kadhDoorAct: 'pos:4.32,0.95,6.02,0.46',
  kadhDoorHead:'pos:4.18,0.94,6.22,0.36',
  // twist & dramatic low-angle dual-reaction finale (centered on x=3.28, high anchor y=1.34 so el=-12..-14 stays well above floor)
  boysTwist:   'pos:3.30,1.04,7.70,0.62',
  climaxLow:   'pos:3.28,1.34,7.48,0.66',
  ctaLow:      'pos:3.25,1.34,7.68,0.68',
};

export const TAKES: Take[] = [
  // [hook] 0..5.535: immediate 2 AM bathroom door -> boys tense up on knock -> Krishnan warning CU
  S('hook_1', 'hook', 0.00, P.door,      'MS', -14,  5, 44, {push: 1.07}),
  S('hook_2', 'hook', 0.46, P.boysStudy, 'MS', -24,  8, 48, {push: 1.05}),
  S('hook_3', 'hook', 0.68, P.krishHead, 'CU', -22,  4, 34, {push: 1.08}),

  // [price] 5.535..10.147: mirror ghost hint -> boys looking over shoulder terrified
  S('price_1', 'price', 0.00, P.mirror,    'MS', -16, 8, 42, {push: 1.07}),
  S('price_2', 'price', 0.45, P.boysStudy, 'MS', -22, 6, 46, {push: 1.08}),

  // [world] 10.147..18.161: senior cocky -> angry shout ("Yaardaa ulla?") -> bright morning fallen glasses (0 delay) -> shattered ECU
  S('world_1', 'world', 0.00, P.seniorMS,    'MS', -18,  6, 46, {push: 1.06}),
  S('world_2', 'world', 0.25, P.seniorHead,  'CU', -24,  4, 33, {push: 1.09}),
  S('world_3', 'world', 0.51, P.glassesDrop, 'CU', -18, 32, 38, {push: 1.07, smooth: 0}),
  S('world_4', 'world', 0.77, P.glassesECU,  'ECU', -12, 42, 26, {push: 1.06, ecu: true}),

  // [setup] 18.161..21.009: IMMEDIATE tight cooking shot — Krishnan stirring Maggi pot + Kadhir watching beside induction burner!
  S('setup_1', 'setup', 0.00, P.maggiCook, 'MS', 8, 18, 48, {push: 1.07}),

  // [comedy] 21.009..27.487: Krishnan staring East at bathroom door -> Kadhir laughing joke -> two-shot reaction
  S('comedy_1', 'comedy', 0.00, P.krishHead, 'CU',  18,  5, 35, {push: 1.06}),
  {name: 'comedy_2', why: 'comedy Kadhir laugh whip', keys: [
    K(A('comedy', 0.27), [P.kadhHead], 'CU', -18, 6, 33, {ease: 'ref' as any, settle: [0.03, 0.20], push: 1.06}),
    K(A('comedy', 0.50), [P.kadhMS],   'MS', -24, 6, 44, {move: 'whip', lead: 0.10, dur: 0.28, blur: 7, ease: 'ref' as any, settle: [0, 0.01], push: 1.06})]},
  S('comedy_3', 'comedy', 0.74, P.boysStudy, 'MS', -22,  6, 48, {push: 1.05}),

  // [knock] 27.487..31.742: world freezes -> latch rattle ECU -> door 3-knock hit
  S('knock_1', 'knock', 0.00, P.boysStudy, 'MS', -22, 6, 46, {push: 1.04}),
  S('knock_2', 'knock', 0.32, P.latch,    'ECU', -16, 8, 28, {push: 1.07, ecu: true}),
  S('knock_3', 'knock', 0.62, P.door,      'MS', -15, 6, 42, {push: 1.10}),

  // [prank] 31.742..35.294: East-side dolly inside bathroom (x<6.8) showing Kadhir grinning front-3/4 -> hand knocking door + facing door!
  {name: 'prank_1', why: 'prank East-side dolly tracking Kadhir strutting', keys: [
    K(A('prank', 0.00), [P.walk1], 'MS', 54, 6, 50, {ease: 'ref' as any, settle: [0.03, 0.18], push: 1.05}),
    K(A('prank', 0.45), [P.walk3], 'MS', 56, 6, 50, {move: 'dolly', lead: 0.18, dur: 1.0, ease: 'ref' as any, settle: [0, 0.01], push: 1.05})]},
  S('prank_2', 'prank', 0.50, P.kadhDoorAct, 'MS', 54, 8, 50, {push: 1.06}),

  // [twist] 35.294..45.071: SPOILER-FREE until 43.62s -> empty silent door @42.06 -> low-angle Warden materialize behind BOTH boys!
  S('twist_1', 'twist', 0.00, P.kadhDoorHead, 'CU', 58,  6, 40, {push: 1.07}),
  S('twist_2', 'twist', 0.26, P.boysTwist,    'MS', 10,  4, 50, {push: 1.06}),
  S('twist_3', 'twist', 0.69, P.door,         'MS', -8,  6, 42, {push: 1.06}),
  {name: 'twist_4', why: 'twist pullpush to low-angle Warden reveal behind both boys', keys: [
    K(A('twist', 0.84), [P.boysTwist],  'MS',  8,  -6, 52, {ease: 'ref' as any, settle: [0.02, 0.12], push: 1.04}),
    K(A('twist', 0.88), [P.climaxLow],  'MS',  8, -12, 54, {move: 'pullpush', bump: 0.30, lead: 0.08, dur: 0.42, ease: 'ref' as any, settle: [0, 0.01], push: 1.07, roll: 2})]},

  // [cta] 45.071..50.770: dramatic LOW ANGLE (cam y~0.65m looking UP) showing BOTH terrified boys + towering Echo Warden + Subscribe card!
  S('cta_1', 'cta', 0.00, P.ctaLow, 'MS', 8, -12, 54, {push: 1.05}),
  S('cta_2', 'cta', 0.47, P.ctaLow, 'MS', 6, -13, 52, {push: 1.07}),
];

// Punchy kicks strictly on the 3 door knocks + senior yell + twist reveal
export const KICKS: Kick[] = [
  {t: A('world', 0.25), a: 0.06, z: 0.08},
  {t: 30.16, a: 0.07, z: 0.09},
  {t: 30.94, a: 0.07, z: 0.09},
  {t: 31.22, a: 0.08, z: 0.10},
  {t: A('twist', 0.85), a: 0.09, z: 0.12},
];
export const WHIPS: Whip[] = [
  {t: A('comedy', 0.50), s: 1},
];
export const FLASHES: Flash[] = [
  {t: 43.62, a: 0.22},
];
