// 23_nillu_white_voice — Film-grade camera choreography matching reference 2s world cuts,
// intimate night family room, dusk street hover freeze, packed classroom crisis & serene white-gold climax.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.03, settle: [0.03, 0.16], ...o});

const P = {
  // Zone 1: Crowded Colorful Academy Courtyard (origin)
  courtyardHero:  'pos:0.00,1.02,0.00,1.35',
  redFireCut:     'pos:-1.65,0.92,-0.80,0.85',
  blueWindCut:    'pos:1.40,0.90,-0.65,0.82',
  goldFlowerCut:  'pos:0.15,0.82,1.15,0.78',
  statueLow:      'pos:0.00,1.85,-4.40,1.45',
  aravindHeroMCU: 'pos:0.00,1.12,0.20,0.58',
  // Zone 2: Warm Dim Night Bedroom (x=-28)
  dadVowPair:     'pos:-27.85,0.82,0.10,0.92',
  dadVowCU:       'pos:-27.55,0.98,0.18,0.56',
  dadDoorLeave:   'pos:-26.00,1.05,-0.60,1.15',
  // Zone 3: Dusk Street & Sakthi Stores Glass Door (x=+28)
  alleyDanger:    'pos:28.10,1.00,0.10,1.18',
  alleyFreeze:    'pos:28.15,0.95,0.05,1.05',
  alleyDoorCU:    'pos:29.55,1.12,-1.15,0.62',
  // Zone 4: Packed Academy Classroom (z=-28)
  classProf:      'pos:-0.20,1.24,-30.80,1.08',
  classVikram:    'pos:1.55,1.06,-28.05,0.74',
  classCrash:     'pos:-0.95,1.08,-26.80,0.88',
  climaxPendant:  'pos:0.05,1.08,-26.40,0.62',
  climaxNilluCU:  'pos:0.05,1.18,-26.40,0.50',
  climaxHaltWide: 'pos:-0.35,1.14,-26.90,0.96',
  climaxShameCU:  'pos:1.55,1.10,-28.05,0.60',
  // Zone 1 Finale: Sunlit Courtyard Smile
  finaleRun:      'pos:0.00,1.00,0.40,1.05',
  finaleSecretCU: 'pos:0.02,1.14,0.45,0.62',
};

export const TAKES: Take[] = [
  {name: 'w0', why: '0.00s Crowded sunlit Academy plaza + Muthal Kural statue + silent Aravind center', keys: [S(0.00, [P.courtyardHero], 'FS', 8, 9, 54)]},
  {name: 'w1', why: '3.00s Crimson-Crest Vikram blasting roaring pillar of fire', keys: [S(3.00, [P.redFireCut], 'MS', 14, 7, 48)]},
  {name: 'w2', why: '4.75s Blue-Whistle student whistling books & lunchbox into mid-air', keys: [S(4.75, [P.blueWindCut], 'MS', -14, 8, 48)]},
  {name: 'w3', why: '7.60s Gold-Harmonic girl humming wilted courtyard rose into golden bloom', keys: [S(7.60, [P.goldFlowerCut], 'MS', 10, 9, 46)]},
  {name: 'w4', why: '10.25s Low majestic angle on Muthal Kural white marble Founder statue', keys: [S(10.25, [P.statueLow], 'FS', 12, -8, 52)]},
  {name: 'w5', why: '13.55s Calm MCU on Aravind dull grey crest + silver pendant', keys: [S(13.55, [P.aravindHeroMCU], 'MCU', 12, 7, 44, {push: 1.05})]},
  {name: 'w6', why: '18.90s Students mocking quiet Aravind as he walks calmly past them', keys: [S(18.90, [P.courtyardHero], 'MS', 14, 8, 50)]},
  {name: 'w7', why: '21.15s Tight intense eye/crest close-up: if my mouth opens, everything shakes', keys: [S(21.15, [P.aravindHeroMCU], 'CU', 8, 6, 42, {push: 1.05})]},

  {name: 'n1', why: '23.60s Night bedroom: weeping Father facing camera placing silver lock pendant on young Aravind', keys: [S(23.60, [P.dadVowPair], 'MS', -28, 9, 48)]},
  {name: 'n2', why: '28.50s Intimate CU on Father tearful face: Speak only when silence cannot save a life', keys: [S(28.50, [P.dadVowCU], 'MCU', -24, 8, 44)]},
  {name: 'n3', why: '36.45s Father pausing by open night doorway then vanishing', keys: [S(36.45, [P.dadDoorLeave], 'MS', -18, 9, 48)]},

  {name: 'a1', why: '38.85s Dusk street: heavy iron signboard snapping loose above startled boy -> Aravind gasp', keys: [S(38.85, [P.alleyDanger], 'MS', 16, 9, 50)]},
  {name: 'a2', why: '45.40s Jaw-dropping freeze: fallen iron sign suspended mid-air in white-gold ripple!', keys: [S(45.40, [P.alleyFreeze], 'MS', 12, 7, 50, {push: 1.04})]},
  {name: 'a3', why: '51.45s Tight MCU Sakthi Stores glass doorway: terrified Akka shutting latch', keys: [S(51.45, [P.alleyDoorCU], 'MCU', 14, 8, 44)]},

  {name: 'c1', why: '55.00s Packed Academy classroom: Professor at VOICE ARTS chalkboard & rows of students', keys: [S(55.00, [P.classProf], 'FS', 14, 10, 54)]},
  {name: 'c2', why: '57.85s Vikram spinning blazing fireball mocking seated Aravind (unobstructed front-right)', keys: [S(57.85, [P.classVikram], 'MS', -14, 9, 46)]},
  {name: 'c3', why: '63.85s Fireball shatters ceiling teak beam & chandelier tumbling toward Ananya!', keys: [S(63.85, [P.classCrash], 'MS', 158, 6, 54)]},
  {name: 'c4', why: '69.25s Aravind standing with hand on silver pendant in quiet resolve', keys: [S(69.25, [P.climaxPendant], 'MCU', -172, 8, 45)]},
  {name: 'c5', why: '74.45s Chilling CU: White-gold crest & white-glowing eyes whispering NILLU!', keys: [S(74.45, [P.climaxNilluCU], 'CU', 176, 6, 42, {push: 1.06})]},
  {name: 'c6', why: '76.30s Wide awe shot: fireball shrinks & fallen beam hovers softly down!', keys: [S(76.30, [P.climaxHaltWide], 'FS', 160, 8, 54)]},
  {name: 'c7', why: '82.65s Vikram lowering his head in stunned shame & respect', keys: [S(82.65, [P.climaxShameCU], 'MCU', -14, 8, 44)]},

  {name: 'f1', why: '85.00s Sunlit crowded plaza: Ananya rushing joyfully with Aravind notebook', keys: [S(85.00, [P.finaleRun], 'MS', 12, 8, 50)]},
  {name: 'f2', why: '89.35s Warm glowing finale CU: Aravind finger-on-lips smile "Shhh... Namma secret!"', keys: [S(89.35, [P.finaleSecretCU], 'MCU', 10, 7, 44, {push: 1.04})]},
];

export const KICKS: Kick[] = [
  {t: 64.20, a: 0.05, z: 0.04},
  {t: 75.15, a: 0.04, z: 0.05},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 45.40, a: 0.22},
  {t: 75.15, a: 0.34},
];
