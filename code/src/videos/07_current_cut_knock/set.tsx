// 07 CURRENT CUT KNOCK (v4) — real open doorway with stormy night rain portal (zero blue wall behind door),
// zero z-fighting offsets, animated torch sweep, lit porch mat + big slippers in world2, and bloom-free twist lighting.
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
import {TAKES} from './takes';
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

// Real recessed front door: positioned well forward (z = -2.02 vs wall -2.20 & skirting -2.18) so ZERO z-fighting ever happens.
// Behind the swinging leaf sits an opaque deep stormy night sky portal with falling animated rain streaks + moonlight spill!
const FrontDoor: React.FC<{p: [number, number, number]; open: number; shake: number; showNote: boolean; t: number}> = ({p, open, shake, showNote, t}) => (
  <group position={p}>
    {/* Deep dark storm exterior backdrop (opaque, completely blocks bedroom blue wallpaper!) */}
    <mesh position={[0, 1.05, -0.06]}>
      <boxGeometry args={[0.92, 2.08, 0.04]} />
      <meshBasicMaterial color="#040918" />
    </mesh>
    {/* Subtle distant midnight horizon glow + porch rail silhouette inside doorway */}
    <mesh position={[0, 1.35, -0.035]}>
      <planeGeometry args={[0.84, 1.35]} />
      <meshBasicMaterial color="#0b1a3a" />
    </mesh>
    <mesh position={[0, 0.55, -0.032]}>
      <planeGeometry args={[0.84, 0.95]} />
      <meshBasicMaterial color="#060d20" />
    </mesh>
    {/* Distant porch railing silhouettes */}
    <mesh position={[0, 0.72, -0.028]}>
      <boxGeometry args={[0.82, 0.04, 0.015]} />
      <meshBasicMaterial color="#02050d" />
    </mesh>
    {[-0.3, -0.1, 0.1, 0.3].map((rx, i) => (
      <mesh key={'rail' + i} position={[rx, 0.36, -0.028]}>
        <boxGeometry args={[0.03, 0.72, 0.015]} />
        <meshBasicMaterial color="#02050d" />
      </mesh>
    ))}
    {/* Animated diagonal falling rain streaks visible when door is open */}
    {open > 0.05 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const y = 2.0 - (((t * 4.8 + i * 0.37) % 1.0) * 1.9);
      const x = -0.34 + (i % 4) * 0.22 + (i > 3 ? 0.08 : 0);
      return (
        <mesh key={'rain' + i} position={[x, y, -0.022]} rotation={[0, 0, 0.14]}>
          <boxGeometry args={[0.012, 0.22, 0.008]} />
          <meshBasicMaterial color="#8ebcff" transparent opacity={0.62 * Math.min(1, open * 1.5)} />
        </mesh>
      );
    })}
    {/* Cold moonlight spill rectangle on the wooden floor when door opens */}
    {open > 0.05 && (
      <mesh position={[0.05, 0.022, 0.45 * open]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.86, 0.9 * open + 0.15]} />
        <meshBasicMaterial color="#4f7fd6" transparent opacity={0.28 * open} />
      </mesh>
    )}
    {/* Deep 3D doorframe casing protruding cleanly into the room */}
    <mesh position={[-0.45, 1.06, 0.03]} castShadow><boxGeometry args={[0.09, 2.18, 0.20]} /><meshStandardMaterial color="#362114" roughness={0.82} /></mesh>
    <mesh position={[0.45, 1.06, 0.03]} castShadow><boxGeometry args={[0.09, 2.18, 0.20]} /><meshStandardMaterial color="#362114" roughness={0.82} /></mesh>
    <mesh position={[0, 2.13, 0.03]} castShadow><boxGeometry args={[0.99, 0.09, 0.20]} /><meshStandardMaterial color="#362114" roughness={0.82} /></mesh>
    {/* Hinged wooden door leaf — swings inward clearly revealing the rainy void */}
    <group position={[-0.40, 0, 0.06 + shake * 0.018]} rotation={[0, open * 1.25, 0]}>
      <mesh position={[0.40, 1.03, 0]} castShadow receiveShadow><boxGeometry args={[0.80, 2.04, 0.06]} /><meshStandardMaterial color="#5c3820" roughness={0.75} /></mesh>
      {/* Door panels for depth */}
      <mesh position={[0.40, 1.52, 0.036]}><boxGeometry args={[0.56, 0.62, 0.012]} /><meshStandardMaterial color="#472a16" roughness={0.8} /></mesh>
      <mesh position={[0.40, 0.62, 0.036]}><boxGeometry args={[0.56, 0.72, 0.012]} /><meshStandardMaterial color="#472a16" roughness={0.8} /></mesh>
      {/* Brass handle */}
      <mesh position={[0.69, 0.96, 0.062]}><sphereGeometry args={[0.044, 12, 10]} /><meshStandardMaterial color="#e0b84c" metalness={0.8} roughness={0.25} /></mesh>
      {/* Glowing warning rule note taped cleanly proud of door panels (zero z-fight!) */}
      {showNote && (
        <group position={[0.40, 1.38, 0.056]}>
          <mesh><boxGeometry args={[0.38, 0.28, 0.012]} /><meshStandardMaterial color="#fff3b0" emissive="#ffe57a" emissiveIntensity={0.55} roughness={0.8} /></mesh>
          <mesh position={[0, 0.065, 0.009]}><boxGeometry args={[0.28, 0.032, 0.006]} /><meshBasicMaterial color="#c02020" /></mesh>
          <mesh position={[0, 0.002, 0.009]}><boxGeometry args={[0.26, 0.024, 0.006]} /><meshBasicMaterial color="#222" /></mesh>
          <mesh position={[0, -0.058, 0.009]}><boxGeometry args={[0.22, 0.024, 0.006]} /><meshBasicMaterial color="#222" /></mesh>
        </group>
      )}
    </group>
  </group>
);

// Slipper prop (supports scaling so porch slippers in world2 read clearly!)
const Slipper: React.FC<{p: [number, number, number]; ry?: number; col?: string; sc?: number}> = ({p, ry = 0, col = '#2a3340', sc = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={[sc, sc, sc]}>
    <mesh position={[0, 0.026, 0]} castShadow receiveShadow><boxGeometry args={[0.14, 0.045, 0.30]} /><meshStandardMaterial color={col} roughness={0.28} metalness={0.1} /></mesh>
    <mesh position={[0, 0.062, 0.03]} castShadow><boxGeometry args={[0.135, 0.028, 0.09]} /><meshStandardMaterial color="#5c4434" roughness={0.35} /></mesh>
  </group>
);

const MudTrail: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <Slipper p={[-0.13, 0.006, 0]} ry={0.08} />
    <Slipper p={[0.13, 0.006, 0.04]} ry={-0.06} />
    {[0.45, 0.85, 1.25, 1.65].map((dz, i) => (
      <mesh key={i} position={[i % 2 === 0 ? -0.1 : 0.1, 0.024, dz]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.09, 10]} />
        <meshStandardMaterial color="#1a2026" roughness={0.18} metalness={0.2} transparent opacity={0.88} />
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
    const dim = n === 'price' ? 0.45 : 1.0;
    return (<>
      <Suburb night />
      {SUBURB.lampsX.map((x) => (
        <pointLight key={x} position={[x, 3.9, 7.3]} intensity={20 * dim} distance={15} decay={1.6} color="#ffcf88" />
      ))}
      {n === 'world2' && (
        <group position={[-0.85, 0, 7.55]}>
          {/* Lit porch mat + uncle's clearly visible abandoned slippers */}
          <mesh position={[0, 0.014, 0]} receiveShadow>
            <boxGeometry args={[0.92, 0.024, 0.56]} />
            <meshStandardMaterial color="#6a4b34" roughness={0.9} />
          </mesh>
          <Slipper p={[-0.17, 0.026, -0.02]} ry={0.18} col="#8c5838" sc={1.38} />
          <Slipper p={[0.17, 0.026, 0.04]} ry={-0.16} col="#8c5838" sc={1.38} />
          <pointLight position={[0, 1.35, 0.45]} intensity={2.4} distance={3.8} decay={1.7} color="#ffd99a" />
        </group>
      )}
      <FaceKey n={n} cam={cam} i={n === 'price' ? 2.0 : 2.5} c={n === 'price' ? '#9cb8ff' : '#ffe2c4'} />
    </>);
  }

  if (KITCHEN_SHOTS.has(n)) {
    const [sx, sz, sry] = ROOM.seats.back;
    const lift = 0.18, back = 0.18;
    const speaking = t >= R.planted && t <= (R.oneday ?? R.planted + 5);
    const gest = speaking ? 0.14 * Math.sin(t * 7.5) : 0;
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
        nod: 0.05 + 0.07 * Math.sin(t * 5.2),
        lean: 0.06 + 0.04 * Math.sin(t * 3.1),
        hands: {r: {at: [-0.22, 0.72 + gest, 0.34], fingers: [0, 0.15, 1]}, k: speaking ? 0.85 : 0.2},
      }} />
    </>);
  }

  // Interior bedroom/hallway scene
  const powerOff = t >= (R.oneday ?? 40);
  const fanAngle = n === 'world1' ? t * Math.max(0.2, 5.5 - (t - R.world1) * 1.1) : powerOff ? 0.4 : t * 7.5;
  const openAmt = n === 'open' ? sm(sh.t * 1.35) : (n === 'foot' || n === 'twist') ? 0.9 : 0;
  const knockShake = (n === 'knock' || n === 'world3') ? Math.sin(t * 30) * (Math.sin(t * 4.5) > 0.3 ? 1 : 0) : 0;
  const flashRed = (n === 'callback' && Math.sin(t * 19) > 0.6) || (n === 'twist' && sh.t > 0.42 && sh.t < 0.56);
  const showTrail = n === 'foot' || n === 'twist' || n === 'callback';
  const torchOn = n === 'me' || n === 'foot' || n === 'twist' || n === 'callback';
  const torchSweepX = Math.sin(t * 2.8) * 0.42;

  return (<>
    <Bedroom r={{kind: 'kids', p: ROOM_P, time: '12:04', lamp: powerOff ? 0 : 0.25, open: 0, wind: powerOff ? 0.75 : 0.15, windT: t, night: true, noBell: true, fillC: '#7b8db8', fillI: powerOff ? 5.5 : 8.5, nightI: powerOff ? 1.5 : 2.8, coldK: 0.9}} />
    <CeilingFan p={[rx + 0.0, 2.52, rz + 0.15]} angle={fanAngle} />
    {/* Placed proud of back wall (-2.20) & skirting (-2.18) -> ZERO z-fighting */}
    <FrontDoor p={[rx + 0.52, 0, rz - 2.02]} open={openAmt} shake={knockShake} showNote={n === 'rule' || n === 'world3' || n === 'knock'} t={t} />
    {showTrail && <MudTrail p={[rx + 0.52, 0.004, rz - 1.58]} />}
    {/* Dynamic moonlight entering from opened door */}
    {openAmt > 0.08 && (
      <pointLight position={[rx + 0.52, 1.2, rz - 1.5]} intensity={3.2 * openAmt} distance={4.5} decay={1.6} color="#7ea8ff" />
    )}
    {/* Torch beam cone lighting the floor/corner (v5: capped 2.4-2.8 pushed ahead of hands to prevent purple chest hotspot!) */}
    {torchOn && (
      <pointLight
        position={
          n === 'foot'
            ? [rx + 0.52 + torchSweepX * 0.7, 0.45, rz - 1.25]
            : n === 'twist'
              ? [rx + 0.35 + torchSweepX * 0.2, 1.05, rz + 0.4]
              : [rx - 0.12 + torchSweepX, 0.85, rz + 0.0]
        }
        intensity={n === 'twist' ? 2.9 : n === 'callback' ? 2.5 : 2.6}
        distance={n === 'twist' ? 4.4 : 3.6}
        decay={1.8}
        color={flashRed ? '#ff4433' : '#ffe29a'}
      />
    )}
    {flashRed && <pointLight position={[rx + 0.9, 1.65, rz + 0.25]} intensity={3.8} distance={4.4} decay={1.9} color="#ff2a2a" />}
    <FaceKey n={n} cam={cam} i={n === 'twist' || n === 'callback' ? 1.35 : powerOff ? 2.0 : 2.5} c={flashRed ? '#ff8a80' : '#ffe2c4'} />
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c, i) => <Roblox key={c.who + String(i)} c={c} />)}</>);
