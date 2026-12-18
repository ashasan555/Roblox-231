import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// Safe camera zone: x -6..4, y 0.7-1.3, z 6.4-8.0. Action at bus stop x~0-1.2, z~6.8-7.2.
export const TAKES: Take[] = [
  {name: 'hook',    why: 'rule: never sit in seat 7', keys: [K(R.hook,    ['pos:2.4,0.9,7.6,1.1'], 'MS', -60, 6, 40, {push: 1.06})]},
  {name: 'price',   why: 'bus goes past last stop',   keys: [K(R.price,   ['pos:-4.5,0.9,7.2,2.5'], 'WS', 55, 8, 38, {push: 1.05})]},
  {name: 'world1',  why: 'weird night bus, faceless driver', keys: [K(R.world1, ['pos:-3.5,0.95,7.0,2.0'], 'WS', 60, 6, 38, {push: 1.04})]},
  {name: 'world2',  why: 'seat 1 sleepy, seat 4 song', keys: [K(R.world2, ['pos:-1.2,0.9,7.6,0.8'], 'MS', 30, 6, 42, {push: 1.04})]},
  {name: 'world3',  why: 'seat 7 always empty',      keys: [K(R.world3,  ['pos:2.2,0.85,7.6,1.1'], 'CU', -55, 6, 42, {push: 1.08})]},
  {name: 'rule',    why: 'one rule: never seat 7',   keys: [K(R.rule,    ['pos:2.0,0.9,7.5,1.1'], 'CU', -50, 4, 42, {push: 1.10})]},
  {name: 'me',      why: 'hero confuses 6 and 9',    keys: [K(R.me,      ['pos:-2.4,0.95,7.6,0.2'], 'CU', 80, 4, 45, {push: 1.06})]},
  {name: 'planted', why: 'dad says check twice',     keys: [K(R.planted, ['pos:-1.2,0.95,7.2,0.8'], 'MS', 110, 6, 42, {push: 1.05})]},
  {name: 'oneday',  why: 'late after school tour',   keys: [K(R.oneday,  ['pos:-5.5,0.9,7.2,1.0'], 'WS', 70, 8, 38, {push: 1.05})]},
  {name: 'bus',     why: 'bus arrives, door screech',keys: [K(R.bus,     ['pos:-4.0,0.9,6.8,2.5'], 'WS', 55, 8, 38, {push: 1.06})]},
  {name: 'only',    why: 'only one seat empty 7?9?', keys: [K(R.only,    ['pos:2.0,0.9,7.6,1.0'], 'MS', -45, 8, 42, {push: 1.08})]},
  {name: 'rush',    why: 'crowd pushes sit fast',    keys: [K(R.rush,    ['pos:-2.0,0.95,7.2,0.2'], 'MS', 60, 8, 42, {push: 1.05})]},
  {name: 'mistake', why: 'looked once, sat down',    keys: [K(R.mistake, ['pos:-0.8,0.9,7.8,0.5'], 'MS', 90, 10, 42, {push: 1.08})]},
  {name: 'move',    why: 'bus moves past last stop', keys: [K(R.move,    ['pos:-4.5,0.9,6.8,3.0'], 'WS', 60, 8, 38, {push: 1.06})]},
  {name: 'scare',   why: 'did I sit in 7?',          keys: [K(R.scare,   ['pos:-0.6,0.95,7.6,0.6'], 'CU', 95, 4, 45, {push: 1.10})]},
  {name: 'twist',   why: 'seat is 9 but feet float', keys: [K(R.twist,   ['pos:0.2,0.55,7.8,0.9'], 'MS', 110, 18, 42, {push: 1.06})]},
  {name: 'callback',why: 'wrong bus',                keys: [K(R.callback,['pos:-3.8,0.9,7.0,2.8'], 'WS', 58, 10, 38, {push: 1.06})]},
];
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [];
