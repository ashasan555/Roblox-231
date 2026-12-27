// Hostel 2AM Knock — viral 1.0-1.5s cuts, pos: anchors synced to ROBLOX() cast (14_P2 convention).
// Multi-key hero takes: setup_1 (WS desk -> maggi arc), world_2 (senior MS -> CU pullpush),
// comedy_3 (Kadhir CU -> MS whip on punchline), prank_1 (dolly tracking run), twist_4 (boys MS -> Warden pullpush).
// Fractions remapped to LOCKED voice (END_REAL=50.770): every cut lands on its spoken word.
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
  // [hook] 0..5.535 rule: WS study -> door foreshadow @thattinaa -> Krishnan warning CU @Yaaru -> Kadhir CU @ketkaadha
  S('hook_1','hook',0.00, P.boysStudy, 'WS', -28, 6, 56, {arc: 10, push: 1.12}),
  S('hook_2','hook',0.49, P.door,      'MS', -12, 8, 42, {push: 1.18}),
  S('hook_3','hook',0.68, P.krishHead, 'CU', -22, 6, 32, {push: 1.20}),
  S('hook_4','hook',0.84, P.kadhHead,  'CU', -18, 6, 32, {push: 1.20}),

  // [price] 5.535..10.147 mimic price: Krishnan CU -> mirror hint @unnoda -> Kadhir sweat @un -> boys MS @nikkum
  S('price_1','price',0.00, P.krishHead,'CU', -28, 6, 30, {push: 1.22}),
  S('price_2','price',0.18, P.mirror,   'MS', -18, 10, 40, {push: 1.16}),
  S('price_3','price',0.65, P.kadhHead, 'CU', -18, 6, 32, {push: 1.20}),
  S('price_4','price',0.81, P.boysStudy,'MS', -24, 8, 48, {push: 1.14}),

  // [world] 10.147..18.161 senior flashback: MS -> pullpush CU shout @Yaardaa -> silent door -> glasses ECU @tiles-la -> reaction
  S('world_1','world',0.00, P.seniorMS, 'MS', -16, 8, 46, {push: 1.14}),
  {name: 'world_2', why: 'world senior shout pullpush MS->CU @Yaardaa', keys: [
    K(A('world', 0.08), [P.seniorMS], 'MS', -16, 8, 46, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.10}),
    K(A('world', 0.25), [P.seniorHead], 'CU', -34, 6, 30, {move: 'pullpush', bump: 0.45, lead: 0.2, dur: 0.75, ease: 'ref' as any, settle: [0, 0.01], push: 1.24})]},
  S('world_3','world',0.51, P.door,     'MS', -15, 12, 42, {push: 1.16}),
  S('world_4','world',0.78, P.glasses,  'ECU', -24, 36, 28, {push: 1.24, ecu: true}),
  S('world_5','world',0.87, P.seniorHead,'CU', -38, 4, 32, {push: 1.18}),

  // [setup] 18.161..21.009 Maggi night (short beat): multi-key WS desk -> maggi arc @Maggi, then boys MS pair @samaikkirom
  {name: 'setup_1', why: 'setup WS desk arc to maggi bowl ECU @Maggi', keys: [
    K(A('setup', 0.00), [P.deskWide], 'WS', -26, 8, 56, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.10, arc: 8}),
    K(A('setup', 0.45), [P.maggi], 'CU', -14, 22, 30, {move: 'arc', lead: 0.2, dur: 0.6, ease: 'ref' as any, settle: [0, 0.01], push: 1.22})]},
  S('setup_2','setup',0.68, P.boysStudy,'MS', -24, 8, 48, {push: 1.16}),

  // [comedy] 21.009..27.487 scared Krishnan vs cool Kadhir joke: door tremble @nadunga -> Kadhir CU whip @Machi -> Krish sweat -> boys @kalaaikkiraan
  S('comedy_1','comedy',0.00, P.krishHead,'CU', -24, 6, 32, {push: 1.20}),
  S('comedy_2','comedy',0.17, P.door,     'MS', -10, 8, 42, {push: 1.16}),
  {name: 'comedy_3', why: 'comedy Kadhir cool CU whip to laughing MS @Machi', keys: [
    K(A('comedy', 0.27), [P.kadhHead], 'CU', -18, 6, 30, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.18}),
    K(A('comedy', 0.50), [P.kadhMS], 'MS', -28, 8, 42, {move: 'whip', lead: 0.12, dur: 0.3, blur: 9, ease: 'ref' as any, settle: [0, 0.01], push: 1.16})]},
  S('comedy_4','comedy',0.72, P.krishHead,'CU', -32, 6, 32, {push: 1.20, roll: -3}),
  S('comedy_5','comedy',0.86, P.boysStudy,'MS', -24, 8, 48, {push: 1.14}),

  // [knock] 27.487..31.742 freeze -> latch @kadhavula -> door @Duck1 (30.159) -> reaction @Duck2
  S('knock_1','knock',0.00, P.boysStudy,'MS', -24, 8, 48, {push: 1.14}),
  S('knock_2','knock',0.36, P.latch,    'ECU', -18, 10, 26, {push: 1.26, ecu: true}),
  S('knock_3','knock',0.63, P.door,     'MS', -22, 8, 40, {push: 1.22}),
  S('knock_4','knock',0.81, P.krishHead,'CU', -28, 6, 30, {push: 1.22}),

  // [prank] 31.742..35.294 Kadhir dolly run to door (anchors along path), latch knock-back @thatti (33.801), Hello CU @yaaru (after turn-to-camera)
  {name: 'prank_1', why: 'prank dolly tracking run study->door', keys: [
    K(A('prank', 0.02), [P.walk1], 'MS', 62, 8, 46, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.14}),
    K(A('prank', 0.50), [P.walk3], 'MS', 84, 8, 46, {move: 'dolly', lead: 0.2, dur: 1.2, ease: 'ref' as any, settle: [0, 0.01], push: 1.16})]},
  S('prank_2','prank',0.58, P.latch,    'ECU', -14, 10, 26, {push: 1.28, ecu: true}),
  S('prank_3','prank',0.75, P.kadhDoorHead,'CU', -30, 6, 30, {push: 1.22}),

  // [twist] 35.294..45.071 silence -> door -> own-voice CU @Naan (37.818) -> warden pullpush -> Kadhir CU -> spectacles ECU -> boys recoil @pinnaadi
  S('twist_1','twist',0.00, P.boysTwist,'MS', -14, 8, 48, {push: 1.14}),
  S('twist_2','twist',0.21, P.door,     'MS', -16, 10, 40, {push: 1.18}),
  S('twist_3','twist',0.26, P.krishTwistHead,'CU', -24, 6, 30, {push: 1.24}),
  {name: 'twist_4', why: 'twist boys MS pullpush to warden reveal', keys: [
    K(A('twist', 0.36), [P.boysTwist], 'MS', -14, 8, 48, {ease: 'ref' as any, settle: [0.06, 0.22], push: 1.12}),
    K(A('twist', 0.55), [P.wardenHead], 'MS', -30, 6, 38, {move: 'pullpush', bump: 0.5, lead: 0.2, dur: 0.7, ease: 'ref' as any, settle: [0, 0.01], push: 1.22})]},
  S('twist_5','twist',0.69, P.kadhTwistHead,'CU', -34, 6, 30, {push: 1.22}),
  S('twist_6','twist',0.85, P.wardenSpect,'ECU', -40, 2, 26, {push: 1.30, ecu: true}),
  S('twist_7','twist',0.90, P.boysTwist, 'MS', -14, 8, 48, {push: 1.18, roll: 3}),

  // [cta] 45.071..50.770 plead + subscribe @46.072 -> backpedal -> comment CU -> spectacles cliffhanger ECU @venumaa (captionless hold)
  S('cta_1','cta',0.00, P.boysTwist,    'MS', -14, 8, 48, {push: 1.14}),
  S('cta_2','cta',0.18, P.boysCTA,      'MS', -16, 8, 48, {push: 1.18}),
  S('cta_3','cta',0.47, P.krishCTAHead, 'CU', -10, 6, 30, {push: 1.22}),
  S('cta_4','cta',0.60, P.wardenSpect,  'ECU', -42, 2, 27, {push: 1.28, ecu: true}),
];

export const KICKS: Kick[] = [
  {t: A('hook', 0.68), a: 0.07, z: 0.09},
  {t: A('world', 0.25), a: 0.09, z: 0.11},
  {t: A('knock', 0.63), a: 0.08, z: 0.10},
  {t: A('twist', 0.26), a: 0.08, z: 0.10},
  {t: A('cta', 0.18), a: 0.07, z: 0.09},
];
export const WHIPS: Whip[] = [
  {t: A('comedy', 0.50), s: 1},
  {t: A('setup', 0.45), s: -1},
];
export const FLASHES: Flash[] = [];
