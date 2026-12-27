// Hostel 2AM Knock — viral 1.0-1.5s cuts, pos: anchors synced to ROBLOX() cast (14_P2 convention).
// Multi-key hero takes: setup_1 (WS desk -> maggi arc), world_2 (senior MS -> CU pullpush),
// comedy_3 (Kadhir CU -> MS whip on punchline), twist_4 (boys MS -> Warden pullpush reveal).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {span} from '../../engine/core/clock';

export const PROPS: Props = {};

const D = (beat: string) => Math.max(1, span(beat)[1] - span(beat)[0]);
const A = (beat: string, f: number) => span(beat)[0] + D(beat) * f;
const S = (name: string, beat: string, f: number, sub: string, size: 'ECU'|'CU'|'MCU'|'MS'|'FS'|'WS',
  az: number, el: number, fov: number, o: Parameters<typeof K>[6] = {}): Take =>
  ({name, why: `${beat} @${f}: ${name}`, keys: [K(A(beat, f), [sub], size, az, el, fov,
    {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.04, ...o})]});

const P = {
  // study room (west)
  deskWide:   'pos:-2.0,1.0,7.2,1.0',
  boysStudy:  'pos:-1.4,1.0,8.3,0.95',
  krishHead:  'pos:-1.85,1.22,7.85,0.38',
  krishMS:    'pos:-1.85,0.95,7.85,0.75',
  kadhHead:   'pos:-0.95,0.90,8.75,0.34',
  kadhMS:     'pos:-0.95,0.72,8.75,0.68',
  maggi:      'pos:-1.95,0.98,6.55,0.30',
  kettle:     'pos:-2.45,1.05,6.35,0.32',
  laptop:     'pos:-3.45,1.10,6.30,0.52',
  bunk:       'pos:-5.05,0.95,5.75,1.0',
  // bathroom (east, through archway x=1.4 z~8.8)
  door:       'pos:5.0,1.10,5.12,0.80',
  latch:      'pos:4.62,1.08,5.22,0.28',
  mirror:     'pos:3.05,1.45,5.18,0.65',
  seniorHead: 'pos:4.35,1.58,6.55,0.40',
  seniorMS:   'pos:4.35,1.05,6.55,0.78',
  glasses:    'pos:4.55,0.16,5.92,0.40',
  bathWide:   'pos:3.6,1.05,6.7,1.45',
  arch:       'pos:1.4,1.15,8.8,1.05',
  // prank walk (Kadhir path beats)
  walk1:      'pos:0.2,0.78,8.75,0.64',
  walk2:      'pos:1.4,0.78,8.55,0.64',
  walk3:      'pos:2.8,0.75,7.5,0.62',
  krishWalk:  'pos:-0.4,0.95,8.35,0.92',
  kadhDoorMS: 'pos:4.05,0.78,6.55,0.82',
  kadhDoorHead:'pos:4.05,0.92,6.55,0.36',
  // twist / cta
  krishBathMS:'pos:2.85,0.95,7.75,0.92',
  krishTwistHead:'pos:2.85,1.22,7.75,0.39',
  kadhTwistHead:'pos:4.0,0.92,6.9,0.35',
  boysTwist:  'pos:3.4,1.0,7.3,0.65',
  wardenHead: 'pos:4.55,1.52,5.95,0.52',
  wardenSpect:'pos:3.50,1.52,6.92,0.34',
  boysCTA:    'pos:2.9,0.95,8.05,0.62',
  krishCTAHead:'pos:2.35,1.22,8.05,0.39',
};

export const TAKES: Take[] = [
  // [hook] 0..3.6 rule: WS study -> door foreshadow -> Krishnan warning CU
  S('hook_1','hook',0.00, P.boysStudy, 'WS', -28, 6, 56, {arc: 10, push: 1.12}),
  S('hook_2','hook',0.33, P.door,      'MS', -12, 8, 42, {push: 1.18}),
  S('hook_3','hook',0.68, P.krishHead, 'CU', -22, 6, 32, {push: 1.20}),

  // [price] 3.6..8.2 mimic price: Krishnan CU -> mirror hint -> Kadhir sweat -> boys MS
  S('price_1','price',0.00, P.krishHead,'CU', -28, 6, 30, {push: 1.22}),
  S('price_2','price',0.27, P.mirror,   'MS', -18, 10, 40, {push: 1.16}),
  S('price_3','price',0.52, P.kadhHead, 'CU', -18, 6, 32, {push: 1.20}),
  S('price_4','price',0.76, P.boysStudy,'MS', -24, 8, 48, {push: 1.14}),

  // [world] 8.2..14.0 senior flashback: MS -> pullpush CU shout -> silent door -> glasses ECU -> reaction
  S('world_1','world',0.00, P.seniorMS, 'MS', -16, 8, 46, {push: 1.14}),
  {name: 'world_2', why: 'world senior shout pullpush MS->CU', keys: [
    K(A('world', 0.22), [P.seniorMS], 'MS', -16, 8, 46, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.10}),
    K(A('world', 0.38), [P.seniorHead], 'CU', -34, 6, 30, {move: 'pullpush', bump: 0.45, lead: 0.2, dur: 0.75, ease: 'ref' as any, settle: [0, 0.01], push: 1.24})]},
  S('world_3','world',0.44, P.door,     'MS', -15, 12, 42, {push: 1.16}),
  S('world_4','world',0.64, P.glasses,  'ECU', -24, 36, 28, {push: 1.24, ecu: true}),
  S('world_5','world',0.83, P.seniorHead,'CU', -38, 4, 32, {push: 1.18}),

  // [setup] 14..20.5 Maggi night: multi-key WS desk -> maggi arc, then boys MS pair, kettle CU
  {name: 'setup_1', why: 'setup WS desk arc to maggi bowl ECU', keys: [
    K(A('setup', 0.00), [P.deskWide], 'WS', -26, 8, 56, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.10, arc: 8}),
    K(A('setup', 0.30), [P.maggi], 'CU', -14, 22, 30, {move: 'arc', lead: 0.2, dur: 0.85, ease: 'ref' as any, settle: [0, 0.01], push: 1.22})]},
  S('setup_2','setup',0.38, P.krishMS,  'MS', -24, 8, 42, {push: 1.16}),
  S('setup_3','setup',0.58, P.kadhMS,   'MS', -20, 8, 42, {push: 1.16}),
  S('setup_4','setup',0.78, P.kettle,   'CU', -30, 18, 32, {push: 1.20}),

  // [comedy] 20.5..26.5 scared Krishnan vs cool Kadhir joke (whip punchline)
  S('comedy_1','comedy',0.00, P.krishHead,'CU', -24, 6, 32, {push: 1.20}),
  S('comedy_2','comedy',0.20, P.door,     'MS', -10, 8, 42, {push: 1.16}),
  {name: 'comedy_3', why: 'comedy Kadhir cool CU whip to laughing MS', keys: [
    K(A('comedy', 0.42), [P.kadhHead], 'CU', -18, 6, 30, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.18}),
    K(A('comedy', 0.64), [P.kadhMS], 'MS', -28, 8, 42, {move: 'whip', lead: 0.12, dur: 0.3, blur: 9, ease: 'ref' as any, settle: [0, 0.01], push: 1.16})]},
  S('comedy_4','comedy',0.82, P.krishHead,'CU', -32, 6, 32, {push: 1.20, roll: -3}),

  // [knock] 26.5..30.5 freeze -> latch -> door (Knock x3 @29.11/29.60/30.08) -> reaction
  S('knock_1','knock',0.00, P.boysStudy,'MS', -24, 8, 48, {push: 1.14}),
  S('knock_2','knock',0.27, P.latch,    'ECU', -18, 10, 26, {push: 1.26, ecu: true}),
  S('knock_3','knock',0.52, P.door,     'MS', -22, 8, 40, {push: 1.22}),
  S('knock_4','knock',0.77, P.krishHead,'CU', -28, 6, 30, {push: 1.22}),

  // [prank] 30.5..34.8 Kadhir run to door (anchors along path), latch knock-back, Hello CU
  S('prank_1','prank',0.00, P.walk1,    'MS',  62, 8, 46, {push: 1.16}),
  S('prank_2','prank',0.25, P.walk3,    'MS',  84, 8, 46, {push: 1.16}),
  S('prank_3','prank',0.50, P.latch,    'ECU', -14, 10, 26, {push: 1.28, ecu: true}),
  S('prank_4','prank',0.72, P.kadhDoorHead,'CU', -30, 6, 30, {push: 1.22}),

  // [twist] 34.8..41.8 silence -> door -> own-voice CU -> warden pullpush -> Kadhir CU -> spectacles ECU
  S('twist_1','twist',0.00, P.boysTwist,'MS', -14, 8, 48, {push: 1.14}),
  S('twist_2','twist',0.17, P.door,     'MS', -16, 10, 40, {push: 1.18}),
  S('twist_3','twist',0.34, P.krishTwistHead,'CU', -24, 6, 30, {push: 1.24}),
  {name: 'twist_4', why: 'twist boys MS pullpush to warden reveal', keys: [
    K(A('twist', 0.52), [P.boysTwist], 'MS', -14, 8, 48, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.12}),
    K(A('twist', 0.68), [P.wardenHead], 'MS', -30, 6, 38, {move: 'pullpush', bump: 0.5, lead: 0.2, dur: 0.7, ease: 'ref' as any, settle: [0, 0.01], push: 1.22})]},
  S('twist_5','twist',0.74, P.kadhTwistHead,'CU', -34, 6, 30, {push: 1.22}),
  S('twist_6','twist',0.86, P.wardenSpect,'ECU', -40, 2, 26, {push: 1.30, ecu: true}),

  // [cta] 41.8..46 plead + subscribe -> backpedal -> comment CU -> spectacles cliffhanger ECU
  S('cta_1','cta',0.00, P.boysTwist,    'MS', -14, 8, 48, {push: 1.14}),
  S('cta_2','cta',0.25, P.boysCTA,      'MS', -16, 8, 48, {push: 1.18}),
  S('cta_3','cta',0.52, P.krishCTAHead, 'CU', -10, 6, 30, {push: 1.22}),
  S('cta_4','cta',0.74, P.wardenSpect,  'ECU', -42, 2, 27, {push: 1.28, ecu: true}),
];

export const KICKS: Kick[] = [
  {t: A('hook', 0.68), a: 0.07, z: 0.09},
  {t: A('world', 0.38), a: 0.09, z: 0.11},
  {t: A('knock', 0.52), a: 0.08, z: 0.10},
  {t: A('twist', 0.34), a: 0.08, z: 0.10},
  {t: A('cta', 0.25), a: 0.07, z: 0.09},
];
export const WHIPS: Whip[] = [
  {t: A('comedy', 0.64), s: 1},
  {t: A('setup', 0.30), s: -1},
];
export const FLASHES: Flash[] = [];
