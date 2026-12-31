// 21_2026_pattaasu_box — "2026 Pattaasu Box!" (360-deg New Year Plaza, Video 18/19/20 Town Resemblance, Custom HD Faces & Low-Angle Sky Fireworks).
// HOOK RULE: ALL React hooks MUST execute at the top of SetBefore/SetAfter BEFORE any conditional return.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {TAKES} from './takes';
import {setupAt} from '../../engine/camera/camera';
import {ROBLOX, type Stage} from './stage';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 2.35, c = '#ffe4b4'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.50);
  return <pointLight position={[s.x + d.x * 1.35, s.y + 0.72, s.z + d.z * 1.35]} intensity={i} distance={6.2} decay={1.55} color={c} />;
};

// ---------------------------------------------------------------- PBR procedural CanvasTexture factory
function seeded(seed0: number) { let s = seed0 >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const shade = (hex: string, k: number) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return '#' + c.getHexString(); };
function canvas(w: number, h: number, paint: (g: CanvasRenderingContext2D, w: number, h: number) => void): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!, w, h); return c;
}
function tex(c: HTMLCanvasElement, rx = 1, ry = 1, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
type Pb = {map: THREE.CanvasTexture; bump: THREE.CanvasTexture; rough: THREE.CanvasTexture};
const pbrOf = (maps: [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement], rx = 1, ry = 1): Pb =>
  ({map: tex(maps[0], rx, ry, true), bump: tex(maps[1], rx, ry, false), rough: tex(maps[2], rx, ry, false)});

function asphaltMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(211);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#292e3b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6400; i++) { const v = Math.round(36 + R() * 44); g.fillStyle = `rgb(${v},${v + 2},${v + 7})`; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); }
    for (let i = 0; i < 24; i++) { g.strokeStyle = 'rgba(15,18,24,0.36)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(R() * w, R() * h); g.lineTo(R() * w, R() * h); g.stroke(); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const v = Math.round(72 + R() * 88); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 2, 2); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#7e7e7e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 36; i++) { const v = Math.round(38 + R() * 98); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(R() * w, R() * h, 18 + R() * 34, 12 + R() * 24, R() * 3, 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function tileMaps(hex = '#c4835f', grout = '#6b4532'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(213);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = grout; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.10); g.fillRect(x * 64 + 3, y * 64 + 3, 58, 58);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#4a4a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#b4b4b4'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) g.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#989898'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = Math.round(105 + R() * 65); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); } });
  return [map, bump, rough];
}
function plasterMaps(hex = '#e5d1ab'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(217);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4000; i++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.08); g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 4); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2800; i++) { const v = Math.round(98 + R() * 64); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b6b6b6'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function woodMaps(hex = '#7a522e'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(219);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) {
      const y = p * 86; g.fillStyle = shade(hex, (R() - 0.5) * 0.12); g.fillRect(0, y, w, 84);
      g.fillStyle = shade(hex, -0.22); g.fillRect(0, y + 83, w, 3);
      g.strokeStyle = shade(hex, -0.10); g.lineWidth = 1.5;
      for (let s = 0; s < 5; s++) { g.beginPath(); const yy = y + 8 + R() * 68; g.moveTo(0, yy); g.bezierCurveTo(170, yy + 4, 340, yy - 4, w, yy); g.stroke(); }
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#828282'; g.fillRect(0, 0, w, h); for (let i = 0; i < 650; i++) { const v = Math.round(96 + R() * 56); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#9c9c9c'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function paintNightSkyDome(): HTMLCanvasElement {
  const R = seeded(223);
  return canvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#09112b');
    gr.addColorStop(0.28, '#14234e');
    gr.addColorStop(0.46, '#2a376c');
    gr.addColorStop(0.54, '#564770'); // warm twilight-festive New Year horizon mist
    gr.addColorStop(0.62, '#292e46');
    gr.addColorStop(1.00, '#181c2c');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // Crisp stars overhead (top 0..48% sky band)
    for (let i = 0; i < 360; i++) {
      const sx = R() * w; const sy = R() * h * 0.48;
      const sz = R() < 0.15 ? 2.2 : 1.1;
      g.fillStyle = `rgba(255, 246, 215, ${0.35 + R() * 0.65})`;
      g.beginPath(); g.arc(sx, sy, sz, 0, 7); g.fill();
    }
    for (let i = 0; i < 24; i++) {
      const cx = R() * w, cy = h * (0.28 + R() * 0.19);
      g.fillStyle = `rgba(110, 124, 188, ${0.09 + R() * 0.08})`;
      g.beginPath(); g.ellipse(cx, cy, 48 + R() * 90, 8 + R() * 14, 0, 0, 7); g.fill();
    }
  });
}
function paintGlow(): HTMLCanvasElement {
  return canvas(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 1, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,248,220,1)'); gr.addColorStop(0.35, 'rgba(255,204,110,0.48)'); gr.addColorStop(1, 'rgba(255,180,80,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  });
}
function paintSign(t1: string, t2: string, bg = '#7b2920', bd = '#f8dfaa'): HTMLCanvasElement {
  return canvas(1024, 340, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = bd; g.lineWidth = 12; g.strokeRect(18, 18, w - 36, h - 36);
    g.fillStyle = '#fff6dc'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 56px "Noto Sans Tamil","Montserrat",sans-serif'; g.fillText(t1, w / 2, h * 0.36, w - 96);
    g.fillStyle = '#ffd478'; g.font = 'bold 34px "Montserrat",sans-serif'; g.fillText(t2, w / 2, h * 0.72, w - 96);
  });
}
function paintScreen(mode: 'idle' | 'gold' | 'smoke' | 'dead' | 'newyear' | 'karthik'): HTMLCanvasElement {
  return canvas(1024, 480, (g, w, h) => {
    if (mode === 'dead') {
      g.fillStyle = '#14171f'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#384052'; g.lineWidth = 10; g.strokeRect(16, 16, w - 32, h - 32);
      g.fillStyle = '#606878'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = 'bold 54px "Montserrat",sans-serif'; g.fillText('11:59 PM  •  NO SIGNAL...', w / 2, h / 2, w - 90);
      return;
    }
    const bg = mode === 'smoke' ? '#2c1414' : mode === 'karthik' || mode === 'newyear' ? '#1a1428' : '#101d3b';
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = mode === 'smoke' ? '#ff6454' : '#ffd262'; g.lineWidth = 14; g.strokeRect(18, 18, w - 36, h - 36);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (mode === 'idle') {
      g.fillStyle = '#ffd978'; g.font = 'bold 54px "Noto Sans Tamil","Montserrat",sans-serif';
      g.fillText('2026  பட்டாசு BOX  •  11:55 PM', w / 2, h * 0.34, w - 90);
      g.fillStyle = '#fff8e8'; g.font = 'bold 34px "Montserrat",sans-serif';
      g.fillText('BIG WIN = GOLD FIREWORK   |   NO WIN = BLACK SMOKE', w / 2, h * 0.68, w - 90);
    } else if (mode === 'newyear') {
      g.fillStyle = '#ffd978'; g.font = 'bold 64px "Montserrat",sans-serif';
      g.fillText('★ 12:00 • HAPPY NEW YEAR 2027! ★', w / 2, h * 0.38, w - 90);
      g.fillStyle = '#8ef5b4'; g.font = 'bold 42px "Montserrat",sans-serif';
      g.fillText('2026 GOLD SKY EXPLOSION!', w / 2, h * 0.70, w - 90);
    } else if (mode === 'gold') {
      g.fillStyle = '#ffe588'; g.font = 'bold 64px "Montserrat",sans-serif';
      g.fillText('✨ KRISHNAN: BOUGHT MY SCOOTER! ✨', w / 2, h * 0.42, w - 90);
      g.fillStyle = '#8ef5b4'; g.font = 'bold 42px "Montserrat",sans-serif';
      g.fillText('GOLD FIREWORK APPROVED!', w / 2, h * 0.72, w - 90);
    } else if (mode === 'smoke') {
      g.fillStyle = '#ff7b6b'; g.font = 'bold 56px "Montserrat",sans-serif';
      g.fillText('❌ KADHIR: "1000 REELS + 100 VADA"', w / 2, h * 0.40, w - 90);
      g.fillStyle = '#d4d8e0'; g.font = 'bold 44px "Montserrat",sans-serif';
      g.fillText('NO WIN -> BLACK SMOKE!!', w / 2, h * 0.72, w - 90);
    } else {
      g.fillStyle = '#ffe588'; g.font = 'bold 46px "Noto Sans Tamil","Montserrat",sans-serif';
      g.fillText('“பெருசா ஜெயிக்கல... ஆனா', w / 2, h * 0.25, w - 96);
      g.fillStyle = '#ffffff'; g.font = 'bold 52px "Noto Sans Tamil","Montserrat",sans-serif';
      g.fillText('GIVE UP பண்ணாம, இன்னைக்கு வரைக்கும் நிக்கிறேன்!”', w / 2, h * 0.54, w - 96);
      g.fillStyle = '#84f5b8'; g.font = 'bold 34px "Montserrat",sans-serif';
      g.fillText('★ 2026 GOLD WIN — HAPPY 2027 KARTHIK ★', w / 2, h * 0.82, w - 96);
    }
  });
}
function paintClock(label: string, color = '#ffd974'): HTMLCanvasElement {
  return canvas(512, 256, (g, w, h) => {
    g.fillStyle = '#121828'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffd262'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 96px "Montserrat",sans-serif'; g.fillText(label, w / 2, h / 2, w - 48);
  });
}
function paintAwning(): HTMLCanvasElement {
  return canvas(256, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 === 0 ? '#a8362a' : '#f4e6cc'; g.fillRect(i * (w / 8), 0, w / 8, h); }
  });
}
function paintSlip(line1: string, line2: string, bg = '#fff7e2', ink = '#241b14'): HTMLCanvasElement {
  return canvas(360, 240, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b48c5a'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 34px "Montserrat",sans-serif'; g.fillText(line1, w / 2, h * 0.36, w - 36);
    g.font = 'bold 30px "Montserrat",sans-serif'; g.fillText(line2, w / 2, h * 0.68, w - 36);
  });
}

type TexSet = {
  asphalt: Pb; kerb: Pb; plaza: Pb; plaster: Pb; plaster2: Pb; plaster3: Pb; wood: Pb; brick: Pb;
  sky: THREE.CanvasTexture; glow: THREE.CanvasTexture; signTea: THREE.CanvasTexture; signBox: THREE.CanvasTexture;
  awning: THREE.CanvasTexture; scrIdle: THREE.CanvasTexture; scrGold: THREE.CanvasTexture;
  scrSmoke: THREE.CanvasTexture; scrDead: THREE.CanvasTexture; scrNewYear: THREE.CanvasTexture; scrKarthik: THREE.CanvasTexture;
  clk55: THREE.CanvasTexture; clk59: THREE.CanvasTexture; clk12: THREE.CanvasTexture;
  slipKrish: THREE.CanvasTexture; slipKadhir: THREE.CanvasTexture; slipBlank: THREE.CanvasTexture; slipReject: THREE.CanvasTexture;
};
function makeAllTex(): TexSet {
  return {
    asphalt: pbrOf(asphaltMaps(), 28, 3),
    kerb: pbrOf(tileMaps('#c7835f', '#724936'), 36, 2),
    plaza: pbrOf(tileMaps('#d6b992', '#8f6c48'), 20, 8),
    plaster: pbrOf(plasterMaps('#e8d4b2'), 2, 2),
    plaster2: pbrOf(plasterMaps('#d6c6d8'), 2, 2),
    plaster3: pbrOf(plasterMaps('#c7ded6'), 2, 2),
    wood: pbrOf(woodMaps('#7b522e'), 2, 2),
    brick: pbrOf(tileMaps('#9d4c3b', '#56322b'), 5, 2),
    sky: tex(paintNightSkyDome(), 1, 1, true),
    glow: tex(paintGlow(), 1, 1, true),
    signTea: tex(paintSign('அண்ணாச்சி டீ கடை', 'ANNACHI TEA STALL')),
    signBox: tex(paintSign('2026 -> 2027 பட்டாசு BOX', 'BIG WIN = GOLD  |  NO WIN = SMOKE', '#20183a', '#ffd262')),
    awning: tex(paintAwning(), 4, 1),
    scrIdle: tex(paintScreen('idle')),
    scrGold: tex(paintScreen('gold')),
    scrSmoke: tex(paintScreen('smoke')),
    scrDead: tex(paintScreen('dead')),
    scrNewYear: tex(paintScreen('newyear')),
    scrKarthik: tex(paintScreen('karthik')),
    clk55: tex(paintClock('11:55')),
    clk59: tex(paintClock('11:59', '#ff9d5c')),
    clk12: tex(paintClock('12:00 ★', '#8ef5b4')),
    slipKrish: tex(paintSlip('2026 WIN:', 'NEW SCOOTER!')),
    slipKadhir: tex(paintSlip('1000 REELS!', '+ 100 VADA!')),
    slipBlank: tex(paintSlip('DEC 31, 2026', '................')),
    slipReject: tex(paintSlip('APPLICATION', 'REJECTED', '#f6dede', '#9a1f1f')),
  };
}
const Mat: React.FC<{p: Pb; c?: string; r?: number; m?: number; b?: number; o?: number}> =
  ({p, c = '#ffffff', r = 0.78, m = 0.04, b = 0.05, o = 1}) => (
    <meshStandardMaterial map={p.map} bumpMap={p.bump} roughnessMap={p.rough} bumpScale={b}
      roughness={r} metalness={m} color={c} transparent={o < 1} opacity={o} />);

// ---------------------------------------------------------------- 360-DEG OPEN HORIZON TOWN (Matches Video 19/20)
const PALM_RING: [number, number, number, number][] = Array.from({length: 26}, (_, i) => {
  const a = (i / 26) * Math.PI * 2;
  const rad = 30 + (i % 4) * 9;
  return [Math.cos(a) * rad, Math.sin(a) * rad, 4.4 + (i % 3) * 1.1, a];
});
const SKYLINE_RING: [number, number, number, number, number][] = Array.from({length: 30}, (_, i) => {
  const a = (i / 30) * Math.PI * 2 + 0.09;
  const rad = 38 + (i % 3) * 10;
  return [Math.cos(a) * rad, Math.sin(a) * rad, 5.2 + (i % 4) * 1.8, 4.0 + (i % 3) * 1.2, -a];
});
const HILL_RING: [number, number, number, number, number][] = Array.from({length: 20}, (_, i) => {
  const a = (i / 20) * Math.PI * 2;
  const rad = 76 + (i % 2) * 8;
  return [Math.cos(a) * rad, Math.sin(a) * rad, 11 + (i % 3) * 4, 24 + (i % 2) * 8, -a];
});

function HorizonWorld({tex}: {tex: TexSet}) {
  return <group>
    <mesh>
      <sphereGeometry args={[96, 32, 24]} />
      <meshBasicMaterial map={tex.sky} side={THREE.BackSide} depthWrite={false} />
    </mesh>
    {/* Glowing crescent New Year Moon high in western night sky */}
    <group position={[-48, 20, -48]}>
      <mesh><sphereGeometry args={[3.2, 24, 18]} /><meshBasicMaterial color="#fff6d4" /></mesh>
      <mesh><planeGeometry args={[20, 20]} />
        <meshBasicMaterial map={tex.glow} color="#ffd88c" transparent opacity={0.42}
          blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#313542" roughness={0.95} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
      <planeGeometry args={[180, 5.2]} />
      <Mat p={tex.asphalt} c="#a5adb8" r={0.46} m={0.14} b={0.08} />
    </mesh>
    {Array.from({length: 26}, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-42 + i * 3.4, 0.007, 0]}>
        <planeGeometry args={[1.3, 0.11]} /><meshStandardMaterial color="#d8c89c" roughness={0.75} />
      </mesh>
    ))}
    {[-1, 1].map((s) => <group key={s}>
      <mesh position={[0, 0.05, s * 3.2]} receiveShadow>
        <boxGeometry args={[180, 0.10, 1.4]} /><Mat p={tex.kerb} r={0.72} b={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, s * 6.8]} receiveShadow>
        <planeGeometry args={[180, 7.2]} /><Mat p={tex.plaza} r={0.68} b={0.05} />
      </mesh>
    </group>)}
    {HILL_RING.map(([x, z, h, w, ry], i) => (
      <mesh key={`h-${i}`} position={[x, h * 0.35, z]} rotation={[0, ry, 0]}>
        <coneGeometry args={[w * 0.65, h, 7]} /><meshStandardMaterial color={i % 2 ? '#292944' : '#322b48'} roughness={0.95} />
      </mesh>
    ))}
    {SKYLINE_RING.map(([x, z, h, w, ry], i) => (
      <group key={`sb-${i}`} position={[x, 0, z]} rotation={[0, ry, 0]}>
        <mesh position={[0, h / 2, 0]}><boxGeometry args={[w, h, 3.2]} />
          <Mat p={[tex.plaster, tex.plaster2, tex.plaster3][i % 3]} c="#7d849a" r={0.85} b={0.05} /></mesh>
        <mesh position={[0, h + 0.25, 0]}><boxGeometry args={[w + 0.3, 0.45, 3.4]} />
          <meshStandardMaterial color="#6e4b45" roughness={0.75} /></mesh>
        {/* Warm glowing apartment New Year windows */}
        {[0.38, 0.68].map((wy, wi) => (
          <mesh key={wi} position={[(i % 2 ? -0.6 : 0.6), h * wy, -1.62]}>
            <planeGeometry args={[0.8, 0.7]} /><meshBasicMaterial color={wi === 0 ? '#ffd27a' : '#ffeaa8'} />
          </mesh>
        ))}
      </group>
    ))}
    {PALM_RING.map(([x, z, h, a], i) => (
      <group key={`pm-${i}`} position={[x, 0, z]} rotation={[0, a, 0]}>
        <mesh position={[0, h / 2, 0]} rotation={[0.08, 0, 0]}>
          <cylinderGeometry args={[0.10, 0.16, h, 7]} /><meshStandardMaterial color="#3c2c20" roughness={0.9} />
        </mesh>
        {[0, 1, 2, 3, 4].map((fi) => (
          <mesh key={fi} position={[Math.cos(fi * 1.25) * 0.7, h + 0.1, Math.sin(fi * 1.25) * 0.7]} rotation={[0.45, fi * 1.25, 0]}>
            <boxGeometry args={[0.35, 0.05, 1.5]} /><meshStandardMaterial color="#254422" roughness={0.85} />
          </mesh>
        ))}
      </group>
    ))}
  </group>;
}

// ---------------------------------------------------------------- Familiar Nair Tea Kadai on NW Plaza Corner (Town Resemblance!)
const FamiliarTeaKadai: React.FC<{tex: TexSet; t: number}> = ({tex, t}) => (
  <group position={[-6.4, 0, -9.2]} rotation={[0, 0.28, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.4]} receiveShadow>
      <planeGeometry args={[5.8, 3.6]} /><Mat p={tex.plaza} c="#d9b489" r={0.62} b={0.04} />
    </mesh>
    <mesh position={[0, 1.65, -1.65]} castShadow><boxGeometry args={[5.2, 3.3, 0.22]} />
      <Mat p={tex.brick} r={0.84} b={0.05} /></mesh>
    {[-2.5, 2.5].map((x, i) => <mesh key={i} position={[x, 1.65, -0.25]} castShadow>
      <boxGeometry args={[0.20, 3.3, 3.0]} /><Mat p={tex.plaster} r={0.82} b={0.05} /></mesh>)}
    <mesh position={[0, 3.36, -0.25]} castShadow><boxGeometry args={[5.4, 0.18, 3.2]} />
      <Mat p={tex.wood} r={0.75} /></mesh>
    <mesh position={[0, 2.95, 1.38]}><planeGeometry args={[3.6, 0.85]} />
      <meshStandardMaterial map={tex.signTea} roughness={0.68} /></mesh>
    <mesh position={[0, 2.48, 1.60]} rotation={[0.18, 0, 0]}>
      <boxGeometry args={[5.3, 0.05, 0.80]} /><meshStandardMaterial map={tex.awning} roughness={0.88} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0.44, 1.25]} castShadow><boxGeometry args={[4.4, 0.88, 0.58]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    <mesh position={[1.25, 1.15, 1.25]}><cylinderGeometry args={[0.22, 0.24, 0.42, 16]} />
      <meshStandardMaterial color="#b48f4e" metalness={0.85} roughness={0.32} /></mesh>
    <pointLight position={[0, 2.35, 1.75]} intensity={2.2} distance={7.5} decay={1.6} color="#ffca74" />
    <group position={[2.10, 3.15, 1.50]} rotation={[0, 0, Math.sin(t * 0.95) * 0.04]}>
      <mesh position={[0, -0.24, 0]}><cylinderGeometry args={[0.012, 0.012, 0.45, 6]} /><meshStandardMaterial color="#2a2a2a" /></mesh>
      <mesh position={[0, -0.52, 0]}><cylinderGeometry args={[0.075, 0.065, 0.16, 10]} />
        <meshStandardMaterial color="#ffd488" emissive="#ffa83d" emissiveIntensity={1.6} /></mesh>
    </group>
  </group>
);

// ---------------------------------------------------------------- Centerpiece 2026 -> 2027 Golden Pattaasu Box + Giant Plaza LED Screen
const PattaasuBoxMonument: React.FC<{tex: TexSet; t: number}> = ({tex, t}) => {
  const isDead = t >= 54.40 && t < 63.45;
  const isSmoke = t >= 29.75 && t < 34.55;
  const isGold = t >= 19.30 && t < 23.45;
  const isNewYear = t >= 63.45 && t < 68.55;
  const isKarthik = t >= 68.55;
  const scrTex = isKarthik ? tex.scrKarthik : isNewYear ? tex.scrNewYear : isDead ? tex.scrDead : isSmoke ? tex.scrSmoke : isGold ? tex.scrGold : tex.scrIdle;
  const shakeX = t >= 52.75 && t < 54.15 ? Math.sin(t * 48) * 0.05 : 0;
  const orbColor = isDead ? '#242830' : isSmoke ? '#ff4438' : '#ffd258';
  const orbEmit = isDead ? 0.05 : 1.8;

  return <group position={[shakeX, 0, -4.75]}>
    {/* Twin festival brass-trimmed pillars supporting the giant LED screen above head height */}
    {[-1.85, 1.85].map((px, i) => (
      <mesh key={i} position={[px, 2.05, -0.22]} castShadow>
        <boxGeometry args={[0.24, 4.10, 0.24]} />
        <meshStandardMaterial color="#9a2b2e" roughness={0.55} />
      </mesh>
    ))}
    {/* Elevated Giant LED Plaza Screen (y=3.05, clears every head cleanly!) */}
    <mesh position={[0, 3.05, -0.18]} castShadow>
      <boxGeometry args={[3.90, 1.85, 0.22]} />
      <meshStandardMaterial color="#1f2433" metalness={0.6} roughness={0.4} />
    </mesh>
    <mesh position={[0, 3.05, -0.055]}>
      <planeGeometry args={[3.62, 1.62]} />
      <meshBasicMaterial map={scrTex} />
    </mesh>
    {/* Pattaasu Box Pedestal Counter in front (y=0..1.30, z=-0.10..+0.46) */}
    <mesh position={[0, 0.62, 0.16]} castShadow receiveShadow>
      <boxGeometry args={[1.65, 1.24, 0.62]} />
      <meshStandardMaterial color="#8f2428" roughness={0.48} metalness={0.18} />
    </mesh>
    {/* Golden trim bezel & marquee header */}
    <mesh position={[0, 1.28, 0.16]}>
      <boxGeometry args={[1.76, 0.12, 0.72]} />
      <meshStandardMaterial color="#e8b84b" metalness={0.78} roughness={0.28} />
    </mesh>
    <mesh position={[0, 1.56, 0.18]}>
      <boxGeometry args={[1.55, 0.44, 0.12]} />
      <meshStandardMaterial color="#1b1432" roughness={0.5} />
    </mesh>
    <mesh position={[0, 1.56, 0.248]}>
      <planeGeometry args={[1.44, 0.36]} />
      <meshBasicMaterial map={tex.signBox} />
    </mesh>
    {/* Illuminated Paper-Drop Slot on counter top-front */}
    <mesh position={[0, 0.96, 0.48]}>
      <boxGeometry args={[0.58, 0.12, 0.08]} />
      <meshStandardMaterial color="#141820" metalness={0.7} />
    </mesh>
    <mesh position={[0, 0.96, 0.525]}>
      <planeGeometry args={[0.48, 0.04]} />
      <meshBasicMaterial color={isDead ? '#222630' : '#ffd868'} />
    </mesh>
    {/* Side Black-Smoke Exhaust Funnel (+X = 0.52) */}
    <group position={[0.56, 0.96, 0.48]} rotation={[0.35, 0.18, 0]}>
      <mesh><cylinderGeometry args={[0.12, 0.09, 0.26, 14]} />
        <meshStandardMaterial color="#2a2d34" metalness={0.72} roughness={0.42} /></mesh>
    </group>
    {/* Indicator Beacon Orb on top */}
    <mesh position={[0, 1.94, 0.18]}>
      <sphereGeometry args={[0.15, 16, 12]} />
      <meshStandardMaterial color={orbColor} emissive={orbColor} emissiveIntensity={orbEmit} />
    </mesh>
    {!isDead && <pointLight position={[0, 2.0, 0.85]} intensity={2.1} distance={7.5} decay={1.6} color={isSmoke ? '#ff6a54' : '#ffd574'} />}
  </group>;
};

// ---------------------------------------------------------------- Digital Town Clock Tower (Right Background)
const ClockTower: React.FC<{tex: TexSet; t: number}> = ({tex, t}) => {
  const clkTex = t >= 63.10 ? tex.clk12 : t >= 47.00 ? tex.clk59 : tex.clk55;
  return <group position={[3.60, 0, -9.20]} rotation={[0, -0.20, 0]}>
    <mesh position={[0, 2.8, 0]} castShadow><boxGeometry args={[1.65, 5.6, 1.65]} />
      <Mat p={tex.brick} c="#9e6252" r={0.82} /></mesh>
    <mesh position={[0, 5.85, 0]}><coneGeometry args={[1.28, 1.15, 4]} />
      <meshStandardMaterial color="#3b2626" roughness={0.75} /></mesh>
    <mesh position={[0, 4.45, 0.84]}><planeGeometry args={[1.38, 0.72]} />
      <meshBasicMaterial map={clkTex} /></mesh>
  </group>;
};

// ---------------------------------------------------------------- Plaza Wooden Bench (Matches Video 20)
const PlazaBench: React.FC<{tex: TexSet}> = ({tex}) => (
  <group position={[-3.15, 0, -2.55]} rotation={[0, 0.25, 0]}>
    <mesh position={[0, 0.33, 0]} castShadow receiveShadow><boxGeometry args={[1.85, 0.06, 0.56]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    <mesh position={[0, 0.62, -0.25]} castShadow><boxGeometry args={[1.85, 0.32, 0.06]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    {[-0.78, 0.78].map((lx, i) => <mesh key={i} position={[lx, 0.16, 0]} castShadow>
      <boxGeometry args={[0.09, 0.32, 0.48]} /><meshStandardMaterial color="#2b313a" metalness={0.6} roughness={0.5} />
    </mesh>)}
  </group>
);

// ---------------------------------------------------------------- Overhead Festival String Fairy Bulbs + Dust Motes
const BULB_COLS = ['#ffd666', '#ff8866', '#72f0b4', '#ffea94', '#74c8ff'];
const FestivalLights: React.FC<{t: number; glowTex: THREE.CanvasTexture}> = ({t, glowTex}) => (
  <group>
    {Array.from({length: 28}, (_, i) => {
      const u = i / 27;
      const x = -7.5 + u * 15.0;
      const z = -5.2 - Math.sin(u * Math.PI) * 1.4;
      const y = 4.45 - Math.sin(u * Math.PI) * 0.55;
      const col = BULB_COLS[i % BULB_COLS.length];
      return <group key={i} position={[x, y, z]}>
        <mesh><sphereGeometry args={[0.075, 8, 6]} /><meshBasicMaterial color={col} /></mesh>
        <mesh><planeGeometry args={[0.38, 0.38]} />
          <meshBasicMaterial map={glowTex} color={col} transparent opacity={0.38 + 0.18 * Math.sin(t * 3.0 + i)}
            blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>;
    })}
  </group>
);

// ---------------------------------------------------------------- Multi-Burst 3D Fireworks System
type BurstSpec = {t0: number; x: number; y: number; z: number; col: string; col2: string; r: number};
const MIDNIGHT_BURSTS: BurstSpec[] = [
  {t0: 63.45, x: 0.0,  y: 9.8,  z: -16.0, col: '#ffd95e', col2: '#fff4b8', r: 3.8},
  {t0: 63.95, x: -4.2, y: 11.4, z: -19.0, col: '#68f2a8', col2: '#e2ffef', r: 3.2},
  {t0: 64.40, x: 4.5,  y: 10.8, z: -18.0, col: '#ff7a6b', col2: '#ffe29c', r: 3.4},
  {t0: 64.95, x: -1.8, y: 12.6, z: -21.0, col: '#ffd258', col2: '#76c8ff', r: 4.0},
  {t0: 65.45, x: 2.8,  y: 12.0, z: -20.0, col: '#74d2ff', col2: '#ffffff', r: 3.5},
  {t0: 66.05, x: -5.5, y: 9.4,  z: -17.5, col: '#ffba52', col2: '#fff2b0', r: 3.3},
  {t0: 66.55, x: 5.8,  y: 9.6,  z: -18.5, col: '#ffe268', col2: '#ff8a7a', r: 3.4},
  {t0: 67.15, x: 0.4,  y: 13.4, z: -22.0, col: '#ffd95e', col2: '#8af5be', r: 4.2},
  {t0: 67.80, x: -3.0, y: 11.0, z: -18.5, col: '#ff966b', col2: '#fff5c8', r: 3.2},
  {t0: 68.40, x: 3.2,  y: 11.5, z: -19.0, col: '#ffd95e', col2: '#ffffff', r: 3.4},
  // Finale gentle repeat waves (83.8..89.87s)
  {t0: 84.00, x: -2.2, y: 10.5, z: -18.0, col: '#ffd95e', col2: '#fff5c8', r: 3.6},
  {t0: 84.85, x: 2.6,  y: 11.8, z: -19.5, col: '#74e8b4', col2: '#ffe688', r: 3.4},
  {t0: 85.85, x: 0.0,  y: 12.8, z: -21.0, col: '#ffd258', col2: '#ffffff', r: 4.0},
  {t0: 87.00, x: -4.2, y: 10.2, z: -17.5, col: '#ff9472', col2: '#fff0b2', r: 3.2},
  {t0: 88.00, x: 4.0,  y: 10.8, z: -18.5, col: '#ffd95e', col2: '#84dcff', r: 3.5},
];
const FireworkBurst: React.FC<{b: BurstSpec; t: number; glowTex: THREE.CanvasTexture}> = ({b, t, glowTex}) => {
  const dt = t - b.t0;
  if (dt < -0.35 || dt > 2.6) return null;
  if (dt < 0) {
    // Rising rocket streak
    const u = (dt + 0.35) / 0.35;
    const ry = 1.6 + (b.y - 1.6) * u;
    return <mesh position={[b.x, ry, b.z]}>
      <sphereGeometry args={[0.14, 8, 6]} /><meshBasicMaterial color="#fff3b0" />
    </mesh>;
  }
  const u = Math.min(1, dt / 2.2);
  const exp = 1 - (1 - u) * (1 - u);
  const fade = Math.max(0, 1 - Math.max(0, (dt - 0.8) / 1.7));
  return <group position={[b.x, b.y - u * u * 1.1, b.z]}>
    <mesh><planeGeometry args={[b.r * 2.1 * exp + 1.0, b.r * 2.1 * exp + 1.0]} />
      <meshBasicMaterial map={glowTex} color={b.col} transparent opacity={0.42 * fade}
        blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    {Array.from({length: 18}, (_, i) => {
      const th = (i / 18) * Math.PI * 2;
      const ph = ((i * 5) % 9) * 0.32 - 1.1;
      const rad = b.r * exp;
      const px = Math.cos(th) * Math.cos(ph) * rad;
      const py = Math.sin(ph) * rad * 0.85;
      const pz = Math.sin(th) * Math.cos(ph) * rad * 0.55;
      return <mesh key={i} position={[px, py, pz]}>
        <sphereGeometry args={[0.16 + 0.08 * fade, 7, 5]} />
        <meshBasicMaterial color={i % 2 === 0 ? b.col : b.col2} transparent opacity={fade} />
      </mesh>;
    })}
  </group>;
};

const DustMotes: React.FC<{t: number; glowTex: THREE.CanvasTexture}> = ({t, glowTex}) => (
  <group>
    {Array.from({length: 58}, (_, i) => {
      const x = -10 + (i * 1.63) % 20 + Math.sin(t * 0.28 + i * 1.7) * 0.38;
      const y = 0.65 + (i * 0.31) % 3.6 + Math.sin(t * 0.45 + i * 2.1) * 0.16;
      const z = -7.2 + (i * 0.67) % 4.0 + Math.cos(t * 0.24 + i) * 0.18;
      return <mesh key={i} position={[x, y, z]}>
        <planeGeometry args={[0.050, 0.050]} />
        <meshBasicMaterial map={glowTex} color="#ffd97a" transparent
          opacity={0.18 + 0.12 * Math.sin(t * 1.2 + i * 0.7)}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>;
    })}
  </group>
);

// ---------------------------------------------------------------- SetBefore / SetAfter
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const krishRocket: BurstSpec = {t0: 19.45, x: -0.2, y: 8.8, z: -15.5, col: '#ffd95e', col2: '#fff8c8', r: 3.4};

  return <>
    <hemisphereLight intensity={0.82} color="#6880b8" groundColor="#40342a" />
    {/* Warm festival side key + cool starry night rim */}
    <directionalLight position={[12, 8.5, 6.5]} intensity={1.95} color="#ffd088" castShadow />
    <directionalLight position={[-10, 6.0, -8.0]} intensity={1.15} color="#8ba8ff" />
    <HorizonWorld tex={tex} />
    <FamiliarTeaKadai tex={tex} t={t} />
    <PattaasuBoxMonument tex={tex} t={t} />
    <ClockTower tex={tex} t={t} />
    <PlazaBench tex={tex} />
    <FestivalLights t={t} glowTex={tex.glow} />
    {/* Warm outer streetlamps clear of camera corridors */}
    {([-8.5, 6.5]).map((x, i) => (
      <group key={i} position={[x, 0, 3.60]}>
        <mesh position={[0, 1.85, 0]} castShadow><cylinderGeometry args={[0.06, 0.09, 3.7, 10]} />
          <meshStandardMaterial color="#2e3540" metalness={0.7} roughness={0.45} /></mesh>
        <mesh position={[0, 3.75, 0]}><sphereGeometry args={[0.18, 12, 10]} />
          <meshStandardMaterial color="#ffe4a4" emissive="#ffb040" emissiveIntensity={1.6} /></mesh>
        <pointLight position={[0, 3.55, 0]} intensity={2.0} distance={8.5} decay={1.6} color="#ffc46a" />
      </group>
    ))}
    <FireworkBurst b={krishRocket} t={t} glowTex={tex.glow} />
    {MIDNIGHT_BURSTS.map((b, i) => <FireworkBurst key={i} b={b} t={t} glowTex={tex.glow} />)}
    <DustMotes t={t} glowTex={tex.glow} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={2.35} c="#ffe4b4" />
  </>;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);
  const sootAge = t >= 29.75 && t < 32.80 ? (t - 29.75) / 3.05 : -1;
  const k = chars.find((c) => c.who === 'kid');
  const leo = chars.find((c) => c.who === 'leo');
  const karthik = chars.find((c) => c.who === 'karthik');

  return <>
    {chars.map((c, i) => <Roblox key={i} c={c} />)}

    {/* 16.05..19.00: Krishnan proud NEW SCOOTER paper slip */}
    {t >= 16.05 && t < 19.00 && k && (
      <mesh position={[k.p[0] + Math.sin(k.ry) * 0.34, 0.94, k.p[2] + Math.cos(k.ry) * 0.34]} rotation={[0.35, k.ry, 0]}>
        <boxGeometry args={[0.26, 0.18, 0.008]} /><meshStandardMaterial map={tex.slipKrish} roughness={0.75} />
      </mesh>
    )}

    {/* 21.30..29.35: Kadhir oversized smug scroll "1000 REELS + 100 VADA!" */}
    {t >= 21.30 && t < 29.35 && leo && (
      <mesh position={[leo.p[0] + Math.sin(leo.ry) * 0.34, 0.78, leo.p[2] + Math.cos(leo.ry) * 0.34]} rotation={[0.28, leo.ry, 0]}>
        <boxGeometry args={[0.36, 0.28, 0.010]} /><meshStandardMaterial map={tex.slipKadhir} roughness={0.78} />
      </mesh>
    )}

    {/* 29.75..32.80: Comedic black charcoal soot explosion cloud blasting out of vent onto Kadhir */}
    {sootAge >= 0 && <group position={[0.45, 0.92 + sootAge * 0.18, -4.15 + sootAge * 0.85]}>
      {[[0, 0, 0], [-0.14, 0.10, 0.08], [0.16, -0.06, 0.10], [0.04, 0.16, -0.05]].map(([dx, dy, dz], i) => (
        <mesh key={i} position={[dx * (1 + sootAge), dy * (1 + sootAge), dz]}>
          <sphereGeometry args={[0.14 + sootAge * 0.26, 10, 8]} />
          <meshStandardMaterial color="#1f2026" roughness={0.95} transparent opacity={Math.max(0, 0.88 * (1 - sootAge))} depthWrite={false} />
        </mesh>
      ))}
    </group>}

    {/* 34.55..52.10 (excluding 39..46.8 flashback): Karthik holding small Dec 31 calendar page cleanly clear of hoodie */}
    {t >= 34.55 && t < 52.10 && !(t >= 39.00 && t < 46.80) && karthik && (
      <mesh position={[karthik.p[0] + Math.sin(karthik.ry) * 0.42, karthik.sit ? 0.72 : 0.94, karthik.p[2] + Math.cos(karthik.ry) * 0.42]}
        rotation={[0.45, karthik.ry, 0]}>
        <boxGeometry args={[0.22, 0.16, 0.008]} /><meshStandardMaterial map={tex.slipBlank} roughness={0.82} />
      </mesh>
    )}

    {/* 39.00..46.80 ONLY: Sepia Flashback props beside Karthik (crate table, REJECTED envelope, empty tin coin bowl) */}
    {t >= 39.00 && t < 46.80 && <group position={[-2.42, 0, -2.02]} rotation={[0, 0.25, 0]}>
      <mesh position={[0, 0.24, 0]} castShadow><boxGeometry args={[0.56, 0.48, 0.42]} />
        <Mat p={tex.wood} c="#8c6844" r={0.82} /></mesh>
      <mesh position={[-0.10, 0.495, 0.02]} rotation={[-Math.PI / 2, 0, -0.18]}>
        <planeGeometry args={[0.26, 0.18]} /><meshStandardMaterial map={tex.slipReject} roughness={0.85} />
      </mesh>
      <mesh position={[0.14, 0.52, -0.02]}>
        <cylinderGeometry args={[0.075, 0.055, 0.075, 14]} /><meshStandardMaterial color="#848b94" metalness={0.7} roughness={0.45} />
      </mesh>
      <pointLight position={[0, 1.35, 0.45]} intensity={1.85} distance={4.8} decay={1.6} color="#ffcf88" />
    </group>}

    {/* 79.80..89.87: Warm golden sparkler held cleanly in Krishnan right hand during celebration */}
    {t >= 79.80 && k && (
      <group position={[k.p[0] + 0.32, 1.24, k.p[2] + (k.ry > 1.5 ? -0.15 : 0.25)]}>
        <mesh><cylinderGeometry args={[0.010, 0.010, 0.28, 6]} /><meshStandardMaterial color="#555" /></mesh>
        <mesh position={[0, 0.16, 0]}><sphereGeometry args={[0.055 + 0.02 * Math.sin(t * 24), 8, 6]} />
          <meshBasicMaterial color="#ffe888" /></mesh>
        <mesh position={[0, 0.16, 0]}><planeGeometry args={[0.42, 0.42]} />
          <meshBasicMaterial map={tex.glow} color="#ffd464" transparent opacity={0.68}
            blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}
  </>;
};
