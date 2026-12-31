// 20_kaasu_sellaadha_kadai — "Kaasu Sellaadha Kadai!" (360-deg Open-Horizon Sunset World + Midnight Tea Shop Nair).
// Video 19 360-deg horizon + Video 18 Minecraft-shader warm raking sun, SunBeams, DustMotes & PBR textures + Video 14 TeaStall props.
// HOOK RULE: ALL React hooks MUST execute at top of SetBefore/SetAfter BEFORE any conditional return.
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
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 2.0, c = '#ffe0aa'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.52);
  return <pointLight position={[s.x + d.x * 1.35, s.y + 0.68, s.z + d.z * 1.35]} intensity={i} distance={5.6} decay={1.6} color={c} />;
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
  const R = seeded(201);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#333842'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6400; i++) { const v = Math.round(44 + R() * 54); g.fillStyle = `rgb(${v},${v + 2},${v + 6})`; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); }
    for (let i = 0; i < 24; i++) { g.strokeStyle = 'rgba(20,24,30,0.36)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(R() * w, R() * h); g.lineTo(R() * w, R() * h); g.stroke(); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const v = Math.round(72 + R() * 88); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 2, 2); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#929292'; g.fillRect(0, 0, w, h); for (let i = 0; i < 36; i++) { const v = Math.round(52 + R() * 110); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(R() * w, R() * h, 18 + R() * 34, 12 + R() * 24, R() * 3, 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function tileMaps(hex = '#c88760', grout = '#6b4532'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(203);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = grout; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.10); g.fillRect(x * 64 + 3, y * 64 + 3, 58, 58);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#4a4a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#b4b4b4'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) g.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#a0a0a0'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = Math.round(115 + R() * 65); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); } });
  return [map, bump, rough];
}
function plasterMaps(hex = '#e5d1ab'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(207);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.08); g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 4); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const v = Math.round(98 + R() * 64); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b6b6b6'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function woodMaps(hex = '#7a522e'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(209);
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
function paintSkyDome(): HTMLCanvasElement {
  const R = seeded(215);
  return canvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#1f3764');
    gr.addColorStop(0.28, '#4e6392');
    gr.addColorStop(0.46, '#dd835e');
    gr.addColorStop(0.54, '#ffd484');
    gr.addColorStop(0.62, '#c89b6d');
    gr.addColorStop(1.00, '#4c564a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 42; i++) {
      const cx = R() * w, cy = h * (0.28 + R() * 0.22);
      g.fillStyle = `rgba(255, 224, 178, ${0.14 + R() * 0.16})`;
      g.beginPath(); g.ellipse(cx, cy, 42 + R() * 88, 7 + R() * 14, 0, 0, 7); g.fill();
    }
  });
}
function paintGlow(): HTMLCanvasElement {
  return canvas(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 1, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,244,210,1)'); gr.addColorStop(0.35, 'rgba(255,204,110,0.45)'); gr.addColorStop(1, 'rgba(255,180,80,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  });
}
function paintSign(t1: string, t2: string): HTMLCanvasElement {
  return canvas(1024, 340, (g, w, h) => {
    g.fillStyle = '#7b2920'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f8dfaa'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36);
    g.fillStyle = '#fff5d8'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 60px "Noto Sans Tamil","Montserrat",sans-serif'; g.fillText(t1, w / 2, h * 0.36, w - 96);
    g.fillStyle = '#ffd178'; g.font = 'bold 34px "Montserrat",sans-serif'; g.fillText(t2, w / 2, h * 0.72, w - 96);
  });
}
function paintAwning(): HTMLCanvasElement {
  return canvas(256, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 === 0 ? '#a8362a' : '#f4e6cc'; g.fillRect(i * (w / 8), 0, w / 8, h); }
  });
}
function paintPaper(): HTMLCanvasElement {
  return canvas(256, 180, (g, w, h) => {
    g.fillStyle = '#e7dfd0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2d2926'; g.font = 'bold 26px "Noto Sans Tamil","Montserrat",sans-serif';
    g.fillText('தினசரி செய்தி', 20, 38);
    g.fillStyle = '#524b46';
    for (let y = 58; y < 160; y += 18) g.fillRect(20, y, 210 - (y % 40), 7);
  });
}
function paintNairPhoto(): HTMLCanvasElement {
  return canvas(280, 340, (g, w, h) => {
    g.fillStyle = '#dfc396'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 12, 0, h - 12);
    gr.addColorStop(0, '#725c7a'); gr.addColorStop(0.55, '#e8a86d'); gr.addColorStop(1, '#9c6e46');
    g.fillStyle = gr; g.fillRect(12, 12, w - 24, h - 24);
    // Warm shop light glow on right side
    const gl = g.createRadialGradient(w * 0.80, h * 0.42, 8, w * 0.80, h * 0.42, 95);
    gl.addColorStop(0, 'rgba(255,228,150,0.9)'); gl.addColorStop(1, 'rgba(255,228,150,0)');
    g.fillStyle = gl; g.fillRect(12, 12, w - 24, h - 24);
    // Little young boy looking yearningly at tea cup on counter
    g.fillStyle = '#221712'; g.beginPath(); g.arc(w * 0.42, h * 0.40, 26, 0, 7); g.fill(); // hair
    g.fillStyle = '#9a6444'; g.beginPath(); g.arc(w * 0.42, h * 0.44, 22, 0, 7); g.fill(); // face
    g.fillStyle = '#1b120e'; g.beginPath(); g.arc(w * 0.36, h * 0.43, 3.2, 0, 7); g.arc(w * 0.48, h * 0.43, 3.2, 0, 7); g.fill(); // eyes
    g.fillStyle = '#92d2f6'; g.beginPath(); g.arc(w * 0.35, h * 0.48, 3.2, 0, 7); g.fill(); // tear glint
    g.fillStyle = '#c8d6e4'; g.fillRect(w * 0.42 - 20, h * 0.52, 40, 56); // ragged shirt
    g.fillStyle = '#384664'; g.fillRect(w * 0.42 - 18, h * 0.69, 36, 32); // shorts
    g.fillStyle = '#5c3c22'; g.fillRect(w * 0.66, h * 0.62, 72, 12); // counter edge
    g.fillStyle = '#fff3d2'; g.fillRect(w * 0.76, h * 0.54, 16, 16); // small steaming glass
    g.fillStyle = '#3d2412'; g.font = 'bold 18px "Montserrat",sans-serif'; g.textAlign = 'center';
    g.fillText('OLD MEMORY', w / 2, h - 22);
  });
}

type TexSet = {
  asphalt: Pb; kerb: Pb; plaza: Pb; plaster: Pb; plaster2: Pb; plaster3: Pb; wood: Pb; brick: Pb;
  sky: THREE.CanvasTexture; glow: THREE.CanvasTexture; signTea: THREE.CanvasTexture;
  awning: THREE.CanvasTexture; paper: THREE.CanvasTexture; photo: THREE.CanvasTexture;
};
function makeAllTex(): TexSet {
  return {
    asphalt: pbrOf(asphaltMaps(), 28, 3),
    kerb: pbrOf(tileMaps('#c7835f', '#724936'), 36, 2),
    plaza: pbrOf(tileMaps('#edd4ad', '#b59368'), 20, 8),
    plaster: pbrOf(plasterMaps('#e8d4b2'), 2, 2),
    plaster2: pbrOf(plasterMaps('#d6c6d8'), 2, 2),
    plaster3: pbrOf(plasterMaps('#c7ded6'), 2, 2),
    wood: pbrOf(woodMaps('#7b522e'), 2, 2),
    brick: pbrOf(tileMaps('#9d4c3b', '#56322b'), 5, 2),
    sky: tex(paintSkyDome(), 1, 1, true),
    glow: tex(paintGlow(), 1, 1, true),
    signTea: tex(paintSign('டீ கடை • காசு செல்லாது!', 'WORK OR STORY = FREE HOT VADA')),
    awning: tex(paintAwning(), 4, 1),
    paper: tex(paintPaper(), 1, 1),
    photo: tex(paintNairPhoto(), 1, 1),
  };
}
const Mat: React.FC<{p: Pb; c?: string; r?: number; m?: number; b?: number; o?: number}> =
  ({p, c = '#ffffff', r = 0.78, m = 0.04, b = 0.05, o = 1}) => (
    <meshStandardMaterial map={p.map} bumpMap={p.bump} roughnessMap={p.rough} bumpScale={b}
      roughness={r} metalness={m} color={c} transparent={o < 1} opacity={o} />);

// ---------------------------------------------------------------- 360-DEG OPEN HORIZON WORLD
const PALM_RING: [number, number, number, number][] = Array.from({length: 26}, (_, i) => {
  const a = (i / 26) * Math.PI * 2;
  const rad = 28 + (i % 4) * 9;
  return [Math.cos(a) * rad, Math.sin(a) * rad, 4.4 + (i % 3) * 1.1, a];
});
const SKYLINE_RING: [number, number, number, number, number][] = Array.from({length: 30}, (_, i) => {
  const a = (i / 30) * Math.PI * 2 + 0.09;
  const rad = 36 + (i % 3) * 10;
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
    {/* Sunset Horizon Sun & Volumetric Corona */}
    <group position={[-66, 7.2, -38]}>
      <mesh><sphereGeometry args={[4.2, 24, 18]} /><meshBasicMaterial color="#fff3b8" /></mesh>
      <mesh><planeGeometry args={[28, 28]} />
        <meshBasicMaterial map={tex.glow} color="#ffb955" transparent opacity={0.62}
          blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </group>
    {/* Continuous 200m ground plane extending to the horizon */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#7b6f56" roughness={0.95} />
    </mesh>
    {/* Sunlit asphalt street */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
      <planeGeometry args={[180, 5.2]} />
      <Mat p={tex.asphalt} c="#c8cdd4" r={0.54} m={0.12} b={0.08} />
    </mesh>
    {Array.from({length: 26}, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-42 + i * 3.4, 0.007, 0]}>
        <planeGeometry args={[1.3, 0.11]} /><meshStandardMaterial color="#efdca8" roughness={0.75} />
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
        <coneGeometry args={[w * 0.65, h, 7]} /><meshStandardMaterial color={i % 2 ? '#6e5e76' : '#7b636b'} roughness={0.95} />
      </mesh>
    ))}
    {SKYLINE_RING.map(([x, z, h, w, ry], i) => (
      <group key={`sb-${i}`} position={[x, 0, z]} rotation={[0, ry, 0]}>
        <mesh position={[0, h / 2, 0]}><boxGeometry args={[w, h, 3.2]} />
          <Mat p={[tex.plaster, tex.plaster2, tex.plaster3][i % 3]} r={0.85} b={0.05} /></mesh>
        <mesh position={[0, h + 0.25, 0]}><boxGeometry args={[w + 0.3, 0.45, 3.4]} />
          <meshStandardMaterial color="#b96d54" roughness={0.75} /></mesh>
      </group>
    ))}
    {PALM_RING.map(([x, z, h, a], i) => (
      <group key={`pm-${i}`} position={[x, 0, z]} rotation={[0, a, 0]}>
        <mesh position={[0, h / 2, 0]} rotation={[0.08, 0, 0]}>
          <cylinderGeometry args={[0.10, 0.16, h, 7]} /><meshStandardMaterial color="#5c422c" roughness={0.9} />
        </mesh>
        {[0, 1, 2, 3, 4].map((fi) => (
          <mesh key={fi} position={[Math.cos(fi * 1.25) * 0.7, h + 0.1, Math.sin(fi * 1.25) * 0.7]} rotation={[0.45, fi * 1.25, 0]}>
            <boxGeometry args={[0.35, 0.05, 1.5]} /><meshStandardMaterial color="#3c6632" roughness={0.85} />
          </mesh>
        ))}
      </group>
    ))}
  </group>;
}

// ---------------------------------------------------------------- Video 18 Minecraft-Shader Sunbeams, DustMotes & Lamps
const SUNBEAMS: [number, number, number, number, number, number][] = [
  [-9, 3.4, -2.5, 0.16, 0.52, -0.10],
  [-3.2, 3.2, -4.2, 0.12, 0.56, -0.12],
  [2.6, 3.5, -3.5, 0.18, 0.54, -0.08],
  [8.4, 3.2, -1.8, 0.14, 0.56, -0.10],
];
const SunBeams: React.FC<{tex: TexSet; strength: number}> = ({tex, strength}) => (
  <group>
    {SUNBEAMS.map((b, i) => (
      <mesh key={i} position={[b[0], b[1], b[2]]} rotation={[b[3], b[4], b[5]]}>
        <planeGeometry args={[2.2, 8.2]} />
        <meshBasicMaterial map={tex.glow} color="#ffc978" transparent opacity={0.075 * strength}
          blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    ))}
  </group>
);
const DustMotes: React.FC<{t: number; glowTex: THREE.CanvasTexture}> = ({t, glowTex}) => (
  <group>
    {Array.from({length: 68}, (_, i) => {
      const x = -11 + (i * 1.63) % 22 + Math.sin(t * 0.28 + i * 1.7) * 0.40;
      const y = 0.45 + (i * 0.31) % 3.8 + Math.sin(t * 0.45 + i * 2.1) * 0.18;
      const z = -7.5 + (i * 0.77) % 8.5 + Math.cos(t * 0.24 + i) * 0.22;
      return <mesh key={i} position={[x, y, z]}>
        <planeGeometry args={[0.055, 0.055]} />
        <meshBasicMaterial map={glowTex} color="#ffd97a" transparent
          opacity={0.22 + 0.18 * Math.sin(t * 1.2 + i * 0.7)}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>;
    })}
  </group>
);

// ---------------------------------------------------------------- Midnight Tea Shop Open-Front Stall (clean golden-hour adaptation)
const NairTeaStall: React.FC<{tex: TexSet; t: number}> = ({tex, t}) => (
  <group position={[0, 0, -6.80]}>
    {/* concrete stall pad */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.4]} receiveShadow>
      <planeGeometry args={[6.4, 3.8]} /><Mat p={tex.plaza} c="#d9b489" r={0.62} b={0.04} />
    </mesh>
    {/* back & side plaster/brick walls raised cleanly so 2.58m awning clears all head rays! */}
    <mesh position={[0, 1.80, -1.75]} castShadow receiveShadow><boxGeometry args={[5.6, 3.6, 0.22]} />
      <Mat p={tex.brick} r={0.84} b={0.05} /></mesh>
    {[-2.70, 2.70].map((x, i) => <mesh key={i} position={[x, 1.80, -0.25]} castShadow receiveShadow>
      <boxGeometry args={[0.20, 3.6, 3.2]} /><Mat p={tex.plaster} r={0.82} b={0.05} /></mesh>)}
    <mesh position={[0, 3.66, -0.25]} castShadow><boxGeometry args={[5.8, 0.18, 3.4]} />
      <Mat p={tex.wood} r={0.75} /></mesh>
    {/* High striped front awning (y=2.66) + crisp Tamil signboard (y=3.20) */}
    <mesh position={[0, 3.20, 1.50]}><planeGeometry args={[3.9, 0.92]} />
      <meshStandardMaterial map={tex.signTea} roughness={0.68} /></mesh>
    <mesh position={[0, 2.66, 1.72]} rotation={[0.18, 0, 0]}>
      <boxGeometry args={[5.7, 0.05, 0.86]} /><meshStandardMaterial map={tex.awning} roughness={0.88} side={THREE.DoubleSide} />
    </mesh>
    {/* swaying hanging brass lantern mounted on east side post (clear of Nair face & Tamil sign!) */}
    <group position={[2.32, 3.42, 1.62]} rotation={[0, 0, Math.sin(t * 0.95) * 0.04]}>
      <mesh position={[0, -0.24, 0]}><cylinderGeometry args={[0.012, 0.012, 0.48, 6]} /><meshStandardMaterial color="#2a2a2a" /></mesh>
      <mesh position={[0, -0.52, 0]}><coneGeometry args={[0.14, 0.08, 8]} /><meshStandardMaterial color="#2c333a" metalness={0.75} /></mesh>
      <mesh position={[0, -0.62, 0]}><cylinderGeometry args={[0.075, 0.065, 0.16, 10]} />
        <meshStandardMaterial color="#ffca7a" emissive="#ffa83d" emissiveIntensity={1.4} transparent opacity={0.92} /></mesh>
      <mesh position={[0, -0.62, 0.04]}><planeGeometry args={[0.56, 0.56]} />
        <meshBasicMaterial map={tex.glow} color="#ffca7a" transparent opacity={0.44} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
    {/* Low 0.92m marble-topped tea counter (keeps Nair chest, thundu towel & arms unobstructed) */}
    <mesh position={[0, 0.44, 1.35]} castShadow receiveShadow><boxGeometry args={[4.8, 0.88, 0.62]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    <mesh position={[0, 0.90, 1.35]} castShadow receiveShadow><boxGeometry args={[4.95, 0.06, 0.72]} />
      <meshStandardMaterial color="#e0dbd4" roughness={0.28} metalness={0.12} /></mesh>
    {/* Brass boiler + steam plumes (counter right x=1.45) */}
    <group position={[1.45, 0.93, 1.34]}>
      <mesh position={[0, 0.24, 0]} castShadow><cylinderGeometry args={[0.24, 0.26, 0.46, 18]} />
        <meshStandardMaterial color="#b48f4e" metalness={0.85} roughness={0.32} /></mesh>
      <mesh position={[0, 0.52, 0]}><cylinderGeometry args={[0.15, 0.22, 0.12, 18]} />
        <meshStandardMaterial color="#a68144" metalness={0.85} roughness={0.34} /></mesh>
      {Array.from({length: 7}, (_, i) => {
        const ph = (t * 0.42 + i * 0.14) % 1;
        return <mesh key={i} position={[Math.sin(t * 1.4 + i) * 0.04, 0.64 + ph * 0.52, 0]}>
          <sphereGeometry args={[0.035 + ph * 0.06, 8, 6]} />
          <meshBasicMaterial color="#eef6ff" transparent opacity={(1 - ph) * 0.16} depthWrite={false} />
        </mesh>;
      })}
    </group>
    {/* Row of tea glasses & hot crispy golden vada tray */}
    {[0.88, 1.06, 1.24].map((gx, i) => (
      <mesh key={i} position={[gx, 0.99, 1.44]}>
        <cylinderGeometry args={[0.048, 0.040, 0.12, 12]} />
        <meshStandardMaterial color="#b86b20" emissive="#6d3408" emissiveIntensity={0.25} roughness={0.2} />
      </mesh>
    ))}
    <mesh position={[0.45, 0.945, 1.42]}><cylinderGeometry args={[0.32, 0.30, 0.03, 18]} />
      <meshStandardMaterial color="#c8cdd4" metalness={0.82} roughness={0.26} /></mesh>
    {[[-0.14, 0], [0.06, 0.05], [-0.04, -0.10], [0.14, -0.06]].map(([vx, vz], i) => (
      <mesh key={i} position={[0.45 + vx, 0.985, 1.42 + vz]} rotation={[Math.PI / 2, 0, i]}>
        <torusGeometry args={[0.075, 0.03, 8, 14]} /><meshStandardMaterial color="#d88628" roughness={0.62} />
      </mesh>
    ))}
    {/* Framed childhood memory photo on left counter shelf */}
    <group position={[-1.72, 1.22, 1.25]} rotation={[0, 0.14, 0]}>
      <mesh castShadow><boxGeometry args={[0.44, 0.52, 0.04]} /><Mat p={tex.wood} c="#5a381e" r={0.65} /></mesh>
      <mesh position={[0, 0, 0.025]}><planeGeometry args={[0.36, 0.44]} /><meshStandardMaterial map={tex.photo} roughness={0.7} /></mesh>
    </group>
  </group>
);

// ---------------------------------------------------------------- Perpendicular Wooden Bench in front of Tea Stall (seat top y=0.36)
const PlazaBench: React.FC<{tex: TexSet}> = ({tex}) => (
  <group position={[-2.25, 0, -3.35]} rotation={[0, Math.PI / 2, 0]}>
    <mesh position={[0, 0.33, 0]} castShadow receiveShadow><boxGeometry args={[1.85, 0.06, 0.56]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    <mesh position={[0, 0.62, -0.25]} castShadow><boxGeometry args={[1.85, 0.32, 0.06]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    {[-0.78, 0.78].map((lx, i) => <mesh key={i} position={[lx, 0.16, 0]} castShadow>
      <boxGeometry args={[0.09, 0.32, 0.48]} /><meshStandardMaterial color="#2b313a" metalness={0.6} roughness={0.5} />
    </mesh>)}
  </group>
);

// ---------------------------------------------------------------- SetBefore / SetAfter
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  return <>
    <hemisphereLight intensity={0.76} color="#b9c9f5" groundColor="#6a4d38" />
    {/* Low oblique raking golden side sun for sculptural shadows */}
    <directionalLight position={[16, 6.2, 5.2]} intensity={2.35} color="#ffbe6b" castShadow />
    <directionalLight position={[-12, 3.5, -5]} intensity={0.95} color="#ffcf90" />
    <HorizonWorld tex={tex} />
    <NairTeaStall tex={tex} t={t} />
    <PlazaBench tex={tex} />
    {/* Warm glowing outer streetlamps clear of camera corridor */}
    {([-9.5, -4.5, 4.5, 9.5]).map((x, i) => (
      <group key={i} position={[x, 0, 3.45]}>
        <mesh position={[0, 1.85, 0]} castShadow><cylinderGeometry args={[0.06, 0.09, 3.7, 10]} />
          <meshStandardMaterial color="#2e3540" metalness={0.7} roughness={0.45} /></mesh>
        <mesh position={[0, 3.75, 0]}><sphereGeometry args={[0.18, 12, 10]} />
          <meshStandardMaterial color="#ffe4a4" emissive="#ffb040" emissiveIntensity={1.5} /></mesh>
        <pointLight position={[0, 3.55, 0]} intensity={1.8} distance={7.5} decay={1.7} color="#ffc46a" />
      </group>
    ))}
    <SunBeams tex={tex} strength={1.05} />
    <DustMotes t={t} glowTex={tex.glow} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={2.05} c="#ffe0aa" />
  </>;
};

const talkAt = (who: string, f: number) => {
  const m = MOUTH[Math.min(MOUTH.length - 1, Math.max(0, f))] ?? 0;
  return who === 'nair' && f >= 1017 && f < 1120 ? m * 0.55 : 0;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);
  const cashSlide = Math.max(0, Math.min(1, (t - 1.35) / 0.85));
  const arjunWalk = Math.max(0, Math.min(1, (t - 25.30) / 5.50));
  const vadaOut = Math.max(0, Math.min(1, (t - 49.30) / 1.30));
  const sweepPhase = Math.sin(Math.max(0, Math.min(1, (t - 54.70) / 1.55)) * Math.PI);
  const kadhirSweepX = 0.75 + (-0.55 - 0.75) * sweepPhase;
  const dustPuffAmt = t >= 17.92 && t < 18.85 ? Math.max(0, 1 - (t - 17.92) / 0.90) : 0;
  return <>
    {chars.map((c, i) => <Roblox key={i} c={{...c, talk: talkAt(c.who, f)}} />)}
    {/* 0-3.79s: Crisp green Rs 50 note offered & flicked off counter */}
    {t < 3.79 && <mesh position={[-0.22 - cashSlide * 0.12, 0.945 + cashSlide * 0.14, -5.32 + cashSlide * 0.65]}
      rotation={[-Math.PI / 2 + cashSlide * 0.5, 0.12 + cashSlide * 0.8, 0]}>
      <boxGeometry args={[0.24, 0.12, 0.008]} /><meshStandardMaterial color="#3c9e52" roughness={0.65} />
    </mesh>}
    {/* 3.79-14.30s: Large V-folded two-handed broadsheet held below chin facing Krishnan reading eyes */}
    {t >= 3.79 && t < 14.30 && (() => {
      const k = chars.find((c) => c.who === 'kid');
      if (!k) return null;
      const distFwd = 0.42;
      const px = k.p[0] + Math.sin(k.ry) * distFwd;
      const pz = k.p[2] + Math.cos(k.ry) * distFwd;
      return <group position={[px, 0.80, pz]} rotation={[0.48, k.ry, 0]}>
        <mesh position={[-0.17, 0, 0.02]} rotation={[0, -0.25, 0]}>
          <boxGeometry args={[0.36, 0.42, 0.010]} /><meshStandardMaterial map={tex.paper} roughness={0.85} />
        </mesh>
        <mesh position={[0.17, 0, 0.02]} rotation={[0, 0.25, 0]}>
          <boxGeometry args={[0.36, 0.42, 0.010]} /><meshStandardMaterial map={tex.paper} roughness={0.85} />
        </mesh>
      </group>;
    })()}
    {/* 14.30-18.02s: Visible pale dust speck on perpendicular bench plank before Kadhir flicks it */}
    {t >= 14.30 && t < 18.02 && <group position={[-2.08, 0.366, -3.25]}>
      <mesh><dodecahedronGeometry args={[0.028, 0]} /><meshStandardMaterial color="#d2c3a4" roughness={0.95} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]}>
        <ringGeometry args={[0.038, 0.055, 16]} /><meshBasicMaterial color="#e8dbc0" transparent opacity={0.48} />
      </mesh>
    </group>}
    {/* 17.92-18.85s: Tiny bright dust puff rising off bench as Kadhir brushes/flicks it away */}
    {dustPuffAmt > 0.02 && <group position={[-2.08 - (1 - dustPuffAmt) * 0.22, 0.42 + (1 - dustPuffAmt) * 0.28, -3.25]}>
      {[[-0.04, 0, 0.02], [0.05, 0.04, -0.02], [0, -0.03, 0.04], [-0.02, 0.06, -0.03]].map(([dx, dy, dz], i) => (
        <mesh key={i} position={[dx, dy, dz]}>
          <sphereGeometry args={[0.028 * dustPuffAmt + 0.012, 8, 6]} />
          <meshBasicMaterial color="#f4ecd8" transparent opacity={0.65 * dustPuffAmt} depthWrite={false} />
        </mesh>
      ))}
    </group>}
    {/* 18.45-25.10s: Giant silver plate + single tiny half-biscuit */}
    {t >= 18.45 && t < 25.10 && (() => {
      const k = chars.find((c) => c.who === 'leo');
      if (!k) return null;
      return <group position={[k.p[0] + 0.06, 0.66 - (t > 22.65 ? 0.22 : 0), k.p[2] + 0.32]}>
        <mesh><cylinderGeometry args={[0.22, 0.18, 0.024, 18]} /><meshStandardMaterial color="#dce2ea" metalness={0.85} roughness={0.22} /></mesh>
        {t >= 22.50 && <mesh position={[0, 0.024, 0]}><cylinderGeometry args={[0.045, 0.045, 0.016, 10, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#d29c56" roughness={0.75} /></mesh>}
      </group>;
    })()}
    {/* 25.10-34.50s: Shiny Rs 10 coin held timidly by Arjun */}
    {t >= 25.10 && t < 34.50 && <mesh position={[
      -5.10 + arjunWalk * 3.65, 0.62, -4.25 - arjunWalk * 0.12,
    ]} rotation={[Math.PI / 2, 0, t * 2.5]}>
      <cylinderGeometry args={[0.055, 0.055, 0.016, 16]} /><meshStandardMaterial color="#f5cf58" metalness={0.82} roughness={0.25} />
    </mesh>}
    {/* 38.90-43.80s: Warm moody lantern focus over Young Annachi flashback */}
    {t >= 38.90 && t < 43.80 && <pointLight position={[-0.35, 1.85, -4.90]} intensity={1.8} distance={5.5} decay={1.7} color="#ffc978" />}
    {/* 49.15-64.75s: Heaped hot golden vada plate carried warmly by beaming Arjun */}
    {t >= 49.15 && <group position={[-1.92 + vadaOut * 0.68, 0.64, -3.35 - vadaOut * 0.90]}>
      <mesh><cylinderGeometry args={[0.20, 0.16, 0.024, 18]} /><meshStandardMaterial color="#e0e6ec" metalness={0.82} roughness={0.22} /></mesh>
      {[[-0.06, 0.02], [0.07, 0.02], [0, -0.06], [0, 0.07]].map(([vx, vz], i) => (
        <mesh key={i} position={[vx, 0.032 + (i === 3 ? 0.03 : 0), vz]} rotation={[Math.PI / 2, 0, i]}>
          <torusGeometry args={[0.052, 0.022, 8, 12]} /><meshStandardMaterial color="#e08c28" roughness={0.60} />
        </mesh>
      ))}
    </group>}
    {/* 54.65-56.30s: Kadhir sweeping courtyard sparkling clean with broom */}
    {t >= 54.65 && t < 56.30 && <group position={[kadhirSweepX + 0.16, 0.44, -3.72]} rotation={[0.24, 0, Math.sin(t * 12) * 0.35]}>
      <mesh position={[0, 0.42, 0]}><cylinderGeometry args={[0.022, 0.022, 1.05, 8]} /><meshStandardMaterial color="#7a522c" roughness={0.85} /></mesh>
      <mesh position={[0, -0.14, 0]}><coneGeometry args={[0.16, 0.32, 10]} /><meshStandardMaterial color="#d2ab58" roughness={0.92} /></mesh>
    </group>}
  </>;
};
