// Hostel 2AM Knock — procedural multi-part 3D hostel dorm study room connected through an open
// corridor archway into a tiled bathroom zone. All props self-authored; all surfaces CanvasTexture
// PBR (map + bumpMap + roughnessMap, anisotropy=8). Echo Warden = custom floating horizontal
// antagonist with oversized glowing round spectacles + tattered robe (emerges behind the boys).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {ROBLOX, wardenAt, type Stage} from './stage';
import {TAKES} from './takes';
import {WORDS} from './timeline';
import {setupAt} from '../../engine/camera/camera';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// Spoken knock cues (provisional WORDS; re-locks automatically when timeline is re-timed to real voice).
const KNOCK_TS: number[] = WORDS.filter((w) => w[0].startsWith('Knock')).map((w) => w[1]);
const THATTI_T = WORDS.find((w) => w[0].startsWith('thatti'))?.[1] ?? 32.72;
const SHAKE_TS: number[] = [...KNOCK_TS, THATTI_T, 8.95];

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.0, side = 1, c = '#ffe1b0'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.75);
  return <pointLight position={[s.x + d.x * 1.15, s.y + 0.55, s.z + d.z * 1.15]} intensity={i} distance={5.0} decay={1.6} color={c} />;
};

// ---------- PBR CanvasTexture painters ----------
function seeded(seed0: number) { let s = seed0 >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function paintWood(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(11);
  g.fillStyle = '#6e4a26'; g.fillRect(0, 0, 512, 512);
  for (let p = 0; p < 6; p++) {
    const y = p * 86; g.fillStyle = ['#7a5230', '#654321', '#75502c', '#5f3d1e'][p % 4]; g.fillRect(0, y, 512, 84);
    for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(${40 + R() * 60},${26 + R() * 36},${10 + R() * 18},${0.25 + R() * 0.4})`; g.lineWidth = 1 + R() * 2.4;
      g.beginPath(); const yy = y + 8 + R() * 68; g.moveTo(0, yy); g.bezierCurveTo(150, yy + (R() - 0.5) * 9, 340, yy + (R() - 0.5) * 9, 512, yy + (R() - 0.5) * 6); g.stroke(); }
    for (let i = 0; i < 3; i++) { const kx = R() * 512, ky = y + 18 + R() * 48; g.strokeStyle = 'rgba(46,29,12,0.65)'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(kx, ky, 7 + R() * 8, 4 + R() * 5, 0, 0, Math.PI * 2); g.stroke(); }
    g.fillStyle = 'rgba(24,14,5,0.85)'; g.fillRect(0, y + 84, 512, 2);
  }
  return c;
}
function paintPlaster(base = '#8a7a63', dark = '#77664f'): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(23);
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,244,220,0.07)' : 'rgba(40,30,18,0.08)'; g.fillRect(R() * 512, R() * 512, 1 + R() * 3, 1 + R() * 3); }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(60,48,32,${0.03 + R() * 0.06})`; g.beginPath(); g.ellipse(R() * 512, R() * 512, 22 + R() * 70, 14 + R() * 40, R(), 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = 'rgba(52,40,26,0.35)'; g.lineWidth = 1.4;
  for (let i = 0; i < 5; i++) { let x = R() * 512, y = R() * 300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (R() - 0.5) * 46; y += 22 + R() * 34; g.lineTo(x, y); } g.stroke(); }
  const gr = g.createLinearGradient(0, 380, 0, 512); gr.addColorStop(0, 'rgba(64,50,34,0)'); gr.addColorStop(1, dark); g.globalAlpha = 0.16; g.fillStyle = gr; g.fillRect(0, 380, 512, 132); g.globalAlpha = 1;
  return c;
}
function paintTileFloor(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(37);
  g.fillStyle = '#49606a'; g.fillRect(0, 0, 512, 512);
  const cols = ['#9db8bd', '#8fa9b2', '#a7c0c2', '#93adb4'];
  for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
    g.fillStyle = cols[(tx + ty * 4) % 4]; g.fillRect(tx * 128 + 3, ty * 128 + 3, 122, 122);
    for (let i = 0; i < 320; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(30,50,58,0.08)'; g.fillRect(tx * 128 + R() * 122, ty * 128 + R() * 122, 2, 2); }
    g.strokeStyle = 'rgba(230,245,248,0.20)'; g.lineWidth = 5; g.beginPath(); g.moveTo(tx * 128 + 16, ty * 128 + 12); g.lineTo(tx * 128 + 66, ty * 128 + 12); g.stroke();
  }
  for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(190,225,235,${0.05 + R() * 0.08})`; g.beginPath(); g.ellipse(R() * 512, R() * 512, 20 + R() * 60, 10 + R() * 26, R(), 0, Math.PI * 2); g.fill(); }
  return c;
}
function paintTileWall(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(41);
  g.fillStyle = '#5d737b'; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 8; r++) { const off = (r % 2) * 64; for (let col = -1; col < 5; col++) {
    g.fillStyle = ['#b8d2d0', '#a9c6c6', '#c1d9d7'][((col + r) % 3 + 3) % 3]; g.fillRect(col * 128 + off + 3, r * 64 + 3, 122, 58);
    for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(col * 128 + off + R() * 120, r * 64 + R() * 56, 2, 2); }
  } }
  return c;
}
function paintBedding(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!; const R = seeded(53);
  g.fillStyle = '#3d5a80'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#46688f' : '#37516f'; g.fillRect(0, i * 32, 256, 16); }
  for (let i = 0; i < 1600; i++) { g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(R() * 256, R() * 256, 2, 2); }
  return c;
}
function paintScreen(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d')!; const R = seeded(67);
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#16283f'; g.fillRect(0, 0, 512, 44);
  g.fillStyle = '#ff5f57'; g.beginPath(); g.arc(24, 22, 7, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#febc2e'; g.beginPath(); g.arc(48, 22, 7, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#28c840'; g.beginPath(); g.arc(72, 22, 7, 0, Math.PI * 2); g.fill();
  const cols = ['#7ee787', '#79c0ff', '#d2a8ff', '#ffa657', '#a5d6ff'];
  for (let i = 0; i < 11; i++) { const y = 66 + i * 20; let x = 24 + (i % 3) * 26;
    for (let k = 0; k < 3 + R() * 3; k++) { const w = 30 + R() * 80; g.fillStyle = cols[Math.floor(R() * cols.length)]; g.globalAlpha = 0.85; g.fillRect(x, y, w, 8); g.globalAlpha = 1; x += w + 14; if (x > 430) break; } }
  g.fillStyle = '#ffffff'; g.font = 'bold 54px sans-serif'; g.textAlign = 'right'; g.fillText('2:00 AM', 488, 302);
  g.fillStyle = '#ff6b5e'; g.beginPath(); g.arc(492, 66, 6, 0, Math.PI * 2); g.fill();
  return c;
}
function paintClock(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = '#ece5d4'; g.beginPath(); g.arc(128, 128, 122, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#2b2b30'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 116, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#2b2b30';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.save(); g.translate(128, 128); g.rotate(a); g.fillRect(-4, -108, 8, i % 3 === 0 ? 24 : 14); g.restore(); }
  g.strokeStyle = '#1c1c22'; g.lineCap = 'round';
  g.lineWidth = 13; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(Math.PI / 3) * 62, 128 - Math.cos(Math.PI / 3) * 62); g.stroke(); // hour hand at 2:00
  g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 36); g.stroke();
  g.fillStyle = '#1c1c22'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('2:00', 128, 196);
  return c;
}
function paintSpectacles(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 128);
  g.strokeStyle = '#8ef4ff'; g.lineWidth = 10; g.shadowColor = '#54e0ff'; g.shadowBlur = 16;
  g.beginPath(); g.arc(70, 64, 40, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(186, 64, 40, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(110, 58); g.lineTo(146, 58); g.stroke();
  g.shadowBlur = 0;
  return c;
}
function paintSign(text: string, sub: string): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d')!;
  g.fillStyle = '#22303a'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#cfe6ee'; g.lineWidth = 6; g.strokeRect(10, 10, 492, 140);
  g.fillStyle = '#f2f8fa'; g.font = 'bold 58px sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 82);
  g.fillStyle = '#9fc8d8'; g.font = 'bold 30px sans-serif'; g.fillText(sub, 256, 128);
  return c;
}
function paintPoster(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 384; const g = c.getContext('2d')!; const R = seeded(71);
  g.fillStyle = '#e8dfc8'; g.fillRect(0, 0, 256, 384);
  g.fillStyle = '#8a3324'; g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#fff4e0'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('EXAM WEEK', 128, 42);
  g.fillStyle = '#33414e';
  for (let i = 0; i < 9; i++) g.fillRect(28, 92 + i * 28, 140 + R() * 60, 10);
  g.fillStyle = '#8a3324'; g.font = 'bold 44px sans-serif'; g.fillText('214', 128, 356);
  return c;
}
function texFrom(canvas: HTMLCanvasElement, rx = 1, ry = 1): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
type TexSet = {woodFloor: THREE.CanvasTexture; wood: THREE.CanvasTexture; plaster: THREE.CanvasTexture; plasterDark: THREE.CanvasTexture;
  tileFloor: THREE.CanvasTexture; tileWall: THREE.CanvasTexture; bedding: THREE.CanvasTexture; screen: THREE.CanvasTexture;
  clock: THREE.CanvasTexture; spect: THREE.CanvasTexture; doorSign: THREE.CanvasTexture; roomSign: THREE.CanvasTexture; poster: THREE.CanvasTexture};
function makeAllTex(): TexSet {
  if (typeof document === 'undefined') return {} as TexSet;
  const wood = paintWood(), plaster = paintPlaster(), plasterD = paintPlaster('#6f6250', '#55483a'), tf = paintTileFloor(), tw = paintTileWall();
  return {woodFloor: texFrom(wood, 5, 5), wood: texFrom(wood, 1, 1), plaster: texFrom(plaster, 4, 2), plasterDark: texFrom(plasterD, 3, 2),
    tileFloor: texFrom(tf, 3, 4), tileWall: texFrom(tw, 5, 2), bedding: texFrom(paintBedding(), 2, 2), screen: texFrom(paintScreen()),
    clock: texFrom(paintClock()), spect: texFrom(paintSpectacles()), doorSign: texFrom(paintSign('BATHROOM', '2 AM KNOCK ZONE')),
    roomSign: texFrom(paintSign('HOSTEL  ROOM 214', 'STUDY  -  MAGGI  -  NO GHOSTS')), poster: texFrom(paintPoster())};
}
function makeGlowTex(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,244,200,1)'); gr.addColorStop(0.35, 'rgba(255,220,150,0.5)'); gr.addColorStop(1, 'rgba(255,210,130,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// PBR material shorthand: map + bumpMap + roughnessMap all from the same painted canvas texture.
const Mat: React.FC<{tex: THREE.Texture; c?: string; r?: number; m?: number; e?: string; ei?: number; b?: number; o?: number}> =
  ({tex, c = '#ffffff', r = 0.82, m = 0.02, e, ei = 0, b = 0.5, o = 1}) => (
    <meshStandardMaterial map={tex} bumpMap={tex} roughnessMap={tex} bumpScale={b} roughness={r} metalness={m}
      color={c} emissive={e ?? '#000000'} emissiveIntensity={ei} transparent={o < 1} opacity={o} />);

const BOOK_COLS = ['#7a3b2e', '#33526b', '#2e5a44', '#8a6d2f', '#5b3a6e', '#274156'];
const SHELF_BOOKS: [number, number, string][] = [];
{ let x = -0.82; const R = seeded(97); for (let row = 0; row < 3; row++) { x = -0.55; while (x < 0.5) { const w = 0.05 + R() * 0.05, h = 0.24 + R() * 0.13; SHELF_BOOKS.push([x + w / 2, row, BOOK_COLS[Math.floor(R() * BOOK_COLS.length)]]); x += w + 0.015; } } }
const STEAM_SEEDS: [number, number][] = Array.from({length: 9}, (_, i) => [((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1, (i * 0.37) % 1]);
const MIST_SEEDS: [number, number, number][] = Array.from({length: 10}, (_, i) => [Math.sin(i * 7.3) * 0.55, Math.cos(i * 3.1) * 0.3, -0.4 - (i % 4) * 0.3]);

// ---------- bathroom stall door (knock shake + expanding knock rings + frosted vent spectacles) ----------
const BathroomDoor: React.FC<{t: number; shake: number; vent: number; tex: TexSet; glowTex: THREE.CanvasTexture | null}> = ({t, shake, vent, tex, glowTex}) => (
  <group position={[5.0, 0, 5.02]} rotation={[shake, 0, 0]}>
    {/* frame */}
    {[-0.56, 0.56].map((x, i) => (<mesh key={i} position={[x, 1.08, 0.03]} castShadow><boxGeometry args={[0.12, 2.16, 0.12]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>))}
    <mesh position={[0, 2.2, 0.03]}><boxGeometry args={[1.24, 0.12, 0.12]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>
    {/* panel with vertical slats */}
    <mesh position={[0, 1.05, 0.06]} castShadow receiveShadow><boxGeometry args={[1.0, 2.1, 0.06]} /><Mat tex={tex.wood} c="#9a7a54" r={0.62} m={0.08} /></mesh>
    {[-0.34, -0.17, 0, 0.17, 0.34].map((x, i) => (<mesh key={i} position={[x, 0.85, 0.1]}><boxGeometry args={[0.035, 1.5, 0.02]} /><Mat tex={tex.wood} c="#6e5638" r={0.7} /></mesh>))}
    {/* frosted vent window (upper) — Warden spectacles glow through it before the twist */}
    <mesh position={[0, 1.68, 0.095]}><boxGeometry args={[0.56, 0.42, 0.015]} /><meshStandardMaterial color="#cfe8e2" emissive="#9fd8cc" emissiveIntensity={0.25 + vent * 1.4} roughness={0.4} transparent opacity={0.92} /></mesh>
    {[-0.14, 0.14].map((x, i) => (<mesh key={i} position={[x, 1.68, 0.11]}><torusGeometry args={[0.085, 0.016, 8, 20]} /><meshBasicMaterial color="#8ef4ff" transparent opacity={vent * 0.95} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>))}
    <mesh position={[0, 1.68, 0.115]}><planeGeometry args={[0.62, 0.62]} /><meshBasicMaterial map={glowTex ?? undefined} color="#9fe8ff" transparent opacity={vent * 0.4} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    {/* latch + handle */}
    <mesh position={[-0.38, 1.08, 0.11]}><boxGeometry args={[0.09, 0.22, 0.03]} /><meshStandardMaterial color="#8f979e" metalness={0.85} roughness={0.3} /></mesh>
    <mesh position={[-0.38, 1.08, 0.16]} rotation={[0, 0, 0.5]}><boxGeometry args={[0.2, 0.035, 0.035]} /><meshStandardMaterial color="#c7ced4" metalness={0.9} roughness={0.25} /></mesh>
    <mesh position={[-0.3, 1.08, 0.14]}><sphereGeometry args={[0.028, 10, 8]} /><meshStandardMaterial color="#39424a" metalness={0.8} roughness={0.35} /></mesh>
    {/* sign plate */}
    <mesh position={[0, 2.02, 0.1]}><boxGeometry args={[0.78, 0.24, 0.02]} /><meshStandardMaterial color="#ffffff" map={tex.doorSign} bumpMap={tex.doorSign} roughnessMap={tex.doorSign} bumpScale={0.3} roughness={0.5} /></mesh>
    {/* expanding knock rings on the panel face at each spoken Knock / thatti */}
    {SHAKE_TS.map((kt, i) => {
      const dt = t - kt; if (dt < 0 || dt > 0.55) return null;
      const r = 0.08 + dt * 0.55;
      return <mesh key={i} position={[0.1, 1.3, 0.13]}><ringGeometry args={[r * 0.82, r, 24]} /><meshBasicMaterial color="#ffe9b0" transparent opacity={(1 - dt / 0.55) * 0.75} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>;
    })}
  </group>
);

// ---------- cracked senior spectacles (world fall @12.1, then stays on wet tiles) ----------
const CrackedGlasses: React.FC<{t: number}> = ({t}) => {
  const drop = Math.min(1, Math.max(0, (t - 11.95) / 0.4));
  const bounce = t > 12.35 ? Math.abs(Math.sin((t - 12.35) * 10)) * Math.exp(-(t - 12.35) * 3) * 0.035 : 0;
  const y = t < 8.2 ? -1 : drop < 1 ? 1.02 - drop * 0.97 : 0.05 + bounce;
  const tilt = drop * -Math.PI / 2 + (1 - drop) * 0.5;
  const spin = t < 8.2 || t >= 12.35 ? 0 : (t - 11.95) * 6;
  return (
    <group position={[4.55, y, 5.92]} rotation={[tilt, spin + 0.4, 0]}>
      {[-0.085, 0.085].map((x, i) => (<group key={i} position={[x, 0, 0]}>
        <mesh><torusGeometry args={[0.072, 0.011, 8, 22]} /><meshStandardMaterial color="#1d2126" metalness={0.85} roughness={0.3} /></mesh>
        <mesh><circleGeometry args={[0.062, 20]} /><meshStandardMaterial color="#cfe4ea" metalness={0.4} roughness={0.15} transparent opacity={0.38} /></mesh>
      </group>))}
      {/* crack web on the right lens (visible in the glasses ECU) */}
      <group position={[0.085, 0, 0.004]}>
        {[[0.5, 0.6], [2.4, 0.55], [4.2, 0.6], [5.6, 0.5]].map((p, i) => (
          <mesh key={i} position={[Math.cos(p[0]) * 0.028, Math.sin(p[0]) * 0.028, 0]} rotation={[0, 0, p[0]]}><boxGeometry args={[p[1] * 0.06, 0.004, 0.002]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.9} /></mesh>))}
      </group>
      <mesh position={[0, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.009, 0.009, 0.05, 8]} /><meshStandardMaterial color="#1d2126" metalness={0.85} /></mesh>
      {[-0.16, 0.16].map((x, i) => (<mesh key={i} position={[x, 0.03, -0.07]} rotation={[Math.PI / 2.4, 0, i === 0 ? 0.25 : -0.9]}><boxGeometry args={[0.014, 0.13, 0.008]} /><meshStandardMaterial color="#1d2126" metalness={0.85} /></mesh>))}
    </group>
  );
};

// ---------- Echo Warden: floating horizontal spectacles ghost (custom multi-part prop) ----------
const EchoWarden: React.FC<{t: number; glowTex: THREE.CanvasTexture | null; btex: THREE.Texture}> = ({t, glowTex, btex}) => {
  const mist = useMemo(() => MIST_SEEDS, []);
  const w = wardenAt(t);
  if (w.amt <= 0.01) return null;
  const amt = w.amt;
  const bob = Math.sin(t * 1.7) * 0.045;
  const robeO = 0.92 * amt;
  return (
    <group position={[w.p[0], w.p[1] + bob, w.p[2]]} rotation={[0, w.ry, 0.04 * Math.sin(t * 0.9)]}>
      {/* head at group origin — takes anchors (wardenHead/wardenSpect) solve on this point */}
      <mesh castShadow><sphereGeometry args={[0.26, 18, 14]} /><meshStandardMaterial color="#a8bfb4" roughness={0.55} metalness={0.05} transparent opacity={amt} /></mesh>
      <mesh position={[0, 0.1, -0.05]} scale={[1.02, 0.72, 1.02]}><sphereGeometry args={[0.265, 16, 12]} /><meshStandardMaterial color="#23282c" roughness={0.9} transparent opacity={amt} /></mesh>
      {/* oversized glowing round spectacles facing +z (toward camera) */}
      {[-0.115, 0.115].map((x, i) => (<group key={i} position={[x, 0.02, 0.235]}>
        <mesh><torusGeometry args={[0.105, 0.018, 10, 26]} /><meshStandardMaterial color="#123238" emissive="#46e6ff" emissiveIntensity={2.2 * amt} metalness={0.6} roughness={0.3} transparent opacity={amt} /></mesh>
        <mesh><circleGeometry args={[0.092, 22]} /><meshBasicMaterial color="#7ef2ff" transparent opacity={0.30 * amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
        <mesh position={[0, 0.01, 0.012]}><sphereGeometry args={[0.022, 8, 6]} /><meshBasicMaterial color="#d9fdff" transparent opacity={0.95 * amt} /></mesh>
      </group>))}
      <mesh position={[0, 0.045, 0.24]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.013, 0.013, 0.07, 8]} /><meshStandardMaterial color="#123238" emissive="#46e6ff" emissiveIntensity={1.8 * amt} transparent opacity={amt} /></mesh>
      {[-0.225, 0.225].map((x, i) => (<mesh key={i} position={[x, 0.05, 0.12]} rotation={[0.5, 0, i === 0 ? 0.35 : -0.35]}><cylinderGeometry args={[0.011, 0.011, 0.24, 8]} /><meshStandardMaterial color="#123238" emissive="#46e6ff" emissiveIntensity={1.2 * amt} transparent opacity={amt} /></mesh>))}
      <mesh position={[0, -0.03, 0.245]}><planeGeometry args={[0.85, 0.85]} /><meshBasicMaterial map={glowTex ?? undefined} color="#6fe8ff" transparent opacity={0.5 * amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      {/* mouth slit + nose shadow */}
      <mesh position={[0, -0.13, 0.235]} rotation={[0.3, 0, 0]}><boxGeometry args={[0.13, 0.028, 0.015]} /><meshBasicMaterial color="#0a1214" transparent opacity={0.9 * amt} /></mesh>
      {/* horizontal tattered robe trailing back (-z local = NE in world) */}
      <group position={[0, -0.06, -0.55]} rotation={[Math.PI / 2 - 0.12, 0, 0]}>
        <mesh castShadow><coneGeometry args={[0.44, 1.35, 14, 3, true]} /><meshStandardMaterial map={btex} bumpMap={btex} roughnessMap={btex} bumpScale={0.8} color="#4a5d5a" roughness={0.95} transparent opacity={robeO} side={THREE.DoubleSide} /></mesh>
        {[0.25, 0.75, 1.15].map((y, i) => (<mesh key={i} position={[Math.sin(i * 2.2) * 0.1, -y, Math.cos(i * 1.7) * 0.08]} rotation={[0.2, i, 0.15]}><torusGeometry args={[0.3 - i * 0.05, 0.028, 6, 14]} /><meshStandardMaterial color="#2c3a37" roughness={1} transparent opacity={robeO} /></mesh>))}
      </group>
      {/* robe shoulders + reaching sleeves/hands toward camera */}
      <mesh position={[0, -0.12, -0.28]} scale={[1.25, 0.6, 1]}><sphereGeometry args={[0.3, 14, 10]} /><meshStandardMaterial color="#3d4f4b" roughness={0.95} transparent opacity={robeO} /></mesh>
      {[-1, 1].map((s, i) => (<group key={i} position={[s * 0.28, -0.14, 0.22]} rotation={[1.15, 0, s * -0.35]}>
        <mesh><cylinderGeometry args={[0.075, 0.11, 0.55, 10, 1, true]} /><meshStandardMaterial color="#42534e" roughness={0.95} transparent opacity={robeO} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, -0.34, 0]}><sphereGeometry args={[0.065, 10, 8]} /><meshStandardMaterial color="#a8bfb4" roughness={0.6} transparent opacity={amt} /></mesh>
      </group>))}
      {/* drifting mist puffs around the robe */}
      {mist.map((m, i) => (<mesh key={i} position={[m[0] + Math.sin(t * 0.7 + i * 1.7) * 0.08, m[1] + bob * 0.5, m[2]]}><sphereGeometry args={[0.16 + (i % 3) * 0.05, 10, 8]} /><meshBasicMaterial color="#bfe8dd" transparent opacity={0.13 * amt} depthWrite={false} /></mesh>))}
      <pointLight position={[0, 0.1, 0.5]} intensity={2.4 * amt} distance={5} decay={1.7} color="#6fe8ff" />
    </group>
  );
};

// ---------- the hostel set ----------
const HostelRoom: React.FC<{t: number; fxT: number; tex: TexSet; glowTex: THREE.CanvasTexture | null; vent: number; spectAmt: number; flicker: number; shake: number}> =
  ({t, fxT, tex, glowTex, vent, spectAmt, flicker, shake}) => (
  <group>
    {/* floors: study wood (west) + wet bathroom tile (east) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.42, 0.012, 10.1]} receiveShadow><planeGeometry args={[7.9, 10.25]} /><Mat tex={tex.woodFloor} c="#9a7a56" r={0.72} b={0.35} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.46, 0.014, 10.1]} receiveShadow><planeGeometry args={[5.92, 10.25]} /><Mat tex={tex.tileFloor} c="#d7e6e8" r={0.32} m={0.12} b={0.25} /></mesh>
    {/* ceiling + beams */}
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0.6, 2.96, 10.1]}><planeGeometry args={[14.2, 10.5]} /><Mat tex={tex.plasterDark} c="#8d8272" r={0.95} /></mesh>
    {[-4, -1, 2, 5].map((x, i) => (<mesh key={i} position={[x, 2.88, 10.1]}><boxGeometry args={[0.16, 0.14, 10.3]} /><Mat tex={tex.wood} c="#5d4630" r={0.8} /></mesh>))}
    {/* shell walls */}
    <mesh position={[0.6, 1.5, 4.86]} receiveShadow><boxGeometry args={[14.2, 3.0, 0.26]} /><Mat tex={tex.tileWall} c="#cfdcd8" r={0.55} b={0.3} /></mesh>
    <mesh position={[0.6, 1.5, 5.0]}><boxGeometry args={[7.6, 1.15, 0.03]} /><Mat tex={tex.tileWall} c="#e2efec" r={0.4} b={0.2} /></mesh>
    <mesh position={[0.6, 1.5, 15.34]}><boxGeometry args={[14.2, 3.0, 0.26]} /><Mat tex={tex.plasterDark} c="#9c8f7c" r={0.92} /></mesh>
    <mesh position={[-6.32, 1.5, 10.15]}><boxGeometry args={[0.26, 3.0, 10.5]} /><Mat tex={tex.plaster} c="#b3a48c" r={0.9} /></mesh>
    <mesh position={[7.52, 1.5, 10.15]}><boxGeometry args={[0.26, 3.0, 10.5]} /><Mat tex={tex.tileWall} c="#c3d4d0" r={0.6} /></mesh>
    {/* partition with open corridor archway (opening z 7.9..9.7, h 2.25) */}
    <mesh position={[1.4, 1.5, 6.31]} castShadow receiveShadow><boxGeometry args={[0.24, 3.0, 3.18]} /><Mat tex={tex.plaster} c="#b8a992" r={0.9} /></mesh>
    <mesh position={[1.4, 1.5, 12.58]} castShadow receiveShadow><boxGeometry args={[0.24, 3.0, 5.76]} /><Mat tex={tex.plaster} c="#b8a992" r={0.9} /></mesh>
    <mesh position={[1.4, 2.62, 8.8]}><boxGeometry args={[0.24, 0.76, 1.8]} /><Mat tex={tex.plaster} c="#b8a992" r={0.9} /></mesh>
    {[7.9, 9.7].map((z, i) => (<mesh key={i} position={[1.4, 1.12, z]} castShadow><boxGeometry args={[0.34, 2.25, 0.14]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>))}
    <mesh position={[1.4, 2.28, 8.8]}><boxGeometry args={[0.34, 0.14, 1.95]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>
    {/* skirting */}
    <mesh position={[-2.4, 0.07, 5.02]}><boxGeometry args={[7.6, 0.14, 0.05]} /><Mat tex={tex.wood} c="#5d4630" r={0.8} /></mesh>
    <mesh position={[4.4, 0.07, 5.02]}><boxGeometry args={[5.9, 0.14, 0.05]} /><meshStandardMaterial color="#7d949c" roughness={0.35} metalness={0.3} /></mesh>

    {/* ---- study: desk, laptop, books, Maggi hotplate/kettle/bowl, bunk, shelf ---- */}
    <group position={[-2.5, 0, 6.35]}>
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow><boxGeometry args={[2.7, 0.07, 0.86]} /><Mat tex={tex.wood} c="#a07c4e" r={0.62} b={0.4} /></mesh>
      {[-1.25, 1.25].map((x, i) => (<mesh key={i} position={[x, 0.37, 0]} castShadow><boxGeometry args={[0.09, 0.74, 0.7]} /><Mat tex={tex.wood} c="#7a5a38" r={0.75} /></mesh>))}
      <mesh position={[0.95, 0.45, 0]}><boxGeometry args={[0.55, 0.55, 0.66]} /><Mat tex={tex.wood} c="#86643f" r={0.75} /></mesh>
      {[0.45, 0.62].map((y, i) => (<group key={i}><mesh position={[0.95, y, 0.34]}><boxGeometry args={[0.4, 0.02, 0.02]} /><meshStandardMaterial color="#c8a86a" metalness={0.8} roughness={0.3} /></mesh></group>))}
      {/* laptop (glowing screen facing south/camera) */}
      <group position={[-0.95, 0.79, -0.05]} rotation={[0, 0.18, 0]}>
        <mesh position={[0, 0.015, 0.02]} castShadow><boxGeometry args={[0.52, 0.03, 0.36]} /><meshStandardMaterial color="#39424c" metalness={0.7} roughness={0.4} /></mesh>
        <group position={[0, 0.03, -0.17]} rotation={[-0.32, 0, 0]}>
          <mesh position={[0, 0.19, 0]}><boxGeometry args={[0.52, 0.38, 0.02]} /><meshStandardMaterial color="#20262e" metalness={0.6} roughness={0.4} /></mesh>
          <mesh position={[0, 0.19, 0.012]}><planeGeometry args={[0.48, 0.34]} /><meshBasicMaterial map={tex.screen} color="#ffffff" /></mesh>
        </group>
      </group>
      {/* stacked textbooks + open notebook */}
      {[-1.15, -0.55, 0.5].map((x, si) => (<group key={si} position={[x, 0.79, 0.22]} rotation={[0, si * 0.35 - 0.2, 0]}>
        {[0, 1, 2].map((i) => (<group key={i} position={[0, 0.02 + i * 0.045, 0]} rotation={[0, i * 0.12, 0]}>
          <mesh castShadow><boxGeometry args={[0.3 - i * 0.02, 0.04, 0.22]} /><meshStandardMaterial color={BOOK_COLS[(si + i) % BOOK_COLS.length]} roughness={0.82} /></mesh>
          <mesh position={[0.005, 0, 0]}><boxGeometry args={[0.28 - i * 0.02, 0.03, 0.2]} /><meshStandardMaterial color="#e8dfc8" roughness={0.95} /></mesh>
        </group>))}
      </group>))}
      <mesh position={[0.1, 0.795, 0.18]} rotation={[0, -0.25, 0]}><boxGeometry args={[0.42, 0.012, 0.3]} /><meshStandardMaterial color="#ece2c8" roughness={0.95} /></mesh>
      {/* electric hotplate + kettle (west of bowl) */}
      <group position={[0.05, 0.79, -0.05]}>
        <mesh position={[0, 0.035, 0]}><cylinderGeometry args={[0.17, 0.19, 0.07, 18]} /><meshStandardMaterial color="#2c3036" metalness={0.5} roughness={0.5} /></mesh>
        <mesh position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.07, 0.13, 20]} /><meshBasicMaterial color="#ff7a26" transparent opacity={0.55 + 0.3 * Math.sin(fxT * 6)} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.19, 0]} castShadow><cylinderGeometry args={[0.135, 0.155, 0.2, 18]} /><meshStandardMaterial color="#c3ccd4" metalness={0.88} roughness={0.28} /></mesh>
        <mesh position={[0, 0.31, 0]}><cylinderGeometry args={[0.09, 0.135, 0.05, 18]} /><meshStandardMaterial color="#aeb8c2" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[0, 0.365, 0]}><sphereGeometry args={[0.028, 10, 8]} /><meshStandardMaterial color="#22262c" roughness={0.6} /></mesh>
        <mesh position={[0.15, 0.22, 0]} rotation={[0, 0, -0.8]}><cylinderGeometry args={[0.016, 0.03, 0.15, 10]} /><meshStandardMaterial color="#c3ccd4" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[-0.16, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.06, 0.013, 8, 16, Math.PI * 1.2]} /><meshStandardMaterial color="#24272c" roughness={0.65} /></mesh>
      </group>
      {/* Maggi bowl with noodle swirls + spoon */}
      <group position={[0.55, 0.79, 0.2]}>
        <mesh castShadow><cylinderGeometry args={[0.155, 0.1, 0.11, 18]} /><meshStandardMaterial color="#b9c2ca" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[0, 0.045, 0]}><cylinderGeometry args={[0.14, 0.14, 0.025, 18]} /><meshStandardMaterial color="#e89a2e" emissive="#8a4d08" emissiveIntensity={0.35} roughness={0.6} /></mesh>
        {[0.05, -0.04, 0.0].map((dx, i) => (<mesh key={i} position={[dx, 0.062, dx * 0.6]} rotation={[Math.PI / 2, 0, i]}><torusGeometry args={[0.045 - i * 0.008, 0.009, 6, 16]} /><meshStandardMaterial color="#f2c14e" roughness={0.7} /></mesh>))}
        <mesh position={[0.1, 0.1, 0.05]} rotation={[0.7, 0, -0.5]}><boxGeometry args={[0.02, 0.012, 0.19]} /><meshStandardMaterial color="#d3d9de" metalness={0.9} roughness={0.25} /></mesh>
      </group>
    </group>
    {/* rising Maggi/kettle steam (fxT freezes on knock + twist-silence beats) */}
    {STEAM_SEEDS.map((s, i) => {
      const ph = (fxT * 0.38 + s[1]) % 1;
      return <mesh key={i} position={[-2.45 + s[0] * 0.5 + Math.sin(fxT * 1.4 + i) * 0.04, 1.12 + ph * 0.62, 6.4 + Math.cos(i * 2.1) * 0.12]}>
        <sphereGeometry args={[0.03 + ph * 0.075, 10, 8]} /><meshBasicMaterial color="#eef6fb" transparent opacity={(1 - ph) * 0.16} depthWrite={false} />
      </mesh>;
    })}
    {/* bunk bed (NW corner) */}
    <group position={[-5.08, 0, 5.72]}>
      {[-0.92, 0.92].map((x, i) => (<group key={i}>{[-0.48, 0.48].map((z, j) => (<mesh key={j} position={[x, 0.85, z]} castShadow><boxGeometry args={[0.08, 1.7, 0.08]} /><meshStandardMaterial color="#4a5560" metalness={0.7} roughness={0.4} /></mesh>))}</group>))}
      {[0.42, 1.28].map((y, i) => (<group key={i}>
        <mesh position={[0, y, 0]} castShadow><boxGeometry args={[1.9, 0.14, 1.0]} /><Mat tex={tex.bedding} c={i === 0 ? '#b8c8dc' : '#d8c8b0'} r={0.92} /></mesh>
        <mesh position={[-0.72, y + 0.12, 0]}><boxGeometry args={[0.42, 0.1, 0.62]} /><meshStandardMaterial color="#e6ddc8" roughness={0.95} /></mesh>
        <mesh position={[0.3, y + 0.09, 0.1]}><boxGeometry args={[0.9, 0.045, 0.8]} /><meshStandardMaterial color={i === 0 ? '#8a4a3a' : '#3a5a68'} roughness={0.95} /></mesh>
      </group>))}
      {[0.35, 0.7, 1.05, 1.4].map((y, i) => (<mesh key={i} position={[0.98, y, 0]}><cylinderGeometry args={[0.02, 0.02, 0.09, 8]} /><meshStandardMaterial color="#6a7682" metalness={0.8} /></mesh>))}
      <mesh position={[0.98, 0.9, 0]} rotation={[0, 0, 0]}><boxGeometry args={[0.045, 1.35, 0.045]} /><meshStandardMaterial color="#6a7682" metalness={0.8} /></mesh>
    </group>
    {/* bookshelf on north wall (study middle) */}
    <group position={[-0.3, 0, 5.18]}>
      <mesh position={[0, 0.96, 0]} castShadow><boxGeometry args={[1.35, 1.92, 0.3]} /><Mat tex={tex.wood} c="#6e5638" r={0.78} /></mesh>
      {[0.35, 0.95, 1.55].map((y, i) => (<mesh key={i} position={[0, y, 0.17]}><boxGeometry args={[1.2, 0.04, 0.02]} /><Mat tex={tex.wood} c="#8a6c46" r={0.75} /></mesh>))}
      {SHELF_BOOKS.map((b, i) => (<mesh key={i} position={[b[0], 0.18 + b[1] * 0.6 + 0.14, 0.19]}><boxGeometry args={[0.045, 0.28, 0.16]} /><meshStandardMaterial color={b[2]} roughness={0.85} /></mesh>))}
    </group>
    {/* wall clock 2:00 + exam poster + room sign */}
    <mesh position={[-1.2, 2.32, 5.02]}><circleGeometry args={[0.27, 24]} /><meshBasicMaterial map={tex.clock} color="#ffffff" /></mesh>
    <mesh position={[-1.2, 2.32, 5.0]}><torusGeometry args={[0.27, 0.025, 8, 28]} /><meshStandardMaterial color="#2b2b30" metalness={0.5} roughness={0.5} /></mesh>
    <mesh position={[0.55, 1.95, 5.02]}><planeGeometry args={[0.52, 0.78]} /><meshStandardMaterial color="#ffffff" map={tex.poster} bumpMap={tex.poster} roughnessMap={tex.poster} bumpScale={0.25} roughness={0.9} /></mesh>
    <mesh position={[-3.4, 2.35, 5.02]}><planeGeometry args={[1.5, 0.47]} /><meshStandardMaterial color="#ffffff" map={tex.roomSign} bumpMap={tex.roomSign} roughnessMap={tex.roomSign} bumpScale={0.3} roughness={0.55} /></mesh>
    {/* stool by the desk */}
    <group position={[-3.3, 0, 7.5]}>
      <mesh position={[0, 0.47, 0]} castShadow><cylinderGeometry args={[0.27, 0.27, 0.05, 16]} /><Mat tex={tex.wood} c="#8a6844" r={0.7} /></mesh>
      {[-0.18, 0.18].map((x, i) => (<mesh key={i} position={[x, 0.23, 0]}><boxGeometry args={[0.05, 0.46, 0.05]} /><Mat tex={tex.wood} c="#6e5638" r={0.8} /></mesh>))}
    </group>
    {/* warm pendant bulb over desk */}
    <group position={[-2.5, 2.92, 7.15]}>
      <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.012, 0.012, 0.6, 6]} /><meshStandardMaterial color="#222" /></mesh>
      <mesh position={[0, -0.64, 0]}><sphereGeometry args={[0.07, 14, 12]} /><meshBasicMaterial color="#ffd9a0" /></mesh>
      <mesh position={[0, -0.64, 0.03]}><planeGeometry args={[0.85, 0.85]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffcf8a" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <pointLight position={[0, -0.7, 0.2]} intensity={2.8} distance={8} decay={1.6} color="#ffb35c" />
    </group>

    {/* ---- bathroom ---- */}
    <BathroomDoor t={t} shake={shake} vent={vent} tex={tex} glowTex={glowTex} />
    {/* mirror cabinet + faint spectacles reflection (price/knock) */}
    <group position={[3.05, 1.45, 5.06]}>
      <mesh castShadow><boxGeometry args={[0.98, 1.08, 0.1]} /><meshStandardMaterial color="#7d949c" metalness={0.6} roughness={0.35} /></mesh>
      <mesh position={[0, 0, 0.056]}><planeGeometry args={[0.86, 0.96]} /><meshStandardMaterial color="#bcd8e8" metalness={0.92} roughness={0.08} /></mesh>
      <mesh position={[0, 0.05, 0.065]}><planeGeometry args={[0.7, 0.35]} /><meshBasicMaterial map={tex.spect} color="#aef2ff" transparent opacity={spectAmt * 0.85} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
    {/* sink + faucet + cup */}
    <group position={[3.05, 0, 5.3]}>
      <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[1.0, 0.84, 0.52]} /><Mat tex={tex.tileWall} c="#c8d8d4" r={0.45} /></mesh>
      <mesh position={[0, 0.9, 0.02]}><cylinderGeometry args={[0.26, 0.19, 0.14, 16]} /><meshStandardMaterial color="#eef4f4" roughness={0.25} /></mesh>
      <mesh position={[0, 0.95, 0.02]}><cylinderGeometry args={[0.2, 0.2, 0.02, 16]} /><meshStandardMaterial color="#9fc4d4" roughness={0.1} metalness={0.3} /></mesh>
      <mesh position={[0, 1.08, -0.14]}><cylinderGeometry args={[0.025, 0.025, 0.24, 10]} /><meshStandardMaterial color="#b9c2ca" metalness={0.9} roughness={0.25} /></mesh>
      <mesh position={[0, 1.18, -0.05]} rotation={[Math.PI / 2.4, 0, 0]}><cylinderGeometry args={[0.02, 0.02, 0.2, 10]} /><meshStandardMaterial color="#b9c2ca" metalness={0.9} roughness={0.25} /></mesh>
      {[-0.11, 0.11].map((x, i) => (<mesh key={i} position={[x, 1.0, -0.14]}><boxGeometry args={[0.07, 0.03, 0.03]} /><meshStandardMaterial color="#8f979e" metalness={0.85} /></mesh>))}
      <mesh position={[0.38, 0.92, 0.05]}><cylinderGeometry args={[0.045, 0.038, 0.11, 12]} /><meshStandardMaterial color="#c85a4a" roughness={0.5} /></mesh>
    </group>
    {/* wet puddles + drip rings */}
    {[[4.6, 6.1, 0.85], [3.4, 5.9, 0.55], [5.6, 7.4, 0.7], [2.6, 8.6, 0.5]].map((p, i) => (
      <mesh key={i} position={[p[0], 0.02, p[1]]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[p[2], 22]} /><meshStandardMaterial color="#7fb2c9" roughness={0.06} metalness={0.35} transparent opacity={0.42} /></mesh>))}
    {[0, 1, 2].map((i) => { const ph = (t * 1.1 + i * 0.37) % 1; const r = 0.04 + ph * 0.16; return (
      <mesh key={i} position={[4.6, 0.028, 6.1]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[r * 0.8, r, 20]} /><meshBasicMaterial color="#d8f0ff" transparent opacity={(1 - ph) * 0.4} depthWrite={false} /></mesh>); })}
    {/* bucket + mug (east wall) */}
    <group position={[6.75, 0, 6.3]}>
      <mesh position={[0, 0.19, 0]} castShadow><cylinderGeometry args={[0.21, 0.16, 0.38, 16]} /><meshStandardMaterial color="#3a7ca5" roughness={0.5} /></mesh>
      <mesh position={[0, 0.39, 0]}><torusGeometry args={[0.2, 0.015, 8, 18, Math.PI]} /><meshStandardMaterial color="#2c5a78" roughness={0.5} /></mesh>
      <mesh position={[0.32, 0.07, 0.1]}><cylinderGeometry args={[0.05, 0.042, 0.13, 12]} /><meshStandardMaterial color="#d8b25e" metalness={0.7} roughness={0.35} /></mesh>
    </group>
    {/* towel rail + towel (east wall) */}
    <mesh position={[7.32, 1.65, 8.6]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.018, 0.018, 1.1, 8]} /><meshStandardMaterial color="#b9c2ca" metalness={0.9} /></mesh>
    <mesh position={[7.3, 1.28, 8.6]}><boxGeometry args={[0.04, 0.72, 0.62]} /><Mat tex={tex.bedding} c="#e8b08a" r={0.95} /></mesh>
    {/* bathroom tube light (flickers on knock shake) */}
    <group position={[4.3, 2.84, 6.9]}>
      <mesh><boxGeometry args={[1.7, 0.07, 0.16]} /><meshStandardMaterial color="#39424c" metalness={0.5} roughness={0.5} /></mesh>
      <mesh position={[0, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 1.55, 12]} /><meshBasicMaterial color="#dcf4ff" /></mesh>
      <pointLight position={[0, -0.35, 0.3]} intensity={2.4 * flicker} distance={9} decay={1.6} color="#bfe0ff" />
    </group>
    {/* archway warm spill */}
    <pointLight position={[1.4, 2.35, 8.8]} intensity={1.3} distance={6} decay={1.7} color="#ffcf9a" />
    <pointLight position={[-0.3, 2.5, 8.2]} intensity={1.1} distance={8} decay={1.7} color="#ffc98a" />
  </group>
);

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const glowTex = useMemo(() => makeGlowTex(), []);
  const t = f / 30;
  // world clock: steam freezes/slows on knock (26.5..30.5) and the twist silence (34.8..35.95)
  const ov1 = Math.max(0, Math.min(t, 30.5) - 26.5);
  const ov2 = Math.max(0, Math.min(t, 35.95) - 34.8);
  const fxT = t - 0.92 * ov1 - ov2;
  let shake = 0;
  for (const kt of SHAKE_TS) { const dt = t - kt; if (dt >= 0 && dt < 0.6) shake += Math.sin(dt * 42) * Math.exp(-dt * 7) * 0.045; }
  const flicker = Math.abs(shake) > 0.012 ? (Math.sin(t * 47) > 0 ? 0.35 : 1) : 1;
  const w = wardenAt(t);
  const vent = (t < 14.0 || (t >= 26.5 && t < 34.8)) ? w.amt : 0;
  const spectAmt = Math.max(
    0.75 * Math.min(1, Math.max(0, (t - 3.6) / 1.2)) * (1 - Math.min(1, Math.max(0, (t - 7.8) / 0.4))),
    t >= 26.5 && t < 34.8 ? 0.55 : 0);
  return <>
    <hemisphereLight intensity={0.5} color="#7d94b8" groundColor="#2a2118" />
    <directionalLight position={[2, 5, 12]} intensity={0.35} color="#9db8e8" />
    <HostelRoom t={t} fxT={fxT} tex={tex} glowTex={glowTex} vent={vent} spectAmt={spectAmt} flicker={flicker} shake={shake} />
    <EchoWarden t={t} glowTex={glowTex} btex={tex.plasterDark} />
    <CrackedGlasses t={t} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={2.2} side={1} c="#ffe1b0" />
  </>;
};

/** Narrator is off-screen VO (single Krishnan POV voice) — no on-camera mouth moves (14_P2 convention). */
const talkAt = (_who: string, _t: number) => 0;

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f / 30;
  return <>
    {chars.map((c, i) => <Roblox key={i} c={{...c, talk: talkAt(c.who, t)}} />)}
  </>;
};
