// 23_nillu_white_voice — Studio-Grade 360° Environments, Horizon Scattering & Clouds,
// Carved Granite+Bronze Statue, Full Enclosed Rooms, Real VFX Fire/Wind Sprites & Logical Bullet-Time Physics.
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

// ---------------------------------------------------------------- Preloaded Generated VFX & Portrait Assets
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
const seg = (t: number, t0: number, t1: number) => Math.max(0, Math.min(1, (t - t0) / Math.max(0.001, t1 - t0)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 1.65, c = '#fff2d6'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.45);
  return <pointLight position={[s.x + d.x * 1.45, s.y + 0.72, s.z + d.z * 1.45]} intensity={i} distance={6.8} decay={1.5} color={c} />;
};

// ---------------------------------------------------------------- PBR CanvasTexture Factory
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
    g.fillStyle = '#8b9978'; g.fillRect(0, 0, w, h);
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
    g.fillStyle = '#365886'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(232,240,250,0.22)';
    for (let i = 0; i < w; i += 64) { g.fillRect(i, 0, 28, h); g.fillRect(0, i, w, 28); }
    g.fillStyle = 'rgba(244,196,82,0.28)';
    for (let i = 10; i < w; i += 64) { g.fillRect(i, 0, 6, h); g.fillRect(0, i, w, 6); }
  }), 2, 2);
}
function woodMaps(hex = '#8a5d34'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(409);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) {
      const y = p * 86; g.fillStyle = shade(hex, (R() - 0.5) * 0.14); g.fillRect(0, y, w, 84);
      g.fillStyle = shade(hex, -0.26); g.fillRect(0, y + 83, w, 3);
    }
    for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(40,22,10,0.12)'; g.fillRect(R() * w, R() * h, 14 + R() * 24, 2); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#7c7c7c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = '#a4a4a4'; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#a2a2a2'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function graniteMaps(hex = '#5e6672'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(431);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.20); g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 4); }
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) {
      g.strokeStyle = shade(hex, -0.25); g.lineWidth = 3;
      g.strokeRect(x * 128 + (y % 2 ? 32 : 0), y * 64, 128, 64);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#686868'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { const v = Math.round(70 + R() * 90); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b6b6b6'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function paintSky(top: string, mid: string, hor: string, ground: string, sunY = 0.44): HTMLCanvasElement {
  return canvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, top); gr.addColorStop(0.32, mid); gr.addColorStop(0.50, hor); gr.addColorStop(1.00, ground);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // Atmospheric horizon scattering band + radiant clouds
    const sunGr = g.createRadialGradient(w * 0.72, h * sunY, 12, w * 0.72, h * sunY, 220);
    sunGr.addColorStop(0.0, 'rgba(255,250,224,0.88)');
    sunGr.addColorStop(0.35, 'rgba(255,216,148,0.42)');
    sunGr.addColorStop(1.0, 'rgba(255,200,130,0)');
    g.fillStyle = sunGr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.72)';
    for (const [cx, cy, rw, rh] of [[160, 120, 105, 30], [420, 95, 130, 34], [690, 128, 98, 28], [910, 105, 90, 26]]) {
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

function paintShaft(): THREE.CanvasTexture {
  return tex(canvas(64, 256, (g, w, h) => {
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0, 'rgba(255,244,210,0.45)'); vg.addColorStop(1, 'rgba(255,235,180,0)');
    g.fillStyle = vg; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'destination-in';
    const hg = g.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(0.5, 'rgba(0,0,0,1)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = hg; g.fillRect(0, 0, w, h);
  }));
}

type TexSet = {
  skyDay: THREE.CanvasTexture; skyGolden: THREE.CanvasTexture; skyDusk: THREE.CanvasTexture;
  cobble: Pb; plazaTile: Pb; plasterWarm: Pb; halfTimber: Pb; plasterBlue: Pb; plasterPink: Pb;
  wood: Pb; wallpaper: Pb; granite: Pb; quilt: THREE.CanvasTexture;
  signAcademy: THREE.CanvasTexture; signStatue: THREE.CanvasTexture; signShop: THREE.CanvasTexture;
  signDanger: THREE.CanvasTexture; chalkboard: THREE.CanvasTexture; glow: THREE.CanvasTexture; shaft: THREE.CanvasTexture;
};

function makeAllTex(): TexSet {
  return {
    skyDay: tex(paintSky('#2a6ec9', '#75b5f2', '#ffebc4', '#94a684', 0.43)),
    skyGolden: tex(paintSky('#4365b8', '#e69f68', '#ffd88e', '#9c8364', 0.46)),
    skyDusk: tex(paintSky('#242b5c', '#584c88', '#e68c64', '#504652', 0.48)),
    cobble: pbrOf(cobbleMaps('#8e96a3', '#535964'), 34, 34),
    plazaTile: pbrOf(cobbleMaps('#bec6d2', '#7d8594'), 24, 24),
    plasterWarm: pbrOf(plasterMaps('#f5e4c4'), 2, 2),
    halfTimber: pbrOf(halfTimberMaps('#f3e3c6', '#563922'), 2, 1),
    plasterBlue: pbrOf(plasterMaps('#d6e8f8'), 2, 2),
    plasterPink: pbrOf(plasterMaps('#f7d8d2'), 2, 2),
    wood: pbrOf(woodMaps('#855832'), 2, 2),
    wallpaper: pbrOf(wallpaperMaps(), 3, 2),
    granite: pbrOf(graniteMaps('#5d6572'), 2, 2),
    quilt: plaidQuiltTex(),
    signAcademy: paintSign('#1c3058', '#f2c14e', 'ஆரா அகாடமி', 'AURA VOICE ACADEMY'),
    signStatue: paintSign('#1d222b', '#e8c456', 'முதல் குரல்', 'THE FIRST VOICE'),
    signShop: paintSign('#224d36', '#ffd25a', 'சக்தி ஸ்டோர்ஸ்', 'SAKTHI STORES'),
    signDanger: paintSign('#94231e', '#ffd440', 'கட்டிட வேலை', 'HEAVY IRON SIGN'),
    chalkboard: paintChalkboard(),
    glow: paintGlow(),
    shaft: paintShaft(),
  };
}

const Mat: React.FC<{p: Pb; c?: string; r?: number; b?: number; m?: number}> = ({p, c = '#ffffff', r = 0.84, b = 0.04, m = 0}) =>
  <meshStandardMaterial map={p.map} bumpMap={p.bump} bumpScale={b} roughnessMap={p.rough} roughness={r} metalness={m} color={c} />;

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

// 360-deg Far Horizon Hills, Outer Town Houses, Clouds & Blossom Trees
const TOWN_RING: [number, number, number, number, number][] = [
  [-17, -14, 7.2, 5.4, 0.25], [17, -14, 7.0, 5.2, -0.25],
  [-21, -2, 6.2, 4.8, 1.45], [-20, 10, 6.6, 5.0, 1.75],
  [-14, 18, 6.0, 4.8, 2.75], [0, 20, 6.8, 5.4, 3.12], [14, 18, 6.2, 5.0, -2.75],
  [21, 9, 6.4, 4.8, -1.75], [20, -3, 6.0, 4.8, -1.45],
];
const OUTER_HORIZON_BUILDINGS: [number, number, number, number, string][] = Array.from({length: 18}, (_, i) => {
  const a = (i / 18) * Math.PI * 2;
  const r = 48 + (i % 3) * 8;
  return [Math.cos(a) * r, Math.sin(a) * r, 5 + (i % 4) * 2.5, 6 + (i % 3) * 2, ['#a7b8c9', '#b8b0a8', '#98adc4'][i % 3]];
});
const TREE_RING: [number, number, string][] = [
  [-9.5, -6.5, '#ff6d78'], [9.5, -6.5, '#d67eff'], [-11.5, 4.5, '#3fa84a'], [11.5, 4.5, '#ff9848'],
  [-5.5, 9.5, '#46b450'], [5.5, 9.5, '#e678ff'], [-14.0, -10.5, '#ff8e58'], [14.0, -10.0, '#46b450'],
];
const CLOUD_RING: [number, number, number, number][] = [
  [-28, 22, -45, 5.5], [18, 26, -55, 6.2], [52, 24, -18, 5.0], [-52, 25, 18, 5.4],
  [-16, 28, 52, 6.0], [32, 23, 46, 5.2], [44, 21, -48, 5.8], [-42, 22, -32, 5.0],
];

// ---------------------------------------------------------------- SetBefore: Full 360° Horizon World + Enclosed Rooms
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const isFinale = t >= 85.00;
  const zone = t < 23.60 || isFinale ? 'courtyard' : t < 38.85 ? 'bedroom' : t < 55.00 ? 'alley' : 'classroom';
  const freeze = t >= 76.30 && t < 82.65;
  const skyTex = zone === 'alley' ? tex.skyDusk : isFinale ? tex.skyGolden : tex.skyDay;

  return <>
    <hemisphereLight
      intensity={freeze ? 0.65 : zone === 'bedroom' ? 0.42 : zone === 'alley' ? 0.65 : isFinale ? 1.25 : 1.15}
      color={freeze ? '#a8bcd4' : zone === 'alley' ? '#a4b2dc' : zone === 'bedroom' ? '#ffd9a8' : isFinale ? '#ffe2a6' : '#cfe6ff'}
      groundColor={freeze ? '#465264' : zone === 'bedroom' ? '#3a2c22' : isFinale ? '#9c7d52' : '#7a6852'} />
    <directionalLight
      position={[16, isFinale ? 9 : 14, 10]}
      intensity={freeze ? 0.48 : zone === 'bedroom' ? 0.42 : zone === 'alley' ? 0.78 : isFinale ? 1.95 : 1.65}
      color={freeze ? '#bfd4ea' : zone === 'alley' ? '#ffbc82' : isFinale ? '#ffd78c' : '#fff3dc'} castShadow />
    <directionalLight position={[-12, 8, -10]} intensity={0.72} color="#9ec4ff" />

    {/* 360-deg Horizon SkyDome + Distant Mist Hills + Volumetric Sun Disc + Ground */}
    <mesh><sphereGeometry args={[155, 32, 20]} />
      <meshBasicMaterial map={skyTex} color={zone === 'bedroom' ? '#141a30' : '#ffffff'} side={THREE.BackSide} depthWrite={false} /></mesh>
    {zone !== 'bedroom' && zone !== 'classroom' && (
      <group>
        {/* Glowing Sun Orb & 3D Floating Puffy Clouds */}
        <mesh position={[38, isFinale ? 16 : 28, -58]}>
          <sphereGeometry args={[4.5, 16, 12]} />
          <meshBasicMaterial color={zone === 'alley' ? '#ff9d64' : isFinale ? '#ffe492' : '#fff8e2'} fog={false} />
        </mesh>
        {CLOUD_RING.map(([cx, cy, cz, cs], ci) => (
          <group key={ci} position={[cx, cy, cz]}>
            <mesh><sphereGeometry args={[cs, 10, 8]} /><meshBasicMaterial color={zone === 'alley' ? '#7b7496' : isFinale ? '#ffebd0' : '#ffffff'} transparent opacity={0.90} /></mesh>
            <mesh position={[cs * 0.72, -cs * 0.18, 0]}><sphereGeometry args={[cs * 0.72, 10, 8]} /><meshBasicMaterial color={zone === 'alley' ? '#756e90' : isFinale ? '#ffe2c2' : '#f4f8ff'} transparent opacity={0.86} /></mesh>
          </group>
        ))}
        {/* Distant Horizon Mountain/Hill Silhouette Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <circleGeometry args={[150, 56]} /><Mat p={tex.cobble} c={freeze ? '#8e98a8' : '#ffffff'} r={0.86} />
        </mesh>
        {OUTER_HORIZON_BUILDINGS.map(([ox, oz, oh, ow, ocol], oi) => (
          <mesh key={oi} position={[ox, oh / 2, oz]}>
            <boxGeometry args={[ow, oh, ow * 0.8]} />
            <meshStandardMaterial color={zone === 'alley' ? '#3d455e' : ocol} roughness={0.92} />
          </mesh>
        ))}
      </group>
    )}
    {(zone === 'bedroom' || zone === 'classroom') && (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[150, 48]} /><Mat p={tex.cobble} c={freeze ? '#8e98a8' : '#ffffff'} r={0.86} />
      </mesh>
    )}

    {/* ======================== ZONE 1: CASTLE ACADEMY COURTYARD (origin) ======================== */}
    <group>
      {/* Crisp Stone Tile Courtyard Apron */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 0]} receiveShadow>
        <circleGeometry args={[14.5, 48]} /><Mat p={tex.plazaTile} r={0.82} />
      </mesh>
      {/* Aura Academy Castle Hall + Twin Turret Spires */}
      <mesh position={[0, 3.8, -12.4]} castShadow><boxGeometry args={[21, 7.6, 2.2]} /><Mat p={tex.halfTimber} r={0.82} /></mesh>
      <mesh position={[0, 7.9, -12.4]}><boxGeometry args={[21.8, 0.7, 2.6]} /><meshStandardMaterial color="#b34132" roughness={0.75} /></mesh>
      <mesh position={[0, 9.8, -12.4]} castShadow><boxGeometry args={[4.4, 3.4, 2.4]} /><Mat p={tex.granite} c="#c4cad4" /></mesh>
      <mesh position={[0, 12.8, -12.4]}><coneGeometry args={[2.8, 2.8, 4]} /><meshStandardMaterial color="#2a5a9c" roughness={0.62} /></mesh>
      {[-9.2, 9.2].map((tx, i) => (
        <group key={i} position={[tx, 0, -12.2]}>
          <mesh position={[0, 5.2, 0]}><cylinderGeometry args={[1.6, 1.8, 10.4, 12]} /><Mat p={tex.granite} c="#bcc4cf" /></mesh>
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

      {/* Volumetric Sun Rays streaming diagonally across Plaza & Statue (extra radiant in Finale!) */}
      {[[-2.5, -3.5], [2.0, -1.5], [0.2, 1.5]].map(([sx, sz], si) => (
        <mesh key={si} position={[sx, 4.4, sz]} rotation={[0.18, 0.35, -0.32]}>
          <planeGeometry args={[2.8, 10.5]} />
          <meshBasicMaterial map={tex.shaft} color={isFinale ? '#ffd778' : '#fff4d6'}
            transparent opacity={isFinale ? 0.34 : 0.18} side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
        </mesh>
      ))}

      {/* Cozy Brick Townhouse for h1 Hero Doorway */}
      <group position={[-6.80, 0, 2.10]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 2.4, 0]} castShadow><boxGeometry args={[4.4, 4.8, 2.6]} /><Mat p={tex.halfTimber} c="#e4bfa4" /></mesh>
        <mesh position={[0, 5.2, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[3.4, 1.9, 4]} /><meshStandardMaterial color="#a64234" roughness={0.78} /></mesh>
        <mesh position={[0, 1.25, 1.32]}><boxGeometry args={[1.35, 2.5, 0.14]} /><Mat p={tex.wood} c="#5a3822" /></mesh>
        <mesh position={[1.35, 2.6, 1.32]}><planeGeometry args={[1.05, 1.2]} /><meshStandardMaterial color="#406694" roughness={0.3} /></mesh>
        <mesh position={[1.35, 1.95, 1.44]}><boxGeometry args={[1.18, 0.24, 0.28]} /><meshStandardMaterial color="#ff7280" /></mesh>
      </group>

      {/* Brick Cafe Table for w1 Fire Showcase */}
      <group position={[-3.95, 0, -2.25]}>
        <mesh position={[0, 0.72, 0]} castShadow><boxGeometry args={[1.15, 0.12, 0.85]} /><Mat p={tex.wood} /></mesh>
        <mesh position={[-0.45, 0.36, -0.32]}><boxGeometry args={[0.10, 0.72, 0.10]} /><meshStandardMaterial color="#363942" /></mesh>
        <mesh position={[0.45, 0.36, 0.32]}><boxGeometry args={[0.10, 0.72, 0.10]} /><meshStandardMaterial color="#363942" /></mesh>
      </group>

      {/* Low Open Stone Garden Planter for w3 Blooming Flower (clearly separated from Fountain & characters!) */}
      <group position={[2.25, 0, 2.35]}>
        <mesh position={[0, 0.18, 0]} castShadow><cylinderGeometry args={[0.52, 0.58, 0.36, 14]} /><Mat p={tex.granite} c="#b88464" /></mesh>
        <mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.44, 0.44, 0.06, 14]} /><meshStandardMaterial color="#3d291a" roughness={0.95} /></mesh>
        {/* Multi-petal animated flower blooming from drooped dark bud (t<8.2) to bright radiant golden rose! */}
        {(() => {
          const bloomK = t < 8.15 ? 0 : Math.min(1, (t - 8.15) / 1.15);
          const tilt = (1 - bloomK) * 0.55;
          return <group position={[0, 0.38, 0]} rotation={[tilt, 0, 0]}>
            <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.025, 0.032, 0.32, 8]} /><meshStandardMaterial color={bloomK > 0.3 ? '#3b9c42' : '#585c38'} /></mesh>
            <group position={[0, 0.34, 0]} scale={[0.75 + bloomK * 0.45, 0.75 + bloomK * 0.45, 0.75 + bloomK * 0.45]}>
              {Array.from({length: 6}, (_, pi) => {
                const ang = (pi / 6) * Math.PI * 2 + t * 0.4;
                const open = 0.25 + bloomK * 0.65;
                return <mesh key={pi} position={[Math.cos(ang) * 0.09 * open, 0.04, Math.sin(ang) * 0.09 * open]} rotation={[open, ang, 0]}>
                  <sphereGeometry args={[0.065, 8, 6]} />
                  <meshStandardMaterial color={bloomK > 0.2 ? '#ffe44d' : '#786e46'} emissive={bloomK > 0.2 ? '#ffb820' : '#000000'} emissiveIntensity={bloomK * 1.4} />
                </mesh>;
              })}
              {bloomK > 0.25 && (
                <mesh position={[0, 0.05, 0]}><planeGeometry args={[0.55, 0.55]} /><meshBasicMaterial map={tex.glow} color="#ffe070" transparent opacity={0.68 * bloomK} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
              )}
            </group>
          </group>;
        })()}
      </group>

      {/* SCULPTED WEATHERED GRANITE & ANTIQUE BRONZE "MUTHAL KURAL" MONUMENT (z = -5.80 — ZERO snow blocks!) */}
      <group position={[0, 0, -5.80]}>
        <mesh position={[0, 0.25, 0]} castShadow><boxGeometry args={[2.9, 0.50, 2.7]} /><Mat p={tex.granite} c="#4b535e" /></mesh>
        <mesh position={[0, 0.72, 0]} castShadow><boxGeometry args={[2.4, 0.46, 2.2]} /><Mat p={tex.granite} c="#5b6472" /></mesh>
        <mesh position={[0, 1.24, 0]} castShadow><boxGeometry args={[1.9, 0.62, 1.7]} /><Mat p={tex.granite} c="#6d7684" /></mesh>
        {/* Bronze Trim Collar & Engraved Plaque */}
        <mesh position={[0, 1.56, 0]}><boxGeometry args={[1.98, 0.08, 1.78]} /><meshStandardMaterial color="#b08a46" metalness={0.55} roughness={0.42} /></mesh>
        <mesh position={[0, 1.22, 0.87]}><planeGeometry args={[1.55, 0.46]} /><meshStandardMaterial map={tex.signStatue} roughness={0.58} /></mesh>
        {/* Articulated Antique Bronze Hero Legs, Robe Skirt, Armored Torso & Flowing Dark Cape */}
        <mesh position={[-0.24, 2.04, 0]} castShadow><cylinderGeometry args={[0.18, 0.22, 0.90, 10]} /><meshStandardMaterial color="#7e6a4a" metalness={0.45} roughness={0.52} /></mesh>
        <mesh position={[0.24, 2.04, 0]} castShadow><cylinderGeometry args={[0.18, 0.22, 0.90, 10]} /><meshStandardMaterial color="#7e6a4a" metalness={0.45} roughness={0.52} /></mesh>
        <mesh position={[0, 2.90, 0]} castShadow><cylinderGeometry args={[0.48, 0.38, 1.02, 12]} /><meshStandardMaterial color="#8d7652" metalness={0.48} roughness={0.48} /></mesh>
        <mesh position={[0, 3.04, 0.39]}><octahedronGeometry args={[0.14, 0]} /><meshStandardMaterial color="#e8f2ff" emissive="#ffffff" emissiveIntensity={0.65} /></mesh>
        <mesh position={[0, 2.52, -0.34]} rotation={[0.16, 0, 0]}><boxGeometry args={[1.05, 1.62, 0.14]} /><meshStandardMaterial color="#4e525c" metalness={0.35} roughness={0.62} /></mesh>
        {/* Articulated Sculpted Bronze Arms Raised Skyward */}
        <mesh position={[-0.64, 3.18, 0.14]} rotation={[-0.55, 0, 0.48]} castShadow><cylinderGeometry args={[0.14, 0.16, 0.96, 10]} /><meshStandardMaterial color="#8e7854" metalness={0.48} roughness={0.48} /></mesh>
        <mesh position={[0.64, 3.18, 0.14]} rotation={[-0.55, 0, -0.48]} castShadow><cylinderGeometry args={[0.14, 0.16, 0.96, 10]} /><meshStandardMaterial color="#8e7854" metalness={0.48} roughness={0.48} /></mesh>
        {/* Chiseled Bronze Legend Head + Crown Band + Glowing White Eyes + Courtyard Bird */}
        <mesh position={[0, 3.74, 0]} castShadow><cylinderGeometry args={[0.34, 0.32, 0.68, 14]} /><meshStandardMaterial color="#96805c" metalness={0.45} roughness={0.46} /></mesh>
        <mesh position={[0, 3.96, 0]}><cylinderGeometry args={[0.36, 0.36, 0.12, 14]} /><meshStandardMaterial color="#c89e48" metalness={0.62} roughness={0.38} /></mesh>
        {[-0.12, 0.12].map((ex, i) => (
          <mesh key={i} position={[ex, 3.74, 0.33]}><sphereGeometry args={[0.048, 8, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
        ))}
        <group position={[0.24, 4.18, 0.04]} rotation={[0, -0.5, 0]}>
          <mesh><boxGeometry args={[0.15, 0.13, 0.22]} /><meshStandardMaterial color="#7d96b6" /></mesh>
          <mesh position={[0, 0.10, 0.09]}><sphereGeometry args={[0.07, 8, 8]} /><meshStandardMaterial color="#8da6c6" /></mesh>
          <mesh position={[0, 0.09, 0.17]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.028, 0.07, 6]} /><meshStandardMaterial color="#e8a438" /></mesh>
        </group>
      </group>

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

    {/* ======================== ZONE 2: FULLY ENCLOSED BEDROOM + LIT NIGHT HALLWAY (x = -28) ======================== */}
    <group position={[-28, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1.8]} receiveShadow><planeGeometry args={[8.6, 12.0]} /><Mat p={tex.wood} c="#6d4c32" /></mesh>
      {/* Full N, W, E, S walls & wooden ceiling (South wall pushed to z=+7.6 so n1/n3 cameras stay 100% inside room!) */}
      <mesh position={[0, 2.0, -3.7]}><boxGeometry args={[8.6, 4.1, 0.25]} /><Mat p={tex.wallpaper} /></mesh>
      <mesh position={[-4.2, 2.0, 1.9]}><boxGeometry args={[0.25, 4.1, 11.8]} /><Mat p={tex.wallpaper} /></mesh>
      <mesh position={[0, 4.05, 1.9]}><boxGeometry args={[8.6, 0.25, 11.8]} /><Mat p={tex.wood} c="#4e3725" /></mesh>
      <mesh position={[0, 2.0, 7.6]}><boxGeometry args={[8.6, 4.1, 0.25]} /><Mat p={tex.wallpaper} /></mesh>
      {/* Right Wall Split Around Hallway Doorway (x=+3.2, z=-0.75) */}
      <mesh position={[3.2, 2.0, -2.55]}><boxGeometry args={[0.22, 4.1, 2.25]} /><Mat p={tex.wallpaper} /></mesh>
      <mesh position={[3.2, 2.0, 3.80]}><boxGeometry args={[0.22, 4.1, 7.75]} /><Mat p={tex.wallpaper} /></mesh>
      <mesh position={[3.2, 3.35, -0.75]}><boxGeometry args={[0.22, 1.35, 1.38]} /><Mat p={tex.wallpaper} /></mesh>
      {/* Enclosed Lit Wooden Night Hallway beyond Doorway (NO BLACK VOID!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.2, 0.01, -0.75]}><planeGeometry args={[4.2, 2.4]} /><Mat p={tex.wood} c="#5a3e28" /></mesh>
      <mesh position={[5.2, 2.0, -1.95]}><boxGeometry args={[4.2, 4.0, 0.20]} /><Mat p={tex.plasterWarm} c="#7a6d5e" /></mesh>
      <mesh position={[5.2, 2.0, 0.45]}><boxGeometry args={[4.2, 4.0, 0.20]} /><Mat p={tex.plasterWarm} c="#7a6d5e" /></mesh>
      <mesh position={[7.2, 2.0, -0.75]}><boxGeometry args={[0.20, 4.0, 2.4]} /><Mat p={tex.plasterWarm} c="#665b4e" /></mesh>
      <pointLight position={[5.2, 2.8, -0.75]} intensity={1.8} distance={7.5} color="#a6c2f0" />

      {/* Framed Family Portrait Photo + Moonlit Bedroom Window */}
      <mesh position={[-1.4, 2.15, -3.55]}><boxGeometry args={[1.12, 1.32, 0.06]} /><meshStandardMaterial color="#b08438" roughness={0.5} /></mesh>
      <mesh position={[-1.4, 2.15, -3.51]}><planeGeometry args={[0.96, 1.14]} /><meshStandardMaterial map={FX_TEX.familyPortrait} roughness={0.65} /></mesh>
      <mesh position={[1.45, 2.20, -3.54]}><planeGeometry args={[1.35, 1.55]} /><meshBasicMaterial color="#1f2e58" /></mesh>
      {/* Raised Bed whose Top Mattress sits at EXACT y = 0.56 matching Aravind seated ON TOP! */}
      <mesh position={[-0.45, 0.22, 0.15]} castShadow><boxGeometry args={[2.1, 0.44, 1.40]} /><meshStandardMaterial color="#583c2a" roughness={0.8} /></mesh>
      <mesh position={[-1.44, 0.68, 0.15]}><boxGeometry args={[0.14, 1.15, 1.42]} /><Mat p={tex.wood} /></mesh>
      <mesh position={[-0.45, 0.50, 0.15]}><boxGeometry args={[1.95, 0.12, 1.30]} /><meshStandardMaterial map={tex.quilt} roughness={0.88} /></mesh>
      <mesh position={[-1.12, 0.63, 0.15]}><boxGeometry args={[0.45, 0.14, 0.72]} /><meshStandardMaterial color="#f5f0e2" roughness={0.85} /></mesh>
      {/* Bedside Table + Warm Glow Lamp */}
      <mesh position={[1.15, 0.35, -0.65]}><boxGeometry args={[0.56, 0.70, 0.52]} /><Mat p={tex.wood} /></mesh>
      <mesh position={[1.15, 0.90, -0.65]}><coneGeometry args={[0.20, 0.28, 12]} /><meshStandardMaterial color="#ffdf9a" emissive="#ffb042" emissiveIntensity={1.4} /></mesh>
      <pointLight position={[1.15, 1.25, -0.35]} intensity={2.6} distance={7.0} color="#ffc26c" />
    </group>

    {/* ======================== ZONE 3: DUSK MARKET STREET & SAKTHI STORES HINGED DOORWAY (x = +28) ======================== */}
    <group position={[28, 0, 0]}>
      {/* Full Multi-Shop Dusk Street Lining BOTH sides so a0 never hits empty blue fog! */}
      {[-5.2, 7.6].map((sx, si) => (
        <group key={si} position={[sx, 0, -2.8]}>
          <mesh position={[0, 2.2, 0]} castShadow><boxGeometry args={[5.4, 4.4, 2.4]} /><Mat p={si === 0 ? tex.plasterBlue : tex.plasterWarm} c="#9eb0c8" /></mesh>
          <mesh position={[0, 2.5, 1.25]} rotation={[0.38, 0, 0]}><boxGeometry args={[5.2, 0.10, 0.85]} /><meshStandardMaterial color={si === 0 ? '#2f5e8c' : '#9c5a2c'} /></mesh>
        </group>
      ))}
      {/* Opposite-Side Street Shopfront & Warm Glow Streetlamps */}
      <mesh position={[0.5, 2.2, 6.2]}><boxGeometry args={[16.0, 4.4, 2.2]} /><Mat p={tex.halfTimber} c="#b89f86" /></mesh>
      {[-3.2, 4.4].map((lx, li) => (
        <group key={li} position={[lx, 0, 2.6]}>
          <mesh position={[0, 1.8, 0]}><cylinderGeometry args={[0.07, 0.10, 3.6, 8]} /><meshStandardMaterial color="#2c313c" /></mesh>
          <mesh position={[0, 3.7, 0]}><sphereGeometry args={[0.20, 10, 8]} /><meshBasicMaterial color="#ffd688" /></mesh>
          <pointLight position={[0, 3.5, 0]} intensity={2.2} distance={8.0} color="#ffc272" />
        </group>
      ))}

      {/* Sakthi Stores Recessed Interior + Doorframe + Brass Handle + Glass Pane */}
      <mesh position={[1.5, 2.1, -3.55]} castShadow><boxGeometry args={[6.8, 4.2, 1.4]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[-1.4, 2.1, -1.9]}><boxGeometry args={[1.0, 4.2, 2.0]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[4.1, 2.1, -1.9]}><boxGeometry args={[1.6, 4.2, 2.0]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[1.5, 3.35, -0.96]}><boxGeometry args={[5.0, 1.7, 0.25]} /><Mat p={tex.plasterPink} c="#d9a690" /></mesh>
      <mesh position={[1.5, 3.25, -0.82]}><planeGeometry args={[3.4, 0.85]} /><meshStandardMaterial map={tex.signShop} roughness={0.6} /></mesh>
      <mesh position={[1.5, 2.65, -0.60]} rotation={[0.42, 0, 0]}><boxGeometry args={[3.8, 0.08, 0.85]} /><meshStandardMaterial color="#c43b2f" roughness={0.75} /></mesh>
      <pointLight position={[1.5, 2.4, -1.8]} intensity={2.8} distance={8.5} color="#ffd080" />
      <mesh position={[2.65, 1.15, -2.55]}><boxGeometry args={[1.6, 1.8, 0.4]} /><Mat p={tex.wood} /></mesh>
      {/* Real Hinged Door Pivoting Cleanly From Right Jamb (local x=+0.68 -> swings SHUT across frame at t=53.15..54.45!) */}
      <group position={[2.23, 0, -1.0]} rotation={[0, t >= 53.15 ? 1.55 - Math.min(1.50, (t - 53.15) * 1.35) : 1.55, 0]}>
        <group position={[-0.68, 0, 0]}>
          <mesh position={[0, 1.25, 0]}><boxGeometry args={[1.30, 2.5, 0.08]} /><meshStandardMaterial color="#b2dcf7" transparent opacity={0.44} roughness={0.14} /></mesh>
          <mesh position={[0, 0.42, 0]}><boxGeometry args={[1.32, 0.84, 0.09]} /><Mat p={tex.wood} c="#6d4324" /></mesh>
          <mesh position={[-0.68, 1.25, 0]}><boxGeometry args={[0.10, 2.5, 0.10]} /><Mat p={tex.wood} /></mesh>
          <mesh position={[0.68, 1.25, 0]}><boxGeometry args={[0.10, 2.5, 0.10]} /><Mat p={tex.wood} /></mesh>
          {/* Shiny Brass Door Handle */}
          <mesh position={[-0.50, 1.05, 0.08]}><boxGeometry args={[0.05, 0.22, 0.08]} /><meshStandardMaterial color="#f0c248" metalness={0.75} roughness={0.28} /></mesh>
        </group>
      </group>

      {/* REAL LOGICAL IRON SIGNBOARD FALL: Hangs HIGH & shaking at 41.80..44.15 -> Rapid 0.42s plunge at 44.15! */}
      {(() => {
        const rattle = t >= 42.00 && t < 44.15 ? Math.sin(t * 36) * 0.08 : 0;
        const dropK = t < 44.15 ? 0 : t < 44.58 ? Math.min(1, (t - 44.15) / 0.42) : 1;
        const beamY = 3.55 - dropK * 2.15;
        return <group position={[0.65, beamY, -0.10]} rotation={[0, 0, rattle + dropK * 0.22]}>
          <mesh castShadow><boxGeometry args={[1.85, 0.58, 0.18]} /><meshStandardMaterial map={tex.signDanger} roughness={0.62} /></mesh>
          <mesh position={[0, 0.34, 0]}><boxGeometry args={[2.0, 0.10, 0.22]} /><meshStandardMaterial color="#424854" metalness={0.7} roughness={0.45} /></mesh>
          {t >= 41.80 && t < 44.30 && (
            <mesh position={[0.6, 0.45, 0.10]}><planeGeometry args={[0.42, 0.42]} /><meshBasicMaterial map={tex.glow} color="#ffaa42" transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
          )}
        </group>;
      })()}
    </group>

    {/* ======================== ZONE 4: 100% ENCLOSED VOICE ARTS CLASSROOM (z = -28) ======================== */}
    <group position={[0, 0, -28]}>
      {/* Textured Oak Wood Plank Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.4]} receiveShadow><planeGeometry args={[12.4, 12.6]} /><Mat p={tex.wood} c={freeze ? '#95a0b2' : '#be9262'} r={0.92} /></mesh>
      {/* FULL 4 WALLS (N, S, E, W) + TIMBER CEILING ROOF (ZERO exterior castle/sky bleed indoors!) */}
      <mesh position={[0, 2.4, -5.5]}><boxGeometry args={[12.4, 4.9, 0.3]} /><Mat p={tex.plasterWarm} c={freeze ? '#7f8b9c' : '#f0e4cc'} /></mesh>
      <mesh position={[0, 2.4, 5.4]}><boxGeometry args={[12.4, 4.9, 0.3]} /><Mat p={tex.plasterWarm} c={freeze ? '#788496' : '#e8d9bc'} /></mesh>
      <mesh position={[5.95, 2.4, -0.05]}><boxGeometry args={[0.3, 4.9, 12.0]} /><Mat p={tex.plasterWarm} c={freeze ? '#7a8696' : '#ebd9bc'} /></mesh>
      <mesh position={[-5.95, 2.4, -0.05]}><boxGeometry args={[0.3, 4.9, 12.0]} /><Mat p={tex.plasterWarm} c={freeze ? '#7a8696' : '#ebd9bc'} /></mesh>
      <mesh position={[0, 4.85, -0.05]}><boxGeometry args={[12.4, 0.3, 12.2]} /><Mat p={tex.wood} c={freeze ? '#606b7c' : '#6c492d'} /></mesh>

      {/* Sunlit Arched Windows + Diagonal Volumetric Sun Shafts */}
      {[-2.2, 1.4].map((wz, i) => (
        <group key={i} position={[-5.78, 2.25, wz]} rotation={[0, Math.PI / 2, 0]}>
          <mesh><planeGeometry args={[2.1, 2.6]} /><meshBasicMaterial color={freeze ? '#9db0c8' : '#d2ecff'} /></mesh>
          <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.10, 2.6, 0.06]} /><Mat p={tex.wood} /></mesh>
          <mesh position={[0, 0.2, 0.02]}><boxGeometry args={[2.1, 0.10, 0.06]} /><Mat p={tex.wood} /></mesh>
          {!freeze && (
            <mesh position={[0, -0.4, 3.2]} rotation={[0.45, 0, 0]}>
              <planeGeometry args={[2.2, 6.2]} />
              <meshBasicMaterial map={tex.shaft} color="#fff6d4" transparent opacity={0.22} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
            </mesh>
          )}
        </group>
      ))}
      <group position={[5.35, 1.35, -3.2]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh><boxGeometry args={[2.4, 2.7, 0.55]} /><Mat p={tex.wood} c={freeze ? '#6d7785' : '#6c4728'} /></mesh>
        {['#c84238', '#2a72b8', '#e6b234', '#409458'].map((bc, bi) => (
          <mesh key={bi} position={[-0.75 + bi * 0.50, 0.55, 0.28]}><boxGeometry args={[0.36, 0.55, 0.12]} /><meshStandardMaterial color={freeze ? '#8894a6' : bc} /></mesh>
        ))}
      </group>
      <mesh position={[-0.2, 2.58, -5.32]}><planeGeometry args={[4.4, 2.1]} /><meshStandardMaterial map={tex.chalkboard} color={freeze ? '#8ca0b0' : '#ffffff'} roughness={0.82} /></mesh>
      <mesh position={[3.0, 2.68, -5.32]}><boxGeometry args={[1.28, 1.56, 0.06]} /><meshStandardMaterial color={freeze ? '#7a8698' : '#b88c38'} /></mesh>
      <mesh position={[3.0, 2.68, -5.28]}><planeGeometry args={[1.12, 1.38]} /><meshStandardMaterial map={FX_TEX.familyPortrait} color={freeze ? '#96a6bc' : '#ffffff'} roughness={0.68} /></mesh>
      <pointLight position={[0, 4.3, -1.2]} intensity={freeze ? 1.10 : 1.95} distance={18} color={freeze ? '#c6dbf0' : '#fff6e2'} />

      {/* 10 Real Multi-Part Desks */}
      {[-1.85, -0.95, 0.05, 1.05, 1.85].map((dx, di) => (
        <group key={di}>
          {[0.65, 2.05].map((dz, rj) => (
            <group key={rj} position={[dx, 0, dz]}>
              <mesh position={[0, 0.56, 0]} castShadow><boxGeometry args={[0.76, 0.08, 0.44]} /><Mat p={tex.wood} c={freeze ? '#7c8899' : '#9e6d3d'} /></mesh>
              {[[-0.33, -0.17], [0.33, -0.17], [-0.33, 0.17], [0.33, 0.17]].map(([lx, lz], li) => (
                <mesh key={li} position={[lx, 0.28, lz]}><boxGeometry args={[0.05, 0.54, 0.05]} /><meshStandardMaterial color="#3c424c" /></mesh>
              ))}
            </group>
          ))}
        </group>
      ))}

      {/* c6a Frozen Yellow Pencil + Eraser + Desk Leg Detail over Crisp Wood-Plank Floor (76.30..78.50s) */}
      {t >= 76.25 && t < 78.50 && (
        <group position={[-0.35, 0.0, -1.20]}>
          <mesh position={[-0.22, 0.26, -0.25]}><boxGeometry args={[0.06, 0.52, 0.06]} /><meshStandardMaterial color="#38404a" /></mesh>
          <group position={[0, 0.08, 0]} rotation={[0.16, 0.45, 0.24]}>
            <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, 0.36, 8]} /><meshStandardMaterial color="#f5c638" /></mesh>
            <mesh position={[0.20, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.022, 0.07, 8]} /><meshStandardMaterial color="#2a2420" /></mesh>
            <mesh position={[-0.19, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.024, 0.024, 0.05, 8]} /><meshStandardMaterial color="#e87a84" /></mesh>
            <mesh position={[-0.12, -0.02, 0.18]}><boxGeometry args={[0.08, 0.03, 0.05]} /><meshStandardMaterial color="#f0ece0" /></mesh>
          </group>
          <pointLight position={[0, 0.35, 0.2]} intensity={1.4} distance={2.5} color="#fff2c8" />
        </group>
      )}

      {/* LOGICAL BULLET-TIME CRASHING TEAK BEAM:
          Stays intact on ceiling until 64.20 -> snaps & plunges fast (65.40..66.00) ->
          ultra-slow-motion drift (66.00..75.02) inches above Ananya -> smoothly lowers onto EMPTY front floor aisle (z=-28.85, y=0.20) clear of ALL student heads! */}
      {(() => {
        const snapFall = t < 65.40 ? 0 : t < 66.00 ? Math.min(1, (t - 65.40) / 0.52) : 1;
        const slowMo = t >= 66.00 && t < 75.02 ? (t - 66.00) * 0.025 : t >= 75.02 ? 0.22 : 0;
        const safeLower = t >= 78.05 ? Math.min(1, (t - 78.05) / 2.2) : 0;
        const by = 3.85 - snapFall * 1.45 - slowMo - safeLower * 1.98;
        const bx = -0.85 - safeLower * 0.45;
        const bz = 1.35 - safeLower * 2.20;
        const rz = (1 - safeLower) * snapFall * 0.28 + safeLower * 0.03;
        return <group position={[bx, by, bz]} rotation={[0.06 * (1 - safeLower), 0, rz]}>
          <mesh castShadow><boxGeometry args={[2.5, 0.34, 0.34]} /><Mat p={tex.wood} c={freeze ? '#768292' : '#54361d'} r={0.90} /></mesh>
          <mesh position={[0, safeLower > 0.7 ? -0.10 : -0.28, safeLower > 0.7 ? 0.38 : 0]}><cylinderGeometry args={[0.38, 0.14, 0.22, 10]} /><meshStandardMaterial color={freeze ? '#b2bfd0' : '#e8b848'} metalness={0.55} roughness={0.52} /></mesh>
        </group>;
      })()}
    </group>

    <FaceKey n={setupAt(t).shot} cam={cam} i={freeze ? 1.15 : zone === 'bedroom' ? 2.2 : zone === 'alley' ? 1.9 : 1.65} />
  </>;
};

// ---------------------------------------------------------------- SetAfter: Characters, Sports Whistle, Shimmer & Fire VFX
export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);

  const vikram = chars.find((c) => c.who === 'vikram_red');
  const aravind = chars.find((c) => c.who === 'aravind_nillu');
  const dad = chars.find((c) => c.who === 'aravind_dad');
  const blueKid = chars.find((c) => c.who === 'academy_blue');
  const goldGirl = chars.find((c) => c.who === 'academy_gold');

  const nilluWave = t >= 75.05 && t < 79.50 ? (t - 75.05) / 4.45 : -1;

  return <>
    {chars.map((c, i) => <Roblox key={i} c={c} />)}

    {/* 3.00..4.75: REAL Animated Multi-Card Fire Pillar erupting beside Vikram */}
    {t >= 3.00 && t < 4.75 && vikram && (
      <RealFirePillar pos={[vikram.p[0] - 0.36, 0.85, vikram.p[2] + 0.45]} t={t} scale={1.08} />
    )}

    {/* 4.75..7.60: Silver Sports Whistle at Lips + Floating Books & Tiffin CENTERED IN FRAME! */}
    {t >= 4.75 && t < 7.60 && blueKid && (
      <>
        <mesh position={[blueKid.p[0] - 0.03, 1.32, blueKid.p[2] + 0.24]} rotation={[0.2, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.035, 0.14, 10]} /><meshStandardMaterial color="#dce6f4" metalness={0.85} roughness={0.22} />
        </mesh>
        <group position={[blueKid.p[0] + 0.18, 1.46 + Math.sin(t * 4) * 0.10, blueKid.p[2] + 0.56]}>
          <mesh rotation={[0.4, t * 2, 0.2]}><boxGeometry args={[0.28, 0.09, 0.34]} /><meshStandardMaterial color="#2578e0" /></mesh>
          <mesh position={[0.18, 0.26, -0.06]} rotation={[-0.3, -t * 2, 0.1]}><boxGeometry args={[0.24, 0.08, 0.30]} /><meshStandardMaterial color="#e84838" /></mesh>
          <mesh position={[-0.16, 0.22, 0.10]} rotation={[0.2, t * 1.5, 0]}><cylinderGeometry args={[0.10, 0.10, 0.18, 12]} /><meshStandardMaterial color="#dce4ee" metalness={0.55} roughness={0.32} /></mesh>
          <mesh position={[0, -0.16, 0]} rotation={[0, t * 3, 0]}>
            <planeGeometry args={[1.25, 1.25]} />
            <meshBasicMaterial map={FX_TEX.windVortex[Math.floor(t * 8) % 2]} transparent alphaTest={0.04}
              side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
          </mesh>
        </group>
      </>
    )}

    {/* 21.15..26.50: Detailed Shining Silver Necklace Lock Pendant (h3 closeup & n1 bedroom) */}
    {t >= 21.15 && t < 23.60 && aravind && (
      <group position={[aravind.p[0] - 0.10, 1.08, aravind.p[2] + 0.32]}>
        <mesh><cylinderGeometry args={[0.055, 0.055, 0.022, 6]} /><meshStandardMaterial color="#eef5ff" emissive="#bfe0ff" emissiveIntensity={1.2} metalness={0.8} roughness={0.2} /></mesh>
        <mesh><planeGeometry args={[0.28, 0.28]} /><meshBasicMaterial map={tex.glow} color="#d6eeff" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}
    {t >= 23.60 && t < 26.35 && dad && (
      <group position={[-27.85, 0.92, 0.28]}>
        <mesh><cylinderGeometry args={[0.05, 0.05, 0.02, 6]} /><meshStandardMaterial color="#eef5ff" emissive="#b8dcff" emissiveIntensity={1.3} metalness={0.8} roughness={0.2} /></mesh>
      </group>
    )}

    {/* 45.40..48.80: Visible White-Gold Sonic Breath Shimmer Leaving Aravind's Mouth! */}
    {t >= 45.40 && t < 48.80 && aravind && (() => {
      const k = Math.min(1, (t - 45.40) / 0.9);
      return <group position={[aravind.p[0] + 0.08 + k * 0.14, 1.24, aravind.p[2] + 0.22 + k * 0.10]} rotation={[0, -0.35, 0]}>
        <mesh><ringGeometry args={[0.04 + k * 0.09, 0.065 + k * 0.105, 24]} />
          <meshBasicMaterial color="#fff9df" side={THREE.DoubleSide} transparent opacity={Math.max(0.28, 0.85 * (1 - k * 0.4))} /></mesh>
        <mesh><planeGeometry args={[0.24 + k * 0.18, 0.24 + k * 0.18]} />
          <meshBasicMaterial map={tex.glow} color="#fff6d0" transparent opacity={0.58} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>;
    })()}
    {/* 48.80..51.45: Crisp Frozen Air Heat Shimmer Under Stopped Sign (Cleanly positioned — zero slicing hoops!) */}
    {t >= 48.80 && t < 51.45 && (
      <group position={[28.65, 1.28, -0.10]}>
        <mesh position={[0, -0.04, 0.14]}><planeGeometry args={[1.65, 0.45]} />
          <meshBasicMaterial map={tex.glow} color="#ffe896" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    )}

    {/* 57.85..81.20: REAL Blazing Fireball Vortex (`fire_orb_0..3.png`) -> Smoothly descends & vanishes onto empty aisle! */}
    {t >= 57.85 && t < 81.20 && vikram && (() => {
      const thrown = t >= 63.85;
      const stopped = t >= 75.02;
      const k = thrown ? Math.min(1, (t - 63.85) / 0.58) : 0;
      const safeLower = t >= 78.05 ? Math.min(1, (t - 78.05) / 2.2) : 0;
      const fx = stopped ? -0.45 - safeLower * 0.60 : thrown ? 1.52 - k * 2.35 : vikram.p[0] - 0.34;
      const fy = stopped ? Math.max(0.45, 1.85 - safeLower * 1.35) : thrown ? 1.28 + k * 1.15 : 1.22;
      const fz = stopped ? -26.80 - safeLower * 2.05 : thrown ? -28.15 + k * 1.35 : vikram.p[2] + 0.34;
      const sc = stopped ? Math.max(0.06, 0.72 * (1 - Math.min(0.92, (t - 75.02) * 0.16))) : 0.72;
      return <RealFireOrb pos={[fx, fy, fz]} t={t} scale={sc} frozen={stopped} />;
    })()}

    {/* 75.02..95.50: Aravind Awakened RADIANT WHITE VOICE CREST BADGE cleanly gleaming on his left chest pocket! */}
    {t >= 75.02 && aravind && aravind.p[0] > -9 && (() => {
      const lx = 0.155; const lz = 0.168;
      const cR = Math.cos(aravind.ry); const sR = Math.sin(aravind.ry);
      const bx = aravind.p[0] + lx * cR + lz * sR;
      const bz = aravind.p[2] - lx * sR + lz * cR;
      const isFin = t >= 85.00;
      return <group position={[bx, 1.045, bz]} rotation={[0, aravind.ry, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.068, 0.068, 0.018, 18]} />
          <meshBasicMaterial color="#ffffff" /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.072, 0.014, 8, 20]} />
          <meshStandardMaterial color="#ffd54f" emissive="#ffc42e" emissiveIntensity={isFin ? 1.25 : 1.65} metalness={0.7} roughness={0.25} /></mesh>
        <mesh position={[0, 0, 0.016]}><planeGeometry args={[0.26, 0.26]} />
          <meshBasicMaterial map={tex.glow} color="#e8f6ff" transparent opacity={isFin ? 0.55 : 0.85} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>;
    })()}

    {/* 75.02..82.65: Aravind White-Gold Radiant Aura & Shockwave ONLY on exact "NILLU."! */}
    {t >= 75.02 && t < 82.65 && aravind && (
      <group position={[aravind.p[0], 1.15, aravind.p[2] - 0.17]}>
        <mesh><octahedronGeometry args={[0.032, 0]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh position={[0, 0.06, 0.35]} rotation={[0, 0, (t - 75.02) * 1.4]}>
          <planeGeometry args={[1.55, 1.55]} />
          <meshBasicMaterial map={FX_TEX.windVortex[1]} color="#e8f8ff" transparent alphaTest={0.04} opacity={0.48}
            side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
        </mesh>
      </group>
    )}
    {nilluWave >= 0 && nilluWave < 1 && aravind && (
      <group position={[aravind.p[0], 1.22, aravind.p[2] + 0.45]}>
        <mesh><ringGeometry args={[0.35 + nilluWave * 6.0, 0.56 + nilluWave * 6.2, 36]} />
          <meshBasicMaterial color="#fff9d8" side={THREE.DoubleSide} transparent opacity={Math.max(0, 0.78 * (1 - nilluWave))} depthWrite={false} /></mesh>
      </group>
    )}

    {/* 85.00..89.35: Blue Notebook Returned Cleanly in Empty Gap Between Ananya & Aravind */}
    {t >= 85.00 && t < 89.35 && goldGirl && (
      <mesh position={[lerp(goldGirl.p[0] + 0.22, -0.01, seg(t, 87.35, 88.20)), 0.96, 0.68]} rotation={[0.45, 0.12, 0]}>
        <boxGeometry args={[0.24, 0.30, 0.05]} /><meshStandardMaterial color="#2a68c4" roughness={0.60} />
      </mesh>
    )}
  </>;
};
