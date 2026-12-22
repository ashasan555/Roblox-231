import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {CUTS} from './cuts';
export const PROPS: Props = {};
const T = (id: string) => { const row = CUTS.find((c) => c[1] === id); if (!row) throw new Error('missing cut ' + id); return row[0]; };

// Bench is centered around [0,0,8.3], shelter at z~6.5, road/bus around z~16
export const TAKES: Take[] = [
  {name:'hook',     why:'rainy bus stop rule on bench ECU', keys:[K(T('hook'),     ['pos:0.0,0.55,8.2,0.42'],'CU',  10, 18, 38, {push:1.28, settle:[0.1,0.18]})]},
  {name:'price',    why:'wet bench surface threat macro',   keys:[K(T('price'),    ['pos:0.0,0.30,8.25,0.35'],'CU',  0, 28, 36, {push:1.30, settle:[0.1,0.16]})]},
  {name:'world',    why:'people standing in rain wide',     keys:[K(T('world'),    ['pos:0.0,1.2,8.8,1.9'],  'WS',  8,  6, 60, {push:1.10, settle:[0.1,0.2]})]},
  {name:'me',       why:'Krishnan tired front CU',          keys:[K(T('me'),       ['pos:-0.45,1.0,8.8,0.42'],'CU', 18, -2, 36, {push:1.24, settle:[0.1,0.18]})]},
  {name:'trigger',  why:'Kadhir points to bench two-shot',  keys:[K(T('trigger'),  ['pos:0.0,1.0,8.9,0.62'], 'MS', 12,  0, 50, {push:1.14, settle:[0.08,0.2]})]},
  {name:'refuse',   why:'Krishnan pulls back warning CU',   keys:[K(T('refuse'),   ['pos:-0.35,1.0,8.75,0.38'],'CU', 20, -2, 36, {push:1.28, settle:[0.1,0.14]})]},
  {name:'escalate', why:'Kadhir hand almost touches bench', keys:[K(T('escalate'), ['pos:0.35,0.75,8.35,0.42'],'CU', -18, 8, 40, {push:1.32, settle:[0.1,0.14]})]},
  {name:'stop',     why:'Krishnan grabs Kadhir hand CU',    keys:[K(T('stop'),     ['pos:0.10,0.95,8.55,0.45'],'CU', 10,  0, 42, {push:1.34, settle:[0.12,0.12]})]},
  {name:'storm',    why:'thunder flicker bench drops ECU',  keys:[K(T('storm'),    ['pos:0.0,0.45,8.2,0.34'],'CU',  0, 20, 36, {push:1.30, settle:[0.12,0.12]})]},
  {name:'escape',   why:'bus headlight run wide',           keys:[K(T('escape'),   ['pos:0.0,1.2,10.5,2.2'], 'WS',  0,  8, 62, {push:1.18, settle:[0.1,0.2]})]},
  {name:'empty',    why:'empty wet bench zoom out',         keys:[K(T('empty'),    ['pos:0.0,0.9,8.8,1.2'],  'MS',  8, 10, 54, {push:0.84, settle:[0.1,0.22]})]},
  {name:'twist',    why:'wet face mark on bench ECU',       keys:[K(T('twist'),    ['pos:0.0,0.32,8.25,0.28'],'ECU', 0, 30, 34, {push:1.42, settle:[0.12,0.14]})]},
  {name:'callback', why:'Krishnan shocked on bus CU',       keys:[K(T('callback'), ['pos:-0.25,1.0,9.2,0.40'],'CU', 14, -2, 36, {push:1.26, settle:[0.1,0.18]})]},
];

export const KICKS: Kick[] = [
  {t:T('stop')+0.05, a:0.10, z:0.12},
  {t:T('storm')+0.05, a:0.12, z:0.14},
  {t:T('escape')+0.1, a:0.08, z:0.10},
  {t:T('twist')+0.08, a:0.14, z:0.16},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
