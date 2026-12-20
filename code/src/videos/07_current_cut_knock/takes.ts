import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};
// Safe framing (verified mathematically against 9:16 solveFit + ROOM bounds x -2.6..2.6, z 6.8..12.8):
// - Exterior street/porch shots (hook, price, world2, empty) keep the v1 verified framing.
// - Interior room shots use r=0.36..0.58 so cam stays strictly inside x -0.5..0.7, y 1.0..1.65, z 8.6..11.8!
export const TAKES: Take[] = [
  {name: 'hook',     why: 'rule hook: current cut, never open door', keys: [K(R.hook,     ['pos:-0.3,0.95,7.8,2.2'], 'MS', 22, 8, 40, {push: 1.08})]},
  {name: 'price',    why: 'faceless voice-thief lurks outside',    keys: [K(R.price,    ['pos:1.5,1.15,10.6,1.1'], 'CU', 170, 6, 40, {push: 1.12})]},
  {name: 'world1',   why: 'ceiling fan slowing down indoors',       keys: [K(R.world1,   ['pos:0.0,1.25,9.2,0.48'], 'MS', -10, 10, 50, {push: 1.05})]},
  {name: 'world2',   why: 'kids walk up and point at uncle slippers', keys: [K(R.world2,   ['pos:-1.25,0.65,7.9,1.2'], 'MS', 26, 14, 42, {push: 1.12})]},
  {name: 'world3',   why: 'direct wooden door knock warning',        keys: [K(R.world3,   ['pos:0.52,1.12,7.3,0.50'], 'MS', -10, 4, 48, {push: 1.08})]},
  {name: 'rule',     why: 'warning note taped beside door',          keys: [K(R.rule,     ['pos:0.52,1.32,7.15,0.36'], 'CU', -8, 2, 48, {push: 1.10})]},
  {name: 'me',       why: 'weak hero checking floor with torch',     keys: [K(R.me,       ['pos:-0.1,0.92,9.15,0.55'], 'CU', 16, 6, 48, {push: 1.06})]},
  {name: 'planted',  why: 'amma warning in kitchen',                 keys: [K(R.planted,  ['pos:0.0,1.22,9.15,0.45'], 'MS', 14, 6, 46, {push: 1.06})]},
  {name: 'oneday',   why: 'midnight storm, power cuts, fan stops',   keys: [K(R.oneday,   ['pos:0.15,1.15,9.15,0.52'], 'MS', -8, 8, 52, {push: 1.06})]},
  {name: 'knock',    why: 'three slow knocks in pitch dark',         keys: [K(R.knock,    ['pos:0.35,1.05,7.95,0.55'], 'MS', -6, 4, 50, {push: 1.08})]},
  {name: 'dadvoice', why: 'fake dad voice outside door',             keys: [K(R.dadvoice, ['pos:0.15,1.02,8.75,0.48'], 'MS', -14, 6, 50, {push: 1.08})]},
  {name: 'argue',    why: 'kid begs brother not to open',            keys: [K(R.argue,    ['pos:0.25,1.02,8.55,0.50'], 'MS', -16, 6, 50, {push: 1.08})]},
  {name: 'open',     why: 'brother swings front door open',          keys: [K(R.open,     ['pos:0.52,1.08,7.85,0.52'], 'MS', -10, 5, 52, {push: 1.08})]},
  {name: 'empty',    why: 'empty porch fake relief',                 keys: [K(R.empty,    ['pos:-0.15,0.95,7.7,1.8'], 'MS', 22, 8, 40, {push: 1.05})]},
  {name: 'foot',     why: 'torch aims down at wet floor',            keys: [K(R.foot,     ['pos:0.52,0.35,7.75,0.48'], 'MS', -12, 20, 50, {push: 1.08})]},
  {name: 'twist',    why: 'slippers inside + faceless figure corner', keys: [K(R.twist,   ['pos:0.45,0.95,8.65,0.58'], 'MS', -14, 6, 54, {push: 1.06})]},
  {name: 'callback', why: 'terrified kid + looming corner shadow',   keys: [K(R.callback, ['pos:0.15,1.05,8.85,0.50'], 'CU', -12, 4, 52, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
