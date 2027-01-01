// 23_nillu_white_voice — Studio-Grade Cinema Camera Choreography (43 crisp multi-key shots):
// Aerial drone world reveal, 180-deg bedroom OTS dialogue, front-leading dusk street,
// split-second iron sign drop & freeze, enclosed Voice Arts classroom bullet-time crisis & golden finale.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.03, settle: [0.02, 0.14], ...o});

const P = {
  // Zone 1: Fairy-Tale Castle Academy Plaza (origin)
  droneSky:        'pos:0.00,2.40,-3.20,3.20',
  courtyardLineup: 'pos:0.00,1.02,-0.15,1.45',
  redEyeECU:       'pos:-1.65,1.22,-1.10,0.44',
  goldEyeECU:      'pos:1.25,1.16,-0.95,0.44',
  redCafeFire:     'pos:-3.15,1.04,-2.25,0.92',
  blueWindWalk:    'pos:2.20,1.04,-0.80,1.08',
  goldFlowerPlanter:'pos:2.05,0.86,2.10,0.78',
  plazaHigh:       'pos:0.00,1.10,-1.80,2.20',
  statueBase:      'pos:0.00,2.20,-5.80,1.65',
  statueFaceCU:    'pos:0.00,3.62,-5.80,0.58',
  heroDoorway:     'pos:-4.75,1.02,2.10,0.92',
  heroBulliesMock: 'pos:-0.45,1.06,0.45,0.96',
  heroWalkCalm:    'pos:0.55,1.10,1.25,0.68',
  heroThreatProp:  'pos:0.05,1.12,0.95,0.50',

  // Zone 2: Cozy Floral Night Bedroom (x=-28) — Separated Father & Son sitting cleanly ON TOP of bed (y=0.56)
  dadShoulderSide: 'pos:-27.95,1.06,0.12,0.92',
  dadTalkCU:       'pos:-27.55,1.34,0.10,0.48',
  sonListenCU:     'pos:-28.45,1.20,0.15,0.44',
  dadIntenseCU:    'pos:-27.55,1.36,0.10,0.40',
  dadLeaveHall:    'pos:-25.40,1.16,-0.55,1.10',

  // Zone 3: Dusk Market Street & Sakthi Stores Hinged Door (x=+28)
  alleyLeadWalk:   'pos:27.15,1.06,0.25,0.88',
  alleySignHigh:   'pos:28.65,1.95,-0.10,1.55',
  alleySignSnap:   'pos:28.65,1.45,-0.08,1.22',
  alleyBreathECU:  'pos:27.68,1.20,0.25,0.52',
  alleyBoyGaspCU:  'pos:28.65,0.98,-0.10,0.56',
  alleyFreezeDutch:'pos:28.65,1.22,-0.08,1.06',
  alleyAkkaGasp:   'pos:29.55,1.14,-1.55,0.82',
  alleyDoorSlamCU: 'pos:29.55,1.16,-1.28,0.56',

  // Zone 4: Enclosed Voice Arts Classroom & Bullet-Time Slow-Mo Crisis (z=-28)
  classEstablish:  'pos:-0.35,1.24,-28.30,1.72',
  classVikramMCU:  'pos:1.52,1.14,-28.15,0.62',
  classAravindWor: 'pos:0.05,1.08,-26.40,0.54',
  classTauntOTS:   'pos:1.38,1.14,-27.95,0.72',
  classThrowFly:   'pos:0.35,2.20,-27.20,0.85',
  classCrashAnanya:'pos:-0.92,1.32,-26.70,1.02',
  climaxAnanyaECU: 'pos:-0.95,1.12,-26.75,0.44',
  climaxPendantCU: 'pos:0.05,1.04,-26.40,0.46',
  climaxRiseMCU:   'pos:0.05,1.18,-26.40,0.54',
  climaxNilluECU:  'pos:0.05,1.22,-26.40,0.40',
  pencilFreezeECU: 'pos:-0.35,0.12,-29.20,0.34',
  climaxHaltBeam:  'pos:-0.65,0.95,-28.30,1.50',
  climaxAnanyaRel: 'pos:-0.95,1.08,-26.75,0.58',
  climaxShameCU:   'pos:1.52,1.10,-28.15,0.56',

  // Zone 1 Finale: Golden Hour Joy
  finaleRunTrack:  'pos:-0.30,1.04,0.65,1.04',
  finaleNotebookCU:'pos:0.00,1.04,0.48,0.88',
  finaleSecretCU:  'pos:0.42,1.14,0.52,0.54',
};

export const TAKES: Take[] = [
  // Act 1: World Discovery Drone Arrival + Power Showcase
  {name: 'w0',  why: '0.00s Aerial drone sweep gliding down from above colorful castle town into crowded plaza',
    keys: [
      S(0.00, [P.droneSky], 'WS', 26, 34, 56, {push: 1.00}),
      S(1.45, [P.courtyardLineup], 'FS', 12, 10, 48, {move: 'dolly', dur: 1.45, push: 1.05}),
    ]},
  {name: 'w0b', why: '1.70s Snap ECU: Vikram glowing crimson eyes smirk',
    keys: [S(1.70, [P.redEyeECU], 'ECU', 14, 4, 38, {ecu: true, push: 1.12})]},
  {name: 'w0c', why: '2.35s Snap ECU: Ananya glowing golden eyes smile',
    keys: [S(2.35, [P.goldEyeECU], 'ECU', -14, 4, 38, {ecu: true, push: 1.12})]},
  {name: 'w1',  why: '3.00s Dynamic arc around roaring realistic fire pillar & rising sparks',
    keys: [
      S(3.00, [P.redCafeFire], 'MS', 36, 6, 48),
      S(4.45, [P.redCafeFire], 'MS', -8, 9, 44, {move: 'arc', dur: 1.45}),
    ]},
  {name: 'w2',  why: '4.75s Centered dolly track on Blue-Whistle blowing silver whistle with floating books/tiffin centered',
    keys: [
      S(4.75, [P.blueWindWalk], 'MS', -16, 7, 48),
      S(7.20, [P.blueWindWalk], 'MS', 14, 8, 44, {move: 'dolly', dur: 2.35}),
    ]},
  {name: 'w3',  why: '7.60s Clean unobstructed planter push-in: Ananya blooming golden rose right in frame',
    keys: [
      S(7.60, [P.goldFlowerPlanter], 'MS', 26, 10, 46),
      S(9.80, [P.goldFlowerPlanter], 'MCU', 12, 12, 40, {move: 'pullpush', dur: 1.80, bump: 0.25}),
    ]},
  {name: 'w3b', why: '10.25s High-angle bustling Academy courtyard overview',
    keys: [
      S(10.25, [P.plazaHigh], 'FS', -20, 32, 54, {occOK: true}),
      S(11.30, [P.plazaHigh], 'FS', 10, 26, 50, {move: 'arc', dur: 1.05, occOK: true}),
    ]},
  {name: 'w4a', why: '11.40s Low-angle sweeping orbit revealing dark bronze/granite Muthal Kural monument',
    keys: [
      S(11.40, [P.statueBase], 'FS', -24, -7, 50, {occOK: true}),
      S(13.60, [P.statueBase], 'FS', 22, 6, 46, {move: 'arc', dur: 2.20, occOK: true}),
    ]},
  {name: 'w4b', why: '13.80s Tight MCU push-in onto carved stone/bronze Legend face with luminous white eyes',
    keys: [S(13.80, [P.statueFaceCU], 'MCU', 14, -4, 40, {push: 1.16, occOK: true})]},

  // Act 1B: Hero Aravind Intro
  {name: 'h1',  why: '16.50s Tracking dolly toward Aravind waving outside brick townhouse',
    keys: [
      S(16.50, [P.heroDoorway], 'MS', 48, 6, 46),
      S(18.60, [P.heroDoorway], 'MCU', 24, 5, 42, {move: 'dolly', dur: 2.10}),
    ]},
  {name: 'h2a', why: '18.90s Front-3/4 bullies laughing & pointing cleanly toward Aravind',
    keys: [S(18.90, [P.heroBulliesMock], 'MS', 18, 6, 46, {push: 1.08})]},
  {name: 'h2b', why: '20.05s Reverse MCU tracking front-facing calm Aravind walking forward',
    keys: [S(20.05, [P.heroWalkCalm], 'MCU', 18, 5, 42, {push: 1.08})]},
  {name: 'h3',  why: '21.15s Tight CU on Aravind lifting necklace-chained silver lock pendant at chest',
    keys: [S(21.15, [P.heroThreatProp], 'CU', 12, 4, 38, {ecu: true, push: 1.12})]},

  // Act 2: Movie-Style Bedroom Father–Son Conversation (180-deg Rule + Lip Sync)
  {name: 'n1',  why: '23.60s Intimate 3/4 side profile: Father seated beside son on bed placing hand on shoulder',
    keys: [
      S(23.60, [P.dadShoulderSide], 'MS', -12, 8, 42),
      S(26.10, [P.dadShoulderSide], 'MS', 8, 6, 40, {move: 'dolly', dur: 2.50}),
    ]},
  {name: 'n2a', why: '26.35s OTS MCU onto Father tearful glowing green eyes with real speech lip-sync',
    keys: [S(26.35, [P.dadTalkCU], 'MCU', -18, 4, 40, {ecu: true, occOK: true, push: 1.08})]},
  {name: 'n2b', why: '29.85s Clean unobstructed CU onto young Aravind listening earnestly on bed',
    keys: [S(29.85, [P.sonListenCU], 'MCU', -38, 6, 38, {ecu: true, occOK: true, push: 1.07})]},
  {name: 'n2c', why: '32.00s Tight dramatic Father CU: Speak ONLY when silence cannot save a life',
    keys: [S(32.00, [P.dadIntenseCU], 'CU', -12, 3, 36, {ecu: true, occOK: true, push: 1.12})]},
  {name: 'n3',  why: '35.95s Reverse from bed watching Father linger at lit doorway then vanish down hallway',
    keys: [
      S(35.95, [P.dadLeaveHall], 'MS', -34, 7, 42, {occOK: true}),
      S(38.50, [P.dadLeaveHall], 'MS', -18, 6, 40, {move: 'dolly', dur: 2.50, occOK: true}),
    ]},

  // Act 3: Dusk Market Discovery — Real Logic & Split-Second Fall
  {name: 'a0',  why: '38.85s Front-leading dolly walk with Aravind down bustling dusk Sakthi Stores market street',
    keys: [
      S(38.85, [P.alleyLeadWalk], 'MS', 26, 7, 48),
      S(41.50, [P.alleyLeadWalk], 'MCU', -10, 6, 44, {move: 'dolly', dur: 2.65}),
    ]},
  {name: 'a1',  why: '41.80s Tension build: heavy iron signboard shaking high overhead above boy on curb',
    keys: [S(41.80, [P.alleySignHigh], 'FS', 22, -4, 48, {push: 1.08})]},
  {name: 'a1f', why: '44.15s Whip drop snap! Rusted board tears free plunging fast toward screaming boy',
    keys: [S(44.15, [P.alleySignSnap], 'MS', 26, 4, 46, {push: 1.14, settle: [0.04, 0.10]})]},
  {name: 'a1b', why: '45.40s Split-second CU on Aravind mouth gasping white-gold breath shimmer puff',
    keys: [S(45.40, [P.alleyBreathECU], 'CU', 10, 4, 42, {ecu: true, push: 1.08})]},
  {name: 'a1c', why: '47.10s Quick reaction CU on terrified boy shielding head inches under falling board',
    keys: [S(47.10, [P.alleyBoyGaspCU], 'CU', 20, -4, 42, {ecu: true, push: 1.08})]},
  {name: 'a2',  why: '48.80s Dutch low-angle freeze: rusted iron signboard hovering dead-still in shimmering heat ripple',
    keys: [
      S(48.80, [P.alleyFreezeDutch], 'MS', 24, -6, 48, {roll: -6}),
      S(51.20, [P.alleyFreezeDutch], 'MS', 6, -4, 44, {move: 'arc', dur: 2.40, roll: -4}),
    ]},
  {name: 'a3',  why: '51.45s Street looking into Sakthi Stores glass door: panicked Tamil Akka grabbing handle',
    keys: [S(51.45, [P.alleyAkkaGasp], 'MS', 22, 6, 46, {occOK: true, push: 1.06})]},
  {name: 'a3b', why: '53.15s Crisp CU as Akka slams hinged Sakthi Stores door cleanly shut across frame',
    keys: [S(53.15, [P.alleyDoorSlamCU], 'CU', 14, 5, 42, {ecu: true, push: 1.08})]},

  // Act 4: Enclosed Voice Arts Classroom & Bullet-Time Slow-Mo Climax
  {name: 'c1',  why: '55.00s Sweeping enclosed Classroom front-3/4 dolly showing faces, chalkboard & window sun-rays',
    keys: [
      S(55.00, [P.classEstablish], 'FS', -34, 18, 52, {occOK: true}),
      S(57.50, [P.classEstablish], 'FS', 14, 14, 48, {move: 'dolly', dur: 2.50, occOK: true}),
    ]},
  {name: 'c2a', why: '57.85s Dynamic low-angle arc on Vikram smirking with glowing red eyes & spinning fire_orb',
    keys: [
      S(57.85, [P.classVikramMCU], 'MCU', 22, -4, 42),
      S(60.40, [P.classVikramMCU], 'MCU', -6, 4, 40, {move: 'arc', dur: 2.55}),
    ]},
  {name: 'c2b', why: '60.65s Reverse MCU on quiet seated Aravind as classmates flinch behind him',
    keys: [S(60.65, [P.classAravindWor], 'MCU', 164, 5, 42, {push: 1.07})]},
  {name: 'c2c', why: '61.55s Intense OTS past Aravind shoulder onto Vikram yelling & revving brighter fireball',
    keys: [S(61.55, [P.classTauntOTS], 'MS', -24, 6, 42, {occOK: true, push: 1.06})]},
  {name: 'c3a', why: '63.85s Dramatic upward whip-arc inside classroom following blazing fireball streaking toward ceiling teak beam',
    keys: [
      S(63.85, [P.classThrowFly], 'MCU', 168, -6, 56, {occOK: true}),
      S(65.15, [P.classThrowFly], 'MS', 156, -10, 56, {move: 'arc', dur: 1.30, occOK: true}),
    ]},
  {name: 'c3b', why: '65.40s Rapid split-second plunge: crashing chandelier & beam hurtling down above ducking Ananya',
    keys: [S(65.40, [P.classCrashAnanya], 'MS', 156, -4, 48, {push: 1.12, settle: [0.05, 0.12]})]},
  {name: 'c4x', why: '67.80s Bullet-time ECU: Ananya screaming face & beam edge suspended millimeter-by-millimeter above',
    keys: [S(67.80, [P.climaxAnanyaECU], 'ECU', 168, -4, 38, {ecu: true, push: 1.12})]},
  {name: 'c4a', why: '69.40s Tight CU: Aravind fingers gripping silver necklace lock pendant cleanly at collar',
    keys: [S(69.40, [P.climaxPendantCU], 'CU', 172, 4, 38, {ecu: true, push: 1.10})]},
  {name: 'c4b', why: '71.45s Dramatic rising pullpush dolly-zoom as Aravind stands calmly with eyes closed',
    keys: [
      S(71.45, [P.climaxRiseMCU], 'MCU', -168, 6, 44),
      S(74.20, [P.climaxRiseMCU], 'CU', 176, 4, 36, {move: 'pullpush', dur: 2.75, bump: 0.30, ecu: true}),
    ]},
  {name: 'c5',  why: '74.45s CHILLING SNAP ECU: Eyes snap radiant cyan-white open on exact syllable NILLU!',
    keys: [S(74.45, [P.climaxNilluECU], 'ECU', 176, 3, 36, {ecu: true, push: 1.12})]},
  {name: 'c6a', why: '76.30s Textured wood-plank floor macro ECU: yellow pencil & embers frozen 6cm above planks',
    keys: [S(76.30, [P.pencilFreezeECU], 'ECU', 28, 12, 40, {ecu: true, push: 1.08})]},
  {name: 'c6b', why: '78.05s Clear monochrome freeze MS: shrinking fireball & heavy beam lowering safely onto EMPTY front aisle floor!',
    keys: [
      S(78.05, [P.climaxHaltBeam], 'MS', 132, 12, 50, {occOK: true}),
      S(80.20, [P.climaxHaltBeam], 'MS', 148, 10, 48, {move: 'arc', dur: 2.15, occOK: true}),
    ]},
  {name: 'c6c', why: '80.40s Unobstructed Ananya relief MCU staring at beam safely stopped beside her',
    keys: [S(80.40, [P.climaxAnanyaRel], 'MCU', 166, 6, 42, {push: 1.08})]},
  {name: 'c7',  why: '82.65s Returning warm sunlight CU: humbled Vikram slowly lowering head in remorse',
    keys: [S(82.65, [P.climaxShameCU], 'CU', 14, 6, 42, {push: 1.07})]},

  // Act 5: Golden Afternoon Sunlit Plaza Finale
  {name: 'f1a', why: '85.00s Golden hour dolly tracking Ananya bounding joyfully across cheering plaza',
    keys: [
      S(85.00, [P.finaleRunTrack], 'MS', 26, 8, 48),
      S(87.15, [P.finaleRunTrack], 'MS', 10, 6, 44, {move: 'dolly', dur: 2.15}),
    ]},
  {name: 'f1b', why: '87.35s Crisp unobstructed two-shot: smiling Ananya & Aravind separated holding blue notebook cleanly between them',
    keys: [S(87.35, [P.finaleNotebookCU], 'MS', 4, 6, 46, {push: 1.06})]},
  {name: 'f2',  why: '89.35s Radiant golden finale MCU: front-facing warm smiling Aravind with gleaming White Badge & delicate Shhh gesture!',
    keys: [
      S(89.35, [P.finaleSecretCU], 'MCU', 8, 5, 42, {ecu: true}),
      S(95.00, [P.finaleSecretCU], 'MCU', 2, 6, 44, {move: 'dolly', dur: 5.50, ecu: true}),
    ]},
];

export const KICKS: Kick[] = [
  {t: 44.20, a: 0.05, z: 0.04},
  {t: 64.15, a: 0.06, z: 0.05},
  {t: 75.08, a: 0.05, z: 0.06},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 48.80, a: 0.20},
  {t: 75.08, a: 0.24}, // softer flash so eyebrows & radiant eyes stay razor crisp without muddy orange wash
];
