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
import {ROBLOX, ghostAt, masterTrailAt, krishPosAt, krishWestAt, type Stage} from './stage';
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

/** Procedural bark CanvasTexture (color + bump depth) for rich 3D forest trunks. */
function makeBarkTex(bump = false) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = bump ? '#808080' : '#241a13'; g.fillRect(0, 0, 256, 256);
  let s = 41; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 180; i++) {
    const x = rnd() * 256, y = rnd() * 256, w = 2 + rnd() * 6, h = 24 + rnd() * 72;
    const d = rnd() < 0.5;
    g.fillStyle = bump ? (d ? '#424242' : '#bababa') : (d ? '#140d09' : '#35261b');
    g.fillRect(x, y, w, h);
  }
  if (!bump) {
    for (let i = 0; i < 45; i++) {
      g.fillStyle = 'rgba(26, 48, 28, 0.35)';
      g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 6 + rnd() * 14, 10 + rnd() * 22, 0, 0, Math.PI * 2); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  if (!bump) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3); t.anisotropy = 4;
  return t;
}

/** Procedural textured forest earth / damp gravel ground map (color + bump depth). */
function makeEarthTex(bump = false) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = bump ? '#808080' : '#181713'; g.fillRect(0, 0, 512, 512);
  let s = 97; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) {
    const x = rnd() * 512, y = rnd() * 512, r = 2 + rnd() * 10;
    const shade = rnd();
    g.fillStyle = bump
      ? (shade < 0.5 ? 'rgba(60,60,60,0.45)' : 'rgba(195,195,195,0.45)')
      : (shade < 0.35 ? 'rgba(14,24,15,0.45)' : shade < 0.7 ? 'rgba(34,27,20,0.45)' : 'rgba(48,40,30,0.35)');
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  if (!bump) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 5); t.anisotropy = 4;
  return t;
}

/** GOLDEN HOUR finale sky (#4A6FA5 zenith -> #E8945A -> #F7C873 horizon) + RISING SUN & sunbeams, cross-faded from 77.18s. */
const GoldenSky: React.FC<{amt:number; t:number}> = ({amt, t}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(37.4, 24, 16);
    const pos = g.getAttribute('position');
    const cols: number[] = [];
    const top = new THREE.Color('#4A6FA5'), mid = new THREE.Color('#E8945A'), hor = new THREE.Color('#F7C873'), low = new THREE.Color('#9a7a52');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 37.4;
      if (y > 0.12) tmp.copy(mid).lerp(top, Math.min(1, (y - 0.12) / 0.55));
      else if (y > -0.08) tmp.copy(hor).lerp(mid, Math.min(1, (y + 0.08) / 0.20));
      else tmp.copy(low).lerp(hor, Math.min(1, (y + 0.45) / 0.37));
      cols.push(tmp.r, tmp.g, tmp.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    return g;
  }, []);
  if (amt <= 0.01) return null;
  // Physical sunrise climbs cleanly over the distant northern forest valley (t = 77.18..86.5s)
  const rise = Math.min(1, Math.max(0, (t - 77.18) / 9.2));
  const sunY = 1.8 + rise * 3.6;
  return <group>
    <mesh geometry={geo} renderOrder={3}><meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} transparent opacity={amt} depthWrite={false} /></mesh>
    {/* Glowing sunrise disc + outer solar corona & radial golden rays sitting over the forest valley (-8.5, sunY, -24.5) */}
    <group position={[-8.5, sunY, -24.5]}>
      <mesh renderOrder={4}><sphereGeometry args={[2.3, 24, 18]} /><meshBasicMaterial color="#fff7d6" fog={false} transparent opacity={amt} depthWrite={false} /></mesh>
      <mesh renderOrder={4} position={[0, 0, 0.2]}><planeGeometry args={[17, 17]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffb94d" fog={false} transparent opacity={0.85*amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <mesh renderOrder={4} position={[0, 0, 0.4]}><planeGeometry args={[29, 23]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ff8533" fog={false} transparent opacity={0.50*amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      {[-0.45, -0.18, 0.15, 0.42].map((ang, i) => (
        <mesh key={i} position={[ang * 8, -3.5, 0.6]} rotation={[0, 0, ang]} renderOrder={4}>
          <planeGeometry args={[2.4 + (i % 2) * 0.8, 16]} />
          <meshBasicMaterial color="#ffd788" fog={false} transparent opacity={0.11 * amt} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </group>
  </group>;
};

const ForestTreesBlock: React.FC<{
  trees: [number,number,number,number,string][];
  ferns: [number,number,number][];
  rocks: [number,number,number][];
  barkTex: THREE.CanvasTexture|null;
  barkBump: THREE.CanvasTexture|null;
  dawn: number;
}> = ({trees, ferns, rocks, barkTex, barkBump, dawn}) => (
  <group>
    {trees.map((tr,i)=>(
      <group key={i} position={[tr[0],0,tr[1]]} rotation={[0,i*1.37,tr[3]]}>
        <mesh position={[0,0.35,0]} castShadow><cylinderGeometry args={[0.20,0.42,0.75,7]} /><meshStandardMaterial map={barkTex ?? undefined} bumpMap={barkBump ?? undefined} bumpScale={0.07} color="#2c1f16" roughness={0.96} /></mesh>
        <mesh position={[0,tr[2]/2,0]} castShadow><cylinderGeometry args={[0.13,0.25,tr[2],8]} /><meshStandardMaterial map={barkTex ?? undefined} bumpMap={barkBump ?? undefined} bumpScale={0.08} color="#2d2017" roughness={0.95} /></mesh>
        <mesh position={[0.55,tr[2]*0.68,0]} rotation={[0,0,-0.72]}><cylinderGeometry args={[0.05,0.09,2.1,7]} /><meshStandardMaterial map={barkTex ?? undefined} color="#2b1e15" roughness={0.95} /></mesh>
        <mesh position={[-0.50,tr[2]*0.78,0.22]} rotation={[0,0.6,0.75]}><cylinderGeometry args={[0.045,0.08,1.8,7]} /><meshStandardMaterial map={barkTex ?? undefined} color="#2b1e15" roughness={0.95} /></mesh>
        <mesh position={[0.12,tr[2]+0.35,0]}><icosahedronGeometry args={[1.65,1]} /><meshStandardMaterial color={tr[4]} roughness={0.92} emissive="#5e3a16" emissiveIntensity={0.14*dawn} flatShading /></mesh>
        <mesh position={[0.85,tr[2]-0.05,0.35]}><icosahedronGeometry args={[1.15,1]} /><meshStandardMaterial color={tr[4]} roughness={0.94} emissive="#5e3a16" emissiveIntensity={0.12*dawn} flatShading /></mesh>
        <mesh position={[-0.75,tr[2]+0.15,-0.25]}><icosahedronGeometry args={[1.10,1]} /><meshStandardMaterial color={tr[4]} roughness={0.94} flatShading /></mesh>
      </group>))}
    {ferns.map((f,i)=>(
      <group key={'f'+i} position={[f[0],0,f[1]]} scale={[f[2],f[2]*0.75,f[2]]}>
        <mesh position={[0,0.24,0]} castShadow><icosahedronGeometry args={[0.45,1]} /><meshStandardMaterial color="#173020" roughness={0.95} flatShading /></mesh>
        <mesh position={[0.25,0.16,0.15]}><icosahedronGeometry args={[0.32,1]} /><meshStandardMaterial color="#1c3825" roughness={0.95} flatShading /></mesh>
      </group>))}
    {rocks.map((rk,i)=>(
      <mesh key={'r'+i} position={[rk[0],rk[2]*0.45,rk[1]]} rotation={[i*0.4,i*1.1,0.2]} castShadow>
        <dodecahedronGeometry args={[rk[2],0]} />
        <meshStandardMaterial color="#2a2d30" roughness={0.95} bumpMap={barkBump ?? undefined} bumpScale={0.04} flatShading />
      </mesh>))}
  </group>
);

/** Deep forested backdrop west & north of KovilNizhal road (x <= -12.2, !gateScene) so chasing/stalker shots have rich forest depth instead of empty sky. */
const LaneForestWest: React.FC<{t:number}> = ({t}) => {
  const barkTex = useMemo(()=>makeBarkTex(false), []);
  const barkBump = useMemo(()=>makeBarkTex(true), []);
  const earthTex = useMemo(()=>makeEarthTex(false), []);
  const TREES: [number,number,number,number,string][] = [
    [-12.6,6.1,9.5,0.05,'#0e2015'],[-14.8,6.2,11.2,-0.04,'#122719'],[-17.2,5.9,10.0,0.07,'#0d1c12'],
    [-19.6,6.3,11.8,-0.05,'#142a1c'],[-22.2,6.0,10.6,0.04,'#0f2216'],[-25.0,6.4,12.2,-0.06,'#0d1b12'],
    [-13.5,2.2,11.6,-0.04,'#0c1a11'],[-16.2,2.8,12.5,0.06,'#112418'],[-18.8,1.8,11.2,-0.05,'#0e1f14'],
    [-21.5,3.0,12.8,0.05,'#12261a'],[-24.2,2.0,11.8,-0.04,'#0c1910'],[-27.5,2.6,13.0,0.03,'#0a160e'],
    [-18.5,8.4,10.8,0.05,'#102117'],[-19.2,11.2,11.4,-0.06,'#0e1e14'],[-20.8,14.2,10.6,0.04,'#122619'],
    [-22.5,9.6,12.4,-0.03,'#0c1b12'],[-23.8,6.8,13.0,0.05,'#0b1810'],[-25.2,12.8,12.2,-0.04,'#0d1c13'],
    [-15.2,-2.2,13.5,0.02,'#09140d'],[-19.5,-2.8,14.0,-0.03,'#0b1710'],[-24.5,-2.0,13.8,0.04,'#09140d'],
  ];
  const FERNS: [number,number,number][] = [
    [-12.8,7.3,0.9],[-15.4,7.4,1.1],[-17.6,7.6,1.0],[-18.0,9.4,1.2],[-17.8,11.6,1.0],[-15.0,12.6,1.1],[-12.4,12.5,0.9],
  ];
  const ROCKS: [number,number,number][] = [[-13.4,7.1,0.55],[-16.8,7.3,0.68],[-18.4,10.4,0.62]];
  void t;
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-25,0.002,6.0]} receiveShadow><planeGeometry args={[28,36]} /><meshStandardMaterial map={earthTex ?? undefined} color="#171915" roughness={0.85} /></mesh>
    <mesh position={[-22,1.6,-8]} rotation={[0,0.2,0]}><cylinderGeometry args={[14,17,4.2,16]} /><meshStandardMaterial color="#09110c" roughness={1} /></mesh>
    <ForestTreesBlock trees={TREES} ferns={FERNS} rocks={ROCKS} barkTex={barkTex} barkBump={barkBump} dawn={0} />
  </group>;
};

/** Location 2 (env_forest_gate at x=-36..+4): 100% isolated deep 3D forest — textured terrain, 3-ring forest depth, sunrise valley behind FriendGate, zero tea stall! */
const ForestZone: React.FC<{t:number; dawn?:number}> = ({t, dawn=0}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const barkTex = useMemo(()=>makeBarkTex(false), []);
  const barkBump = useMemo(()=>makeBarkTex(true), []);
  const earthTex = useMemo(()=>makeEarthTex(false), []);
  const earthBump = useMemo(()=>makeEarthTex(true), []);
  const TREES: [number,number,number,number,string][] = [
    [-2.5,6.4,9.8,0.04,'#102317'],[-5.6,6.3,10.4,-0.05,'#142b1c'],[-8.4,6.2,11.2,0.05,'#0e2015'],
    [-10.8,6.5,9.6,0.07,'#152e1e'],[-13.0,6.1,10.8,-0.06,'#112519'],[-15.4,6.4,10.2,0.05,'#142c1d'],
    [-18.2,6.2,11.4,-0.04,'#0f2216'],[-21.2,6.4,12.0,0.05,'#13291b'],[-24.5,6.0,11.2,-0.05,'#0d1e13'],
    [-4.0,2.8,11.6,-0.04,'#0d1d13'],[-7.4,2.4,12.2,0.05,'#12271a'],[-10.4,2.9,11.0,-0.03,'#0e2115'],
    [-13.6,2.2,12.4,0.04,'#142c1d'],[-16.8,2.6,12.8,-0.05,'#0d1e13'],[-20.2,2.1,11.8,0.06,'#122619'],
    [-23.6,2.8,12.6,-0.04,'#0c1b12'],[-27.2,2.2,13.2,0.05,'#102418'],
    // Horizon treeline flanking the sunrise notch around x=-8.5..-6.5
    [-2.5,-3.2,13.5,0.03,'#0b1810'],[-12.5,-4.0,13.8,-0.03,'#0f2216'],[-18.2,-4.0,14.2,0.04,'#0e1f14'],
    [-22.5,-3.2,13.6,-0.04,'#0b1810'],[-27.0,-3.6,14.4,0.03,'#0d1d13'],[-4.2,-9.5,14.6,-0.02,'#0c1a11'],
    [-14.2,-9.8,14.8,0.02,'#0c1a11'],
    // South edge strictly clear of t8_1 (-18.44, 17.47) & t7_5 (-20.21, 9.60) camera positions
    [-5.8,15.6,10.0,-0.05,'#122619'],[-8.8,16.2,11.0,0.05,'#0f2115'],[-11.6,16.6,9.8,-0.07,'#142b1c'],
    [-14.4,19.2,10.6,0.05,'#0e2015'],[-17.8,19.6,11.2,-0.04,'#122619'],[-22.5,19.6,11.8,0.04,'#0f2115'],
    [-24.2,8.4,11.8,-0.05,'#112519'],[-25.4,12.2,12.4,0.04,'#0e1f14'],[-27.8,9.8,13.0,-0.03,'#0c1b12'],
    [-30.5,6.8,13.6,0.04,'#0a170f'],[-31.2,14.0,13.2,-0.05,'#0c1b12'],
  ];
  const FERNS: [number,number,number][] = [
    [-4.8,7.6,1.0],[-7.2,7.7,1.1],[-9.6,7.8,0.95],[-12.0,7.7,1.1],[-14.4,7.8,1.05],[-16.8,7.7,1.1],[-19.4,7.8,1.2],
    [-6.2,12.2,1.0],[-9.4,12.3,1.1],[-12.4,12.1,1.0],[-14.8,12.3,1.1],[-17.6,12.5,1.0],
  ];
  const ROCKS: [number,number,number][] = [
    [-5.2,7.3,0.48],[-10.2,7.2,0.58],[-14.8,7.3,0.55],[-17.8,7.2,0.65],[-12.2,12.6,0.50],[-16.0,12.8,0.62],
  ];
  const lf = (Math.sin(t*13.7)>-0.35 ? 1 : 0.35) * (1 - dawn);
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-15,0.006,2.0]} receiveShadow><planeGeometry args={[56,52]} /><meshStandardMaterial map={earthTex ?? undefined} bumpMap={earthBump ?? undefined} bumpScale={0.05} color={dawn > 0.3 ? '#2c2419' : '#161512'} roughness={0.62 - dawn*0.18} metalness={0.08} /></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-15,0.011,9.9]} receiveShadow><planeGeometry args={[48,4.6]} /><meshStandardMaterial map={earthTex ?? undefined} bumpMap={earthBump ?? undefined} bumpScale={0.04} color={dawn > 0.3 ? '#2e2318' : '#191613'} roughness={0.42} metalness={0.10} /></mesh>
    <mesh position={[-25,1.2,-15]}><cylinderGeometry args={[12,15,3.4,14]} /><meshStandardMaterial color={dawn>0.3?'#1b2418':'#08100b'} roughness={1} /></mesh>
    <mesh position={[-2,1.2,-15]}><cylinderGeometry args={[12,15,3.4,14]} /><meshStandardMaterial color={dawn>0.3?'#1b2418':'#08100b'} roughness={1} /></mesh>
    <ForestTreesBlock trees={TREES} ferns={FERNS} rocks={ROCKS} barkTex={barkTex} barkBump={barkBump} dawn={dawn} />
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

/** Beveled brass key (torus bow + shaft + teeth) reused for Key#1/#2/#3. */
const BrassKey: React.FC<{scale?:number; glow?:number}> = ({scale=1.7, glow=1}) => (
  <group scale={[scale,scale,scale]}>
    <mesh><torusGeometry args={[0.05,0.015,10,20]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55*glow} metalness={0.88} roughness={0.22} /></mesh>
    <mesh position={[0.12,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[0.012,0.012,0.18,10]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55*glow} metalness={0.88} roughness={0.22} /></mesh>
    <mesh position={[0.19,-0.035,0]}><boxGeometry args={[0.035,0.055,0.014]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55*glow} metalness={0.88} roughness={0.22} /></mesh>
    <mesh position={[0.15,-0.04,0]}><boxGeometry args={[0.03,0.045,0.014]} /><meshStandardMaterial color="#ffd447" emissive="#a66f00" emissiveIntensity={0.55*glow} metalness={0.88} roughness={0.22} /></mesh>
    {glow>0.05 && <pointLight position={[0,0.22,0.22]} intensity={1.6*glow} distance={2.6} decay={1.6} color="#ffd86b" />}
  </group>
);

/** Padlock on the gate latch (panel-local coords: x east face, y up, z along panel). openAmt pops the shackle. */
const Padlock: React.FC<{z:number; open:number}> = ({z, open}) => (
  <group position={[0.07, 1.12, z]} rotation={[open*0.35, 0, open*0.18]}>
    <group position={[0, 0.09, 0]} rotation={[open*-2.0, 0, 0]}>
      <mesh position={[0, 0.045, 0]} rotation={[0, Math.PI/2, 0]}>
        <torusGeometry args={[0.05, 0.013, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#b9c2ca" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
    <mesh castShadow><boxGeometry args={[0.075,0.20,0.17]} /><meshStandardMaterial color="#8a6f30" metalness={0.85} roughness={0.35} /></mesh>
    <mesh position={[0.04, 0.02, 0]} rotation={[0,Math.PI/2,0]}><circleGeometry args={[0.022,12]} /><meshBasicMaterial color="#14100a" /></mesh>
    <mesh position={[0.041, -0.04, 0]}><boxGeometry args={[0.004,0.05,0.018]} /><meshBasicMaterial color="#14100a" /></mesh>
  </group>
);

/** FriendGate at x=-13.5 (hinge post z=8.35). Starts Part 2 with padlock#1 OPEN + 2 locked; swings open at the kick. */
const FriendGate: React.FC<{t:number}> = ({t}) => {
  const sm01 = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v*v*(3-2*v); };
  const openAmt = sm01((t - 76.25) / 0.62);
  const rattle = t > 76.2 && t < 77.2 ? Math.sin(t*46) * 0.012 * (1 - (t-76.2)) : 0;
  const lock2 = sm01((t - 73.75) / 0.30);
  const lock3 = sm01((t - 75.25) / 0.30);
  return <group>
    {/* posts (static) */}
    {[8.35, 11.45].map((z,i)=>(<mesh key={i} position={[-13.5,1.7,z]} castShadow><boxGeometry args={[0.12,3.4,0.12]} /><meshStandardMaterial color="#3d2c20" metalness={0.6} roughness={0.7} /></mesh>))}
    {/* swinging panel, hinged at north post */}
    <group position={[-13.5 + rattle, 0, 8.35]} rotation={[0, -openAmt*1.85, 0]}>
      <mesh position={[0,3.32,1.55]}><boxGeometry args={[0.08,0.10,3.2]} /><meshStandardMaterial color="#453325" metalness={0.6} roughness={0.7} /></mesh>
      <mesh position={[0,0.55,1.55]}><boxGeometry args={[0.06,0.08,3.2]} /><meshStandardMaterial color="#453325" metalness={0.6} roughness={0.7} /></mesh>
      <mesh position={[0,1.85,1.40]}><boxGeometry args={[0.05,0.07,2.9]} /><meshStandardMaterial color="#453325" metalness={0.6} roughness={0.7} /></mesh>
      {Array.from({length:12},(_,i)=> 0.28 + i*0.26).map((z,i)=>(
        <mesh key={i} position={[0,1.82,z]} castShadow><cylinderGeometry args={[0.028,0.028,3.25,8]} /><meshStandardMaterial color="#4c3626" metalness={0.65} roughness={0.65} /></mesh>))}
      {/* latch bar on east face + 3 padlocks (world z 10.85 / 11.08 / 11.31 when closed) */}
      <mesh position={[0.05,1.12,2.72]}><boxGeometry args={[0.05,0.09,0.85]} /><meshStandardMaterial color="#2c2118" metalness={0.7} roughness={0.5} /></mesh>
      <Padlock z={2.50} open={1} />
      <Padlock z={2.73} open={lock2} />
      <Padlock z={2.96} open={lock3} />
    </group>
  </group>;
};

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
    <mesh position={[0,0.58,0]}><cylinderGeometry args={[0.40,0.44,0.80,20,1,true]} /><meshStandardMaterial color="#d9cdb2" roughness={0.8} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0,0.18,0]}><cylinderGeometry args={[0.44,0.45,0.04,20]} /><meshStandardMaterial color="#2c3a4f" roughness={0.85} /></mesh>
    <mesh position={[0,0.012 - pos[1],0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[0.48,22]} /><meshBasicMaterial color="#03050a" transparent opacity={0.92} depthWrite={false} /></mesh>
  </group>
);

/** KovilNizhal — distinct dark cracked-stone temple ghost: fissured stone body, ash tilak streaks,
 *  hollow amber eyes, tattered stone-to-mist hem. Advances when unobserved, freezes stone-still when watched. */
const KovilNizhal: React.FC<{t:number}> = ({t}) => {
  const g = ghostAt(t);
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const mistSeeds = useMemo(()=>Array.from({length:12},(_,i)=>[Math.sin(i*12.99)*0.55, (i%4)*0.22, Math.cos(i*7.77)*0.45, i/12]), []);
  if (!g.visible) return null;
  const sway = Math.sin(t*2.6) * 0.045 * g.moving;
  const tilt = Math.sin(t*3.4) * 0.05 * g.moving;
  const dissolve = t > 49.46 ? Math.min(1, (t-49.46)/2.98) : 0;
  return <group position={[g.x, g.y, g.z]} rotation={[0, Math.PI/2, tilt]} scale={[g.scale,g.scale,g.scale]}>
    {/* fissured stone torso */}
    <mesh position={[0,1.08,0]} castShadow><cylinderGeometry args={[0.30,0.46,1.05,10]} /><meshStandardMaterial color="#2e2b26" roughness={1} flatShading /></mesh>
    <mesh position={[0,1.62,0]}><cylinderGeometry args={[0.34,0.30,0.16,10]} /><meshStandardMaterial color="#35312a" roughness={1} flatShading /></mesh>
    {/* stone patch plates + crack fissures */}
    {[[0.30,1.30,0.10],[-0.33,1.05,-0.06],[0.12,0.82,0.34],[-0.15,1.42,0.28]].map((p,i)=>(
      <mesh key={i} position={[p[0],p[1],p[2]]} rotation={[i*0.7,i*1.3,0.3]}><boxGeometry args={[0.16,0.05,0.16]} /><meshStandardMaterial color="#454138" roughness={1} flatShading /></mesh>))}
    {[0.4,1.8,3.3,4.7].map((a,i)=>(
      <mesh key={'c'+i} position={[Math.cos(a)*0.36, 1.05+ (i%2)*0.3, Math.sin(a)*0.36]} rotation={[0,-a,0.5]}><boxGeometry args={[0.012,0.42,0.012]} /><meshBasicMaterial color="#0a0906" /></mesh>))}
    {/* long stone arms hanging, claw fingers */}
    {[-1,1].map((s,i)=>(
      <group key={i} position={[s*0.38,1.52,0]} rotation={[swing0(t, g.moving), 0, sway + s*0.10]}>
        <mesh position={[0,-0.38,0]}><cylinderGeometry args={[0.065,0.05,0.78,8]} /><meshStandardMaterial color="#2b2822" roughness={1} flatShading /></mesh>
        {[-0.05,0,0.05].map((fx,j)=>(<mesh key={j} position={[fx,-0.86,fx*0.6]} rotation={[0.3,0,fx*4]}><coneGeometry args={[0.016,0.16,6]} /><meshStandardMaterial color="#3a362e" roughness={1} /></mesh>))}
      </group>))}
    {/* cracked stone head + hollow amber eyes + ash tilak */}
    <group position={[0,1.98,0]} rotation={[0.06,0,sway*0.6]}>
      <mesh castShadow><sphereGeometry args={[0.27,12,10]} /><meshStandardMaterial color="#332f28" roughness={1} flatShading /></mesh>
      <mesh position={[0,0.02,0.245]}><boxGeometry args={[0.30,0.05,0.02]} /><meshBasicMaterial color="#050403" /></mesh>
      {[-0.10,0.10].map((x,i)=>(<group key={i} position={[x,0.03,0.235]}>
        <mesh><sphereGeometry args={[0.045,10,8]} /><meshBasicMaterial color="#050403" /></mesh>
        <mesh position={[0,0,0.012]}><sphereGeometry args={[0.016,8,6]} /><meshBasicMaterial color="#ffb84e" /></mesh>
      </group>))}
      <mesh position={[0,0.16,0.20]} rotation={[0.35,0,0]}><boxGeometry args={[0.05,0.20,0.015]} /><meshBasicMaterial color="#ddd6c2" transparent opacity={0.85} /></mesh>
      <mesh position={[0,-0.16,0.21]}><boxGeometry args={[0.13,0.035,0.015]} /><meshBasicMaterial color="#050403" /></mesh>
      {[[0.12,0.20,0.18],[-0.16,0.10,0.16],[0.05,-0.05,0.25]].map((p,i)=>(
        <mesh key={'h'+i} position={[p[0],p[1],p[2]]} rotation={[0.4,i*1.1,0.7]}><boxGeometry args={[0.012,0.18,0.012]} /><meshBasicMaterial color="#0a0906" /></mesh>))}
    </group>
    {/* tattered stone-to-mist hem + ground shadow pool */}
    <mesh position={[0,0.42,0]}><coneGeometry args={[0.52,0.85,10,1,true]} /><meshStandardMaterial color="#26231e" roughness={1} flatShading transparent opacity={0.92*(1-dissolve*0.6)} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0,0.02,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[0.62,20]} /><meshBasicMaterial color="#04060a" transparent opacity={0.85*(1-dissolve*0.5)} depthWrite={false} /></mesh>
    {/* dissolve mist spheres as golden light eats the stone */}
    {dissolve > 0.01 && mistSeeds.map((s,i)=>{
      const ph = dissolve;
      return <mesh key={'m'+i} position={[s[0]*(0.4+ph), 0.5 + s[1] + ph*1.1, s[2]*(0.4+ph)]}>
        <sphereGeometry args={[0.10 + ph*0.30, 10, 8]} />
        <meshBasicMaterial color="#d8cfb8" transparent opacity={(1-ph)*0.30} depthWrite={false} />
      </mesh>;
    })}
    <pointLight position={[0.3,1.9,0.7]} intensity={0.9*(1-g.moving*0.5)*(1-dissolve)} distance={4.5} decay={1.8} color="#8fb0d8" />
    <mesh position={[0,1.7,0.42]}><planeGeometry args={[1.15,1.15]} /><meshBasicMaterial map={glowTex ?? undefined} color="#5a76a8" transparent opacity={0.16*(1-dissolve)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
  </group>;
};
function swing0(t: number, moving: number) { return Math.sin(t*2.2) * 0.10 * moving; }

/** Radiant golden orb that floods from the opened shutter into Krishnan's raised hands. */
const GoldenOrb: React.FC<{t:number}> = ({t}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const sm01 = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v*v*(3-2*v); };
  const amt = sm01((t-44.85)/0.55) * (1 - sm01((t-50.2)/2.6));
  if (amt <= 0.01) return null;
  const pulse = 1 + Math.sin(t*9)*0.10;
  return <group position={[-3.42,1.84,8.10]}>
    <mesh scale={[pulse,pulse,pulse]}><sphereGeometry args={[0.115,18,14]} /><meshBasicMaterial color="#ffd98a" transparent opacity={0.95*amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <mesh><planeGeometry args={[0.62,0.62]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffbe5a" transparent opacity={0.75*amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <pointLight position={[0,0.15,0.25]} intensity={4.2*amt} distance={6.5} decay={1.5} color="#ffb84e" />
  </group>;
};

function makeWatchTex(label: string, cracked: boolean) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = cracked ? '#1a1409' : '#101216'; g.beginPath(); g.arc(256,256,250,0,Math.PI*2); g.fill();
  g.strokeStyle = cracked ? '#d8a84e' : '#8a929e'; g.lineWidth = 10; g.beginPath(); g.arc(256,256,238,0,Math.PI*2); g.stroke();
  // minute ticks
  g.strokeStyle = '#c9d4e2'; g.lineWidth = 6;
  for (let i = 0; i < 12; i++) { const a2 = i*Math.PI/6; g.beginPath(); g.moveTo(256+Math.sin(a2)*205, 256-Math.cos(a2)*205); g.lineTo(256+Math.sin(a2)*225, 256-Math.cos(a2)*225); g.stroke(); }
  // hands at 3:15 (hour near 3, minute on 12) / 3:16 (minute just past)
  const minA = (label === '3:16' ? 8 : 0) * Math.PI/180, hrA = 96 * Math.PI/180;
  g.strokeStyle = '#f2f6ff'; g.lineWidth = 16; g.lineCap = 'round';
  g.beginPath(); g.moveTo(256,256); g.lineTo(256+Math.sin(hrA)*105, 256-Math.cos(hrA)*105); g.stroke();
  g.lineWidth = 11; g.beginPath(); g.moveTo(256,256); g.lineTo(256+Math.sin(minA)*150, 256-Math.cos(minA)*150); g.stroke();
  g.fillStyle = '#f2f6ff'; g.font = 'bold 104px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(label, 256, 338);
  if (cracked) {
    // glowing fracture web across the glass
    g.strokeStyle = '#ffc95e'; g.lineWidth = 5; g.shadowColor = '#ff9d2e'; g.shadowBlur = 18;
    const cracks: [number,number,number,number][] = [[256,256,120,90],[256,256,400,150],[256,256,380,380],[256,256,150,400],[120,90,60,180],[400,150,450,90],[380,380,430,420]];
    cracks.forEach((p) => { g.beginPath(); g.moveTo(p[0],p[1]); g.lineTo(p[2],p[3]); g.stroke(); });
    g.shadowBlur = 0;
    const gr = g.createRadialGradient(256,256,4,256,256,90);
    gr.addColorStop(0,'rgba(255,210,110,0.95)'); gr.addColorStop(1,'rgba(255,160,40,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(256,256,90,0,Math.PI*2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Stopped wristwatch prop (3:15 freeze / cracked Key#3 dial / 3:16 dawn tick). Face turned toward its ECU az. */
const Watch315: React.FC<{pos:[number,number,number]; ry:number; label:string; cracked?:boolean; crackGlow?:number; secHand?:number}> = ({pos, ry, label, cracked=false, crackGlow=0, secHand}) => {
  const tex = useMemo(()=>makeWatchTex(label, cracked), [label, cracked]);
  return (
  <group position={pos} rotation={[0.55, ry, 0]}>
    <mesh><cylinderGeometry args={[0.058,0.058,0.018,22]} /><meshStandardMaterial color="#2c2f36" metalness={0.8} roughness={0.35} /></mesh>
    <mesh position={[0,0.0105,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[0.049,22]} /><meshBasicMaterial map={tex ?? undefined} color="#ffffff" /></mesh>
    {secHand !== undefined && <group position={[0,0.013,0]} rotation={[0, secHand, 0]}>
      <mesh position={[0,0,0.020]}><boxGeometry args={[0.004,0.002,0.040]} /><meshBasicMaterial color="#ffcf6e" /></mesh>
    </group>}
    {crackGlow > 0.03 && <group position={[0,0.02,0]}>
      <mesh rotation={[-Math.PI/2,0,0]}><circleGeometry args={[0.052,22]} /><meshBasicMaterial color="#ffb84e" transparent opacity={0.35*crackGlow} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <pointLight position={[0,0.10,0.05]} intensity={1.15*crackGlow} distance={1.6} decay={1.6} color="#ffb84e" />
    </group>}
  </group>
  );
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

/** Old temple shutter: stone frame + stepped top, corrugated rolling shutter that yanks UP
 *  revealing a real 3D interior room (wooden desk, brass lamp, swinging 2700K bulb) — never a blank panel. */
const TempleShutter: React.FC<{t:number; openAmt:number}> = ({t, openAmt}) => {
  const glowTex = useMemo(()=>makeGlowTex(), []);
  const slitF = (0.85 + 0.15*Math.sin(t*7.3)) * (1-openAmt*0.7);
  const rise = openAmt * 1.52;
  return <group position={[-3.35,0,7.15]}>
    {[-0.95,0.95].map((x,i)=>(<mesh key={i} position={[x,1.15,0]} castShadow><boxGeometry args={[0.28,2.3,0.3]} /><meshStandardMaterial color="#4d4a44" roughness={0.85} /></mesh>))}
    <mesh position={[0,2.42,0]} castShadow><boxGeometry args={[2.3,0.3,0.36]} /><meshStandardMaterial color="#554f45" roughness={0.85} /></mesh>
    {[0,1,2].map((i)=>(<mesh key={i} position={[0,2.72+i*0.24,0]} castShadow><boxGeometry args={[1.7-i*0.45,0.24,0.3]} /><meshStandardMaterial color="#4a4438" roughness={0.9} /></mesh>))}
    {/* REAL interior room behind the opening (world z 5.4..7.1): floor, back/side walls, desk, swinging bulb */}
    <group>
      <mesh position={[0,0.02,-0.95]} rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[2.5,1.9]} /><meshStandardMaterial color="#4a3b28" roughness={0.8} /></mesh>
      <mesh position={[0,1.3,-1.78]}><boxGeometry args={[2.5,2.6,0.08]} /><meshStandardMaterial color="#5d4c36" roughness={0.9} /></mesh>
      {[-1.22,1.22].map((x,i)=>(<mesh key={i} position={[x,1.3,-0.95]}><boxGeometry args={[0.08,2.6,1.9]} /><meshStandardMaterial color="#54452f" roughness={0.9} /></mesh>))}
      <mesh position={[0,2.62,-0.95]}><boxGeometry args={[2.5,0.08,1.9]} /><meshStandardMaterial color="#3d3324" roughness={0.9} /></mesh>
      {/* wooden desk + papers + brass oil lamp */}
      <group position={[0,0,-1.25]}>
        <mesh position={[0,0.92,0]} castShadow><boxGeometry args={[1.5,0.07,0.55]} /><meshStandardMaterial color="#6e4f2a" roughness={0.65} /></mesh>
        {[-0.65,0.65].map((x,i)=>(<mesh key={i} position={[x,0.46,0]}><boxGeometry args={[0.08,0.92,0.45]} /><meshStandardMaterial color="#5d4222" roughness={0.7} /></mesh>))}
        <mesh position={[-0.3,0.965,0.05]} rotation={[0,0.3,0]}><boxGeometry args={[0.34,0.008,0.24]} /><meshStandardMaterial color="#e8dfc8" roughness={0.9} /></mesh>
        <mesh position={[0.25,0.965,-0.08]} rotation={[0,-0.2,0]}><boxGeometry args={[0.30,0.008,0.22]} /><meshStandardMaterial color="#ddd2b8" roughness={0.9} /></mesh>
        <group position={[0.52,0.955,0.10]}>
          <mesh position={[0,0.03,0]}><cylinderGeometry args={[0.055,0.07,0.06,10]} /><meshStandardMaterial color="#c4943a" metalness={0.85} roughness={0.3} /></mesh>
          <mesh position={[0,0.09,0]}><sphereGeometry args={[0.02,8,8]} /><meshBasicMaterial color="#ffcf7a" /></mesh>
        </group>
        {/* stacked account books */}
        {[0,1,2].map((i)=>(<mesh key={i} position={[-0.55,0.985+i*0.035,0.12]} rotation={[0,i*0.15,0]}><boxGeometry args={[0.26,0.03,0.19]} /><meshStandardMaterial color={i%2? '#7a3b2e':'#33526b'} roughness={0.8} /></mesh>))}
      </group>
      {/* swinging 2700K golden bulb on a cord from the ceiling */}
      <group position={[0,2.58,-1.05]} rotation={[0,0,Math.sin(t*1.35)*0.16]}>
        <mesh position={[0,-0.28,0]}><cylinderGeometry args={[0.008,0.008,0.56,6]} /><meshStandardMaterial color="#241a10" roughness={0.8} /></mesh>
        <mesh position={[0,-0.36,0]}><cylinderGeometry args={[0.028,0.028,0.05,8]} /><meshStandardMaterial color="#8a6f35" metalness={0.8} roughness={0.4} /></mesh>
        <mesh position={[0,-0.46,0]}><sphereGeometry args={[0.055,12,10]} /><meshBasicMaterial color="#ffca7a" /></mesh>
        <mesh position={[0,-0.46,0.03]}><planeGeometry args={[0.62,0.62]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffb35c" transparent opacity={0.55*openAmt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
      <pointLight position={[0,2.05,-1.05]} intensity={(0.5 + 2.3*openAmt) * (openAmt>0.05?1:0.28)} distance={7} decay={1.6} color="#ffb46b" />
    </group>
    {/* rolling shutter slats ride UP and bunch under the top roll as it opens */}
    <group position={[0, rise, 0.06]}>
      {[0,1,2,3,4,5].map((i)=>{ const y = 0.32+i*0.31; const bunch = Math.max(0, y - 1.78); return (
        <mesh key={i} position={[0, y - bunch*0.82*openAmt, 0]}><boxGeometry args={[1.62,0.27,0.05]} /><meshStandardMaterial color={i%2? '#4c565f':'#424b54'} metalness={0.55} roughness={0.5} /></mesh>); })}
      <mesh position={[0,0.10,0.02]}><boxGeometry args={[1.66,0.09,0.07]} /><meshStandardMaterial color="#333d47" metalness={0.65} roughness={0.4} /></mesh>
      <mesh position={[0,0.10,0.07]}><cylinderGeometry args={[0.02,0.02,0.5,8]} /><meshStandardMaterial color="#1d232a" metalness={0.7} /></mesh>
    </group>
    {/* top roll drum grows as slats roll up */}
    <mesh position={[0,2.02,0.10]} rotation={[0,0,Math.PI/2]} scale={[1+openAmt*0.15,1,1]}><cylinderGeometry args={[0.09+openAmt*0.035,0.09+openAmt*0.035,1.7,14]} /><meshStandardMaterial color="#3c454f" metalness={0.6} roughness={0.45} /></mesh>
    {openAmt < 0.6 && <mesh position={[0,0.07,0.10]}><boxGeometry args={[1.62,0.05,0.02]} /><meshBasicMaterial color="#ffca6a" transparent opacity={1-openAmt*1.4} /></mesh>}
    <mesh position={[0,0.16,0.22]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[1.7,0.55]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffb35c" transparent opacity={0.35*slitF} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    {/* golden flood is sold by the swinging interior bulb + orb glow (a cone mesh read as a solid disc end-on in QA) */}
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
  // world clock: FREEZE 10.98..16.64 (rain/lamp/steam hang mid-air), integral clock resumes without a jump
  const FREEZE_A = 10.98, FREEZE_B = 16.64;
  const fxT = t < FREEZE_A ? t : (t < FREEZE_B ? FREEZE_A : t - (FREEZE_B - FREEZE_A));
  const dawnAmt = sm01((t - 77.18) / 2.2);
  const shutterOpen = sm01((t - 43.55) / 1.35);
  const flameAmt = t < 3.84 ? sm01((t-0.7)/2.2) : 0.55;
  const flicker = Math.sin(fxT*9) > 0.97 ? 0.35 : 1;
  const bulbDim = t < 3.84 ? 0.68 : 1;
  const signTex = useMemo(()=>makeSignTex(), []);
  const menuTex = useMemo(()=>makeTimetableTex(), []);
  // STRICT TWO-SCENE ISOLATION: Scene A (TeaStall/TempleShutter/lane road) NEVER leaks into Scene B (ForestGate) and vice versa.
  const gateScene = (t >= 3.84 && t < 16.64) || t >= 67.78;
  const sceneCX = gateScene ? -12.0 : ((t >= 16.64 && t < 39.10) ? -8.5 : -1.5);
  const heavy = (t >= 16.64 && t < 39.10) || t < 3.84;
  const mistAmt = (1-dawnAmt) * (heavy ? 1 : (gateScene ? 0.6 : 0.35));
  const hemiCol = useMemo(()=>new THREE.Color('#6d8fc4'), []);
  const sunCol = useMemo(()=>new THREE.Color('#9bbce8'), []);
  const hemiWarm = useMemo(()=>new THREE.Color('#ffd9a8'), []);
  const sunWarm = useMemo(()=>new THREE.Color('#FFB86C'), []);
  const hemiC = hemiCol.clone().lerp(hemiWarm, dawnAmt);
  const sunC = sunCol.clone().lerp(sunWarm, dawnAmt);
  const noteSlide = t < 6.66 ? 0 : sm01((t - 6.66) / 1.5);
  const crackAmt = sm01((t - 63.50) / 0.55);
  const key3Amt = sm01((t - 64.85) / 1.15);
  const key2Carried = t >= 58.62 && t < 76.30;
  const krishNow = krishPosAt(t);
  const westNow = krishWestAt(t);
  const keysPos: [number,number,number] = t < 67.78 ? [-3.85, 0.98, 8.85] : (t < 73.04 ? [westNow.x - 0.30, 1.02 + Math.abs(Math.sin(t*10.5))*0.06, westNow.z + 0.38] : [-12.55, 0.98, 10.78]);
  const mt = masterTrailAt(t);
  const secHand = t >= 87.84 ? -(t - 87.84) * Math.PI * 2 : undefined;
  return <>
    <SkyDome />
    <GoldenSky amt={dawnAmt} t={t} />
    <hemisphereLight intensity={0.72 + dawnAmt*0.38} color={hemiC} groundColor={dawnAmt > 0.5 ? '#5a4630' : '#18202c'} />
    <directionalLight position={[sceneCX + 3, 8, 9]} intensity={0.75 + dawnAmt*1.45} color={sunC} />
    {dawnAmt > 0.05 && <directionalLight position={[-8.5, 4.5, -24.5]} intensity={1.85*dawnAmt} color="#ffcc7a" />}
    {!gateScene && <>
      <LaneRows />
      {t >= 16.64 && t < 39.10 && <LaneForestWest t={fxT} />}
      <TeaStall flicker={flicker} signTex={signTex} menuTex={menuTex} t={fxT} pourAmt={0} flameAmt={flameAmt} shadowAmt={0} />
      <TempleShutter t={fxT} openAmt={shutterOpen} />
      {t < 3.84 && <OwnerVeshti pos={[0.15,0,8.9]} />}
      <StreetLamps t={fxT} />
      <mesh rotation={[-Math.PI/2,0,0]} position={[0.2,0.015,9.1]}><circleGeometry args={[0.8,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.48} /></mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[-1.2,0.015,9.6]}><circleGeometry args={[0.55,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.38} /></mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[-4.2,0.014,9.8]}><circleGeometry args={[0.9,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.36} /></mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[-8.6,0.014,9.9]}><circleGeometry args={[0.8,24]} /><meshStandardMaterial color="#4a6a84" roughness={0.08} metalness={0.25} transparent opacity={0.34} /></mesh>
      <pointLight position={[0,1.95,8.9]} intensity={3.2*bulbDim} distance={8} decay={1.6} color="#ffb35c" />
      <spotLight position={[0,2.4,8.2]} angle={0.95} penumbra={0.8} intensity={1.5*bulbDim} distance={9} color="#cfe6ff" />
      <pointLight position={[-1.25,1.65,10.2]} intensity={1.4*flameAmt} distance={8} decay={1.7} color="#ffb866" />
      {t >= 16.64 && t < 52.44 && <KovilNizhal t={t} />}
      <GoldenOrb t={t} />
      {t >= 52.82 && t < 58.62 && <group position={[-3.34,1.80,8.04]} rotation={[0.4, t*0.9, 0.2]}><BrassKey scale={2.1} glow={1.2} /></group>}
      {key2Carried && <group position={keysPos} rotation={[0.3, -krishNow.ry, 0.15]}>
        <BrassKey scale={1.35} glow={0.8} />
        <group position={[0.10,-0.05,0.03]} rotation={[0,0.7,0.3]}><BrassKey scale={1.15} glow={0.7} /></group>
      </group>}
      {t >= 58.62 && t < 67.78 && <>
        {t < 64.85 && <Watch315 pos={[-3.19,1.08,8.68]} ry={1.08} label="3:15" cracked={crackAmt > 0.35} crackGlow={crackAmt} />}
        {t >= 64.75 && t < 65.55 && <group position={[-3.16,1.08,8.70]}>
          <pointLight intensity={2.4 * (1 - (t - 64.75) / 0.80)} distance={2.4} decay={1.6} color="#ffd070" />
          <mesh rotation={[0, 1.08, 0]}>
            <ringGeometry args={[0.04 + (t - 64.75) * 0.25, 0.10 + (t - 64.75) * 0.32, 24]} />
            <meshBasicMaterial color="#ffe49e" transparent opacity={Math.max(0, 1 - (t - 64.75) / 0.70)} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>}
        {key3Amt > 0.02 && <group position={[-3.14,1.08,8.72]} rotation={[0.3, t*0.8, 0.1]} scale={[key3Amt,key3Amt,key3Amt]}><BrassKey scale={0.95} glow={1.45} /></group>}
      </>}
    </>}
    {gateScene && <>
      <ForestZone t={fxT} dawn={dawnAmt} />
      <FriendGate t={t} />
      {t < 16.64 && t >= 6.40 && <NotePaper slide={noteSlide} />}
      {t >= 3.84 && t < 6.10 && <group position={[-13.36,1.14,10.85]} rotation={[0.2, 0.5 + sm01((t-4.9)/0.7)*0.7, 0.1]}><BrassKey scale={1.15} glow={1.1} /></group>}
      {t >= 10.98 && t < 16.64 && <Watch315 pos={[-12.45,1.08,9.17]} ry={1.05} label="3:15" />}
      {mt && t >= 67.78 && <OwnerVeshti pos={[mt.p[0], Math.max(0.02, mt.p[1]-0.06), mt.p[2]]} />}
      <pointLight position={[-12.8,3.2,10.6]} intensity={3.4*(1-dawnAmt*0.55)} distance={12} decay={1.4} color="#9fc8ff" />
      <pointLight position={[-15.8,2.6,10.3]} intensity={2.6*(1-dawnAmt*0.4)} distance={11} decay={1.5} color="#9fc8ff" />
      <pointLight position={[-12.85,1.55,11.35]} intensity={1.1} distance={5} decay={1.6} color="#ffd9a0" />
      {dawnAmt > 0.05 && <pointLight position={[-14.2,3.4,10.4]} intensity={2.4*dawnAmt} distance={13} decay={1.4} color="#FFB86C" />}
    </>}
    {t >= 83.46 && <Watch315 pos={[-14.88,1.08,10.20]} ry={1.08} label={t < 86.95 ? '3:15' : '3:16'} secHand={secHand} />}
    <Mist t={fxT} amt={mistAmt} cx={sceneCX} />
    <Rain t={fxT} heavy={heavy} cx={sceneCX} />
    <Ripples t={fxT} heavy={heavy} cx={sceneCX} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={2.6*bulbDim} side={1} c="#ffe1b0" />
  </>;
};

/** Narrator is off-screen VO for the whole of Part 2 — no on-camera mouth moves. */
const talkAt = (_who: string, _t: number) => 0;

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f/30;
  return <>
    {chars.map((c,i)=> <Roblox key={i} c={{...c, talk: talkAt(c.who, t)}} />)}
  </>;
};
