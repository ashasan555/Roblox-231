// 10 RAIN BENCH WAITING — vernacular Tamil "In this town" horror.
// Rule: Intha oorula, mazha peiyum pothu, bus stop bench-la ukkara koodaadhu.
// All 3D props/models here are self-authored (no external / paid assets): shelter, bench,
// timetable, bin, bus, bus-interior vignette, rain, ripples, and the pro-face-pack wet imprint.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {drawFacePack, facePackReady} from '../../engine/chars/facepack';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {ROOM_P} from './solids';
import {ROBLOX, type Stage} from './stage';
import {TAKES} from './takes';
import {SHOT_REAL as R} from './timeline';
import {cutAt} from './cuts';
import {setupAt} from '../../engine/camera/camera';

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
  return <pointLight position={[s.x + d.x * 1.15, s.y + 0.55, s.z + d.z * 1.15]} intensity={i} distance={5.0} decay={1.6} color={c} />;
};

/** Wet face imprint: Kulla Kadhir's actual pro-face-pack eyes + mouth, dissolved into rainwater on the bench. */
function makeFaceMarkTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 512, 512);
  // puddle silhouette
  const gr = g.createRadialGradient(256, 256, 40, 256, 256, 230);
  gr.addColorStop(0, 'rgba(140,195,245,0.58)'); gr.addColorStop(0.65, 'rgba(90,145,205,0.34)'); gr.addColorStop(1, 'rgba(60,110,170,0)');
  g.fillStyle = gr; g.beginPath(); g.ellipse(256, 256, 205, 190, 0.06, 0, Math.PI * 2); g.fill();
  // face from the pro pack (the exact face Kadhir wears when he leans toward the bench)
  if (facePackReady('cute:shock')) {
    g.save(); g.translate(256, 256); g.scale(1.05, 1.05); g.translate(-256, -256);
    g.globalAlpha = 0.92;
    drawFacePack(g, 'cute:shock', {});
    g.restore();
  } else {
    g.strokeStyle = 'rgba(190,225,255,0.7)'; g.lineWidth = 9;
    g.beginPath(); g.ellipse(256, 250, 92, 112, 0, 0, Math.PI * 2); g.stroke();
  }
  // water tint + ripples + drips so it reads as a wet impression, not a sticker
  g.globalCompositeOperation = 'source-atop';
  g.fillStyle = 'rgba(70,135,205,0.42)'; g.fillRect(0, 0, 512, 512);
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(215,240,255,0.42)'; g.lineWidth = 3;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(256, 256, 120 + i * 34, 112 + i * 30, 0, 0.3, 2.6); g.stroke(); }
  g.strokeStyle = 'rgba(170,215,255,0.45)'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(190, 350); g.lineTo(182, 430); g.moveTo(322, 354); g.lineTo(332, 434); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeSignTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1554a8'; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#dbeaff'; g.lineWidth = 8; g.strokeRect(12, 12, 488, 232);
  g.fillStyle = '#f2f8ff'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center';
  g.fillText('BUS STOP', 256, 104);
  g.font = 'bold 34px sans-serif'; g.fillStyle = '#bfe0ff';
  g.fillText('ROUTE 42  ·  CITY BUS', 256, 176);
  g.fillStyle = '#ffdf6b'; g.font = 'bold 26px sans-serif';
  g.fillText('WET BENCH — DO NOT SIT', 256, 222);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeTimetableTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 256; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8eff5'; g.fillRect(0, 0, 256, 384);
  g.fillStyle = '#1e4e88'; g.fillRect(0, 0, 256, 56);
  g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center';
  g.fillText('TIMINGS', 128, 40);
  g.fillStyle = '#263645'; g.font = 'bold 24px monospace'; g.textAlign = 'left';
  ['06:15  TOWN', '06:50  DEPOT', '07:30  SCHOOL', '08:05  MARKET', '', 'LAST BUS', '09:12  DELAYED'].forEach((s, i) => {
    g.fillStyle = i === 6 ? '#c62828' : '#263645'; g.fillText(s, 20, 96 + i * 38);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const Rain: React.FC<{count?: number; area?: [number,number,number]; t:number; heavy?:boolean}> = ({count=340, area=[9,5,8], t, heavy=false}) => {
  const drops = useMemo(() => Array.from({length:count}, () => [ (Math.random()-0.5)*area[0], Math.random()*area[1], (Math.random()-0.5)*area[2], Math.random() ]), [count, area]);
  const speed = heavy ? 5.4 : 3.4;
  return <group position={[0,2.4,8.6]}>
    {drops.map((d,i)=>{
      const y = ((d[1] - ((t*speed + d[3]*4)%area[1])) + area[1]) % area[1];
      return <mesh key={i} position={[d[0], y-area[1]/2, d[2]]} rotation={[0,0,0.22]}>
        <boxGeometry args={[0.008, heavy?0.24:0.17, 0.008]} />
        <meshBasicMaterial color="#b9d9ff" transparent opacity={heavy?0.5:0.36} />
      </mesh>;
    })}
  </group>;
};

/** Rain splashes / expanding ripples on the wet ground and bench puddle. */
const Ripples: React.FC<{t:number; heavy?:boolean}> = ({t, heavy=false}) => {
  const spots = useMemo(() => Array.from({length:14}, () => [(Math.random()-0.5)*4.2, 8.0 + Math.random()*2.0, Math.random()]), []);
  return <>{spots.map((s,i) => {
    const phase = ((t * (heavy?1.5:1.0) + s[2]) % 1);
    const r = 0.03 + phase * (heavy?0.24:0.16);
    return <mesh key={i} position={[s[0], 0.035, s[1]]} rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[r*0.82, r, 16]} />
      <meshBasicMaterial color="#cde8ff" transparent opacity={(1-phase)*0.38} depthWrite={false} />
    </mesh>;
  })}</>;
};

const BusStop: React.FC<{flicker:number; signTex:THREE.CanvasTexture|null; tableTex:THREE.CanvasTexture|null}> = ({flicker, signTex, tableTex}) => (
  <group position={[0,0,8.3]}>
    {/* wet concrete pad + kerb */}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,0.01,0.2]} receiveShadow><planeGeometry args={[6.2,3.2]} /><meshStandardMaterial color="#4f5b68" roughness={0.28} metalness={0.18} /></mesh>
    <mesh position={[0,0.08,1.55]} castShadow receiveShadow><boxGeometry args={[6.2,0.16,0.24]} /><meshStandardMaterial color="#7c8790" roughness={0.55} /></mesh>
    {/* shelter roof with dripping eaves */}
    <mesh position={[0,2.2,-0.5]} castShadow><boxGeometry args={[4.8,0.12,2.2]} /><meshStandardMaterial color="#354353" roughness={0.45} metalness={0.35} /></mesh>
    <mesh position={[0,2.09,0.62]} castShadow><boxGeometry args={[4.8,0.08,0.14]} /><meshStandardMaterial color="#56677a" roughness={0.35} metalness={0.5} /></mesh>
    {/* glass back + mullions */}
    <mesh position={[0,1.1,-1.45]} castShadow><boxGeometry args={[4.8,2.2,0.10]} /><meshStandardMaterial color="#7fb2d8" transparent opacity={0.22} roughness={0.08} metalness={0.2} /></mesh>
    {[-1.6,0,1.6].map((x,i)=>(<mesh key={i} position={[x,1.1,-1.38]}><boxGeometry args={[0.06,2.2,0.08]} /><meshStandardMaterial color="#5b6a79" metalness={0.6} roughness={0.3} /></mesh>))}
    {/* posts */}
    {[-2.2,2.2].map((x,i)=>(<group key={i}>
      <mesh position={[x,1.1,0.45]} castShadow><boxGeometry args={[0.12,2.2,0.12]} /><meshStandardMaterial color="#677584" roughness={0.35} metalness={0.6} /></mesh>
      <mesh position={[x,0.08,0.45]}><boxGeometry args={[0.22,0.16,0.22]} /><meshStandardMaterial color="#4a5663" metalness={0.5} /></mesh>
    </group>))}
    {/* flickering fluorescent tube */}
    <mesh position={[0,2.06,-0.35]}><boxGeometry args={[1.8,0.05,0.12]} /><meshBasicMaterial color={flicker>0.4?'#e8f6ff':'#496077'} /></mesh>
    {/* route sign pole + sign board */}
    <mesh position={[2.0,1.75,0.93]} castShadow><boxGeometry args={[0.10,1.6,0.10]} /><meshStandardMaterial color="#555d66" metalness={0.6} roughness={0.35} /></mesh>
    <mesh position={[2.0,2.35,0.8]} castShadow><boxGeometry args={[0.92,0.52,0.07]} /><meshStandardMaterial color="#ffffff" map={signTex ?? undefined} roughness={0.35} /></mesh>
    {/* timetable board on shelter wall */}
    <mesh position={[-1.55,1.25,-1.30]}><boxGeometry args={[0.62,0.92,0.04]} /><meshStandardMaterial color="#e8eff5" map={tableTex ?? undefined} roughness={0.45} /></mesh>
    {/* metal bin */}
    <group position={[-2.55,0,0.55]}>
      <mesh position={[0,0.38,0]} castShadow><cylinderGeometry args={[0.22,0.19,0.76,12]} /><meshStandardMaterial color="#526271" metalness={0.55} roughness={0.4} /></mesh>
      <mesh position={[0,0.78,0]}><cylinderGeometry args={[0.24,0.24,0.05,12]} /><meshStandardMaterial color="#384553" metalness={0.6} /></mesh>
    </group>
  </group>
);

const Bench: React.FC<{face?:number; glow?:number; tex: THREE.CanvasTexture | null; t:number}> = ({face=0, glow=0, tex, t}) => (
  <group position={[0,0,8.25]}>
    {/* cast-iron legs + armrests */}
    {[-0.82,0.82].map((x,i)=>(<group key={i}>
      <mesh position={[x,0.25,-0.18]} castShadow><boxGeometry args={[0.09,0.5,0.09]} /><meshStandardMaterial color="#3d4854" metalness={0.65} roughness={0.32} /></mesh>
      <mesh position={[x,0.25,0.18]} castShadow><boxGeometry args={[0.09,0.5,0.09]} /><meshStandardMaterial color="#3d4854" metalness={0.65} roughness={0.32} /></mesh>
      <mesh position={[x,0.70,-0.05]} castShadow><boxGeometry args={[0.07,0.06,0.52]} /><meshStandardMaterial color="#46535f" metalness={0.65} roughness={0.3} /></mesh>
      <mesh position={[x,0.52,-0.05]}><boxGeometry args={[0.07,0.36,0.07]} /><meshStandardMaterial color="#46535f" metalness={0.65} roughness={0.3} /></mesh>
    </group>))}
    {/* wet seat slats + bolt heads */}
    {[-0.18,0,0.18].map((z,i)=>(<group key={i}>
      <mesh position={[0,0.52,z]} castShadow receiveShadow><boxGeometry args={[1.9,0.08,0.16]} /><meshStandardMaterial color="#6b4426" roughness={0.22} metalness={0.12} /></mesh>
      {[-0.78,0.78].map((x,j)=>(<mesh key={j} position={[x,0.568,z]}><cylinderGeometry args={[0.018,0.018,0.01,8]} /><meshStandardMaterial color="#2e3740" metalness={0.8} /></mesh>))}
    </group>))}
    {/* slatted back */}
    {[0.78,0.98,1.18].map((y,i)=>(<mesh key={i} position={[0,y,-0.28]} castShadow><boxGeometry args={[1.9,0.14,0.06]} /><meshStandardMaterial color="#6b4426" roughness={0.24} metalness={0.1} /></mesh>))}
    {/* puddle on the seat with the wet face mark */}
    <mesh position={[0.05,0.574,0]} rotation={[-Math.PI/2,0,0]}>
      <planeGeometry args={[0.95,0.48]} />
      <meshBasicMaterial map={tex ?? undefined} color={tex? '#ffffff':'#8fc0ff'} transparent opacity={0.12 + face*0.85} depthWrite={false} />
    </mesh>
    {/* pulsing water rings at the reveal */}
    {face>0.15 && [0,1,2].map((i)=>{
      const ph = (t*0.8+i/3)%1;
      return <mesh key={i} position={[0.05,0.578,0]} rotation={[-Math.PI/2,0,0]}>
        <ringGeometry args={[0.07+ph*0.18,0.09+ph*0.18,24]} />
        <meshBasicMaterial color="#c8e8ff" transparent opacity={(1-ph)*0.35*face} depthWrite={false} />
      </mesh>;
    })}
    {/* subtle rain splashes on the seat */}
    {[[-0.62,-0.1],[-0.18,0.12],[0.28,-0.06],[0.66,0.1]].map((p,i)=>{
      const ph = (t*1.3 + i*0.37) % 1;
      return <mesh key={i} position={[p[0],0.578,p[1]]} rotation={[-Math.PI/2,0,0]}>
        <ringGeometry args={[0.015+ph*0.055, 0.022+ph*0.055, 14]} />
        <meshBasicMaterial color="#cde8ff" transparent opacity={(1-ph)*0.3} depthWrite={false} />
      </mesh>;
    })}
    {glow>0.01 && <pointLight position={[0,0.8,0.2]} intensity={1.3*glow} distance={2.2} color="#9fd0ff" />}
  </group>
);

/** Self-generated radial glow sprite texture (headlight halos). */
function makeGlowTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,244,190,1)'); gr.addColorStop(0.35, 'rgba(255,230,160,0.55)'); gr.addColorStop(1, 'rgba(255,220,140,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Self-generated destination board texture. */
function makeDestTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = '#14100a'; g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#ffb63d'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center';
  g.fillText('42  CITY', 128, 45);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Self-generated city bus, length along world X, FRONT at -X (direction of travel), door on the shelter (-Z) side.
 *  Headlights: emissive discs + additive glow sprites + volumetric cones + two aimed SpotLights. */
const Bus: React.FC<{x:number; lights?:number; door?:number}> = ({x, lights=1, door=0}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const destTex = useMemo(()=>makeDestTex(), []);
  const dx = door * 0.55;   // sliding door travel
  const spotTarget = useMemo(()=>{ const o = new THREE.Object3D(); o.position.set(-9, 0.1, 0); return o; }, []);
  return (
  <group position={[x,0,12.2]}>
    {/* body, roof, skirt, cream stripe */}
    <mesh position={[0,1.1,0]} castShadow><boxGeometry args={[4.8,1.9,1.8]} /><meshStandardMaterial color="#2b6f47" roughness={0.42} metalness={0.15} /></mesh>
    <mesh position={[0,2.08,0]}><boxGeometry args={[4.84,0.16,1.84]} /><meshStandardMaterial color="#1f5235" roughness={0.5} /></mesh>
    <mesh position={[0,0.32,0]}><boxGeometry args={[4.82,0.4,1.82]} /><meshStandardMaterial color="#22382c" roughness={0.6} /></mesh>
    {[-0.92,0.92].map((z,i)=>(<mesh key={i} position={[0,0.98,z]}><boxGeometry args={[4.82,0.16,0.03]} /><meshStandardMaterial color="#e8e3c8" roughness={0.5} /></mesh>))}
    {/* windshield (front, -X) + wipers + destination board */}
    <mesh position={[-2.41,1.45,0]}><boxGeometry args={[0.04,0.85,1.5]} /><meshStandardMaterial color="#9fc8e8" emissive="#7fb2d8" emissiveIntensity={0.25} transparent opacity={0.7} roughness={0.1} /></mesh>
    {[-0.38,0.38].map((z,i)=>(<mesh key={i} position={[-2.45,1.3,z]} rotation={[i===0?0.5:-0.5,0,0]}><boxGeometry args={[0.02,0.6,0.045]} /><meshStandardMaterial color="#1b2320" /></mesh>))}
    <mesh position={[-2.43,2.02,0]} rotation={[0,-Math.PI/2,0]}><planeGeometry args={[1.15,0.3]} /><meshBasicMaterial map={destTex ?? undefined} color={destTex? '#ffffff':'#ffb63d'} /></mesh>
    {/* warm-lit side windows + mullions (both sides) */}
    {[-0.92,0.92].map((z,i)=>(<group key={i}>
      <mesh position={[0.25,1.48,z]}><boxGeometry args={[3.4,0.68,0.03]} /><meshStandardMaterial color="#ffd9a0" emissive="#ffbf78" emissiveIntensity={0.5} transparent opacity={0.55} roughness={0.15} /></mesh>
      {[-1.2,-0.25,0.7,1.65].map((wx,j)=>(<mesh key={j} position={[wx,1.48,z*1.02]}><boxGeometry args={[0.06,0.7,0.04]} /><meshStandardMaterial color="#1c2a22" /></mesh>))}
    </group>))}
    {/* folding door (shelter side, near front) + step */}
    <mesh position={[-1.7+dx,0.95,-0.92]}><boxGeometry args={[0.9,1.6,0.05]} /><meshStandardMaterial color="#1c2a22" roughness={0.5} /></mesh>
    <mesh position={[-1.7+dx,1.15,-0.95]}><boxGeometry args={[0.72,1.1,0.03]} /><meshStandardMaterial color="#b9ddff" emissive="#8fc7ff" emissiveIntensity={0.3} transparent opacity={0.45} roughness={0.1} /></mesh>
    <mesh position={[-1.7,0.18,-1.02]}><boxGeometry args={[0.9,0.12,0.3]} /><meshStandardMaterial color="#39434d" roughness={0.6} /></mesh>
    {/* mirrors + bumpers */}
    {[-0.98,0.98].map((z,i)=>(<mesh key={i} position={[-2.5,1.62,z]}><boxGeometry args={[0.05,0.24,0.16]} /><meshStandardMaterial color="#15181a" roughness={0.4} /></mesh>))}
    <mesh position={[-2.46,0.42,0]}><boxGeometry args={[0.14,0.28,1.7]} /><meshStandardMaterial color="#23282c" roughness={0.55} /></mesh>
    <mesh position={[2.46,0.42,0]}><boxGeometry args={[0.14,0.28,1.7]} /><meshStandardMaterial color="#23282c" roughness={0.55} /></mesh>
    {/* headlights: disc + rim + glow sprite + light cone, per lamp */}
    {[-0.56,0.56].map((z,i)=>(<group key={i}>
      <mesh position={[-2.44,0.78,z]} rotation={[0,-Math.PI/2,0]}><circleGeometry args={[0.155,20]} /><meshBasicMaterial color="#fff3b0" transparent opacity={Math.max(0.12, lights)} /></mesh>
      <mesh position={[-2.44,0.78,z]} rotation={[0,-Math.PI/2,0]}><torusGeometry args={[0.17,0.025,8,20]} /><meshStandardMaterial color="#2c3438" metalness={0.6} roughness={0.35} /></mesh>
      <mesh position={[-2.62,0.78,z]} rotation={[0,-Math.PI/2,0]}><planeGeometry args={[1.0,1.0]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffe9a8" transparent opacity={0.75*lights} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <mesh position={[-4.18,0.56,z]} rotation={[0,0,-Math.PI/2+0.13]}><coneGeometry args={[0.62,3.4,20,1,true]} /><meshBasicMaterial color="#ffedb5" transparent opacity={0.10*lights} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </group>))}
    {/* tail lights */}
    {[-0.6,0.6].map((z,i)=>(<mesh key={i} position={[2.42,0.8,z]}><boxGeometry args={[0.04,0.18,0.3]} /><meshBasicMaterial color="#ff4a3d" transparent opacity={0.85} /></mesh>))}
    {/* wheels + hubs */}
    {[-1.55,1.55].map((wx,i)=>[-0.85,0.85].map((wz,j)=>(<group key={`${i}${j}`} position={[wx,0.34,wz]}>
      <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[0.34,0.34,0.2,16]} /><meshStandardMaterial color="#1a1f22" roughness={0.8} /></mesh>
      <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[0.15,0.15,0.22,12]} /><meshStandardMaterial color="#8b959c" metalness={0.6} roughness={0.4} /></mesh>
    </group>)))}
    {/* aimed headlight beams */}
    {lights > 0.05 && <>
      <primitive object={spotTarget} />
      {[-0.56,0.56].map((z,i)=>(<spotLight key={i} position={[-2.5,0.8,z]} target={spotTarget} angle={0.48} penumbra={0.9} intensity={30*lights} distance={20} decay={1.3} color="#ffedb5" />))}
    </>}
  </group>
  );
};

/** Self-authored bus-seat vignette for the callback beat (Krishnan + Kadhir safely inside). */
/** Foggy bus-window glass: frosted pane with clear rain streaks running down. */
function makeFogTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 512; c.height = 320;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(256, 150, 60, 256, 160, 340);
  gr.addColorStop(0, 'rgba(175,208,235,0.30)'); gr.addColorStop(0.7, 'rgba(165,200,230,0.55)'); gr.addColorStop(1, 'rgba(155,195,228,0.72)');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 320);
  g.globalCompositeOperation = 'destination-out';
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 26; i++) {
    const x = 20 + rnd() * 472, len = 70 + rnd() * 220, w = 2.5 + rnd() * 4;
    g.strokeStyle = 'rgba(0,0,0,0.85)'; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, -5);
    g.bezierCurveTo(x + (rnd() - 0.5) * 8, len * 0.4, x + (rnd() - 0.5) * 8, len * 0.7, x + (rnd() - 0.5) * 5, len);
    g.stroke();
    g.beginPath(); g.arc(x, len, w * 0.9, 0, Math.PI * 2); g.fillStyle = 'rgba(0,0,0,0.85)'; g.fill();
  }
  g.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Bus interior vignette: seats + headrests, foggy streaked window, dimmable ceiling strip light, grab poles.
 *  hideBack: during the twist POV the seat back is dropped so the camera sees bench through the glass. */
const BusInterior: React.FC<{dim?:number; hideBack?:boolean}> = ({dim=1, hideBack=false}) => {
  const fogTex = useMemo(()=>makeFogTex(), []);
  return (
  <group position={[0,0,9.0]}>
    {/* seat cushion + backrest + headrests */}
    <mesh position={[0,0.46,-0.05]} castShadow><boxGeometry args={[2.1,0.14,0.68]} /><meshStandardMaterial color="#264a78" roughness={0.85} /></mesh>
    {!hideBack && <mesh position={[0,0.9,-0.42]} castShadow><boxGeometry args={[2.1,0.86,0.12]} /><meshStandardMaterial color="#1f3f68" roughness={0.85} /></mesh>}
    {!hideBack && [-0.45,0.45].map((x,i)=>(<mesh key={i} position={[x,1.4,-0.42]}><boxGeometry args={[0.42,0.24,0.14]} /><meshStandardMaterial color="#2b5284" roughness={0.85} /></mesh>))}
    {/* foggy rain-streaked window glass behind the seats */}
    <mesh position={[0,1.18,-0.55]}><planeGeometry args={[2.3,1.5]} /><meshBasicMaterial map={fogTex ?? undefined} color="#cfe2f2" transparent opacity={0.9} depthWrite={false} /></mesh>
    <mesh position={[0,1.75,-0.46]}><boxGeometry args={[2.3,0.08,0.08]} /><meshStandardMaterial color="#8c9aa8" metalness={0.7} /></mesh>
    {[-1.15,1.15].map((x,i)=>(<mesh key={i} position={[x,1.35,-0.44]}><boxGeometry args={[0.08,1.0,0.08]} /><meshStandardMaterial color="#8c9aa8" metalness={0.7} /></mesh>))}
    {/* dimmable ceiling strip light */}
    <mesh position={[0,2.14,0.1]}><boxGeometry args={[1.6,0.04,0.16]} /><meshBasicMaterial color={dim>0.4?'#ffd9a0':'#7a6c52'} /></mesh>
    <pointLight position={[0,1.95,0.25]} intensity={2.2*dim} distance={4.5} decay={1.8} color="#ffd9a0" />
    {/* grab poles */}
    {[-1.25,1.25].map((x,i)=>(<mesh key={i} position={[x,1.05,0.35]}><cylinderGeometry args={[0.035,0.035,2.1,10]} /><meshStandardMaterial color="#b6c3d0" metalness={0.85} roughness={0.2} /></mesh>))}
    <mesh position={[0,2.08,0.35]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[0.03,0.03,2.55,10]} /><meshStandardMaterial color="#b6c3d0" metalness={0.85} roughness={0.2} /></mesh>
  </group>
  );
};

export const SetBefore: React.FC<P> = ({f, cam, tod}) => {
  const t = f/30;
  const c = cutAt(t);
  const interior = ['inside','twist','callback'].includes(c.name);
  // Face mark stays hidden until the twist: hook 0, price faint 0.18, twist ramps to full glow.
  const face = c.name==='twist' ? Math.min(1, Math.max(0,(c.u-0.12)/0.45)) : (c.name==='callback' ? 0.9 : (c.name==='inside' ? 0.55 : (c.name==='price' ? 0.18 : 0)));
  const busX = c.name==='bus_arrive' ? THREE.MathUtils.lerp(6, -3.2, Math.min(1, c.u*1.15)) : (interior ? -3.2 : 8);
  const du = Math.min(1, Math.max(0, (c.u-0.55)/0.25));
  const door = c.name==='bus_arrive' ? du*du*(3-2*du) : 0;
  const dim = c.name==='callback' ? 1-0.55*c.u : 1;
  const flicker = (c.name==='reach' && c.u>0.5) ? (Math.sin(t*47)>0.1 ? 1 : 0.05) : (Math.sin(t*9)>0.97 ? 0.2 : 1);
  const faceTex = useMemo(()=>makeFaceMarkTex(), []);
  const signTex = useMemo(()=>makeSignTex(), []);
  const tableTex = useMemo(()=>makeTimetableTex(), []);
  const heavy = c.name==='reach' || c.name==='bus_arrive' || c.name==='twist';
  return <>
    <Suburb />
    <BusStop flicker={flicker} signTex={signTex} tableTex={tableTex} />
    {interior ? <BusInterior dim={dim} hideBack={c.name==='twist'} /> : null}
    <Bench face={face} glow={c.name==='twist' ? face : (c.name==='callback' ? 0.5*face : 0)} tex={faceTex} t={t} />
    <Bus x={busX} lights={['bus_arrive','inside','twist','callback'].includes(c.name)?1:0.25} door={door} />
    <Rain t={t} heavy={heavy} />
    <Ripples t={t} heavy={heavy} />
    {/* puddles on the wet road */}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0.2,0.015,9.1]}><circleGeometry args={[0.8,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.48} /></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-1.2,0.015,9.6]}><circleGeometry args={[0.55,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.38} /></mesh>
    {/* shelter light (kept moderate: no blown-out hotspots on sign/bench back) */}
    <pointLight position={[0,2.0,8.0]} intensity={c.name==='twist' ? 0.9 : 2.8} distance={7} color="#b9d8ff" />
    <spotLight position={[0,2.4,8.2]} angle={0.9} penumbra={0.8} intensity={c.name==='twist' ? 1.0 : 2.6} distance={8} color="#cfe6ff" />
    {(c.name==='reach' && c.u>0.5) && <pointLight position={[0,3.5,9]} intensity={2.2 + Math.sin(t*40)*1.2} distance={12} color="#d6ecff" />}
    <FaceKey n={setupAt(t).shot} cam={cam} i={3.0} side={1} c="#d7e8ff" />
  </>;
};

/** Characters speak only on their own quoted words, driven by the real voice loudness (MOUTH).
 *  Windows are beat fractions (u) so they follow any voice's per-beat durations. */
const talkAt = (who: string, t: number) => {
  const m = MOUTH[Math.round(t*30)] ?? 0;
  if (m <= 0.02) return 0;
  const cc = cutAt(t);
  const win = (name: string, a: number, b: number) => cc.name === name && cc.u >= a && cc.u <= b ? m : 0;
  if (who === 'kid') return Math.max(
    win('tired', 0, 0.3), win('reach', 0.58, 0.9),
    win('bus_arrive', 0.62, 0.95), win('inside', 0.5, 1), win('callback', 0, 0.85));
  if (who === 'leo') return win('reach', 0.12, 0.5);
  return 0;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f/30;
  return <>
    {chars.map((c,i)=> <Roblox key={i} c={{...c, talk: talkAt(c.who, t)}} />)}
  </>;
};
