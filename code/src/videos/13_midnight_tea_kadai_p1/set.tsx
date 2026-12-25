// 10 RAIN BENCH WAITING — vernacular Tamil "In this town" horror.
// Rule: Intha oorula, mazha peiyum pothu, bus stop bench-la ukkara koodaadhu.
// All 3D props/models here are self-authored (no external / paid assets): shelter, bench,
// timetable, bin, bus, bus-interior vignette, rain, ripples, and the pro-face-pack wet imprint.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {drawFacePack, facePackReady} from '../../engine/chars/facepack';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {ROOM_P} from './solids';
import {ROBLOX, GATE_SCENE_T, type Stage} from './stage';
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
  g.fillText('TEA KADAI', 256, 104);
  g.font = 'bold 34px sans-serif'; g.fillStyle = '#bfe0ff';
  g.fillText('OPEN ALL NIGHT', 256, 176);
  g.fillStyle = '#ffdf6b'; g.font = 'bold 26px sans-serif';
  g.fillText('HOT GINGER TEA — 20', 256, 222);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeTimetableTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 256; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8eff5'; g.fillRect(0, 0, 256, 384);
  g.fillStyle = '#1e4e88'; g.fillRect(0, 0, 256, 56);
  g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center';
  g.fillText('MENU', 128, 40);
  g.fillStyle = '#263645'; g.font = 'bold 24px monospace'; g.textAlign = 'left';
  ['MASALA TEA   20', 'GINGER TEA   20', 'BLACK TEA    15', 'BONDA        30', '', 'OPEN ALL NIGHT', 'EST. 1998'].forEach((s, i) => {
    g.fillStyle = i === 6 ? '#c62828' : '#263645'; g.fillText(s, 20, 96 + i * 38);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const Rain: React.FC<{count?: number; area?: [number,number,number]; t:number; heavy?:boolean; cx?:number}> = ({count=340, area=[9,5,8], t, heavy=false, cx=0}) => {
  const drops = useMemo(() => Array.from({length:count}, () => [ (Math.random()-0.5)*area[0], Math.random()*area[1], (Math.random()-0.5)*area[2], Math.random() ]), [count, area]);
  const speed = heavy ? 5.4 : 3.4;
  return <group position={[cx,2.4,8.6]}>
    {drops.map((d,i)=>{
      const y = ((d[1] - ((t*speed + d[3]*4)%area[1])) + area[1]) % area[1];
      // col_rain_awning killer volume: drops inside the tin-awning footprint terminate
      const wx = cx + d[0], wz = 8.6 + d[2];
      if (wx > -2.4 && wx < 2.4 && wz > 6.7 && wz < 9.1) return null;
      return <mesh key={i} position={[d[0], y-area[1]/2, d[2]]} rotation={[0,0,0.22]}>
        <boxGeometry args={[0.004, heavy?0.20:0.13, 0.004]} />
        <meshBasicMaterial color="#b9d9ff" transparent opacity={heavy?0.36:0.24} />
      </mesh>;
    })}
  </group>;
};

/** Rain splashes / expanding ripples on the wet ground and bench puddle. */
const Ripples: React.FC<{t:number; heavy?:boolean; cx?:number}> = ({t, heavy=false, cx=0}) => {
  const spots = useMemo(() => Array.from({length:14}, () => [(Math.random()-0.5)*5.2, 8.0 + Math.random()*2.0, Math.random()]), []);
  return <>{spots.map((s,i) => {
    const phase = ((t * (heavy?1.5:1.0) + s[2]) % 1);
    const r = 0.03 + phase * (heavy?0.24:0.16);
    return <mesh key={i} position={[cx + s[0], 0.035, s[1]]} rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[r*0.82, r, 16]} />
      <meshBasicMaterial color="#cde8ff" transparent opacity={(1-phase)*0.38} depthWrite={false} />
    </mesh>;
  })}</>;
};

/** Midnight tea stall: tin-roof shelter (reused frame), hanging tungsten bulb, marble counter,
 *  brass boiler with steam, tea glasses, stretched pour ribbon. All self-generated. */
/** Stage-1 asset fx_tea_pour: curved quadratic-Bezier ribbon (tumbler mouth -> glass lip) + splash droplets. */
const PourRibbon: React.FC<{amt:number}> = ({amt}) => {
  const geo = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.03, 1.54, 1.32),
      new THREE.Vector3(0.03, 1.27, 1.34),
      new THREE.Vector3(-0.25, 1.27, 1.35));
    return new THREE.TubeGeometry(curve, 20, 0.011, 8, false);
  }, []);
  return <group>
    <mesh geometry={geo}><meshBasicMaterial color="#e09a35" transparent opacity={0.85*amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    {[0,1,2,3].map((i)=>{ const a=i/4*Math.PI*2; return <mesh key={i} position={[-0.25+Math.cos(a)*0.05, 1.30, 1.35+Math.sin(a)*0.05]}><sphereGeometry args={[0.014,8,6]} /><meshBasicMaterial color="#f0b95e" transparent opacity={0.8*amt} depthWrite={false} /></mesh>; })}
  </group>;
};

const TeaStall: React.FC<{flicker:number; signTex:THREE.CanvasTexture|null; menuTex:THREE.CanvasTexture|null; t:number; pourAmt:number; flameAmt:number; shadowAmt:number}> = ({flicker, signTex, menuTex, t, pourAmt, flameAmt, shadowAmt}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const steamSeeds = useMemo(()=>Array.from({length:12}, (_,i)=>[(Math.sin(i*12.9898)*43758.5453)%1, (i*0.37)%1]), []);
  const glassSteam = useMemo(()=>Array.from({length:6}, (_,i)=>[((i*0.53)%1), (i*0.41)%1]), []);
  return (
  <group position={[0,0,8.3]}>
    {/* wet concrete pad + kerb */}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,0.01,0.2]} receiveShadow><planeGeometry args={[6.2,3.2]} /><meshStandardMaterial color="#4f5b68" roughness={0.28} metalness={0.18} /></mesh>
    <mesh position={[0,0.08,1.55]} castShadow receiveShadow><boxGeometry args={[6.2,0.16,0.24]} /><meshStandardMaterial color="#7c8790" roughness={0.55} /></mesh>
    {/* tin roof + eave drip streaks */}
    <mesh position={[0,2.2,-0.5]} castShadow><boxGeometry args={[4.8,0.12,2.2]} /><meshStandardMaterial color="#46586a" roughness={0.38} metalness={0.55} /></mesh>
    <mesh position={[0,2.09,0.62]} castShadow><boxGeometry args={[4.8,0.08,0.14]} /><meshStandardMaterial color="#5b6d80" roughness={0.3} metalness={0.55} /></mesh>
    {[-2.0,-1.2,-0.4,0.4,1.2,2.0].map((x,i)=>(<mesh key={i} position={[x,1.92,0.62]}><boxGeometry args={[0.014,0.3,0.014]} /><meshBasicMaterial color="#b9d9ff" transparent opacity={0.55} /></mesh>))}
    {/* dark back wall + mullions (v1 audit: translucent glass showed the bright suburb house through the stall) */}
    <mesh position={[0,1.1,-1.45]} castShadow><boxGeometry args={[4.8,2.2,0.10]} /><meshStandardMaterial color="#26332f" transparent opacity={0.92} roughness={0.65} metalness={0.05} /></mesh>
    {[-1.6,0,1.6].map((x,i)=>(<mesh key={i} position={[x,1.1,-1.38]}><boxGeometry args={[0.06,2.2,0.08]} /><meshStandardMaterial color="#5b6a79" metalness={0.6} roughness={0.3} /></mesh>))}
    {/* posts */}
    {[-2.2,2.2].map((x,i)=>(<group key={i}>
      <mesh position={[x,1.1,0.45]} castShadow><boxGeometry args={[0.12,2.2,0.12]} /><meshStandardMaterial color="#677584" roughness={0.35} metalness={0.6} /></mesh>
      <mesh position={[x,0.08,0.45]}><boxGeometry args={[0.22,0.16,0.22]} /><meshStandardMaterial color="#4a5663" metalness={0.5} /></mesh>
    </group>))}
    {/* hanging brass/glass tea-stall lantern swaying gently on cord (worldTimeScale bound via fxT) */}
    <group position={[0,2.2,0.55]} rotation={[0,0,Math.sin(t*0.85)*0.0435]}>
      <mesh position={[0,-0.12,0]}><cylinderGeometry args={[0.012,0.012,0.24,6]} /><meshStandardMaterial color="#2c2c2c" /></mesh>
      <mesh position={[0,-0.25,0]}><coneGeometry args={[0.13,0.07,8]} /><meshStandardMaterial color="#2c333a" metalness={0.75} roughness={0.35} /></mesh>
      <mesh position={[0,-0.34,0]}><cylinderGeometry args={[0.07,0.06,0.14,10]} /><meshStandardMaterial color="#ffca7a" emissive="#ffa83d" emissiveIntensity={flicker>0.4?1.6:0.25} roughness={0.2} transparent opacity={0.92} /></mesh>
      <mesh position={[0,-0.42,0]}><cylinderGeometry args={[0.075,0.06,0.02,10]} /><meshStandardMaterial color="#2c333a" metalness={0.75} /></mesh>
      <mesh position={[0,-0.34,0.02]}><planeGeometry args={[0.52,0.52]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffca7a" transparent opacity={0.48*flicker} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
    {/* tea sign pole + board */}
    <mesh position={[2.0,1.75,0.93]} castShadow><boxGeometry args={[0.10,1.6,0.10]} /><meshStandardMaterial color="#555d66" metalness={0.6} roughness={0.35} /></mesh>
    <mesh position={[2.0,2.35,0.8]} castShadow><boxGeometry args={[0.92,0.52,0.07]} /><meshStandardMaterial color="#ffffff" map={signTex ?? undefined} roughness={0.35} /></mesh>
    {/* menu board on the back wall */}
    <mesh position={[-1.55,1.25,-1.30]}><boxGeometry args={[0.62,0.92,0.04]} /><meshStandardMaterial color="#e8eff5" map={menuTex ?? undefined} roughness={0.45} /></mesh>
    {/* marble-topped counter */}
    <mesh position={[0,0.51,1.25]} castShadow receiveShadow><boxGeometry args={[3.2,1.02,0.65]} /><meshStandardMaterial color="#5a3d26" roughness={0.7} /></mesh>
    <mesh position={[0,1.05,1.25]} castShadow receiveShadow><boxGeometry args={[3.3,0.06,0.72]} /><meshStandardMaterial color="#cfd4d8" roughness={0.25} metalness={0.15} /></mesh>
    {/* brass boiler on the counter (right) */}
    <group position={[0.9,1.08,1.25]}>
      <mesh position={[0,0.04,0]}><cylinderGeometry args={[0.28,0.3,0.08,18]} /><meshStandardMaterial color="#3a3f45" metalness={0.7} roughness={0.45} /></mesh>
      <mesh position={[0,0.32,0]} castShadow><cylinderGeometry args={[0.26,0.28,0.48,20]} /><meshStandardMaterial color="#b08d4f" metalness={0.85} roughness={0.35} /></mesh>
      <mesh position={[0,0.62,0]}><cylinderGeometry args={[0.17,0.24,0.12,20]} /><meshStandardMaterial color="#a07f45" metalness={0.85} roughness={0.35} /></mesh>
      <mesh position={[0,0.78,0]}><cylinderGeometry args={[0.05,0.06,0.22,10]} /><meshStandardMaterial color="#8f713c" metalness={0.85} roughness={0.4} /></mesh>
      <mesh position={[0,0.7,0]}><sphereGeometry args={[0.045,10,8]} /><meshStandardMaterial color="#2c2c2c" roughness={0.5} /></mesh>
    </group>
    {/* steam plumes: boiler + main glass */}
    {steamSeeds.map((s,i)=>{
      const ph = (t*0.35 + s[1]) % 1;
      return <mesh key={'b'+i} position={[0.9 + s[0]*0.16 + Math.sin(t*1.3+i)*0.03, 1.95 + ph*0.75, 1.25]}>
        <sphereGeometry args={[0.04 + ph*0.08, 10, 8]} />
        <meshBasicMaterial color="#e8f2fa" transparent opacity={(1-ph)*0.10} depthWrite={false} />
      </mesh>;
    })}
    {glassSteam.map((s,i)=>{
      const ph = (t*0.3 + s[1]) % 1;
      return <mesh key={'g'+i} position={[-0.25 + s[0]*0.08, 1.32 + ph*0.4, 1.35]}>
        <sphereGeometry args={[0.025 + ph*0.04, 10, 8]} />
        <meshBasicMaterial color="#e8f2fa" transparent opacity={(1-ph)*0.09} depthWrite={false} />
      </mesh>;
    })}
    {/* row of tea glasses + the hero glass with raindrops on its lip */}
    {[-1.25,-1.02,-0.79].map((x,i)=>(<group key={i} position={[x,1.08,1.32]}>
      <mesh position={[0,0.065,0]}><cylinderGeometry args={[0.05,0.042,0.13,12]} /><meshStandardMaterial color="#cfe8ff" transparent opacity={0.35} roughness={0.1} /></mesh>
      <mesh position={[0,0.09,0]}><cylinderGeometry args={[0.042,0.042,0.02,12]} /><meshStandardMaterial color="#b46a1e" emissive="#7a3c08" emissiveIntensity={0.35} /></mesh>
    </group>))}
    <group position={[-0.25,1.08,1.35]}>
      <mesh position={[0,0.08,0]}><cylinderGeometry args={[0.06,0.05,0.16,14]} /><meshStandardMaterial color="#cfe8ff" transparent opacity={0.3} roughness={0.1} /></mesh>
      <mesh position={[0,0.07,0]}><cylinderGeometry args={[0.052,0.052,0.11,14]} /><meshStandardMaterial color="#b46a1e" emissive="#7a3c08" emissiveIntensity={0.4} /></mesh>
      {[0,1,2,3,4].map((i)=>{ const a = i/5*Math.PI*2; return <mesh key={i} position={[Math.cos(a)*0.06,0.165,Math.sin(a)*0.06]}><sphereGeometry args={[0.012,8,6]} /><meshBasicMaterial color="#d8ecff" transparent opacity={0.9} /></mesh>; })}
    </group>
    {/* steel tumbler: rests on the counter, lifts+tilts into the pour (v1 audit: it floated in front of his face all beats,
        and the ribbon leaned away from the glass). Ribbon now runs tumbler mouth -> hero glass lip. */}
    <group position={[0.28-0.26*pourAmt, 1.16+0.34*pourAmt, 1.32]} rotation={[0,0,0.85*pourAmt]}>
      <mesh><cylinderGeometry args={[0.055,0.062,0.15,14]} /><meshStandardMaterial color="#c8ccd0" metalness={0.9} roughness={0.25} /></mesh>
    </group>
    {pourAmt>0.02 && <PourRibbon amt={pourAmt} />}
    {/* kerosene stove + steaming steel tea kettle on the counter-left */}
    <group position={[-1.35,1.08,1.25]}>
      {/* brass stove tank + grate */}
      <mesh position={[0,0.05,0]} castShadow><cylinderGeometry args={[0.17,0.19,0.10,16]} /><meshStandardMaterial color="#80652b" metalness={0.8} roughness={0.38} /></mesh>
      <mesh position={[0,0.125,0]}><cylinderGeometry args={[0.12,0.13,0.05,14]} /><meshStandardMaterial color="#3c4248" metalness={0.75} roughness={0.45} /></mesh>
      {/* blue gas burner ring + orange flame tips */}
      <mesh position={[0,0.155,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[0.06,0.095,16]} /><meshBasicMaterial color="#4bb8ff" transparent opacity={0.9*flameAmt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <mesh position={[0,0.175,0]} scale={[1,Math.max(0.05,flameAmt),1]}><cylinderGeometry args={[0.085,0.095,0.035,14,1,true]} /><meshBasicMaterial color="#ff9233" transparent opacity={0.85*flameAmt} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      {/* brushed aluminium/brass Indian tea kettle */}
      <mesh position={[0,0.245,0]} castShadow><cylinderGeometry args={[0.125,0.145,0.17,18]} /><meshStandardMaterial color="#bcc4cc" metalness={0.85} roughness={0.28} /></mesh>
      <mesh position={[0,0.34,0]}><cylinderGeometry args={[0.088,0.125,0.03,18]} /><meshStandardMaterial color="#cfd6de" metalness={0.85} roughness={0.26} /></mesh>
      <mesh position={[0,0.365,0]}><cylinderGeometry args={[0.075,0.092,0.025,18]} /><meshStandardMaterial color="#b0b8c0" metalness={0.85} roughness={0.3} /></mesh>
      <mesh position={[0,0.39,0]}><sphereGeometry args={[0.022,10,8]} /><meshStandardMaterial color="#1f2226" roughness={0.6} /></mesh>
      {/* angled spout (+x/+y) */}
      <mesh position={[0.135,0.275,0]} rotation={[0,0,-0.82]}><cylinderGeometry args={[0.015,0.028,0.14,12]} /><meshStandardMaterial color="#b6bec6" metalness={0.85} roughness={0.28} /></mesh>
      {/* side handle (-x) */}
      <mesh position={[-0.145,0.26,0]} rotation={[0,0,Math.PI/2]}><torusGeometry args={[0.055,0.012,8,16,Math.PI*1.15]} /><meshStandardMaterial color="#24272c" roughness={0.65} /></mesh>
      {/* hot steam puffs rising from kettle spout */}
      {glassSteam.map((s,i)=>{
        const ph = (t*0.42 + s[1]) % 1;
        return <mesh key={'ks'+i} position={[0.20 + s[0]*0.04 + Math.sin(t*2.1+i)*0.02, 0.34 + ph*0.36, Math.cos(t*1.7+i)*0.02]}>
          <sphereGeometry args={[0.018 + ph*0.038, 8, 6]} />
          <meshBasicMaterial color="#e8f3ff" transparent opacity={(1-ph)*0.22*flameAmt} depthWrite={false} />
        </mesh>;
      })}
    </group>
    <group position={[-1.02,1.08,1.32]}>
      <mesh position={[0,0.07,0]}><cylinderGeometry args={[0.055,0.062,0.14,14]} /><meshStandardMaterial color="#c8ccd0" metalness={0.9} roughness={0.25} /></mesh>
    </group>
    <mesh position={[-0.88,1.095,1.28]} rotation={[0,0.5,0]}><boxGeometry args={[0.16,0.008,0.025]} /><meshStandardMaterial color="#d8b25e" metalness={0.9} roughness={0.3} /></mesh>
    {/* tall wall shadow (shadow beat reveal): warm halo wash on the wall so the black silhouette reads against it */}
    {shadowAmt>0.01 && <mesh position={[1.55,1.30,-1.385]}><planeGeometry args={[1.7,2.6]} /><meshBasicMaterial color="#6b4d26" transparent opacity={0.8*shadowAmt} depthWrite={false} /></mesh>}
    {shadowAmt>0.01 && <group position={[1.55,0,-1.36]}>
      <mesh position={[0,2.08,0]}><circleGeometry args={[0.30,20]} /><meshBasicMaterial color="#04060c" transparent opacity={0.95*shadowAmt} depthWrite={false} /></mesh>
      <mesh position={[0,1.08,0]}><boxGeometry args={[0.60,1.90,0.02]} /><meshBasicMaterial color="#04060c" transparent opacity={0.92*shadowAmt} depthWrite={false} /></mesh>
      <mesh position={[-0.44,1.18,0]} rotation={[0,0,0.18]}><boxGeometry args={[0.16,1.45,0.02]} /><meshBasicMaterial color="#04060c" transparent opacity={0.92*shadowAmt} depthWrite={false} /></mesh>
      <mesh position={[0.44,1.18,0]} rotation={[0,0,-0.18]}><boxGeometry args={[0.16,1.45,0.02]} /><meshBasicMaterial color="#04060c" transparent opacity={0.92*shadowAmt} depthWrite={false} /></mesh>
    </group>}
    {/* rain splash rings on the marble counter */}
    {[[-0.9,1.15],[-0.1,1.45],[0.55,1.1]].map((p,i)=>{
      const ph = (t*1.6 + i*0.41) % 1;
      return <mesh key={i} position={[p[0],1.085,p[1]]} rotation={[-Math.PI/2,0,0]}>
        <ringGeometry args={[0.015+ph*0.05, 0.022+ph*0.05, 14]} />
        <meshBasicMaterial color="#d8ecff" transparent opacity={(1-ph)*0.35} depthWrite={false} />
      </mesh>;
    })}
    {/* metal bin */}
    <group position={[2.5,0,0.55]}>
      <mesh position={[0,0.38,0]} castShadow><cylinderGeometry args={[0.22,0.19,0.76,12]} /><meshStandardMaterial color="#526271" metalness={0.55} roughness={0.4} /></mesh>
      <mesh position={[0,0.78,0]}><cylinderGeometry args={[0.24,0.24,0.05,12]} /><meshStandardMaterial color="#384553" metalness={0.6} /></mesh>
    </group>
  </group>
  );
};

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

/** sky_3am_navy: procedural vertical gradient dome (#050814 zenith -> #081024 mid -> #0B132B horizon). No sun, no day blue, no clouds. */
const SkyDome: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(38, 24, 16);
    const pos = g.getAttribute('position');
    const cols: number[] = [];
    const top = new THREE.Color('#050814'), mid = new THREE.Color('#081024'), hor = new THREE.Color('#0B132B');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 38; // -1..1
      if (y > 0.15) tmp.copy(mid).lerp(top, Math.min(1, (y - 0.15) / 0.7));
      else tmp.copy(hor).lerp(mid, Math.min(1, Math.max(0, (y + 0.25) / 0.4)));
      cols.push(tmp.r, tmp.g, tmp.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    return g;
  }, []);
  return <mesh geometry={geo} renderOrder={2}><meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} depthWrite={true} /></mesh>;
};

/** Location 2 (env_forest_gate at x=-6..-16): 100% isolated forest outskirts — tall dark trees, mud trail, rusted gate at x=-13.5, zero tea stall! */
const ForestZone: React.FC<{keyGone:boolean; t:number}> = ({keyGone, t}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const TREES: [number,number,number,number][] = [ // flanking forest lane cleanly outside sprint path z=7.5..13.5
    [-6.2,6.4,9.5,0.06],[-8.4,6.2,11.0,-0.05],[-10.6,6.5,9.0,0.08],[-12.8,6.2,10.5,-0.06],[-15.0,6.6,9.5,0.07],
    [-6.4,14.8,9.5,-0.06],[-8.8,15.2,11.0,0.05],[-11.4,14.8,9.5,-0.08],[-14.2,15.0,10.5,0.06],[-16.0,15.5,9.0,-0.05]];
  const FERNS: [number,number][] = [[-7.0,7.8],[-9.5,7.9],[-12.0,7.8],[-14.4,8.0],[-7.2,12.0],[-9.8,12.2],[-12.4,11.8],[-14.5,12.1]];
  const lf = Math.sin(t*13.7)>-0.35 ? 1 : 0.35;
  return <group>
    {/* muddy dark forest road & mist curtain */}
    <mesh rotation={[-Math.PI/2,0,0]} position={[-10.5,0.008,9.9]} receiveShadow><planeGeometry args={[18,16]} /><meshStandardMaterial color="#161412" roughness={0.42} metalness={0.08} /></mesh>
    {/* twisted trees */}
    {TREES.map((tr,i)=>(
      <group key={i} position={[tr[0],0,tr[1]]} rotation={[0,i*1.3,tr[3]]}>
        <mesh position={[0,tr[2]/2,0]} castShadow><cylinderGeometry args={[0.10,0.22,tr[2],8]} /><meshStandardMaterial color="#17110d" roughness={0.95} /></mesh>
        <mesh position={[0.5,tr[2]*0.72,0]} rotation={[0,0,-0.7]}><cylinderGeometry args={[0.04,0.07,1.8,7]} /><meshStandardMaterial color="#17110d" roughness={0.95} /></mesh>
        <mesh position={[-0.45,tr[2]*0.8,0.2]} rotation={[0,0.6,0.75]}><cylinderGeometry args={[0.035,0.06,1.5,7]} /><meshStandardMaterial color="#17110d" roughness={0.95} /></mesh>
        <mesh position={[0,tr[2]+0.4,0]}><icosahedronGeometry args={[1.25,1]} /><meshStandardMaterial color="#0e1a12" roughness={1} flatShading /></mesh>
        <mesh position={[0.7,tr[2]+0.1,0.3]}><icosahedronGeometry args={[0.85,1]} /><meshStandardMaterial color="#0c1710" roughness={1} flatShading /></mesh>
      </group>))}
    {FERNS.map((f,i)=>(
      <mesh key={i} position={[f[0],0.16,f[1]]} scale={[1,0.55,1]} castShadow><icosahedronGeometry args={[0.38,1]} /><meshStandardMaterial color="#14251a" roughness={1} flatShading /></mesh>))}
    {/* lone forest edge lantern on North kerb (x=-9.0, z=7.4) illuminating the sprint down the lane */}
    <group position={[-9.0,0,7.4]}>
      <mesh position={[0,1.6,0]}><cylinderGeometry args={[0.045,0.065,3.2,10]} /><meshStandardMaterial color="#36404a" metalness={0.65} /></mesh>
      <mesh position={[0,3.15,0.22]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[0.03,0.03,0.45,8]} /><meshStandardMaterial color="#36404a" metalness={0.65} /></mesh>
      <group position={[0,2.92,0.42]}>
        <mesh position={[0,0.14,0]}><coneGeometry args={[0.16,0.10,4]} /><meshStandardMaterial color="#242b33" metalness={0.8} /></mesh>
        <mesh position={[0,-0.02,0]}><cylinderGeometry args={[0.10,0.08,0.22,8]} /><meshStandardMaterial color="#ffd68a" emissive="#ffa738" emissiveIntensity={1.6*lf} transparent opacity={0.94} /></mesh>
        <mesh position={[0,-0.02,0.02]}><planeGeometry args={[0.75,0.75]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffb35c" transparent opacity={0.50*lf} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
      <pointLight position={[0,2.85,0.8]} intensity={3.0*lf} distance={10} decay={1.5} color="#ffa842" />
    </group>
    {/* dense bush beside the forest gate */}
    <group position={[-13.25,0,8.15]}>
      {[[0,0.35,0,0.45],[0.3,0.25,0.15,0.34],[-0.3,0.28,-0.1,0.32],[0.1,0.55,-0.15,0.3]].map((s,i)=>(
        <mesh key={i} position={[s[0],s[1],s[2]]} castShadow><icosahedronGeometry args={[s[3],1]} /><meshStandardMaterial color="#16281a" roughness={1} flatShading /></mesh>))}
    </group>
  </group>;
};

const KeyAtGate: React.FC<{gone:boolean}> = ({gone}) => gone ? null : (
  <group position={[-13.15,0.16,9.35]} rotation={[0.15,0.9,0.22]} scale={[1.7,1.7,1.7]}>
    <mesh><torusGeometry args={[0.05,0.015,10,20]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55} metalness={0.88} roughness={0.22} /></mesh>
    <mesh position={[0.12,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[0.012,0.012,0.18,10]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55} metalness={0.88} roughness={0.22} /></mesh>
    <mesh position={[0.19,-0.035,0]}><boxGeometry args={[0.035,0.055,0.014]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55} metalness={0.88} roughness={0.22} /></mesh>
    <mesh position={[0.15,-0.04,0]}><boxGeometry args={[0.03,0.045,0.014]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55} metalness={0.88} roughness={0.22} /></mesh>
    <pointLight position={[0,0.25,0.25]} intensity={1.8} distance={2.8} decay={1.6} color="#ffd86b" />
  </group>
);

const FriendGate: React.FC<{rattle:number}> = ({rattle}) => (
  <group position={[-13.5 + Math.sin(rattle*40)*0.012*rattle,0,9.9]} rotation={[0,Math.PI/2,0]}>
    {[-1.6,1.6].map((x,i)=>(<mesh key={i} position={[x,1.7,0]} castShadow><boxGeometry args={[0.12,3.4,0.12]} /><meshStandardMaterial color="#3d2c20" metalness={0.6} roughness={0.7} /></mesh>))}
    <mesh position={[0,3.32,0]}><boxGeometry args={[3.3,0.10,0.08]} /><meshStandardMaterial color="#453325" metalness={0.6} roughness={0.7} /></mesh>
    <mesh position={[0,0.55,0]}><boxGeometry args={[3.3,0.08,0.06]} /><meshStandardMaterial color="#453325" metalness={0.6} roughness={0.7} /></mesh>
    {Array.from({length:13},(_,i)=> -1.44 + i*0.24).map((x,i)=>(
      <mesh key={i} position={[x,1.82,0]} castShadow><cylinderGeometry args={[0.028,0.028,3.25,8]} /><meshStandardMaterial color="#4c3626" metalness={0.65} roughness={0.65} /></mesh>))}
  </group>
);

/** prop_note_1: aged parchment rendered directly on Chromium Canvas with preloaded HarfBuzz-shaped Noto Sans Tamil. */
function makeNoteTex() {
  if (typeof document === 'undefined') return null;
  const cnv = document.createElement('canvas'); cnv.width = 1024; cnv.height = 700;
  const g = cnv.getContext('2d')!;
  g.fillStyle = '#efe6cf'; g.fillRect(0, 0, 1024, 700);
  g.strokeStyle = '#a89674'; g.lineWidth = 14; g.strokeRect(22, 22, 980, 656);
  g.strokeStyle = 'rgba(130, 110, 80, 0.22)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(40, 350); g.lineTo(984, 350); g.stroke();
  g.fillStyle = '#141010';
  g.font = 'bold 78px "Noto Sans Tamil", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('தப்பிக்க இன்னும்', 512, 260);
  g.fillStyle = '#9e1b1b';
  g.font = 'bold 68px "Noto Sans Tamil", sans-serif';
  g.fillText('ரெண்டு சாவி வேணும்.', 512, 430);
  const tx = new THREE.CanvasTexture(cnv);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 4;
  return tx;
}
const NotePaper: React.FC<{slide:number}> = ({slide}) => {
  const tex = useMemo(() => makeNoteTex(), []);
  const x = -13.65 + 0.55 * slide;
  return <group position={[x, 0.024, 9.75]} rotation={[0, 0.25 - 0.19 * slide, 0]}>
    <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[0.48,0.33]} /><meshBasicMaterial color="#ffffff" map={tex ?? undefined} /></mesh>
  </group>;
};

const OwnerVeshti: React.FC<{pos:[number,number,number]}> = ({pos}) => (
  <group position={pos}>
    <mesh position={[0,0.58,0]}><cylinderGeometry args={[0.40,0.44,0.80,20,1,true]} /><meshStandardMaterial color="#efe4ca" roughness={0.8} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0,0.18,0]}><cylinderGeometry args={[0.44,0.45,0.04,20]} /><meshStandardMaterial color="#2c3a4f" roughness={0.85} /></mesh>
    <mesh position={[0,0.012 - pos[1],0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[0.48,22]} /><meshBasicMaterial color="#03050a" transparent opacity={0.92} depthWrite={false} /></mesh>
  </group>
);

function makeWatchTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101216'; g.beginPath(); g.arc(256,256,250,0,Math.PI*2); g.fill();
  g.strokeStyle = '#8a929e'; g.lineWidth = 10; g.beginPath(); g.arc(256,256,238,0,Math.PI*2); g.stroke();
  g.fillStyle = '#f2f6ff'; g.font = 'bold 148px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('3:14', 256, 262);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const Watch314: React.FC<{amt:number}> = ({amt}) => {
  const tex = useMemo(()=>makeWatchTex(), []);
  return amt>0.02 ? (
  <group position={[-0.98,1.14,9.75]} rotation={[0.45,1.25,0]} scale={[amt,amt,amt]}>
    <mesh><cylinderGeometry args={[0.055,0.055,0.018,18]} /><meshStandardMaterial color="#2c2f36" metalness={0.8} roughness={0.35} /></mesh>
    <mesh position={[0,0.010,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[0.047,18]} /><meshBasicMaterial map={tex ?? undefined} color="#ffffff" /></mesh>
  </group>
  ) : null;
};

/** scene_mylapore_lane rows (clean-slate: replaces engine Suburb for THIS video — no houses/picket fences):
 *  shuttered shopfronts both sides of the lane widened to z=3.8..20.5 so no camera ever sits behind a shop wall. */
const LaneRows: React.FC = () => {
  const rows: [number,number,number][] = []; // x, z, h
  for (let x = -11.5; x <= 6.5; x += 2.35) { rows.push([x, 3.8, 3.4 + ((Math.round(Math.abs(x)*10) % 3) * 0.7)]); rows.push([x + 1.1, 20.5, 3.2 + ((Math.round(Math.abs(x)*7) % 3) * 0.6)]); }
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-4,-0.005,10.5]} receiveShadow><planeGeometry args={[48,30]} /><meshStandardMaterial color="#19202b" roughness={0.30} metalness={0.14} /></mesh>
    {rows.map((r,i)=>(
      <group key={i} position={[r[0],0,r[1]]}>
        <mesh position={[0,r[2]/2,0]} castShadow receiveShadow><boxGeometry args={[2.25,r[2],0.5]} /><meshStandardMaterial color={i%3===0?'#38332c':(i%3===1?'#2f2b26':'#3d3831')} roughness={0.9} /></mesh>
        {[0,1,2].map((s)=>(
          <mesh key={s} position={[0,0.75+s*0.55, r[1] < 9 ? 0.27 : -0.27]}><boxGeometry args={[1.7,0.42,0.04]} /><meshStandardMaterial color="#454e58" metalness={0.55} roughness={0.55} /></mesh>))}
        <mesh position={[0,r[2]-0.35, r[1] < 9 ? 0.27 : -0.27]}><boxGeometry args={[1.5,0.42,0.03]} /><meshStandardMaterial color="#14161c" roughness={0.9} /></mesh>
      </group>))}
  </group>;
};

/** Old temple shutter (setup): stone frame + stepped top, half-rolled corrugated shutter,
 *  thin yellow slit of light spilling onto wet asphalt. */
const TempleShutter: React.FC<{t:number}> = ({t}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const slitF = 0.85 + 0.15*Math.sin(t*7.3);
  return <group position={[-3.35,0,7.15]}>
    {[-0.95,0.95].map((x,i)=>(<mesh key={i} position={[x,1.15,0]} castShadow><boxGeometry args={[0.28,2.3,0.3]} /><meshStandardMaterial color="#4d4a44" roughness={0.85} /></mesh>))}
    <mesh position={[0,2.42,0]} castShadow><boxGeometry args={[2.3,0.3,0.36]} /><meshStandardMaterial color="#554f45" roughness={0.85} /></mesh>
    {[0,1,2].map((i)=>(<mesh key={i} position={[0,2.72+i*0.24,0]} castShadow><boxGeometry args={[1.7-i*0.45,0.24,0.3]} /><meshStandardMaterial color="#4a4438" roughness={0.9} /></mesh>))}
    {[0,1,2,3,4,5].map((i)=>(<mesh key={i} position={[0,0.32+i*0.31,0.06]}><boxGeometry args={[1.62,0.27,0.05]} /><meshStandardMaterial color={i%2? '#4c565f':'#424b54'} metalness={0.55} roughness={0.5} /></mesh>))}
    <mesh position={[0,0.07,0.10]}><boxGeometry args={[1.62,0.05,0.02]} /><meshBasicMaterial color="#ffca6a" /></mesh>
    <mesh position={[0,0.16,0.22]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[1.7,0.55]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffb35c" transparent opacity={0.35*slitF} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    {/* swaying antique brass temple oil lamp hanging beside the shutter frame */}
    <group position={[-0.78,2.10,0.22]} rotation={[0,0,Math.sin(t*1.1)*0.06]}>
      <mesh position={[0,-0.16,0]}><cylinderGeometry args={[0.008,0.008,0.32,6]} /><meshStandardMaterial color="#3a3022" metalness={0.8} /></mesh>
      <mesh position={[0,-0.34,0]}><cylinderGeometry args={[0.06,0.04,0.06,10]} /><meshStandardMaterial color="#c4943a" metalness={0.85} roughness={0.3} /></mesh>
      <mesh position={[0,-0.30,0]}><sphereGeometry args={[0.025,8,8]} /><meshBasicMaterial color="#ffbf59" /></mesh>
    </group>
    <pointLight position={[0,0.35,0.5]} intensity={1.9*slitF} distance={5.5} decay={1.7} color="#ffa53d" />
  </group>;
};

/** Detailed gooseneck iron streetlamp with 4-strut glowing glass lantern head (positioned on North kerb z=7.6 so chase lane is clear). */
const StreetLamps: React.FC<{t:number}> = ({t}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const f1 = Math.sin(t*13.7)>-0.35 ? 1 : 0.25;
  const f2 = Math.sin(t*11.3+2.1)>-0.1 ? 1 : 0.35;
  return <>
    {[{x:-6.8,z:7.6,f:f2},{x:-2.9,z:7.6,f:f1},{x:2.9,z:7.6,f:f2}].map((L,i)=>(
      <group key={i} position={[L.x,0,L.z]}>
        {/* fluted cast-iron base & main post */}
        <mesh position={[0,0.12,0]}><cylinderGeometry args={[0.14,0.18,0.24,10]} /><meshStandardMaterial color="#2a323b" metalness={0.6} roughness={0.45} /></mesh>
        <mesh position={[0,1.72,0]} castShadow><cylinderGeometry args={[0.045,0.065,3.2,10]} /><meshStandardMaterial color="#36404a" metalness={0.65} roughness={0.4} /></mesh>
        {/* bracket arm reaching south (+z) into the lane */}
        <mesh position={[0,3.28,0.24]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[0.032,0.032,0.50,8]} /><meshStandardMaterial color="#36404a" metalness={0.65} /></mesh>
        {/* detailed vintage hanging street lantern head at z=+0.46 */}
        <group position={[0,3.04,0.46]}>
          <mesh position={[0,0.22,0]}><cylinderGeometry args={[0.01,0.01,0.08,6]} /><meshStandardMaterial color="#222" /></mesh>
          <mesh position={[0,0.15,0]}><coneGeometry args={[0.17,0.10,4]} /><meshStandardMaterial color="#242b33" metalness={0.8} roughness={0.35} /></mesh>
          <mesh position={[0,-0.02,0]}><cylinderGeometry args={[0.11,0.085,0.24,8]} /><meshStandardMaterial color={L.f>0.5?'#ffd68a':'#5e4b30'} emissive="#ffa738" emissiveIntensity={L.f>0.5?1.8:0.2} roughness={0.18} transparent opacity={0.94} /></mesh>
          {[0,1,2,3].map((k)=>{ const a=k*Math.PI/2+Math.PI/4; return <mesh key={k} position={[Math.cos(a)*0.11,-0.02,Math.sin(a)*0.11]}><boxGeometry args={[0.016,0.25,0.016]} /><meshStandardMaterial color="#20262c" metalness={0.75} /></mesh>; })}
          <mesh position={[0,-0.15,0]}><cylinderGeometry args={[0.09,0.06,0.03,8]} /><meshStandardMaterial color="#242b33" metalness={0.8} /></mesh>
          <mesh position={[0,-0.02,0.02]}><planeGeometry args={[0.75,0.75]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffb35c" transparent opacity={0.55*L.f} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
        </group>
      </group>))}
    <pointLight position={[-6.8,2.95,8.2]} intensity={2.6*f2} distance={10} decay={1.6} color="#ffaa3b" />
    <pointLight position={[-2.9,2.95,8.2]} intensity={3.2*f1} distance={10} decay={1.6} color="#ffaa3b" />
    <pointLight position={[2.9,2.95,8.2]} intensity={2.6*f2} distance={10} decay={1.6} color="#ffaa3b" />
  </>;
};

/** Drifting mist banks (re-centered dynamically per scene). */
const Mist: React.FC<{t:number; amt:number; cx?:number}> = ({t, amt, cx=0}) => (
  <>
    {[[-1.5,1.1,8.2,0.055],[1.2,1.5,7.4,0.045],[0,0.8,10.1,0.04]].map((m,i)=>(
      <mesh key={i} position={[cx + m[0]+Math.sin(t*0.09+i*2.1)*0.9, m[1], m[2]]}>
        <planeGeometry args={[9,1.5]} />
        <meshBasicMaterial color="#9fb6d8" transparent opacity={m[3]*amt} depthWrite={false} />
      </mesh>))}
  </>
);

export const SetBefore: React.FC<P> = ({f, cam, tod}) => {
  const t = f/30;
  const c = cutAt(t);
  const sm01 = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v*v*(3-2*v); };
  const pourAmt = c.name==='t6' ? sm01((c.u-0.06)/0.18) * (c.u>0.86 ? Math.max(0,(1-c.u)/0.14) : 1) : 0;
  const watchAmt = c.name==='t5' ? sm01(c.u/0.1) * (c.u>0.8 ? Math.max(0,(1-c.u)/0.2) : 1) : (c.name==='t4' && c.u>0.85 ? sm01((c.u-0.85)/0.1) : 0);
  const flameAmt = c.name==='t1' ? sm01((c.u-0.3)/0.4) : (c.name==='t2' ? 1 : 0.55);
  const shadowAmt = 0;
  const FREEZE_T = R['t10'] ?? 56.24;
  const fxT = t >= FREEZE_T ? FREEZE_T : t;
  const endFade = c.name==='t12' ? Math.min(1, Math.max(0,(1-c.u)/0.09)) : 1;
  const bulbDim = (c.name==='t1' ? 0.68 : (c.name==='t7' ? 0.78 : 1)) * endFade;
  const flicker = (c.name==='t6' && c.u>0.5) ? (Math.sin(fxT*47)>0.1 ? 1 : 0.15) : (Math.sin(fxT*9)>0.97 ? 0.35 : 1);
  const noteSlide = c.name==='t11' ? sm01((c.u-0.3)/0.45) : (c.name==='t12' ? 1 : 0);
  const keyGone = (c.name==='t11' && c.u>0.45) || c.name==='t12';
  const gateRattle = c.name==='t11' ? Math.max(0, 1-Math.abs(c.u-0.55)/0.18) : (c.name==='t10' && c.u<0.12 ? 1-c.u/0.12 : 0);
  const veshtiPos: [number,number,number] = c.name==='t8' ? [2.65,0.26,9.45] : [0.15,0,8.9];
  const signTex = useMemo(()=>makeSignTex(), []);
  const menuTex = useMemo(()=>makeTimetableTex(), []);
  const heavy = c.name==='t3' || c.name==='t4' || c.name==='t9';
  const mistAmt = heavy ? 1 : ((c.name==='t10' || c.name==='t11' || c.name==='t12') ? 0.6 : 0.3);
  // STRICT TWO-SCENE ISOLATION: Tea Stall NEVER visible in Gate Scene; Gate NEVER visible in Tea Scene!
  const gateScene = t >= GATE_SCENE_T;
  const sceneCX = gateScene ? -10.5 : -1.5;
  return <>
    <SkyDome />
    <hemisphereLight intensity={0.72 * endFade} color="#6d8fc4" groundColor="#18202c" />
    <directionalLight position={[sceneCX + 3, 8, 9]} intensity={0.75 * endFade} color="#9bbce8" />
    {!gateScene && <>
      <LaneRows />
      <TeaStall flicker={flicker} signTex={signTex} menuTex={menuTex} t={fxT} pourAmt={pourAmt} flameAmt={flameAmt} shadowAmt={shadowAmt} />
      <TempleShutter t={fxT} />
      <OwnerVeshti pos={veshtiPos} />
      <Watch314 amt={watchAmt} />
      <StreetLamps t={fxT} />
      <mesh rotation={[-Math.PI/2,0,0]} position={[0.2,0.015,9.1]}><circleGeometry args={[0.8,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.48} /></mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[-1.2,0.015,9.6]}><circleGeometry args={[0.55,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.38} /></mesh>
      <pointLight position={[0,1.95,8.9]} intensity={3.2*bulbDim} distance={8} decay={1.6} color="#ffb35c" />
      <spotLight position={[0,2.4,8.2]} angle={0.95} penumbra={0.8} intensity={1.5*bulbDim} distance={9} color="#cfe6ff" />
      <pointLight position={[-1.25,1.65,10.2]} intensity={(c.name==='t1'||c.name==='t2' ? 3.8*flameAmt*(0.88+0.15*Math.sin(fxT*23)) : 1.4*flameAmt*endFade)} distance={8} decay={1.7} color="#ffb866" />
      {c.name==='t8' && <pointLight position={[2.45,0.55,10.65]} intensity={3.8*endFade} distance={7.5} decay={1.5} color="#ffd99e" />}
    </>}
    {gateScene && <>
      <ForestZone keyGone={keyGone} t={fxT} />
      <FriendGate rattle={gateRattle} />
      <KeyAtGate gone={keyGone} />
      <NotePaper slide={noteSlide} />
      <pointLight position={[-12.8,3.2,10.6]} intensity={3.4*endFade} distance={12} decay={1.4} color="#9fc8ff" />
    </>}
    <Mist t={fxT} amt={mistAmt} cx={sceneCX} />
    <Rain t={fxT} heavy={heavy} cx={sceneCX} />
    <Ripples t={fxT} heavy={heavy} cx={sceneCX} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={2.6*bulbDim} side={1} c="#ffe1b0" />
  </>;
};

/** Narrator is off-screen VO; only the Tea Master moves his mouth on camera, only in T7 (whisper lines). */
const talkAt = (who: string, t: number) => {
  const m = MOUTH[Math.round(t*30)] ?? 0;
  if (m <= 0.02) return 0;
  const cc = cutAt(t);
  if (who === 'dad' && cc.name === 't7' && cc.u >= 0.03 && cc.u <= 0.92) return m;
  return 0;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f/30;
  return <>
    {chars.map((c,i)=> <Roblox key={i} c={{...c, talk: talkAt(c.who, t)}} />)}
  </>;
};
