// 21_2026_pattaasu_box — Audio-locked New Year plaza cuts + low wide behind-cast firework sky shots (89.87s).
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.03, 0.18], ...o});

const P = {
  boxCounter:    'pos:0.00,1.65,-4.25,1.55',
  townWide:      'pos:-0.30,2.05,-3.90,2.35',
  krishRule:     'pos:1.45,1.04,-3.10,0.84',
  goldSkyRule:   'pos:0.00,2.45,-4.05,2.20',
  ventCU:        'pos:0.52,0.98,-4.15,0.68',
  krishProud:    'pos:-0.95,1.04,-3.35,0.82',
  krishDrop:     'pos:-0.15,1.06,-3.85,1.15',
  krishSkyLow:   'pos:0.00,2.85,-3.85,2.85',
  kadhirIntro:   'pos:1.15,0.88,-3.10,0.86',
  kadhirSmugCU:  'pos:1.15,0.88,-3.10,0.74',
  kadhirJam:     'pos:0.25,0.94,-3.85,1.08',
  kadhirSootCU:  'pos:0.35,0.90,-3.55,0.74',
  krishLaugh:    'pos:0.90,1.02,-3.35,1.38',
  benchContrast: 'pos:-1.65,1.05,-3.15,1.88',
  karthikSadCU:  'pos:-3.15,0.92,-2.55,0.76',
  flashDesk:     'pos:-3.05,0.94,-2.55,1.05',
  flashCU:       'pos:-3.15,0.94,-2.55,0.74',
  karthikNote:   'pos:-2.20,1.04,-2.95,0.86',
  karthikDrop:   'pos:-0.15,1.04,-3.85,1.06',
  boxDead:       'pos:0.00,1.55,-4.25,1.55',
  karthikResign: 'pos:0.25,1.04,-3.20,0.80',
  karthikWalk:   'pos:1.25,1.04,-2.45,1.35',
  clockFlip:     'pos:2.20,2.95,-7.20,1.85',
  skyAllLow:     'pos:0.00,3.10,-3.60,3.05',
  screenLow:     'pos:0.00,2.55,-3.95,2.35',
  screenQuoteCU: 'pos:0.00,2.90,-4.65,2.05',
  kadhirAweCU:   'pos:-0.55,0.92,-3.05,0.82',
  respectPair:   'pos:0.52,0.98,-2.50,1.38',
  karthikSmileCU:'pos:0.98,1.04,-2.45,0.72',
  finaleGroup:   'pos:0.10,1.10,-2.75,1.98',
  finaleSkyLow:  'pos:0.00,2.65,-3.65,2.75',
};

export const TAKES: Take[] = [
  // 0.00-7.10: hook_box
  {name: 'hk1', why: '0.00s Pattaasu Box 2026->2027 hook closeup showing slot, beacon & screen header', keys: [S(0.00, [P.boxCounter], 'MS', 16, 8, 52)]},
  {name: 'hk2', why: '3.20s low wide New Year plaza showing town buildings, Tea Kadai, Tower & garlands', keys: [S(3.20, [P.townWide], 'FS', 14, -6, 56)]},

  // 7.10-16.05: rule_gold_smoke
  {name: 'rl1', why: '7.10s Krishnan facing camera explaining the paper-drop rule', keys: [S(7.10, [P.krishRule], 'MS', 12, 8, 48)]},
  {name: 'rl2', why: '10.95s low-angle screen & tower preview: 12 manikku gold pattaasu!', keys: [S(10.95, [P.goldSkyRule], 'MS', 12, -8, 56)]},
  {name: 'rl3', why: '13.35s MCU on charred black-smoke exhaust vent: karuppu pogai dhaan!', keys: [S(13.35, [P.ventCU], 'MCU', -18, 10, 44)]},

  // 16.05-23.45: krishnan_scooter
  {name: 'kr1', why: '16.05s Naan Krishnan holding NEW SCOOTER slip proudly', keys: [S(16.05, [P.krishProud], 'MS', -12, 8, 48)]},
  {name: 'kr2', why: '17.65s Krishnan drops slip into Pattaasu Box slot', keys: [S(17.65, [P.krishDrop], 'MS', 26, 10, 50)]},
  {name: 'kr3', why: '19.35s LOW WIDE behind cast looking up into Krishnan gold firework sky burst', keys: [S(19.35, [P.krishSkyLow], 'FS', 10, -10, 62)]},
  {name: 'kr4', why: '21.30s Kulla Kadhir popping up smugly with giant scroll', keys: [S(21.30, [P.kadhirIntro], 'MS', 16, 10, 48)]},

  // 23.45-34.55: kadhir_scam
  {name: 'kd1', why: '23.45s MCU Kulla Kadhir smug boast: 1000 reels, 100 vada!', keys: [S(23.45, [P.kadhirSmugCU], 'MCU', 12, 10, 46)]},
  {name: 'kd2', why: '27.80s Kadhir shoving oversized paper into box slot', keys: [S(27.80, [P.kadhirJam], 'MS', 28, 10, 50)]},
  {name: 'kd3', why: '29.75s MCU POOF! Soot blasts Kadhir face -> ny_soot_cough reaction', keys: [S(29.75, [P.kadhirSootCU], 'MCU', 10, 8, 46, {push: 1.05})]},
  {name: 'kd4', why: '32.55s Krishnan & crowd cracking up pointing at soot-faced Kadhir', keys: [S(32.55, [P.krishLaugh], 'MS', 10, 8, 50)]},

  // 34.55-39.00: karthik_bench
  {name: 'kb1', why: '34.55s wide plaza contrast: crowd laughing vs lonely Karthik on wooden bench', keys: [S(34.55, [P.benchContrast], 'MS', 14, 10, 54)]},
  {name: 'kb2', why: '36.85s MCU Karthik ny_depressed_empty staring at blank calendar page', keys: [S(36.85, [P.karthikSadCU], 'MCU', 14, 10, 46)]},

  // 39.00-47.00: karthik_flashback (MEMORY_WINDOWS sepia cinema bars!)
  {name: 'fb1', why: '39.00s sepia flashback: Karthik slumped by REJECTED job letter & empty coin bowl', keys: [S(39.00, [P.flashDesk], 'MS', 24, 12, 48)]},
  {name: 'fb2', why: '43.30s sepia MCU: blank paper & exhausted tear', keys: [S(43.30, [P.flashCU], 'MCU', 10, 8, 44, {push: 1.05})]},

  // 47.00-52.65: karthik_note
  {name: 'kn1', why: '47.00s 11:59 trembling hands writing one honest hidden line', keys: [S(47.00, [P.karthikNote], 'MS', 14, 10, 48)]},
  {name: 'kn2', why: '50.10s Karthik quietly dropping folded note into box', keys: [S(50.10, [P.karthikDrop], 'MS', 26, 10, 48)]},

  // 52.65-61.10: false_fail (44-55s drop-off flip!)
  {name: 'ff1', why: '52.65s box shakes then dies dark & silent: Light-um off aayiduchu!', keys: [S(52.65, [P.boxDead], 'MS', 12, 8, 50)]},
  {name: 'ff2', why: '56.90s MCU Karthik ny_broken_resign: Enakkum 2026 waste dhaan...', keys: [S(56.90, [P.karthikResign], 'MCU', 16, 8, 46)]},
  {name: 'ff3', why: '59.25s Karthik walking slowly away as distant clock nears midnight', keys: [S(59.25, [P.karthikWalk], 'MS', -22, 10, 52)]},

  // 61.10-68.55: countdown_sky (Signature low wide behind-them fireworks shot!)
  {name: 'cs1', why: '61.10s low angle clock tower ticking 11:59 -> 12:00 / 2027', keys: [S(61.10, [P.clockFlip], 'MS', 14, -8, 52)]},
  {name: 'cs2', why: '63.45s LOW WIDE behind all characters looking up as entire 360 sky erupts in gold fireworks!', keys: [S(63.45, [P.skyAllLow], 'FS', 10, -11, 64, {push: 1.03})]},

  // 68.55-74.30: screen_reveal
  {name: 'sr1', why: '68.55s low wide front shot: glowing screen rises above awe-struck crowd', keys: [S(68.55, [P.screenLow], 'MS', 12, -7, 56)]},
  {name: 'sr2', why: '70.75s clean readable MS on glowing Tamil/English screen: Give up pannama nikkuren!', keys: [S(70.75, [P.screenQuoteCU], 'MS', 4, -3, 50)]},
  {name: 'sr3', why: '72.80s MCU soot-cheeked Kadhir stunned awe & Krishnan beaming', keys: [S(72.80, [P.kadhirAweCU], 'MCU', 14, 8, 46)]},

  // 74.30-79.80: kadhir_respect + karthik_smile
  {name: 'rs1', why: '74.30s Kulla Kadhir running to Karthik: Respect maamey handshake!', keys: [S(74.30, [P.respectPair], 'MS', 24, 10, 50)]},
  {name: 'sm1', why: '77.60s tight warm MCU: Karthik ny_teary_open_smile -> ny_teary_healing_smile!', keys: [S(77.60, [P.karthikSmileCU], 'MCU', 12, 8, 44, {push: 1.05})]},

  // 79.80-89.87: newyear_finale
  {name: 'fn1', why: '79.80s warm group medium shot smiling to viewer under golden lights', keys: [S(79.80, [P.finaleGroup], 'MS', 8, 6, 54, {push: 1.03})]},
  {name: 'fn2', why: '84.00s LOW WIDE behind friends looking up at 2027 golden fireworks looping to 0s', keys: [S(84.00, [P.finaleSkyLow], 'FS', -12, -10, 62, {push: 1.04})]},
];

export const KICKS: Kick[] = [
  {t: 19.65, a: 0.04, z: 0.04},
  {t: 29.95, a: 0.06, z: 0.05},
  {t: 63.65, a: 0.06, z: 0.05},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 39.00, a: 0.22},
  {t: 46.80, a: 0.18},
  {t: 63.55, a: 0.26},
];
