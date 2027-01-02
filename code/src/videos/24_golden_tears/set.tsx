// 24_golden_tears — 360-deg Sunlit-to-Golden-Hour Tamil Town Plaza + Open Clinic Porch,
// PBR CanvasTexture surfaces, Bilingual Tamil+English Hook Arch, Puppy, Onion/Water Bowl, & Glowing Gold Coins!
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

const seg = (t: number, t0: number, t1: number) => Math.max(0, Math.min(1, (t - t0) / Math.max(0.001, t1 - t0)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 1.65, c = '#fff2d6'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.45);
  return <pointLight position={[s.x + d.x * 1.45, s.y + 0.72, s.z + d.z * 1.45]} intensity={i} distance={6.8} decay={1.5} color={c} />;
};

// ---------------------------------------------------------------- PBR Texture Helpers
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

function cobbleMaps(hex = '#b6aa98', grout = '#7b7162'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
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
    for (let i = 0; i < 650; i++) {
      g.fillStyle = R() > 0.5 ? '#e4e4e4' : '#969696';
      g.fillRect(R() * w, R() * h, 10, 10);
    }
  });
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
    for (let i = 0; i < 160; i++) {
      g.fillStyle = shade(hex, -0.09); g.fillRect(R() * w, R() * h, 70 + R() * 90, 2);
    }
  });
  const bump = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 6; r++) { g.fillStyle = '#303030'; g.fillRect(0, r * 85 + 83, w, 3); }
  });
  const rough = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, w, h);
  });
  return [map, bump, rough];
}

function plasterMaps(hex: string): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(2403);
  const map = canvas(256, 256, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 380; i++) {
      g.fillStyle = shade(hex, (R() - 0.5) * 0.08);
      g.fillRect(R() * w, R() * h, 6, 6);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#888888'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      g.fillStyle = R() > 0.5 ? '#a2a2a2' : '#707070';
      g.fillRect(R() * w, R() * h, 5, 5);
    }
  });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#c4c4c4'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}

function skyTexOf(top: string, mid: string, hor: string) {
  return tex(canvas(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, top); gr.addColorStop(0.45, mid); gr.addColorStop(1.0, hor);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }), 1, 1, true);
}

function tamilBoardTex(tamil: string, eng: string, bg: string, fg: string, border: string) {
  return tex(canvas(1024, 512, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = border; g.lineWidth = 18; g.strokeRect(22, 22, w - 44, h - 44);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = fg;
    g.font = 'bold 68px "Noto Sans Tamil", "DejaVu Sans", sans-serif';
    g.fillText(tamil, w / 2, h * 0.36);
    g.fillStyle = '#ffe588';
    g.font = 'bold 48px "Montserrat", "DejaVu Sans", sans-serif';
    g.fillText(eng, w / 2, h * 0.70);
  }), 1, 1, true);
}

function radialGlowTex() {
  return tex(canvas(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,245,190,1)');
    gr.addColorStop(0.4, 'rgba(255,215,90,0.48)');
    gr.addColorStop(1, 'rgba(255,200,40,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }), 1, 1, true);
}

function makeAllTex() {
  return {
    cobble: pbrOf(cobbleMaps('#b4a794', '#756b5d'), 18, 18),
    porchTile: pbrOf(cobbleMaps('#dad3c6', '#a49b8d'), 6, 6),
    wood: pbrOf(woodMaps('#85532d'), 2, 2),
    plasterCream: pbrOf(plasterMaps('#f2e6d0'), 2, 2),
    plasterTerra: pbrOf(plasterMaps('#d67652'), 2, 2),
    plasterTeal: pbrOf(plasterMaps('#4f9ea6'), 2, 2),
    skyDay: skyTexOf('#3888e0', '#8ac4ff', '#ffecc4'),
    skyGolden: skyTexOf('#2c5292', '#e88b5a', '#ffd37c'),
    signHook: tamilBoardTex('கண்ணீர் = தங்கக் காசு!', 'TEARS FOR LOVE = GOLD COIN', '#2e1e14', '#ffffff', '#f5b832'),
    signClinic: tamilBoardTex('மருத்துவமனை • CLINIC', 'SEVA NEIGHBORHOOD CLINIC', '#155c66', '#ffffff', '#e8f5f6'),
    glow: radialGlowTex(),
  };
}

const Mat: React.FC<{p: Pb; c?: string; r?: number; m?: number}> = ({p, c = '#ffffff', r = 0.88, m = 0}) => (
  <meshStandardMaterial color={c} map={p.map} bumpMap={p.bump} bumpScale={0.035} roughnessMap={p.rough} roughness={r} metalness={m} />
);

// Procedural Cute Bandaged Stray Puppy
const PuppyRig: React.FC<{pos: [number, number, number]; ry: number; healed: boolean; t: number}> = ({pos, ry, healed, t}) => {
  const wag = healed ? Math.sin(t * 14) * 0.48 : Math.sin(t * 3) * 0.12;
  const hop = healed ? Math.abs(Math.sin(t * 6)) * 0.08 : 0;
  return (
    <group position={[pos[0], pos[1] + hop, pos[2]]} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.24, 0]} castShadow><boxGeometry args={[0.30, 0.24, 0.48]} /><meshStandardMaterial color="#d8a268" roughness={0.85} /></mesh>
      <mesh position={[0, 0.42, 0.22]} castShadow><boxGeometry args={[0.26, 0.24, 0.26]} /><meshStandardMaterial color="#dfac74" roughness={0.85} /></mesh>
      <mesh position={[0, 0.37, 0.36]}><boxGeometry args={[0.14, 0.10, 0.10]} /><meshStandardMaterial color="#f5e6cc" /></mesh>
      <mesh position={[0, 0.41, 0.42]}><sphereGeometry args={[0.035, 8, 8]} /><meshStandardMaterial color="#201814" /></mesh>
      {[-0.065, 0.065].map((ex, i) => (
        <mesh key={i} position={[ex, 0.46, 0.35]}><sphereGeometry args={[0.024, 8, 8]} /><meshBasicMaterial color="#181210" /></mesh>
      ))}
      {[-0.14, 0.14].map((ex, i) => (
        <mesh key={i} position={[ex, 0.44, 0.18]} rotation={[0, 0, ex < 0 ? 0.35 : -0.35]}><boxGeometry args={[0.06, 0.18, 0.10]} /><meshStandardMaterial color="#7d4a26" /></mesh>
      ))}
      {/* Front & hind legs — white clinic bandage on hurt front-right paw until healed */}
      {[[-0.10, 0.18, false], [0.10, 0.18, !healed], [-0.10, -0.18, false], [0.10, -0.18, false]].map(([lx, lz, hurt], li) => (
        <mesh key={li} position={[lx as number, hurt ? 0.13 : 0.10, lz as number]} rotation={[hurt ? -0.45 : 0, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.20, 8]} />
          <meshStandardMaterial color={hurt ? '#ffffff' : '#c99058'} roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 0.30, -0.26]} rotation={[-0.65, wag, 0]}><cylinderGeometry args={[0.025, 0.035, 0.22, 8]} /><meshStandardMaterial color="#b97f48" /></mesh>
    </group>
  );
};

// Glowing Metallic Gold Coin 3D + Sparkle Halo
const GoldCoin: React.FC<{pos: [number, number, number]; glowTex: THREE.Texture; rot?: number; scale?: number}> = ({pos, glowTex, rot = 0, scale = 1}) => (
  <group position={pos} rotation={[0, rot, 0]} scale={scale}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.075, 0.075, 0.022, 16]} />
      <meshStandardMaterial color="#ffcf40" emissive="#ffa812" emissiveIntensity={0.75} metalness={0.82} roughness={0.22} /></mesh>
    <mesh position={[0, 0, 0.015]}><planeGeometry args={[0.26, 0.26]} />
      <meshBasicMaterial map={glowTex} color="#ffe880" transparent opacity={0.68} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
  </group>
);

const CLOUD_RING: [number, number, number, number][] = [
  [-28, 17, -48, 3.4], [18, 19, -52, 4.0], [45, 16, -24, 3.2], [-44, 18, 20, 3.6], [10, 20, 48, 3.8],
];
const OUTER_BUILDINGS: [number, number, number, number, string][] = [
  [-24, -22, 6.2, 5.4, '#e6b898'], [14, -24, 7.0, 5.8, '#9ec4d8'], [24, -14, 5.6, 4.8, '#ead2a8'],
  [22, 16, 6.4, 5.2, '#b8d0b6'], [-26, 18, 5.8, 5.2, '#e2b6a8'], [-4, 24, 6.8, 6.0, '#c8d6ea'],
  [-36, -6, 7.2, 5.6, '#d8c4a6'], [36, 4, 6.6, 5.4, '#c0d2de'],
];
const TREES: [number, number, string][] = [
  [-6.8, -6.5, '#428448'], [8.6, -5.8, '#4e9452'], [-18.2, -3.5, '#468a4c'], [-17.5, 4.2, '#589c56'], [11.5, 5.0, '#44884a'],
];

// ---------------------------------------------------------------- SetBefore
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const isClinic = t >= 19.25 && t < 57.60;
  const isGolden = t >= 44.75;
  const bowlX = t >= 11.04 ? 0.22 : -0.25;
  const onion1X = t >= 11.04 ? 0.54 : 0.22;
  const onion2X = t >= 11.04 ? 0.68 : 0.36;
  const skyMap = isGolden ? tex.skyGolden : tex.skyDay;

  return <>
    <color attach="background" args={[isGolden ? '#f2ba74' : '#96cdfa']} />
    <fog attach="fog" args={[isGolden ? '#f2be7a' : '#b8dcf8', 48, 150]} />

    <hemisphereLight
      intensity={isGolden ? 1.25 : isClinic ? 0.92 : 1.15}
      color={isGolden ? '#ffe09e' : '#d6ebff'}
      groundColor={isGolden ? '#9a7a4e' : '#7b6c58'} />
    <directionalLight
      position={[16, isGolden ? 10 : 16, 12]}
      intensity={isGolden ? 1.95 : isClinic ? 1.35 : 1.65}
      color={isGolden ? '#ffd484' : '#fff4de'} castShadow />
    <directionalLight position={[-12, 8, -10]} intensity={0.72} color="#a4caff" />

    {/* 360-deg Horizon Sky Dome + Sun + 3D Clouds + Ground + Town Buildings */}
    <mesh><sphereGeometry args={[155, 32, 20]} /><meshBasicMaterial map={skyMap} side={THREE.BackSide} depthWrite={false} /></mesh>
    <mesh position={[36, isGolden ? 16 : 28, -56]}><sphereGeometry args={[4.4, 16, 12]} /><meshBasicMaterial color={isGolden ? '#ffe28a' : '#fff9e4'} fog={false} /></mesh>
    {CLOUD_RING.map(([cx, cy, cz, cs], ci) => (
      <group key={ci} position={[cx, cy, cz]}>
        <mesh><sphereGeometry args={[cs, 10, 8]} /><meshBasicMaterial color={isGolden ? '#ffe9cc' : '#ffffff'} transparent opacity={0.90} /></mesh>
        <mesh position={[cs * 0.72, -cs * 0.18, 0]}><sphereGeometry args={[cs * 0.70, 10, 8]} /><meshBasicMaterial color={isGolden ? '#ffe0be' : '#f2f7ff'} transparent opacity={0.85} /></mesh>
      </group>
    ))}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <circleGeometry args={[150, 56]} /><Mat p={tex.cobble} r={0.86} />
    </mesh>
    {OUTER_BUILDINGS.map(([ox, oz, oh, ow, col], oi) => (
      <mesh key={oi} position={[ox, oh / 2, oz]}><boxGeometry args={[ow, oh, ow * 0.85]} /><meshStandardMaterial color={col} roughness={0.88} /></mesh>
    ))}
    {TREES.map(([tx, tz, col], ti) => (
      <group key={ti} position={[tx, 0, tz]}>
        <mesh position={[0, 1.35, 0]} castShadow><cylinderGeometry args={[0.16, 0.24, 2.7, 8]} /><meshStandardMaterial color="#614228" /></mesh>
        {[[0, 3.0, 0, 1.10], [-0.65, 2.6, 0.25, 0.82], [0.65, 2.65, -0.25, 0.85]].map(([cx, cy, cz, r], j) => (
          <mesh key={j} position={[cx, cy, cz]} castShadow><sphereGeometry args={[r, 10, 8]} /><meshStandardMaterial color={col} roughness={0.84} /></mesh>
        ))}
      </group>
    ))}

    {/* ======================== ZONE A: TOWN HOOK ARCH & TRICK TABLE (origin) ======================== */}
    <group>
      {/* Town Archway + Bilingual Hook Signboard ("கண்ணீர் = தங்கக் காசு! / TEARS FOR LOVE = GOLD COIN") */}
      <mesh position={[-3.2, 2.0, -4.8]} castShadow><boxGeometry args={[0.75, 4.0, 0.75]} /><Mat p={tex.plasterTerra} /></mesh>
      <mesh position={[3.2, 2.0, -4.8]} castShadow><boxGeometry args={[0.75, 4.0, 0.75]} /><Mat p={tex.plasterTerra} /></mesh>
      <mesh position={[0, 3.55, -4.8]} castShadow><boxGeometry args={[7.4, 1.65, 0.75]} /><Mat p={tex.plasterCream} /></mesh>
      <mesh position={[0, 3.55, -4.40]}><planeGeometry args={[5.8, 1.45]} /><meshStandardMaterial map={tex.signHook} roughness={0.55} /></mesh>

      {/* Wooden Trick Table + Plain Glass/Ceramic Water Bowl + Raw Purple Onion Halves */}
      <group position={[0, 0, -2.0]}>
        <mesh position={[0, 0.75, 0]} castShadow><boxGeometry args={[1.80, 0.08, 0.86]} /><Mat p={tex.wood} /></mesh>
        {[[-0.80, -0.35], [0.80, -0.35], [-0.80, 0.35], [0.80, 0.35]].map(([lx, lz], li) => (
          <mesh key={li} position={[lx, 0.37, lz]}><boxGeometry args={[0.08, 0.74, 0.08]} /><Mat p={tex.wood} /></mesh>
        ))}
        {/* Clear Water Bowl */}
        <mesh position={[bowlX, 0.86, 0.12]} castShadow><cylinderGeometry args={[0.20, 0.14, 0.14, 16]} /><meshStandardMaterial color="#d9e4ec" roughness={0.35} /></mesh>
        <mesh position={[bowlX, 0.90, 0.12]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.17, 16]} /><meshStandardMaterial color="#9ad6f8" roughness={0.12} metalness={0.15} transparent opacity={0.85} /></mesh>
        {/* Plain Water Droplets Falling Into Bowl (`0..3.5s` & `14.15..19.25s`) */}
        {((t < 3.5) || (t >= 14.15 && t < 19.25)) && [0, 1, 2].map((di) => {
          const dropT = ((t * 2.2 + di * 0.33) % 1);
          return <mesh key={di} position={[bowlX + (di - 1) * 0.04, 1.18 - dropT * 0.28, 0.12]}>
            <sphereGeometry args={[0.020, 8, 8]} /><meshBasicMaterial color="#bfe8ff" transparent opacity={0.88} />
          </mesh>;
        })}
        {/* Raw Purple Red Onions on Board */}
        <mesh position={[onion1X, 0.84, 0.14]}><sphereGeometry args={[0.075, 10, 8]} /><meshStandardMaterial color="#9c3266" roughness={0.55} /></mesh>
        <mesh position={[onion2X, 0.83, 0.06]}><sphereGeometry args={[0.065, 10, 8]} /><meshStandardMaterial color="#b2467c" roughness={0.55} /></mesh>
      </group>

      {/* Hurt Stray Puppy (`heals` after Gold Coin lands at t >= 9.60s!) */}
      <PuppyRig pos={t >= 57.60 ? [-2.10, 0, -2.95] : [6.65, 0, -0.95]} ry={t >= 57.60 ? 0.35 : -0.65} healed={t >= 9.60} t={t} />
    </group>

    {/* ======================== ZONE B: OPEN-FRONT CLINIC PORCH (x = -12) ======================== */}
    <group position={[-12.0, 0, 0]}>
      {/* Warm Porch Floor Tile Apron */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.4]} receiveShadow><planeGeometry args={[8.6, 5.4]} /><Mat p={tex.porchTile} /></mesh>
      {/* Cream Stucco Clinic Building + Teal Canopy + Bilingual Clinic Sign */}
      <mesh position={[0, 2.1, -4.0]} castShadow><boxGeometry args={[8.0, 4.2, 3.6]} /><Mat p={tex.plasterCream} /></mesh>
      <mesh position={[0, 4.35, -4.0]}><boxGeometry args={[8.4, 0.35, 3.9]} /><Mat p={tex.plasterTeal} /></mesh>
      <mesh position={[0, 2.55, -2.12]} rotation={[0.28, 0, 0]}><boxGeometry args={[7.4, 0.10, 1.35]} /><Mat p={tex.plasterTeal} /></mesh>
      <mesh position={[0, 3.35, -2.18]}><planeGeometry args={[4.4, 1.10]} /><meshStandardMaterial map={tex.signClinic} roughness={0.55} /></mesh>
      {/* Clinic Door & Red Cross Plaque */}
      <mesh position={[2.2, 1.25, -2.18]}><boxGeometry args={[1.25, 2.5, 0.08]} /><Mat p={tex.wood} c="#6d482b" /></mesh>
      <mesh position={[-2.2, 2.0, -2.18]}><planeGeometry args={[1.8, 1.3]} /><meshBasicMaterial color="#cce8f8" /></mesh>
      <mesh position={[2.2, 2.05, -2.12]}><boxGeometry args={[0.38, 0.12, 0.04]} /><meshBasicMaterial color="#df3434" /></mesh>
      <mesh position={[2.2, 2.05, -2.12]}><boxGeometry args={[0.12, 0.38, 0.04]} /><meshBasicMaterial color="#df3434" /></mesh>
      {/* Wooden Clinic Porch Bench (top surface sits at EXACT y=0.50 matching Meenu sitFix!) */}
      <group position={[-0.45, 0, -0.90]}>
        <mesh position={[0, 0.46, 0]} castShadow><boxGeometry args={[2.15, 0.08, 0.64]} /><Mat p={tex.wood} /></mesh>
        <mesh position={[0, 0.78, -0.27]} castShadow><boxGeometry args={[2.15, 0.52, 0.08]} /><Mat p={tex.wood} /></mesh>
        {[[-0.92, -0.24], [0.92, -0.24], [-0.92, 0.24], [0.92, 0.24]].map(([lx, lz], li) => (
          <mesh key={li} position={[lx, 0.23, lz]}><boxGeometry args={[0.08, 0.46, 0.08]} /><Mat p={tex.wood} /></mesh>
        ))}
      </group>
    </group>

    <FaceKey n={setupAt(t).shot} cam={cam} i={isGolden ? 1.85 : 1.65} />
  </>;
};

// ---------------------------------------------------------------- SetAfter: Characters, Onion in Hand, Paper Slip, & Gold Coins
export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);

  const kadhir = chars.find((c) => c.who === 'leo');
  const arjun = chars.find((c) => c.who === 'arjun');
  const boy = chars.find((c) => c.who === 'sam');

  return <>
    {chars.map((c, i) => <Roblox key={i} c={c} />)}

    {/* 0.00..3.45s & 11.04..16.65s: Raw Red Onion Half Held Up Near Kadhir's Face */}
    {((t < 3.45) || (t >= 11.04 && t < 16.65)) && kadhir && (
      <mesh position={[kadhir.p[0] - (t >= 11.04 ? 0.20 : 0.14), t >= 11.04 ? 0.92 : 0.88, kadhir.p[2] + 0.18]}>
        <sphereGeometry args={[0.07, 10, 8]} /><meshStandardMaterial color="#a6366c" roughness={0.55} />
      </mesh>
    )}

    {/* 9.60..11.04s: Glowing Gold Coin Dropping Into Boy's Palm (`sam` puppy proof) */}
    {t >= 9.60 && t < 11.04 && boy && (() => {
      const k = Math.min(1, (t - 9.60) / 0.45);
      return <GoldCoin pos={[6.38, 0.94 - k * 0.30, -0.80]} glowTex={tex.glow} rot={t * 4} scale={1.15} />;
    })()}

    {/* 19.25..26.60s: White Clinic Prescription Paper in Arjun's Hand */}
    {t >= 19.25 && t < 26.60 && arjun && (
      <mesh position={[arjun.p[0] - 0.16, 0.96, arjun.p[2] + 0.26]} rotation={[0.55, 0.2, 0.1]}>
        <boxGeometry args={[0.20, 0.26, 0.015]} /><meshStandardMaterial color="#ffffff" roughness={0.75} />
      </mesh>
    )}

    {/* 46.45..50.30s: Cascading Gold Coins Rain Over Clinic Bench & Porch Steps! */}
    {t >= 46.45 && t < 50.30 && (
      <>
        {[
          [-11.80, -0.78, 0.00], [-11.55, -0.88, 0.35], [-11.30, -0.76, 0.70],
          [-12.10, -0.82, 1.05], [-11.65, 0.35, 1.35], [-11.35, 0.42, 1.65],
        ].map(([cx, cz, delay], ci) => {
          const dropK = Math.min(1, Math.max(0, (t - (46.45 + delay * 0.45)) / 0.55));
          const floorY = cz < -0.5 ? 0.56 : 0.06;
          const cy = lerp(1.55, floorY, dropK);
          return <GoldCoin key={ci} pos={[cx, cy, cz]} glowTex={tex.glow} rot={t * 3 + ci} scale={1.10} />;
        })}
      </>
    )}

    {/* 53.65..57.60s: One Sparkling Gold Coin Dropping From Kadhir's Eye! */}
    {t >= 53.65 && t < 57.60 && kadhir && (() => {
      const k = Math.min(1, (t - 53.65) / 0.55);
      return <GoldCoin pos={[kadhir.p[0] - 0.12, lerp(0.98, 0.54, k), kadhir.p[2] + 0.28]} glowTex={tex.glow} rot={t * 4} scale={1.15} />;
    })()}
  </>;
};
