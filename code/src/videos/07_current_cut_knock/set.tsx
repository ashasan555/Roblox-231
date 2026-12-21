// 07 CURRENT CUT KNOCK (v6) — Self-generated 3D storytelling props & canvas textures:
//   - Readable DO NOT OPEN / KNOCK x3 warning sign (sound-OFF crystal clear!)
//   - Working 3D Brass Slide-Bolt Latch + Rotating Handle (animated macro ECU!)
//   - Retro 3D TV set with static -> pitch black screen
//   - Dead Doorbell Button with red X indicator
//   - True bright MORNING lighting for world2 (uncle slippers on golden porch mat!)
//   - Detailed wet heel+sole footprint trail leading inward behind Leo
//   - Dark horror silhouette rim lighting (ZERO white bloom!)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, SUBURB} from '../../engine/kits/suburb/suburb';
import {Bedroom, ROOM} from '../../engine/kits/suburb/bedroom';
import {Roblox, sitHeight} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {ROOM_P} from './solids';
import {ROBLOX, EXT_SHOTS, MORNING_SHOTS, KITCHEN_SHOTS, type Stage} from './stage';
import {TAKES} from './takes';
import {SHOT_REAL as R} from './timeline';
import {cutAt} from './cuts';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.4, side = 1, c = '#ffe2c4'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.75);
  return <pointLight position={[s.x + d.x * 1.15, s.y + 0.55, s.z + d.z * 1.15]} intensity={i} distance={3.8} decay={1.7} color={c} />;
};

// Crisp readable canvas texture for the taped warning note on the front door!
function makeWarningTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fff5b8'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#c81e1e'; g.lineWidth = 18; g.strokeRect(14, 14, 484, 356);
  // Red X badge
  g.fillStyle = '#d42020'; g.beginPath(); g.arc(256, 98, 56, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 18; g.lineCap = 'round';
  g.beginPath(); g.moveTo(226, 68); g.lineTo(286, 128); g.moveTo(286, 68); g.lineTo(226, 128); g.stroke();
  g.fillStyle = '#b91c1c'; g.font = '900 58px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('DO NOT OPEN!', 256, 224);
  g.fillStyle = '#18181b'; g.font = '800 44px sans-serif';
  g.fillText('KNOCK × 3 = NO', 256, 304);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const CeilingFan: React.FC<{p: [number, number, number]; angle: number}> = ({p, angle}) => (
  <group position={p}>
    <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.025, 0.025, 0.44, 8]} /><meshStandardMaterial color="#444850" metalness={0.5} roughness={0.4} /></mesh>
    <group rotation={[0, angle, 0]}>
      <mesh><cylinderGeometry args={[0.14, 0.14, 0.09, 16]} /><meshStandardMaterial color="#2b2e35" metalness={0.4} roughness={0.4} /></mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[Math.cos(i * Math.PI * 2 / 3) * 0.55, 0, Math.sin(i * Math.PI * 2 / 3) * 0.55]} rotation={[0, -i * Math.PI * 2 / 3, 0]} castShadow>
          <boxGeometry args={[0.92, 0.025, 0.16]} />
          <meshStandardMaterial color="#3c404a" roughness={0.5} metalness={0.2} />
        </mesh>
      ))}
    </group>
  </group>
);

// Self-generated 3D Retro TV Set on stand (shows blue/static flicker -> snaps pitch blank!)
const RetroTV: React.FC<{p: [number, number, number]; on: number; t: number}> = ({p, on, t}) => {
  const flicker = on > 0.05 ? (0.45 + 0.55 * Math.abs(Math.sin(t * 28))) * on : 0;
  return (
    <group position={p} rotation={[0, Math.PI / 2, 0]}>
      {/* Stand cabinet */}
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow><boxGeometry args={[0.88, 0.68, 0.46]} /><meshStandardMaterial color="#3d2b1f" roughness={0.78} /></mesh>
      {/* TV casing */}
      <mesh position={[0, 0.96, 0]} castShadow><boxGeometry args={[0.84, 0.58, 0.34]} /><meshStandardMaterial color="#1f232c" roughness={0.42} metalness={0.2} /></mesh>
      {/* Screen (glows blue/white when on, snaps dead black when current cuts!) */}
      <mesh position={[0, 0.97, 0.176]}>
        <planeGeometry args={[0.68, 0.44]} />
        <meshStandardMaterial color={flicker > 0.1 ? '#5ea4ff' : '#05070b'} emissive={flicker > 0.1 ? '#7ec0ff' : '#000000'} emissiveIntensity={flicker * 1.4} roughness={0.18} />
      </mesh>
      {/* Red standby power dot */}
      <mesh position={[0.31, 0.72, 0.176]}>
        <circleGeometry args={[0.02, 10]} />
        <meshBasicMaterial color={on > 0.1 ? '#22ff66' : '#ff2222'} />
      </mesh>
    </group>
  );
};

// Self-generated 3D Dead Doorbell Button mounted beside door frame
const DoorbellBox: React.FC<{p: [number, number, number]; dead: boolean}> = ({p, dead}) => (
  <group position={p}>
    <mesh castShadow><boxGeometry args={[0.14, 0.24, 0.05]} /><meshStandardMaterial color="#2a2d36" roughness={0.5} metalness={0.35} /></mesh>
    <mesh position={[0, 0.02, 0.032]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.045, 0.045, 0.028, 16]} />
      <meshStandardMaterial color={dead ? '#4a4d55' : '#ff9f2e'} emissive={dead ? '#000000' : '#ff7b00'} emissiveIntensity={dead ? 0 : 0.7} roughness={0.3} />
    </mesh>
    {/* Tiny red X when dead so even sound-OFF viewers get it! */}
    {dead && (<>
      <mesh position={[0, -0.075, 0.032]} rotation={[0, 0, 0.78]}><boxGeometry args={[0.08, 0.018, 0.008]} /><meshBasicMaterial color="#ef2323" /></mesh>
      <mesh position={[0, -0.075, 0.032]} rotation={[0, 0, -0.78]}><boxGeometry args={[0.08, 0.018, 0.008]} /><meshBasicMaterial color="#ef2323" /></mesh>
    </>)}
  </group>
);

// Recessed FrontDoor with animated 3D Brass Slide-Bolt Latch + Rotating Handle + Readable Sign + Stormy Rain Portal!
const FrontDoor: React.FC<{p: [number, number, number]; open: number; latch: number; shake: number; showNote: boolean; t: number; warnTex: THREE.CanvasTexture | null; crackGlow: number}> = ({p, open, latch, shake, showNote, t, warnTex, crackGlow}) => (
  <group position={p}>
    {/* Stormy night exterior backdrop (completely blocks blue bedroom wall!) */}
    <mesh position={[0, 1.05, -0.06]}><boxGeometry args={[0.92, 2.08, 0.04]} /><meshBasicMaterial color="#040918" /></mesh>
    <mesh position={[0, 1.35, -0.035]}><planeGeometry args={[0.84, 1.35]} /><meshBasicMaterial color="#0b1a3a" /></mesh>
    <mesh position={[0, 0.55, -0.032]}><planeGeometry args={[0.84, 0.95]} /><meshBasicMaterial color="#060d20" /></mesh>
    {/* Porch rail silhouettes */}
    <mesh position={[0, 0.72, -0.028]}><boxGeometry args={[0.82, 0.04, 0.015]} /><meshBasicMaterial color="#02050d" /></mesh>
    {[-0.3, -0.1, 0.1, 0.3].map((rx, i) => (
      <mesh key={'rail' + i} position={[rx, 0.36, -0.028]}><boxGeometry args={[0.03, 0.72, 0.015]} /><meshBasicMaterial color="#02050d" /></mesh>
    ))}
    {/* Animated rain streaks behind opened door */}
    {open > 0.05 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const y = 2.0 - (((t * 5.2 + i * 0.37) % 1.0) * 1.9);
      const x = -0.34 + (i % 4) * 0.22 + (i > 3 ? 0.08 : 0);
      return (
        <mesh key={'rain' + i} position={[x, y, -0.022]} rotation={[0, 0, 0.14]}>
          <boxGeometry args={[0.012, 0.24, 0.008]} />
          <meshBasicMaterial color="#9fc6ff" transparent opacity={0.68 * Math.min(1, open * 1.5)} />
        </mesh>
      );
    })}
    {/* Eerie blue light glowing under the door crack when fake voice lures them */}
    {crackGlow > 0.02 && (
      <mesh position={[0, 0.022, 0.28]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.82, 0.56]} />
        <meshBasicMaterial color="#4e8cff" transparent opacity={0.42 * crackGlow} />
      </mesh>
    )}
    {/* Moonlight spill on floor when opened */}
    {open > 0.05 && (
      <mesh position={[0.05, 0.022, 0.45 * open]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.86, 0.9 * open + 0.15]} />
        <meshBasicMaterial color="#4f7fd6" transparent opacity={0.30 * open} />
      </mesh>
    )}
    {/* Deep 3D doorframe casing */}
    <mesh position={[-0.45, 1.06, 0.03]} castShadow><boxGeometry args={[0.09, 2.18, 0.20]} /><meshStandardMaterial color="#362114" roughness={0.82} /></mesh>
    <mesh position={[0.45, 1.06, 0.03]} castShadow><boxGeometry args={[0.09, 2.18, 0.20]} /><meshStandardMaterial color="#362114" roughness={0.82} /></mesh>
    <mesh position={[0, 2.13, 0.03]} castShadow><boxGeometry args={[0.99, 0.09, 0.20]} /><meshStandardMaterial color="#362114" roughness={0.82} /></mesh>

    {/* Hinged wooden door leaf */}
    <group position={[-0.40, 0, 0.06 + shake * 0.022]} rotation={[0, open * 1.25, 0]}>
      <mesh position={[0.40, 1.03, 0]} castShadow receiveShadow><boxGeometry args={[0.80, 2.04, 0.06]} /><meshStandardMaterial color="#5c3820" roughness={0.75} /></mesh>
      <mesh position={[0.40, 1.52, 0.036]}><boxGeometry args={[0.56, 0.62, 0.012]} /><meshStandardMaterial color="#472a16" roughness={0.8} /></mesh>
      <mesh position={[0.40, 0.62, 0.036]}><boxGeometry args={[0.56, 0.72, 0.012]} /><meshStandardMaterial color="#472a16" roughness={0.8} /></mesh>

      {/* Detailed 3D Brass Slide-Bolt Latch (world ~[0.82, 0.98, 7.12]) — animated macro ECU! */}
      <group position={[0.69, 1.08, 0.044]}>
        {/* Back plate */}
        <mesh><boxGeometry args={[0.17, 0.065, 0.014]} /><meshStandardMaterial color="#c49a35" metalness={0.85} roughness={0.28} /></mesh>
        {/* Sliding steel/brass bolt bar */}
        <mesh position={[0.04 - latch * 0.11, 0, 0.022]}>
          <boxGeometry args={[0.16, 0.028, 0.024]} />
          <meshStandardMaterial color="#f5d061" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Bolt knob */}
        <mesh position={[-0.01 - latch * 0.11, -0.02, 0.044]}>
          <sphereGeometry args={[0.022, 12, 10]} />
          <meshStandardMaterial color="#ffdf70" metalness={0.9} roughness={0.18} />
        </mesh>
      </group>

      {/* Rotating Brass Lever Handle right below slide bolt */}
      <group position={[0.69, 0.93, 0.044]}>
        <mesh><boxGeometry args={[0.075, 0.11, 0.016]} /><meshStandardMaterial color="#b0882c" metalness={0.85} roughness={0.28} /></mesh>
        <group position={[0, 0, 0.03]} rotation={[0, 0, -latch * 0.68]}>
          <mesh position={[-0.06, 0, 0.02]}><boxGeometry args={[0.14, 0.028, 0.024]} /><meshStandardMaterial color="#f0c850" metalness={0.88} roughness={0.22} /></mesh>
        </group>
      </group>

      {/* Crisp READABLE warning sign ("DO NOT OPEN! / KNOCK x3 = NO") */}
      {showNote && (
        <group position={[0.40, 1.40, 0.056]}>
          <mesh><boxGeometry args={[0.44, 0.33, 0.012]} /><meshStandardMaterial map={warnTex ?? undefined} color={warnTex ? '#ffffff' : '#fff3b0'} emissive="#ffea85" emissiveIntensity={0.42} roughness={0.78} /></mesh>
        </group>
      )}
    </group>
  </group>
);

// Detailed Slipper prop
const Slipper: React.FC<{p: [number, number, number]; ry?: number; col?: string; sc?: number}> = ({p, ry = 0, col = '#2a3340', sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={[sc, sc, sc]}>
    <mesh position={[0, 0.026, 0]} castShadow receiveShadow><boxGeometry args={[0.14, 0.045, 0.30]} /><meshStandardMaterial color={col} roughness={0.24} metalness={0.12} /></mesh>
    <mesh position={[0, 0.062, 0.03]} castShadow><boxGeometry args={[0.135, 0.028, 0.09]} /><meshStandardMaterial color="#5c4434" roughness={0.32} /></mesh>
  </group>
);

// Realistic wet heel+sole footprint decals pointing INWARD!
const MudTrail: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <Slipper p={[-0.14, 0.006, 0]} ry={0.08} col="#232c38" sc={1.15} />
    <Slipper p={[0.14, 0.006, 0.05]} ry={-0.06} col="#232c38" sc={1.15} />
    {[0.42, 0.78, 1.14, 1.50, 1.86].map((dz, i) => {
      const fx = i % 2 === 0 ? -0.11 : 0.11;
      return (
        <group key={i} position={[fx, 0.024, dz]}>
          {/* Front sole print */}
          <mesh position={[0, 0, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.075, 12]} />
            <meshStandardMaterial color="#121820" roughness={0.12} metalness={0.3} transparent opacity={0.92} />
          </mesh>
          {/* Heel print */}
          <mesh position={[0, 0, -0.05]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.05, 10]} />
            <meshStandardMaterial color="#121820" roughness={0.12} metalness={0.3} transparent opacity={0.92} />
          </mesh>
        </group>
      );
    })}
  </group>
);

const talkAt = (t: number, active: boolean) => {
  if (!active) return 0;
  const v = MOUTH[Math.round(t * 30)];
  if (v !== undefined) return v * (0.75 + 0.25 * Math.sin(t * 31));
  return Math.max(0, 0.35 + 0.35 * Math.sin(t * 14));
};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const warnTex = useMemo(() => makeWarningTex(), []);
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;
  const [rx, , rz] = ROOM_P;

  // EXTERIOR shots (Bright MORNING for world2, dark storm night for hook/price/world1/empty!)
  if (EXT_SHOTS.has(n)) {
    const isMorning = MORNING_SHOTS.has(n);
    const dim = n === 'price_walk' || n === 'price_cu' ? 0.42 : n === 'world1_street' ? Math.max(0.18, 1 - u * 0.82) : 1.0;
    return (<>
      <Suburb night={!isMorning} />
      {isMorning && (
        <>
          {/* Bright golden morning sun + soft sky fill so "Next morning" reads instantly with sound OFF! */}
          <hemisphereLight args={['#c8e6ff', '#d4c39a', 1.55]} />
          <directionalLight position={[6, 12, 10]} intensity={2.2} color="#fff2d6" castShadow />
        </>
      )}
      {!isMorning && SUBURB.lampsX.map((x) => (
        <pointLight key={x} position={[x, 3.9, 7.3]} intensity={20 * dim} distance={15} decay={1.6} color="#ffcf88" />
      ))}
      {isMorning && (
        <group position={[-0.85, 0, 7.55]}>
          {/* Clearly framed sunlit porch mat + oversized uncle slippers */}
          <mesh position={[0, 0.014, 0]} receiveShadow>
            <boxGeometry args={[0.96, 0.026, 0.58]} />
            <meshStandardMaterial color="#8c6244" roughness={0.85} />
          </mesh>
          <Slipper p={[-0.18, 0.026, -0.02]} ry={0.18} col="#a6522e" sc={1.55} />
          <Slipper p={[0.18, 0.026, 0.04]} ry={-0.16} col="#a6522e" sc={1.55} />
          <pointLight position={[0, 1.3, 0.5]} intensity={1.8} distance={3.8} decay={1.6} color="#fff3d1" />
        </group>
      )}
      <FaceKey n={n} cam={cam} i={isMorning ? 1.8 : n.startsWith('price') ? 2.6 : 2.5} c={n.startsWith('price') ? '#8fb6ff' : '#ffe2c4'} />
      {n === 'price_cu' && (
        <>
          {/* Strong cool blue rim + slight side fill so shadow's blank head & collar read sharply! */}
          <pointLight position={[1.45, 2.35, 10.75]} intensity={5.2} distance={4.0} decay={1.5} color="#7ea8ff" />
          <pointLight position={[0.75, 1.95, 9.65]} intensity={2.4} distance={3.5} decay={1.6} color="#9bc0ff" />
        </>
      )}
    </>);
  }

  // KITCHEN shots (Amma lip-synced warning)
  if (KITCHEN_SHOTS.has(n)) {
    const [sx, sz, sry] = ROOM.seats.back;
    const lift = 0.18, back = 0.18;
    const speaking = t >= R.planted && t <= (R.oneday ?? R.planted + 5);
    const gest = speaking ? 0.16 * Math.sin(t * 7.8) : 0;
    return (<>
      <Bedroom r={{kind: 'kitchen', p: ROOM_P, lamp: 0.65, lampShadow: false, wind: 0.08, windT: t, night: true}} />
      <pointLight position={[rx + 0.95, 2.05, rz + 0.95]} intensity={3.2} distance={4} decay={1.6} color="#ffdcb4" />
      <pointLight position={[rx - 0.7, 1.75, rz - 0.9]} intensity={3.5} distance={3.2} decay={1.6} color="#a9bfff" />
      <mesh position={[rx + sx, ROOM.seat + lift / 2, rz + sz - back]} castShadow receiveShadow>
        <boxGeometry args={[0.42, lift, 0.4]} /><meshStandardMaterial color="#d94f6a" roughness={0.8} />
      </mesh>
      <Roblox c={{
        who: 'mom',
        p: [rx + sx, ROOM.seat + lift + 0.07 - sitHeight('mom'), rz + sz - 0.05 - back],
        ry: sry, sit: 1, sitFix: true, t, blink: true,
        expr: n === 'planted_cu' ? 'angry' : 'worried',
        talk: talkAt(t, speaking),
        nod: 0.08 + 0.08 * Math.sin(t * 5.2),
        lean: n === 'planted_cu' ? 0.16 : 0.08,
        hands: {r: {at: [-0.22, 0.66 + gest, 0.36], fingers: [0, -0.35, 1]}, k: speaking ? 0.9 : 0.3},
      }} />
    </>);
  }

  // INTERIOR shots
  const powerOff = t >= (R.oneday ?? 38.4);
  const fanAngle = n === 'world1_fan'
    ? t * Math.max(0.15, 5.2 - u * 4.9)
    : n === 'oneday_fan'
      ? 0.45 + (1 - sm(u * 1.4)) * 0.6
      : powerOff ? 0.45 : t * 7.2;
  const tvOn = n === 'world1_tv' ? Math.max(0, 1 - sm(u * 1.6)) : powerOff ? 0 : 1;
  const latchAmt = n === 'open_latch' ? sm(u * 1.35) : (n === 'open_swing' || n === 'open_kid' || n === 'foot_floor' || n.startsWith('twist') || n.startsWith('cb_')) ? 1 : 0;
  const openAmt = n === 'open_swing' ? sm(u * 1.35) : (n === 'open_kid' || n === 'foot_floor' || n.startsWith('twist') || n.startsWith('cb_')) ? 0.9 : 0;
  const knockShake = (n === 'world3_k1' || n === 'world3_k2' || n === 'knock_k1' || n === 'knock_handle') ? Math.sin(t * 38) * 1.15 : 0;
  const crackGlow = n === 'dad_crack' ? 0.6 + 0.4 * Math.sin(t * 14) : 0;
  const flashRed = (n === 'cb_shadow' && Math.sin(t * 18) > 0.55) || (n === 'twist_reveal' && u > 0.25 && u < 0.45);
  const showTrail = n === 'foot_floor' || n.startsWith('twist') || n.startsWith('cb_');
  const showNote = n === 'hook_door' || n === 'rule_sign' || n === 'world3_door' || n === 'world3_k1' || n === 'knock_k1';
  const bellDead = n === 'world3_bell';
  const torchOn = n === 'me_cu' || n === 'me_table' || n === 'me_gap' || n === 'foot_hand' || n === 'foot_floor' || n.startsWith('twist') || n.startsWith('cb_');
  const torchSweepX = Math.sin(t * 3.1) * 0.42;

  return (<>
    <Bedroom r={{kind: 'kids', p: ROOM_P, time: '12:04', lamp: powerOff ? 0 : 0.25, open: 0, wind: powerOff ? 0.8 : 0.15, windT: t, night: true, noBell: true, fillC: '#7b8db8', fillI: powerOff ? 5.2 : 8.2, nightI: powerOff ? 1.5 : 2.8, coldK: 0.9}} />
    <CeilingFan p={[rx + 0.0, 2.52, rz + 0.15]} angle={fanAngle} />
    <RetroTV p={[rx - 1.68, 0, rz - 0.25]} on={tvOn} t={t} />
    <DoorbellBox p={[rx - 0.14, 1.24, rz - 1.94]} dead={bellDead} />
    {/* Small side table prop visible beside hero during me_table */}
    {n === 'me_table' && (
      <mesh position={[rx - 1.15, 0.35, rz + 0.25]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.70, 0.56]} />
        <meshStandardMaterial color="#4a3324" roughness={0.78} />
      </mesh>
    )}
    <FrontDoor p={[rx + 0.52, 0, rz - 2.02]} open={openAmt} latch={latchAmt} shake={knockShake} showNote={showNote} t={t} warnTex={warnTex} crackGlow={crackGlow} />
    {showTrail && <MudTrail p={[rx + 0.52, 0.004, rz - 1.58]} />}

    {/* Moonlight entering from opened door */}
    {openAmt > 0.08 && (
      <pointLight position={[rx + 0.52, 1.2, rz - 1.5]} intensity={3.2 * openAmt} distance={4.5} decay={1.6} color="#7ea8ff" />
    )}
    {/* Focused macro key light for brass latch ECU */}
    {(n === 'argue_latch' || n === 'open_latch' || n === 'knock_handle' || n === 'world3_k2') && (
      <pointLight position={[rx + 0.65, 1.05, rz - 1.35]} intensity={2.8} distance={2.8} decay={1.6} color="#ffd99a" />
    )}
    {/* Subtle cool rim behind dark charcoal 'shadow' silhouette (ZERO white blowout!) */}
    {(n === 'twist_reveal' || n === 'twist_face' || n === 'cb_shadow') && (
      <>
        <pointLight position={[rx + 1.15, 2.15, rz - 1.35]} intensity={4.8} distance={4.2} decay={1.5} color={flashRed ? '#ff4433' : '#7ba4ff'} />
        {n === 'twist_face' && <pointLight position={[rx + 0.35, 1.95, rz - 0.55]} intensity={2.4} distance={3.2} decay={1.6} color="#9fc2ff" />}
      </>
    )}
    {/* Torch beam pool */}
    {torchOn && (
      <pointLight
        position={
          n === 'me_gap'
            ? [rx + 0.52 + torchSweepX * 0.6, 0.25, rz - 1.65]
            : (n === 'foot_floor' || n === 'twist_slippers' || n === 'twist_trail')
              ? [rx + 0.52 + torchSweepX * 0.6, 0.42, rz - 1.25]
              : [rx - 0.10 + torchSweepX * 0.5, 0.85, rz - 0.15]
        }
        intensity={n === 'twist_reveal' ? 2.4 : n === 'cb_shadow' ? 2.2 : 2.6}
        distance={3.8}
        decay={1.8}
        color={flashRed ? '#ff4a3b' : '#ffe29a'}
      />
    )}
    {flashRed && <pointLight position={[rx + 0.9, 1.65, rz + 0.25]} intensity={3.0} distance={4.2} decay={1.9} color="#ff2a2a" />}
    <FaceKey n={n} cam={cam} i={n === 'cb_kid' || n === 'cb_shadow' || n.startsWith('twist') ? 1.8 : powerOff ? 2.1 : 2.5} c={flashRed ? '#ff8a80' : '#ffe2c4'} />
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c, i) => <Roblox key={c.who + String(i)} c={c} />)}</>);
