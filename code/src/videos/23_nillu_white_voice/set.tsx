// 23_nillu_white_voice — Overhauled Film Assets: Real Animated Fire Pillar & Fireball Sprites (Zero Cones!),
// Sculpted Multi-Part Stone Founder Statue + Perched Bird, Fairy-Tale Academy Castle & Half-Timbered Houses,
// Volumetric Blossom Trees, Cozy Wallpapered Bedroom + Family Portrait, Dusk Market + Monochrome Time-Freeze Classroom.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {staticFile} from 'remotion';
import type {Tod} from '../../engine/look/look';
import {PRELOADS} from '../../engine/core/preload';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {TAKES} from './takes';
import {setupAt} from '../../engine/camera/camera';
import {ROBLOX, type Stage} from './stage';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---------------------------------------------------------------- Preloaded Custom Generated VFX & Portrait Assets
function loadAssetTex(rel: string, srgb = true): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const loader = new THREE.TextureLoader();
  let res!: () => void;
  PRELOADS.push(new Promise<void>((r) => { res = r; }));
  const t = loader.load(staticFile(rel), () => res(), undefined, () => res());
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const FX_TEX = {
  firePillar: [0, 1, 2, 3].map((i) => loadAssetTex(`23_nillu_white_voice/fx/fire_pillar_${i}.png`)),
  fireOrb: [0, 1, 2, 3].map((i) => loadAssetTex(`23_nillu_white_voice/fx/fire_orb_${i}.png`)),
  windVortex: [0, 1].map((i) => loadAssetTex(`23_nillu_white_voice/fx/wind_vortex_${i}.png`)),
  familyPortrait: loadAssetTex('23_nillu_white_voice/fx/family_portrait.png'),
};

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
function halfTimberMaps(wall = '#f2e3c8', beam = '#593b24'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(412);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = wall; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { g.fillStyle = shade(wall, (R() - 0.5) * 0.06); g.fillRect(R() * w, R() * h, 3, 3); }
    g.fillStyle = beam;
    g.fillRect(0, 0, w, 26); g.fillRect(0, h / 2 - 14, w, 28); g.fillRect(0, h - 26, w, 26);
    for (let x = 0; x <= w; x += w / 2) g.fillRect(x - 14, 0, 28, h);
    g.strokeStyle = beam; g.lineWidth = 22;
    g.beginPath(); g.moveTo(14, h / 2); g.lineTo(w / 2, 14); g.moveTo(w - 14, h / 2); g.lineTo(w / 2, 14); g.stroke();
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#787878'; g.fillRect(0, 0, w, h); g.fillStyle = '#d4d4d4'; g.fillRect(0, 0, w, 14); g.fillRect(0, h / 2 - 8, w, 16); });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function wallpaperMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#9aa884'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(255,250,235,0.14)'; g.fillRect(x, 0, 22, h); }
    for (let y = 32; y < h; y += 96) for (let x = 32; x < w; x += 96) {
      g.fillStyle = '#e8c49a'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill();
      g.fillStyle = '#d97b6c'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function plaidQuiltTex(): THREE.CanvasTexture {
  return tex(canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#3a5d8c'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(232,240,250,0.22)';
    for (let i = 0; i < w; i += 64) { g.fillRect(i, 0, 28, h); g.fillRect(0, i, w, 28); }
    g.fillStyle = 'rgba(244,196,82,0.26)';
    for (let i = 10; i < w; i += 64) { g.fillRect(i, 0, 6, h); g.fillRect(0, i, w, 6); }
  }), 2, 2);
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
function stoneMaps(hex = '#d4d9e0'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(422);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = shade(hex, -0.15); g.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.08);
      g.fillRect(x * 128 + (y % 2 ? 32 : 4), y * 64 + 4, 120, 56);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#555'; g.fillRect(0, 0, w, h); g.fillStyle = '#bbb'; for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) g.fillRect(x * 64 + 2, y * 32 + 2, 58, 28); });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#c4c4c4'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function paintSkyDay(): HTMLCanvasElement {
  return canvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#2e72cf'); gr.addColorStop(0.36, '#76b5f2'); gr.addColorStop(0.50, '#ffe8be'); gr.addColorStop(1.00, '#8ba075');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.72)';
    for (const [cx, cy, rw, rh] of [[180, 118, 95, 28], [520, 92, 118, 32], [820, 128, 88, 26]]) {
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
    g.fillStyle = '#1d4430'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#784c28'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
    g.fillStyle = '#f8f6ec'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center';
    g.fillText('VOICE POWERS', w / 2, 68);
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(110, 88); g.lineTo(w - 110, 88); g.stroke();
    const cols: [string, string, number][] = [['#ff4b32', 'RED = FIRE', 165], ['#28c4ff', 'BLUE = WIND', 384], ['#ffd23f', 'GOLD = MEND', 603]];
    for (const [col, txt, cx] of cols) {
      g.fillStyle = col; g.beginPath(); g.arc(cx, 186, 38, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx, 186, 15, 0, 7); g.fill();
      g.fillStyle = '#f4f4ea'; g.font = 'bold 24px sans-serif'; g.fillText(txt, cx, 266);
    }
    g.fillStyle = '#e8ecf2'; g.font = 'bold 24px sans-serif';
    g.fillText('WHITE = LEGEND ONLY ( ??? )', w / 2, 336);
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
  sky: THREE.CanvasTexture; cobble: Pb; plasterWarm: Pb; halfTimber: Pb; plasterBlue: Pb; plasterPink: Pb;
  wood: Pb; wallpaper: Pb; stone: Pb; quilt: THREE.CanvasTexture;
  signAcademy: THREE.CanvasTexture; signStatue: THREE.CanvasTexture; signShop: THREE.CanvasTexture;
  signDanger: THREE.CanvasTexture; chalkboard: THREE.CanvasTexture; glow: THREE.CanvasTexture;
};

function makeAllTex(): TexSet {
  return {
    sky: tex(paintSkyDay()),
    cobble: pbrOf(cobbleMaps('#b2bac7', '#6a7280'), 24, 24),
    plasterWarm: pbrOf(plasterMaps('#f5e4c4'), 2, 2),
    halfTimber: pbrOf(halfTimberMaps('#f3e3c6', '#563922'), 2, 1),
    plasterBlue: pbrOf(plasterMaps('#d6e8f8'), 2, 2),
    plasterPink: pbrOf(plasterMaps('#f7d8d2'), 2, 2),
    wood: pbrOf(woodMaps('#855832'), 2, 1),
    wallpaper: pbrOf(wallpaperMaps(), 3, 2),
    stone: pbrOf(stoneMaps('#d4dae3'), 2, 2),
    quilt: plaidQuiltTex(),
    signAcademy: paintSign('#1c3058', '#f2c14e', 'ஆரா அகாடமி', 'AURA VOICE ACADEMY'),
    signStatue: paintSign('#222732', '#f2cf66', 'முதல் குரல்', 'THE FIRST VOICE'),
    signShop: paintSign('#224d36', '#ffd25a', 'சக்தி ஸ்டோர்ஸ்', 'SAKTHI STORES'),
    signDanger: paintSign('#94231e', '#ffd440', 'கட்டிட வேலை', 'HEAVY IRON SIGN'),
    chalkboard: paintChalkboard(),
    glow: paintGlow(),
  };
}

const Mat: React.FC<{p: Pb; c?: string; r?: number; b?: number}> = ({p, c = '#ffffff', r = 0.84, b = 0.04}) =>
  <meshStandardMaterial map={p.map} bumpMap={p.bump} bumpScale={b} roughnessMap={p.rough} roughness={r} color={c} />;

// Crossed camera-aware multi-card FIRE PILLAR using generated alpha-cleaned VFX frames (ZERO cones!)
const RealFirePillar: React.FC<{pos: [number, number, number]; t: number; scale?: number}> = ({pos, t, scale = 1.0}) => {
  const idx = Math.floor(t * 14) % 4;
  const tx = FX_TEX.firePillar[idx];
  const pulse = 1.0 + Math.sin(t * 18) * 0.07;
  return <group position={pos} scale={[scale, scale * pulse, scale]}>
    {[0, Math.PI / 3, -Math.PI / 3].map((ry, i) => (
      <mesh key={i} position={[0, 1.05, 0]} rotation={[0, ry + Math.sin(t * 7 + i) * 0.12, 0]}>
        <planeGeometry args={[1.45, 2.25]} />
        <meshBasicMaterial map={tx} transparent alphaTest={0.04} opacity={0.95} side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
      </mesh>
    ))}
    {/* Rising glowing ember sparks */}
    {Array.from({length: 8}, (_, i) => {
      const cyc = ((t * 1.6 + i * 0.27) % 1.0);
      const sx = Math.sin(i * 2.1 + t * 5) * (0.28 + cyc * 0.22);
      const sz = Math.cos(i * 1.7 + t * 4) * (0.24 + cyc * 0.20);
      return <mesh key={i} position={[sx, 0.35 + cyc * 2.1, sz]}>
        <sphereGeometry args={[0.032 * (1 - cyc * 0.5), 6, 6]} /><meshBasicMaterial color="#ffe478" />
      </mesh>;
    })}
    <pointLight position={[0, 0.85, 0]} intensity={2.4 + Math.sin(t * 22) * 0.4} distance={6.5} color="#ff7220" />
  </group>;
};

// Crossed rotating blazing FIREBALL VFX orb (ZERO plastic spheres!)
const RealFireOrb: React.FC<{pos: [number, number, number]; t: number; scale?: number; frozen?: boolean}> = ({pos, t, scale = 0.72, frozen = false}) => {
  const idx = frozen ? 0 : Math.floor(t * 15) % 4;
  const tx = FX_TEX.fireOrb[idx];
  const spin = frozen ? 0.35 : t * 4.5;
  return <group position={pos} scale={[scale, scale, scale]}>
    {[0, Math.PI / 2].map((ry, i) => (
      <mesh key={i} rotation={[0, ry, spin * (i === 0 ? 1 : -0.7)]}>
        <planeGeometry args={[1.45, 1.45]} />
        <meshBasicMaterial map={tx} transparent alphaTest={0.04} color={frozen ? '#ffe596' : '#ffffff'}
          side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
      </mesh>
    ))}
    <pointLight intensity={frozen ? 1.2 : 2.2} distance={5.0} color={frozen ? '#ffd878' : '#ff6818'} />
  </group>;
};

// Surrounding Half-Timbered Town Houses + Volumetric Blossom Trees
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

// ---------------------------------------------------------------- SetBefore: Rich Multi-Part World Sets
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const zone = t < 23.60 || t >= 85.00 ? 'courtyard' : t < 38.85 ? 'bedroom' : t < 55.00 ? 'alley' : 'classroom';
  const freeze = t >= 76.30 && t < 82.65;

  return <>
    <hemisphereLight intensity={freeze ? 0.55 : zone === 'bedroom' ? 0.45 : zone === 'alley' ? 0.62 : 1.15}
      color={freeze ? '#9db0c8' : zone === 'alley' ? '#8ea8d8' : zone === 'bedroom' ? '#ffd9a8' : '#cfe6ff'}
      groundColor={freeze ? '#3d4654' : zone === 'bedroom' ? '#3a2c22' : '#7a6852'} />
    <directionalLight position={[14, 13, 9]} intensity={freeze ? 0.42 : zone === 'bedroom' ? 0.45 : zone === 'alley' ? 0.72 : 1.65}
      color={freeze ? '#b8cce0' : zone === 'alley' ? '#ffc488' : '#fff2d8'} castShadow />
    <directionalLight position={[-10, 7, -8]} intensity={0.68} color="#9bc2ff" />

    {/* 360-deg Sky & Ground Base */}
    <mesh><sphereGeometry args={[120, 32, 20]} />
      <meshBasicMaterial map={tex.sky} color={freeze ? '#4e5b6e' : zone === 'bedroom' ? '#1c243c' : zone === 'alley' ? '#58688c' : '#ffffff'} side={THREE.BackSide} depthWrite={false} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
      <circleGeometry args={[118, 48]} /><Mat p={tex.cobble} c={freeze ? '#8e98a8' : '#ffffff'} r={0.86} />
    </mesh>

    {/* ======================== ZONE 1: FAIRY-TALE ACADEMY CASTLE COURTYARD (origin) ======================== */}
    <group>
      {/* Grand Aura Academy Castle Hall + Twin Blue Turret Spires (z = -12.4) */}
      <mesh position={[0, 3.8, -12.4]} castShadow><boxGeometry args={[21, 7.6, 2.2]} /><Mat p={tex.halfTimber} r={0.82} /></mesh>
      <mesh position={[0, 7.9, -12.4]}><boxGeometry args={[21.8, 0.7, 2.6]} /><meshStandardMaterial color="#b34132" roughness={0.75} /></mesh>
      {/* Center Castle Clock Spire + Twin Side Conical Turrets */}
      <mesh position={[0, 9.8, -12.4]} castShadow><boxGeometry args={[4.4, 3.4, 2.4]} /><Mat p={tex.stone} /></mesh>
      <mesh position={[0, 12.8, -12.4]}><coneGeometry args={[2.8, 2.8, 4]} /><meshStandardMaterial color="#2a5a9c" roughness={0.62} /></mesh>
      {[-9.2, 9.2].map((tx, i) => (
        <group key={i} position={[tx, 0, -12.2]}>
          <mesh position={[0, 5.2, 0]}><cylinderGeometry args={[1.6, 1.8, 10.4, 12]} /><Mat p={tex.stone} /></mesh>
          <mesh position={[0, 11.4, 0]}><coneGeometry args={[2.1, 2.6, 12]} /><meshStandardMaterial color="#2a5a9c" roughness={0.60} /></mesh>
        </group>
      ))}
      <mesh position={[0, 5.2, -11.25]}><planeGeometry args={[5.8, 1.4]} /><meshStandardMaterial map={tex.signAcademy} roughness={0.55} /></mesh>
      {[-6.8, -3.6, 3.6, 6.8].map((wx, i) => (
        <group key={i} position={[wx, 4.4, -11.26]}>
          <mesh><planeGeometry args={[1.5, 2.1]} /><meshStandardMaterial color="#3c5e8a" roughness={0.28} /></mesh>
          <mesh position={[0, -1.1, 0.16]}><boxGeometry args={[1.7, 0.25, 0.35]} /><meshStandardMaterial color="#d84f5c" /></mesh>
        </group>
      ))}
      <mesh position={[0, 1.7, -11.25]}><boxGeometry args={[3.4, 3.4, 0.2]} /><Mat p={tex.wood} /></mesh>

      {/* Cozy Brick Townhouse for h1 Hero Doorway (x = -6.80, z = 2.10) */}
      <group position={[-6.80, 0, 2.10]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 2.4, 0]} castShadow><boxGeometry args={[4.4, 4.8, 2.6]} /><Mat p={tex.halfTimber} c="#e4bfa4" /></mesh>
        <mesh position={[0, 5.2, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[3.4, 1.9, 4]} /><meshStandardMaterial color="#a64234" roughness={0.78} /></mesh>
        <mesh position={[0, 1.25, 1.32]}><boxGeometry args={[1.35, 2.5, 0.14]} /><Mat p={tex.wood} c="#5a3822" /></mesh>
        <mesh position={[1.35, 2.6, 1.32]}><planeGeometry args={[1.05, 1.2]} /><meshStandardMaterial color="#406694" roughness={0.3} /></mesh>
        <mesh position={[1.35, 1.95, 1.44]}><boxGeometry args={[1.18, 0.24, 0.28]} /><meshStandardMaterial color="#ff7280" /></mesh>
      </group>

      {/* Brick Cafe Wall + Outdoor Wooden Bench & Brazier Table for w1 Fire Showcase (x=-3.95, z=-2.25) */}
      <group position={[-3.95, 0, -2.25]}>
        <mesh position={[0, 0.72, 0]} castShadow><boxGeometry args={[1.15, 0.12, 0.85]} /><Mat p={tex.wood} /></mesh>
        <mesh position={[-0.45, 0.36, -0.32]}><boxGeometry args={[0.10, 0.72, 0.10]} /><meshStandardMaterial color="#363942" /></mesh>
        <mesh position={[0.45, 0.36, 0.32]}><boxGeometry args={[0.10, 0.72, 0.10]} /><meshStandardMaterial color="#363942" /></mesh>
      </group>

      {/* Wide Open Courtyard Stone Fountain Pool (low clean silhouette so Ananya face is 100% unobstructed!) */}
      <group position={[3.15, 0, 1.80]}>
        <mesh position={[0, 0.24, 0]} castShadow><cylinderGeometry args={[1.05, 1.15, 0.48, 16]} /><Mat p={tex.stone} /></mesh>
        <mesh position={[0, 0.46, 0]}><cylinderGeometry args={[0.92, 0.92, 0.08, 16]} /><meshStandardMaterial color="#44a6e0" roughness={0.22} /></mesh>
        <mesh position={[0, 0.56, 0]}><cylinderGeometry args={[0.18, 0.24, 0.24, 10]} /><Mat p={tex.stone} /></mesh>
      </group>

      {/* SCULPTED MULTI-PART ROBLOX STONE FOUNDER STATUE ("MUTHAL KURAL / THE FIRST VOICE", z=-5.80) */}
      <group position={[0, 0, -5.80]}>
        {/* 3-Tier Stepped Textured Granite Plinth */}
        <mesh position={[0, 0.25, 0]} castShadow><boxGeometry args={[2.8, 0.50, 2.6]} /><Mat p={tex.stone} c="#aab2be" /></mesh>
        <mesh position={[0, 0.72, 0]} castShadow><boxGeometry args={[2.3, 0.45, 2.1]} /><Mat p={tex.stone} c="#bcc4d0" /></mesh>
        <mesh position={[0, 1.22, 0]} castShadow><boxGeometry args={[1.85, 0.60, 1.65]} /><Mat p={tex.stone} c="#d0d6e0" /></mesh>
        <mesh position={[0, 1.20, 0.85]}><planeGeometry args={[1.55, 0.46]} /><meshStandardMaterial map={tex.signStatue} roughness={0.62} /></mesh>
        {/* Roblox Carved Stone Statue Body: Blocky Legs, Hero Torso, Cape, Outstretched Raised Arms, Spiky Hair + Pigeon! */}
        <mesh position={[-0.24, 1.98, 0]} castShadow><boxGeometry args={[0.42, 0.92, 0.44]} /><Mat p={tex.stone} /></mesh>
        <mesh position={[0.24, 1.98, 0]} castShadow><boxGeometry args={[0.42, 0.92, 0.44]} /><Mat p={tex.stone} /></mesh>
        <mesh position={[0, 2.86, 0]} castShadow><boxGeometry args={[1.05, 0.98, 0.56]} /><Mat p={tex.stone} /></mesh>
        <mesh position={[0, 2.48, -0.34]} rotation={[0.14, 0, 0]}><boxGeometry args={[0.96, 1.55, 0.14]} /><Mat p={tex.stone} c="#c4cbd6" /></mesh>
        {/* Raised Hero Stone Arms */}
        <mesh position={[-0.78, 3.12, 0.18]} rotation={[-0.65, 0, 0.42]} castShadow><boxGeometry args={[0.36, 1.05, 0.36]} /><Mat p={tex.stone} /></mesh>
        <mesh position={[0.78, 3.12, 0.18]} rotation={[-0.65, 0, -0.42]} castShadow><boxGeometry args={[0.36, 1.05, 0.36]} /><Mat p={tex.stone} /></mesh>
        {/* Sculpted Stone Head + Spiky Stone Hair Tufts + Glowing Eyes */}
        <mesh position={[0, 3.68, 0]} castShadow><boxGeometry args={[0.74, 0.72, 0.68]} /><Mat p={tex.stone} c="#e4e9f0" /></mesh>
        {[-0.24, -0.08, 0.08, 0.24].map((hx, i) => (
          <mesh key={i} position={[hx, 4.10, -0.04]} rotation={[0.1, 0, hx * 0.6]}><coneGeometry args={[0.14, 0.34, 6]} /><Mat p={tex.stone} c="#dce2ec" /></mesh>
        ))}
        {[-0.14, 0.14].map((ex, i) => (
          <mesh key={i} position={[ex, 3.70, 0.35]}><sphereGeometry args={[0.055, 8, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
        ))}
        {/* Cute blue courtyard pigeon perched on statue hair (exact reference detail!) */}
        <group position={[0.26, 4.26, 0.05]} rotation={[0, -0.5, 0]}>
          <mesh><boxGeometry args={[0.16, 0.14, 0.24]} /><meshStandardMaterial color="#8fa6c2" /></mesh>
          <mesh position={[0, 0.11, 0.10]}><sphereGeometry args={[0.075, 8, 8]} /><meshStandardMaterial color="#9db4d0" /></mesh>
          <mesh position={[0, 0.10, 0.18]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.03, 0.07, 6]} /><meshStandardMaterial color="#e8a438" /></mesh>
        </group>
      </group>

      {/* Half-Timbered Town Skyline + Multi-Cluster Volumetric Trees */}
      {TOWN_RING.map(([x, z, h, w, ry], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
          <mesh position={[0, h / 2, 0]}><boxGeometry args={[w, h, 3.2]} />
            <Mat p={[tex.halfTimber, tex.plasterBlue, tex.plasterPink][i % 3]} r={0.84} /></mesh>
          <mesh position={[0, h + 0.85, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[w * 0.65, 1.8, 4]} /><meshStandardMaterial color={i % 2 === 0 ? '#a84434' : '#325a94'} roughness={0.78} /></mesh>
        </group>
      ))}
      {TREE_RING.map(([x, z, col], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1.4, 0]} castShadow><cylinderGeometry args={[0.18, 0.26, 2.8, 8]} /><meshStandardMaterial color="#63452d" roughness={0.9} /></mesh>
          {[[0, 3.2, 0, 1.15], [-0.72, 2.75, 0.35, 0.85], [0.72, 2.85, -0.25, 0.88], [0.15, 3.75, 0.25, 0.90]].map(([cx, cy, cz, cr], j) => (
            <mesh key={j} position={[cx, cy, cz]} castShadow><sphereGeometry args={[cr, 12, 10]} /><meshStandardMaterial color={col} roughness={0.82} /></mesh>
          ))}
        </group>
      ))}
    </group>

    {/* ======================== ZONE 2: COZY WALLPAPERED NIGHT BEDROOM (x = -28) ======================== */}
    <group position={[-28, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow><planeGeometry args={[8.4, 8.2]} /><Mat p={tex.wood} c="#6d4c32" /></mesh>
      <mesh position={[0, 2.0, -3.7]}><boxGeometry args={[8.4, 4.0, 0.25]} /><Mat p={tex.wallpaper} /></mesh>
      {/* Framed Family Portrait Photo & Starry Night Window */}
      <mesh position={[-1.4, 2.15, -3.55]}><boxGeometry args={[1.12, 1.32, 0.06]} /><meshStandardMaterial color="#b08438" roughness={0.5} /></mesh>
      <mesh position={[-1.4, 2.15, -3.51]}><planeGeometry args={[0.96, 1.14]} /><meshStandardMaterial map={FX_TEX.familyPortrait} roughness={0.65} /></mesh>
      <mesh position={[1.45, 2.20, -3.54]}><planeGeometry args={[1.35, 1.55]} /><meshBasicMaterial color="#18264a" /></mesh>
      {/* Bed + Wooden Headboard + Checkered Plaid Quilt + Fluffy Pillow */}
      <mesh position={[-0.25, 0.28, 0.05]} castShadow><boxGeometry args={[2.1, 0.56, 1.35]} /><meshStandardMaterial color="#583c2a" roughness={0.8} /></mesh>
      <mesh position={[-1.26, 0.72, 0.05]}><boxGeometry args={[0.14, 1.05, 1.38]} /><Mat p={tex.wood} /></mesh>
      <mesh position={[-0.25, 0.58, 0.05]}><boxGeometry args={[1.95, 0.16, 1.25]} /><meshStandardMaterial map={tex.quilt} roughness={0.88} /></mesh>
      <mesh position={[-0.95, 0.70, 0.05]}><boxGeometry args={[0.45, 0.18, 0.72]} /><meshStandardMaterial color="#f5f0e2" roughness={0.85} /></mesh>
      {/* Bedside Nightstand + Lamp + Floor Rug */}
      <mesh position={[1.15, 0.35, -0.55]}><boxGeometry args={[0.56, 0.70, 0.52]} /><Mat p={tex.wood} /></mesh>
      <mesh position={[1.15, 0.90, -0.55]}><coneGeometry args={[0.20, 0.28, 12]} /><meshStandardMaterial color="#ffdf9a" emissive="#ffb042" emissiveIntensity={1.4} /></mesh>
      <pointLight position={[1.15, 1.15, -0.35]} intensity={2.4} distance={6.5} color="#ffc26c" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0.9]}><circleGeometry args={[1.35, 24]} /><meshStandardMaterial color="#7b3c40" roughness={0.92} /></mesh>
      {/* Glowing right-side night doorway frame */}
      <mesh position={[3.2, 1.35, -0.75]}><boxGeometry args={[0.18, 2.7, 1.35]} /><meshStandardMaterial color="#2a221d" /></mesh>
      <mesh position={[3.3, 1.35, -0.75]}><planeGeometry args={[1.25, 2.55]} /><meshBasicMaterial color="#18223e" /></mesh>
    </group>

    {/* ======================== ZONE 3: DUSK STREET & SAKTHI STORES DOORWAY (x = +28) ======================== */}
    <group position={[28, 0, 0]}>
      {/* Shopfront recessed cleanly behind open glass doorway so interior room & Akka are never wall-clipped */}
      <mesh position={[1.5, 2.1, -3.55]} castShadow><boxGeometry args={[6.8, 4.2, 1.4]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[-1.4, 2.1, -1.9]}><boxGeometry args={[1.0, 4.2, 2.0]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[4.1, 2.1, -1.9]}><boxGeometry args={[1.6, 4.2, 2.0]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[1.5, 3.35, -0.96]}><boxGeometry args={[5.0, 1.7, 0.25]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[1.5, 3.25, -0.82]}><planeGeometry args={[3.4, 0.85]} /><meshStandardMaterial map={tex.signShop} roughness={0.6} /></mesh>
      <mesh position={[1.5, 2.65, -0.60]} rotation={[0.42, 0, 0]}><boxGeometry args={[3.8, 0.08, 0.85]} /><meshStandardMaterial color="#c43b2f" roughness={0.75} /></mesh>
      <pointLight position={[1.5, 2.4, -1.6]} intensity={2.6} distance={8.5} color="#ffd080" />
      {/* Stocked interior shelves visible inside shop beside Akka */}
      <mesh position={[2.65, 1.15, -2.55]}><boxGeometry args={[1.6, 1.8, 0.4]} /><Mat p={tex.wood} /></mesh>
      {/* Swinging Glass Doorway */}
      <group position={[1.55, 0, -1.0]} rotation={[0, t >= 53.05 ? -Math.min(0.85, (t - 53.05) * 1.1) : 0, 0]}>
        <mesh position={[0, 1.25, 0]}><boxGeometry args={[1.30, 2.5, 0.08]} /><meshStandardMaterial color="#a6d6f5" transparent opacity={0.28} roughness={0.18} /></mesh>
        <mesh position={[-0.68, 1.25, 0]}><boxGeometry args={[0.10, 2.5, 0.10]} /><Mat p={tex.wood} /></mesh>
        <mesh position={[0.68, 1.25, 0]}><boxGeometry args={[0.10, 2.5, 0.10]} /><Mat p={tex.wood} /></mesh>
      </group>
      {/* Heavy Rusted Iron Signboard Beam (Falls at 41.8s, FREEZES LOW inches above boy during 44.5..51.5s) */}
      {(() => {
        const dropK = t < 41.80 ? 0 : t < 44.60 ? Math.min(1, (t - 41.80) / 1.4) : 0.88;
        const beamY = 2.85 - dropK * 1.62;
        return <group position={[0.65, beamY, -0.10]} rotation={[0, 0, dropK * 0.24]}>
          <mesh castShadow><boxGeometry args={[1.85, 0.58, 0.18]} /><meshStandardMaterial map={tex.signDanger} roughness={0.62} /></mesh>
          <mesh position={[0, 0.34, 0]}><boxGeometry args={[2.0, 0.10, 0.22]} /><meshStandardMaterial color="#424854" metalness={0.7} roughness={0.45} /></mesh>
        </group>;
      })()}
    </group>

    {/* ======================== ZONE 4: PACKED VOICE ARTS CLASSROOM + MONOCHROME FREEZE (z = -28) ======================== */}
    <group position={[0, 0, -28]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.6]} receiveShadow><planeGeometry args={[12.0, 12.2]} /><Mat p={tex.wood} c={freeze ? '#7e8999' : '#b88d5e'} r={0.94} /></mesh>
      <mesh position={[0, 2.4, -5.5]}><boxGeometry args={[12.0, 4.8, 0.3]} /><Mat p={tex.plasterWarm} c={freeze ? '#7f8b9c' : '#f0e4cc'} /></mesh>
      {/* Left Wall with 2 Tall Sunlit Arched Windows overlooking Town Skyline */}
      <mesh position={[-5.95, 2.4, -0.6]}><boxGeometry args={[0.3, 4.8, 12.0]} /><Mat p={tex.plasterWarm} c={freeze ? '#7a8696' : '#ebd9bc'} /></mesh>
      {[-2.2, 1.4].map((wz, i) => (
        <group key={i} position={[-5.78, 2.25, wz]} rotation={[0, Math.PI / 2, 0]}>
          <mesh><planeGeometry args={[2.1, 2.6]} /><meshBasicMaterial color={freeze ? '#8ea0b8' : '#bce0ff'} /></mesh>
          <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.10, 2.6, 0.06]} /><Mat p={tex.wood} /></mesh>
          <mesh position={[0, 0.2, 0.02]}><boxGeometry args={[2.1, 0.10, 0.06]} /><Mat p={tex.wood} /></mesh>
        </group>
      ))}
      {/* Packed Colorful Wooden Bookcases on Right Wall */}
      <group position={[5.35, 1.35, -3.2]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh><boxGeometry args={[2.4, 2.7, 0.55]} /><Mat p={tex.wood} c={freeze ? '#6d7785' : '#6c4728'} /></mesh>
        {['#c84238', '#2a72b8', '#e6b234', '#409458'].map((bc, bi) => (
          <mesh key={bi} position={[-0.75 + bi * 0.50, 0.55, 0.28]}><boxGeometry args={[0.36, 0.55, 0.12]} /><meshStandardMaterial color={freeze ? '#8894a6' : bc} /></mesh>
        ))}
      </group>
      {/* Chalkboard + Golden Portrait */}
      <mesh position={[-0.2, 2.58, -5.32]}><planeGeometry args={[4.4, 2.1]} /><meshStandardMaterial map={tex.chalkboard} color={freeze ? '#8ca0b0' : '#ffffff'} roughness={0.82} /></mesh>
      <mesh position={[3.0, 2.68, -5.32]}><boxGeometry args={[1.28, 1.56, 0.06]} /><meshStandardMaterial color={freeze ? '#7a8698' : '#b88c38'} /></mesh>
      <mesh position={[3.0, 2.68, -5.28]}><planeGeometry args={[1.12, 1.38]} /><meshStandardMaterial map={FX_TEX.familyPortrait} color={freeze ? '#96a6bc' : '#ffffff'} roughness={0.68} /></mesh>
      <pointLight position={[0, 4.4, -1.5]} intensity={freeze ? 0.65 : 1.75} distance={16} color={freeze ? '#b8d0e8' : '#fff6e2'} />

      {/* 10 Real Multi-Part 3D Student Desks (Top + 4 Steel Legs + Notebook & Pencil on Aravind's desk!) */}
      {[-1.85, -0.95, 0.05, 1.05, 1.85].map((dx, di) => (
        <group key={di}>
          {[0.65, 2.05].map((dz, rj) => (
            <group key={rj} position={[dx, 0, dz]}>
              <mesh position={[0, 0.56, 0]} castShadow><boxGeometry args={[0.76, 0.08, 0.44]} /><Mat p={tex.wood} c={freeze ? '#768292' : '#9e6d3d'} /></mesh>
              {[[-0.33, -0.17], [0.33, -0.17], [-0.33, 0.17], [0.33, 0.17]].map(([lx, lz], li) => (
                <mesh key={li} position={[lx, 0.28, lz]}><boxGeometry args={[0.05, 0.54, 0.05]} /><meshStandardMaterial color="#3c424c" /></mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
      {/* Open Blue Notebook on Aravind's Desk */}
      <mesh position={[0.05, 0.62, 1.48]} rotation={[0, 0.12, 0]}><boxGeometry args={[0.32, 0.03, 0.24]} /><meshStandardMaterial color={freeze ? '#8ea0b8' : '#3272cf'} /></mesh>

      {/* Fallen Yellow Pencil + Frozen Golden Spark Motes 10cm above Open Front Center Aisle Floor (100% Unobstructed ECU!) */}
      {t >= 76.25 && t < 78.50 && (
        <group position={[-0.35, 0.10, -1.20]} rotation={[0.16, 0.45, 0.24]}>
          <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, 0.36, 8]} /><meshStandardMaterial color="#f5c638" /></mesh>
          <mesh position={[0.20, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.022, 0.07, 8]} /><meshStandardMaterial color="#2a2420" /></mesh>
          <mesh position={[-0.19, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.024, 0.024, 0.05, 8]} /><meshStandardMaterial color="#e87a84" /></mesh>
          {[[-0.15, 0.07, 0.06], [0.11, 0.11, -0.05], [0.17, -0.02, 0.08], [-0.06, 0.14, 0.04], [0.02, -0.05, 0.10]].map(([sx, sy, sz], si) => (
            <mesh key={si} position={[sx, sy, sz]}><sphereGeometry args={[0.018, 6, 6]} /><meshBasicMaterial color="#fff8b0" /></mesh>
          ))}
        </group>
      )}

      {/* Overhead Heavy Teak Roof Beam + Brass Chandelier */}
      {(() => {
        const dropK = t < 64.20 ? 0 : t < 75.15 ? Math.min(0.95, (t - 64.20) * 0.55) : 0.95;
        const lower = t >= 78.20 ? Math.min(1, (t - 78.20) / 3.5) : 0;
        const by = 3.15 - dropK * 1.62 - lower * 0.85;
        return <group position={[-0.85, by, 1.35]} rotation={[0.08, 0, (1 - lower) * dropK * 0.28]}>
          <mesh castShadow><boxGeometry args={[2.5, 0.34, 0.34]} /><Mat p={tex.wood} c={freeze ? '#6c7684' : '#54361d'} r={0.90} /></mesh>
          <mesh position={[0, -0.28, 0]}><cylinderGeometry args={[0.38, 0.14, 0.22, 10]} /><meshStandardMaterial color={freeze ? '#a6b2c2' : '#e8b848'} metalness={0.55} roughness={0.52} /></mesh>
        </group>;
      })()}
    </group>

    <FaceKey n={setupAt(t).shot} cam={cam} i={freeze ? 0.95 : zone === 'bedroom' ? 2.2 : zone === 'alley' ? 1.9 : 1.55} />
  </>;
};

// ---------------------------------------------------------------- SetAfter: Characters, Generated VFX Sprites & Shimmer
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

    {/* 3.00..4.75: REAL Animated Multi-Card Fire Pillar erupting beside Vikram at brick cafe table (ZERO cones!) */}
    {t >= 3.00 && t < 4.75 && vikram && (
      <RealFirePillar pos={[vikram.p[0] - 0.36, 0.85, vikram.p[2] + 0.45]} t={t} scale={1.08} />
    )}

    {/* 4.75..7.60: Blue-Whistle Levitating Books & Steel Tiffin Box inside Swirling Cyan Wind Vortex! */}
    {t >= 4.75 && t < 7.60 && blueKid && (
      <group position={[blueKid.p[0] + 0.65, 1.48 + Math.sin(t * 4) * 0.10, blueKid.p[2] + 0.35]}>
        <mesh rotation={[0.4, t * 2, 0.2]}><boxGeometry args={[0.30, 0.09, 0.36]} /><meshStandardMaterial color="#2578e0" /></mesh>
        <mesh position={[0.24, 0.28, -0.06]} rotation={[-0.3, -t * 2, 0.1]}><boxGeometry args={[0.26, 0.08, 0.32]} /><meshStandardMaterial color="#e84838" /></mesh>
        <mesh position={[-0.18, 0.22, 0.14]} rotation={[0.2, t * 1.5, 0]}><cylinderGeometry args={[0.11, 0.11, 0.18, 12]} /><meshStandardMaterial color="#dce4ee" metalness={0.5} roughness={0.35} /></mesh>
        <mesh position={[0, -0.18, 0]} rotation={[0, t * 3, 0]}>
          <planeGeometry args={[1.35, 1.35]} />
          <meshBasicMaterial map={FX_TEX.windVortex[Math.floor(t * 8) % 2]} transparent alphaTest={0.04}
            side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
        </mesh>
      </group>
    )}

    {/* 7.60..10.25: Gold-Harmonic Ananya Blooming Multi-Petal Golden Rose over Wide Stone Fountain */}
    {t >= 7.60 && t < 10.25 && (
      <group position={[2.55, 0.72, 2.15]}>
        <mesh position={[0, -0.08, 0]}><cylinderGeometry args={[0.12, 0.09, 0.16, 10]} /><meshStandardMaterial color="#a65838" /></mesh>
        {Array.from({length: 6}, (_, pi) => {
          const ang = (pi / 6) * Math.PI * 2 + t * 0.6;
          return <mesh key={pi} position={[Math.cos(ang) * 0.09, 0.08, Math.sin(ang) * 0.09]} rotation={[0.5, ang, 0]}>
            <sphereGeometry args={[0.075, 8, 6]} /><meshStandardMaterial color="#ffe44d" emissive="#ffc024" emissiveIntensity={1.5} />
          </mesh>;
        })}
        <mesh position={[0, 0.12, 0]}><planeGeometry args={[0.72, 0.72]} /><meshBasicMaterial map={tex.glow} color="#ffe072" transparent opacity={0.78} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}

    {/* 21.15..30.00: Shining Silver Lock Pendant (h3 in courtyard & n1 in bedroom) */}
    {t >= 21.15 && t < 23.60 && aravind && (
      <group position={[aravind.p[0] - 0.12, 1.06, aravind.p[2] + 0.34]}>
        <mesh><octahedronGeometry args={[0.075, 0]} /><meshStandardMaterial color="#eef5ff" emissive="#bfe0ff" emissiveIntensity={1.6} /></mesh>
        <mesh><planeGeometry args={[0.36, 0.36]} /><meshBasicMaterial map={tex.glow} color="#d6eeff" transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}
    {t >= 23.60 && t < 28.45 && dad && (
      <mesh position={[dad.p[0] - 0.30, 0.88, dad.p[2] - 0.02]}>
        <octahedronGeometry args={[0.075, 0]} /><meshStandardMaterial color="#e8f2ff" emissive="#b8d8ff" emissiveIntensity={1.5} />
      </mesh>
    )}

    {/* 45.40..51.45: Breath Shimmer -> Frozen Iron Sign Ripple & Floating Dust Sparks */}
    {t >= 45.40 && t < 48.80 && aravind && (
      <mesh position={[aravind.p[0] + 0.28, 1.15, aravind.p[2] + 0.22]}>
        <planeGeometry args={[0.45, 0.45]} /><meshBasicMaterial map={tex.glow} color="#fff9df" transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    )}
    {/* 48.80..51.45: Suspended Glowing Wind/Mist Swirl & Floating Gold Sparks Around Frozen Iron Sign */}
    {t >= 48.80 && t < 51.45 && (
      <group position={[28.65, 1.05, 0.15]}>
        <mesh rotation={[Math.PI / 2.2, 0, 0.3]}>
          <planeGeometry args={[1.95, 1.95]} />
          <meshBasicMaterial map={FX_TEX.windVortex[0]} color="#fff3b8" transparent alphaTest={0.04} opacity={0.78}
            side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
        </mesh>
        {Array.from({length: 8}, (_, si) => (
          <mesh key={si} position={[Math.cos(si * 0.9) * 0.72, 0.25 + (si % 3) * 0.22, Math.sin(si * 1.1) * 0.45]}>
            <sphereGeometry args={[0.025, 6, 6]} /><meshBasicMaterial color="#fff6c0" />
          </mesh>
        ))}
      </group>
    )}

    {/* 57.85..82.65: REAL Blazing Fireball Vortex (`fire_orb_0..3.png`) in Classroom -> Freezes & Shrinks in c6b! */}
    {t >= 57.85 && t < 82.65 && vikram && (() => {
      const thrown = t >= 63.85;
      const stopped = t >= 75.10;
      const k = thrown ? Math.min(1, (t - 63.85) / 0.65) : 0;
      const fx = stopped ? 0.28 : thrown ? 1.52 - k * 2.40 : vikram.p[0] - 0.34;
      const fy = stopped ? 1.72 - Math.min(0.42, (t - 78.20 > 0 ? (t - 78.20) * 0.12 : 0)) : thrown ? 1.28 + k * 0.72 : 1.22;
      const fz = stopped ? -26.80 : thrown ? -28.15 + k * 1.35 : vikram.p[2] + 0.34;
      const sc = stopped ? Math.max(0.38, 0.74 * (1 - Math.min(0.48, (t - 75.10) * 0.15))) : 0.72;
      return <RealFireOrb pos={[fx, fy, fz]} t={t} scale={sc} frozen={stopped} />;
    })()}

    {/* 74.45..82.65: Aravind Radiant White-Gold Pendant Crest + Ref #2 Radial Awakening Aura & Shockwave */}
    {t >= 74.45 && t < 82.65 && aravind && (
      <group position={[aravind.p[0], 1.15, aravind.p[2] - 0.17]}>
        <mesh><octahedronGeometry args={[0.032, 0]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh><planeGeometry args={[0.38, 0.38]} /><meshBasicMaterial map={tex.glow} color="#fff9df" transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
        <mesh position={[0, 0.06, 0.35]} rotation={[0, 0, (t - 74.45) * 1.4]}>
          <planeGeometry args={[1.65, 1.65]} />
          <meshBasicMaterial map={FX_TEX.windVortex[1]} color="#e8f8ff" transparent alphaTest={0.04} opacity={0.55}
            side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
        </mesh>
      </group>
    )}
    {nilluWave >= 0 && nilluWave < 1 && aravind && (
      <group position={[aravind.p[0], 1.28, aravind.p[2]]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[0.3 + nilluWave * 6.5, 0.54 + nilluWave * 6.8, 36]} />
          <meshBasicMaterial color="#fff9d8" side={THREE.DoubleSide} transparent opacity={Math.max(0, 0.88 * (1 - nilluWave))} depthWrite={false} /></mesh>
      </group>
    )}

    {/* 85.00..93.50: Blue Notebook Returned by Smiling Ananya */}
    {t >= 85.00 && t < 93.00 && goldGirl && (
      <mesh position={[goldGirl.p[0] + 0.24, 0.88, goldGirl.p[2] - 0.12]} rotation={[0.45, 0.3, 0]}>
        <boxGeometry args={[0.24, 0.30, 0.05]} /><meshStandardMaterial color="#2a68c4" roughness={0.65} />
      </mesh>
    )}
  </>;
};
