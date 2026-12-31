// 22_border_power_cut — 360-deg Golden-Hour Tamil Town Plaza, Oor Border Arch & Line,
// Familiar Nair Tea Kadai, Fire Hands / Silver Cyan Speed Lines / Green Strength Particles / Smoke / Steaming Tea.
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
import {ROBLOX, powersActiveAt, type Stage} from './stage';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 1.65, c = '#fff0d4'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.48);
  return <pointLight position={[s.x + d.x * 1.4, s.y + 0.72, s.z + d.z * 1.4]} intensity={i} distance={5.8} decay={1.6} color={c} />;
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
  const R = seeded(301);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#404552'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) { const v = Math.round(52 + R() * 44); g.fillStyle = `rgb(${v},${v + 2},${v + 6})`; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); }
    for (let i = 0; i < 18; i++) { g.strokeStyle = 'rgba(26,29,36,0.34)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(R() * w, R() * h); g.lineTo(R() * w, R() * h); g.stroke(); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3600; i++) { const v = Math.round(80 + R() * 82); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 2, 2); } });
  // Minimum roughness 110 so bright golden sun never spikes specular NaN on asphalt
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { const v = Math.round(112 + R() * 75); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(R() * w, R() * h, 18 + R() * 34, 12 + R() * 24, R() * 3, 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function tileMaps(hex = '#d19872', grout = '#7c553e'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(303);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = grout; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.09); g.fillRect(x * 64 + 3, y * 64 + 3, 58, 58); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#505050'; g.fillRect(0, 0, w, h); g.fillStyle = '#b8b8b8'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) g.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#a8a8a8'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function plasterMaps(hex = '#efe0c0'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(307);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3800; i++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.07); g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 4); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { const v = Math.round(102 + R() * 58); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#c0c0c0'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function woodMaps(hex = '#8a5d34'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(309);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) {
      const y = p * 86; g.fillStyle = shade(hex, (R() - 0.5) * 0.11); g.fillRect(0, y, w, 84);
      g.fillStyle = shade(hex, -0.20); g.fillRect(0, y + 83, w, 3);
      g.strokeStyle = shade(hex, -0.09); g.lineWidth = 1.5;
      for (let s = 0; s < 5; s++) { g.beginPath(); const yy = y + 8 + R() * 68; g.moveTo(0, yy); g.bezierCurveTo(170, yy + 4, 340, yy - 4, w, yy); g.stroke(); }
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#828282'; g.fillRect(0, 0, w, h); for (let i = 0; i < 600; i++) { const v = Math.round(98 + R() * 52); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#a4a4a4'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function paintGoldenSky(): HTMLCanvasElement {
  return canvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#3d78c4');
    gr.addColorStop(0.32, '#6ca9e6');
    gr.addColorStop(0.49, '#ffdca6');
    gr.addColorStop(0.56, '#ffb86e');
    gr.addColorStop(1.00, '#84966e');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // Warm golden sun orb on far horizon
    const sunG = g.createRadialGradient(w * 0.65, h * 0.43, 8, w * 0.65, h * 0.43, 96);
    sunG.addColorStop(0, '#fff9dc'); sunG.addColorStop(0.35, '#ffe08a'); sunG.addColorStop(1, 'rgba(255,210,120,0)');
    g.fillStyle = sunG; g.beginPath(); g.arc(w * 0.65, h * 0.43, 96, 0, 7); g.fill();
  });
}

function paintTeaSign(): HTMLCanvasElement {
  return canvas(512, 128, (g, w, h) => {
    g.fillStyle = '#204a32'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f2c14e'; g.lineWidth = 7; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#fff6dc'; g.font = 'bold 44px "Noto Sans Tamil Bold", "Noto Sans Tamil", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('நாயர் டீக்கடை', w / 2, h / 2 - 4);
  });
}

function paintBorderSign(): HTMLCanvasElement {
  return canvas(768, 160, (g, w, h) => {
    g.fillStyle = '#1e2736'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffcc33'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#ffd54a'; g.font = 'bold 54px "Noto Sans Tamil Bold", "Noto Sans Tamil", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('ஊர் எல்லை  •  OOR BORDER', w / 2, h / 2);
  });
}

function paintBoxLabel(): HTMLCanvasElement {
  return canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#b98952'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#7c562c'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#d4b488'; g.fillRect(w / 2 - 18, 8, 36, h - 16); // packing tape strip
    g.fillStyle = '#3b2814'; g.font = 'bold 28px sans-serif'; g.textAlign = 'center';
    g.fillText('PARCEL', w / 2, h / 2 + 10);
  });
}

function paintBookTex(bg: string, title: string): THREE.CanvasTexture {
  return tex(canvas(128, 160, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f8f5ec'; g.fillRect(14, 24, w - 28, 42);
    g.fillStyle = '#242934'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.fillText(title, w / 2, 52);
  }));
}

function paintRadialGlow(): THREE.CanvasTexture {
  const c = canvas(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    gr.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    gr.addColorStop(0.35, 'rgba(255,245,215,0.65)');
    gr.addColorStop(0.70, 'rgba(255,215,140,0.18)');
    gr.addColorStop(1.0, 'rgba(255,190,100,0.0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  return tex(c, 1, 1, true);
}

type TexSet = {
  sky: THREE.CanvasTexture; road: Pb; kerb: Pb; plaza: Pb; brick: Pb; plaster: Pb; plaster2: Pb; plaster3: Pb; wood: Pb;
  signTea: THREE.CanvasTexture; signBorder: THREE.CanvasTexture; boxTex: THREE.CanvasTexture;
  bookBlue: THREE.CanvasTexture; bookGold: THREE.CanvasTexture; bookRed: THREE.CanvasTexture;
  glow: THREE.CanvasTexture;
};

function makeAllTex(): TexSet {
  return {
    sky: tex(paintGoldenSky(), 1, 1, true),
    road: pbrOf(asphaltMaps(), 18, 2),
    kerb: pbrOf(tileMaps('#cab49a', '#8c7a66'), 36, 1),
    plaza: pbrOf(tileMaps('#d89c74', '#85583d'), 28, 2),
    brick: pbrOf(tileMaps('#b55f44', '#5c3428'), 3, 2),
    plaster: pbrOf(plasterMaps('#f0dfc2'), 2, 2),
    plaster2: pbrOf(plasterMaps('#d6e4ef'), 2, 2),
    plaster3: pbrOf(plasterMaps('#f2d7c8'), 2, 2),
    wood: pbrOf(woodMaps('#855832'), 2, 1),
    signTea: tex(paintTeaSign()),
    signBorder: tex(paintBorderSign()),
    boxTex: tex(paintBoxLabel()),
    bookBlue: paintBookTex('#2962a8', 'MATHS'),
    bookGold: paintBookTex('#d69a29', 'NOTES'),
    bookRed: paintBookTex('#b83834', 'SCIENCE'),
    glow: paintRadialGlow(),
  };
}

const Mat: React.FC<{p: Pb; c?: string; r?: number; b?: number}> = ({p, c = '#ffffff', r = 0.85, b = 0.04}) =>
  <meshStandardMaterial map={p.map} bumpMap={p.bump} bumpScale={b} roughnessMap={p.rough} roughness={r} color={c} />;

// ---------------------------------------------------------------- 360-deg Golden-Hour Tamil Town HorizonWorld
const SKYLINE_RING: [number, number, number, number, number][] = [
  [-18, -16, 6.2, 5.2, 0.25], [-10, -18, 5.4, 4.6, 0.05], [-2, -19, 7.6, 5.8, -0.04], [7, -18, 6.2, 4.8, -0.15], [16, -16, 6.8, 5.4, -0.35],
  [21, -6, 6.0, 4.6, -1.45], [22, 6, 7.2, 5.2, -1.65],
  [17, 17, 6.4, 5.0, -2.55], [7, 19, 5.6, 4.6, 3.05], [-3, 18, 7.0, 5.4, 3.12], [-14, 17, 5.8, 4.8, 2.75],
  [-21, 7, 6.6, 5.0, 1.65], [-20, -6, 5.6, 4.6, 1.45],
];
const HILL_RING: [number, number, number, number, number][] = [
  [-45, -45, 16, 36, 0.2], [0, -52, 20, 44, 0.0], [45, -42, 18, 38, -0.3],
  [52, 4, 15, 34, 1.5], [40, 44, 18, 40, 2.6], [-4, 52, 19, 44, 3.1], [-44, 42, 16, 36, -2.4], [-52, 0, 17, 38, 1.6],
];
const PALM_RING: [number, number, number, number][] = [
  [-13.5, -8.5, 5.2, 0.2], [11.5, -9.0, 5.6, -0.3], [14.5, 9.2, 5.0, 2.5], [-12.0, 9.8, 5.5, 2.8], [3.5, -13.5, 5.4, 0.1], [-15.5, 2.5, 4.8, 1.3],
];

const HorizonWorld: React.FC<{tex: TexSet}> = ({tex}) => (
  <group>
    <mesh><sphereGeometry args={[95, 32, 20]} /><meshBasicMaterial map={tex.sky} side={THREE.BackSide} depthWrite={false} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
      <circleGeometry args={[92, 48]} /><meshStandardMaterial color="#6e7552" roughness={0.95} />
    </mesh>
    {/* Main Road (y=0) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[180, 6.2]} /><Mat p={tex.road} r={0.92} b={0.04} />
    </mesh>
    {Array.from({length: 22}, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-36 + i * 3.4, 0.007, 0]}>
        <planeGeometry args={[1.3, 0.11]} /><meshStandardMaterial color="#e8dec2" roughness={0.85} />
      </mesh>
    ))}
    {[-1, 1].map((s) => <group key={s}>
      <mesh position={[0, 0.05, s * 3.2]} receiveShadow>
        <boxGeometry args={[180, 0.10, 1.4]} /><Mat p={tex.kerb} r={0.78} b={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, s * 6.8]} receiveShadow>
        <planeGeometry args={[180, 7.2]} /><Mat p={tex.plaza} r={0.75} b={0.05} />
      </mesh>
    </group>)}
    {HILL_RING.map(([x, z, h, w, ry], i) => (
      <mesh key={`h-${i}`} position={[x, h * 0.35, z]} rotation={[0, ry, 0]}>
        <coneGeometry args={[w * 0.65, h, 7]} /><meshStandardMaterial color={i % 2 ? '#5a6e54' : '#657552'} roughness={0.95} />
      </mesh>
    ))}
    {SKYLINE_RING.map(([x, z, h, w, ry], i) => (
      <group key={`sb-${i}`} position={[x, 0, z]} rotation={[0, ry, 0]}>
        <mesh position={[0, h / 2, 0]}><boxGeometry args={[w, h, 3.2]} />
          <Mat p={[tex.plaster, tex.plaster2, tex.plaster3][i % 3]} r={0.85} b={0.05} /></mesh>
        <mesh position={[0, h + 0.25, 0]}><boxGeometry args={[w + 0.3, 0.45, 3.4]} />
          <meshStandardMaterial color="#9c5442" roughness={0.78} /></mesh>
        {[0.38, 0.68].map((wy, wi) => (
          <mesh key={wi} position={[(i % 2 ? -0.6 : 0.6), h * wy, -1.62]}>
            <planeGeometry args={[0.8, 0.7]} /><meshStandardMaterial color="#4a586b" roughness={0.4} />
          </mesh>
        ))}
      </group>
    ))}
    {PALM_RING.map(([x, z, h, a], i) => (
      <group key={`pm-${i}`} position={[x, 0, z]} rotation={[0, a, 0]}>
        <mesh position={[0, h / 2, 0]} rotation={[0.07, 0, 0]}>
          <cylinderGeometry args={[0.10, 0.16, h, 7]} /><meshStandardMaterial color="#5c422c" roughness={0.9} />
        </mesh>
        {[0, 1, 2, 3, 4].map((fi) => (
          <mesh key={fi} position={[Math.cos(fi * 1.25) * 0.7, h + 0.1, Math.sin(fi * 1.25) * 0.7]} rotation={[0.45, fi * 1.25, 0]}>
            <boxGeometry args={[0.35, 0.05, 1.5]} /><meshStandardMaterial color="#356e2d" roughness={0.85} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

// ---------------------------------------------------------------- Familiar Nair Tea Kadai & Wooden Bench
const FamiliarTeaKadai: React.FC<{tex: TexSet; t: number}> = ({tex, t}) => (
  <group>
    <group position={[-5.4, 0, -7.8]} rotation={[0, 0.08, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.6]} receiveShadow>
        <planeGeometry args={[5.8, 3.8]} /><Mat p={tex.plaza} c="#e2ba91" r={0.68} b={0.04} />
      </mesh>
      <mesh position={[0, 1.65, -1.55]} castShadow><boxGeometry args={[5.2, 3.3, 0.22]} /><Mat p={tex.brick} r={0.84} b={0.05} /></mesh>
      {[-2.5, 2.5].map((x, i) => <mesh key={i} position={[x, 1.65, -0.15]} castShadow>
        <boxGeometry args={[0.20, 3.3, 3.0]} /><Mat p={tex.plaster} r={0.82} b={0.05} /></mesh>)}
      <mesh position={[0, 3.36, -0.15]} castShadow><boxGeometry args={[5.4, 0.18, 3.2]} /><Mat p={tex.wood} r={0.75} /></mesh>
      <mesh position={[0, 2.92, 1.48]}><planeGeometry args={[3.6, 0.85]} /><meshStandardMaterial map={tex.signTea} roughness={0.68} /></mesh>
      {/* Striped tea awning */}
      <mesh position={[0, 2.48, 1.72]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[5.3, 0.05, 0.82]} /><meshStandardMaterial color="#b93e2e" roughness={0.88} side={THREE.DoubleSide} />
      </mesh>
      {/* Front serving counter + gleaming brass tea samovar + stove area */}
      <mesh position={[0, 0.44, 1.25]} castShadow><boxGeometry args={[4.4, 0.88, 0.58]} /><Mat p={tex.wood} r={0.72} /></mesh>
      <mesh position={[1.35, 1.12, 1.25]}><cylinderGeometry args={[0.22, 0.24, 0.44, 16]} />
        <meshStandardMaterial color="#d4a84e" metalness={0.82} roughness={0.34} /></mesh>
      {/* Clean stacked glass tea cups + soapy wash tub on counter (highlighted in fn1 super-speed wash!) */}
      {t >= 70.04 && <group>
        <mesh position={[-0.70, 0.94, 1.28]}><cylinderGeometry args={[0.20, 0.16, 0.14, 14]} />
          <meshStandardMaterial color="#3c7eb8" roughness={0.45} /></mesh>
        <mesh position={[-0.70, 1.01, 1.28]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.18, 14]} />
          <meshStandardMaterial color="#d6f4ff" roughness={0.25} /></mesh>
        {[-0.25, -0.08, 0.09, 0.26, 0.43].map((cx, ci) => (
          <group key={ci} position={[cx, 0.94, 1.28]}>
            <mesh><cylinderGeometry args={[0.048, 0.038, 0.11, 10]} />
              <meshStandardMaterial color="#d8f2ff" roughness={0.18} metalness={0.1} /></mesh>
            {ci % 2 === 0 && <mesh position={[0, 0.11, 0]}><cylinderGeometry args={[0.045, 0.036, 0.10, 10]} />
              <meshStandardMaterial color="#ffe8a8" roughness={0.22} /></mesh>}
          </group>
        ))}
      </group>}
      <pointLight position={[0, 2.35, 1.75]} intensity={1.4} distance={6.5} decay={1.6} color="#ffcf82" />
    </group>

    {/* Dedicated visible Tea Kadai Stove (aduppu) with glowing ember & pot for fn2 */}
    <group position={[-3.65, 0, -5.80]}>
      <mesh position={[0, 0.36, 0]} castShadow><boxGeometry args={[0.56, 0.72, 0.46]} /><meshStandardMaterial color="#353942" roughness={0.75} /></mesh>
      <mesh position={[0, 0.74, 0]}><cylinderGeometry args={[0.15, 0.15, 0.04, 14]} /><meshStandardMaterial color="#181a20" roughness={0.8} /></mesh>
      <mesh position={[0, 0.80, 0]}><sphereGeometry args={[0.08, 10, 8]} /><meshBasicMaterial color="#ff7a1f" /></mesh>
      <mesh position={[0, 0.92, 0]}><cylinderGeometry args={[0.17, 0.15, 0.20, 14]} /><meshStandardMaterial color="#b4bec8" metalness={0.75} roughness={0.35} /></mesh>
      <pointLight position={[0, 1.15, 0.45]} intensity={1.6} distance={4.5} decay={1.6} color="#ffb868" />
    </group>

    {/* Familiar wooden tea bench shifted slightly south so fn1/fn2 counter & stove stay wide open */}
    <group position={[-4.30, 0, -4.25]}>
      <mesh position={[0, 0.44, 0]} castShadow><boxGeometry args={[2.05, 0.08, 0.56]} /><Mat p={tex.wood} r={0.76} /></mesh>
      {[-0.82, 0.82].map((lx, i) => (
        <mesh key={i} position={[lx, 0.22, 0]} castShadow><boxGeometry args={[0.10, 0.44, 0.46]} /><Mat p={tex.wood} r={0.82} /></mesh>
      ))}
    </group>
  </group>
);

// ---------------------------------------------------------------- Painted Oor Border Line & Twin Stone Arch (x = 4.80)
const OorBorderGate: React.FC<{tex: TexSet; pwrOn: boolean; cutPulse: number}> = ({tex, pwrOn, cutPulse}) => (
  <group position={[4.80, 0, 0]}>
    {/* High-contrast yellow/black hazard painted border stripe cleanly visible in foot close-ups! */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 0]}>
      <planeGeometry args={[0.24, 6.2]} /><meshStandardMaterial color={pwrOn ? '#ffd13b' : '#404856'} roughness={0.62} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.18, 0.012, 0]}>
      <planeGeometry args={[0.08, 6.2]} /><meshStandardMaterial color="#f5f5f5" roughness={0.75} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.18, 0.012, 0]}>
      <planeGeometry args={[0.08, 6.2]} /><meshStandardMaterial color="#f5f5f5" roughness={0.75} />
    </mesh>
    {/* Expanding electric ring at "TAMAAR!" (36.45s) */}
    {cutPulse > 0 && cutPulse < 1 && (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[0.25 + cutPulse * 4.2, 0.45 + cutPulse * 4.5, 32]} />
        <meshBasicMaterial color="#6ce6ff" transparent opacity={1 - cutPulse} depthWrite={false} />
      </mesh>
    )}
    {/* Twin outer stone pillars clear of road & cameras (z = +/-4.65) + overhead beam */}
    {[-4.65, 4.65].map((pz, i) => (
      <group key={i} position={[0, 0, pz]}>
        <mesh position={[0, 1.95, 0]} castShadow><boxGeometry args={[0.42, 3.9, 0.42]} /><Mat p={tex.plaster} c="#d9cfc0" r={0.82} /></mesh>
        <mesh position={[0, 3.98, 0]}><sphereGeometry args={[0.18, 12, 10]} />
          <meshStandardMaterial color={pwrOn ? '#ffe066' : '#323844'} emissive={pwrOn ? '#ffb830' : '#000000'} emissiveIntensity={pwrOn ? 1.4 : 0} /></mesh>
      </group>
    ))}
    <mesh position={[0, 3.72, 0]} castShadow><boxGeometry args={[0.32, 0.85, 9.6]} /><meshStandardMaterial color="#202a3c" roughness={0.68} /></mesh>
    <mesh position={[-0.17, 3.72, 0]} rotation={[0, -Math.PI / 2, 0]}>
      <planeGeometry args={[4.4, 0.78]} /><meshStandardMaterial map={tex.signBorder} roughness={0.55} />
    </mesh>
  </group>
);

// ---------------------------------------------------------------- Scooter + Power FX (Fire, Silver Speed Lines, Green Strength, Smoke, Shock Arcs)
const ScooterProp: React.FC<{p: [number, number, number]; rz?: number; ry?: number}> = ({p, rz = 0, ry = 0}) => (
  <group position={p} rotation={[0, ry, rz]}>
    <mesh position={[0, 0.36, 0]} castShadow><boxGeometry args={[1.05, 0.24, 0.38]} /><meshStandardMaterial color="#1f7ae0" roughness={0.35} metalness={0.4} /></mesh>
    <mesh position={[0.40, 0.68, 0]} rotation={[0, 0, -0.22]}><cylinderGeometry args={[0.045, 0.055, 0.56, 8]} /><meshStandardMaterial color="#dce4ee" metalness={0.6} roughness={0.35} /></mesh>
    <mesh position={[0.45, 0.94, 0]}><boxGeometry args={[0.08, 0.07, 0.54]} /><meshStandardMaterial color="#22252c" roughness={0.7} /></mesh>
    {[-0.36, 0.42].map((wx, i) => (
      <mesh key={i} position={[wx, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.12, 14]} /><meshStandardMaterial color="#1b1d24" roughness={0.85} />
      </mesh>
    ))}
  </group>
);

// ---------------------------------------------------------------- SetBefore / SetAfter
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const pwrOn = powersActiveAt(t);
  const cutPulse = t >= 30.85 && t < 31.61 ? (t - 30.85) / 0.76 : -1;

  return <>
    <hemisphereLight intensity={1.08} color="#bfe0ff" groundColor="#8f7254" />
    <directionalLight position={[14, 12, 8]} intensity={1.65} color="#fff0d2" castShadow />
    <directionalLight position={[-10, 7, -8]} intensity={0.75} color="#a4c8ff" />
    <HorizonWorld tex={tex} />
    <FamiliarTeaKadai tex={tex} t={t} />
    <OorBorderGate tex={tex} pwrOn={pwrOn} cutPulse={cutPulse} />

    {/* Cardboard Parcel Boxes stacked neatly on NORTH road edge (clear of pw3, bo1, io1/io2!) */}
    <group position={[2.20, 0, -2.05]}>
      <mesh position={[0, 0.30, 0]} castShadow><boxGeometry args={[0.68, 0.60, 0.64]} /><meshStandardMaterial map={tex.boxTex} roughness={0.86} /></mesh>
      <mesh position={[0.58, 0.24, 0.10]} rotation={[0, t >= 32.1 ? -0.35 : 0.2, 0]} castShadow><boxGeometry args={[0.50, 0.48, 0.50]} /><meshStandardMaterial map={tex.boxTex} roughness={0.86} /></mesh>
      <mesh position={[-0.15, 0.78, -0.05]} rotation={[t >= 32.1 ? -0.45 : 0, t >= 32.1 ? 0.55 : 0.12, t >= 32.1 ? 0.40 : 0]} castShadow>
        <boxGeometry args={[0.46, 0.42, 0.46]} /><meshStandardMaterial map={tex.boxTex} roughness={0.86} />
      </mesh>
    </group>

    <FaceKey n={setupAt(t).shot} cam={cam} i={setupAt(t).shot === 'fn2' ? 3.25 : 1.55} c="#fff0d4" />
  </>;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);
  const pwrOn = powersActiveAt(t);

  const kadhir = chars.find((c) => c.who === 'kadhir_fire');
  const krish = chars.find((c) => c.who === 'krishnan_silver');
  const arjun = chars.find((c) => c.who === 'arjun_green');
  const karthik = chars.find((c) => c.who === 'karthik_zero');
  const paati = chars.find((c) => c.who === 'mrsgreen');

  const showFireHands = pwrOn && kadhir && (t < 1.14 || (t >= 7.08 && t < 9.20) || (t >= 36.44 && t < 39.83));
  const showFireSmoke = kadhir && t >= 34.87 && t < 36.44;
  const showBlueTrail = pwrOn && krish && ((t >= 9.20 && t < 10.47) || (t >= 70.04 && t < 72.75));
  const showGreenAura = pwrOn && arjun && (t < 1.14 || (t >= 10.47 && t < 12.33) || (t >= 36.44 && t < 39.83) || (t >= 70.04 && t < 72.75));
  const scooterLift = arjun && (t < 1.14 || (t >= 10.47 && t < 12.33));
  const scooterDrop = t >= 33.26 && t < 34.87;
  const overloadArcs = t >= 45.34 && t < 53.64;
  const sootPoof = t >= 73.18 && t < 75.59;
  const teaSteam = t >= 21.19 && t < 24.70 || t >= 76.10;

  return <>
    {chars.map((c, i) => <Roblox key={i} c={c} />)}

    {/* 1. Kadhir Fire-Hand Orbs & Rising Ember Glow */}
    {showFireHands && kadhir && [-0.30, 0.30].map((sx, i) => (
      <group key={i} position={[kadhir.p[0] + sx, 0.72 + Math.sin(t * 18 + i) * 0.04, kadhir.p[2] + 0.28]}>
        <mesh><sphereGeometry args={[0.14 + 0.03 * Math.sin(t * 22 + i), 10, 8]} />
          <meshStandardMaterial color="#ff6a1a" emissive="#ff5500" emissiveIntensity={1.6} roughness={0.4} /></mesh>
        <mesh position={[0, 0.14, 0]}><sphereGeometry args={[0.075, 8, 6]} />
          <meshBasicMaterial color="#ffe45c" /></mesh>
        <mesh><planeGeometry args={[0.56, 0.56]} />
          <meshBasicMaterial map={tex.glow} color="#ff8024" transparent opacity={0.72} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    ))}

    {/* 2. Kadhir Sputtered Fire -> Rich Rising Grey Smoke Puffs from Both Palms */}
    {showFireSmoke && kadhir && Array.from({length: 10}, (_, i) => {
      const ph = ((t - 34.87) * 1.45 + i * 0.17) % 1;
      const sx = i % 2 ? -0.26 : 0.26;
      return <mesh key={i} position={[kadhir.p[0] + sx + Math.sin(ph * 7 + i) * 0.07, 0.70 + ph * 0.72, kadhir.p[2] + 0.36]}>
        <sphereGeometry args={[0.10 + ph * 0.18, 9, 7]} />
        <meshStandardMaterial color="#808592" roughness={0.95} transparent opacity={0.82 * (1 - ph)} depthWrite={false} />
      </mesh>;
    })}

    {/* 3. Krishnan Super-Silver Electric Blue Speed Streak Lines ("trailing blue lines") */}
    {showBlueTrail && krish && Array.from({length: 6}, (_, i) => {
      const dir = krish.ry >= 0 ? -1 : 1;
      return <mesh key={i} position={[krish.p[0] + dir * (0.42 + i * 0.24), 0.34 + i * 0.18, krish.p[2] + 0.16]}>
        <boxGeometry args={[0.88 - i * 0.06, 0.075, 0.065]} />
        <meshBasicMaterial color={i % 2 ? '#1ec4ff' : '#8aefff'} transparent opacity={0.94 - i * 0.10} />
      </mesh>;
    })}

    {/* 4. Arjun Swirling Green Strength Particles ("green particles go around") */}
    {showGreenAura && arjun && Array.from({length: 10}, (_, i) => {
      const ang = t * 5.2 + (i / 10) * Math.PI * 2;
      const rad = 0.56 + (i % 2) * 0.20;
      return <group key={i} position={[arjun.p[0] + Math.cos(ang) * rad, 0.42 + (i % 5) * 0.28 + Math.sin(t * 7 + i) * 0.06, arjun.p[2] + Math.sin(ang) * rad]}>
        <mesh><octahedronGeometry args={[0.075, 0]} />
          <meshStandardMaterial color="#46f078" emissive="#22c852" emissiveIntensity={1.5} roughness={0.35} /></mesh>
      </group>;
    })}

    {/* 5. Scooter Prop (lifted cleanly onto Arjun palms OR slammed onto Arjun foot!) */}
    {scooterLift && arjun && <ScooterProp p={[arjun.p[0], 1.32, arjun.p[2]]} ry={arjun.ry} />}
    {scooterDrop && (() => {
      const dropY = Math.max(0.0, (1.0 - Math.min(1, (t - 33.26) / 0.32)) * 1.32);
      return <ScooterProp p={[0.38, dropY, 0.05]} rz={dropY < 0.08 ? 0.28 : 0} ry={0.35} />;
    })()}

    {/* 6. Knocked School Books (bl1: knocked to road; gl2: respectfully returned!) */}
    {t >= 16.65 && t < 21.19 && (
      <group position={[t < 18.48 ? -0.25 : 0.12, t < 18.48 ? 0.88 : 0.04, t < 18.48 ? 0.25 : 0.38]}>
        <mesh position={[0, 0, 0]} rotation={[t < 18.48 ? 0.1 : 1.57, 0.2, 0.15]}><boxGeometry args={[0.24, 0.30, 0.05]} /><meshStandardMaterial map={tex.bookBlue} /></mesh>
        <mesh position={[0.14, 0.03, 0.12]} rotation={[t < 18.48 ? 0.1 : 1.57, -0.4, 0.0]}><boxGeometry args={[0.22, 0.28, 0.045]} /><meshStandardMaterial map={tex.bookGold} /></mesh>
        <mesh position={[-0.12, 0.04, -0.08]} rotation={[t < 18.48 ? 0.1 : 1.57, 0.6, 0.0]}><boxGeometry args={[0.22, 0.28, 0.045]} /><meshStandardMaterial map={tex.bookRed} /></mesh>
      </group>
    )}
    {t >= 57.08 && t < 60.09 && (
      <group position={[0.62, 0.88, -0.10]}>
        <mesh position={[0, 0, 0]} rotation={[1.57, 0, 0.2]}><boxGeometry args={[0.24, 0.30, 0.05]} /><meshStandardMaterial map={tex.bookBlue} /></mesh>
        <mesh position={[0, 0.05, 0]} rotation={[1.57, 0, 0.3]}><boxGeometry args={[0.22, 0.28, 0.045]} /><meshStandardMaterial map={tex.bookGold} /></mesh>
      </group>
    )}

    {/* 7. Flashback (45.34..53.64): Jagged Overload Sparks -> Bright Energy Streams into Karthik Chest */}
    {overloadArcs && krish && kadhir && arjun && karthik && <>
      {[kadhir, krish, arjun].map((h, hi) => (
        <group key={hi}>
          {t < 49.58 && Array.from({length: 4}, (_, si) => {
            const ang = t * 9 + si * 1.57 + hi;
            return <mesh key={si} position={[h.p[0] + Math.cos(ang) * 0.42, 0.72 + si * 0.14, h.p[2] + Math.sin(ang) * 0.35]} rotation={[0, ang, 0.7]}>
              <octahedronGeometry args={[0.075, 0]} /><meshBasicMaterial color={si % 2 ? '#ff4a2a' : '#ffcf48'} />
            </mesh>;
          })}
          {t >= 49.58 && Array.from({length: 6}, (_, k) => {
            const prog = ((t - 49.58) * 1.6 + k * 0.17) % 1;
            return <mesh key={k} position={[
              h.p[0] + (karthik.p[0] - h.p[0]) * prog,
              0.92 + Math.sin(prog * Math.PI) * 0.24,
              h.p[2] + (karthik.p[2] - h.p[2]) * prog,
            ]}>
              <sphereGeometry args={[0.075, 8, 6]} />
              <meshBasicMaterial color="#ffe066" />
            </mesh>;
          })}
        </group>
      ))}
    </>}

    {/* 8. Hot Tea Glasses + Rising Steam at Familiar Tea Bench (bl2 & fn3) */}
    {teaSteam && karthik && <>
      {[karthik, paati].filter(Boolean).map((ch, ci) => (
        <group key={ci} position={[ch!.p[0] + (ci === 0 ? 0.20 : -0.18), 0.78, ch!.p[2] + 0.34]}>
          <mesh><cylinderGeometry args={[0.045, 0.036, 0.11, 10]} /><meshStandardMaterial color="#d8f2ff" roughness={0.2} /></mesh>
          <mesh position={[0, 0.015, 0]}><cylinderGeometry args={[0.039, 0.032, 0.075, 10]} /><meshStandardMaterial color="#b56b38" roughness={0.6} /></mesh>
          {Array.from({length: 3}, (_, si) => {
            const sp = (t * 0.9 + si * 0.33) % 1;
            return <mesh key={si} position={[Math.sin(t * 3 + si) * 0.025, 0.09 + sp * 0.24, 0]}>
              <sphereGeometry args={[0.024 + sp * 0.022, 6, 6]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.48 * (1 - sp)} depthWrite={false} />
            </mesh>;
          })}
        </group>
      ))}
    </>}

    {/* 9. Finale Stove POOF Black Soot Cloud on Kadhir (fn2: 73.18..75.59s) */}
    {sootPoof && kadhir && (() => {
      const sage = Math.min(1, (t - 73.18) / 1.86);
      return <group position={[kadhir.p[0], 0.88 + sage * 0.18, kadhir.p[2] + 0.36]}>
        {[[0, 0, 0], [-0.12, 0.08, 0.06], [0.14, -0.04, 0.08], [0.02, 0.14, -0.04]].map(([dx, dy, dz], i) => (
          <mesh key={i} position={[dx * (1 + sage), dy * (1 + sage), dz]}>
            <sphereGeometry args={[0.11 + sage * 0.18, 8, 8]} />
            <meshStandardMaterial color="#23242b" roughness={0.95} transparent opacity={Math.max(0, 0.85 * (1 - sage))} depthWrite={false} />
          </mesh>
        ))}
      </group>;
    })()}
  </>;
};
