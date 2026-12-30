// 18_paper_plane_town — "The Paper Plane Town" richly layered PBR Tamil town street & plaza.
// Multi-layer CanvasTexture (map + bumpMap + roughnessMap, anisotropy=8), wet road speculars,
// Annachi Parotta Bakery (open doorway + furnished kitchen), Apartment Compound Gate & Security Booth
// (swung-open gates + open doorway + full interior), apartment skyline with glowing windows at 67.70s+,
// additive volumetric streetlamp cones + dust motes + rain umbrella flashback (52.80..57.80s only),
// and true multi-wing folded origami 3D PaperPlane meshes for every flight beat.
// HOOK RULE: ALL React hooks live at the top of SetBefore/SetAfter BEFORE any conditional return.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {TAKES} from './takes';
import {setupAt} from '../../engine/camera/camera';
import {
  ROBLOX, posAt, type Stage, hookPlaneAt, officePlanesAt, kadhirPocketPlanesAt, swarm15At,
  passingPlanesAt, siraguPlanesAt, goldenPlaneAt, goldenSwarmAt, bonkPlaneAt, fakeCryAt,
  thathaDeskAt, windowsOnAt, rainAmtAt,
  FLASHBACK_START_T, FLASHBACK_END_T, GOLDEN_HOUR_T,
  HOOK_LAUNCH_T, BONK_LAUNCH_T, BONK_HIT_T, GOLDEN_LAUNCH_T,
} from './stage';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 1.9, c = '#ffe3ba'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.55);
  return <pointLight position={[s.x + d.x * 1.25, s.y + 0.65, s.z + d.z * 1.25]} intensity={i} distance={5.2} decay={1.6} color={c} />;
};

// ---------------------------------------------------------------- PBR texture factory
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
  ({map: tex(maps[0], rx, ry), bump: tex(maps[1], rx, ry, false), rough: tex(maps[2], rx, ry, false)});

function asphaltMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(301);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#3a3c41'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const v = Math.round(42 + R() * 58);
      g.fillStyle = `rgba(${v},${v + 1},${v + 4},${0.20 + R() * 0.35})`;
      g.fillRect(R() * w, R() * h, 1 + R() * 2.6, 1 + R() * 2.6);
    }
    for (let i = 0; i < 22; i++) {
      g.fillStyle = `rgba(20,22,28,${0.14 + R() * 0.20})`;
      g.beginPath(); g.ellipse(R() * w, R() * h, 16 + R() * 46, 8 + R() * 20, R() * 3, 0, 7); g.fill();
    }
    g.strokeStyle = 'rgba(18,19,24,0.38)'; g.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) {
      g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y);
      for (let j = 0; j < 5; j++) { x += (R() - 0.5) * 80; y += 18 + R() * 34; g.lineTo(x, y); }
      g.stroke();
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) { const v = Math.round(70 + R() * 90); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 2, 2); }
  });
  const rough = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(42,42,42,${0.25 + R() * 0.4})`; g.beginPath(); g.ellipse(R() * w, R() * h, 14 + R() * 38, 7 + R() * 18, R(), 0, 7); g.fill(); }
  });
  return [map, bump, rough];
}
function tileMaps(hex = '#b67a5c', grout = '#6b4433'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(317);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = grout; g.fillRect(0, 0, w, h);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.10);
      g.fillRect(tx * 128 + 3, ty * 128 + 3, 122, 122);
      for (let i = 0; i < 220; i++) {
        g.fillStyle = R() > 0.5 ? 'rgba(255,240,220,0.06)' : 'rgba(40,20,10,0.08)';
        g.fillRect(tx * 128 + 4 + R() * 118, ty * 128 + 4 + R() * 118, 2 + R() * 3, 2);
      }
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#909090'; g.fillRect(0, 0, w, h); g.strokeStyle = '#383838'; g.lineWidth = 4;
    for (let i = 0; i <= 4; i++) {
      g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke();
      g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke();
    }
  });
  const rough = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#9c9c9c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 24; i++) { g.fillStyle = `rgba(58,58,58,${0.18 + R() * 0.22})`; g.beginPath(); g.ellipse(R() * w, R() * h, 14 + R() * 30, 8 + R() * 18, R(), 0, 7); g.fill(); }
  });
  return [map, bump, rough];
}
function plasterMaps(hex = '#d8c3a5'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(331);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5600; i++) {
      g.fillStyle = R() > 0.55 ? 'rgba(255,250,235,0.07)' : 'rgba(88,66,44,0.09)';
      g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 3);
    }
    for (let i = 0; i < 16; i++) {
      g.fillStyle = `rgba(116,88,60,${0.08 + R() * 0.12})`;
      g.beginPath(); g.ellipse(R() * w, R() * h, 18 + R() * 44, 10 + R() * 24, R() * 3, 0, 7); g.fill();
    }
    g.strokeStyle = 'rgba(110,86,60,0.15)'; g.lineWidth = 1.1;
    for (let i = 0; i < 10; i++) {
      g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y);
      for (let j = 0; j < 4; j++) { x += (R() - 0.5) * 70; y += R() * 34; g.lineTo(x, y); }
      g.stroke();
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3200; i++) { const v = Math.round(96 + R() * 70); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); }
  });
  const rough = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#b2b2b2'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(200,200,200,${0.14 + R() * 0.2})`; g.beginPath(); g.ellipse(R() * w, R() * h, 16 + R() * 38, 10 + R() * 22, R(), 0, 7); g.fill(); }
  });
  return [map, bump, rough];
}
function woodMaps(hex = '#7a5330'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(347);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) {
      const y = p * 86; g.fillStyle = shade(hex, (R() - 0.5) * 0.12); g.fillRect(0, y, w, 84);
      for (let i = 0; i < 38; i++) {
        g.strokeStyle = `rgba(${38 + R() * 50},${22 + R() * 28},${8 + R() * 14},${0.24 + R() * 0.34})`;
        g.lineWidth = 0.8 + R() * 1.8;
        g.beginPath(); const yy = y + 8 + R() * 68; g.moveTo(0, yy); g.bezierCurveTo(170, yy + (R() - 0.5) * 8, 340, yy + (R() - 0.5) * 8, w, yy); g.stroke();
      }
      g.fillStyle = 'rgba(20,12,5,0.65)'; g.fillRect(0, y + 84, w, 2);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { const v = Math.round(100 + R() * 55); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); }
  });
  const rough = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(70,70,70,${0.15 + R() * 0.2})`; g.fillRect(0, i * 6.4, w, 2); }
  });
  return [map, bump, rough];
}
function roofMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(359);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#6b3428'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const ox = (y % 2) * 32;
      g.fillStyle = shade('#9c4b34', (R() - 0.5) * 0.10);
      g.beginPath(); g.moveTo(x * 64 + ox + 2, y * 64 + 3); g.lineTo(x * 64 + ox + 62, y * 64 + 3);
      g.lineTo(x * 64 + ox + 62, y * 64 + 60); g.lineTo(x * 64 + ox + 2, y * 64 + 60); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(40,16,10,0.35)'; g.lineWidth = 2; g.stroke();
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.strokeStyle = '#303030'; g.lineWidth = 4;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); }
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); }
  });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { const v = Math.round(85 + R() * 60); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 14, 6); } });
  return [map, bump, rough];
}
function paintGlow(): HTMLCanvasElement {
  return canvas(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(64, 64, 1, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.28, 'rgba(255,236,190,0.55)'); gr.addColorStop(1, 'rgba(255,200,140,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}
function paintSign(t1: string, t2: string, bg = '#7c2b23'): HTMLCanvasElement {
  return canvas(768, 220, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f2cf88'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#fff3d4'; g.font = 'bold 46px "Noto Sans Tamil", sans-serif'; g.textAlign = 'center'; g.fillText(t1, w / 2, 92, w - 56);
    g.fillStyle = '#ffd98e'; g.font = 'bold 28px "Archivo Black", sans-serif'; g.fillText(t2, w / 2, 162, w - 56);
  });
}
function paintAwning(): HTMLCanvasElement {
  return canvas(256, 128, (g, w, h) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f6e7c8' : '#b83b2c'; g.fillRect(i * 32, 0, 32, h); }
    g.fillStyle = 'rgba(40,20,12,0.12)'; for (let i = 0; i < 8; i++) g.fillRect(i * 32 + 28, 0, 4, h);
  });
}
/** Sticky yellow "MISS YOU" note beside the husband's briefcase (show-dont-tell subtext). */
function paintNote(): HTMLCanvasElement {
  return canvas(256, 192, (g, w, h) => {
    g.fillStyle = '#f8e27a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d4b244'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#5c4626'; g.font = 'bold 44px "Archivo Black", sans-serif'; g.textAlign = 'center';
    g.fillText('MISS', w / 2, 82); g.fillText('YOU', w / 2, 138);
  });
}
/** Faded sepia family portrait framed on the retiring watchman's booth wall. */
function paintSepiaPhoto(): HTMLCanvasElement {
  return canvas(256, 320, (g, w, h) => {
    g.fillStyle = '#d6c39e'; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 180);
    gr.addColorStop(0, 'rgba(255,244,214,0.45)'); gr.addColorStop(1, 'rgba(96,70,42,0.42)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // two soft sepia silhouettes (dad + young son) under an umbrella
    g.fillStyle = '#7a5c3c';
    g.beginPath(); g.arc(96, 132, 26, 0, 7); g.fill();
    g.fillRect(64, 160, 64, 110);
    g.beginPath(); g.arc(168, 168, 18, 0, 7); g.fill();
    g.fillRect(150, 188, 38, 82);
    g.strokeStyle = '#5c4228'; g.lineWidth = 8;
    g.beginPath(); g.arc(132, 100, 92, Math.PI, 0); g.stroke();
    g.strokeStyle = 'rgba(255,248,230,0.35)'; g.lineWidth = 2; g.strokeRect(12, 12, w - 24, h - 24);
  });
}

type TexSet = {
  asphalt: Pb; plaza: Pb; kerb: Pb; plaster: Pb; plaster2: Pb; plaster3: Pb;
  wood: Pb; roof: Pb; brick: Pb;
  glow: THREE.CanvasTexture; signBakery: THREE.CanvasTexture; signStreet: THREE.CanvasTexture; awning: THREE.CanvasTexture;
  note: THREE.CanvasTexture; sepia: THREE.CanvasTexture;
};
function makeAllTex(): TexSet {
  return {
    asphalt: pbrOf(asphaltMaps(), 16, 4),
    plaza: pbrOf(tileMaps('#b88968', '#75503c'), 14, 6),
    kerb: pbrOf(tileMaps('#c27b58', '#6b3c2a'), 18, 2),
    plaster: pbrOf(plasterMaps('#dcc9ab'), 2, 2),
    plaster2: pbrOf(plasterMaps('#d9bfa8'), 2, 2),
    plaster3: pbrOf(plasterMaps('#c8d2c4'), 2, 2),
    wood: pbrOf(woodMaps('#7c5532'), 1, 1),
    roof: pbrOf(roofMaps(), 3, 2),
    brick: pbrOf(tileMaps('#a6543c', '#6a3224'), 3, 1),
    glow: tex(paintGlow()),
    signBakery: tex(paintSign('அண்ணாச்சி பரோட்டா', 'ANNACHI PAROTTA BAKERY')),
    signStreet: tex(paintSign('காகித விமான தெரு', 'PAPER PLANE STREET', '#2f5b63')),
    awning: tex(paintAwning(), 4, 1),
    note: tex(paintNote()),
    sepia: tex(paintSepiaPhoto()),
  };
}

const Mat: React.FC<{p: Pb; c?: string; r?: number; m?: number; b?: number; e?: string; ei?: number; o?: number}> =
  ({p, c = '#ffffff', r = 0.78, m = 0.04, b = 0.05, e, ei = 0, o = 1}) => (
    <meshStandardMaterial map={p.map} bumpMap={p.bump} roughnessMap={p.rough} bumpScale={b}
      roughness={r} metalness={m} color={c} emissive={e ?? '#000000'} emissiveIntensity={ei}
      transparent={o < 1} opacity={o} />);

// ---------------------------------------------------------------- Street & plaza ground
const Ground: React.FC<{tex: TexSet}> = ({tex}) => {
  const puddles: [number, number, number, number][] = [
    [-9.2, 0.6, 1.8, 0.55], [-3.4, -1.2, 1.4, 0.48], [1.1, 1.1, 1.9, 0.52],
    [6.6, -0.9, 1.5, 0.44], [11.0, 1.2, 1.3, 0.42], [-13.0, -0.7, 2.0, 0.55],
  ];
  return <group>
    {/* broad ground base: zero horizon void on low-angle or top-down shots */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]} receiveShadow>
      <planeGeometry args={[110, 110]} />
      <meshStandardMaterial color="#5f6a5a" roughness={0.95} />
    </mesh>
    {/* dark weathered asphalt road (z in [-2.4, +2.4]) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]} receiveShadow>
      <planeGeometry args={[70, 4.8]} />
      <Mat p={tex.asphalt} c="#bfc4cc" r={0.56} m={0.12} b={0.09} />
    </mesh>
    {/* wet specular puddles on the asphalt */}
    {puddles.map(([x, z, sx, sz], i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.007, z]} scale={[sx * 2, sz * 2, 1]}>
        <circleGeometry args={[0.5, 20]} />
        <meshStandardMaterial color="#233041" roughness={0.04} metalness={0.72} transparent opacity={0.78} />
      </mesh>
    ))}
    {/* crisp brick zebra crossing near the gate */}
    {Array.from({length: 8}, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-7.0 + i * 0.52, 0.009, 0]} receiveShadow>
        <planeGeometry args={[0.34, 4.5]} />
        <Mat p={tex.brick} c="#f2dec0" r={0.78} b={0.04} />
      </mesh>
    ))}
    {/* raised terracotta footpaths z in [+/-2.4, +/-4.8] + wide plaza to the facades */}
    {[-1, 1].map((s) => <group key={s}>
      <mesh position={[0, 0.055, s * 3.60]} receiveShadow castShadow>
        <boxGeometry args={[70, 0.11, 2.40]} />
        <Mat p={tex.kerb} r={0.72} b={0.06} />
      </mesh>
      <mesh position={[0, 0.095, s * 2.42]} receiveShadow>
        <boxGeometry args={[70, 0.19, 0.10]} />
        <meshStandardMaterial color="#e3c29c" roughness={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, s * 6.90]} receiveShadow>
        <planeGeometry args={[70, 4.20]} />
        <Mat p={tex.plaza} r={0.66} b={0.06} />
      </mesh>
    </group>)}
    {/* road centre dashes + drain grates */}
    {Array.from({length: 13}, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-20 + i * 3.4, 0.006, 0]}>
        <planeGeometry args={[1.2, 0.10]} />
        <meshStandardMaterial color="#e8d9a8" roughness={0.8} />
      </mesh>
    ))}
    {[-11, -2, 8, 16].map((x, i) => (
      <mesh key={i} position={[x, 0.015, 2.25]}>
        <boxGeometry args={[0.55, 0.03, 0.26]} />
        <meshStandardMaterial color="#3a3d42" metalness={0.6} roughness={0.5} />
      </mesh>
    ))}
  </group>;
};

// ---------------------------------------------------------------- Streetlamps + volumetric cones + dust
const Lamp: React.FC<{x: number; z: number; glowTex: THREE.CanvasTexture; warm: number}> = ({x, z, glowTex, warm}) => (
  <group position={[x, 0.11, z]}>
    <mesh position={[0, 1.85, 0]} castShadow><cylinderGeometry args={[0.055, 0.09, 3.70, 10]} />
      <meshStandardMaterial color="#29343a" metalness={0.75} roughness={0.42} /></mesh>
    <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.14, 0.18, 0.32, 10]} />
      <meshStandardMaterial color="#22292e" metalness={0.7} roughness={0.5} /></mesh>
    <mesh position={[0, 3.72, z > 0 ? -0.35 : 0.35]}><boxGeometry args={[0.06, 0.06, 0.72]} />
      <meshStandardMaterial color="#29343a" metalness={0.75} roughness={0.42} /></mesh>
    <group position={[0, 3.60, z > 0 ? -0.68 : 0.68]}>
      <mesh><cylinderGeometry args={[0.18, 0.26, 0.16, 12]} />
        <meshStandardMaterial color="#30363c" metalness={0.6} roughness={0.45} /></mesh>
      <mesh position={[0, -0.10, 0]}><sphereGeometry args={[0.10, 12, 10]} />
        <meshStandardMaterial color="#ffe8b8" emissive="#ffca70" emissiveIntensity={0.65 + warm * 1.6} roughness={0.3} /></mesh>
      {/* additive volumetric scattering cone */}
      <mesh position={[0, -1.72, 0]}>
        <coneGeometry args={[1.35, 3.35, 20, 1, true]} />
        <meshBasicMaterial map={glowTex} color="#ffd28a" transparent opacity={0.09 + warm * 0.13}
          blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      {warm > 0.2 && <pointLight position={[0, -0.20, 0]} intensity={0.55 + warm * 0.85} distance={6.5} decay={1.7} color="#ffca78" />}
    </group>
  </group>
);

const DustMotes: React.FC<{t: number; glowTex: THREE.CanvasTexture; warm: number}> = ({t, glowTex, warm}) => (
  <group>
    {Array.from({length: 85}, (_, i) => {
      const x = -14 + (i * 1.71) % 30 + Math.sin(t * 0.28 + i * 1.7) * 0.45;
      const y = 0.35 + (i * 0.31) % 4.2 + Math.sin(t * 0.45 + i * 2.1) * 0.22;
      const z = -4.8 + (i * 0.87) % 9.6 + Math.cos(t * 0.24 + i) * 0.24;
      const gold = warm > 0.25;
      return <mesh key={i} position={[x, y, z]}>
        <planeGeometry args={[0.06, 0.06]} />
        <meshBasicMaterial map={glowTex} color={gold ? '#ffd97a' : '#cfe0ff'} transparent
          opacity={(0.16 + 0.20 * Math.sin(t * 1.2 + i * 0.7)) * (0.55 + warm * 0.75)}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>;
    })}
  </group>
);

// Diagonal volumetric crepuscular sunbeams aligned to low raking side sun.
const SunBeams: React.FC<{tex: TexSet; strength: number; blue?: boolean}> = ({tex, strength, blue = false}) => {
  if (strength <= 0.01) return null;
  const color = blue ? '#9eb8ff' : '#ffc978';
  const beams: [number, number, number, number, number, number][] = [
    [-10, 3.4, -1.5, 0.18, 0.55, -0.10],
    [-4.5, 3.2, 1.8, 0.12, 0.58, -0.12],
    [1.5, 3.6, -1.2, 0.20, 0.52, -0.08],
    [7.5, 3.2, 1.2, 0.14, 0.56, -0.10],
    [13.5, 3.8, -0.8, 0.16, 0.54, -0.12],
    [-16, 3.0, 0.8, 0.10, 0.60, -0.08],
  ];
  return <group>
    {beams.map((b, i) => (
      <mesh key={i} position={[b[0], b[1], b[2]]} rotation={[b[3], b[4], b[5]]}>
        <planeGeometry args={[2.2, 8.5]} />
        <meshBasicMaterial map={tex.glow} color={color} transparent opacity={(blue ? 0.05 : 0.075) * strength}
          blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    ))}
  </group>;
};

// ---------------------------------------------------------------- Rich foreground/street-side 3D depth dressing (clear of center corridor)
const StreetDressing: React.FC<{tex: TexSet}> = ({tex}) => (
  <group>
    {/* Planter trees / bushes on kerbs (x clear of center action lanes) */}
    {[
      [-14.5, 4.9], [-10.5, -4.9], [-3.2, 5.65], [10.2, -4.9], [14.8, 4.9],
    ].map(([x, z], i) => (
      <group key={`planter-${i}`} position={[x, 0.11, z]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.28, 0.48, 10]} />
          <Mat p={tex.kerb} c="#c98a6a" r={0.8} b={0.06} />
        </mesh>
        <mesh position={[0, 0.78, 0]} castShadow>
          <sphereGeometry args={[0.52, 12, 10]} />
          <meshStandardMaterial color={i % 2 ? '#4f7a3a' : '#6a8f45'} roughness={0.95} />
        </mesh>
        <mesh position={[0.08, 0.96, 0.06]} castShadow>
          <sphereGeometry args={[0.28, 10, 8]} />
          <meshStandardMaterial color="#7aa052" roughness={0.95} />
        </mesh>
      </group>
    ))}
    {/* Parked colourful retro scooter by apartment kerb (south side, clear of action) */}
    <group position={[12.2, 0.11, 4.75]} rotation={[0, -0.35, 0]}>
      <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[1.15, 0.42, 0.42]} />
        <meshStandardMaterial color="#2f8ea0" metalness={0.35} roughness={0.45} /></mesh>
      <mesh position={[0.25, 0.72, 0]} castShadow><boxGeometry args={[0.55, 0.24, 0.40]} />
        <meshStandardMaterial color="#e8dbc8" metalness={0.2} roughness={0.55} /></mesh>
      <mesh position={[-0.38, 0.62, 0]} castShadow><boxGeometry args={[0.18, 0.46, 0.34]} />
        <meshStandardMaterial color="#2f8ea0" metalness={0.35} roughness={0.45} /></mesh>
      {[-0.52, 0.56].map((x, i) => (
        <mesh key={i} position={[x, 0.20, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.20, 0.06, 10, 18]} />
          <meshStandardMaterial color="#2a2c30" metalness={0.2} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0.56, 0.78, 0]} rotation={[0, 0, -0.35]}><cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
        <meshStandardMaterial color="#8f9aa3" metalness={0.7} roughness={0.3} /></mesh>
      <mesh position={[-0.18, 0.52, 0]} castShadow><boxGeometry args={[0.42, 0.16, 0.36]} />
        <meshStandardMaterial color="#3b4b56" roughness={0.8} /></mesh>
      <mesh position={[0.48, 0.36, 0]}><sphereGeometry args={[0.07, 10, 8]} />
        <meshStandardMaterial color="#fff3c8" emissive="#ffe28a" emissiveIntensity={0.8} /></mesh>
    </group>
    {/* Iron bench on north kerb, clear of action */}
    <group position={[-13.8, 0.11, -4.85]}>
      <mesh position={[0, 0.28, 0]} castShadow><boxGeometry args={[1.2, 0.08, 0.42]} />
        <meshStandardMaterial color="#6e4a33" roughness={0.8} /></mesh>
      <mesh position={[0, 0.56, -0.16]} castShadow><boxGeometry args={[1.2, 0.42, 0.08]} />
        <meshStandardMaterial color="#6e4a33" roughness={0.8} /></mesh>
      {[-0.52, 0.52].map((x, i) => <mesh key={i} position={[x, 0.18, 0]} castShadow>
        <boxGeometry args={[0.08, 0.36, 0.38]} />
        <meshStandardMaterial color="#2f3a40" metalness={0.65} roughness={0.45} />
      </mesh>)}
    </group>
    {/* Tamil street signboard detail on north side */}
    <group position={[-3.8, 0.11, -5.25]}>
      <mesh position={[0, 1.0, 0]} castShadow><cylinderGeometry args={[0.04, 0.05, 2.0, 8]} />
        <meshStandardMaterial color="#3a4348" metalness={0.6} roughness={0.45} /></mesh>
      <mesh position={[0, 1.85, 0.02]} castShadow><boxGeometry args={[1.3, 0.48, 0.08]} />
        <meshStandardMaterial color="#2f5b63" roughness={0.7} /></mesh>
      <mesh position={[0, 1.85, 0.065]}><planeGeometry args={[1.16, 0.36]} />
        <meshStandardMaterial map={tex.signStreet} roughness={0.7} /></mesh>
    </group>
  </group>
);

// ---------------------------------------------------------------- Multi-story apartment skyline
const Apartment: React.FC<{
  x: number; z: number; w: number; d: number; h: number; p: Pb; roof: Pb; wood: Pb;
  glowTex: THREE.CanvasTexture; winOn: number; side: number;
}> = ({x, z, w, d, h, p, roof, wood, glowTex, winOn, side}) => {
  const floors = Math.max(2, Math.round(h / 2.35));
  const cols = Math.max(2, Math.round(w / 2.1));
  const frontZ = z - side * (d / 2 + 0.01); // side=+1 north row faces -z; side=-1 south row faces +z
  return <group position={[x, 0, z]}>
    {/* main facade mass */}
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[w, h, d]} />
      <Mat p={p} r={0.84} b={0.06} />
    </mesh>
    {/* cornice + trim moldings (zero bare plastic boxes) */}
    <mesh position={[0, h + 0.10, 0]} castShadow><boxGeometry args={[w + 0.24, 0.20, d + 0.24]} />
      <meshStandardMaterial color="#efe0c4" roughness={0.72} /></mesh>
    <mesh position={[0, 0.16, frontZ - z]}><boxGeometry args={[w + 0.08, 0.28, 0.12]} />
      <meshStandardMaterial color="#9d6a4c" roughness={0.78} /></mesh>
    {/* pitched terracotta tiled roof + parapet + rooftop water tank (top-view richness) */}
    <mesh position={[0, h + 0.42, 0]} rotation={[0, 0, 0]} castShadow>
      <boxGeometry args={[w + 0.16, 0.50, d * 0.52]} />
      <Mat p={roof} c="#d9a48a" r={0.74} b={0.08} />
    </mesh>
    <mesh position={[w * 0.28, h + 0.72, -side * 0.4]} castShadow>
      <cylinderGeometry args={[0.34, 0.34, 0.62, 12]} />
      <meshStandardMaterial color="#4a6d82" roughness={0.55} metalness={0.25} />
    </mesh>
    <mesh position={[0, h + 0.24, frontZ - z]}><boxGeometry args={[w + 0.10, 0.42, 0.12]} />
      <meshStandardMaterial color="#e6d3b4" roughness={0.75} /></mesh>
    {/* windows, balconies, AC boxes, railings */}
    {Array.from({length: floors}, (_, fl) => Array.from({length: cols}, (_, cl) => {
      const wx = -w / 2 + (cl + 0.5) * (w / cols);
      const wy = 1.45 + fl * ((h - 1.6) / Math.max(1, floors));
      const lit = winOn > 0.02 && ((fl * 7 + cl * 3 + Math.round(x)) % 5 !== 0);
      return <group key={`${fl}-${cl}`} position={[wx, wy, frontZ - z]}>
        {/* recessed frame + sill */}
        <mesh position={[0, 0, 0.01]}><boxGeometry args={[1.06, 1.16, 0.10]} />
          <meshStandardMaterial color="#efe2c8" roughness={0.78} /></mesh>
        <mesh position={[0, 0, 0.065]}>
          <planeGeometry args={[0.86, 0.96]} />
          <meshStandardMaterial color={lit ? '#ffd88c' : '#2c4354'} emissive={lit ? '#ffb952' : '#000000'}
            emissiveIntensity={lit ? 1.35 * winOn : 0} roughness={0.28} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.075]}><boxGeometry args={[0.035, 0.98, 0.025]} />
          <meshStandardMaterial color="#6c4e36" roughness={0.7} /></mesh>
        <mesh position={[0, 0, 0.075]}><boxGeometry args={[0.88, 0.035, 0.025]} />
          <meshStandardMaterial color="#6c4e36" roughness={0.7} /></mesh>
        <mesh position={[0, -0.60, 0.10]}><boxGeometry args={[1.18, 0.09, 0.24]} />
          <meshStandardMaterial color="#e2cba8" roughness={0.78} /></mesh>
        {lit && <mesh position={[0, 0, 0.22]}>
          <planeGeometry args={[1.5, 1.5]} />
          <meshBasicMaterial map={glowTex} color="#ffc26c" transparent opacity={0.22 * winOn}
            blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>}
        {/* balcony on alternating floors */}
        {fl > 0 && cl % 2 === 0 && <group position={[0, -0.75, 0.50]}>
          <mesh><boxGeometry args={[1.45, 0.10, 0.95]} />
            <meshStandardMaterial color="#c9b59a" roughness={0.82} /></mesh>
          {[-0.68, 0.68].map((bx, bi) => <mesh key={bi} position={[bx, 0.38, 0.44]}>
            <boxGeometry args={[0.045, 0.76, 0.045]} />
            <meshStandardMaterial color="#2c3a40" metalness={0.65} roughness={0.45} /></mesh>)}
          <mesh position={[0, 0.74, 0.44]}><boxGeometry args={[1.42, 0.045, 0.045]} />
            <meshStandardMaterial color="#2c3a40" metalness={0.65} roughness={0.45} /></mesh>
          {[-0.4, 0, 0.4].map((bx, bi) => <mesh key={bi} position={[bx, 0.37, 0.44]}>
            <boxGeometry args={[0.025, 0.70, 0.025]} />
            <meshStandardMaterial color="#2c3a40" metalness={0.65} roughness={0.45} /></mesh>)}
        </group>}
        {/* AC outdoor box */}
        {cl % 2 === 1 && <mesh position={[0.72, -0.36, 0.14]}>
          <boxGeometry args={[0.42, 0.32, 0.24]} />
          <meshStandardMaterial color="#d8d8d0" roughness={0.72} /></mesh>}
      </group>;
    }))}
    {/* wood plank door on ground floor */}
    <mesh position={[0, 1.06, frontZ - z + 0.01]}><boxGeometry args={[0.94, 2.0, 0.08]} />
      <Mat p={wood} r={0.76} b={0.06} /></mesh>
  </group>;
};

const ApartmentRow: React.FC<{tex: TexSet; winOn: number}> = ({tex, winOn}) => {
  const blocks: [number, number, number, number, Pb][] = [
    [-15.5, 11.0, 6.0, 4.0, tex.plaster],
    [-9.0, 11.0, 6.2, 4.0, tex.plaster2],
    [-2.4, 11.0, 6.2, 4.0, tex.plaster3],
    [4.2, 11.0, 6.4, 4.0, tex.plaster],
    [11.0, 11.0, 6.4, 4.0, tex.plaster2],
    [17.6, 11.0, 6.4, 4.0, tex.plaster3],
    [-15.5, -11.0, 6.0, 4.0, tex.plaster2],
    [-9.0, -11.0, 6.2, 4.0, tex.plaster3],
    [-2.4, -11.0, 6.2, 4.0, tex.plaster],
    [4.2, -11.0, 6.4, 4.0, tex.plaster2],
    [11.0, -11.0, 6.4, 4.0, tex.plaster],
    [17.6, -11.0, 6.4, 4.0, tex.plaster3],
  ];
  return <group>
    {blocks.map(([x, z, w, d, p], i) => (
      <Apartment key={i} x={x} z={z} w={w} d={d} h={6.4 + (i % 3) * 0.7}
        p={p} roof={tex.roof} wood={tex.wood} glowTex={tex.glow}
        winOn={winOn} side={z > 0 ? 1 : -1} />
    ))}
  </group>;
};

// ---------------------------------------------------------------- Annachi Parotta Bakery (open doorway + full furnished interior)
const ParottaBakery: React.FC<{tex: TexSet; t: number}> = ({tex, t}) => {
  const shake = t >= 19.05 && t < 19.75 ? Math.sin((t - 19.05) * 28) * 0.06 : 0;
  return <group>
    {/* structural walls: back z=-9.0, sides x=3.0 & 9.0; front z=-5.6 open counter + doorway x 4.3..5.6 */}
    <mesh position={[6.0, 1.60, -8.95]} castShadow receiveShadow><boxGeometry args={[6.0, 3.2, 0.20]} />
      <Mat p={tex.brick} r={0.84} b={0.06} /></mesh>
    {[3.05, 8.95].map((x, i) => <mesh key={i} position={[x, 1.60, -7.30]} castShadow receiveShadow>
      <boxGeometry args={[0.20, 3.2, 3.5]} /><Mat p={tex.plaster2} r={0.82} b={0.06} /></mesh>)}
    <mesh position={[6.0, 3.28, -7.30]} castShadow><boxGeometry args={[6.2, 0.18, 3.6]} />
      <Mat p={tex.wood} r={0.75} b={0.05} /></mesh>
    <mesh position={[6.0, 3.55, -7.30]} rotation={[0.10, 0, 0]} castShadow><boxGeometry args={[6.3, 0.36, 3.8]} />
      <Mat p={tex.roof} c="#d9a48a" r={0.74} b={0.08} /></mesh>
    {/* front counter + open doorway (gap x 4.30..5.55) */}
    <mesh position={[3.65, 0.52, -5.65]} castShadow><boxGeometry args={[1.30, 1.04, 0.34]} />
      <Mat p={tex.wood} r={0.72} b={0.06} /></mesh>
    <mesh position={[7.30, 0.52, -5.65]} castShadow><boxGeometry args={[3.40, 1.04, 0.34]} />
      <Mat p={tex.wood} r={0.72} b={0.06} /></mesh>
    <mesh position={[3.65, 1.07, -5.65]}><boxGeometry args={[1.42, 0.08, 0.46]} />
      <meshStandardMaterial color="#d8b58a" roughness={0.55} /></mesh>
    <mesh position={[7.30, 1.07, -5.65]}><boxGeometry args={[3.52, 0.08, 0.46]} />
      <meshStandardMaterial color="#d8b58a" roughness={0.55} /></mesh>
    {/* upper facade band & shop signboard */}
    <mesh position={[6.0, 2.52, -5.65]}><boxGeometry args={[6.0, 1.05, 0.18]} />
      <Mat p={tex.plaster} r={0.84} b={0.05} /></mesh>
    <mesh position={[6.0, 2.55, -5.53]}><planeGeometry args={[3.30, 0.94]} />
      <meshStandardMaterial map={tex.signBakery} roughness={0.72} /></mesh>
    {/* striped cloth awning */}
    <mesh position={[6.0, 2.05, -5.10]} rotation={[-0.30, 0, 0]} castShadow>
      <boxGeometry args={[5.9, 0.05, 1.35]} />
      <meshStandardMaterial map={tex.awning} roughness={0.88} side={THREE.DoubleSide} />
    </mesh>
    {/* FURNISHED INTERIOR: hot stone tawa, parotta stack, salna pot, shelves, glass jars, pendant bulb */}
    <mesh position={[7.20, 0.92, -6.55]} castShadow><boxGeometry args={[2.40, 0.86, 1.10]} />
      <Mat p={tex.brick} r={0.82} b={0.06} /></mesh>
    <mesh position={[7.20, 1.39, -6.55]}><cylinderGeometry args={[0.62, 0.60, 0.07, 22]} />
      <meshStandardMaterial color="#3b3a38" emissive="#ff6a26" emissiveIntensity={0.42} roughness={0.45} metalness={0.55} /></mesh>
    {[0, 1, 2, 3].map((i) => (
      <mesh key={i} position={[7.85, 1.45 + i * 0.045, -6.55]}>
        <cylinderGeometry args={[0.21, 0.21, 0.035, 16]} />
        <meshStandardMaterial color="#f3ddb4" roughness={0.82} />
      </mesh>
    ))}
    <mesh position={[6.35, 1.56, -6.70]}><cylinderGeometry args={[0.25, 0.22, 0.34, 16]} />
      <meshStandardMaterial color="#9c6634" metalness={0.55} roughness={0.40} /></mesh>
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[6.35 + Math.sin(t * 2 + i) * 0.06, 1.92 + i * 0.22 + (t * 0.35) % 0.3, -6.70]}>
        <sphereGeometry args={[0.11 + i * 0.04, 10, 8]} />
        <meshBasicMaterial color="#fff2dc" transparent opacity={0.22} depthWrite={false} />
      </mesh>
    ))}
    {/* back shelves with jars */}
    {[0.95, 1.55, 2.15].map((y, si) => (
      <group key={si}>
        <mesh position={[6.0, y, -8.72]}><boxGeometry args={[4.6, 0.06, 0.28]} />
          <Mat p={tex.wood} r={0.72} b={0.05} /></mesh>
        {[-1.7, -0.9, -0.1, 0.7, 1.5].map((jx, ji) => (
          <mesh key={ji} position={[6.0 + jx, y + 0.17, -8.70]}>
            <cylinderGeometry args={[0.10, 0.10, 0.28, 10]} />
            <meshStandardMaterial color={['#d9a04e', '#b85c3a', '#e8d49a', '#8d6030', '#c98c42'][(si + ji) % 5]}
              roughness={0.28} metalness={0.1} />
          </mesh>
        ))}
      </group>
    ))}
    {/* pendant bulb + warm additive cone + practical light */}
    <mesh position={[6.0, 2.62, -6.90]}><cylinderGeometry args={[0.012, 0.012, 0.90, 6]} />
      <meshStandardMaterial color="#3a3028" /></mesh>
    <mesh position={[6.0, 2.14, -6.90]}><sphereGeometry args={[0.10, 12, 10]} />
      <meshStandardMaterial color="#fff1c8" emissive="#ffbe55" emissiveIntensity={2.0} roughness={0.3} /></mesh>
    <mesh position={[6.0, 1.08, -6.90]}>
      <coneGeometry args={[1.15, 2.05, 16, 1, true]} />
      <meshBasicMaterial map={tex.glow} color="#ffd28a" transparent opacity={0.14}
        blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
    <pointLight position={[6.0, 2.05, -6.80]} intensity={1.25} distance={5.8} decay={1.7} color="#ffc470" />
    {/* Annachi's helper NPC behind the tawa */}
    <group position={[7.15, 0, -7.65 + shake]}>
      <Roblox c={{who: 'nina', p: [0, 0, 0], ry: 0.15, expr: 'smile', face: 'hd:friendly_smile',
        t, blink: true, wave: t >= 19.1 && t < 20.4 ? 0.5 : 0, waveT: t}} />
    </group>
  </group>;
};

// ---------------------------------------------------------------- Apartment Compound Gate + Security Booth (full open interior)
const CompoundGate: React.FC<{tex: TexSet; t: number}> = ({tex, t}) => {
  const amt = thathaDeskAt(t);
  return <group>
    {/* low compound wall flanking the gate (never hides the street view) */}
    {[[-13.5, 2.9], [-3.6, 3.2]].map(([cx, cw], i) => (
      <mesh key={i} position={[cx, 0.46, 5.40]} castShadow receiveShadow>
        <boxGeometry args={[cw, 0.92, 0.24]} /><Mat p={tex.brick} r={0.84} b={0.06} /></mesh>
    ))}
    {/* gate pillars at x=-7.6 and -5.0 with terracotta caps */}
    {[-7.60, -5.00].map((px, i) => <group key={i} position={[px, 0, 5.40]}>
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow><boxGeometry args={[0.42, 2.50, 0.42]} />
        <Mat p={tex.plaster2} r={0.82} b={0.06} /></mesh>
      <mesh position={[0, 2.58, 0]} castShadow><boxGeometry args={[0.56, 0.16, 0.56]} />
        <Mat p={tex.kerb} r={0.72} b={0.05} /></mesh>
      <mesh position={[0, 2.32, -0.23]}><sphereGeometry args={[0.085, 10, 8]} />
        <meshStandardMaterial color="#ffe0a2" emissive="#ffb95c" emissiveIntensity={0.9} /></mesh>
    </group>)}
    {/* swung-open iron gate leaves (opened ~105 deg inward, clear walk-through) */}
    {[-7.38, -5.22].map((hx, i) => (
      <group key={i} position={[hx, 0, 5.40]} rotation={[0, i === 0 ? -1.82 : 1.82, 0]}>
        <mesh position={[0, 1.05, 0]} castShadow><boxGeometry args={[0.06, 2.10, 0.06]} />
          <meshStandardMaterial color="#26343a" metalness={0.72} roughness={0.40} /></mesh>
        <mesh position={[i === 0 ? -0.58 : 0.58, 1.05, 0]}><boxGeometry args={[0.05, 2.05, 0.05]} />
          <meshStandardMaterial color="#26343a" metalness={0.72} roughness={0.40} /></mesh>
        {[0.30, 0.80, 1.30, 1.80].map((y, bi) => (
          <mesh key={bi} position={[i === 0 ? -0.58 : 0.58, y, 0]}><boxGeometry args={[1.16, 0.045, 0.045]} />
            <meshStandardMaterial color="#26343a" metalness={0.72} roughness={0.40} /></mesh>
        ))}
      </group>
    ))}
    {/* SECURITY CABIN x -10.4..-7.8, z 5.6..7.6: open doorway + clear glass window */}
    <mesh position={[-9.10, 1.38, 7.56]} castShadow receiveShadow><boxGeometry args={[2.60, 2.76, 0.18]} />
      <Mat p={tex.plaster3} r={0.82} b={0.06} /></mesh>
    <mesh position={[-10.36, 1.38, 6.60]} castShadow receiveShadow><boxGeometry args={[0.18, 2.76, 2.00]} />
      <Mat p={tex.plaster3} r={0.82} b={0.06} /></mesh>
    <mesh position={[-7.84, 1.38, 6.60]} castShadow receiveShadow><boxGeometry args={[0.18, 2.76, 2.00]} />
      <Mat p={tex.plaster3} r={0.82} b={0.06} /></mesh>
    {/* front wall split: doorway x -9.65..-8.55 (fully open), window x -8.45..-7.95 (clear glass) */}
    <mesh position={[-10.02, 1.38, 5.64]} castShadow><boxGeometry args={[0.68, 2.76, 0.16]} />
      <Mat p={tex.plaster3} r={0.82} b={0.06} /></mesh>
    <mesh position={[-9.10, 2.40, 5.64]} castShadow><boxGeometry args={[1.10, 0.72, 0.16]} />
      <Mat p={tex.plaster3} r={0.82} b={0.06} /></mesh>
    <mesh position={[-8.20, 1.38, 5.64]} castShadow><boxGeometry args={[0.50, 2.76, 0.16]} />
      <Mat p={tex.plaster3} r={0.82} b={0.06} /></mesh>
    <mesh position={[-8.20, 1.48, 5.64]}><boxGeometry args={[0.68, 0.86, 0.03]} />
      <meshStandardMaterial color="#b8d8e0" transparent opacity={0.26} roughness={0.08} metalness={0.15} /></mesh>
    <mesh position={[-8.20, 1.48, 5.64]}><boxGeometry args={[0.72, 0.04, 0.05]} />
      <meshStandardMaterial color="#544032" roughness={0.7} /></mesh>
    {/* sloped tin roof + overhang */}
    <mesh position={[-9.10, 2.92, 6.62]} rotation={[0.12, 0, 0]} castShadow>
      <boxGeometry args={[2.95, 0.12, 2.35]} />
      <meshStandardMaterial color="#546268" metalness={0.55} roughness={0.45} /></mesh>
    {/* FURNISHED INTERIOR: desk, chair, key rack, thermos, brass lamp, register, brass torch + bag */}
    <mesh position={[-9.10, 0.78, 6.80]} castShadow><boxGeometry args={[1.90, 0.08, 0.72]} />
      <Mat p={tex.wood} r={0.70} b={0.06} /></mesh>
    {[-9.90, -8.30].map((lx, i) => <mesh key={i} position={[lx, 0.38, 6.80]}>
      <boxGeometry args={[0.08, 0.76, 0.66]} /><Mat p={tex.wood} r={0.72} b={0.05} /></mesh>)}
    {/* watchman chair */}
    <mesh position={[-9.10, 0.46, 7.20]}><boxGeometry args={[0.48, 0.07, 0.46]} />
      <Mat p={tex.wood} r={0.75} /></mesh>
    <mesh position={[-9.10, 0.92, 7.42]}><boxGeometry args={[0.48, 0.85, 0.07]} />
      <Mat p={tex.wood} r={0.75} /></mesh>
    {/* key rack on back wall */}
    <mesh position={[-9.10, 1.75, 7.42]}><boxGeometry args={[0.92, 0.44, 0.05]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    {[-0.32, -0.10, 0.12, 0.34].map((kx, i) => (
      <mesh key={i} position={[-9.10 + kx, 1.68, 7.36]}>
        <torusGeometry args={[0.045, 0.012, 6, 10]} />
        <meshStandardMaterial color="#d9b45c" metalness={0.82} roughness={0.32} />
      </mesh>
    ))}
    {/* thermos flask + register */}
    <mesh position={[-9.75, 1.02, 6.75]}><cylinderGeometry args={[0.075, 0.085, 0.40, 12]} />
      <meshStandardMaterial color="#3e6f7c" metalness={0.55} roughness={0.32} /></mesh>
    <mesh position={[-8.60, 0.84, 6.78]}><boxGeometry args={[0.34, 0.05, 0.26]} />
      <meshStandardMaterial color="#e8d7b4" roughness={0.78} /></mesh>
    {/* warm amber desk lamp + volumetric cone */}
    <mesh position={[-8.30, 1.10, 6.78]}><cylinderGeometry args={[0.06, 0.10, 0.55, 10]} />
      <meshStandardMaterial color="#b58b40" metalness={0.75} roughness={0.35} /></mesh>
    <mesh position={[-8.30, 1.42, 6.78]}><sphereGeometry args={[0.075, 10, 8]} />
      <meshStandardMaterial color="#ffe9b8" emissive="#ffb955" emissiveIntensity={2.0} /></mesh>
    <mesh position={[-8.30, 0.95, 6.78]}>
      <coneGeometry args={[0.78, 0.90, 14, 1, true]} />
      <meshBasicMaterial map={tex.glow} color="#ffcf82" transparent opacity={0.15}
        blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
    <pointLight position={[-8.70, 1.55, 6.60]} intensity={1.30} distance={4.8} decay={1.7} color="#ffc678" />
    {/* Thatha's brass torch/key + cloth bag on desk during 36.90..40.40 */}
    {amt > 0 && <group>
      <mesh position={[-8.95, 0.87, 6.80]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.045, 0.30, 10]} />
        <meshStandardMaterial color="#e5c066" metalness={0.85} roughness={0.28} /></mesh>
      <mesh position={[-9.45, 0.90, 6.80]}>
        <boxGeometry args={[0.32, 0.28, 0.22]} />
        <Mat p={tex.wood} c="#c9a06a" r={0.88} /></mesh>
    </group>}
    {/* Retiring Watchman subtext: cold white teacup on saucer, faded sepia photo, taped moving box */}
    <group position={[-9.40, 0.83, 6.72]}>
      <mesh position={[0, 0.005, 0]}><cylinderGeometry args={[0.095, 0.085, 0.014, 14]} />
        <meshStandardMaterial color="#f2f0ea" roughness={0.35} /></mesh>
      <mesh position={[0, 0.055, 0]}><cylinderGeometry args={[0.052, 0.042, 0.095, 14]} />
        <meshStandardMaterial color="#fbf9f2" roughness={0.28} /></mesh>
      <mesh position={[0, 0.102, 0]}><cylinderGeometry args={[0.044, 0.044, 0.006, 14]} />
        <meshStandardMaterial color="#8b5a34" roughness={0.3} /></mesh>
      <mesh position={[0.055, 0.058, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.024, 0.006, 6, 10, Math.PI]} />
        <meshStandardMaterial color="#fbf9f2" roughness={0.3} /></mesh>
    </group>
    {/* framed faded sepia family photograph on the booth back wall */}
    <group position={[-9.68, 1.82, 7.44]}>
      <mesh castShadow><boxGeometry args={[0.42, 0.50, 0.04]} />
        <meshStandardMaterial color="#6b4728" roughness={0.65} /></mesh>
      <mesh position={[0, 0, 0.025]}><planeGeometry args={[0.34, 0.42]} />
        <meshStandardMaterial map={tex.sepia} roughness={0.85} /></mesh>
    </group>
    {/* packed taped cardboard moving box on the floor beside the booth chair */}
    <group position={[-9.72, 0.24, 7.04]}>
      <mesh castShadow receiveShadow><boxGeometry args={[0.46, 0.42, 0.42]} />
        <Mat p={tex.wood} c="#c9a06a" r={0.92} b={0.05} /></mesh>
      <mesh position={[0, 0.215, 0]}><boxGeometry args={[0.47, 0.012, 0.09]} />
        <meshStandardMaterial color="#dfd2ae" roughness={0.6} /></mesh>
      <mesh position={[0, 0.215, 0]}><boxGeometry args={[0.09, 0.012, 0.43]} />
        <meshStandardMaterial color="#dfd2ae" roughness={0.6} /></mesh>
    </group>
  </group>;
};

// ---------------------------------------------------------------- True folded origami 3D PaperPlane
const PLANE_GEO = (() => {
  const g = new THREE.BufferGeometry();
  // Iconic V-wing origami profile: lifted wingtips (+0.085), crisp central fold (+0.02), deep underside keel (-0.095).
  const v = new Float32Array([
    // left upper wing
    0, 0.020, 0.36,   -0.28, 0.085, -0.25,    0, 0.020, -0.25,
    // right upper wing
    0, 0.020, 0.36,    0, 0.020, -0.25,       0.28, 0.085, -0.25,
    // left keel fold
    0, 0.020, 0.36,    0, -0.095, -0.21,     -0.09, -0.015, -0.23,
    // right keel fold
    0, 0.020, 0.36,    0.09, -0.015, -0.23,   0, -0.095, -0.21,
    // tail closure left
    0, 0.020, -0.25,  -0.28, 0.085, -0.25,   -0.09, -0.015, -0.23,
    // tail closure right
    0, 0.020, -0.25,   0.09, -0.015, -0.23,   0.28, 0.085, -0.25,
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
})();

const PaperPlane: React.FC<{
  p: [number, number, number]; ry: number; roll: number; scale?: number;
  color: string; emissive?: string; ei?: number; edge?: boolean;
}> = ({p, ry, roll, scale = 0.62, color, emissive = '#000000', ei = 0, edge = false}) => (
  <group position={p} rotation={[roll * 0.4, ry, roll]} scale={scale}>
    <mesh geometry={PLANE_GEO} castShadow>
      <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={ei}
        roughness={0.40} metalness={emissive !== '#000000' ? 0.25 : 0.04} side={THREE.DoubleSide} />
    </mesh>
    {/* crisp contrasting leading edges so planes read sharply against any sky/shirt/wall */}
    {(edge || ei > 0.2) && <group>
      <mesh position={[-0.14, 0.052, 0.055]} rotation={[0.10, -0.45, 0.22]}>
        <boxGeometry args={[0.018, 0.016, 0.67]} />
        <meshBasicMaterial color={emissive === '#000000' ? '#fff4d4' : emissive} />
      </mesh>
      <mesh position={[0.14, 0.052, 0.055]} rotation={[0.10, 0.45, -0.22]}>
        <boxGeometry args={[0.018, 0.016, 0.67]} />
        <meshBasicMaterial color={emissive === '#000000' ? '#fff4d4' : emissive} />
      </mesh>
      <mesh position={[0, 0.025, 0.055]}>
        <boxGeometry args={[0.014, 0.020, 0.61]} />
        <meshBasicMaterial color="#1f2933" />
      </mesh>
    </group>}
  </group>
);

const GlowMote: React.FC<{p: [number, number, number]; r: number; glowTex: THREE.CanvasTexture; o: number}> =
  ({p, r, glowTex, o}) => (
    <mesh position={p}>
      <planeGeometry args={[r, r]} />
      <meshBasicMaterial map={glowTex} color="#ffd98a" transparent opacity={o}
        blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );

// Warm glowing pocket-opening crease/glint while a plane peeks/launches.
const PocketSeamGlint: React.FC<{p: [number, number, number]; glowTex: THREE.CanvasTexture; t: number}> = ({p, glowTex, t}) => (
  <group position={p}>
    <mesh position={[0, 0.01, 0.02]}>
      <boxGeometry args={[0.28, 0.012, 0.018]} />
      <meshBasicMaterial color="#ffe7a8" transparent opacity={0.75 + 0.18 * Math.sin(t * 7)} />
    </mesh>
    <mesh position={[0, 0.02, 0.01]}>
      <planeGeometry args={[0.46, 0.30]} />
      <meshBasicMaterial map={glowTex} color="#ffd17a" transparent opacity={0.42}
        blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  </group>
);

// Detailed leather office briefcase aligned to husband's left hand (0.86, 0.44, 2.28).
const OfficeBriefcase: React.FC<{tex: TexSet; p: [number, number, number]}> = ({tex, p}) => (
  <group position={p}>
    <mesh castShadow><boxGeometry args={[0.42, 0.28, 0.12]} />
      <Mat p={tex.wood} c="#5a3520" r={0.42} m={0.08} b={0.04} /></mesh>
    <mesh position={[0, 0.155, 0]}><boxGeometry args={[0.43, 0.03, 0.13]} />
      <meshStandardMaterial color="#3f2416" roughness={0.5} /></mesh>
    <mesh position={[-0.11, 0.06, 0.066]}><boxGeometry args={[0.035, 0.03, 0.012]} />
      <meshStandardMaterial color="#d8b35a" metalness={0.85} roughness={0.28} /></mesh>
    <mesh position={[0.11, 0.06, 0.066]}><boxGeometry args={[0.035, 0.03, 0.012]} />
      <meshStandardMaterial color="#d8b35a" metalness={0.85} roughness={0.28} /></mesh>
    <mesh position={[0, 0.22, 0]} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[0.055, 0.010, 6, 12, Math.PI]} />
      <meshStandardMaterial color="#3f2416" roughness={0.55} /></mesh>
  </group>
);

// Show-Dont-Tell: Maya's wristwatch band on her left wrist (0.5s impatient glance).
const MayaWristwatch: React.FC<{p: [number, number, number]; ry: number}> = ({p, ry}) => (
  <group position={[p[0] - Math.cos(ry) * 0.19, 0.90, p[2] + Math.sin(ry) * 0.19]} rotation={[0, ry, 0]}>
    <mesh><cylinderGeometry args={[0.058, 0.058, 0.045, 12]} />
      <meshStandardMaterial color="#483a2a" roughness={0.75} /></mesh>
    <mesh position={[0, 0.028, 0]}><cylinderGeometry args={[0.052, 0.052, 0.012, 12]} />
      <meshStandardMaterial color="#e8d8b4" roughness={0.35} metalness={0.2} /></mesh>
  </group>
);

// Show-Dont-Tell: small steel tiffin carrier (dabba) left beside the husband's briefcase.
const SteelDabba: React.FC<{tex: TexSet; p: [number, number, number]}> = ({tex, p}) => (
  <group position={p}>
    {[0, 0.085, 0.17].map((y, i) => (
      <mesh key={i} position={[0, y, 0]}><cylinderGeometry args={[0.085, 0.085, 0.078, 14]} />
        <meshStandardMaterial color="#c4ccd2" metalness={0.82} roughness={0.26} /></mesh>
    ))}
    <mesh position={[0, 0.225, 0]} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[0.045, 0.009, 6, 12, Math.PI]} />
      <meshStandardMaterial color="#8f989f" metalness={0.85} roughness={0.28} /></mesh>
    <mesh position={[0, 0.218, 0]}><cylinderGeometry args={[0.088, 0.088, 0.012, 14]} />
      <meshStandardMaterial color="#d7dde2" metalness={0.85} roughness={0.24} /></mesh>
  </group>
);

// Show-Dont-Tell: warm paper-wrapped Parotta parcel in Kadhir's right hand (comedy_two).
const ParottaParcel: React.FC<{tex: TexSet; p: [number, number, number]; ry: number}> = ({tex, p, ry}) => (
  <group position={[p[0] + Math.sin(ry) * 0.28, 0.84, p[2] + Math.cos(ry) * 0.28]} rotation={[0, ry, -0.18]}>
    <mesh castShadow><boxGeometry args={[0.26, 0.20, 0.16]} />
      <Mat p={tex.plaster} c="#f3e2bd" r={0.9} b={0.02} /></mesh>
    <mesh position={[0, 0, 0.082]}><boxGeometry args={[0.05, 0.21, 0.008]} />
      <meshStandardMaterial color="#b85c3a" roughness={0.7} /></mesh>
    <mesh position={[0, 0, 0.082]}><boxGeometry args={[0.27, 0.045, 0.008]} />
      <meshStandardMaterial color="#b85c3a" roughness={0.7} /></mesh>
  </group>
);

// Watchman uniform: security peak cap + brass whistle lanyard + swinging packed cloth bag.
const WatchmanUniform: React.FC<{p: [number, number, number]; ry: number; bagPos?: [number, number, number]}> =
  ({p, ry, bagPos}) => (
    <group>
      <group position={[p[0], 1.82, p[2]]} rotation={[0, ry, 0]}>
        <mesh castShadow><cylinderGeometry args={[0.18, 0.20, 0.10, 12]} />
          <meshStandardMaterial color="#2b3f52" roughness={0.75} /></mesh>
        <mesh position={[0, -0.025, 0.16]} castShadow>
          <boxGeometry args={[0.28, 0.025, 0.16]} />
          <meshStandardMaterial color="#1e2c3a" roughness={0.7} /></mesh>
        <mesh position={[0, 0.04, 0.165]}>
          <boxGeometry args={[0.07, 0.04, 0.015]} />
          <meshStandardMaterial color="#e2bc5c" metalness={0.8} roughness={0.3} /></mesh>
      </group>
      {/* brass whistle lanyard across chest */}
      <group position={[p[0], 1.15, p[2]]} rotation={[0, ry, 0]}>
        <mesh position={[0, 0, 0.185]} rotation={[0.08, 0, -0.45]}>
          <boxGeometry args={[0.014, 0.30, 0.012]} />
          <meshStandardMaterial color="#d9b45c" metalness={0.75} roughness={0.35} /></mesh>
        <mesh position={[0, -0.14, 0.20]}>
          <cylinderGeometry args={[0.022, 0.022, 0.055, 8]} />
          <meshStandardMaterial color="#f0c95c" metalness={0.88} roughness={0.25} /></mesh>
      </group>
      {bagPos && <group position={bagPos}>
        <mesh castShadow><boxGeometry args={[0.26, 0.30, 0.20]} />
          <meshStandardMaterial color="#8a6038" roughness={0.92} /></mesh>
        <mesh position={[0, 0.18, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.065, 0.012, 6, 10, Math.PI]} />
          <meshStandardMaterial color="#6b4626" roughness={0.9} /></mesh>
        <mesh position={[0, 0.04, 0.105]}><boxGeometry args={[0.20, 0.04, 0.015]} />
          <meshStandardMaterial color="#6b4626" roughness={0.9} /></mesh>
      </group>}
    </group>
  );

// ---------------------------------------------------------------- Rain umbrella flashback overlay (52.80..57.80s only)
const RainMemory: React.FC<{t: number; tex: TexSet; amt: number}> = ({t, tex, amt}) => {
  // Centered directly over BOTH dad (-6.60, 3.55) and kid (-5.85, 3.45).
  const cx = -6.22, cz = 3.50;
  return <group>
    {/* bright yellow umbrella */}
    <group position={[cx, 2.36, cz]}>
      <mesh castShadow><coneGeometry args={[1.08, 0.54, 16, 1, true]} />
        <meshStandardMaterial color="#f5c72e" emissive="#ffb830" emissiveIntensity={0.35}
          roughness={0.55} side={THREE.DoubleSide} /></mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = i * Math.PI / 3;
        return <mesh key={i} position={[Math.cos(a) * 0.52, -0.10, Math.sin(a) * 0.52]}
          rotation={[0, -a, -1.20]}>
          <boxGeometry args={[0.025, 0.98, 0.025]} />
          <meshStandardMaterial color="#d4a11c" roughness={0.6} /></mesh>;
      })}
      <mesh position={[0, 0.34, 0]}><sphereGeometry args={[0.05, 8, 6]} />
        <meshStandardMaterial color="#c58f18" /></mesh>
      <mesh position={[0, -0.78, 0]}><cylinderGeometry args={[0.018, 0.018, 1.15, 6]} />
        <meshStandardMaterial color="#6a4a28" roughness={0.7} /></mesh>
    </group>
    {/* warm golden lamp oasis beneath the umbrella vs cooler desaturated rain outside */}
    <group position={[cx, 1.92, cz]}>
      <mesh><cylinderGeometry args={[0.055, 0.04, 0.14, 10]} />
        <meshStandardMaterial color="#d4a11c" metalness={0.65} roughness={0.3} /></mesh>
      <mesh position={[0, -0.06, 0]}><sphereGeometry args={[0.09, 12, 10]} />
        <meshStandardMaterial color="#fff4c8" emissive="#ffc65a" emissiveIntensity={2.4 * amt} /></mesh>
      <mesh position={[0, -0.06, 0]}>
        <planeGeometry args={[1.10, 1.10]} />
        <meshBasicMaterial map={tex.glow} color="#ffd27a" transparent opacity={0.48 * amt}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
    {/* warm glow beneath umbrella */}
    <mesh position={[cx, 1.65, cz]}>
      <coneGeometry args={[1.25, 1.60, 16, 1, true]} />
      <meshBasicMaterial map={tex.glow} color="#ffe09a" transparent opacity={0.30 * amt}
        blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
    <pointLight position={[cx, 2.0, cz]} intensity={2.0 * amt} distance={4.6} decay={1.7} color="#ffd48a" />
    {/* cool desaturated blue rain fill outside the warm oasis */}
    <pointLight position={[cx + 2.2, 2.6, cz - 1.5]} intensity={0.90 * amt} distance={8.0} decay={1.6} color="#7ea3dc" />
    {/* clearly visible slanted translucent rain streaks */}
    {Array.from({length: 96}, (_, i) => {
      const x = -12 + (i * 1.93) % 24 + ((t * 2.2) % 1.5);
      const y = 0.4 + ((i * 0.73 - t * 5.4 + 100) % 3.8);
      const z = -3.5 + (i * 1.41) % 9.5;
      return <mesh key={i} position={[x, y, z]} rotation={[0, 0, -0.16]}>
        <boxGeometry args={[0.016, 0.48, 0.016]} />
        <meshBasicMaterial color="#d7e8ff" transparent opacity={0.54 * amt} depthWrite={false} />
      </mesh>;
    })}
    {/* glistening memory puddle + animated white splash ripples */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx + 0.3, 0.012, cz - 0.25]}>
      <circleGeometry args={[1.55, 24]} />
      <meshStandardMaterial color="#35506a" roughness={0.04} metalness={0.72} transparent opacity={0.78 * amt} />
    </mesh>
    {Array.from({length: 9}, (_, i) => {
      const phase = (t * 1.3 + i * 0.21) % 1;
      const rx = cx - 1.1 + (i * 0.49) % 2.4;
      const rz = cz - 1.0 + (i * 0.37) % 2.0;
      return <mesh key={`rip-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[rx, 0.018, rz]}
        scale={[0.12 + phase * 0.55, 0.12 + phase * 0.55, 1]}>
        <ringGeometry args={[0.72, 1, 20]} />
        <meshBasicMaterial color="#eaf4ff" transparent opacity={(1 - phase) * 0.55 * amt} depthWrite={false} />
      </mesh>;
    })}
  </group>;
};

// ---------------------------------------------------------------- Fake-cry pffft wispy gray pocket smoke + tiny falling paper dud
const FakeCryPuff: React.FC<{t: number; amt: number}> = ({t, amt}) => {
  const kp = posAt('leo', t);
  const dt = Math.max(0, t - 43.75);
  return <group>
    {Array.from({length: 6}, (_, i) => {
      const a = (i - 2.5) * 0.45;
      const spread = dt * (0.28 + (i % 3) * 0.07);
      const y = 0.46 + (i % 2) * 0.04 + dt * 0.14;
      return <mesh key={i} position={[kp[0] + Math.sin(a) * spread * 0.65, y, kp[2] + 0.24 + spread * 0.35]}>
        <sphereGeometry args={[0.038 + spread * 0.075, 8, 6]} />
        <meshBasicMaterial color="#bfc6ce" transparent opacity={0.44 * amt} depthWrite={false} />
      </mesh>;
    })}
    {/* tiny crumpled paper wad dropping straight onto the street */}
    <mesh position={[kp[0], Math.max(0.06, 0.44 - dt * dt * 0.85), kp[2] + 0.28]} rotation={[dt * 5, dt * 3, 0]}>
      <dodecahedronGeometry args={[0.045, 0]} />
      <meshStandardMaterial color="#e8e2d4" roughness={0.9} />
    </mesh>
  </group>;
};

// ---------------------------------------------------------------- SetBefore / SetAfter
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const winOn = windowsOnAt(t);
  const rain = rainAmtAt(t);
  const twilight = t >= 29.60 && t < 67.70 ? 1 : (t >= 67.70 ? 0.65 : 0.22);
  const night = t >= 50.60 && t < 61.30;
  const golden = t >= 61.30;
  const beamPower = night ? 0.55 : golden ? 1.35 : 0.95;
  return <>
    {/* cool blue-lavender sky fill + warm golden bounce */}
    <hemisphereLight intensity={night ? 0.48 : 0.72} color={night ? '#7d95db' : '#b9c9f5'} groundColor="#6a4d38" />
    {/* low oblique raking golden side sun (long sculptural shadows) */}
    <directionalLight position={[16, 6.2, 5.2]} intensity={night ? 0.65 : 2.35} color="#ffbe6b" castShadow />
    <directionalLight position={[-12, 3.5, -5]} intensity={night ? 0.35 : 0.90} color="#ffcf90" />
    <Ground tex={tex} />
    <ApartmentRow tex={tex} winOn={winOn} />
    <ParottaBakery tex={tex} t={t} />
    <CompoundGate tex={tex} t={t} />
    <StreetDressing tex={tex} />
    {/* Streetlamps along both kerbs; x=-0.5,z=-4.4 relocated away from center sightlines */}
    {([[ -16.0, -4.4], [-13.5, 4.4], [-0.5, -4.4], [9.5, 4.4], [16.0, -4.4]] as [number, number][])
      .map(([x, z], i) => <Lamp key={i} x={x} z={z} glowTex={tex.glow} warm={twilight} />)}
    <SunBeams tex={tex} strength={beamPower} blue={night} />
    <DustMotes t={t} glowTex={tex.glow} warm={night ? 0.1 : golden ? 1.0 : 0.55} />
    {rain > 0 && t >= FLASHBACK_START_T && t < FLASHBACK_END_T && <RainMemory t={t} tex={tex} amt={rain} />}
    <FaceKey n={setupAt(t).shot} cam={cam} i={t >= 50.60 && t < 62.20 ? 2.75 : 2.0 + winOn * 0.5} c="#ffdca4" />
  </>;
};

const talkAt = (who: string, f: number) => {
  const m = MOUTH[Math.min(MOUTH.length - 1, Math.max(0, f))] ?? 0;
  const t = f / 30;
  return who === 'kid' ? m : (who === 'leo' && t >= 40.40 && t < 45.20 ? m * 0.7 : 0);
};

export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);
  const hook = hookPlaneAt(t);
  const office = officePlanesAt(t);
  const kadhirPeek = kadhirPocketPlanesAt(t);
  const passing = passingPlanesAt(t);
  const siragu = siraguPlanesAt(t);
  const swarm15 = swarm15At(t);
  const golden = goldenPlaneAt(t);
  const swarm120 = goldenSwarmAt(t);
  const bonk = bonkPlaneAt(t);
  const cry = fakeCryAt(t);
  const tp = posAt('dad', t);
  const kp = posAt('leo', t);
  const kpKid = posAt('kid', t);
  return <>
    {chars.map((c, i) => <Roblox key={i} c={{...c, talk: talkAt(c.who, f)}} />)}
    {/* Watchman cap + brass whistle lanyard (always), swinging cloth bag during departure */}
    {chars.filter((c) => c.who === 'dad').map((c, i) => (
      <WatchmanUniform key={`uni-${i}`} p={c.p} ry={c.ry}
        bagPos={t >= 50.60 && t < 52.80 ? [
          c.p[0] - Math.cos(c.ry) * 0.35 + Math.sin(c.ry) * 0.08,
          0.48 + Math.sin(t * 7) * 0.03,
          c.p[2] + Math.sin(c.ry) * 0.35 + Math.cos(c.ry) * 0.08,
        ] : undefined} />
    ))}
    {/* Maya's wristwatch band (0.5s impatient glance, before the plane lands) */}
    {t < 8.60 && chars.filter((c) => c.who === 'maya').map((c, i) => (
      <MayaWristwatch key={`mw-${i}`} p={c.p} ry={c.ry} />
    ))}
    {/* Office briefcase in husband's left hand + steel tiffin dabba + sticky yellow note (8.4..14.0) */}
    {t >= 8.40 && t < 14.00 && <OfficeBriefcase tex={tex} p={[0.86, 0.44, 2.28]} />}
    {t >= 8.40 && t < 14.00 && <SteelDabba tex={tex} p={[1.18, 0.11, 2.22]} />}
    {t >= 8.40 && t < 14.00 && <group position={[1.32, 0.62, 2.30]} rotation={[0, -0.12, 0.06]}>
      <mesh><boxGeometry args={[0.20, 0.15, 0.008]} />
        <meshStandardMaterial map={tex.note} roughness={0.78} /></mesh>
    </group>}
    {/* Warm paper-wrapped Parotta parcel in Kadhir's right hand during comedy_two */}
    {t >= 84.60 && t < 89.10 && chars.filter((c) => c.who === 'leo').map((c, i) => (
      <ParottaParcel key={`par-${i}`} tex={tex} p={c.p} ry={c.ry} />
    ))}
    {/* Pocket seam glint while hook / bonk / golden plane peeks or launches */}
    {(t < HOOK_LAUNCH_T || (t >= BONK_LAUNCH_T && t < BONK_HIT_T) || (t >= GOLDEN_LAUNCH_T && t < GOLDEN_LAUNCH_T + 0.9)) && (() => {
      const kidRy = chars.find((c) => c.who === 'kid')?.ry ?? 0;
      return <PocketSeamGlint p={[kpKid[0] + Math.sin(kidRy) * 0.17, 0.77, kpKid[2] + Math.cos(kidRy) * 0.17]} glowTex={tex.glow} t={t} />;
    })()}
    {/* Hook blue citizen paper plane + golden wake */}
    {hook.amt > 0.01 && <PaperPlane p={hook.p} ry={hook.ry} roll={hook.roll}
      scale={0.72} color="#dff2ff" emissive="#4eb5ff" ei={0.38 + hook.glow} edge />}
    {/* 2 office planes onto husband's shoulders */}
    {office.map((pl, i) => pl.amt > 0.01 && <PaperPlane key={`off-${i}`} p={pl.p} ry={pl.ry} roll={pl.roll}
      scale={0.72} color={i ? '#ffd6e6' : '#cbe6ff'} emissive={i ? '#ff7aa8' : '#58aef8'} ei={0.32} edge />)}
    {/* 3 planes peeking from Kadhir's yellow pocket right before 15-plane burst */}
    {kadhirPeek.map((pl, i) => pl.amt > 0.01 && <PaperPlane key={`kpk-${i}`} p={pl.p} ry={pl.ry} roll={pl.roll}
      scale={0.56} color={['#fff4d2', '#dff2ff', '#ffe2e2'][i]} emissive={['#ffc44d', '#6ec4ff', '#ff8c78'][i]} ei={0.28} edge />)}
    {/* 5 pastel neighbour planes gliding visibly past Stone-Heart Krishnan */}
    {passing.map((pl, i) => pl.amt > 0.01 && <PaperPlane key={`pass-${i}`} p={pl.p} ry={pl.ry} roll={pl.roll}
      scale={0.62} color={['#ffd9e8', '#dce0ff', '#fff0c8', '#cef2de'][i % 4]}
      emissive={['#ff8cb6', '#8d9aff', '#ffd068', '#68d49c'][i % 4]} ei={0.28} edge />)}
    {/* 2 glowing "siragu mulaikkum" planes drifting skyward in truth beat */}
    {siragu.map((pl, i) => pl.amt > 0.01 && <PaperPlane key={`sir-${i}`} p={pl.p} ry={pl.ry} roll={pl.roll}
      scale={0.74} color="#fff4cf" emissive="#ffc754" ei={0.85} edge />)}
    {/* 15-plane comic swarm onto Parotta Master */}
    {swarm15.map((pl, i) => pl.amt > 0.01 && <PaperPlane key={`sw15-${i}`} p={pl.p} ry={pl.ry} roll={pl.roll}
      scale={0.54} color={i % 3 === 0 ? '#ffe6ad' : '#e8f4ff'} emissive={i % 2 ? '#ffb85c' : '#7ec2ff'} ei={0.24} edge />)}
    {/* Luminous hero Golden Plane + glowing wake motes */}
    {golden.amt > 0.01 && <group>
      <PaperPlane p={golden.p} ry={golden.ry} roll={golden.roll}
        scale={0.88} color="#fff0b0" emissive="#ffbf39" ei={1.55} edge />
      <pointLight position={golden.p} intensity={1.35} distance={3.4} decay={1.8} color="#ffc654" />
      {Array.from({length: 10}, (_, i) => {
        const k = (i + 1) / 11;
        return <GlowMote key={i} glowTex={tex.glow}
          p={[golden.p[0] + k * 0.45, golden.p[1] - 0.08 + Math.sin(i * 1.7 + t * 3) * 0.07, golden.p[2] - k * 0.45]}
          r={0.22 * (1 - k * 0.5)} o={0.52 * (1 - k)} />;
      })}
    </group>}
    {/* 120 golden planes rising vertically in 3D vortex out of apartment windows into sky */}
    {swarm120.map((pl, i) => <PaperPlane key={`sw120-${i}`} p={pl.p} ry={pl.ry} roll={pl.roll}
      scale={i % 4 === 0 ? 0.80 : 0.58} color="#fff0b6" emissive="#ffbd3a" ei={i % 3 === 0 ? 1.45 : 0.95} edge />)}
    {t >= GOLDEN_HOUR_T && Array.from({length: 28}, (_, i) => {
      const a = i * 2.39996 + t * 0.5;
      const baseH = t >= 73.90 ? 3.2 : 5.2;
      return <GlowMote key={`aer-${i}`} glowTex={tex.glow}
        p={[tp[0] + Math.cos(a) * (2.0 + (i % 6) * 1.3), baseH + (i % 7) * 0.65, tp[2] + Math.sin(a) * (1.6 + (i % 5) * 0.9)]}
        r={0.38} o={0.45} />;
    })}
    {/* Comic nose-bonk plane (crisp coral-orange silhouette against face) */}
    {bonk.amt > 0.01 && <PaperPlane p={bonk.p} ry={bonk.ry} roll={bonk.roll}
      scale={0.60} color="#ff8566" emissive="#ff4f2e" ei={0.42} edge />}
    {/* Fake-cry pffft wispy gray pocket smoke */}
    {cry > 0.01 && <FakeCryPuff t={t} amt={cry} />}
  </>;
};
