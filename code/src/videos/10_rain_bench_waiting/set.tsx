// 10 RAIN BENCH WAITING — vernacular Tamil "In this town" horror.
// Rule: Intha oorula, rain peiyum pothu, bus stop bench-la ukkara koodaadhu.
// Unique prop: wet bus-stop bench that "keeps" a face mark in rainwater.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {ROOM_P} from './solids';
import {ROBLOX, type Stage} from './stage';
import {TAKES} from './takes';
import {SHOT_REAL as R} from './timeline';
import {cutAt} from './cuts';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.2, side = 1, c = '#d7e8ff'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.75);
  return <pointLight position={[s.x + d.x * 1.15, s.y + 0.55, s.z + d.z * 1.15]} intensity={i} distance={3.8} decay={1.7} color={c} />;
};

function makeFaceMarkTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.clearRect(0,0,256,256);
  g.fillStyle = 'rgba(80,120,170,0.18)'; g.fillRect(0,0,256,256);
  g.strokeStyle = 'rgba(180,220,255,0.75)'; g.lineWidth = 10; g.lineCap='round';
  // blurry face-like mark
  g.beginPath(); g.ellipse(128,128,70,86,0,0,Math.PI*2); g.stroke();
  g.beginPath(); g.arc(100,110,10,0,Math.PI*2); g.arc(156,110,10,0,Math.PI*2); g.fillStyle='rgba(170,210,255,0.35)'; g.fill();
  g.beginPath(); g.arc(128,160,24,0,Math.PI,false); g.stroke();
  // drip
  g.strokeStyle='rgba(160,200,255,0.35)'; g.lineWidth=6;
  g.beginPath(); g.moveTo(92,190); g.lineTo(86,235); g.moveTo(160,196); g.lineTo(168,238); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const Rain: React.FC<{count?: number; area?: [number,number,number]; t:number}> = ({count=180, area=[8,4,8], t}) => {
  const drops = useMemo(() => Array.from({length:count}, () => [ (Math.random()-0.5)*area[0], Math.random()*area[1], (Math.random()-0.5)*area[2], Math.random() ]), [count, area]);
  return <group position={[0,2.2,8.5]}>
    {drops.map((d,i)=>{
      const y = ((d[1] - ((t*3.2 + d[3]*4)%area[1])) + area[1]) % area[1];
      return <mesh key={i} position={[d[0], y-area[1]/2, d[2]]} rotation={[0,0,0.12]}>
        <boxGeometry args={[0.01,0.22,0.01]} />
        <meshBasicMaterial color="#a9cfff" transparent opacity={0.45} />
      </mesh>;
    })}
  </group>;
};

const BusStop: React.FC<{wet?:boolean}> = ({wet=true}) => (
  <group position={[0,0,8.3]}>
    {/* ground pad */}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,0.01,0.2]} receiveShadow><planeGeometry args={[6.2,3.2]} /><meshStandardMaterial color={wet? '#5a636c':'#7a828a'} roughness={0.45} metalness={0.1} /></mesh>
    {/* shelter roof */}
    <mesh position={[0,2.2,-0.5]} castShadow><boxGeometry args={[4.8,0.12,2.2]} /><meshStandardMaterial color="#3a4654" roughness={0.5} metalness={0.3} /></mesh>
    <mesh position={[0,1.1,-1.45]} castShadow><boxGeometry args={[4.8,2.2,0.12]} /><meshStandardMaterial color="#7fb2d8" transparent opacity={0.25} roughness={0.1} metalness={0.2} /></mesh>
    {/* poles */}
    {[-2.2,2.2].map((x,i)=>(<mesh key={i} position={[x,1.1,0.45]} castShadow><boxGeometry args={[0.12,2.2,0.12]} /><meshStandardMaterial color="#6b7785" roughness={0.4} metalness={0.5} /></mesh>))}
    {/* sign */}
    <mesh position={[2.0,1.75,0.8]} castShadow><boxGeometry args={[0.1,1.6,0.1]} /><meshStandardMaterial color="#555d66" metalness={0.5} roughness={0.4} /></mesh>
    <mesh position={[2.0,2.35,0.8]} castShadow><boxGeometry args={[0.7,0.45,0.08]} /><meshStandardMaterial color="#1d6fd6" roughness={0.4} /></mesh>
  </group>
);

const Bench: React.FC<{face?:number; glow?:number; tex: THREE.CanvasTexture | null}> = ({face=0, glow=0, tex}) => (
  <group position={[0,0,8.25]}>
    {/* legs */}
    {[-0.8,0.8].map((x,i)=>(<group key={i}>
      <mesh position={[x,0.25,-0.18]} castShadow><boxGeometry args={[0.08,0.5,0.08]} /><meshStandardMaterial color="#46515c" metalness={0.6} roughness={0.35} /></mesh>
      <mesh position={[x,0.25,0.18]} castShadow><boxGeometry args={[0.08,0.5,0.08]} /><meshStandardMaterial color="#46515c" metalness={0.6} roughness={0.35} /></mesh>
    </group>))}
    {/* seat slats */}
    {[-0.18,0,0.18].map((z,i)=>(<mesh key={i} position={[0,0.52,z]} castShadow receiveShadow><boxGeometry args={[1.9,0.08,0.16]} /><meshStandardMaterial color={wetColor('#7a4f2c', true)} roughness={0.35} metalness={0.08} /></mesh>))}
    {/* back slats */}
    { [0.78,0.98,1.18].map((y,i)=>(<mesh key={i} position={[0,y,-0.28]} castShadow><boxGeometry args={[1.9,0.14,0.06]} /><meshStandardMaterial color={wetColor('#7a4f2c', true)} roughness={0.35} metalness={0.08} /></mesh>)) }
    {/* wet puddle/face mark */}
    <mesh position={[0.05,0.575,0]} rotation={[-Math.PI/2,0,0]}>
      <planeGeometry args={[0.9,0.45]} />
      <meshBasicMaterial map={tex ?? undefined} color={tex? '#ffffff':'#8fc0ff'} transparent opacity={0.15 + face*0.75} />
    </mesh>
    {glow>0.01 && <pointLight position={[0,0.8,0.2]} intensity={1.2*glow} distance={2.2} color="#9fd0ff" />}
  </group>
);

function wetColor(hex:string, wet:boolean){ return wet ? hex : hex; }

const Bus: React.FC<{x:number; lights?:number}> = ({x, lights=1}) => (
  <group position={[x,0,12.2]} rotation={[0,Math.PI/2,0]}>
    <mesh position={[0,1.1,0]} castShadow><boxGeometry args={[4.8,2.0,1.8]} /><meshStandardMaterial color="#2f7d4f" roughness={0.5} /></mesh>
    <mesh position={[0,1.3,0.92]}><boxGeometry args={[4.2,0.8,0.02]} /><meshStandardMaterial color="#b9ddff" emissive="#8fc7ff" emissiveIntensity={0.2} transparent opacity={0.7} /></mesh>
    <mesh position={[1.9,0.7,0.92]}><boxGeometry args={[0.7,1.1,0.03]} /><meshStandardMaterial color="#cfe8ff" transparent opacity={0.35} /></mesh>
    {[-0.7,0.7].map((z,i)=>(<mesh key={i} position={[2.45,0.65,z]}><circleGeometry args={[0.16,16]} /><meshBasicMaterial color="#fff6b0" transparent opacity={0.9*lights} /></mesh>))}
    {lights>0.1 && <spotLight position={[2.7,0.8,0]} angle={0.5} penumbra={0.8} intensity={6*lights} distance={10} color="#fff2c8" />}
  </group>
);

export const SetBefore: React.FC<P> = ({f, cam, tod}) => {
  const t = f/30;
  const c = cutAt(t);
  const face = c.name==='twist' ? Math.min(1, Math.max(0,(c.u-0.1)/0.5)) : (c.name==='callback' ? 1 : (c.name==='empty' ? 0.25 : 0));
  const busX = c.name==='escape' ? THREE.MathUtils.lerp(6, -2, c.u) : 8;
  const faceTex = useMemo(()=>makeFaceMarkTex(), []);
  return <>
    <Suburb />
    <BusStop wet />
    <Bench face={face} glow={c.name==='twist'?face:0} tex={faceTex} />
    <Bus x={busX} lights={c.name==='escape'?1:0.2} />
    <Rain t={t} />
    {/* puddles */}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0.2,0.015,9.1]}><circleGeometry args={[0.8,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.1} metalness={0.2} transparent opacity={0.45} /></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-1.2,0.015,9.6]}><circleGeometry args={[0.55,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.1} metalness={0.2} transparent opacity={0.35} /></mesh>
    {/* bus stop light */}
    <pointLight position={[0,2.0,8.0]} intensity={c.name==='storm'?0.6:2.2} distance={7} color="#b9d8ff" />
    <spotLight position={[0,2.4,8.2]} angle={0.9} penumbra={0.8} intensity={c.name==='storm'?0.8:2.5} distance={8} color="#cfe6ff" />
    {/* thunder flicker */}
    {c.name==='storm' && <pointLight position={[0,3.5,9]} intensity={2.5 + Math.sin(t*40)*1.5} distance={12} color="#d6ecff" />}
    <FaceKey n={c.name} cam={cam} i={2.0} side={1} c="#d7e8ff" />
  </>;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f/30;
  const talkKid = t < R.me + 1.5 ? 0.6 : (t > R.refuse && t < R.refuse+2 ? 0.8 : (t > R.stop && t < R.stop+2 ? 1 : (t > R.escape && t < R.escape+3 ? 0.9 : 0.2)));
  const talkLeo = t > R.trigger && t < R.trigger+2 ? 0.9 : (t > R.escalate && t < R.escalate+2 ? 0.8 : 0.1);
  return <>
    {chars.map((c,i)=> <Roblox key={i} c={{...c, talk: c.who==='kid'?talkKid: c.who==='leo'?talkLeo:0}} />)}
  </>;
};
