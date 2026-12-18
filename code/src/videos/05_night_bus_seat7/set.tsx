// 05 NIGHT BUS SEAT 7 — full 82s Roblox "In this town..." (Tamil vernacular). Night street/bus stop.
// Twist: kid confuses 6/9, sits on 9 (relief) but the passenger next to him has feet that don't touch the floor.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {ROBLOX, type Stage, STOP_X, STOP_Z, BUS_X, BUS_Z} from './stage';
import {TAKES} from './takes';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// subject follow key light (same idea as midnight)
const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => { const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()]; }));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.4, side = 1, c = '#ffe2c4'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.8);
  return <pointLight position={[s.x + d.x * 1.1, s.y + 0.55, s.z + d.z * 1.1]} intensity={i} distance={3.2} decay={1.8} color={c} />;
};

// simple bus body prop (boxy, Roblox-ish)
const Bus: React.FC<{p: [number, number, number]; ry?: number; lights?: boolean}> = ({p, ry = 0, lights = true}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 1.0, 0]} castShadow receiveShadow><boxGeometry args={[2.2, 1.8, 6.5]} /><meshStandardMaterial color="#f2c43a" roughness={0.6} /></mesh>
    <mesh position={[0, 1.95, 0]} castShadow><boxGeometry args={[2.25, 0.15, 6.6]} /><meshStandardMaterial color="#e0b020" roughness={0.5} /></mesh>
    {/* windows */}
    {[-2.2,-1.2,-0.2,0.8,1.8].map((z,i)=>(<mesh key={i} position={[1.12,1.2,z]}><boxGeometry args={[0.05,0.7,0.8]} /><meshStandardMaterial color="#9fd8ff" roughness={0.2} metalness={0.1} emissive="#7fc8ff" emissiveIntensity={0.3} /></mesh>))}
    {[-2.2,-1.2,-0.2,0.8,1.8].map((z,i)=>(<mesh key={'b'+i} position={[-1.12,1.2,z]}><boxGeometry args={[0.05,0.7,0.8]} /><meshStandardMaterial color="#9fd8ff" roughness={0.2} metalness={0.1} emissive="#7fc8ff" emissiveIntensity={0.3} /></mesh>))}
    {/* front */}
    <mesh position={[0,1.0,3.28]}><boxGeometry args={[2.0,1.2,0.05]} /><meshStandardMaterial color="#bfe9ff" roughness={0.2} emissive="#bfe9ff" emissiveIntensity={0.15} /></mesh>
    {lights && <><pointLight position={[0.7,0.7,3.6]} intensity={6} distance={10} decay={2} color="#fff2c0" />
    <pointLight position={[-0.7,0.7,3.6]} intensity={6} distance={10} decay={2} color="#fff2c0" /></>}
    {/* wheels */}
    {[[-0.9,0.35,2.2],[0.9,0.35,2.2],[-0.9,0.35,-2.2],[0.9,0.35,-2.2]].map((w,i)=>(<mesh key={'w'+i} position={w as any} rotation={[0,0,Math.PI/2]} castShadow><cylinderGeometry args={[0.35,0.35,0.3,12]} /><meshStandardMaterial color="#2a2a2a" roughness={0.9} /></mesh>))}
    {/* route sign */}
    <mesh position={[0,1.75,3.3]}><boxGeometry args={[1.0,0.25,0.06]} /><meshStandardMaterial color="#1a1a1a" emissive="#ffee88" emissiveIntensity={0.8} /></mesh>
  </group>
);

// bus stop sign + bench
const BusStop: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <mesh position={[0,1.2,0]} castShadow><cylinderGeometry args={[0.05,0.05,2.4,8]} /><meshStandardMaterial color="#888" roughness={0.6} metalness={0.3} /></mesh>
    <mesh position={[0,2.35,0]} castShadow><boxGeometry args={[0.7,0.5,0.06]} /><meshStandardMaterial color="#2f6fc0" roughness={0.5} /></mesh>
    <mesh position={[0,2.35,0.04]}><boxGeometry args={[0.55,0.35,0.02]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={0.4} /></mesh>
    {/* bench = the "seat" */}
    <mesh position={[1.2,0.25,0]} castShadow receiveShadow><boxGeometry args={[1.2,0.08,0.5]} /><meshStandardMaterial color="#7a5a3a" roughness={0.8} /></mesh>
    <mesh position={[1.2,0.55,-0.2]} castShadow><boxGeometry args={[1.2,0.6,0.08]} /><meshStandardMaterial color="#7a5a3a" roughness={0.8} /></mesh>
    {[0.75,1.65].map((x,i)=>(<mesh key={i} position={[x,0.12,0]} castShadow><boxGeometry args={[0.08,0.24,0.4]} /><meshStandardMaterial color="#555" roughness={0.6} /></mesh>))}
  </group>
);

// glowing seat number plate on the bench
const SeatNumber: React.FC<{n: string; p: [number, number, number]; glow?: string}> = ({n,p,glow='#66ffcc'}) => (
  <group position={p}>
    <mesh><boxGeometry args={[0.32,0.22,0.04]} /><meshStandardMaterial color="#1a1a1a" roughness={0.4} /></mesh>
    <mesh position={[0,0,0.025]}><boxGeometry args={[0.26,0.16,0.01]} /><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={1.2} /></mesh>
    {/* number drawn as simple blocks */}
    {n==='7' && <><mesh position={[0,0,0.035]}><boxGeometry args={[0.14,0.03,0.01]} /><meshBasicMaterial color="#111" /></mesh>
      <mesh position={[0.04,-0.02,0.035]} rotation={[0,0,-0.3]}><boxGeometry args={[0.03,0.16,0.01]} /><meshBasicMaterial color="#111" /></mesh></>}
    {n==='9' && <><mesh position={[0,0.04,0.035]}><torusGeometry args={[0.045,0.015,8,16]} /><meshBasicMaterial color="#111" /></mesh>
      <mesh position={[0.03,-0.02,0.035]}><boxGeometry args={[0.03,0.12,0.01]} /><meshBasicMaterial color="#111" /></mesh></>}
  </group>
);

// "LAST STOP" sign
const LastStop: React.FC<{p:[number,number,number]}> = ({p}) => (
  <group position={p}>
    <mesh position={[0,1.1,0]} castShadow><cylinderGeometry args={[0.05,0.05,2.2,8]} /><meshStandardMaterial color="#777" /></mesh>
    <mesh position={[0,2.0,0]} castShadow><boxGeometry args={[1.2,0.5,0.06]} /><meshStandardMaterial color="#cc3333" /></mesh>
    <mesh position={[0,2.0,0.04]}><boxGeometry args={[1.05,0.35,0.01]} /><meshStandardMaterial color="#ffeeee" emissive="#ff6666" emissiveIntensity={0.3} /></mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({f, cam, tod}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name;
  // bus moves in for "bus" shot then parks; drives away in move/callback
  const busArrive = sm(40.0, 42.0, t);
  const busLeave = sm(56.0, 60.0, t);
  const busGone = sm(72.0, 80.0, t);
  const busX = lerp(25, BUS_X, busArrive) + lerp(0, 50, Math.max(busLeave, busGone));
  const showBus = t > 39 && t < 82;
  // last stop sign visible in price/move
  const showLast = (t>4 && t<10) || (t>55 && t<60);
  // which seat number shows? 7/9 ambiguity then reveals 9 at twist
  const reveal9 = t >= 65.0;
  const num = reveal9 ? '9' : ((t>46 && t<55) ? (Math.sin(t*6)>0 ? '7':'9') : '7');
  const numGlow = (n==='world3'||n==='rule'||n==='only'||n==='twist') ? '#88ffee' : '#66ddcc';

  return (<>
    <Suburb />
    <BusStop p={[STOP_X,0,STOP_Z]} />
    {showBus && <Bus p={[busX,0,BUS_Z]} ry={Math.PI/2} lights={true} />}
    {showLast && <LastStop p={[18,0,6.5]} />}
    {/* seat number plate on bench */}
    <SeatNumber n={num} p={[STOP_X+1.2,0.72,STOP_Z-0.1]} glow={numGlow} />
    {/* extra eerie glow on the seat during hook/world3/rule */}
    {(n==='hook'||n==='world3'||n==='rule'||n==='only') && <pointLight position={[STOP_X+1.2,0.9,STOP_Z]} intensity={2.5} distance={2.5} decay={2} color="#66ffee" />}
    {/* street gloom */}
    <pointLight position={[STOP_X,3.5,STOP_Z+1]} intensity={1.2} distance={10} decay={2} color="#8899cc" />
    <FaceKey n={n} cam={cam} i={n==='twist'?3.0:2.2} side={n==='me'||n==='scare'||n==='twist'? -1:1} />
    {/* twist: extra light under seat to reveal floating feet */}
    {n==='twist' && <pointLight position={[BUS_X-0.5,0.15,7.2]} intensity={4.5} distance={2.0} decay={2} color="#aaddff" />}
    {n==='twist' && <pointLight position={[BUS_X-0.9,0.05,7.5]} intensity={3.0} distance={1.5} decay={2} color="#ccf2ff" />}
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c) => <Roblox key={c.who+String(c.p[0])} c={c} />)}</>);
