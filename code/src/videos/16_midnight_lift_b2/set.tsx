// 16_midnight_lift_b2 — procedurally authored 3D elevator + Ground Lobby + B2 basement.
// Every hero surface is a CanvasTexture PBR stack (map + bumpMap + roughnessMap, anisotropy=8).
// Single standalone horror-comedy story (NO Part 1 / Part 2 card).
// HOOK RULE: ALL React hooks live at the top of SetBefore/SetAfter BEFORE any conditional return.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {
  ROBLOX, type Stage, doorOpenAt, ledFloorAt, emergencyAt, powerCutAt,
  b2EntityAt, biryaniAt, whistleAt, MORNING_START, MORNING_END,
  KADHIR_B2_PRESS_T, TWIST_FLIP_T, WATCHMAN_TWIST_POS,
} from './stage';
import {MOUTH} from './mouth';
import {TAKES} from './takes';
import {setupAt} from '../../engine/camera/camera';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 2.0, c = '#ffe6be'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.65);
  return <pointLight position={[s.x + d.x * 1.05, s.y + 0.55, s.z + d.z * 1.05]} intensity={i} distance={4.6} decay={1.6} color={c} />;
};

function seeded(seed0: number) { let s = seed0 >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const shade = (hex: string, k: number) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return '#' + c.getHexString(); };
function canvas(w: number, h: number, paint: (g: CanvasRenderingContext2D, w: number, h: number) => void): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!, w, h); return c;
}
function tex(c: HTMLCanvasElement, rx = 1, ry = 1, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}

function steelMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(101);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#8c98a4'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const y = R() * h; g.strokeStyle = R() > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(30,42,54,0.09)'; g.lineWidth = 0.6 + R(); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + (R() - 0.5) * 2); g.stroke(); }
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(20,30,40,0.20)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.12)'); gr.addColorStop(0.7, 'rgba(20,30,40,0.10)'); gr.addColorStop(1, 'rgba(20,30,40,0.24)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(32,42,52,0.35)'; g.lineWidth = 3; g.strokeRect(2, 2, w - 4, h - 4);
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { const v = Math.round(110 + R() * 40); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#454545'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = Math.round(48 + R() * 70); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 12 + R() * 40, 1); } });
  return [map, bump, rough];
}
function brassMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(107);
  const map = canvas(256, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8f6c2c'); gr.addColorStop(0.3, '#e2c26a'); gr.addColorStop(0.55, '#c69e40'); gr.addColorStop(1, '#78591f');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.strokeStyle = R() > 0.5 ? 'rgba(255,240,190,0.14)' : 'rgba(70,46,12,0.12)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, R() * h); g.lineTo(w, R() * h); g.stroke(); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { const v = Math.round(115 + R() * 30); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#3a3a3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { const v = Math.round(44 + R() * 44); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 20, 2); } });
  return [map, bump, rough];
}
function cabinWallMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(113);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#2d3644'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { g.fillStyle = '#354052'; g.fillRect(x + 3, 0, 58, h); g.fillStyle = 'rgba(10,16,24,0.55)'; g.fillRect(x, 0, 3, h); }
    for (let i = 0; i < 2400; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.06)'; g.fillRect(R() * w, R() * h, 2, 2); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = '#545454'; g.fillRect(x, 0, 2, h); g.fillStyle = '#a0a0a0'; g.fillRect(x + 2, 0, 26, h); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = Math.round(120 + R() * 80); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  return [map, bump, rough];
}
function tileMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(127);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#3a414b'; g.fillRect(0, 0, w, h);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const dark = (tx + ty) % 2 === 0;
      g.fillStyle = shade(dark ? '#444e5a' : '#b8b2a4', (R() - 0.5) * 0.06);
      g.fillRect(tx * 128 + 3, ty * 128 + 3, 122, 122);
      for (let i = 0; i < 4; i++) {
        g.strokeStyle = dark ? 'rgba(200,210,224,0.12)' : 'rgba(90,82,70,0.14)'; g.lineWidth = 1 + R();
        g.beginPath(); g.moveTo(tx * 128 + R() * 120, ty * 128 + 5); g.lineTo(tx * 128 + R() * 120, ty * 128 + 123); g.stroke();
      }
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#969696'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#363636'; g.lineWidth = 4;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
  });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#555555'; g.fillRect(0, 0, w, h); for (let i = 0; i < 20; i++) { g.fillStyle = `rgba(110,110,110,${0.15 + R() * 0.2})`; g.beginPath(); g.arc(R() * w, R() * h, 10 + R() * 25, 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function concreteMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(139);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#4f555b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2800; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(10,14,18,0.12)'; g.fillRect(R() * w, R() * h, 2 + R() * 3, 2 + R() * 3); }
    for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(22,30,36,0.34)'; g.beginPath(); g.ellipse(R() * w, R() * h, 24 + R() * 64, 14 + R() * 44, R() * 3, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(16,20,24,0.4)'; g.lineWidth = 3; g.strokeRect(1, 1, w - 2, h - 2);
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const v = Math.round(95 + R() * 65); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(60,60,60,${0.2 + R() * 0.3})`; g.beginPath(); g.ellipse(R() * w, R() * h, 20 + R() * 50, 12 + R() * 30, R(), 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function woodMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(149);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#75502b'; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) { const y = p * 86; g.fillStyle = ['#825a33', '#6a4523', '#7c5430', '#633f1e'][p % 4]; g.fillRect(0, y, w, 84);
      for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(${38 + R() * 50},${22 + R() * 30},${8 + R() * 14},${0.25 + R() * 0.35})`; g.lineWidth = 1 + R() * 2; g.beginPath(); const yy = y + 8 + R() * 68; g.moveTo(0, yy); g.bezierCurveTo(170, yy + (R() - 0.5) * 8, 340, yy + (R() - 0.5) * 8, w, yy); g.stroke(); }
      g.fillStyle = 'rgba(20,12,5,0.7)'; g.fillRect(0, y + 84, w, 2);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const v = Math.round(100 + R() * 55); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(70,70,70,${0.15 + R() * 0.2})`; g.fillRect(0, i * 6.4, w, 2); } });
  return [map, bump, rough];
}
function paintLed(label: string): HTMLCanvasElement {
  return canvas(512, 256, (g, w, h) => {
    g.fillStyle = '#080c12'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2a3444'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
    const red = label === 'B2';
    const col = red ? '#ff3838' : '#ffb833';
    g.shadowColor = col; g.shadowBlur = 28; g.fillStyle = col;
    g.font = 'bold 156px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center';
    g.fillText(label, 256, 178);
    g.shadowBlur = 0;
    g.fillStyle = '#8fa4b8'; g.font = 'bold 25px sans-serif'; g.fillText('FLOOR', 256, 44);
    const up = label !== 'B2' && label !== 'G';
    g.fillStyle = red ? '#ff5a5a' : '#ffd06a';
    g.beginPath(); if (up) { g.moveTo(440, 110); g.lineTo(468, 148); g.lineTo(412, 148); } else { g.moveTo(440, 148); g.lineTo(468, 110); g.lineTo(412, 110); } g.closePath(); g.fill();
  });
}
function paintTape(): HTMLCanvasElement {
  return canvas(512, 128, (g, w, h) => {
    g.fillStyle = '#e8b923'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1a1a20';
    for (let x = -128; x < w + 128; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 28, 0); g.lineTo(x + 84, h); g.lineTo(x + 56, h); g.closePath(); g.fill(); }
    g.fillStyle = 'rgba(20,16,10,0.82)'; g.fillRect(0, 32, w, 64);
    g.fillStyle = '#ffe45e'; g.font = 'bold 38px sans-serif'; g.textAlign = 'center'; g.fillText('B2 AMUKKAADHA!', 256, 76);
  });
}
function paintBiryaniLabel(): HTMLCanvasElement {
  return canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#c94325'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f4c95d'; g.lineWidth = 8; g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = '#f8e6c0'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.fillText('BIRYANI', 128, 108);
    g.fillStyle = '#ffd166'; g.font = 'bold 26px sans-serif'; g.fillText('HOT · ₹499', 128, 154);
    g.fillStyle = '#fff4dc'; g.font = 'bold 20px sans-serif'; g.fillText('ROYAL DUM PACK', 128, 198);
  });
}
function paintSubCard(): HTMLCanvasElement {
  return canvas(512, 160, (g, w, h) => {
    g.fillStyle = '#11121b'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#ff3b5c'); gr.addColorStop(0.5, '#ffb03b'); gr.addColorStop(1, '#ff3b5c');
    g.strokeStyle = gr; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
    g.shadowColor = '#ff5c7a'; g.shadowBlur = 18; g.fillStyle = '#fff6e0';
    g.font = 'bold 38px sans-serif'; g.textAlign = 'center'; g.fillText('SUBSCRIBE TO ESCAPE', 256, 82);
    g.shadowBlur = 0; g.fillStyle = '#ffd166'; g.font = 'bold 23px sans-serif'; g.fillText('12 AM LIFT · B2 AMUKKAADHA!', 256, 124);
  });
}
function paintB2Sign(): HTMLCanvasElement {
  return canvas(512, 256, (g, w, h) => {
    g.fillStyle = '#1c222a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c23b3b'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#e84c4c'; g.font = 'bold 124px sans-serif'; g.textAlign = 'center'; g.fillText('B2', 256, 156);
    g.fillStyle = '#d9d2c2'; g.font = 'bold 28px sans-serif'; g.fillText('BASEMENT  ·  NO RETURN', 256, 216);
  });
}
function paintPlaque(): HTMLCanvasElement {
  return canvas(512, 144, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d4b066'); gr.addColorStop(0.5, '#a8823c'); gr.addColorStop(1, '#7d5f28');
    g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a441c'; g.lineWidth = 7; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#2a2110'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText('GROUND LOBBY', 256, 72);
    g.font = 'bold 24px sans-serif'; g.fillText('12 AM LIFT — B2 RESTRICTED', 256, 116);
  });
}
function paintGlow(): HTMLCanvasElement {
  return canvas(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,220,180,0.45)'); gr.addColorStop(1, 'rgba(255,200,150,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}

type Pbr = {map: THREE.CanvasTexture; bump: THREE.CanvasTexture; rough: THREE.CanvasTexture};
type TexSet = {
  steel: Pbr; brass: Pbr; cabinWall: Pbr; tile: Pbr; concrete: Pbr; wood: Pbr;
  led: Record<string, THREE.CanvasTexture>; tape: THREE.CanvasTexture; biryani: THREE.CanvasTexture;
  subCard: THREE.CanvasTexture; b2Sign: THREE.CanvasTexture; plaque: THREE.CanvasTexture; glow: THREE.CanvasTexture;
};
function pbrOf(maps: [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement], rx = 1, ry = 1): Pbr {
  return {map: tex(maps[0], rx, ry), bump: tex(maps[1], rx, ry, false), rough: tex(maps[2], rx, ry, false)};
}
function makeAllTex(): TexSet {
  const led: Record<string, THREE.CanvasTexture> = {};
  for (const k of ['4', '3', '2', '1', 'G', 'B2']) led[k] = tex(paintLed(k));
  return {
    steel: pbrOf(steelMaps()), brass: pbrOf(brassMaps()), cabinWall: pbrOf(cabinWallMaps(), 2, 1),
    tile: pbrOf(tileMaps(), 3, 3), concrete: pbrOf(concreteMaps(), 3, 3), wood: pbrOf(woodMaps()),
    led, tape: tex(paintTape()), biryani: tex(paintBiryaniLabel()),
    subCard: tex(paintSubCard()), b2Sign: tex(paintB2Sign()), plaque: tex(paintPlaque()), glow: tex(paintGlow()),
  };
}

const Mat: React.FC<{p: Pbr; c?: string; r?: number; m?: number; b?: number; e?: string; ei?: number; o?: number}> =
  ({p, c = '#ffffff', r = 0.7, m = 0.1, b = 0.04, e, ei = 0, o = 1}) => (
    <meshStandardMaterial map={p.map} bumpMap={p.bump} roughnessMap={p.rough} bumpScale={b}
      roughness={r} metalness={m} color={c} emissive={e ?? '#000000'} emissiveIntensity={ei}
      transparent={o < 1} opacity={o} />);

const STEAM_SEEDS: [number, number][] = Array.from({length: 10}, (_, i) => [
  ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1, (i * 0.37) % 1,
]);
const RICE_SEEDS: [number, number, number][] = Array.from({length: 24}, (_, i) => [
  Math.sin(i * 5.7) * 0.30, Math.cos(i * 3.9) * 0.24, i * 1.13,
]);

const SlidingDoors: React.FC<{open: number; tex: TexSet}> = ({open, tex}) => {
  const shift = open * 0.96;
  return <group>
    {[-1, 1].map((s, i) => (
      <group key={i} position={[s * (0.54 + shift), 0, 1.00]}>
        <mesh castShadow receiveShadow position={[0, 1.12, 0]}><boxGeometry args={[1.08, 2.24, 0.055]} /><Mat p={tex.steel} r={0.36} m={0.86} b={0.025} /></mesh>
        {[-0.36, -0.12, 0.12, 0.36].map((dx, j) => (
          <mesh key={j} position={[dx, 1.18, s * 0.03]}><boxGeometry args={[0.025, 1.90, 0.012]} /><Mat p={tex.steel} c="#c8d2dc" r={0.26} m={0.9} b={0.012} /></mesh>
        ))}
        <mesh position={[0, 0.16, s * 0.032]}><boxGeometry args={[1.04, 0.30, 0.014]} /><Mat p={tex.steel} c="#6f7c8a" r={0.55} m={0.7} b={0.03} /></mesh>
        <mesh position={[-s * 0.535, 1.12, 0.032]}><boxGeometry args={[0.025, 2.22, 0.02]} /><meshStandardMaterial color="#181d24" roughness={0.9} /></mesh>
      </group>
    ))}
    {[-1.16, 1.16].map((x, i) => (
      <mesh key={i} position={[x, 1.12, 1.00]}><boxGeometry args={[0.10, 2.24, 0.10]} /><Mat p={tex.steel} c="#4b5664" r={0.44} m={0.8} b={0.02} /></mesh>
    ))}
    <mesh position={[0, 2.26, 1.00]}><boxGeometry args={[2.44, 0.10, 0.14]} /><Mat p={tex.steel} c="#596572" r={0.45} m={0.8} b={0.02} /></mesh>
    <mesh position={[0, 0.015, 1.00]}><boxGeometry args={[2.44, 0.03, 0.16]} /><Mat p={tex.steel} c="#3b4552" r={0.6} m={0.65} b={0.02} /></mesh>
  </group>;
};

const LedIndicator: React.FC<{floor: string; tex: TexSet; t: number}> = ({floor, tex, t}) => {
  const pulse = 0.85 + 0.15 * Math.sin(t * 6);
  const red = floor === 'B2';
  return <group>
    {([['in', 0.98, Math.PI], ['out', 1.235, 0]] as [string, number, number][]).map(([side, z, ry]) => (
      <group key={side} position={[0, 2.42, z]} rotation={[0, ry, 0]}>
        <mesh><boxGeometry args={[0.72, 0.34, 0.05]} /><Mat p={tex.steel} c="#3b4654" r={0.48} m={0.7} b={0.02} /></mesh>
        <mesh position={[0, 0, 0.028]}><planeGeometry args={[0.64, 0.28]} />
          <meshBasicMaterial map={tex.led[floor]} color={red ? '#ff8080' : '#ffffff'} /></mesh>
        <mesh position={[0, 0, 0.032]}><planeGeometry args={[0.80, 0.40]} />
          <meshBasicMaterial color={red ? '#ff2b2b' : '#ffae33'} transparent opacity={(red ? 0.22 : 0.12) * pulse}
            blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    ))}
  </group>;
};

const ControlPanel: React.FC<{t: number; tex: TexSet; emergency: number}> = ({t, tex, emergency}) => {
  const b2Lit = (t >= 4.46 && t < 12.10) || (t >= KADHIR_B2_PRESS_T + 0.25 && t < 70.30) || t >= TWIST_FLIP_T;
  const gLit = !b2Lit || t >= 70.30;
  const tapeOff = t >= KADHIR_B2_PRESS_T + 0.25 && t < 71.0;
  return <group position={[-0.58, 1.42, -1.32]}>
    <mesh castShadow><boxGeometry args={[0.64, 0.94, 0.06]} /><Mat p={tex.steel} c="#5a6674" r={0.42} m={0.78} b={0.025} /></mesh>
    <mesh position={[0, 0, 0.034]}><boxGeometry args={[0.56, 0.84, 0.012]} /><Mat p={tex.cabinWall} c="#202a38" r={0.58} m={0.38} b={0.02} /></mesh>
    {(['4', '3', '2', '1', 'G'] as const).map((lab, i) => (
      <group key={lab} position={[-0.16, 0.30 - i * 0.135, 0.044]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.044, 0.044, 0.018, 16]} /><Mat p={tex.brass} r={0.28} m={0.88} b={0.01} /></mesh>
        <mesh position={[0, 0, 0.011]}><circleGeometry args={[0.031, 14]} />
          <meshStandardMaterial color={lab === 'G' && gLit ? '#ffe08a' : '#374d4d'} emissive={lab === 'G' && gLit ? '#ffbb44' : '#000000'} emissiveIntensity={lab === 'G' && gLit ? 1.1 : 0} roughness={0.35} /></mesh>
      </group>
    ))}
    {/* TAPED RED B2 BUTTON at world [-0.42, 1.20, -1.27] */}
    <group position={[0.16, -0.22, 0.046]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.086, 0.086, 0.024, 24]} /><Mat p={tex.brass} r={0.24} m={0.92} b={0.008} /></mesh>
      <mesh position={[0, 0, 0.014]}><circleGeometry args={[0.068, 24]} />
        <meshStandardMaterial color={b2Lit ? '#ff3535' : '#b51f22'} emissive={b2Lit ? '#ff2020' : '#4a0707'}
          emissiveIntensity={b2Lit ? 1.5 + 0.4 * Math.sin(t * 9) : 0.3} roughness={0.26} metalness={0.18} /></mesh>
      {b2Lit && <mesh position={[0, 0, 0.020]}><planeGeometry args={[0.34, 0.34]} />
        <meshBasicMaterial map={tex.glow} color="#ff2b2b" transparent opacity={0.46} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
      {!tapeOff && <mesh position={[0, 0.01, 0.031]} rotation={[0, 0, -0.32]}>
        <planeGeometry args={[0.34, 0.074]} /><meshStandardMaterial map={tex.tape} bumpMap={tex.tape} roughnessMap={tex.tape} bumpScale={0.15} roughness={0.65} side={THREE.DoubleSide} />
      </mesh>}
      {tapeOff && <mesh position={[0.11, -0.13, 0.035]} rotation={[0.3, 0.2, 1.2]}>
        <planeGeometry args={[0.24, 0.055]} /><meshStandardMaterial map={tex.tape} roughness={0.7} side={THREE.DoubleSide} />
      </mesh>}
    </group>
    <mesh position={[0, 0.40, 0.045]}><boxGeometry args={[0.36, 0.034, 0.012]} />
      <meshStandardMaterial color={emergency > 0.5 ? '#ff2020' : '#4a1a1a'} emissive={emergency > 0.5 ? '#ff1010' : '#000000'} emissiveIntensity={emergency > 0.5 ? 2.0 : 0} /></mesh>
  </group>;
};

const ElevatorCabin: React.FC<{t: number; tex: TexSet; emergency: number; powerCut: boolean; floor: string; doorOpen: number; isMorning: boolean; cam: THREE.Vector3}> =
  ({t, tex, emergency, powerCut, floor, doorOpen, isMorning, cam}) => {
    const redPulse = emergency * (0.72 + 0.28 * Math.sin(t * 7.5));
    const ceilOn = !powerCut && emergency < 0.5;
    // Dynamic 4th-wall culling: hide a side wall ONLY when camera sits outside that wall looking in, keeping all other walls visible!
    const showWest = cam.x >= -1.16;
    const showEast = cam.x <= 1.16;
    const showBack = cam.z >= -1.30;
    return <group>
      <mesh position={[0, 0.006, -0.175]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[2.40, 2.35]} /><Mat p={tex.tile} r={0.40} m={0.15} b={0.025} /></mesh>
      <mesh position={[0, 3.28, -0.175]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[2.40, 2.35]} /><Mat p={tex.cabinWall} c="#222b37" r={0.8} m={0.15} b={0.02} /></mesh>
      {showBack && <>
        <mesh position={[0, 1.64, -1.35]} receiveShadow><planeGeometry args={[2.40, 3.28]} /><Mat p={tex.cabinWall} r={0.72} m={0.22} b={0.03} /></mesh>
        {/* crisp back corner mullions & baseboard trim */}
        {[-1.18, 1.18].map((x, i) => (<mesh key={i} position={[x, 1.64, -1.33]}>
          <boxGeometry args={[0.05, 3.28, 0.05]} /><Mat p={tex.steel} c="#45505e" r={0.45} m={0.8} b={0.02} /></mesh>))}
        <mesh position={[0, 0.06, -1.33]}><boxGeometry args={[2.38, 0.12, 0.035]} /><Mat p={tex.steel} c="#45505e" r={0.45} m={0.8} b={0.02} /></mesh>
        {/* back mirror (silvered PBR glass + brass bevel frame) */}
        <group position={[0.38, 1.48, -1.325]}>
          <mesh><boxGeometry args={[1.08, 1.78, 0.03]} /><Mat p={tex.brass} c="#b08a3c" r={0.28} m={0.9} b={0.01} /></mesh>
          <mesh position={[0, 0, 0.018]}><planeGeometry args={[0.98, 1.68]} />
            <meshStandardMaterial color="#9fb0bd" metalness={0.95} roughness={0.10} envMapIntensity={1.2} /></mesh>
          {[-0.24, 0.14, 0.30].map((dx, i) => (<mesh key={i} position={[dx, 0, 0.020]} rotation={[0, 0, 0.12]}>
            <planeGeometry args={[0.035 + i * 0.015, 1.44]} /><meshBasicMaterial color="#e6f0f8" transparent opacity={0.08} depthWrite={false} /></mesh>))}
        </group>
        <ControlPanel t={t} tex={tex} emergency={emergency} />
      </>}
      {[[-1.20, showWest], [1.20, showEast]].map(([x, vis], i) => vis ? (
        <group key={i}>
          <mesh position={[x as number, 1.64, -0.175]} rotation={[0, i === 0 ? Math.PI / 2 : -Math.PI / 2, 0]} receiveShadow>
            <planeGeometry args={[2.35, 3.28]} /><Mat p={tex.cabinWall} r={0.72} m={0.22} b={0.03} />
          </mesh>
          {[0.92, 1.52].map((y, j) => (
            <group key={j} position={[i === 0 ? -1.16 : 1.16, y, -0.175]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.022, 0.022, 2.12, 14]} /><Mat p={tex.brass} r={0.24} m={0.92} b={0.008} /></mesh>
              {[-0.90, 0, 0.90].map((z, k) => (<mesh key={k} position={[i === 0 ? -0.015 : 0.015, 0, z]}>
                <boxGeometry args={[0.03, 0.055, 0.04]} /><Mat p={tex.brass} c="#a78336" r={0.35} m={0.85} b={0.006} /></mesh>))}
            </group>
          ))}
        </group>
      ) : null)}
      <LedIndicator floor={floor} tex={tex} t={t} />
      <SlidingDoors open={doorOpen} tex={tex} />
      {/* ceiling troffer + fan vent grille */}
      <mesh position={[0, 3.24, -0.175]}><boxGeometry args={[1.04, 0.05, 0.72]} /><Mat p={tex.steel} c="#566272" r={0.5} m={0.7} b={0.02} /></mesh>
      <mesh position={[0, 3.21, -0.175]}><planeGeometry args={[0.92, 0.62]} />
        <meshBasicMaterial color={ceilOn ? '#f4f8ff' : '#2a282a'} /></mesh>
      <pointLight position={[0, 2.86, -0.175]} intensity={ceilOn ? (isMorning ? 2.5 : 2.2) : 0.14} distance={7.2} decay={1.4} color="#eef5ff" />
      {/* red emergency light flip */}
      <group position={[0, 3.12, 0.66]}>
        <mesh><cylinderGeometry args={[0.10, 0.12, 0.07, 14]} /><Mat p={tex.steel} c="#3b434e" r={0.5} m={0.7} b={0.02} /></mesh>
        <mesh position={[0, -0.05, 0]}><sphereGeometry args={[0.078, 14, 10]} />
          <meshStandardMaterial color={emergency > 0.5 ? '#ff2414' : '#4a1c18'} emissive={emergency > 0.5 ? '#ff1400' : '#000000'} emissiveIntensity={emergency > 0.5 ? 2.4 : 0} roughness={0.25} /></mesh>
        {emergency > 0.5 && <mesh position={[0, -0.05, 0.01]}><planeGeometry args={[0.64, 0.64]} />
          <meshBasicMaterial map={tex.glow} color="#ff2020" transparent opacity={0.38 * redPulse} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
        {emergency > 0.5 && <pointLight position={[0, -0.22, 0]} intensity={2.7 * redPulse} distance={7.0} decay={1.4} color="#ff2818" />}
      </group>
    </group>;
  };

const BiryaniBox: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const b = biryaniAt(t);
  if (b.mode === 'hidden') return null;
  const open = b.mode === 'desk' || b.mode === 'spilled';
  const steam = b.mode !== 'fly';
  return <group position={b.p} rotation={[0, b.ry, b.mode === 'fly' ? b.spin : 0]}>
    <mesh castShadow position={[0, 0.06, 0]}><boxGeometry args={[0.34, 0.12, 0.26]} />
      <meshStandardMaterial color="#d9dde2" metalness={0.72} roughness={0.34} /></mesh>
    <mesh position={[0, 0.06, 0.132]}><planeGeometry args={[0.30, 0.10]} />
      <meshStandardMaterial map={tex.biryani} bumpMap={tex.biryani} roughnessMap={tex.biryani} bumpScale={0.15} roughness={0.55} /></mesh>
    <mesh position={[0, 0.06, -0.132]} rotation={[0, Math.PI, 0]}><planeGeometry args={[0.30, 0.10]} />
      <meshStandardMaterial map={tex.biryani} bumpMap={tex.biryani} roughnessMap={tex.biryani} bumpScale={0.15} roughness={0.55} /></mesh>
    {open ? (
      <group position={[0, 0.125, -0.14]} rotation={[-1.05, 0, 0]}>
        <mesh castShadow><boxGeometry args={[0.36, 0.015, 0.26]} /><meshStandardMaterial color="#e3e7ea" metalness={0.78} roughness={0.28} /></mesh>
      </group>
    ) : (
      <mesh castShadow position={[0, 0.13, 0]}><boxGeometry args={[0.35, 0.025, 0.27]} /><meshStandardMaterial color="#e3e7ea" metalness={0.78} roughness={0.28} /></mesh>
    )}
    {(open || b.mode === 'carried') && <group position={[0, 0.125, 0]}>
      <mesh><boxGeometry args={[0.30, 0.025, 0.22]} /><meshStandardMaterial color="#f0b64a" roughness={0.85} /></mesh>
      {[[-0.07, -0.03], [0.06, 0.02], [0.0, 0.06]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.022, z]}><sphereGeometry args={[0.032, 8, 6]} /><meshStandardMaterial color="#8e3f1e" roughness={0.7} /></mesh>))}
    </group>}
    {steam && STEAM_SEEDS.map(([sx, phase], i) => {
      const u = (t * 0.42 + phase) % 1;
      return <mesh key={i} position={[(sx - 0.5) * 0.24 + Math.sin(t * 1.2 + i) * 0.03, 0.18 + u * 0.52, (phase - 0.5) * 0.16]}>
        <sphereGeometry args={[0.035 + u * 0.055, 8, 6]} />
        <meshBasicMaterial color="#fff2dc" transparent opacity={0.22 * (1 - u)} depthWrite={false} />
      </mesh>;
    })}
    {b.mode === 'spilled' && <group position={[0, -0.04, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.42, 20]} /><meshStandardMaterial color="#e8a63c" roughness={0.9} transparent opacity={0.82} /></mesh>
      {RICE_SEEDS.map(([x, z, a], i) => (<mesh key={i} position={[x, 0.006, z]} rotation={[0, a, 0]}>
        <boxGeometry args={[0.018, 0.006, 0.008]} /><meshStandardMaterial color="#f5cd6c" roughness={0.85} /></mesh>))}
    </group>}
  </group>;
};

const WatchmanWhistle: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const w = whistleAt(t);
  if (!w.visible) return null;
  return <group position={w.p} rotation={[0, 0.68, 0]}>
    <mesh castShadow rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.028, 0.028, 0.11, 14]} />
      <meshStandardMaterial color="#d7dee4" metalness={0.94} roughness={0.22} /></mesh>
    <mesh position={[0.068, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.017, 0.024, 0.045, 12]} />
      <meshStandardMaterial color="#c4ccd2" metalness={0.92} roughness={0.26} /></mesh>
    <mesh position={[-0.058, 0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.019, 0.005, 8, 16]} />
      <meshStandardMaterial color="#b8c0c6" metalness={0.9} roughness={0.28} /></mesh>
    <mesh position={[0, 0.05, 0]}><planeGeometry args={[0.24, 0.20]} />
      <meshBasicMaterial map={tex.glow} color="#fff0c0" transparent opacity={0.36} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <pointLight position={[0, 0.16, 0]} intensity={0.75} distance={1.6} decay={1.8} color="#fff4d0" />
  </group>;
};

const LobbyZone: React.FC<{t: number; tex: TexSet; isMorning: boolean; escapeBright: boolean; emergency: number}> =
  ({t, tex, isMorning, escapeBright, emergency}) => (
    <group>
      <mesh position={[0, 0.006, 5.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[9.60, 8.35]} /><Mat p={tex.tile} r={0.40} m={0.14} b={0.025} /></mesh>
      <mesh position={[0, 1.70, 9.55]} rotation={[0, Math.PI, 0]} receiveShadow><planeGeometry args={[9.60, 3.40]} /><Mat p={tex.cabinWall} c="#7e8a93" r={0.85} m={0.04} b={0.04} /></mesh>
      <mesh position={[-4.80, 1.70, 5.35]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[8.35, 3.40]} /><Mat p={tex.cabinWall} c="#7e8a93" r={0.85} m={0.04} b={0.04} /></mesh>
      <mesh position={[4.80, 1.70, 5.35]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[8.35, 3.40]} /><Mat p={tex.cabinWall} c="#7e8a93" r={0.85} m={0.04} b={0.04} /></mesh>
      <mesh position={[-3.02, 1.70, 1.22]}><planeGeometry args={[3.56, 3.40]} /><Mat p={tex.cabinWall} c="#7e8a93" r={0.85} m={0.04} b={0.04} /></mesh>
      <mesh position={[3.02, 1.70, 1.22]}><planeGeometry args={[3.56, 3.40]} /><Mat p={tex.cabinWall} c="#7e8a93" r={0.85} m={0.04} b={0.04} /></mesh>
      {/* reception desk */}
      <group position={[-2.80, 0, 6.25]}>
        <mesh castShadow position={[0, 0.50, 0]}><boxGeometry args={[2.20, 1.00, 0.90]} /><Mat p={tex.wood} r={0.72} m={0.02} b={0.04} /></mesh>
        <mesh castShadow position={[0, 1.03, 0]}><boxGeometry args={[2.32, 0.07, 1.02]} /><Mat p={tex.wood} c="#9c7348" r={0.55} m={0.03} b={0.03} /></mesh>
        <mesh position={[0, 0.72, -0.46]}><planeGeometry args={[0.96, 0.27]} /><meshStandardMaterial map={tex.plaque} bumpMap={tex.plaque} roughnessMap={tex.plaque} bumpScale={0.18} metalness={0.55} roughness={0.42} /></mesh>
      </group>
      {/* lobby tube lighting — warm bright on escape & morning, calm dim at 12:15 entry */}
      <group position={[-0.6, 2.90, 4.4]}>
        <mesh><boxGeometry args={[2.2, 0.07, 0.16]} /><Mat p={tex.steel} c="#4d5966" r={0.5} m={0.7} b={0.02} /></mesh>
        <mesh position={[0, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.036, 0.036, 2.05, 12]} />
          <meshBasicMaterial color={emergency > 0.5 ? '#ff8a80' : (isMorning || escapeBright) ? '#fff6e2' : '#9bb4d8'} /></mesh>
        <pointLight position={[0, -0.35, 0]} intensity={emergency > 0.5 ? 2.4 : (isMorning || escapeBright) ? 3.8 : 1.5} distance={12} decay={1.4}
          color={emergency > 0.5 ? '#ff4438' : (isMorning || escapeBright) ? '#fff2dd' : '#a8c2f0'} />
      </group>
      {/* glowing SUBSCRIBE TO ESCAPE card cleanly ABOVE Watchman's cap in finale (y=2.48, crisp 12% side margin) */}
      {t >= TWIST_FLIP_T - 0.5 && (
        <group position={[WATCHMAN_TWIST_POS[0], 2.48, WATCHMAN_TWIST_POS[2] + 0.15]} rotation={[0, Math.PI + 0.22, 0]}>
          <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.04, 0.34, 0.03]} /><meshStandardMaterial color="#14151f" roughness={0.55} /></mesh>
          <mesh><planeGeometry args={[0.98, 0.28]} /><meshBasicMaterial map={tex.subCard} color="#ffffff" /></mesh>
          <mesh position={[0, 0, 0.012]}><planeGeometry args={[1.14, 0.40]} />
            <meshBasicMaterial color="#ff3b5c" transparent opacity={0.22 + 0.08 * Math.sin(t * 6)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
        </group>
      )}
    </group>
  );

const B2Entity: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const e = b2EntityAt(t);
  const sway = Math.sin(t * 1.6) * 0.045;
  return <group visible={e.amt > 0.01} position={e.p} rotation={[0, e.ry, sway]}>
    {/* dark weathered watchman coat, dark collar, belt & brass buttons (creepy ghost silhouette, never beige box) */}
    <mesh castShadow position={[0, 1.02, 0]}><boxGeometry args={[0.58, 0.78, 0.32]} />
      <meshStandardMaterial color="#232a24" roughness={0.95} metalness={0.05} transparent opacity={e.amt} /></mesh>
    <mesh position={[0, 1.38, 0.04]}><boxGeometry args={[0.40, 0.14, 0.30]} />
      <meshStandardMaterial color="#141815" roughness={0.95} transparent opacity={e.amt} /></mesh>
    {[-0.16, 0.16].map((x, i) => (<mesh key={i} position={[x, 1.15, 0.165]}><boxGeometry args={[0.14, 0.16, 0.02]} />
      <meshStandardMaterial color="#181e19" roughness={0.92} transparent opacity={e.amt} /></mesh>))}
    {[0.92, 1.10, 1.26].map((y, i) => (<mesh key={i} position={[0, y, 0.168]}><sphereGeometry args={[0.022, 8, 6]} />
      <meshStandardMaterial color="#a68338" metalness={0.85} roughness={0.35} transparent opacity={e.amt} /></mesh>))}
    <mesh position={[0, 0.72, 0]}><boxGeometry args={[0.60, 0.08, 0.34]} /><meshStandardMaterial color="#151412" roughness={0.8} transparent opacity={e.amt} /></mesh>
    {[-0.15, 0.15].map((x, i) => (<mesh key={i} position={[x, 0.34, 0]}><cylinderGeometry args={[0.105, 0.085, 0.68, 10]} />
      <meshStandardMaterial color="#151716" roughness={0.96} transparent opacity={e.amt} /></mesh>))}
    {/* reaching gaunt shadow arms + claw hands */}
    {[-0.36, 0.36].map((x, i) => (<group key={i} position={[x, 1.26, 0.05]} rotation={[0.88, 0, i === 0 ? 0.16 : -0.16]}>
      <mesh position={[0, -0.34, 0]}><cylinderGeometry args={[0.068, 0.044, 0.70, 10]} />
        <meshStandardMaterial color="#212822" roughness={0.95} transparent opacity={e.amt} /></mesh>
      <mesh position={[0, -0.72, 0]}><sphereGeometry args={[0.072, 10, 8]} />
        <meshStandardMaterial color="#161b18" roughness={0.75} transparent opacity={e.amt} /></mesh>
    </group>))}
    {/* pitch-black hollow head under peaked watchman cap + faint eerie red eye glints */}
    <mesh castShadow position={[0, 1.64, 0]}><sphereGeometry args={[0.21, 16, 12]} />
      <meshStandardMaterial color="#050709" roughness={0.98} transparent opacity={e.amt} /></mesh>
    <mesh position={[0, 1.82, 0]}><cylinderGeometry args={[0.23, 0.24, 0.11, 16]} />
      <meshStandardMaterial color="#1b211c" roughness={0.92} transparent opacity={e.amt} /></mesh>
    <mesh position={[0, 1.77, 0.19]}><boxGeometry args={[0.26, 0.045, 0.10]} />
      <meshStandardMaterial color="#0d110e" roughness={0.85} transparent opacity={e.amt} /></mesh>
    {[-0.07, 0.07].map((x, i) => (<mesh key={i} position={[x, 1.65, 0.20]}><sphereGeometry args={[0.022, 8, 6]} />
      <meshBasicMaterial color="#ff2a2a" transparent opacity={0.82 * e.amt} /></mesh>))}
    <mesh position={[0, 1.14, 0.172]}><torusGeometry args={[0.095, 0.008, 6, 18, Math.PI]} />
      <meshStandardMaterial color="#b9c2ca" metalness={0.9} roughness={0.28} transparent opacity={e.amt} /></mesh>
    <mesh position={[0, 1.04, 0.175]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.020, 0.020, 0.075, 12]} />
      <meshStandardMaterial color="#d8e0e6" metalness={0.94} roughness={0.22} transparent opacity={e.amt} /></mesh>
    <pointLight position={[0, 1.55, 0.70]} intensity={0.85 * e.amt} distance={4.5} decay={1.7} color="#7aa0c4" />
  </group>;
};

const B2Zone: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const flicker = Math.sin(t * 23) > -0.7 ? 1 : 0.35;
  return <group>
    <mesh position={[0, 0.006, 5.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[9.60, 8.35]} /><Mat p={tex.concrete} r={0.78} m={0.04} b={0.05} /></mesh>
    <mesh position={[0, 1.70, 9.55]} rotation={[0, Math.PI, 0]} receiveShadow><planeGeometry args={[9.60, 3.40]} /><Mat p={tex.concrete} c="#969ca0" r={0.88} m={0.02} b={0.05} /></mesh>
    <mesh position={[-4.80, 1.70, 5.35]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[8.35, 3.40]} /><Mat p={tex.concrete} c="#969ca0" r={0.88} m={0.02} b={0.05} /></mesh>
    <mesh position={[4.80, 1.70, 5.35]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[8.35, 3.40]} /><Mat p={tex.concrete} c="#969ca0" r={0.88} m={0.02} b={0.05} /></mesh>
    <mesh position={[-3.02, 1.70, 1.22]}><planeGeometry args={[3.56, 3.40]} /><Mat p={tex.concrete} c="#969ca0" r={0.88} m={0.02} b={0.05} /></mesh>
    <mesh position={[3.02, 1.70, 1.22]}><planeGeometry args={[3.56, 3.40]} /><Mat p={tex.concrete} c="#969ca0" r={0.88} m={0.02} b={0.05} /></mesh>
    {[-3.60, 3.60].map((x, i) => (<mesh key={i} castShadow position={[x, 1.50, 4.35]}>
      <boxGeometry args={[0.40, 3.00, 0.50]} /><Mat p={tex.concrete} c="#878d92" r={0.9} m={0.02} b={0.05} /></mesh>))}
    <mesh position={[0, 2.05, 9.50]} rotation={[0, Math.PI, 0]}><planeGeometry args={[1.40, 0.70]} />
      <meshStandardMaterial map={tex.b2Sign} bumpMap={tex.b2Sign} roughnessMap={tex.b2Sign} bumpScale={0.2} roughness={0.85} /></mesh>
    {[[-1.5, 3.6, 0.5], [1.7, 5.4, 0.7], [0.4, 6.8, 0.45]].map(([x, z, r], i) => (
      <mesh key={i} position={[x, 0.014, z]} rotation={[-Math.PI / 2, 0, i]}><circleGeometry args={[r, 16]} />
        <meshStandardMaterial color="#1d2930" roughness={0.12} metalness={0.35} transparent opacity={0.46} /></mesh>))}
    <group position={[0, 2.88, 4.6]}>
      <mesh><boxGeometry args={[1.7, 0.07, 0.16]} /><Mat p={tex.steel} c="#38434e" r={0.55} m={0.7} b={0.02} /></mesh>
      <mesh position={[0, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.032, 0.032, 1.55, 12]} />
        <meshBasicMaterial color={flicker > 0.6 ? '#b9d8e8' : '#566b78'} /></mesh>
      <pointLight position={[0, -0.35, 0]} intensity={1.7 * flicker} distance={9.5} decay={1.5} color="#a6c8e0" />
    </group>
    <B2Entity t={t} tex={tex} />
  </group>;
};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const doorOpen = doorOpenAt(t);
  const floor = ledFloorAt(t);
  const emergency = emergencyAt(t);
  const powerCut = powerCutAt(t);
  const isMorning = t >= MORNING_START && t < MORNING_END;
  const isB2 = (t >= 6.80 && t < 9.35) || (t >= 55.40 && t < 70.30);
  const escapeBright = t >= 71.75 && t < TWIST_FLIP_T;
  const sun = isMorning || escapeBright;
  return <>
    <hemisphereLight intensity={sun ? 1.35 : 0.62} color={sun ? '#f4f8ff' : '#8098bc'} groundColor={sun ? '#a8a294' : '#242a38'} />
    <directionalLight position={[2, 5, 9]} intensity={sun ? 1.30 : 0.36} color={sun ? '#fff5e6' : '#9cb6e8'} />
    <ElevatorCabin t={t} tex={tex} emergency={emergency} powerCut={powerCut} floor={floor} doorOpen={doorOpen} isMorning={isMorning} cam={cam} />
    <WatchmanWhistle t={t} tex={tex} />
    <BiryaniBox t={t} tex={tex} />
    {!isB2 && <LobbyZone t={t} tex={tex} isMorning={isMorning} escapeBright={escapeBright} emergency={emergency} />}
    {isB2 && <B2Zone t={t} tex={tex} />}
    <FaceKey n={setupAt(t).shot} cam={cam} i={emergency > 0.5 ? 2.2 : 2.6} c={emergency > 0.5 ? '#ffc4b0' : '#ffe6be'} />
  </>;
};

// Strictly lock Watchman Uncle's on-camera lip-sync to his spoken quote ("Biryani super-aa irukku thambi" @ 81.98..83.85s).
const talkAt = (who: string, t: number, f: number) =>
  who === 'dad' && t >= 81.95 && t <= 83.85 ? (MOUTH[Math.min(MOUTH.length - 1, Math.max(0, f))] ?? 0) : 0;

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f / 30;
  return <>
    {chars.map((c, i) => <Roblox key={i} c={{...c, talk: talkAt(c.who, t, f)}} />)}
  </>;
};
