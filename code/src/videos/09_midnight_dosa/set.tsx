// 09 MIDNIGHT DOSA (v1) — Custom Self-Contained 3D Tamil Home Kitchen & Dining Set:
//   - Granite countertop, 2-burner gas stove with animated blue flame, black cast-iron tawa
//   - Animated flipping golden crispy dosa + stainless DOSA KARANDI (spatula)!
//   - Tall dark 'shadow' horror rig wearing a 3D WHITE KITCHEN APRON + bow tie strings in twist!
//   - Rattling stack of 3 stainless steel idli paathiram (vessels)
//   - White pickle jar (OORUGAI), red & white chutney bowls, hidden DOSA #3 clue paper tag!
//   - Wall light switch snapping OFF->ON + ceiling fluorescent tube snap flash
//   - Safe 9:16 centered canvas textures: DON'T TURN ON LIGHT!, SAAPTTU PO DA, DOSA #3, FOLLOW + COMMENT "DOSA"!
//   - Closing front wall pushed to z=20.0 (ZERO wall-blocked zoom-outs!)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {ROBLOX, MORNING_SHOTS, LIGHTS_ON_SHOTS, type Stage} from './stage';
import {TAKES} from './takes';
import {cutAt} from './cuts';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.4, side = 1, c = '#ffe4c8'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.72);
  return <pointLight position={[s.x + d.x * 1.15, s.y + 0.55, s.z + d.z * 1.15]} intensity={i} distance={3.8} decay={1.7} color={c} />;
};

function makeTex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;

  const isMorning = MORNING_SHOTS.has(n);
  const lightsOn = LIGHTS_ON_SHOTS.has(n);
  const showApron = n === 'twist_apron' || n === 'twist_flip' || n === 'twist_karandi' || n === 'q_chef' || n === 'share_both';
  const flameOn = !(n === 'world2_morn' || n === 'world2_kids' || n === 'world2_bowl' || n === 'hook_wide' && u < 0.25);
  const potsShake = (n === 'hook_pots' || n === 'world1_pots' || n === 'oneday_pots') ? Math.sin(t * 52) : 0;
  const switchOn = lightsOn || n === 'click_switch' && u > 0.32;
  const fridgeOpen = n === 'world1_fridge' || n === 'creep_fridge' || n === 'share_fridge';
  const flipPhase = n === 'twist_flip' ? Math.sin(u * Math.PI) : 0;
  const noteZ = n === 'note_slide' ? lerp(4.74, 5.02, sm(u)) : 4.96;

  // Vertical-safe 9:16 canvas textures (text inside middle 58%!)
  const warnTex = useMemo(() => makeTex(512, 320, (g, w, h) => {
    g.fillStyle = '#fff3b0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c81e1e'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = '#c81e1e'; g.font = '900 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('NO LIGHT!', 256, 108);
    g.fillStyle = '#18181b'; g.font = '800 32px sans-serif';
    g.fillText('12:00 = RUN!', 256, 182);
    g.fillStyle = '#b91c1c'; g.font = '700 24px sans-serif';
    g.fillText('DO NOT LOOK', 256, 240);
  }), []);

  const dosaTex = useMemo(() => makeTex(512, 512, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    // Radial roasted golden gradient: creamy batter inside -> crispy caramelized rim outside!
    const gr = g.createRadialGradient(cx, cy, 18, cx, cy, 248);
    gr.addColorStop(0.0, '#f3d997');
    gr.addColorStop(0.38, '#df9f44');
    gr.addColorStop(0.72, '#b96518');
    gr.addColorStop(0.92, '#7d370a');
    gr.addColorStop(1.0, '#4f2005');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // Concentric ladle-spread batter swirls!
    g.strokeStyle = 'rgba(130, 62, 12, 0.38)';
    for (let r = 28; r < 235; r += 22) {
      g.lineWidth = 4 + (r % 3);
      g.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.25) {
        const rr = r + Math.sin(a * 5 + r * 0.1) * 3.5;
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        if (a === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    }
    // Crispy golden-brown toasted bubbles & lacy spots (deterministic pseudo-random!)
    let seed = 1337;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let i = 0; i < 160; i++) {
      const ang = rnd() * Math.PI * 2;
      const rad = Math.sqrt(rnd()) * 232;
      const x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
      const sz = 2 + rnd() * 7;
      g.fillStyle = rad > 155 ? 'rgba(92, 36, 6, 0.58)' : 'rgba(166, 86, 18, 0.42)';
      g.beginPath(); g.arc(x, y, sz, 0, Math.PI * 2); g.fill();
      if (rnd() > 0.65) {
        g.fillStyle = 'rgba(255, 232, 168, 0.48)';
        g.beginPath(); g.arc(x - 1, y - 1, sz * 0.45, 0, Math.PI * 2); g.fill();
      }
    }
  }), []);

  const dosaNoteTex = useMemo(() => makeTex(512, 260, (g, w, h) => {
    g.fillStyle = '#fffdf0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#16a34a'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#14532d'; g.font = '900 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('SAAPTTU', 256, 94);
    g.fillText('PO DA :)', 256, 166);
  }), []);

  const clueTex = useMemo(() => makeTex(256, 128, (g, w, h) => {
    g.fillStyle = '#fef08a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ca8a04'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#111827'; g.font = '900 42px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('DOSA #3', 128, 66);
  }), []);

  const ctaTex = useMemo(() => makeTex(512, 320, (g, w, h) => {
    g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#facc15'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = '#ef4444'; g.font = '900 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('NEXT: 12:00', 256, 94);
    g.fillStyle = '#ffffff'; g.font = '800 32px sans-serif';
    g.fillText('BIRIYANI PEI?', 256, 174);
    g.fillStyle = '#facc15'; g.font = '800 24px sans-serif';
    g.fillText('WHO ATE #1 & #2?', 256, 236);
  }), []);

  const clock1159 = useMemo(() => makeTex(256, 112, (g) => {
    g.fillStyle = '#0c0d12'; g.fillRect(0, 0, 256, 112);
    g.fillStyle = '#4bff7c'; g.font = '900 72px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('11:59', 128, 58);
  }), []);

  const clock1200 = useMemo(() => makeTex(256, 112, (g) => {
    g.fillStyle = '#180508'; g.fillRect(0, 0, 256, 112);
    g.fillStyle = '#ff2929'; g.font = '900 72px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('12:00', 128, 58);
  }), []);

  const clockIs12 = !(n === 'oneday_clock' && u < 0.42);
  const bg = isMorning ? '#f3ece0' : lightsOn ? '#2c2924' : '#080e1c';

  return (<>
    <color attach="background" args={[bg]} />
    <fog attach="fog" args={[bg, 10, 28]} />

    {/* Tamil Kitchen Room Shell */}
    <group>
      {/* Tiled Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 11.5]} receiveShadow>
        <planeGeometry args={[5.4, 17.0]} />
        <meshStandardMaterial color={isMorning ? '#d5cec2' : lightsOn ? '#5f564a' : '#252f42'} roughness={0.46} />
      </mesh>
      {/* Ceiling */}
      <mesh position={[0, 3.16, 11.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 17.0]} />
        <meshStandardMaterial color={isMorning ? '#fff9ee' : lightsOn ? '#e8e2d8' : '#182032'} roughness={0.85} />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-2.68, 1.58, 11.5]} receiveShadow>
        <boxGeometry args={[0.08, 3.16, 17.0]} />
        <meshStandardMaterial color={isMorning ? '#f4ebd9' : lightsOn ? '#b9a88d' : '#1f2839'} roughness={0.82} />
      </mesh>
      {/* Right Wall */}
      <mesh position={[2.68, 1.58, 11.5]} receiveShadow>
        <boxGeometry args={[0.08, 3.16, 17.0]} />
        <meshStandardMaterial color={isMorning ? '#f4ebd9' : lightsOn ? '#b9a88d' : '#1f2839'} roughness={0.82} />
      </mesh>
      {/* Back Kitchen Wall */}
      <mesh position={[0, 1.58, 3.16]} receiveShadow>
        <boxGeometry args={[5.4, 3.16, 0.12]} />
        <meshStandardMaterial color={isMorning ? '#efe4cf' : lightsOn ? '#a9987e' : '#1c2436'} roughness={0.82} />
      </mesh>
      {/* Far Front Closing Wall (z=20.0 -> ZERO camera blocks!) */}
      <mesh position={[0, 1.58, 20.0]}>
        <boxGeometry args={[5.4, 3.16, 0.12]} />
        <meshStandardMaterial color="#151b28" />
      </mesh>

      {/* Grilled Tamil Kitchen Window */}
      <group position={[-1.35, 1.72, 3.24]}>
        <mesh><planeGeometry args={[1.05, 1.15]} /><meshBasicMaterial color={isMorning ? '#fff5cc' : '#1a325c'} /></mesh>
        {[-0.28, 0, 0.28].map((gx, i) => (
          <mesh key={i} position={[gx, 0, 0.02]}><boxGeometry args={[0.03, 1.16, 0.03]} /><meshStandardMaterial color="#2b303a" /></mesh>
        ))}
      </group>

      {/* Digital Wall Clock */}
      <group position={[0.30, 2.38, 3.28]}>
        <mesh><boxGeometry args={[0.68, 0.32, 0.08]} /><meshStandardMaterial color="#181c24" /></mesh>
        <mesh position={[0, 0, 0.044]}><planeGeometry args={[0.60, 0.25]} /><meshBasicMaterial map={clockIs12 ? clock1200 : clock1159} /></mesh>
      </group>

      {/* Wall Warning Note (world3) */}
      <mesh position={[1.15, 1.58, 3.30]}>
        <planeGeometry args={[0.88, 0.56]} />
        <meshBasicMaterial map={warnTex} />
      </mesh>

      {/* CTA Plaque shown brightly in final beat! */}
      {n === 'cta_sign' && (
        <mesh position={[-0.25, 1.58, 3.34]}>
          <planeGeometry args={[1.08, 0.68]} />
          <meshBasicMaterial map={ctaTex} />
        </mesh>
      )}

      {/* Overhead Fluorescent Tube Fixtures */}
      {[6.2, 9.8].map((fz, i) => (
        <group key={i} position={[0, 3.06, fz]}>
          <mesh><boxGeometry args={[1.35, 0.06, 0.18]} /><meshStandardMaterial color="#4b5360" /></mesh>
          <mesh position={[0, -0.04, 0]}>
            <boxGeometry args={[1.22, 0.03, 0.10]} />
            <meshBasicMaterial color={lightsOn ? '#fffbe6' : '#3a4a6a'} />
          </mesh>
          <pointLight
            position={[0, -0.38, 0]}
            intensity={isMorning ? 2.5 : lightsOn ? 2.6 : 0.45}
            distance={8.5}
            decay={1.4}
            color={isMorning ? '#fff4d4' : lightsOn ? '#ffefd2' : '#7a9be0'}
          />
        </group>
      ))}

      {/* Granite Kitchen Counter */}
      <group position={[-0.25, 0, 4.65]}>
        {/* Cabinet base */}
        <mesh position={[0, 0.43, 0]} castShadow receiveShadow><boxGeometry args={[3.2, 0.86, 0.78]} /><meshStandardMaterial color="#6e472d" roughness={0.78} /></mesh>
        {/* Black granite slab */}
        <mesh position={[0, 0.88, 0.02]} receiveShadow><boxGeometry args={[3.3, 0.06, 0.84]} /><meshStandardMaterial color="#1f2329" roughness={0.28} metalness={0.2} /></mesh>
      </group>

      {/* 2-Burner Stainless Gas Stove + Blue Flame */}
      <group position={[-0.25, 0.91, 4.65]}>
        <mesh castShadow><boxGeometry args={[0.72, 0.08, 0.46]} /><meshStandardMaterial color="#9ea8b4" metalness={0.72} roughness={0.28} /></mesh>
        {flameOn && (
          <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.09, 0.135, 24]} />
            <meshBasicMaterial color={Math.sin(t * 28) > 0 ? '#38bdf8' : '#0284c7'} side={THREE.DoubleSide} />
          </mesh>
        )}
        {/* Black Cast-Iron Dosa Tawa */}
        <mesh position={[0, 0.09, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.22, 0.025, 24]} />
          <meshStandardMaterial color="#16191e" roughness={0.55} metalness={0.45} />
        </mesh>
        {/* Crispy Realistic Golden Roast Dosa (swirl batter + toasted bubbles + thin lacy rim!) */}
        <mesh
          position={[0, 0.112 + flipPhase * 0.42, 0]}
          rotation={[flipPhase * Math.PI, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.215, 0.212, 0.008, 32]} />
          <meshStandardMaterial
            map={dosaTex}
            color="#fff4de"
            emissive="#6e3505"
            emissiveIntensity={0.14}
            roughness={0.52}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Tall Dark Shadow's 3D White Kitchen Apron (proud at z=0.42 so ZERO dark chest clips through!) */}
      {showApron && (
        <group position={[-0.25, 0, 4.10]}>
          {/* Crisp white front apron cleanly ahead of dark torso */}
          <mesh position={[0, 1.04, 0.42]} castShadow>
            <boxGeometry args={[0.72, 0.86, 0.04]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.68} />
          </mesh>
          {/* Left/right shoulder straps */}
          <mesh position={[-0.24, 1.54, 0.41]}><boxGeometry args={[0.07, 0.24, 0.035]} /><meshStandardMaterial color="#f1f5f9" /></mesh>
          <mesh position={[0.24, 1.54, 0.41]}><boxGeometry args={[0.07, 0.24, 0.035]} /><meshStandardMaterial color="#f1f5f9" /></mesh>
          {/* Front apron pocket */}
          <mesh position={[0, 0.90, 0.448]}>
            <boxGeometry args={[0.36, 0.20, 0.022]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.72} />
          </mesh>
          {/* Bright red chef waistband ribbon */}
          <mesh position={[0, 1.26, 0.448]}>
            <boxGeometry args={[0.70, 0.055, 0.022]} />
            <meshBasicMaterial color="#dc2626" />
          </mesh>
        </group>
      )}

      {/* Gleaming Metal Dosa Karandi (Spatula) cleanly visible beside dosa! */}
      {(n === 'shadow_blade' || n === 'twist_karandi' || n === 'twist_apron' || n === 'twist_flip' || n === 'q_chef') && (
        <group position={[0.16, 1.22 + flipPhase * 0.16, 4.72]} rotation={[0.35 - flipPhase * 0.75, 0, -0.32]}>
          <mesh><boxGeometry args={[0.032, 0.42, 0.018]} /><meshStandardMaterial color="#e2e8f0" metalness={0.78} roughness={0.22} /></mesh>
          <mesh position={[0, 0.22, 0]}><boxGeometry args={[0.16, 0.12, 0.016]} /><meshStandardMaterial color="#f8fafc" metalness={0.72} roughness={0.20} /></mesh>
        </group>
      )}

      {/* Stack of 3 Stainless Steel Idli Paathiram (rattling!) */}
      <group position={[-1.25 + potsShake * 0.02, 0.91, 4.65]} rotation={[0, 0, potsShake * 0.08]}>
        {[0, 0.17, 0.32].map((py, i) => (
          <mesh key={i} position={[0, py + 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.18 - i * 0.025, 0.16 - i * 0.025, 0.15, 20]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.78} roughness={0.24} />
          </mesh>
        ))}
      </group>

      {/* White Pickle Jar (OORUGAI) + Chutney Bowls + Steel Plate w/ Crispy Rolled Roast Dosa! */}
      <group position={[0.48, 0.91, 4.76]}>
        {/* Shiny stainless steel tiffin plate with rolled golden roast dosa */}
        {(n === 'note_dosa' || n === 'q_dosa' || n === 'note_clue' || n === 'share_clue') && (
          <group position={[-0.26, 0.015, 0.06]}>
            <mesh><cylinderGeometry args={[0.18, 0.15, 0.018, 24]} /><meshStandardMaterial color="#cbd5e1" metalness={0.82} roughness={0.22} /></mesh>
            {/* Crispy golden rolled dosa resting on plate! */}
            <mesh position={[0, 0.042, 0]} rotation={[0, 0.35, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.024, 0.048, 0.29, 20]} />
              <meshStandardMaterial map={dosaTex} color="#fff2d6" roughness={0.48} metalness={0.06} />
            </mesh>
          </group>
        )}
        {/* Red chutney bowl */}
        <mesh position={[-0.08, 0.04, 0]}><cylinderGeometry args={[0.09, 0.07, 0.07, 16]} /><meshStandardMaterial color="#e2e8f0" /></mesh>
        <mesh position={[-0.08, 0.078, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.078, 16]} /><meshBasicMaterial color="#dc2626" /></mesh>
        {/* White coconut chutney bowl */}
        <mesh position={[0.14, 0.04, -0.02]}><cylinderGeometry args={[0.085, 0.068, 0.07, 16]} /><meshStandardMaterial color="#e2e8f0" /></mesh>
        <mesh position={[0.14, 0.078, -0.02]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.072, 16]} /><meshBasicMaterial color="#f8fafc" /></mesh>
        {/* OORUGAI pickle jar */}
        <mesh position={[0.30, 0.11, -0.10]}><cylinderGeometry args={[0.075, 0.075, 0.22, 16]} /><meshStandardMaterial color="#f59e0b" roughness={0.35} /></mesh>
        <mesh position={[0.30, 0.23, -0.10]}><cylinderGeometry args={[0.078, 0.078, 0.04, 16]} /><meshStandardMaterial color="#dc2626" /></mesh>
      </group>

      {/* SAAPTTU PO DA note raised proudly above counter edge so 100% of text is readable! */}
      {(n === 'note_slide' || n === 'note_dosa' || n === 'q_dosa') && (
        <mesh position={[-0.25, 1.12, noteZ + 0.08]} rotation={[-0.42, 0, 0]}>
          <planeGeometry args={[0.64, 0.34]} />
          <meshBasicMaterial map={dosaNoteTex} />
        </mesh>
      )}

      {/* Secret Engagement Clue Paper Tag: DOSA #3! */}
      <mesh position={[0.86, 0.922, 4.88]} rotation={[-Math.PI / 2 + 0.18, 0, 0]}>
        <planeGeometry args={[0.32, 0.16]} />
        <meshBasicMaterial map={clueTex} />
      </mesh>

      {/* Wall Light Switch Box (x=-2.54, faces +x!) */}
      <group position={[-2.56, 1.25, 7.65]} rotation={[0, Math.PI / 2, 0]}>
        <mesh><boxGeometry args={[0.20, 0.28, 0.04]} /><meshStandardMaterial color="#f1f5f9" roughness={0.45} /></mesh>
        <mesh position={[0, 0, 0.032]} rotation={[switchOn ? -0.35 : 0.35, 0, 0]}>
          <boxGeometry args={[0.07, 0.12, 0.04]} />
          <meshStandardMaterial color={switchOn ? '#22c55e' : '#ef4444'} />
        </mesh>
      </group>

      {/* Big Home Fridge (right wall, faces -x!) */}
      <group position={[2.22, 0, 7.45]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 1.02, 0]} castShadow><boxGeometry args={[0.86, 2.04, 0.72]} /><meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.28} /></mesh>
        {fridgeOpen && (
          <mesh position={[0, 1.02, 0.37]}>
            <planeGeometry args={[0.72, 1.85]} />
            <meshBasicMaterial color="#fff3b8" />
          </mesh>
        )}
      </group>
    </group>

    {/* Ambient & Storytelling Lighting (capped <= 3.1 -> zero white blowout!) */}
    <ambientLight intensity={isMorning ? 0.85 : lightsOn ? 0.78 : 0.34} color={isMorning ? '#fff6e3' : lightsOn ? '#fff2d8' : '#7b96cc'} />
    <hemisphereLight args={[lightsOn ? '#fff5df' : '#6f92cc', '#222836', lightsOn ? 0.65 : 0.32]} />
    {/* Cool rim behind tall dark 'shadow' head during horror cuts */}
    {(n === 'price_shadow' || n === 'price_head' || n === 'shadow_loom' || n === 'shadow_head' || n === 'shadow_blade') && (
      <pointLight position={[-0.25, 2.05, 3.60]} intensity={3.1} distance={4.4} decay={1.5} color="#7aa8ff" />
    )}
    {/* Focused warm key on stove / dosa flip / note */}
    {(n === 'twist_flip' || n === 'note_slide' || n === 'note_dosa' || n === 'note_clue' || n === 'q_dosa' || n === 'share_clue') && (
      <pointLight position={[0.25, 1.48, 5.25]} intensity={1.9} distance={3.8} decay={1.6} color="#ffe3b0" />
    )}
    {/* Warm glowing spill when fridge cracks open */}
    {fridgeOpen && <pointLight position={[1.45, 1.15, 7.45]} intensity={2.2} distance={4.0} decay={1.6} color="#ffeaa0" />}
    <FaceKey n={n} cam={cam} i={lightsOn ? 2.2 : 2.0} c={lightsOn ? '#fff0d6' : '#dfeaff'} />
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c, i) => <Roblox key={c.who + String(i)} c={c} />)}</>);
