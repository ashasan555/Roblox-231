import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// Action along sidewalk z~6.8-7.0, x from -10 to 2.2. Safe cam zone x -6..4, z 6.4-8.0, y 0.7-1.3
export const TAKES: Take[] = [
  {name: 'hook',    why: 'rule dont look back', keys: [K(R.hook,    ['pos:-3.5,0.9,7.2,-4.0'], 'MS', 80, 6, 42, {push: 1.06})]},
  {name: 'price',   why: 'you take their place', keys: [K(R.price,   ['pos:-2.5,0.95,7.2,-3.0'], 'CU', 90, 6, 45, {push: 1.08})]},
  {name: 'world1',  why: 'silent street voice calls', keys: [K(R.world1, ['pos:-5.0,0.9,7.2,-1.0'], 'WS', 70, 8, 38, {push: 1.04})]},
  {name: 'world2',  why: 'sounds like mom/friend', keys: [K(R.world2, ['pos:-3.0,0.95,7.4,-3.5'], 'MS', 85, 6, 42, {push: 1.05})]},
  {name: 'world3',  why: 'boy looked back house forgot him', keys: [K(R.world3, ['pos:-4.0,0.9,7.4,-2.0'], 'MS', 75, 8, 40, {push: 1.05})]},
  {name: 'rule',    why: 'one rule never look back', keys: [K(R.rule,  ['pos:-1.8,0.9,7.4,-3.2'], 'CU', 95, 4, 45, {push: 1.10})]},
  {name: 'me',      why: 'Karthi hard of hearing', keys: [K(R.me,      ['pos:-2.0,0.95,7.4,-2.0'], 'CU', 90, 4, 45, {push: 1.06})]},
  {name: 'planted', why: 'paati says dont turn close eyes walk', keys: [K(R.planted,['pos:-2.2,0.95,7.4,-0.8'], 'MS', 60, 6, 42, {push: 1.05})]},
  {name: 'oneday',  why: 'late from cricket empty street past 12', keys: [K(R.oneday,['pos:-4.5,0.9,7.2,-3.0'], 'WS', 65, 8, 38, {push: 1.05})]},
  {name: 'call',    why: 'suddenly behind Karthi Karthi', keys: [K(R.call, ['pos:-4.5,0.9,7.4,-5.5'], 'MS', 80, 8, 40, {push: 1.08})]},
  {name: 'tempt',   why: 'moms voice look back da', keys: [K(R.tempt, ['pos:-3.8,0.95,7.4,-4.2'], 'CU', 95, 6, 45, {push: 1.10})]},
  {name: 'sweat',   why: 'hands shook remembered paati didnt turn', keys: [K(R.sweat,['pos:-2.8,0.9,7.4,-2.0'], 'CU', 100, 6, 45, {push: 1.10})]},
  {name: 'walk',    why: 'one step another reached window', keys: [K(R.walk, ['pos:-1.0,0.9,7.4,0.8'], 'MS', 80, 8, 40, {push: 1.05})]},
  {name: 'twist',   why: 'reflection mouth calls his name', keys: [K(R.twist,['pos:0.6,1.0,7.4,1.9'], 'CU', 70, 4, 45, {push: 1.12})]},
  {name: 'callback',why: 'voice not behind inside the glass', keys: [K(R.callback,['pos:-3.5,0.9,7.2,0.0'], 'WS', 75, 8, 38, {push: 1.06})]},
];
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [];
