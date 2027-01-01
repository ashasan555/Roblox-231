// 23_nillu_white_voice — Film-grade camera choreography matching reference 1-2s reaction ECUs,
// dynamic 3/4 action pans, over-child foreground bedroom two-shot, dutch street freeze, through-glass-door POV,
// OTS classroom fire throw, fallen pencil monochrome freeze, and warm signature finale.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.03, settle: [0.02, 0.14], ...o});

const P = {
  // Zone 1: Fairy-Tale Castle Academy Plaza (origin)
  courtyardLineup: 'pos:0.00,1.02,-0.15,1.42',
  redEyeECU:       'pos:-1.65,1.22,-1.10,0.44',
  goldEyeECU:      'pos:1.25,1.16,-0.95,0.44',
  redCafeFire:     'pos:-3.15,1.04,-2.25,0.92',
  blueWindWalk:    'pos:2.75,1.02,-1.20,0.94',
  goldFountain:    'pos:2.20,0.88,2.30,0.92',
  plazaHigh:       'pos:0.00,1.10,-1.80,2.10',
  statueHero:      'pos:0.00,2.25,-5.80,1.72',
  heroDoorway:     'pos:-4.75,1.02,2.10,0.92',
  heroMockedOTS:   'pos:0.15,1.06,1.10,1.05',
  heroThreatProp:  'pos:0.05,1.16,0.95,0.52',
  // Zone 2: Cozy Floral-Wallpaper Night Bedroom (x=-28)
  dadVowProfile:   'pos:-27.82,0.88,0.08,0.88',
  dadTwoShotCU:    'pos:-27.72,1.10,0.12,0.54',
  dadDoorOTS:      'pos:-26.35,1.14,-0.32,1.04',
  // Zone 3: Dusk Market Street & Sakthi Stores Glass Doorway (x=+28)
  alleyWalk:       'pos:27.45,1.04,0.20,1.28',
  alleyDanger:     'pos:28.55,1.14,-0.10,1.10',
  alleyBreathCU:   'pos:27.68,1.18,0.25,0.48',
  alleyFreezeDutch:'pos:28.58,1.24,-0.08,1.05',
  alleyGlassPOV:   'pos:29.55,1.12,-1.65,0.88',
  alleyDoorCU:     'pos:29.55,1.15,-1.40,0.52',
  // Zone 4: Packed Sunlit Voice Arts Classroom & Monochrome Freeze (z=-28)
  classEstablish:  'pos:-0.15,1.22,-28.20,1.85',
  classVikramLow:  'pos:1.52,1.14,-28.15,0.62',
  classTauntOTS:   'pos:0.65,1.14,-27.20,1.06',
  classThrowFly:   'pos:0.20,1.68,-27.30,1.05',
  classCrashAnanya:'pos:-0.90,1.16,-26.65,0.86',
  climaxPendant:   'pos:0.05,1.12,-26.40,0.56',
  climaxNilluECU:  'pos:0.05,1.22,-26.40,0.42',
  pencilFreezeECU: 'pos:-0.35,0.10,-29.20,0.28',
  climaxHaltWide:  'pos:-0.25,1.35,-27.30,1.72',
  climaxShame:     'pos:1.52,1.12,-28.15,0.60',
  // Finale Sunlit Courtyard
  finaleJoy:       'pos:0.05,1.02,0.55,1.06',
  finaleSecretCU:  'pos:0.42,1.16,0.52,0.48',
};

export const TAKES: Take[] = [
  {name: 'w0',  why: '0.00s Bustling Academy Plaza hero line-up in front of castle & statue',
    keys: [S(0.00, [P.courtyardLineup], 'FS', 18, 9, 54, {push: 1.04})]},
  {name: 'w0b', why: '1.45s Tight ECU: Vikram glowing crimson eyes smirk',
    keys: [S(1.45, [P.redEyeECU], 'ECU', 12, 4, 38, {ecu: true, push: 1.06})]},
  {name: 'w0c', why: '2.25s Tight ECU: Ananya glowing golden eyes smile',
    keys: [S(2.25, [P.goldEyeECU], 'ECU', -12, 4, 38, {ecu: true, push: 1.06})]},
  {name: 'w1',  why: '3.00s 3/4 Brick Cafe table: Vikram unleashing realistic roaring fire pillar',
    keys: [S(3.00, [P.redCafeFire], 'MS', 32, 8, 48, {arc: -8})]},
  {name: 'w2',  why: '4.75s Tracking MS: Blue-Whistle student walking lane levitating books & tiffin',
    keys: [S(4.75, [P.blueWindWalk], 'MS', -28, 7, 48, {pan: true, arc: 12})]},
  {name: 'w3',  why: '7.60s 3/4 Fountain Action MS: Ananya leaning beside wide low fountain blooming golden rose',
    keys: [S(7.60, [P.goldFountain], 'MS', 34, 14, 46, {arc: 6})]},
  {name: 'w3b', why: '10.25s High-angle overview of lively courtyard students',
    keys: [S(10.25, [P.plazaHigh], 'FS', -18, 34, 54, {occOK: true})]},
  {name: 'w4',  why: '11.40s Low-angle hero reveal: Multi-part sculpted Stone Founder Statue + bird on hair',
    keys: [S(11.40, [P.statueHero], 'FS', 14, -9, 52, {push: 1.08, occOK: true})]},

  {name: 'h1',  why: '16.50s Aravind standing clearly on doorstep of brick townhouse waving',
    keys: [S(16.50, [P.heroDoorway], 'MS', 52, 6, 46, {arc: -6})]},
  {name: 'h2',  why: '18.90s Angled OTS past laughing pointing bullies as calm Aravind walks on',
    keys: [S(18.90, [P.heroMockedOTS], 'MS', -38, 7, 48, {occOK: true})]},
  {name: 'h3',  why: '21.15s Intense CU holding gleaming silver pendant by chin',
    keys: [S(21.15, [P.heroThreatProp], 'CU', 14, 5, 40, {ecu: true, push: 1.08})]},

  {name: 'n1',  why: '23.60s Intimate bedroom side profile: Father placing pendant on pajama boy on checkered bed',
    keys: [S(23.60, [P.dadVowProfile], 'MS', -36, 9, 46)]},
  {name: 'n2',  why: '28.45s Iconic Two-Shot CU: Young Aravind head foreground below tearful emerald-eyed Father',
    keys: [S(28.45, [P.dadTwoShotCU], 'CU', -18, 8, 40, {ecu: true, occOK: true, push: 1.05})]},
  {name: 'n3',  why: '36.45s OTS Doorway silhouette cut as Father steps out into cool night hall',
    keys: [S(36.45, [P.dadDoorOTS], 'MS', -42, 7, 48, {occOK: true})]},

  {name: 'a0',  why: '38.85s Rear-3/4 tracking shot walking down lamp-lit dusk Sakthi Stores street',
    keys: [S(38.85, [P.alleyWalk], 'FS', -125, 10, 52, {push: 1.05})]},
  {name: 'a1',  why: '41.80s Front-3/4 shock MS: heavy iron sign snapping downward over startled little boy',
    keys: [S(41.80, [P.alleyDanger], 'MS', 26, 7, 48)]},
  {name: 'a1b', why: '45.40s Snap Reaction ECU: Aravind parting lips with faint white-gold breath shimmer',
    keys: [S(45.40, [P.alleyBreathCU], 'ECU', 12, 4, 38, {ecu: true, push: 1.06})]},
  {name: 'a2',  why: '48.80s Dutch low-angle freeze: iron signboard hovering inches above boy in glowing mist',
    keys: [S(48.80, [P.alleyFreezeDutch], 'MS', 22, -4, 50, {roll: -8, push: 1.06})]},
  {name: 'a3',  why: '51.45s Street looking into open Sakthi Stores glass doorway: terrified Akka backing inside',
    keys: [S(51.45, [P.alleyGlassPOV], 'MS', 20, 7, 46, {occOK: true})]},
  {name: 'a3b', why: '53.05s Clean CU inside Sakthi Stores doorway: terrified Akka slamming wooden latch shut',
    keys: [S(53.05, [P.alleyDoorCU], 'CU', 12, 6, 42, {ecu: true, push: 1.05})]},

  {name: 'c1',  why: '55.00s High diagonal Classroom wide: desks, chairs, sunlit windows, bookshelves & chalkboard',
    keys: [S(55.00, [P.classEstablish], 'FS', 34, 24, 54, {occOK: true})]},
  {name: 'c2',  why: '57.85s Dynamic unobstructed 3/4 angle: Vikram glowing red eyes conjuring blazing fire_orb beside chalkboard',
    keys: [S(57.85, [P.classVikramLow], 'MS', 14, -4, 42, {push: 1.05})]},
  {name: 'c2b', why: '61.25s OTS taunt past Vikram fireball across classroom toward quiet seated Aravind',
    keys: [S(61.25, [P.classTauntOTS], 'MS', 38, 10, 48, {occOK: true})]},
  {name: 'c3a', why: '63.85s Dynamic mid-air track as blazing fireball streaks into upper ceiling beam',
    keys: [S(63.85, [P.classThrowFly], 'MS', 135, -4, 52, {pan: true})]},
  {name: 'c3b', why: '65.50s Low-angle panic MS: Ananya shielding face beneath crashing chandelier & teak beam',
    keys: [S(65.50, [P.classCrashAnanya], 'MS', 156, -6, 50, {push: 1.06})]},
  {name: 'c4',  why: '69.25s Resolve CU: Aravind standing with eyes closed gripping silver pendant',
    keys: [S(69.25, [P.climaxPendant], 'CU', -168, 6, 42, {push: 1.06})]},
  {name: 'c5',  why: '74.45s CHILLING SNAP ECU: eyes snap open glowing radiant white-cyan — NILLU!',
    keys: [S(74.45, [P.climaxNilluECU], 'ECU', 176, 4, 38, {ecu: true, push: 1.08})]},
  {name: 'c6a', why: '76.30s Monochrome Freeze Insert ECU: pencil & golden sparks frozen 8cm above open front center aisle',
    keys: [S(76.30, [P.pencilFreezeECU], 'ECU', 32, 14, 40, {ecu: true, push: 1.04})]},
  {name: 'c6b', why: '78.05s High Monochrome Frozen Classroom Wide: all frozen except white-gold Aravind',
    keys: [S(78.05, [P.climaxHaltWide], 'FS', 146, 22, 54, {occOK: true})]},
  {name: 'c7',  why: '82.65s Unobstructed aisle CU: humbled Vikram bowing head in stunned remorse',
    keys: [S(82.65, [P.climaxShame], 'CU', 14, 7, 44, {push: 1.05})]},

  {name: 'f1',  why: '85.00s Sunlit Courtyard Joy: Ananya bounding happily with notebook & cheering crowd',
    keys: [S(85.00, [P.finaleJoy], 'MS', 18, 8, 48, {push: 1.04})]},
  {name: 'f2',  why: '89.35s Heartwarming Signature CU: Aravind finger on smiling lips — Shhh... Secret!',
    keys: [S(89.35, [P.finaleSecretCU], 'CU', 12, 6, 40, {ecu: true, push: 1.05})]},
];

export const KICKS: Kick[] = [
  {t: 64.25, a: 0.06, z: 0.05},
  {t: 75.12, a: 0.05, z: 0.06},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 48.80, a: 0.24},
  {t: 75.12, a: 0.42},
];
