// 07 CURRENT CUT KNOCK — set & lighting (night suburb porch, kitchen flashback, dark bedroom with ceiling fan,
// swinging front door, warning note, glowing torch beam, wet muddy slippers + footprints pointing INSIDE, and faceless corner shadow).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, SUBURB} from '../../engine/kits/suburb/suburb';
import {Bedroom, ROOM} from '../../engine/kits/suburb/bedroom';
import {Roblox, sitHeight} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {ROOM_P} from './solids';
import {ROBLOX, EXT_SHOTS, KITCHEN_SHOTS, type Stage} from './stage';
import {TAKES, } from './takes';
import {SHOT_REAL as R} from './timeline';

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
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.8);
  return <pointLight position={[s.x + d.x * 1.1, s.y + 0.55, s.z + d.z * 1.1]} intensity={i} distance={3.4} decay={1.8} color={c} />;
};

// Ceiling fan (spins fast early, slows down during world1, stops dead after current cut)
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

// Wooden front door mounted on back wall with swing open angle + rattle shake + glowing warning note
const FrontDoor: React.FC<{p: [number, number, number]; open: number; shake: number; showNote: boolean}> = ({p, open, shake, showNote}) => (
  <group position={p}>
    {/* dark rainy outside void behind door */}
    <mesh position={[0, 1.05, -0.14]}><boxGeometry args={[0.96, 2.1, 0.04]} /><meshStandardMaterial color="#0b1630" emissive="#1a3466" emissiveIntensity={0.45} /></mesh>
    {/* door frame (narrowed cleanly to 0.86m to sit completely clear of window and toy shelf) */}
    <mesh position={[-0.44, 1.05, 0]}><boxGeometry args={[0.07, 2.16, 0.14]} /><meshStandardMaterial color="#3b2618" roughness={0.8} /></mesh>
    <mesh position={[0.44, 1.05, 0]}><boxGeometry args={[0.07, 2.16, 0.14]} /><meshStandardMaterial color="#3b2618" roughness={0.8} /></mesh>
    <mesh position={[0, 2.12, 0]}><boxGeometry args={[0.96, 0.08, 0.14]} /><meshStandardMaterial color="#3b2618" roughness={0.8} /></mesh>
    {/* hinged leaf */}
    <group position={[-0.40, 0, shake * 0.015]} rotation={[0, open * 1.15, 0]}>
      <mesh position={[0.40, 1.03, 0]} castShadow receiveShadow><boxGeometry args={[0.80, 2.02, 0.06]} /><meshStandardMaterial color="#5c3820" roughness={0.75} /></mesh>
      {/* brass handle */}
      <mesh position={[0.70, 0.96, 0.06]}><sphereGeometry args={[0.042, 12, 10]} /><meshStandardMaterial color="#e0b84c" metalness={0.8} roughness={0.25} /></mesh>
      {/* glowing warning rule note taped to door */}
      {showNote && (
        <group position={[0.40, 1.38, 0.042]}>
          <mesh><planeGeometry args={[0.38, 0.28]} /><meshStandardMaterial color="#fff3b0" emissive="#ffe57a" emissiveIntensity={0.6} roughness={0.8} /></mesh>
          <mesh position={[0, 0.06, 0.005]}><planeGeometry args={[0.28, 0.032]} /><meshBasicMaterial color="#c02020" /></mesh>
          <mesh position={[0, 0.0, 0.005]}><planeGeometry args={[0.26, 0.025]} /><meshBasicMaterial color="#222" /></mesh>
          <mesh position={[0, -0.055, 0.005]}><planeGeometry args={[0.22, 0.025]} /><meshBasicMaterial color="#222" /></mesh>
        </group>
      )}
    </group>
  </group>
);

// Pair of wet muddy slippers + footprints pointing INSIDE (+z)
const Slipper: React.FC<{p: [number, number, number]; ry?: number; col?: string}> = ({p, ry = 0, col = '#2a3340'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.025, 0]} castShadow receiveShadow><boxGeometry args={[0.13, 0.04, 0.28]} /><meshStandardMaterial color={col} roughness={0.25} metalness={0.1} /></mesh>
    <mesh position={[0, 0.055, 0.03]} castShadow><boxGeometry args={[0.125, 0.025, 0.08]} /><meshStandardMaterial color="#3f4c5e" roughness={0.35} /></mesh>
  </group>
);

const MudTrail: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <Slipper p={[-0.12, 0, 0]} ry={0.08} />
    <Slipper p={[0.12, 0, 0.04]} ry={-0.06} />
    {[0.45, 0.85, 1.25, 1.65].map((dz, i) => (
      <mesh key={i} position={[i % 2 === 0 ? -0.1 : 0.1, 0.008, dz]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.09, 10]} />
        <meshStandardMaterial color="#1f252b" roughness={0.15} metalness={0.25} transparent opacity={0.85} />
      </mesh>
    ))}
  </group>
);

const talkAt = (t: number, active: boolean) => {
  if (!active) return 0;
  const v = MOUTH[Math.round(t * 30)];
  if (v !== undefined) return v * (0.75 + 0.25 * Math.sin(t * 31));
  return Math.max(0, 0.35 + 0.35 * Math.sin(t * 14));
};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name;
  const [rx, , rz] = ROOM_P;

  if (EXT_SHOTS.has(n)) {
    const dim = n === 'price' ? 0.35 : 1.0;
    return (<>
      <Suburb night />
      {SUBURB.lampsX.map((x) => (
        <pointLight key={x} position={[x, 3.9, 7.3]} intensity={20 * dim} distance={15} decay={1.6} color="#ffcf88" />
      ))}
      {n === 'world2' && <Slipper p={[-0.25, 0.01, 7.55]} ry={0.15} col="#5a3b2a" />}
      {n === 'world2' && <Slipper p={[0.0, 0.01, 7.62]} ry={-0.1} col="#5a3b2a" />}
      <FaceKey n={n} cam={cam} i={n === 'price' ? 1.8 : 2.5} c={n === 'price' ? '#9cb8ff' : '#ffe2c4'} />
    </>);
  }

  if (KITCHEN_SHOTS.has(n)) {
    const [sx, sz, sry] = ROOM.seats.back;
    const lift = 0.18, back = 0.18;
    const speaking = t >= R.planted && t <= (R.oneday ?? R.planted + 5);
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
        expr: 'worried',
        talk: talkAt(t, speaking),
        nod: 0.06,
      }} />
    </>);
  }

  // Interior bedroom/hallway scene
  const powerOff = t >= (R.oneday ?? 40);
  const fanAngle = n === 'world1' ? t * Math.max(0.2, 5.5 - (t - R.world1) * 1.1) : powerOff ? 0.4 : t * 7.5;
  const openAmt = n === 'open' ? sm(sh.t * 1.2) : (n === 'foot' || n === 'twist') ? 0.85 : 0;
  const knockShake = (n === 'knock' || n === 'world3') ? Math.sin(t * 28) * (Math.sin(t * 4.5) > 0.35 ? 1 : 0) : 0;
  const flashRed = (n === 'callback' && Math.sin(t * 19) > 0.65) || (n === 'twist' && sh.t > 0.42 && sh.t < 0.55);
  const showTrail = n === 'foot' || n === 'twist' || n === 'callback';
  const torchOn = n === 'me' || n === 'foot' || n === 'twist' || n === 'callback';

  return (<>
    <Bedroom r={{kind: 'kids', p: ROOM_P, time: '12:04', lamp: powerOff ? 0 : 0.25, open: 0, wind: powerOff ? 0.75 : 0.15, windT: t, night: true, noBell: true, fillC: '#7b8db8', fillI: powerOff ? 5.5 : 8.5, nightI: powerOff ? 1.5 : 2.8, coldK: 0.9}} />
    <CeilingFan p={[rx + 0.0, 2.52, rz + 0.15]} angle={fanAngle} />
    <FrontDoor p={[rx + 0.52, 0, rz - 2.12]} open={openAmt} shake={knockShake} showNote={n === 'rule' || n === 'world3' || n === 'knock'} />
    {showTrail && <MudTrail p={[rx + 0.52, 0.005, rz - 1.65]} />}
    {/* Torch beam cone lighting the floor/corner (toned down in v3 so white uniform never blooms out) */}
    {torchOn && (
      <pointLight
        position={n === 'foot' ? [rx + 0.52, 0.42, rz - 1.25] : n === 'twist' ? [rx + 0.35, 1.05, rz + 0.4] : [rx - 0.12, 0.82, rz + 0.45]}
        intensity={n === 'twist' ? 3.2 : n === 'callback' ? 2.6 : 5.0}
        distance={n === 'twist' ? 4.4 : 3.4}
        decay={1.8}
        color={flashRed ? '#ff4433' : '#ffe29a'}
      />
    )}
    {flashRed && <pointLight position={[rx + 0.9, 1.65, rz + 0.25]} intensity={4.2} distance={4.4} decay={1.9} color="#ff2a2a" />}
    <FaceKey n={n} cam={cam} i={n === 'twist' || n === 'callback' ? 1.35 : powerOff ? 2.0 : 2.5} c={flashRed ? '#ff8a80' : '#ffe2c4'} />
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c, i) => <Roblox key={c.who + String(i)} c={c} />)}</>);
