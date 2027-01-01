// 23_nillu_white_voice — Colorful 360-deg Academy Town + Hero Marble Statue + Night Bedroom + Dusk Sakthi Stores + Packed Voice Arts Classroom.
// HOOK RULE: ALL React hooks MUST execute at the top of SetBefore/SetAfter BEFORE any conditional return.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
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
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 1.65, c = '#fff2d6'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.45);
  return <pointLight position={[s.x + d.x * 1.45, s.y + 0.72, s.z + d.z * 1.45]} intensity={i} distance={6.4} decay={1.55} color={c} />;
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

function cobbleMaps(hex = '#9ea6b4', grout = '#5e6572'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(401);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = grout; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.14);
      g.fillRect(x * 64 + (y % 2 ? 12 : 3), y * 64 + 3, 56, 56);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#484848'; g.fillRect(0, 0, w, h); g.fillStyle = '#bcbcbc'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) g.fillRect(x * 32 + 2, y * 32 + 2, 27, 27); });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#a8a8a8'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function plasterMaps(hex = '#f2e4ca'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(405);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3600; i++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.08); g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 4); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { const v = Math.round(98 + R() * 58); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#bebebe'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function woodMaps(hex = '#8a5d34'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(409);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) {
      const y = p * 86; g.fillStyle = shade(hex, (R() - 0.5) * 0.12); g.fillRect(0, y, w, 84);
      g.fillStyle = shade(hex, -0.22); g.fillRect(0, y + 83, w, 3);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#828282'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = '#9e9e9e'; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#a2a2a2'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function paintSkyDay(): HTMLCanvasElement {
  return canvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#3678cf'); gr.addColorStop(0.36, '#76b5f0'); gr.addColorStop(0.50, '#ffe6b8'); gr.addColorStop(1.00, '#8ba075');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // Soft crisp bright morning clouds
    g.fillStyle = 'rgba(255,255,255,0.68)';
    for (const [cx, cy, rw, rh] of [[180, 120, 90, 26], [520, 95, 110, 30], [820, 130, 85, 24]]) {
      g.beginPath(); g.ellipse(cx, cy, rw, rh, 0, 0, 7); g.fill();
    }
  });
}

function paintSign(bg: string, border: string, title: string, sub?: string): THREE.CanvasTexture {
  return tex(canvas(512, 160, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#ffffff'; g.font = 'bold 42px "Noto Sans Tamil Bold", "Noto Sans Tamil", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(title, w / 2, sub ? h * 0.38 : h / 2);
    if (sub) {
      g.fillStyle = border; g.font = 'bold 26px sans-serif';
      g.fillText(sub, w / 2, h * 0.72);
    }
  }));
}

function paintChalkboard(): THREE.CanvasTexture {
  return tex(canvas(768, 384, (g, w, h) => {
    g.fillStyle = '#1f4430'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#784c28'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
    g.fillStyle = '#f8f6ec'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center';
    g.fillText('VOICE POWERS', w / 2, 74);
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(110, 96); g.lineTo(w - 110, 96); g.stroke();
    const cols: [string, string, number][] = [['#ff5436', 'RED = FIRE', 165], ['#32c2ff', 'BLUE = WIND', 384], ['#ffd23f', 'GOLD = MEND', 603]];
    for (const [col, txt, cx] of cols) {
      g.fillStyle = col; g.beginPath(); g.arc(cx, 195, 38, 0, 7); g.fill();
      g.fillStyle = '#f4f4ea'; g.font = 'bold 24px sans-serif'; g.fillText(txt, cx, 272);
    }
    g.fillStyle = '#e8ecf2'; g.font = 'bold 24px sans-serif';
    g.fillText('WHITE = LEGEND ONLY (??? )', w / 2, 336);
  }));
}

function paintPortrait(): THREE.CanvasTexture {
  return tex(canvas(256, 320, (g, w, h) => {
    g.fillStyle = '#18243c'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#e6b83c'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#dce4f0'; g.beginPath(); g.arc(w / 2, 115, 42, 0, 7); g.fill();
    g.fillRect(w / 2 - 48, 162, 96, 84);
    g.fillStyle = '#fff9d6'; g.beginPath(); g.arc(w / 2 - 14, 110, 7, 0, 7); g.arc(w / 2 + 14, 110, 7, 0, 7); g.fill();
    g.fillStyle = '#ffd65a'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('THE FIRST', w / 2, 286);
  }));
}

function paintGlow(): THREE.CanvasTexture {
  return tex(canvas(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    gr.addColorStop(0.0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,245,215,0.6)'); gr.addColorStop(1.0, 'rgba(255,210,140,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }));
}

type TexSet = {
  sky: THREE.CanvasTexture; cobble: Pb; plasterWarm: Pb; plasterBlue: Pb; plasterPink: Pb; wood: Pb;
  signAcademy: THREE.CanvasTexture; signStatue: THREE.CanvasTexture; signShop: THREE.CanvasTexture;
  signDanger: THREE.CanvasTexture; chalkboard: THREE.CanvasTexture; portrait: THREE.CanvasTexture; glow: THREE.CanvasTexture;
};

function makeAllTex(): TexSet {
  return {
    sky: tex(paintSkyDay()),
    cobble: pbrOf(cobbleMaps('#b2bac7', '#6a7280'), 22, 22),
    plasterWarm: pbrOf(plasterMaps('#f5e4c4'), 2, 2),
    plasterBlue: pbrOf(plasterMaps('#d6e8f8'), 2, 2),
    plasterPink: pbrOf(plasterMaps('#f7d8d2'), 2, 2),
    wood: pbrOf(woodMaps('#855832'), 2, 1),
    signAcademy: paintSign('#1c3058', '#f2c14e', 'ஆரா அகாடமி', 'AURA VOICE ACADEMY'),
    signStatue: paintSign('#222732', '#e8e2d0', 'முதல் குரல்', 'THE FIRST VOICE'),
    signShop: paintSign('#224d36', '#ffd25a', 'சக்தி ஸ்டோர்ஸ்', 'SAKTHI STORES'),
    signDanger: paintSign('#94231e', '#ffd440', 'கட்டிட வேலை', 'HEAVY IRON SIGN'),
    chalkboard: paintChalkboard(),
    portrait: paintPortrait(),
    glow: paintGlow(),
  };
}

const Mat: React.FC<{p: Pb; c?: string; r?: number; b?: number}> = ({p, c = '#ffffff', r = 0.84, b = 0.04}) =>
  <meshStandardMaterial map={p.map} bumpMap={p.bump} bumpScale={b} roughnessMap={p.rough} roughness={r} color={c} />;

// Colorful town skyline + trees surrounding 360-deg plaza
const TOWN_RING: [number, number, number, number, number][] = [
  [-17, -14, 7.2, 5.4, 0.25], [17, -14, 7.0, 5.2, -0.25],
  [-21, -2, 6.2, 4.8, 1.45], [-20, 10, 6.6, 5.0, 1.75],
  [-14, 18, 6.0, 4.8, 2.75], [0, 20, 6.8, 5.4, 3.12], [14, 18, 6.2, 5.0, -2.75],
  [21, 9, 6.4, 4.8, -1.75], [20, -3, 6.0, 4.8, -1.45],
];
const TREE_RING: [number, number, string][] = [
  [-9.5, -6.5, '#ff6d78'], [9.5, -6.5, '#d67eff'], [-11.5, 4.5, '#3fa84a'], [11.5, 4.5, '#ff9848'],
  [-5.5, 9.5, '#46b450'], [5.5, 9.5, '#e678ff'],
];

// ---------------------------------------------------------------- SetBefore: All 4 Film Sets
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const zone = t < 23.60 || t >= 85.00 ? 'courtyard' : t < 38.85 ? 'bedroom' : t < 55.00 ? 'alley' : 'classroom';

  return <>
    <hemisphereLight intensity={zone === 'bedroom' ? 0.45 : zone === 'alley' ? 0.62 : 1.12}
      color={zone === 'alley' ? '#8ea8d8' : zone === 'bedroom' ? '#ffd9a8' : '#cfe6ff'}
      groundColor={zone === 'bedroom' ? '#3a2c22' : '#7a6852'} />
    <directionalLight position={[14, 13, 9]} intensity={zone === 'bedroom' ? 0.45 : zone === 'alley' ? 0.72 : 1.65}
      color={zone === 'alley' ? '#ffc488' : '#fff2d8'} castShadow />
    <directionalLight position={[-10, 7, -8]} intensity={0.68} color="#9bc2ff" />

    {/* 360-deg Sky & Ground Base */}
    <mesh><sphereGeometry args={[120, 32, 20]} />
      <meshBasicMaterial map={tex.sky} color={zone === 'bedroom' ? '#1c243c' : zone === 'alley' ? '#58688c' : '#ffffff'} side={THREE.BackSide} depthWrite={false} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
      <circleGeometry args={[118, 48]} /><Mat p={tex.cobble} r={0.86} />
    </mesh>

    {/* ======================== ZONE 1: CROWDED COLORFUL ACADEMY COURTYARD (origin) ======================== */}
    <group>
      {/* Grand Aura Academy Heritage Hall (z = -11.5) */}
      <mesh position={[0, 3.8, -12.4]} castShadow><boxGeometry args={[21, 7.6, 2.2]} /><Mat p={tex.plasterWarm} r={0.82} /></mesh>
      <mesh position={[0, 7.9, -12.4]}><boxGeometry args={[21.8, 0.7, 2.6]} /><meshStandardMaterial color="#b34132" roughness={0.75} /></mesh>
      <mesh position={[0, 9.6, -12.4]} castShadow><boxGeometry args={[4.4, 3.0, 2.4]} /><Mat p={tex.plasterWarm} /></mesh>
      <mesh position={[0, 5.2, -11.25]}><planeGeometry args={[5.8, 1.4]} /><meshStandardMaterial map={tex.signAcademy} roughness={0.55} /></mesh>
      {[-7, -3.5, 3.5, 7].map((wx, i) => (
        <mesh key={i} position={[wx, 4.4, -11.26]}><planeGeometry args={[1.6, 2.2]} /><meshStandardMaterial color="#3c5e8a" roughness={0.28} /></mesh>
      ))}
      {/* Warm wooden entrance arch */}
      <mesh position={[0, 1.7, -11.25]}><boxGeometry args={[3.4, 3.4, 0.2]} /><Mat p={tex.wood} /></mesh>

      {/* "MUTHAL KURAL / THE FIRST VOICE" White Marble Statue on Pedestal (z = -4.40) */}
      <group position={[0, 0, -4.40]}>
        <mesh position={[0, 0.65, 0]} castShadow><boxGeometry args={[2.0, 1.3, 1.8]} /><meshStandardMaterial color="#d2d8e2" roughness={0.72} /></mesh>
        <mesh position={[0, 1.55, 0.92]}><planeGeometry args={[1.55, 0.45]} /><meshStandardMaterial map={tex.signStatue} roughness={0.68} /></mesh>
        {/* Robed Heroic Founder Figure in White Marble */}
        <mesh position={[0, 2.35, 0]} castShadow><cylinderGeometry args={[0.42, 0.56, 2.1, 12]} /><meshStandardMaterial color="#eef2f8" roughness={0.72} /></mesh>
        <mesh position={[0, 3.65, 0]} castShadow><sphereGeometry args={[0.38, 16, 12]} /><meshStandardMaterial color="#f5f8fc" roughness={0.70} /></mesh>
        {/* Glowing white marble eyes */}
        {[-0.12, 0.12].map((ex, i) => (
          <mesh key={i} position={[ex, 3.68, 0.35]}><sphereGeometry args={[0.05, 8, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
        ))}
      </group>

      {/* Colorful Town Skyline & Blooming Gulmohar/Jacaranda Trees */}
      {TOWN_RING.map(([x, z, h, w, ry], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
          <mesh position={[0, h / 2, 0]}><boxGeometry args={[w, h, 3.2]} />
            <Mat p={[tex.plasterWarm, tex.plasterBlue, tex.plasterPink][i % 3]} r={0.84} /></mesh>
          <mesh position={[0, h + 0.25, 0]}><boxGeometry args={[w + 0.3, 0.48, 3.4]} /><meshStandardMaterial color="#b24c38" roughness={0.78} /></mesh>
        </group>
      ))}
      {TREE_RING.map(([x, z, col], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1.4, 0]} castShadow><cylinderGeometry args={[0.16, 0.24, 2.8, 8]} /><meshStandardMaterial color="#63452d" roughness={0.9} /></mesh>
          <mesh position={[0, 3.2, 0]} castShadow><sphereGeometry args={[1.45, 12, 10]} /><meshStandardMaterial color={col} roughness={0.82} /></mesh>
        </group>
      ))}
    </group>

    {/* ======================== ZONE 2: WARM NIGHT BEDROOM (x = -28) ======================== */}
    <group position={[-28, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow><planeGeometry args={[8.4, 8.2]} /><Mat p={tex.wood} c="#6d4c32" /></mesh>
      <mesh position={[0, 2.0, -3.7]}><boxGeometry args={[8.4, 4.0, 0.25]} /><Mat p={tex.plasterWarm} c="#cbb99e" /></mesh>
      {/* Bed + warm pillow */}
      <mesh position={[-0.25, 0.28, 0.05]} castShadow><boxGeometry args={[2.1, 0.56, 1.35]} /><meshStandardMaterial color="#583c2a" roughness={0.8} /></mesh>
      <mesh position={[-0.25, 0.58, 0.05]}><boxGeometry args={[1.95, 0.14, 1.25]} /><meshStandardMaterial color="#d4deee" roughness={0.88} /></mesh>
      <mesh position={[-0.95, 0.68, 0.05]}><boxGeometry args={[0.45, 0.16, 0.72]} /><meshStandardMaterial color="#f5f0e2" roughness={0.85} /></mesh>
      {/* Warm bedside lamp + soft amber pool */}
      <mesh position={[1.15, 0.35, -0.55]}><boxGeometry args={[0.56, 0.70, 0.52]} /><Mat p={tex.wood} /></mesh>
      <mesh position={[1.15, 0.90, -0.55]}><coneGeometry args={[0.20, 0.28, 12]} /><meshStandardMaterial color="#ffdf9a" emissive="#ffb042" emissiveIntensity={1.4} /></mesh>
      <pointLight position={[1.15, 1.15, -0.35]} intensity={2.4} distance={6.5} color="#ffc26c" />
      {/* Glowing right-side night doorway frame (x = -24.8 global) */}
      <mesh position={[3.2, 1.35, -0.75]}><boxGeometry args={[0.18, 2.7, 1.35]} /><meshStandardMaterial color="#2a221d" /></mesh>
      <mesh position={[3.3, 1.35, -0.75]}><planeGeometry args={[1.25, 2.55]} /><meshBasicMaterial color="#18223e" /></mesh>
    </group>

    {/* ======================== ZONE 3: DUSK STREET & SAKTHI STORES DOORWAY (x = +28) ======================== */}
    <group position={[28, 0, 0]}>
      {/* Colorful shopfront behind road */}
      <mesh position={[1.5, 2.1, -2.5]} castShadow><boxGeometry args={[6.8, 4.2, 2.2]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[1.5, 3.25, -1.36]}><planeGeometry args={[3.4, 0.85]} /><meshStandardMaterial map={tex.signShop} roughness={0.6} /></mesh>
      <pointLight position={[1.5, 2.8, -0.6]} intensity={2.0} distance={7.5} color="#ffd080" />
      {/* Large Clear Glass Doorway + Swinging Wooden-Glass Frame (at global x=+29.55, z=-1.0) */}
      <group position={[1.55, 0, -1.0]} rotation={[0, t >= 52.35 ? -Math.min(1.15, (t - 52.35) * 1.4) : 0, 0]}>
        <mesh position={[0, 1.25, 0]}><boxGeometry args={[1.30, 2.5, 0.08]} /><meshStandardMaterial color="#a6d6f5" transparent opacity={0.32} roughness={0.18} /></mesh>
        <mesh position={[-0.60, 1.25, 0]}><boxGeometry args={[0.12, 2.5, 0.12]} /><Mat p={tex.wood} /></mesh>
        <mesh position={[0.60, 1.25, 0]}><boxGeometry args={[0.12, 2.5, 0.12]} /><Mat p={tex.wood} /></mesh>
      </group>
      {/* Heavy Rusted Iron Signboard Beam (Falls at 42.5s, FREEZES LOWER at 44.8..51.5s directly above boy!) */}
      {(() => {
        const dropK = t < 42.50 ? 0 : t < 44.80 ? Math.min(1, (t - 42.50) / 1.4) : 0.88;
        const beamY = 2.85 - dropK * 1.72;
        return <group position={[0.65, beamY, -0.10]} rotation={[0, 0, dropK * 0.24]}>
          <mesh castShadow><boxGeometry args={[1.85, 0.58, 0.18]} /><meshStandardMaterial map={tex.signDanger} roughness={0.62} /></mesh>
          <mesh position={[0, 0.34, 0]}><boxGeometry args={[2.0, 0.10, 0.22]} /><meshStandardMaterial color="#424854" metalness={0.7} roughness={0.45} /></mesh>
        </group>;
      })()}
    </group>

    {/* ======================== ZONE 4: PACKED COLORFUL VOICE ARTS CLASSROOM (z = -28) ======================== */}
    <group position={[0, 0, -28]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.6]} receiveShadow><planeGeometry args={[12.0, 12.2]} /><Mat p={tex.wood} c="#b88d5e" r={0.94} /></mesh>
      {/* Front Chalkboard Wall (z = -33.5 global, 2m clear of c3/c6 cameras!) */}
      <mesh position={[0, 2.4, -5.5]}><boxGeometry args={[12.0, 4.8, 0.3]} /><Mat p={tex.plasterWarm} c="#f0e4cc" /></mesh>
      {/* Crisp "VOICE ARTS" Chalkboard & Golden Founder Portrait raised above Professor head */}
      <mesh position={[-0.2, 2.58, -5.32]}><planeGeometry args={[4.4, 2.1]} /><meshStandardMaterial map={tex.chalkboard} roughness={0.82} /></mesh>
      <mesh position={[3.0, 2.68, -5.32]}><planeGeometry args={[1.15, 1.45]} /><meshStandardMaterial map={tex.portrait} roughness={0.68} /></mesh>
      <pointLight position={[0, 4.4, -1.5]} intensity={1.65} distance={16} color="#fff6e2" />

      {/* 6 Colorful Wooden Student Desks Packed in Rows! */}
      {[-1.85, -0.95, 0.05, 1.05, 1.85].map((dx, di) => (
        <group key={di}>
          <mesh position={[dx, 0.56, 0.65]} castShadow><boxGeometry args={[0.76, 0.08, 0.44]} /><Mat p={tex.wood} c="#9e6d3d" /></mesh>
          <mesh position={[dx, 0.56, 2.05]} castShadow><boxGeometry args={[0.76, 0.08, 0.44]} /><Mat p={tex.wood} c="#9e6d3d" /></mesh>
        </group>
      ))}

      {/* Overhead Heavy Teak Roof Beam + Chandelier (Breaks & Falls fast at 64.2s -> HOVERS CLEARLY IN FRAME above Ananya -> Lowers!) */}
      {(() => {
        const dropK = t < 64.20 ? 0 : t < 75.15 ? Math.min(0.95, (t - 64.20) * 0.55) : 0.95;
        const lower = t >= 78.20 ? Math.min(1, (t - 78.20) / 3.5) : 0;
        const by = 3.15 - dropK * 1.62 - lower * 0.85;
        return <group position={[-0.85, by, 1.35]} rotation={[0.08, 0, (1 - lower) * dropK * 0.28]}>
          <mesh castShadow><boxGeometry args={[2.5, 0.34, 0.34]} /><Mat p={tex.wood} c="#54361d" r={0.90} /></mesh>
          <mesh position={[0, -0.28, 0]}><cylinderGeometry args={[0.38, 0.14, 0.22, 10]} /><meshStandardMaterial color="#e8b848" metalness={0.55} roughness={0.52} /></mesh>
        </group>;
      })()}
    </group>

    <FaceKey n={setupAt(t).shot} cam={cam} i={zone === 'bedroom' ? 2.2 : zone === 'alley' ? 1.9 : 1.55} />
  </>;
};

// ---------------------------------------------------------------- SetAfter: Characters, Custom Magic FX & "NILLU" Shockwave
export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);

  const vikram = chars.find((c) => c.who === 'vikram_red');
  const aravind = chars.find((c) => c.who === 'aravind_nillu');
  const dad = chars.find((c) => c.who === 'aravind_dad');
  const blueKid = chars.find((c) => c.who === 'academy_blue');
  const goldGirl = chars.find((c) => c.who === 'academy_gold');

  const nilluWave = t >= 75.10 && t < 79.50 ? (t - 75.10) / 4.40 : -1;

  return <>
    {chars.map((c, i) => <Roblox key={i} c={c} />)}

    {/* 3.00..4.75: Vikram Crimson Fire Pillar erupting right from his raised hand! */}
    {t >= 3.00 && t < 4.75 && vikram && (
      <group position={[vikram.p[0] - 0.36, 1.30, vikram.p[2] + 0.42]}>
        <mesh position={[0, 0.78, 0]}><coneGeometry args={[0.40, 2.0, 12]} />
          <meshStandardMaterial color="#ff5a16" emissive="#ff3800" emissiveIntensity={1.8} transparent opacity={0.90} /></mesh>
        <mesh position={[0, 0.68, 0]}><coneGeometry args={[0.22, 1.55, 10]} /><meshBasicMaterial color="#ffe878" /></mesh>
        <mesh position={[0, 0.45, 0]}><planeGeometry args={[1.45, 1.45]} /><meshBasicMaterial map={tex.glow} color="#ff7a20" transparent opacity={0.78} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}

    {/* 4.75..7.60: Blue-Whistle Levitating Books + Glowing Cyan Soundwave Rings clearly beside hand! */}
    {t >= 4.75 && t < 7.60 && blueKid && (
      <group position={[blueKid.p[0] + 0.56, 1.52 + Math.sin(t * 4) * 0.10, blueKid.p[2] + 0.42]}>
        <mesh rotation={[0.4, t * 2, 0.2]}><boxGeometry args={[0.30, 0.09, 0.36]} /><meshStandardMaterial color="#2578e0" /></mesh>
        <mesh position={[0.22, 0.26, -0.06]} rotation={[-0.3, -t * 2, 0.1]}><boxGeometry args={[0.26, 0.08, 0.32]} /><meshStandardMaterial color="#e84838" /></mesh>
        <mesh rotation={[0.85, 0, 0]} position={[0, -0.14, 0]}>
          <torusGeometry args={[0.46, 0.04, 6, 20]} /><meshBasicMaterial color="#38d2ff" />
        </mesh>
      </group>
    )}

    {/* 7.60..10.25: Gold-Harmonic Girl Reviving Golden Blooming Rose Pot */}
    {t >= 7.60 && t < 10.25 && goldGirl && (
      <group position={[goldGirl.p[0], 0.90, goldGirl.p[2] + 0.44]}>
        <mesh position={[0, -0.10, 0]}><cylinderGeometry args={[0.14, 0.10, 0.16, 10]} /><meshStandardMaterial color="#a65838" /></mesh>
        <mesh position={[0, 0.06, 0]}><sphereGeometry args={[0.13 + 0.03 * Math.sin(t * 5), 10, 8]} />
          <meshStandardMaterial color="#ffe44d" emissive="#ffc024" emissiveIntensity={1.6} /></mesh>
        <mesh position={[0, 0.08, 0]}><planeGeometry args={[0.56, 0.56]} /><meshBasicMaterial map={tex.glow} color="#ffe072" transparent opacity={0.72} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}

    {/* 23.60..30.50: Night Bedroom Shining Silver Lock-Pendant Held by Father */}
    {t >= 23.60 && t < 29.50 && dad && (
      <mesh position={[dad.p[0] - 0.35, 0.86, dad.p[2] - 0.05]}>
        <octahedronGeometry args={[0.085, 0]} /><meshStandardMaterial color="#e8f2ff" emissive="#b8d8ff" emissiveIntensity={1.4} />
      </mesh>
    )}

    {/* 45.40..51.45: Dusk Alley Angled White-Gold Ripple Halo & Floating Dust Under Frozen Sign */}
    {t >= 45.40 && t < 51.45 && (
      <group position={[28.65, 1.32, 0.05]} rotation={[0.45, 0.15, 0]}>
        <mesh><ringGeometry args={[0.82, 0.98, 32]} />
          <meshBasicMaterial color="#fff8d4" side={THREE.DoubleSide} transparent opacity={0.82} /></mesh>
        <mesh position={[0, -0.18, 0.06]}><ringGeometry args={[0.48, 0.60, 28]} />
          <meshBasicMaterial color="#ffe898" side={THREE.DoubleSide} transparent opacity={0.72} /></mesh>
      </group>
    )}

    {/* 57.85..82.65: Vikram Fireball in Classroom -> Freezes & Shrinks to Glowing Gold Embers in c6! */}
    {t >= 57.85 && t < 82.65 && vikram && (() => {
      const thrown = t >= 63.85;
      const stopped = t >= 75.10;
      const k = thrown ? Math.min(1, (t - 63.85) / 0.65) : 0;
      const fx = stopped ? 0.28 : thrown ? 1.55 - k * 2.45 : vikram.p[0] - 0.34;
      const fy = stopped ? 1.72 - Math.min(0.45, (t - 78.20 > 0 ? (t - 78.20) * 0.12 : 0)) : thrown ? 1.25 + k * 0.72 : 1.15;
      const fz = stopped ? -26.80 : thrown ? -28.05 + k * 1.25 : vikram.p[2] + 0.32;
      const r = stopped ? Math.max(0.16, 0.30 * (1 - Math.min(0.45, (t - 75.10) * 0.15))) : 0.28;
      return <group position={[fx, fy, fz]}>
        <mesh><sphereGeometry args={[r, 12, 10]} /><meshStandardMaterial color={stopped ? '#fff0a8' : '#ff5518'} emissive={stopped ? '#ffd870' : '#ff3800'} emissiveIntensity={1.8} /></mesh>
        {stopped && <mesh><planeGeometry args={[0.78, 0.78]} /><meshBasicMaterial map={tex.glow} color="#ffe070" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
      </group>;
    })()}

    {/* 74.45..82.65: Aravind Pure White-Gold Chest Crest & Luminous "NILLU" Acoustic Shockwave Sphere! */}
    {t >= 74.45 && t < 82.65 && aravind && (
      <group position={[aravind.p[0], 1.18, aravind.p[2] - 0.16]}>
        <mesh><sphereGeometry args={[0.10, 10, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh><planeGeometry args={[0.55, 0.55]} /><meshBasicMaterial map={tex.glow} color="#fff9df" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}
    {nilluWave >= 0 && nilluWave < 1 && aravind && (
      <group position={[aravind.p[0], 1.28, aravind.p[2]]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[0.3 + nilluWave * 6.5, 0.52 + nilluWave * 6.8, 36]} />
          <meshBasicMaterial color="#fff9d8" side={THREE.DoubleSide} transparent opacity={Math.max(0, 0.85 * (1 - nilluWave))} depthWrite={false} /></mesh>
      </group>
    )}

    {/* 85.00..94.00: Aravind Blue Notebook Returned by Smiling Ananya! */}
    {t >= 85.00 && t < 93.00 && goldGirl && (
      <mesh position={[goldGirl.p[0] + 0.24, 0.88, goldGirl.p[2] - 0.12]} rotation={[0.45, 0.3, 0]}>
        <boxGeometry args={[0.24, 0.30, 0.05]} /><meshStandardMaterial color="#2a68c4" roughness={0.65} />
      </mesh>
    )}
  </>;
};
