import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};
// Safe framing:
// - Exterior street/porch shots use open sidewalk zone around x -2..2, z 7.4..10.6
// - Interior room shots stay safely inside ROOM bounds (x -2.2..2.2, z 7.2..12.4, y 0.35..2.5)
export const TAKES: Take[] = [
  {name: 'hook',     why: 'rule hook: current cut, never open door', keys: [K(R.hook,     ['pos:-0.3,0.95,7.8,2.2'], 'MS', 22, 8, 40, {push: 1.08})]},
  {name: 'price',    why: 'faceless voice-thief lurks outside',    keys: [K(R.price,    ['pos:1.5,1.15,10.6,1.1'], 'CU', 170, 6, 40, {push: 1.12})]},
  {name: 'world1',   why: 'ceiling fan slowing down indoors',       keys: [K(R.world1,   ['pos:0.0,1.25,9.2,1.6'],  'MS', -18, 12, 42, {push: 1.05})]},
  {name: 'world2',   why: 'uncle slippers left on porch',            keys: [K(R.world2,   ['pos:-1.6,0.95,8.3,1.6'], 'MS', 35, 10, 40, {push: 1.06})]},
  {name: 'world3',   why: 'direct wooden door knock warning',        keys: [K(R.world3,   ['pos:1.15,1.0,7.1,1.3'],  'MS', -25, 4, 42, {push: 1.10})]},
  {name: 'rule',     why: 'warning note taped beside door',          keys: [K(R.rule,     ['pos:1.3,1.25,7.05,0.9'], 'CU', -10, 2, 44, {push: 1.12})]},
  {name: 'me',       why: 'weak hero checking floor with torch',     keys: [K(R.me,       ['pos:-0.15,0.9,9.35,0.9'], 'CU', 28, 6, 44, {push: 1.06})]},
  {name: 'planted',  why: 'amma warning in kitchen',                 keys: [K(R.planted,  ['pos:0.0,1.05,9.05,0.9'], 'CU', 18, 4, 42, {push: 1.06})]},
  {name: 'oneday',   why: 'midnight storm, power cuts, fan stops',   keys: [K(R.oneday,   ['pos:0.25,1.1,9.55,1.5'], 'MS', -14, 10, 42, {push: 1.07})]},
  {name: 'knock',    why: 'three slow knocks in pitch dark',         keys: [K(R.knock,    ['pos:1.1,1.05,7.1,1.4'],  'MS', -20, 4, 40, {push: 1.10})]},
  {name: 'dadvoice', why: 'fake dad voice outside door',             keys: [K(R.dadvoice, ['pos:0.2,1.0,9.0,1.3'],   'MS', -35, 6, 42, {push: 1.08})]},
  {name: 'argue',    why: 'kid begs brother not to open',            keys: [K(R.argue,    ['pos:0.35,1.0,8.7,1.4'],  'MS', -42, 6, 42, {push: 1.07})]},
  {name: 'open',     why: 'brother swings front door open',          keys: [K(R.open,     ['pos:1.05,1.05,7.45,1.5'], 'MS', -15, 6, 42, {push: 1.08})]},
  {name: 'empty',    why: 'empty porch fake relief',                 keys: [K(R.empty,    ['pos:-0.15,0.95,7.7,1.8'], 'MS', 22, 8, 40, {push: 1.05})]},
  {name: 'foot',     why: 'torch aims down at wet floor',            keys: [K(R.foot,     ['pos:0.8,0.28,7.8,1.1'],  'MS', -20, 22, 42, {push: 1.08})]},
  {name: 'twist',    why: 'slippers inside + faceless figure corner', keys: [K(R.twist,   ['pos:0.9,0.85,8.75,1.8'], 'MS', -28, 10, 42, {push: 1.10})]},
  {name: 'callback', why: 'terrified kid + looming corner shadow',   keys: [K(R.callback, ['pos:-0.45,1.05,9.2,0.95'], 'CU', 12, 4, 44, {push: 1.12})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
