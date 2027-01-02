// 24_golden_tears v3 — Enclosed Tamil Home Kitchen (x=+18), Dense 3-Ring 360° Tamil Town (x=0, ZERO giant billboard),
// Enclosed Seva Clinic Waiting Room (x=-18) w/ Picture Windows onto Live Town, Arjun Reading Rx Downward, & Realistic Props!
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {TAKES} from './takes';
import {setupAt} from '../../engine/camera/camera';
import {ROBLOX, arjunRxGripPos, type Stage} from './stage';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 2.05, c = '#ffe7be'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.42);
  return <>
    <pointLight position={[s.x + d.x * 1.45, s.y + 0.58, s.z + d.z * 1.45]} intensity={i} distance={7.2} decay={1.45} color={c} />
    <pointLight position={[s.x - d.x * 1.40, s.y + 0.85, s.z - d.z * 1.40]} intensity={i * 0.45} distance={6.5} decay={1.6} color="#9bc4ff" />
  </>;
};

// ---------------------------------------------------------------- PBR & Architectural CanvasTexture Generators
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

function cobbleMaps(hex = '#b8ac98', grout = '#7b7162'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(2401);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = grout; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.14);
      g.fillRect(x * 64 + (y % 2 ? 12 : 3), y * 64 + 3, 56, 56);
    }
  });
  const bump = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#303030'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = '#d4d4d4';
      g.fillRect(x * 64 + (y % 2 ? 12 : 3), y * 64 + 3, 56, 56);
    }
  });
  const rough = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 600; i++) {
      g.fillStyle = R() > 0.5 ? '#e4e4e4' : '#969696';
      g.fillRect(R() * w, R() * h, 10, 10);
    }
  });
  return [map, bump, rough];
}

function asphaltMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(2409);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#474a50'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) {
      g.fillStyle = R() > 0.5 ? '#54575e' : '#3a3d42';
      g.fillRect(R() * w, R() * h, 4, 4);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = R() > 0.5 ? '#b4b4b4' : '#555555'; g.fillRect(R() * w, R() * h, 4, 4); }
  });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#dcdcdc'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function woodMaps(hex = '#8a5832'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(2402);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 6; r++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.12);
      g.fillRect(0, r * 85, w, 83);
      g.fillStyle = '#3a2210'; g.fillRect(0, r * 85 + 83, w, 2);
    }
    for (let i = 0; i < 160; i++) { g.fillStyle = shade(hex, -0.09); g.fillRect(R() * w, R() * h, 70 + R() * 90, 2); }
  });
  const bump = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 6; r++) { g.fillStyle = '#303030'; g.fillRect(0, r * 85 + 83, w, 3); }
  });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function roofTileMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(2415);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#9a432b'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 16; x++) {
        g.fillStyle = shade('#ad4c30', (R() - 0.5) * 0.16);
        g.fillRect(x * 32 + 1, y * 64 + 2, 28, 58);
      }
      g.fillStyle = '#692a1a'; g.fillRect(0, y * 64 + 60, w, 4);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#909090'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) { g.fillStyle = '#353535'; g.fillRect(0, y * 32 + 29, w, 3); }
  });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#c4c4c4'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function plasterMaps(hex: string): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(2403);
  const map = canvas(256, 256, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 380; i++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.08); g.fillRect(R() * w, R() * h, 14, 14); }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) { g.fillStyle = R() > 0.5 ? '#9c9c9c' : '#646464'; g.fillRect(R() * w, R() * h, 5, 5); }
  });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#d4d4d4'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function skyTexOf(top: string, mid: string, hor: string) {
  return tex(canvas(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, top); gr.addColorStop(0.46, mid); gr.addColorStop(0.56, hor); gr.addColorStop(1.00, hor);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }), 1, 1, true);
}

function tamilBoardTex(tamil: string, sub: string, bg: string, fg: string, accent: string) {
  return tex(canvas(1024, 256, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = accent; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 70px "Noto Sans Tamil", "Montserrat ExtraBold", sans-serif';
    g.fillText(tamil, w / 2, h * 0.38);
    g.fillStyle = accent;
    g.font = '900 42px "Montserrat ExtraBold", Impact, sans-serif';
    g.fillText(sub, w / 2, h * 0.74);
  }), 1, 1, true);
}

function pharmacyInteriorTex() {
  return tex(canvas(512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#f4ebd4'); gr.addColorStop(1, '#c8b48c');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,228,150,0.65)'; g.beginPath(); g.ellipse(256, 36, 170, 50, 0, 0, Math.PI * 2); g.fill();
    for (let s = 0; s < 4; s++) {
      const y = 110 + s * 95;
      g.fillStyle = '#5c3c24'; g.fillRect(40, y, 432, 12);
      for (let b = 0; b < 11; b++) {
        const bx = 56 + b * 36;
        g.fillStyle = b % 3 === 0 ? '#9c5222' : b % 3 === 1 ? '#2e6f72' : '#d9dfe6';
        g.fillRect(bx, y - 44, 18, 44);
        g.fillStyle = '#f5f2e8'; g.fillRect(bx + 2, y - 28, 14, 12);
      }
    }
    g.fillStyle = '#d93636'; g.fillRect(238, 52, 36, 12); g.fillRect(250, 40, 12, 36);
  }), 1, 1, true);
}

function clinicChartTex() {
  return tex(canvas(256, 320, (g, w, h) => {
    g.fillStyle = '#f8fafc'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#1d6b9a'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#d93636'; g.fillRect(108, 28, 40, 14); g.fillRect(121, 15, 14, 40);
    g.fillStyle = '#1b2b3a'; g.textAlign = 'center';
    g.font = 'bold 34px sans-serif'; g.fillText('E  T  O', 128, 118);
    g.font = 'bold 26px sans-serif'; g.fillText('L  P  Z  F', 128, 166);
    g.font = 'bold 19px sans-serif'; g.fillText('C  H  D  A  K', 128, 212);
    g.fillStyle = '#155c66'; g.fillRect(36, 252, 184, 12);
  }), 1, 1, true);
}

function shopInteriorTex(kind: 'tea' | 'grocery' | 'sweets') {
  return tex(canvas(512, 384, (g, w, h) => {
    g.fillStyle = kind === 'tea' ? '#6a4630' : '#4a3d34'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,220,145,0.55)'; g.fillRect(140, 12, 232, 22);
    if (kind === 'tea') {
      g.fillStyle = '#d49a3a'; g.fillRect(80, 150, 90, 140);
      g.fillStyle = '#784828'; g.fillRect(0, 290, w, 94);
      for (let k = 0; k < 5; k++) { g.fillStyle = '#c8c4b8'; g.fillRect(210 + k * 52, 240, 28, 48); }
    } else {
      for (let r = 0; r < 3; r++) {
        const y = 85 + r * 85;
        g.fillStyle = '#9a7a58'; g.fillRect(24, y + 48, w - 48, 10);
        for (let k = 0; k < 10; k++) {
          g.fillStyle = ['#e24838', '#f2be32', '#3a84c8', '#429a62', '#ebe4d6'][((r * 7) + k) % 5];
          g.fillRect(36 + k * 44, y, 28, 48);
        }
      }
    }
  }), 1, 1, true);
}

function windowShutterTex(lit: boolean) {
  return tex(canvas(256, 256, (g, w, h) => {
    g.fillStyle = lit ? '#ffde98' : '#2a3444'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#4c6d7a';
    g.fillRect(0, 0, 24, h); g.fillRect(w - 24, 0, 24, h);
    g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18);
    g.fillRect(w / 2 - 8, 0, 16, h); g.fillRect(0, h / 2 - 8, w, 16);
    if (!lit) { g.fillStyle = 'rgba(180,210,235,0.28)'; g.fillRect(24, 18, w - 48, h - 36); }
  }), 1, 1, true);
}

function onionSliceTex() {
  return tex(canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#fdf8fa'; g.fillRect(0, 0, w, h);
    const cols = ['#842052', '#f7e6f0', '#9f2c64', '#fdf8fa', '#b64a80', '#fdf8fa', '#c9689a', '#f5e2ec'];
    cols.forEach((col, i) => {
      g.fillStyle = col; g.beginPath(); g.arc(128, 128, 124 - i * 14, 0, Math.PI * 2); g.fill();
    });
  }), 1, 1, true);
}

function rxPaperTex() {
  return tex(canvas(256, 320, (g, w, h) => {
    g.fillStyle = '#faf8f2'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#185c68'; g.fillRect(0, 0, w, 54);
    g.fillStyle = '#ffffff'; g.font = 'bold 24px sans-serif'; g.fillText('SEVA CLINIC', 18, 36);
    g.fillStyle = '#d93434'; g.font = 'bold 34px serif'; g.fillText('Rx', 22, 102);
    g.fillStyle = '#404854';
    for (let i = 0; i < 6; i++) g.fillRect(24, 130 + i * 26, i % 2 ? 175 : 204, 7);
    g.strokeStyle = '#1d6b9a'; g.lineWidth = 4; g.beginPath(); g.arc(192, 268, 30, 0, Math.PI * 2); g.stroke();
  }), 1, 1, true);
}

function kolamTex() {
  return tex(canvas(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = 'rgba(252,250,245,0.88)'; g.lineWidth = 6;
    g.beginPath(); g.arc(128, 128, 84, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(128, 128, 42, 0, Math.PI * 2); g.stroke();
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      g.beginPath(); g.arc(128 + Math.cos(ang) * 62, 128 + Math.sin(ang) * 62, 18, 0, Math.PI * 2); g.stroke();
    }
  }), 1, 1, true);
}

function stripeTex(a: string, b: string) {
  return tex(canvas(256, 64, (g) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 32, 0, 32, 64); }
  }), 2, 1, true);
}

function radialGlowTex() {
  return tex(canvas(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    gr.addColorStop(0.0, 'rgba(255,248,180,1)');
    gr.addColorStop(0.35, 'rgba(255,204,70,0.72)');
    gr.addColorStop(1.0, 'rgba(255,170,20,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }), 1, 1, true);
}

function makeAllTex() {
  return {
    cobble: pbrOf(cobbleMaps('#bcb09d', '#7b7060'), 22, 22),
    porchTile: pbrOf(cobbleMaps('#dfd2be', '#938570'), 5, 4),
    kitchenTile: pbrOf(cobbleMaps('#f2eae0', '#b8ab9c'), 4, 4),
    asphalt: pbrOf(asphaltMaps(), 18, 3),
    wood: pbrOf(woodMaps('#85532f'), 2, 2),
    roof: pbrOf(roofTileMaps(), 4, 2),
    plasterCream: pbrOf(plasterMaps('#efe2c8'), 2, 2),
    plasterMint: pbrOf(plasterMaps('#d6e7dc'), 2, 2),
    plasterOchre: pbrOf(plasterMaps('#e8c88c'), 2, 2),
    plasterCoral: pbrOf(plasterMaps('#df9f88'), 2, 2),
    plasterBlue: pbrOf(plasterMaps('#a8c4da'), 2, 2),
    plasterTerra: pbrOf(plasterMaps('#b8553f'), 2, 2),
    plasterTeal: pbrOf(plasterMaps('#1f6e78'), 2, 2),
    skyDay: skyTexOf('#3582dc', '#88c3ff', '#ffeec9'),
    skyGolden: skyTexOf('#2c5292', '#eb8d5c', '#ffd67f'),
    signClinic: tamilBoardTex('மருத்துவமனை · SEVA CLINIC', 'Dr. K. RAMANATHAN · OPEN', '#155c66', '#ffffff', '#e8f5f6'),
    signTea: tamilBoardTex('அண்ணாச்சி தேநீர் கடை', 'ANNACHI TEA KADAI', '#7a2c1c', '#fff6dc', '#f5c242'),
    signMart: tamilBoardTex('முருகன் மளிகை', 'MURUGAN PROVISION MART', '#245838', '#ffffff', '#f5c638'),
    signSweets: tamilBoardTex('காவேரி இனிப்பகம்', 'KAVERI SWEETS & SNACKS', '#7c3252', '#fff4ec', '#f6c478'),
    pharmaInt: pharmacyInteriorTex(),
    clinicChart: clinicChartTex(),
    teaInt: shopInteriorTex('tea'),
    martInt: shopInteriorTex('grocery'),
    sweetInt: shopInteriorTex('sweets'),
    winLit: windowShutterTex(true),
    winDay: windowShutterTex(false),
    awnRed: stripeTex('#c83b2b', '#f8efe2'),
    awnTeal: stripeTex('#1c6a72', '#f7f1e6'),
    awnGold: stripeTex('#d88e28', '#faf2e0'),
    onionSlice: onionSliceTex(),
    rxPaper: rxPaperTex(),
    kolam: kolamTex(),
    glow: radialGlowTex(),
  };
}
type TexBundle = ReturnType<typeof makeAllTex>;
const Mat: React.FC<{p: Pb; c?: string; r?: number; m?: number}> = ({p, c = '#ffffff', r = 0.88, m = 0}) => (
  <meshStandardMaterial color={c} map={p.map} bumpMap={p.bump} bumpScale={0.035} roughnessMap={p.rough} roughness={r} metalness={m} />
);

const OnionProp: React.FC<{pos: [number, number, number]; sliced?: boolean; scale?: number; rot?: [number, number, number]; sliceTex: THREE.Texture}> = ({pos, sliced = false, scale = 1, rot = [0, 0, 0], sliceTex}) => (
  <group position={pos} rotation={rot} scale={scale}>
    {sliced ? (
      <>
        <mesh castShadow rotation={[Math.PI, 0, 0]}><sphereGeometry args={[0.072, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#8d2458" roughness={0.55} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}><circleGeometry args={[0.071, 14]} />
          <meshStandardMaterial map={sliceTex} roughness={0.42} /></mesh>
      </>
    ) : (
      <>
        <mesh scale={[1.0, 0.88, 1.0]} castShadow><sphereGeometry args={[0.072, 12, 10]} /><meshStandardMaterial color="#8d2458" roughness={0.50} /></mesh>
        <mesh position={[0, 0.072, 0]}><coneGeometry args={[0.024, 0.042, 8]} /><meshStandardMaterial color="#b45a82" roughness={0.62} /></mesh>
        <mesh position={[0, -0.062, 0]}><cylinderGeometry args={[0.012, 0.022, 0.018, 8]} /><meshStandardMaterial color="#d8cab4" roughness={0.85} /></mesh>
      </>
    )}
  </group>
);

const PuppyRig: React.FC<{pos: [number, number, number]; ry: number; healed: boolean; t: number}> = ({pos, ry, healed, t}) => {
  const wag = healed ? Math.sin(t * 14) * 0.48 : Math.sin(t * 3) * 0.12;
  const hop = healed ? Math.abs(Math.sin(t * 6)) * 0.07 : 0;
  return (
    <group position={[pos[0], pos[1] + hop, pos[2]]} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.24, 0]} castShadow><boxGeometry args={[0.30, 0.24, 0.48]} /><meshStandardMaterial color="#d8a268" roughness={0.82} /></mesh>
      <mesh position={[0, 0.42, 0.22]} castShadow><boxGeometry args={[0.26, 0.24, 0.26]} /><meshStandardMaterial color="#dfac74" roughness={0.82} /></mesh>
      <mesh position={[0, 0.37, 0.36]}><boxGeometry args={[0.14, 0.10, 0.10]} /><meshStandardMaterial color="#f5e6cc" /></mesh>
      <mesh position={[0, 0.41, 0.42]}><sphereGeometry args={[0.035, 8, 8]} /><meshStandardMaterial color="#201814" /></mesh>
      {[-0.065, 0.065].map((ex, i) => (
        <mesh key={i} position={[ex, 0.46, 0.35]}><sphereGeometry args={[0.024, 8, 8]} /><meshBasicMaterial color="#181210" /></mesh>
      ))}
      {[-0.14, 0.14].map((ex, i) => (
        <mesh key={i} position={[ex, 0.44, 0.18]} rotation={[0, 0, ex < 0 ? 0.35 : -0.35]}><boxGeometry args={[0.06, 0.18, 0.10]} /><meshStandardMaterial color="#7d4a26" /></mesh>
      ))}
      {[[-0.10, 0.18, false], [0.10, 0.18, !healed], [-0.10, -0.18, false], [0.10, -0.18, false]].map(([lx, lz, hurt], li) => (
        <group key={li} position={[lx as number, hurt ? 0.13 : 0.10, lz as number]} rotation={[hurt ? -0.45 : 0, 0, 0]}>
          <mesh><cylinderGeometry args={[0.040, 0.040, 0.20, 8]} /><meshStandardMaterial color="#c99058" roughness={0.85} /></mesh>
          {hurt && <>
            <mesh><cylinderGeometry args={[0.048, 0.048, 0.11, 10]} /><meshStandardMaterial color="#fafafa" roughness={0.75} /></mesh>
            <mesh position={[0, 0, 0.049]}><boxGeometry args={[0.038, 0.012, 0.008]} /><meshBasicMaterial color="#df3232" /></mesh>
            <mesh position={[0, 0, 0.049]}><boxGeometry args={[0.012, 0.038, 0.008]} /><meshBasicMaterial color="#df3232" /></mesh>
          </>}
        </group>
      ))}
      <mesh position={[0, 0.30, -0.26]} rotation={[-0.65, wag, 0]}><cylinderGeometry args={[0.025, 0.035, 0.22, 8]} /><meshStandardMaterial color="#b97f48" /></mesh>
    </group>
  );
};

const TamilShopfront: React.FC<{
  pos: [number, number, number]; ry?: number; w: number; wall: Pb; signTex: THREE.Texture;
  intTex: THREE.Texture; awnTex: THREE.Texture; tb: TexBundle;
}> = ({pos, ry = 0, w, wall, signTex, intTex, awnTex, tb}) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.08, 0.45]} receiveShadow><boxGeometry args={[w + 0.4, 0.16, 1.4]} /><Mat p={tb.cobble} c="#cfc4b2" /></mesh>
    <mesh position={[0, 2.75, -2.4]} castShadow receiveShadow><boxGeometry args={[w, 5.5, 4.8]} /><Mat p={wall} /></mesh>
    <mesh position={[0, 0.48, 0.02]}><boxGeometry args={[w + 0.02, 0.96, 0.06]} /><Mat p={tb.plasterTerra} /></mesh>
    <mesh position={[0, 5.62, -2.2]} castShadow><boxGeometry args={[w + 0.45, 0.22, 5.3]} /><Mat p={tb.plasterCream} /></mesh>
    <mesh position={[0, 6.22, -2.3]} rotation={[0.26, 0, 0]} castShadow><boxGeometry args={[w + 0.65, 0.18, 3.2]} /><Mat p={tb.roof} /></mesh>
    <mesh position={[0, 1.45, 0.03]}><planeGeometry args={[w * 0.78, 2.2]} /><meshStandardMaterial map={intTex} roughness={0.6} /></mesh>
    <mesh position={[0, 0.85, 0.16]}><boxGeometry args={[w * 0.78, 0.22, 0.36]} /><Mat p={tb.wood} /></mesh>
    <mesh position={[0, 2.72, 0.56]} rotation={[0.38, 0, 0]} castShadow><boxGeometry args={[w * 0.86, 0.08, 1.25]} /><meshStandardMaterial map={awnTex} roughness={0.75} /></mesh>
    <mesh position={[0, 3.36, 0.06]}><planeGeometry args={[w * 0.76, 0.72]} /><meshStandardMaterial map={signTex} roughness={0.45} /></mesh>
    <mesh position={[0, 3.88, 0.42]}><boxGeometry args={[w * 0.88, 0.14, 0.88]} /><Mat p={tb.plasterCream} /></mesh>
    <mesh position={[0, 4.25, 0.82]}><boxGeometry args={[w * 0.88, 0.08, 0.06]} /><meshStandardMaterial color="#2f353d" roughness={0.5} /></mesh>
    {[-w * 0.26, w * 0.26].map((wx, i) => (
      <mesh key={i} position={[wx, 4.58, 0.04]}><planeGeometry args={[0.92, 1.02]} /><meshStandardMaterial map={i === 0 ? tb.winLit : tb.winDay} roughness={0.4} /></mesh>
    ))}
  </group>
);

const AutoRickshaw: React.FC<{pos: [number, number, number]; ry?: number}> = ({pos, ry = 0}) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.52, -0.15]} castShadow><boxGeometry args={[1.18, 0.62, 1.62]} /><meshStandardMaterial color="#22252a" roughness={0.5} /></mesh>
    <mesh position={[0, 1.12, -0.20]} castShadow><boxGeometry args={[1.14, 0.76, 1.44]} /><meshStandardMaterial color="#f5b818" roughness={0.42} /></mesh>
    <mesh position={[0, 1.54, -0.16]}><boxGeometry args={[1.18, 0.14, 1.52]} /><meshStandardMaterial color="#282b30" roughness={0.7} /></mesh>
    <mesh position={[0, 0.72, 0.74]} rotation={[-0.25, 0, 0]} castShadow><boxGeometry args={[0.88, 0.78, 0.52]} /><meshStandardMaterial color="#f5b818" roughness={0.42} /></mesh>
    <mesh position={[0, 1.12, 0.66]} rotation={[-0.18, 0, 0]}><planeGeometry args={[0.78, 0.44]} /><meshStandardMaterial color="#a4d4ef" roughness={0.25} metalness={0.20} /></mesh>
    <mesh position={[0, 0.65, 1.02]}><sphereGeometry args={[0.10, 10, 8]} /><meshBasicMaterial color="#fff3be" /></mesh>
    {[[0, 0.24, 0.88], [-0.56, 0.24, -0.62], [0.56, 0.24, -0.62]].map(([wx, wy, wz], i) => (
      <mesh key={i} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.24, 0.24, 0.14, 14]} /><meshStandardMaterial color="#1d1e22" roughness={0.85} /></mesh>
    ))}
  </group>
);

const StreetBike: React.FC<{pos: [number, number, number]; ry?: number}> = ({pos, ry = 0}) => (
  <group position={pos} rotation={[0, ry, 0]}>
    {[-0.46, 0.46].map((wx, i) => (
      <mesh key={i} position={[wx, 0.34, 0]}><torusGeometry args={[0.32, 0.035, 8, 18]} /><meshStandardMaterial color="#232529" roughness={0.7} /></mesh>
    ))}
    <mesh position={[0, 0.54, 0]} rotation={[0, 0, 0.15]}><boxGeometry args={[0.88, 0.04, 0.04]} /><meshStandardMaterial color="#1e5446" metalness={0.45} roughness={0.45} /></mesh>
    <mesh position={[-0.36, 0.72, 0]}><cylinderGeometry args={[0.025, 0.025, 0.42, 8]} /><meshStandardMaterial color="#b4b8be" metalness={0.5} roughness={0.4} /></mesh>
  </group>
);

const StreetLamp: React.FC<{pos: [number, number, number]; tb: TexBundle}> = ({pos, tb}) => (
  <group position={pos}>
    <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.10, 0.15, 0.70, 10]} /><meshStandardMaterial color="#2b3036" roughness={0.6} metalness={0.4} /></mesh>
    <mesh position={[0, 2.25, 0]} castShadow><cylinderGeometry args={[0.045, 0.075, 3.8, 10]} /><meshStandardMaterial color="#2b3036" roughness={0.55} metalness={0.45} /></mesh>
    <mesh position={[0, 4.18, 0]}><sphereGeometry args={[0.18, 12, 10]} /><meshBasicMaterial color="#ffe7a4" /></mesh>
    <mesh position={[0, 4.18, 0]}><planeGeometry args={[0.75, 0.75]} /><meshBasicMaterial map={tb.glow} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
  </group>
);

const GoldCoin: React.FC<{pos: [number, number, number]; glowTex: THREE.Texture; rot?: number; scale?: number}> = ({pos, glowTex, rot = 0, scale = 1}) => (
  <group position={pos} rotation={[0, rot, 0]} scale={scale}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.075, 0.075, 0.022, 16]} />
      <meshStandardMaterial color="#ffcf40" emissive="#ffa812" emissiveIntensity={0.78} metalness={0.75} roughness={0.28} /></mesh>
    <mesh position={[0, 0, 0.015]}><planeGeometry args={[0.26, 0.26]} />
      <meshBasicMaterial map={glowTex} color="#ffe880" transparent opacity={0.72} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
  </group>
);

const CLOUD_RING: [number, number, number, number][] = [
  [-28, 18, -54, 3.6], [18, 20, -56, 4.2], [48, 17, -26, 3.4], [-46, 19, 22, 3.8], [12, 21, 52, 4.0],
];
// Ring 2 & Ring 3 full 360-degree Tamil town buildings till horizon (matches HORIZON_BOXES in solids.ts)
const TOWN_RING23: [number, number, number, number, number, string][] = [
  // East & West road ends (x = ±30)
  [-30, -6, 12, 7.5, 10, '#dec4a8'], [-30, 8, 12, 7.2, 10, '#b5cad6'],
  [30, -6, 12, 7.5, 10, '#dfcfb2'], [30, 8, 12, 7.2, 10, '#c8d6c2'],
  // Ring 2 side neighborhoods (|z| ∈ [18..34])
  [-25, -24, 18, 8.2, 16, '#d9b59e'], [0, -26, 26, 9.2, 16, '#b0c8d8'], [25, -24, 18, 8.2, 16, '#dfd0b4'],
  [-25, 24, 18, 8.0, 16, '#cfc0b0'], [0, 26, 26, 8.8, 16, '#bcd0da'], [25, 24, 18, 8.0, 16, '#d8c5b2'],
  // Ring 3 outer horizon skyline (|x| ~ 47, |z| ~ 45)
  [-47, -30, 22, 12.5, 32, '#c8b2a2'], [-47, 30, 22, 12.5, 32, '#b6c4cf'],
  [47, -30, 22, 12.5, 32, '#cfc0ae'], [47, 30, 22, 12.5, 32, '#bccbc0'],
  [0, -45, 70, 13.5, 20, '#c2c8d2'], [0, 45, 70, 13.5, 20, '#c9bfb6'],
];
const TREES: [number, number, string][] = [
  [-11.2, -5.8, '#3f8446'], [11.6, -5.6, '#4b924e'], [-23.8, -2.5, '#438849'], [-23.2, 6.2, '#539952'],
  [23.5, -2.5, '#418548'], [23.2, 6.4, '#418548'], [-4.5, 7.2, '#4a904f'], [5.5, 7.2, '#428848'],
];

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const isKitchen = t < 1.85 || (t >= 11.00 && t < 19.25);
  const isClinic = t >= 19.25 && t < 57.60;
  const isGolden = t >= 45.50;
  const bowlX = t >= 11.00 ? 0.42 : 0.30;
  const skyMap = isGolden ? tex.skyGolden : tex.skyDay;

  return <>
    <color attach="background" args={[isGolden ? '#f2ba74' : '#96cdfa']} />
    <fog attach="fog" args={[isGolden ? '#f2be7a' : '#b8dcf8', 58, 160]} />

    <hemisphereLight
      intensity={isGolden ? 1.25 : (isClinic || isKitchen) ? 1.02 : 1.15}
      color={isGolden ? '#ffe09e' : '#d6ebff'}
      groundColor={isGolden ? '#9a7a4e' : '#7b6c58'} />
    <directionalLight
      position={[16, isGolden ? 7.5 : 10.5, 7.5]}
      intensity={isGolden ? 2.05 : isClinic ? 1.40 : 1.75}
      color={isGolden ? '#ffd280' : '#fff0d2'} castShadow />
    <directionalLight position={[-14, 9, -9]} intensity={0.82} color="#8ab8ff" />

    {/* 360° SkyDome, Clouds, Sun, Continuous Ground & Main Asphalt Road */}
    <mesh><sphereGeometry args={[155, 32, 20]} /><meshBasicMaterial map={skyMap} side={THREE.BackSide} depthWrite={false} /></mesh>
    <mesh position={[38, isGolden ? 15 : 27, -58]}><sphereGeometry args={[4.4, 16, 12]} /><meshBasicMaterial color={isGolden ? '#ffe28a' : '#fff9e4'} fog={false} /></mesh>
    {CLOUD_RING.map(([cx, cy, cz, cs], ci) => (
      <group key={ci} position={[cx, cy, cz]}>
        <mesh><sphereGeometry args={[cs, 10, 8]} /><meshBasicMaterial color={isGolden ? '#ffe9cc' : '#ffffff'} transparent opacity={0.90} /></mesh>
        <mesh position={[cs * 0.72, -cs * 0.18, 0]}><sphereGeometry args={[cs * 0.70, 10, 8]} /><meshBasicMaterial color={isGolden ? '#ffe0be' : '#f2f7ff'} transparent opacity={0.85} /></mesh>
      </group>
    ))}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <circleGeometry args={[150, 56]} /><Mat p={tex.cobble} r={0.86} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 3.0]} receiveShadow>
      <planeGeometry args={[52, 4.4]} /><Mat p={tex.asphalt} r={0.92} />
    </mesh>
    <mesh position={[0, 0.04, 0.74]} receiveShadow><boxGeometry args={[52, 0.08, 0.16]} /><Mat p={tex.plasterCream} c="#cec6b6" /></mesh>
    <mesh position={[0, 0.04, 5.26]} receiveShadow><boxGeometry args={[52, 0.08, 0.16]} /><Mat p={tex.plasterCream} c="#cec6b6" /></mesh>

    {/* Full 360° Ring 2 & Ring 3 Horizon Skyline + Shade Trees */}
    {TOWN_RING23.map(([ox, oz, ow, oh, od, col], oi) => (
      <group key={oi} position={[ox, 0, oz]}>
        <mesh position={[0, oh / 2, 0]} castShadow receiveShadow><boxGeometry args={[ow, oh, od]} /><Mat p={tex.plasterCream} c={col} /></mesh>
        <mesh position={[0, oh + 0.18, 0]}><boxGeometry args={[ow + 0.4, 0.36, od + 0.4]} /><Mat p={tex.roof} /></mesh>
      </group>
    ))}
    {TREES.map(([tx, tz, col], ti) => (
      <group key={ti} position={[tx, 0, tz]}>
        <mesh position={[0, 1.45, 0]} castShadow><cylinderGeometry args={[0.16, 0.24, 2.9, 8]} /><meshStandardMaterial color="#614228" /></mesh>
        {[[0, 3.15, 0, 1.15], [-0.65, 2.75, 0.25, 0.86], [0.65, 2.8, -0.25, 0.88]].map(([cx, cy, cz, r], j) => (
          <mesh key={j} position={[cx, cy, cz]} castShadow><sphereGeometry args={[r, 10, 8]} /><meshStandardMaterial color={col} roughness={0.84} /></mesh>
        ))}
      </group>
    ))}

    {/* ======================== CONTINUOUS TAMIL BAZAAR SHOPS (NORTH + SOUTH, NO GIANT SIGNBOARD!) ======================== */}
    <TamilShopfront pos={[-10.8, 0, -7.2]} w={4.8} wall={tex.plasterCoral} signTex={tex.signSweets} intTex={tex.sweetInt} awnTex={tex.awnGold} tb={tex} />
    <TamilShopfront pos={[-5.2, 0, -7.2]} w={5.2} wall={tex.plasterOchre} signTex={tex.signTea} intTex={tex.teaInt} awnTex={tex.awnRed} tb={tex} />
    <TamilShopfront pos={[4.8, 0, -7.2]} w={5.6} wall={tex.plasterCream} signTex={tex.signMart} intTex={tex.martInt} awnTex={tex.awnTeal} tb={tex} />
    <TamilShopfront pos={[10.8, 0, -7.2]} w={5.2} wall={tex.plasterBlue} signTex={tex.signSweets} intTex={tex.sweetInt} awnTex={tex.awnGold} tb={tex} />
    <TamilShopfront pos={[0.0, 0, -7.6]} w={4.6} wall={tex.plasterMint} signTex={tex.signTea} intTex={tex.teaInt} awnTex={tex.awnRed} tb={tex} />
    {/* South street facing -z */}
    <TamilShopfront pos={[-10.2, 0, 8.8]} ry={Math.PI} w={5.4} wall={tex.plasterOchre} signTex={tex.signSweets} intTex={tex.sweetInt} awnTex={tex.awnGold} tb={tex} />
    <TamilShopfront pos={[-3.2, 0, 8.8]} ry={Math.PI} w={5.6} wall={tex.plasterBlue} signTex={tex.signMart} intTex={tex.martInt} awnTex={tex.awnTeal} tb={tex} />
    <TamilShopfront pos={[3.8, 0, 8.8]} ry={Math.PI} w={5.8} wall={tex.plasterCoral} signTex={tex.signTea} intTex={tex.teaInt} awnTex={tex.awnRed} tb={tex} />
    <TamilShopfront pos={[10.4, 0, 8.8]} ry={Math.PI} w={5.2} wall={tex.plasterCream} signTex={tex.signMart} intTex={tex.martInt} awnTex={tex.awnTeal} tb={tex} />
    <TamilShopfront pos={[-18.0, 0, 9.2]} ry={Math.PI} w={6.8} wall={tex.plasterBlue} signTex={tex.signMart} intTex={tex.martInt} awnTex={tex.awnTeal} tb={tex} />
    <TamilShopfront pos={[18.0, 0, 9.2]} ry={Math.PI} w={6.8} wall={tex.plasterOchre} signTex={tex.signSweets} intTex={tex.sweetInt} awnTex={tex.awnGold} tb={tex} />

    {/* Bazaar Props: Auto-Rickshaw, Bicycle, & Streetlamps */}
    <AutoRickshaw pos={[4.3, 0, 3.65]} ry={1.68} />
    <StreetBike pos={[-2.9, 0, -6.15]} ry={0.22} />
    <StreetLamp pos={[-3.2, 0, 0.45]} tb={tex} />
    <StreetLamp pos={[7.8, 0, 0.45]} tb={tex} />
    <StreetLamp pos={[-11.2, 0, 0.45]} tb={tex} />
    <StreetLamp pos={[2.2, 0, 5.55]} tb={tex} />

    {/* Hurt Stray Puppy in Bazaar (`t04-t05` & `t22` finale) */}
    <PuppyRig pos={t >= 57.60 ? [0.08, 0, -2.02] : [6.62, 0, -0.92]} ry={t >= 57.60 ? 0.32 : -0.75} healed={t >= 9.80} t={t} />

    {/* ======================== ZONE C: ENCLOSED TAMIL HOME KITCHEN (x = +18.0) ======================== */}
    <group position={[18.0, 0, 0]}>
      {/* Kitchen Athangudi Floor + Ceiling + Hanging Bulb */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -1.2]} receiveShadow><planeGeometry args={[7.8, 7.6]} /><Mat p={tex.kitchenTile} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.25, -1.2]}><planeGeometry args={[7.8, 7.6]} /><Mat p={tex.plasterCream} /></mesh>
      <mesh position={[0, 2.86, -2.05]}><cylinderGeometry args={[0.02, 0.02, 0.78, 8]} /><meshStandardMaterial color="#2b2d30" /></mesh>
      <mesh position={[0, 2.45, -2.05]}><sphereGeometry args={[0.11, 10, 8]} /><meshBasicMaterial color="#ffe9a6" /></mesh>
      <pointLight position={[0, 2.28, -2.05]} intensity={1.85} distance={7.5} decay={1.5} color="#ffdfa4" />

      {/* Back North Kitchen Wall (`z=-4.85`) w/ Backsplash Tiles & East Wall (`x=+3.8`) w/ Window Onto Town */}
      <mesh position={[0, 1.62, -4.85]} receiveShadow><boxGeometry args={[7.8, 3.25, 0.16]} /><Mat p={tex.plasterCream} /></mesh>
      <mesh position={[0, 1.15, -4.75]}><boxGeometry args={[5.6, 1.35, 0.04]} /><Mat p={tex.porchTile} c="#d8ebe8" /></mesh>
      <mesh position={[-3.82, 1.62, -1.2]}><boxGeometry args={[0.16, 3.25, 7.6]} /><Mat p={tex.plasterMint} /></mesh>
      {/* East Wall split around open Kitchen Window overlooking sunlit street trees */}
      <mesh position={[3.82, 0.55, -1.2]}><boxGeometry args={[0.16, 1.10, 7.6]} /><Mat p={tex.plasterOchre} /></mesh>
      <mesh position={[3.82, 2.85, -1.2]}><boxGeometry args={[0.16, 0.80, 7.6]} /><Mat p={tex.plasterOchre} /></mesh>
      <mesh position={[3.82, 1.75, -3.7]}><boxGeometry args={[0.16, 1.60, 2.6]} /><Mat p={tex.plasterOchre} /></mesh>
      <mesh position={[3.82, 1.75, 1.2]}><boxGeometry args={[0.16, 1.60, 2.8]} /><Mat p={tex.plasterOchre} /></mesh>
      {/* Kitchen Steel Grill Bars across Window Opening (`z ∈ [-2.4..-0.2]`) */}
      {[-2.0, -1.4, -0.8].map((gz, gi) => (
        <mesh key={gi} position={[3.82, 1.75, gz]}><cylinderGeometry args={[0.015, 0.015, 1.32, 6]} /><meshStandardMaterial color="#3c424a" roughness={0.6} /></mesh>
      ))}
      {/* Warm Diagonal Kitchen Window Sunbeam */}
      <mesh position={[1.85, 1.62, -1.45]} rotation={[0, 0, 0.65]}>
        <coneGeometry args={[1.05, 4.2, 12, 1, true]} />
        <meshBasicMaterial color="#ffe4a4" transparent opacity={0.11} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>

      {/* Granite Kitchen Counter (`x ∈ [-1.45..+1.65] => world 16.55..19.65, z ∈ [-2.28..-1.42]`) */}
      <group position={[0.10, 0, -1.85]}>
        <mesh position={[0, 0.37, 0]} castShadow receiveShadow><boxGeometry args={[3.04, 0.74, 0.78]} /><Mat p={tex.wood} c="#6d482b" /></mesh>
        <mesh position={[0, 0.76, 0]} castShadow receiveShadow><boxGeometry args={[3.10, 0.06, 0.84]} /><meshStandardMaterial color="#2c3138" roughness={0.55} /></mesh>

        {/* Birch Chopping Board, Brushed Steel Knife (`roughness=0.48`), Concentric Red Onions & Water Bowl */}
        <mesh position={[-0.25, 0.805, 0.02]} castShadow><boxGeometry args={[0.50, 0.03, 0.34]} /><Mat p={tex.wood} c="#c49058" /></mesh>
        <group position={[0.02, 0.828, 0.08]} rotation={[0, -0.42, 0]}>
          <mesh position={[0.06, 0, 0]}><boxGeometry args={[0.16, 0.008, 0.042]} /><meshStandardMaterial color="#cfd5dc" metalness={0.42} roughness={0.48} /></mesh>
          <mesh position={[-0.06, 0, 0]}><boxGeometry args={[0.10, 0.022, 0.028]} /><meshStandardMaterial color="#3c2618" roughness={0.7} /></mesh>
        </group>
        <OnionProp pos={[-0.34, 0.825, -0.02]} sliced scale={1.08} sliceTex={tex.onionSlice} />
        <OnionProp pos={[-0.14, 0.825, -0.06]} sliced scale={0.96} sliceTex={tex.onionSlice} />
        <OnionProp pos={[-0.54, 0.855, 0.08]} scale={1.05} sliceTex={tex.onionSlice} />
        <OnionProp pos={[-0.64, 0.850, -0.08]} scale={0.92} rot={[0.3, 0.4, 0.2]} sliceTex={tex.onionSlice} />

        {/* Water Bowl clearly at bowlX */}
        <mesh position={[bowlX, 0.86, 0.05]} castShadow><cylinderGeometry args={[0.19, 0.13, 0.14, 16]} /><meshStandardMaterial color="#dbe6ee" roughness={0.36} /></mesh>
        <mesh position={[bowlX, 0.90, 0.05]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.16, 16]} /><meshStandardMaterial color="#9ad6f8" roughness={0.28} metalness={0.12} transparent opacity={0.85} /></mesh>
        {isKitchen && (t < 1.85 || t >= 14.15) && [0, 1, 2].map((di) => {
          const dropT = ((t * 2.2 + di * 0.33) % 1);
          return <mesh key={di} position={[bowlX + (di - 1) * 0.04, 1.18 - dropT * 0.28, 0.05]}>
            <sphereGeometry args={[0.020, 8, 8]} /><meshBasicMaterial color="#bfe8ff" transparent opacity={0.88} />
          </mesh>;
        })}

        {/* 2-Burner Gas Stove + Steaming Brass Biryani Pot (`t06` visual story cue!) */}
        <group position={[-1.08, 0.80, -0.04]}>
          <mesh position={[0, 0.04, 0]} castShadow><boxGeometry args={[0.56, 0.08, 0.42]} /><meshStandardMaterial color="#3c424b" metalness={0.45} roughness={0.50} /></mesh>
          <mesh position={[0, 0.20, 0]} castShadow><cylinderGeometry args={[0.19, 0.16, 0.22, 16]} /><meshStandardMaterial color="#d49c36" metalness={0.62} roughness={0.36} /></mesh>
          <mesh position={[0, 0.32, 0]}><cylinderGeometry args={[0.20, 0.20, 0.03, 16]} /><meshStandardMaterial color="#e0aa42" metalness={0.62} roughness={0.34} /></mesh>
          {[0, 1, 2].map((si) => {
            const st = ((t * 0.9 + si * 0.33) % 1);
            return <mesh key={si} position={[Math.sin(t * 2 + si) * 0.05, 0.38 + st * 0.48, 0]}>
              <sphereGeometry args={[0.06 + st * 0.05, 8, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={(1 - st) * 0.28} depthWrite={false} />
            </mesh>;
          })}
        </group>
      </group>
    </group>

    {/* ======================== ZONE B: ENCLOSED SEVA CLINIC WAITING ROOM (x = -18.0) ======================== */}
    <group position={[-18.0, 0, 0]}>
      {/* Hospital Terrazzo Floor + Ceiling + Fluorescent Tube Lights (`z ∈ [-5.50..+5.10]`, enclosing all cameras!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -0.20]} receiveShadow><planeGeometry args={[8.8, 10.6]} /><Mat p={tex.porchTile} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.25, -0.20]}><planeGeometry args={[8.8, 10.6]} /><Mat p={tex.plasterCream} c="#eef3f5" /></mesh>
      {[-1.8, 1.8].map((lx, i) => (
        <mesh key={i} position={[lx, 3.18, -2.0]}><boxGeometry args={[1.4, 0.06, 0.14]} /><meshBasicMaterial color="#f8fff8" /></mesh>
      ))}
      <pointLight position={[0, 2.85, -2.0]} intensity={1.45} distance={9.5} decay={1.4} color={isGolden ? '#ffe0a8' : '#f4f8ff'} />

      {/* Enclosed North Wall (`z = -5.45`), West/East Side Walls w/ Picture Windows onto Live Town! */}
      <mesh position={[0, 1.62, -5.45]} receiveShadow><boxGeometry args={[8.8, 3.25, 0.16]} /><Mat p={tex.plasterMint} /></mesh>
      <mesh position={[0, 0.48, -5.35]}><boxGeometry args={[8.82, 0.96, 0.04]} /><Mat p={tex.plasterTeal} /></mesh>
      {/* West Wall (`x=-4.25`) w/ Window overlooking town */}
      <mesh position={[-4.25, 0.55, -0.20]}><boxGeometry args={[0.16, 1.10, 10.6]} /><Mat p={tex.plasterMint} /></mesh>
      <mesh position={[-4.25, 2.85, -0.20]}><boxGeometry args={[0.16, 0.80, 10.6]} /><Mat p={tex.plasterMint} /></mesh>
      <mesh position={[-4.25, 1.75, -3.9]}><boxGeometry args={[0.16, 1.60, 3.1]} /><Mat p={tex.plasterMint} /></mesh>
      <mesh position={[-4.25, 1.75, 2.5]}><boxGeometry args={[0.16, 1.60, 5.2]} /><Mat p={tex.plasterMint} /></mesh>
      {/* East Wall (`x=+4.25`) w/ Wide Clear Picture Window showing Busy Street Outside */}
      <mesh position={[4.25, 0.52, -0.20]}><boxGeometry args={[0.16, 1.04, 10.6]} /><Mat p={tex.plasterMint} /></mesh>
      <mesh position={[4.25, 2.85, -0.20]}><boxGeometry args={[0.16, 0.80, 10.6]} /><Mat p={tex.plasterMint} /></mesh>
      <mesh position={[4.25, 1.75, -3.9]}><boxGeometry args={[0.16, 1.60, 3.1]} /><Mat p={tex.plasterMint} /></mesh>
      <mesh position={[4.25, 1.75, 2.5]}><boxGeometry args={[0.16, 1.60, 5.2]} /><Mat p={tex.plasterMint} /></mesh>

      {/* Doctor Cabin Teak Door (`x=+1.80, z=-5.32`), Seva Clinic Plaque + Eye Chart (`x=-0.3`), Reception Partition (`x=-2.7`), Water Cooler (`x=+3.4`) */}
      <group position={[1.80, 0, -5.32]}>
        <mesh position={[0, 1.15, 0]}><boxGeometry args={[1.18, 2.30, 0.08]} /><Mat p={tex.wood} c="#6d482b" /></mesh>
        <mesh position={[0, 1.62, 0.045]}><planeGeometry args={[0.74, 0.84]} /><meshStandardMaterial color="#f6ecd2" emissive="#ffd88c" emissiveIntensity={0.28} roughness={0.35} /></mesh>
        <mesh position={[0, 1.62, 0.05]}><boxGeometry args={[0.30, 0.09, 0.01]} /><meshBasicMaterial color="#df3434" /></mesh>
        <mesh position={[0, 1.62, 0.05]}><boxGeometry args={[0.09, 0.30, 0.01]} /><meshBasicMaterial color="#df3434" /></mesh>
      </group>
      <mesh position={[-0.35, 2.45, -5.32]}><planeGeometry args={[2.10, 0.48]} /><meshStandardMaterial map={tex.signClinic} roughness={0.42} /></mesh>
      <mesh position={[-0.35, 1.50, -5.32]}><planeGeometry args={[0.72, 0.92]} /><meshStandardMaterial map={tex.clinicChart} roughness={0.55} /></mesh>

      {/* Reception Desk (`world x ∈ [-21.65..-19.8], z ∈ [-4.45..-3.2]`) */}
      <group position={[-2.75, 0, -3.82]}>
        <mesh position={[0, 0.50, 0]} castShadow receiveShadow><boxGeometry args={[1.85, 1.00, 1.15]} /><Mat p={tex.wood} c="#5a3b24" /></mesh>
        <mesh position={[0, 1.04, 0]}><boxGeometry args={[1.95, 0.08, 1.25]} /><meshStandardMaterial color="#eef2f6" roughness={0.45} /></mesh>
      </group>
      {/* Blue Water Cooler (`x=+3.45, z=-4.75`) */}
      <group position={[3.45, 0, -4.75]}>
        <mesh position={[0, 0.52, 0]}><boxGeometry args={[0.42, 1.04, 0.42]} /><meshStandardMaterial color="#edf1f5" roughness={0.45} /></mesh>
        <mesh position={[0, 1.28, 0]}><cylinderGeometry args={[0.16, 0.16, 0.48, 12]} /><meshStandardMaterial color="#4ca6e8" roughness={0.28} transparent opacity={0.78} /></mesh>
      </group>

      {/* Clinic Waiting Bench (`world x ∈ [-20.05..-17.95], z ∈ [-2.40..-1.76], top y=0.50 for Meenu sitFix`) */}
      <group position={[-1.00, 0, -2.06]}>
        <mesh position={[0, 0.46, 0]} castShadow><boxGeometry args={[2.05, 0.08, 0.64]} /><Mat p={tex.wood} /></mesh>
        <mesh position={[0, 0.78, -0.27]} castShadow><boxGeometry args={[2.05, 0.52, 0.08]} /><Mat p={tex.wood} /></mesh>
        {[[-0.88, -0.24], [0.88, -0.24], [-0.88, 0.24], [0.88, 0.24]].map(([lx, lz], li) => (
          <mesh key={li} position={[lx, 0.23, lz]}><boxGeometry args={[0.08, 0.46, 0.08]} /><Mat p={tex.wood} /></mesh>
        ))}
      </group>
    </group>

    <FaceKey n={setupAt(t).shot} cam={cam} i={isGolden ? 2.15 : 2.00} />
  </>;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);

  const kadhir = chars.find((c) => c.who === 'leo');
  const maya = chars.find((c) => c.who === 'maya');
  const rxPos = arjunRxGripPos(t);

  return <>
    {chars.map((c, i) => <Roblox key={i} c={c} />)}

    {/* Home Kitchen (`t01` & `t06-t07`): Multi-part Sliced Red Onion held beside Kadhir's eye */}
    {((t < 1.85) || (t >= 11.00 && t < 16.65)) && kadhir && (
      <OnionProp pos={[kadhir.p[0] - 0.16, 0.94, kadhir.p[2] + 0.30]} sliced scale={0.95} rot={[1.25, 0.2, 0.3]} sliceTex={tex.onionSlice} />
    )}

    {/* t02 (1.85..3.45s): Villager Maya crying in Bazaar -> genuine tear becomes glowing Gold Coin! */}
    {t >= 1.85 && t < 3.45 && maya && (() => {
      const k = Math.min(1, Math.max(0, (t - 2.10) / 0.85));
      return <GoldCoin pos={[maya.p[0] - 0.08, lerp(1.06, 0.66, k), maya.p[2] + 0.30]} glowTex={tex.glow} rot={t * 4} scale={1.10} />;
    })()}

    {/* t03 (3.45..7.20s): Krishnan tilting Clear Glass Water Tumbler pouring real water (`verum thanni!`) */}
    {t >= 3.45 && t < 7.20 && (
      <group position={[2.16, 1.04, -1.56]}>
        <mesh rotation={[0, 0, t >= 5.05 ? 1.15 : 0.18]}>
          <cylinderGeometry args={[0.055, 0.042, 0.14, 14]} />
          <meshStandardMaterial color="#d9f0ff" roughness={0.22} transparent opacity={0.62} />
        </mesh>
        {t >= 5.05 && [0, 1, 2, 3].map((wi) => {
          const dk = ((t * 2.8 + wi * 0.25) % 1);
          return <mesh key={wi} position={[-0.08, -0.04 - dk * 0.88, 0.02]}>
            <sphereGeometry args={[0.022, 8, 8]} /><meshBasicMaterial color="#9ad9ff" transparent opacity={0.86} />
          </mesh>;
        })}
      </group>
    )}

    {/* t05 (9.80..11.00s): Glowing Gold Coin drops into Sam's upturned palm */}
    {t >= 9.80 && t < 11.00 && (() => {
      const k = Math.min(1, (t - 9.80) / 0.45);
      return <GoldCoin pos={[6.34, lerp(0.96, 0.56, k), -0.92]} glowTex={tex.glow} rot={t * 4} scale={1.15} />;
    })()}

    {/* t09-t10 (19.25..26.70s): Seva Clinic Rx paper tilted UPWARD toward Arjun's downward gaze (`dot ~ 0.99`) */}
    {t >= 19.25 && t < 26.70 && (
      <mesh position={[rxPos[0], rxPos[1] + 0.02, rxPos[2]]} rotation={[-0.95, 0.20, 0.04]} castShadow>
        <boxGeometry args={[0.16, 0.22, 0.008]} /><meshStandardMaterial map={tex.rxPaper} roughness={0.70} />
      </mesh>
    )}

    {/* t19 (47.65..50.90s): Cascading Gold Coins showering Clinic floor on "ting ting-nu!" */}
    {t >= 47.65 && t < 50.90 && (
      <>
        {[
          [-18.20, -1.90, 0.00], [-17.80, -1.65, 0.28], [-17.42, -1.85, 0.56],
          [-18.35, -0.75, 0.84], [-17.75, -0.52, 1.12], [-17.25, -0.62, 1.40],
        ].map(([cx, cz, delay], ci) => {
          const dropK = Math.min(1, Math.max(0, (t - (47.65 + delay * 0.42)) / 0.52));
          return <GoldCoin key={ci} pos={[cx, lerp(1.52, 0.06, dropK), cz]} glowTex={tex.glow} rot={t * 3 + ci} scale={1.15} />;
        })}
      </>
    )}

    {/* t20-t21 (53.75..57.60s): Gold Coin dropping from Kadhir's eye */}
    {t >= 53.75 && t < 57.60 && kadhir && (() => {
      const k = Math.min(1, (t - 53.75) / 0.52);
      return <GoldCoin pos={[kadhir.p[0] - 0.10, lerp(1.02, 0.56, k), kadhir.p[2] + 0.28]} glowTex={tex.glow} rot={t * 4} scale={1.15} />;
    })()}
  </>;
};
