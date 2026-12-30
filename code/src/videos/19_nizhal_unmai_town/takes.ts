// 19_nizhal_unmai_town — Fast viral 4-act pacing (1.0-2.0s elevated cuts + 360-deg sunset horizon clarity).
// Elevated +14..+26 deg angles show both characters AND their articulated 3D Truth Shadows clearly on the ground.
import {K, type Take, type Setup, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';

export const PROPS: Props = {};

const S = (t: number, sub: string | string[], size: Setup['size'], az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup =>
  K(t, sub, size, az, el, fov, {smooth: 0, arc: 0, push: 1.04, settle: [0.03, 0.18], ...o});

const P = {
  // Opening paradox: Kadhir flexing on bright sunlit golden plaza (0, 5.40) + shivering 3D shadow forward (0.25, 6.45)
  kadhirFlexShadow: 'pos:0.10,0.52,5.95,0.94',
  streetHorizonWide:'pos:0.10,0.95,6.05,1.28',
  // Annachi bakery strict counter + vada-giving shadow on front apron
  annachiCounter:   'pos:7.60,0.90,-4.75,0.96',
  annachiShadowVada:'pos:7.75,0.42,-3.95,0.88',
  // Krishnan aloof on bright sunlit plaza (-5.40, 5.40) + begging shadow forward
  krishAloof:       'pos:-5.40,0.92,5.55,0.88',
  krishShadowBeg:   'pos:-5.05,0.46,6.35,0.92',
  // Cricket game (1.81m separated: Krishnan -6.20, Kadhir -4.40) -> ball arcs over horizon palms -> Sarla gate
  cricketSetup:     'pos:-5.20,0.88,0.50,1.25',
  cricketShotTrack: 'pos:-8.80,1.65,-2.65,2.30',
  cricketBallLand:  'pos:-12.20,0.65,-5.55,0.88',
  // Boys peek in terror behind east gate pillar + UNOBSTRUCTED Sarla Aunty broomstick storm
  boysPeek:         'pos:-10.25,0.86,-2.55,1.08',
  sarlaStorm:       'pos:-12.40,1.16,-5.80,0.86',
  sarlaShoutClose:  'pos:-12.40,1.22,-5.80,0.68',
  // Sunset Twist Reveal: unobstructed horizon sun behind Sarla Aunty -> elevated view of her shadow hugging ball & wiping tears!
  sunsetBacklight:  'pos:-12.30,1.10,-5.30,0.98',
  sarlaShadowHug:   'pos:-12.05,0.45,-4.65,0.82',
  sarlaShadowCry:   'pos:-12.05,0.40,-4.55,0.68',
  // Open-veranda Backstory Reveal: photo + Karthik bat + sepia memory (clear between pillars!) + untouched murukku plate
  porchPhotoBat:    'pos:-14.60,1.02,-7.30,0.88',
  memoryYard:       'pos:-12.30,1.05,-5.60,1.18',
  porchMurukku:     'pos:-14.55,0.92,-7.10,0.74',
  // Busted Comedy Melt + Jumping Shadow + Full 360 Horizon Finale
  boysPointSmile:   'pos:-11.45,0.88,-4.50,1.15',
  sarlaCaught:      'pos:-12.40,1.15,-5.80,0.72',
  sarlaMeltLaugh:   'pos:-11.55,0.92,-4.75,1.32',
  finaleGroup:      'pos:-11.60,1.08,-4.90,1.42',
  finaleHorizon:    'pos:-11.60,1.18,-4.90,1.58',
};

export const TAKES: Take[] = [
  // 0.00-8.27: Paradox hook (Kadhir bragging vs shivering shadow) + rule proof on open sunlit boulevard
  {name: 'hk1', why: '0.00s elevated Kadhir flexing vs shivering 3D shadow', keys: [S(0.00, [P.kadhirFlexShadow], 'MS', 14, 24, 52)]},
  {name: 'hk2', why: '2.25s sunset horizon town width + Kadhir shadow shaking', keys: [S(2.25, [P.streetHorizonWide], 'MS', -20, 16, 54)]},
  {name: 'hk3', why: '5.40s crisp 3/4 view showing both mouth brag and ground shadow', keys: [S(5.40, [P.kadhirFlexShadow], 'MS', 24, 26, 50, {push: 1.05})]},

  // 8.27-13.13: Tea Master Annachi scowls while shadow slides vada to puppy
  {name: 'ga1', why: '8.27s Annachi strict scowl behind counter', keys: [S(8.27, [P.annachiCounter], 'MS', -16, 14, 52)]},
  {name: 'ga2', why: '10.60s elevated floor angle Annachi shadow secretly passing vada', keys: [S(10.60, [P.annachiShadowVada], 'MS', 18, 28, 50, {push: 1.05})]},

  // 13.13-17.85: Aloof Krishnan vs kneeling begging shadow
  {name: 'gk1', why: '13.13s smug Krishnan crossed arms Pasikkala', keys: [S(13.13, [P.krishAloof], 'MS', 18, 12, 50)]},
  {name: 'gk2', why: '15.30s elevated asphalt angle Krishnan shadow kneeling begging', keys: [S(15.30, [P.krishShadowBeg], 'MS', -22, 26, 52, {push: 1.05})]},

  // 17.85-25.89: Cricket shot -> ball soars across sunset palms -> crashes inside Sarla Aunty gate
  {name: 'cr1', why: '17.85s Kadhir winds up bat in sunny plaza', keys: [S(17.85, [P.cricketSetup], 'MS', -18, 14, 52)]},
  {name: 'cr2', why: '21.00s elevated street-to-gate view as ball launches', keys: [S(21.00, [P.cricketShotTrack], 'MS', 22, 16, 54)]},
  {name: 'cr3', why: '23.50s red ball bounces inside Sarla Aunty sunny courtyard', keys: [S(23.50, [P.cricketBallLand], 'MS', 20, 22, 52)]},

  // 25.89-33.88: Boys tremble peeking at pillar -> unobstructed Sarla Aunty broomstick storm
  {name: 'sn1', why: '25.89s terrified boys peeking around gate pillar', keys: [S(25.89, [P.boysPeek], 'MS', 152, 14, 50)]},
  {name: 'sn2', why: '28.35s Sarla Aunty marches out with broomstick', keys: [S(28.35, [P.sarlaStorm], 'MS', 16, 12, 50)]},
  {name: 'sn3', why: '30.45s fierce shout closeup Odidu!', keys: [S(30.45, [P.sarlaShoutClose], 'MS', 18, 10, 46, {push: 1.06})]},

  // 33.88-43.08: SUNSET TWIST REVEAL — Golden horizon sun behind Aunty -> Shadow hugs ball & wipes tears!
  {name: 'tw1', why: '33.88s golden sunset sun flaring behind shouting Aunty', keys: [S(33.88, [P.sunsetBacklight], 'MS', 14, 14, 52)]},
  {name: 'tw2', why: '36.80s elevated courtyard floor angle Shadow hugs red ball gently', keys: [S(36.80, [P.sarlaShadowHug], 'MS', -18, 28, 50)]},
  {name: 'tw3', why: '39.60s closer ground shadow wiping tears calmly', keys: [S(39.60, [P.sarlaShadowCry], 'MS', 14, 28, 48, {push: 1.05})]},

  // 43.08-58.26: Heart-melting open veranda backstory (bat + photo -> sepia Karthik memory clear between pillars -> untouched murukku)
  {name: 'bk1', why: '43.08s open sunlit porch reveal framed photo + dusty childhood bat', keys: [S(43.08, [P.porchPhotoBat], 'MS', 28, 16, 50)]},
  {name: 'bm1', why: '45.00s sepia memory young Karthik happily swinging bat in yard', keys: [S(45.00, [P.memoryYard], 'MS', 6, 12, 54)]},
  {name: 'bm2', why: '47.80s sepia memory clear between pillars', keys: [S(47.80, [P.memoryYard], 'MS', -4, 14, 54, {push: 1.04})]},
  {name: 'bk2', why: '50.88s return to porch brass plate hot murukku & juice waiting untouched', keys: [S(50.88, [P.porchMurukku], 'MS', 24, 20, 48)]},
  {name: 'bk3', why: '54.20s quiet longing empty table beside dusty bat', keys: [S(54.20, [P.porchPhotoBat], 'MS', -20, 14, 50)]},

  // 58.26-67.28: Busted comedy melt & shadow jumping in joy!
  {name: 'bu1', why: '58.26s boys smile gently pointing at her shadow', keys: [S(58.26, [P.boysPointSmile], 'MS', 22, 14, 52)]},
  {name: 'bu2', why: '60.20s Sarla Aunty caught surprised then melting warm', keys: [S(60.20, [P.sarlaCaught], 'MS', -24, 12, 46)]},
  {name: 'bu3', why: '62.14s Sari tholainga laugh as shadow jumps cheering!', keys: [S(62.14, [P.sarlaMeltLaugh], 'MS', -12, 22, 52)]},
  {name: 'bu4', why: '64.80s happy boys grabbing murukku smiling with Aunty', keys: [S(64.80, [P.sarlaMeltLaugh], 'MS', 12, 18, 52, {push: 1.05})]},

  // 67.28-76.10: Full 360-deg Sunset Horizon Celebration + Seamless Loop
  {name: 'fn1', why: '67.28s sunlit courtyard celebration with full 360 horizon palms & hills', keys: [S(67.28, [P.finaleGroup], 'MS', -16, 14, 54)]},
  {name: 'fn2', why: '70.20s opposite angle showing glowing sunset horizon sky behind them', keys: [S(70.20, [P.finaleGroup], 'MS', 18, 12, 52)]},
  {name: 'fn3', why: '73.20s warm sunset hold looping cleanly back to Frame 0', keys: [S(73.20, [P.finaleHorizon], 'MS', 0, 14, 54, {push: 1.03})]},
];

export const KICKS: Kick[] = [
  {t: 21.60, a: 0.06, z: 0.06},
  {t: 30.50, a: 0.05, z: 0.05},
  {t: 33.88, a: 0.04, z: 0.04},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 33.88, a: 0.22},
  {t: 45.00, a: 0.30},
  {t: 50.54, a: 0.26},
];
