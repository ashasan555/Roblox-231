import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};
// v5: incorporates camera-only pacing/movement rules (CU 35°, MS 48°, WS 62°, slow push-in on every shot,
// decaying impact kicks on knocks/twist, Dutch roll <=5° on twist only) + all 5 visual framing fixes from v4 audit:
//   - world1 frames higher (y=1.55) so the ceiling fan is visible
//   - me adds headroom (r=0.58)
//   - oneday widens (fov=56) so neither brother clips
//   - twist shifts left (x=0.28, r=0.64) so hero isn't cropped on left edge
export const TAKES: Take[] = [
  {name: 'hook',     why: '4 S hook: rule + stakes in open street',     keys: [K(R.hook,     ['pos:-0.3,0.95,7.8,2.2'], 'MS', 22, 8, 48, {push: 1.10})]},
  {name: 'price',    why: 'faceless threat creeping under streetlamp',  keys: [K(R.price,    ['pos:1.5,1.15,10.6,1.1'], 'CU', 170, 6, 35, {push: 1.14})]},
  {name: 'world1',   why: 'ceiling fan slowing down visible overhead',  keys: [K(R.world1,   ['pos:0.0,1.55,9.15,0.52'], 'MS', -8, -4, 56, {push: 1.08})]},
  {name: 'world2',   why: 'kids walk up and point at uncle slippers',   keys: [K(R.world2,   ['pos:-1.25,0.65,7.9,1.2'], 'MS', 26, 14, 48, {push: 1.12})]},
  {name: 'world3',   why: 'direct wooden door knock insert',            keys: [K(R.world3,   ['pos:0.52,1.12,7.3,0.50'], 'MS', -10, 4, 48, {push: 1.10})]},
  {name: 'rule',     why: 'warning note taped clearly on door',        keys: [K(R.rule,     ['pos:0.52,1.32,7.15,0.38'], 'CU', -8, 2, 35, {push: 1.12})]},
  {name: 'me',       why: 'weak hero sweeping torch with headroom',     keys: [K(R.me,       ['pos:-0.1,0.98,9.15,0.58'], 'CU', 16, 4, 38, {push: 1.08})]},
  {name: 'planted',  why: 'amma warning in kitchen (lip-synced)',      keys: [K(R.planted,  ['pos:0.0,1.22,9.15,0.45'], 'MS', 14, 6, 48, {push: 1.08})]},
  {name: 'oneday',   why: 'midnight storm power cut jump (wider FOV)',  keys: [K(R.oneday,   ['pos:0.12,1.15,9.15,0.56'], 'MS', -8, 6, 56, {push: 1.08})]},
  {name: 'knock',    why: 'three slow knocks in pitch dark',           keys: [K(R.knock,    ['pos:0.35,1.05,7.95,0.55'], 'MS', -6, 4, 48, {push: 1.10})]},
  {name: 'dadvoice', why: 'fake dad voice lure outside door',          keys: [K(R.dadvoice, ['pos:0.15,1.02,8.75,0.48'], 'MS', -14, 6, 48, {push: 1.09})]},
  {name: 'argue',    why: 'brother walks to latch, kid begs',          keys: [K(R.argue,    ['pos:0.25,1.02,8.55,0.50'], 'MS', -16, 6, 48, {push: 1.08})]},
  {name: 'open',     why: 'door swings open into stormy night rain',   keys: [K(R.open,     ['pos:0.52,1.08,7.85,0.52'], 'MS', -10, 5, 50, {push: 1.10})]},
  {name: 'empty',    why: 'empty porch fake relief',                   keys: [K(R.empty,    ['pos:-0.15,0.95,7.7,1.8'], 'WS', 22, 8, 62, {push: 1.06})]},
  {name: 'foot',     why: 'torch insert on wet slippers + footprints', keys: [K(R.foot,     ['pos:0.52,0.35,7.75,0.48'], 'MS', -12, 20, 48, {push: 1.10})]},
  {name: 'twist',    why: 'late reveal shifted left, Dutch tilt 3.5deg', keys: [K(R.twist,  ['pos:0.28,0.95,8.65,0.64'], 'MS', -14, 6, 54, {push: 1.10, roll: 3.5})]},
  {name: 'callback', why: 'hushed warning + looming shadow behind',    keys: [K(R.callback, ['pos:0.15,1.05,8.85,0.50'], 'CU', -12, 4, 38, {push: 1.14})]},
];
export const KICKS: Kick[] = [
  {t: (R.world3 ?? 19) + 2.6, a: 0.06, z: 0.08},
  {t: (R.knock ?? 48) + 1.6, a: 0.09, z: 0.12},
  {t: (R.twist ?? 87) + 0.15, a: 0.11, z: 0.14},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
