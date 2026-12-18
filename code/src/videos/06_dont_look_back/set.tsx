import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {ROBLOX, type Stage} from './stage';
import {TAKES} from './takes';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => { const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()]; }));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.4, side = 1, c = '#ffe2c4'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.8);
  return <pointLight position={[s.x + d.x * 1.1, s.y + 0.55, s.z + d.z * 1.1]} intensity={i} distance={3.2} decay={1.8} color={c} />;
};

// house window prop (the twist happens here)
const WindowProp: React.FC<{p:[number,number,number]}> = ({p}) => (
  <group position={p}>
    <mesh position={[0,1.1,0]} castShadow receiveShadow><boxGeometry args={[1.4,1.6,0.12]} /><meshStandardMaterial color="#6b4a2e" roughness={0.8} /></mesh>
    <mesh position={[0,1.15,0.07]}><boxGeometry args={[1.1,1.2,0.02]} /><meshStandardMaterial color="#9fd8ff" roughness={0.05} metalness={0.2} transparent opacity={0.35} emissive="#aaddff" emissiveIntensity={0.25} /></mesh>
    {/* frame cross */}
    <mesh position={[0,1.15,0.09]}><boxGeometry args={[0.05,1.2,0.02]} /><meshStandardMaterial color="#6b4a2e" /></mesh>
    <mesh position={[0,1.15,0.09]}><boxGeometry args={[1.1,0.05,0.02]} /><meshStandardMaterial color="#6b4a2e" /></mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const sh = shotAt(f), t = f/30, n = sh.name;
  const windowGlow = (t>57 && t<65) ? 1.5 : 0.3;
  return (<>
    <Suburb />
    <WindowProp p={[2.0,0,6.3]} />
    <pointLight position={[2.0,1.2,6.8]} intensity={windowGlow} distance={3} decay={2} color="#ccf0ff" />
    {/* moon-ish back light */}
    <pointLight position={[-4,4,4]} intensity={1.0} distance={30} decay={2} color="#9bb7ff" />
    <FaceKey n={n} cam={cam} i={n==='twist'?3.2:2.2} side={n==='me'||n==='tempt'||n==='sweat'? -1:1} />
    {/* twist rim light on reflection */}
    {n==='twist' && <pointLight position={[2.4,1.2,7.2]} intensity={4.0} distance={2.5} decay={2} color="#ddeeff" />}
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c, i) => <Roblox key={c.who+String(i)} c={c} />)}</>);
