// 24_golden_tears — Dynamic multi-key cinema choreography (21 crisp cuts, 0.00..63.00s):
// Fast 0–3.45s 4-cut hook, puppy proof, onion comedy, open-porch clinic drama, coin rain & golden loop outro.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.02, 0.14], ...o});

const P = {
  // Zone A: Sunlit Town Plaza (origin x=0)
  onionHook:      'pos:-0.25,1.02,-2.25,0.62',
  waterBowlECU:   'pos:-0.25,0.88,-1.88,0.34',
  signWide:       'pos:0.00,1.65,-2.65,2.28',
  krishnanMock:   'pos:1.15,1.16,-2.25,0.58',
  puppyBoy:       'pos:6.42,0.62,-1.05,0.82',
  puppyCoinECU:   'pos:6.32,0.82,-0.88,0.72',
  kadhirDream:    'pos:-0.12,1.02,-2.35,0.68',
  kadhirScreamCU: 'pos:-0.25,1.05,-2.45,0.48',
  kadhirBowlFail: 'pos:-0.02,0.98,-2.22,0.64',

  // Zone B: Open-Front Neighborhood Clinic Porch (x=-12)
  clinicPorch:    'pos:-11.80,1.04,-0.35,1.45',
  kadhirNudgeTwo: 'pos:-10.72,1.06,0.30,0.96',
  arjunSqueezeCU: 'pos:-11.20,1.22,0.25,0.42',
  kadhirAskCU:    'pos:-10.25,0.96,0.35,0.50',
  arjunConfessCU: 'pos:-11.20,1.20,0.25,0.48',
  meenuApproach:  'pos:-11.55,1.02,0.24,0.86',
  meenuComfortCU: 'pos:-11.82,0.98,0.22,0.44',
  siblingHugMS:   'pos:-11.52,1.04,0.24,0.82',
  coinRainMS:     'pos:-11.65,0.86,0.10,1.02',
  kadhirSniffle:  'pos:-9.80,0.92,0.30,0.56',
  kadhirThoosuCU: 'pos:-9.80,0.96,0.30,0.44',

  // Finale Golden Hour Loop Outro (back at sunlit Plaza)
  outroKrishnan:  'pos:0.00,1.18,0.40,0.58',
};

export const TAKES: Take[] = [
  {name: 't01', why: '0.00s Hook cut 1: Kadhir furiously rubbing raw onion toward eyes at town table',
    keys: [S(0.00, [P.onionHook], 'CU', 10, 6, 44, {ecu: true, push: 1.12})]},
  {name: 't02', why: '1.10s Hook cut 2: ECU water droplets splashing cleanly into plain water bowl',
    keys: [S(1.10, [P.waterBowlECU], 'ECU', 14, 24, 38, {ecu: true, push: 1.10})]},
  {name: 't03', why: '2.20s Hook cut 3: Dolly pull-back revealing bold bilingual Gold Tears Town Signboard',
    keys: [
      S(2.20, [P.signWide], 'FS', 6, 8, 56),
      S(3.35, [P.signWide], 'FS', -6, 9, 53, {move: 'dolly', dur: 1.15}),
    ]},
  {name: 't04', why: '3.45s Krishnan smirking explaining fake vs real tears rule while Kadhir sulks behind',
    keys: [
      S(3.45, [P.krishnanMock], 'MCU', -12, 5, 42),
      S(6.50, [P.krishnanMock], 'MCU', 8, 4, 40, {move: 'arc', dur: 3.05}),
    ]},
  {name: 't05', why: '6.80s Warm arc onto little boy crouching gently beside bandaged stray puppy',
    keys: [
      S(6.80, [P.puppyBoy], 'MS', 28, 10, 46),
      S(9.45, [P.puppyBoy], 'MS', -6, 12, 44, {move: 'arc', dur: 2.65}),
    ]},
  {name: 't06', why: '9.60s Warm MCU framing smiling boy + cap + glowing Gold Coin & healed puppy cleanly',
    keys: [S(9.60, [P.puppyCoinECU], 'MCU', 14, 10, 44, {push: 1.04})]},
  {name: 't07', why: '11.04s Cheeky Kadhir holding huge red onion halves dreaming of biryani',
    keys: [
      S(11.04, [P.kadhirDream], 'MCU', 18, 10, 44),
      S(14.00, [P.kadhirDream], 'MCU', -8, 9, 42, {move: 'dolly', dur: 2.95}),
    ]},
  {name: 't08', why: '14.15s Tight comedy CU: Kadhir screaming Ayyoo with bright red irritated onion eyes',
    keys: [S(14.15, [P.kadhirScreamCU], 'CU', 12, 10, 40, {ecu: true, push: 1.12})]},
  {name: 't09', why: '16.65s Comedy elevated MCU showing Kadhir red eyes beside empty bowl (Kaasu varala!)',
    keys: [
      S(16.65, [P.kadhirBowlFail], 'MCU', 22, 18, 44),
      S(18.90, [P.kadhirBowlFail], 'MCU', 6, 14, 42, {move: 'dolly', dur: 2.25}),
    ]},
  {name: 't10', why: '19.25s Sweeping clinic porch establishing Arjun w/ prescription & shawl-wrapped Meenu on bench',
    keys: [
      S(19.25, [P.clinicPorch], 'FS', -20, 10, 50),
      S(22.70, [P.clinicPorch], 'FS', 12, 7, 46, {move: 'dolly', dur: 3.45}),
    ]},
  {name: 't11', why: '22.95s Clean two-shot: Kadhir leaning in whispering Orey oru sottu azhudaa!',
    keys: [
      S(22.95, [P.kadhirNudgeTwo], 'MS', 14, 6, 46),
      S(26.30, [P.kadhirNudgeTwo], 'MS', -8, 5, 44, {move: 'dolly', dur: 3.35}),
    ]},
  {name: 't12', why: '26.60s Tight ECU: Arjun squeezing eyes shut tightly — bone dry, zero drops!',
    keys: [S(26.60, [P.arjunSqueezeCU], 'ECU', 6, 4, 36, {ecu: true, push: 1.10})]},
  {name: 't13', why: '28.75s Frustrated Kadhir MCU throwing arms up (Ennadaa kal nenjamaa?!) w/ lip-sync',
    keys: [S(28.75, [P.kadhirAskCU], 'MCU', -16, 5, 42, {push: 1.08})]},
  {name: 't14', why: '30.75s Emotional slow dolly-in onto Arjun cracked confession (naan azharadhaye marandhutten!)',
    keys: [
      S(30.75, [P.arjunConfessCU], 'MCU', 12, 5, 42),
      S(37.40, [P.arjunConfessCU], 'CU', -4, 4, 36, {move: 'dolly', dur: 6.65, ecu: true}),
    ]},
  {name: 't15', why: '37.75s Tender Meenu walking softly behind Arjun & touching his cheek cleanly',
    keys: [
      S(37.75, [P.meenuApproach], 'MS', -18, 6, 46),
      S(41.00, [P.meenuApproach], 'MCU', 6, 5, 42, {move: 'dolly', dur: 3.25}),
    ]},
  {name: 't16', why: '41.20s Heartwarming Meenu CU comforting brother w/ lip-sync (Annaa, nee azhalaam)',
    keys: [S(41.20, [P.meenuComfortCU], 'CU', 16, 6, 38, {ecu: true, push: 1.08})]},
  {name: 't17', why: '44.75s Emotional release MS: Arjun gently hugging Meenu bursting into tears',
    keys: [S(44.75, [P.siblingHugMS], 'MS', 8, 6, 44, {push: 1.08})]},
  {name: 't18', why: '46.45s Joyful pullpush reveal: glowing Gold Coins raining onto clinic bench & floor!',
    keys: [
      S(46.45, [P.coinRainMS], 'MS', -14, 14, 48),
      S(50.00, [P.coinRainMS], 'MS', 14, 8, 44, {move: 'pullpush', dur: 3.55, bump: 0.25}),
    ]},
  {name: 't19', why: '50.30s Corner Kadhir sniffling softly — one glowing Gold Coin drops from his own eye!',
    keys: [
      S(50.30, [P.kadhirSniffle], 'MCU', -12, 6, 44),
      S(54.40, [P.kadhirSniffle], 'CU', 6, 8, 40, {move: 'dolly', dur: 4.10}),
    ]},
  {name: 't20', why: '54.75s Comedy snap CU: Kadhir grinning big (Naan azhala, thoosu vizhundhuruchu!)',
    keys: [S(54.75, [P.kadhirThoosuCU], 'CU', 10, 4, 38, {ecu: true, push: 1.12})]},
  {name: 't21', why: '57.60s Golden sunset outro: smiling Krishnan direct-to-camera loop + happy crowd behind',
    keys: [
      S(57.60, [P.outroKrishnan], 'MCU', 12, 5, 42),
      S(62.80, [P.outroKrishnan], 'MCU', -6, 6, 40, {move: 'dolly', dur: 5.20}),
    ]},
];

export const KICKS: Kick[] = [
  {t: 9.85, a: 0.04, z: 0.03},
  {t: 46.50, a: 0.05, z: 0.04},
  {t: 53.80, a: 0.04, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 46.45, a: 0.18},
];
