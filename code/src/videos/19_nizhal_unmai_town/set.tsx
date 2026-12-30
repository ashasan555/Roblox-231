// 19_nizhal_unmai_town — "Sarla Aunty Shadow Ragasiyam" 360-deg open-horizon golden-hour town.
// Zero box walls: full 360 SkyDome, glowing horizon sun + corona, 200m coastal terrain, 360-deg palm & hill skyline.
// Articulated 3D Truth Shadows (ActShadow) act independently of spoken lies across ground & sunlit courtyard.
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
  ROBLOX, posAt, type Stage, ballAt, shadowsAt, type ShadowPose,
  inMemoryAt, TWIST_SUN_T,
} from './stage';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 2.0, c = '#ffdfa6'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.50);
  return <pointLight position={[s.x + d.x * 1.35, s.y + 0.72, s.z + d.z * 1.35]} intensity={i} distance={5.6} decay={1.6} color={c} />;
};

// ---------------------------------------------------------------- PBR procedural canvas factory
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
  const R = seeded(191);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#323740'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6500; i++) { const v = Math.round(44 + R() * 54); g.fillStyle = `rgb(${v},${v + 2},${v + 6})`; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); }
    for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(20,24,30,0.38)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(R() * w, R() * h); g.lineTo(R() * w, R() * h); g.stroke(); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const v = Math.round(72 + R() * 88); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 2, 2); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#929292'; g.fillRect(0, 0, w, h); for (let i = 0; i < 42; i++) { const v = Math.round(52 + R() * 110); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(R() * w, R() * h, 18 + R() * 34, 12 + R() * 24, R() * 3, 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function tileMaps(hex = '#c4835f', grout = '#6b4532'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(193);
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
function plasterMaps(hex = '#e3cea9'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(197);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) { g.fillStyle = shade(hex, (R() - 0.5) * 0.08); g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 4); }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const v = Math.round(98 + R() * 64); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#b6b6b6'; g.fillRect(0, 0, w, h); });
  return [map, bump, rough];
}
function woodMaps(hex = '#7c522e'): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(199);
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
  const R = seeded(211);
  return canvas(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.00, '#1e3562'); // deep twilight zenith
    gr.addColorStop(0.28, '#4a5c8a'); // azure dusk
    gr.addColorStop(0.46, '#d97f5c'); // apricot twilight
    gr.addColorStop(0.54, '#ffd080'); // glowing sunset horizon band
    gr.addColorStop(0.62, '#c89a6a'); // hazy lower ground-horizon mist
    gr.addColorStop(1.00, '#4a5548');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // warm wispy sunset clouds drifting around 360-deg horizon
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
function paintSign(t1: string, t2: string, bg = '#7d2b22'): HTMLCanvasElement {
  return canvas(1024, 340, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f8dfaa'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = '#fff5d8'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 82px "Noto Sans Tamil","Montserrat",sans-serif'; g.fillText(t1, w / 2, h * 0.38);
    g.fillStyle = '#ffd178'; g.font = 'bold 46px "Montserrat",sans-serif'; g.fillText(t2, w / 2, h * 0.72);
  });
}
function paintAwning(): HTMLCanvasElement {
  return canvas(256, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 === 0 ? '#a8362a' : '#f4e6cc'; g.fillRect(i * (w / 8), 0, w / 8, h); }
  });
}
function paintKarthikPhoto(): HTMLCanvasElement {
  return canvas(280, 340, (g, w, h) => {
    g.fillStyle = '#dfc396'; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w / 2, h / 2, 16, w / 2, h / 2, 170);
    gr.addColorStop(0, '#ead4ac'); gr.addColorStop(1, '#9d7444');
    g.fillStyle = gr; g.fillRect(10, 10, w - 20, h - 20);
    // mother & little boy with cricket bat silhouette in warm sepia
    g.fillStyle = '#4e331d';
    g.beginPath(); g.arc(w * 0.38, h * 0.36, 26, 0, 7); g.fill();
    g.fillRect(w * 0.38 - 22, h * 0.44, 44, 96);
    g.beginPath(); g.arc(w * 0.64, h * 0.46, 20, 0, 7); g.fill();
    g.fillRect(w * 0.64 - 16, h * 0.52, 32, 74);
    // tiny diagonal bat held by boy
    g.strokeStyle = '#3c2414'; g.lineWidth = 8; g.beginPath(); g.moveTo(w * 0.74, h * 0.56); g.lineTo(w * 0.84, h * 0.76); g.stroke();
    g.fillStyle = '#5c3c22'; g.font = 'bold 20px "Montserrat",sans-serif'; g.textAlign = 'center';
    g.fillText('KARTHIK - AGE 7', w / 2, h - 24);
  });
}

type TexSet = {
  asphalt: Pb; kerb: Pb; plaza: Pb; plaster: Pb; plaster2: Pb; plaster3: Pb; wood: Pb; brick: Pb;
  sky: THREE.CanvasTexture; glow: THREE.CanvasTexture; signBakery: THREE.CanvasTexture;
  awning: THREE.CanvasTexture; photo: THREE.CanvasTexture;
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
    signBakery: tex(paintSign('அண்ணாச்சி வடை & பரோட்டா', 'ANNACHI TEA & PAROTTA')),
    awning: tex(paintAwning(), 4, 1),
    photo: tex(paintKarthikPhoto()),
  };
}
const Mat: React.FC<{p: Pb; c?: string; r?: number; m?: number; b?: number; o?: number}> =
  ({p, c = '#ffffff', r = 0.78, m = 0.04, b = 0.05, o = 1}) => (
    <meshStandardMaterial map={p.map} bumpMap={p.bump} roughnessMap={p.rough} bumpScale={b}
      roughness={r} metalness={m} color={c} transparent={o < 1} opacity={o} />);

// ---------------------------------------------------------------- 360-DEG OPEN HORIZON SKY + SUN + RING SKYLINE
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

function HorizonWorld({tex, twist}: {tex: TexSet; twist: number}) {
  const palmRing = PALM_RING;
  const skylineRing = SKYLINE_RING;
  const hillRing = HILL_RING;

  return <group>
    {/* Continuous 360-deg sunset SkyDome reaching seamlessly below ground horizon */}
    <mesh>
      <sphereGeometry args={[96, 32, 24]} />
      <meshBasicMaterial map={tex.sky} side={THREE.BackSide} depthWrite={false} />
    </mesh>
    {/* Glowing Sunset Horizon Sun & Volumetric Corona behind Sarla Aunty's west-northwest horizon */}
    <group position={[-68, 7.5 + twist * -1.4, -36]}>
      <mesh><sphereGeometry args={[4.2, 24, 18]} />
        <meshBasicMaterial color="#fff3b8" /></mesh>
      <mesh><planeGeometry args={[28, 28]} />
        <meshBasicMaterial map={tex.glow} color="#ffb955" transparent opacity={0.62}
          blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </group>
    {/* Continuous 200m ground plane extending to the horizon haze */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#7b6f56" roughness={0.95} />
    </mesh>
    {/* Continuous sunlit asphalt boulevard across town */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
      <planeGeometry args={[180, 5.2]} />
      <Mat p={tex.asphalt} c="#c8cdd4" r={0.54} m={0.12} b={0.08} />
    </mesh>
    {/* Warm road center dashes & wide terracotta footpaths */}
    {Array.from({length: 26}, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-42 + i * 3.4, 0.007, 0]}>
        <planeGeometry args={[1.3, 0.11]} />
        <meshStandardMaterial color="#efdca8" roughness={0.75} />
      </mesh>
    ))}
    {[-1, 1].map((s) => <group key={s}>
      <mesh position={[0, 0.05, s * 3.8]} receiveShadow>
        <boxGeometry args={[180, 0.10, 2.4]} />
        <Mat p={tex.kerb} r={0.72} b={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, s * 7.8]} receiveShadow>
        <planeGeometry args={[180, 6.2]} />
        <Mat p={tex.plaza} r={0.68} b={0.05} />
      </mesh>
    </group>)}
    {/* Distant 360-deg coastal hills all around the horizon */}
    {hillRing.map(([x, z, h, w, ry], i) => (
      <mesh key={`h-${i}`} position={[x, h * 0.35, z]} rotation={[0, ry, 0]}>
        <coneGeometry args={[w * 0.65, h, 7]} />
        <meshStandardMaterial color={i % 2 ? '#6e5e76' : '#7b636b'} roughness={0.95} />
      </mesh>
    ))}
    {/* Distant 360-deg stepped pastel buildings filling outer skyline to horizon */}
    {skylineRing.map(([x, z, h, w, ry], i) => (
      <group key={`sb-${i}`} position={[x, 0, z]} rotation={[0, ry, 0]}>
        <mesh position={[0, h / 2, 0]}>
          <boxGeometry args={[w, h, 3.2]} />
          <Mat p={[tex.plaster, tex.plaster2, tex.plaster3][i % 3]} r={0.85} b={0.05} />
        </mesh>
        <mesh position={[0, h + 0.25, 0]}>
          <boxGeometry args={[w + 0.3, 0.45, 3.4]} />
          <meshStandardMaterial color="#b96d54" roughness={0.75} />
        </mesh>
      </group>
    ))}
    {/* 360-deg Coconut Palms silhouetting against sunset */}
    {palmRing.map(([x, z, h, a], i) => (
      <group key={`pm-${i}`} position={[x, 0, z]} rotation={[0, a, 0]}>
        <mesh position={[0, h / 2, 0]} rotation={[0.08, 0, 0]}>
          <cylinderGeometry args={[0.10, 0.16, h, 7]} />
          <meshStandardMaterial color="#5c422c" roughness={0.9} />
        </mesh>
        {[0, 1, 2, 3, 4].map((fi) => (
          <mesh key={fi} position={[Math.cos(fi * 1.25) * 0.7, h + 0.1, Math.sin(fi * 1.25) * 0.7]}
            rotation={[0.45, fi * 1.25, 0]}>
            <boxGeometry args={[0.35, 0.05, 1.5]} />
            <meshStandardMaterial color="#3c6632" roughness={0.85} />
          </mesh>
        ))}
      </group>
    ))}
  </group>;
}

// ---------------------------------------------------------------- Annachi Bakery Counter + Stray Pup Silhouette
const AnnachiBakery: React.FC<{tex: TexSet}> = ({tex}) => (
  <group>
    <mesh position={[8.0, 1.60, -8.90]} castShadow receiveShadow><boxGeometry args={[5.0, 3.2, 0.24]} />
      <Mat p={tex.brick} r={0.84} b={0.05} /></mesh>
    {[5.60, 10.40].map((x, i) => <mesh key={i} position={[x, 1.60, -7.40]} castShadow receiveShadow>
      <boxGeometry args={[0.20, 3.2, 3.2]} /><Mat p={tex.plaster} r={0.82} b={0.05} /></mesh>)}
    <mesh position={[8.0, 3.30, -7.40]} castShadow><boxGeometry args={[5.2, 0.20, 3.4]} />
      <Mat p={tex.wood} r={0.75} /></mesh>
    <mesh position={[8.0, 0.52, -5.85]} castShadow><boxGeometry args={[4.4, 1.04, 0.42]} />
      <Mat p={tex.wood} r={0.72} /></mesh>
    <mesh position={[8.0, 1.07, -5.85]}><boxGeometry args={[4.5, 0.08, 0.50]} />
      <meshStandardMaterial color="#d8b58a" roughness={0.55} /></mesh>
    {/* crispy golden vadas tray on Annachi counter */}
    {[-0.4, 0, 0.4].map((vx, i) => (
      <mesh key={i} position={[7.6 + vx, 1.15, -5.80]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.09, 0.035, 8, 14]} />
        <meshStandardMaterial color="#d98829" roughness={0.65} />
      </mesh>
    ))}
    <mesh position={[8.0, 2.55, -5.80]}><boxGeometry args={[4.8, 1.0, 0.16]} />
      <Mat p={tex.plaster} r={0.82} /></mesh>
    <mesh position={[8.0, 2.55, -5.70]}><planeGeometry args={[3.4, 0.92]} />
      <meshStandardMaterial map={tex.signBakery} roughness={0.72} /></mesh>
    <mesh position={[8.0, 2.04, -5.25]} rotation={[-0.30, 0, 0]}>
      <boxGeometry args={[4.9, 0.05, 1.3]} />
      <meshStandardMaterial map={tex.awning} roughness={0.88} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

// ---------------------------------------------------------------- Sarla Aunty House & Open Veranda Porch
// Left & back enclosed; RIGHT & FRONT open so cameras & sunset beams enter with zero wall occlusion!
const SarlaHouse: React.FC<{tex: TexSet; ballInYard: boolean}> = ({tex, ballInYard}) => (
  <group>
    {/* sunlit warm courtyard flagstones (x -16.8..-8.2, z -9.8..-3.6) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-12.5, 0.012, -6.70]} receiveShadow>
      <planeGeometry args={[8.6, 6.2]} />
      <Mat p={tex.plaza} c="#ecd0a6" r={0.65} b={0.04} />
    </mesh>
    {/* low brick compound wall with wide open 3.2m entrance gate (x -13.6..-10.4) */}
    {[[-15.4, 2.8], [-8.9, 2.2]].map(([cx, cw], i) => (
      <mesh key={i} position={[cx, 0.45, -3.60]} castShadow receiveShadow>
        <boxGeometry args={[cw, 0.90, 0.22]} /><Mat p={tex.brick} r={0.82} b={0.05} />
      </mesh>
    ))}
    {[-13.80, -10.20].map((px, i) => (
      <group key={i} position={[px, 0, -3.60]}>
        <mesh position={[0, 1.10, 0]} castShadow receiveShadow><boxGeometry args={[0.40, 2.20, 0.40]} />
          <Mat p={tex.plaster} r={0.80} b={0.05} /></mesh>
        <mesh position={[0, 2.26, 0]}><boxGeometry args={[0.52, 0.14, 0.52]} />
          <Mat p={tex.brick} r={0.75} /></mesh>
      </group>
    ))}
    {/* House back wall & west wall enclosing warm sunny porch */}
    <mesh position={[-14.0, 1.70, -10.10]} castShadow receiveShadow><boxGeometry args={[7.0, 3.40, 0.24]} />
      <Mat p={tex.plaster3} r={0.82} b={0.05} /></mesh>
    <mesh position={[-17.30, 1.70, -7.40]} castShadow receiveShadow><boxGeometry args={[0.24, 3.40, 5.60]} />
      <Mat p={tex.plaster3} r={0.82} b={0.05} /></mesh>
    <mesh position={[-14.0, 3.55, -7.40]} rotation={[0.08, 0, 0]} castShadow><boxGeometry args={[7.3, 0.26, 5.80]} />
      <Mat p={tex.brick} c="#b85b44" r={0.75} /></mesh>
    {/* Wooden veranda pillar (east edge of porch) */}
    <mesh position={[-11.20, 1.68, -6.20]} castShadow><boxGeometry args={[0.24, 3.36, 0.24]} />
      <Mat p={tex.wood} r={0.75} /></mesh>
    {/* HEART-MELTING VERANDA BACKSTORY PROPS (clear open sightlines around -14.6, -7.2) */}
    <group position={[-14.65, 0, -7.25]}>
      {/* cozy empty cane rocking chair */}
      <mesh position={[0, 0.44, -0.55]} castShadow><boxGeometry args={[0.62, 0.08, 0.56]} /><Mat p={tex.wood} c="#9e6d3f" /></mesh>
      <mesh position={[0, 0.88, -0.82]} castShadow><boxGeometry args={[0.62, 0.85, 0.08]} /><Mat p={tex.wood} c="#9e6d3f" /></mesh>
      {/* Karthik's dusty old wooden cricket bat resting against the empty chair */}
      <group position={[0.42, 0.44, -0.45]} rotation={[0.18, 0.20, -0.22]}>
        <mesh position={[0, 0.28, 0]} castShadow><boxGeometry args={[0.13, 0.56, 0.045]} />
          <Mat p={tex.wood} c="#c99c62" /></mesh>
        <mesh position={[0, 0.68, 0]}><cylinderGeometry args={[0.022, 0.024, 0.30, 8]} />
          <meshStandardMaterial color="#3c4f6b" roughness={0.8} /></mesh>
      </group>
      {/* wooden veranda tea table holding framed Karthik sepia photo + fresh untouched murukku plate + 2 juice glasses */}
      <mesh position={[0, 0.62, 0.18]} castShadow receiveShadow><boxGeometry args={[1.15, 0.07, 0.68]} />
        <Mat p={tex.wood} /></mesh>
      {[-0.48, 0.48].map((lx, i) => <mesh key={i} position={[lx, 0.30, 0.18]}>
        <boxGeometry args={[0.07, 0.60, 0.56]} /><Mat p={tex.wood} /></mesh>)}
      {/* framed childhood sepia photo */}
      <group position={[-0.36, 0.90, 0.06]} rotation={[0, 0.35, 0]}>
        <mesh castShadow><boxGeometry args={[0.34, 0.42, 0.04]} /><meshStandardMaterial color="#5c3a1e" /></mesh>
        <mesh position={[0, 0, 0.022]}><planeGeometry args={[0.28, 0.35]} /><meshStandardMaterial map={tex.photo} /></mesh>
      </group>
      {/* brass platter heaped with golden spiral murukku */}
      <group position={[0.12, 0.68, 0.20]}>
        <mesh><cylinderGeometry args={[0.22, 0.18, 0.03, 18]} /><meshStandardMaterial color="#d8b256" metalness={0.78} roughness={0.28} /></mesh>
        {[[0, 0], [-0.07, 0.05], [0.08, -0.04], [-0.04, -0.07], [0.05, 0.07]].map(([mx, mz], i) => (
          <mesh key={i} position={[mx, 0.04 + (i % 2) * 0.022, mz]} rotation={[Math.PI / 2, 0, i]}>
            <torusGeometry args={[0.045, 0.016, 8, 16]} />
            <meshStandardMaterial color="#e39d3b" roughness={0.62} />
          </mesh>
        ))}
      </group>
      {/* 2 bright orange juice glasses */}
      {[0.38, 0.48].map((gx, i) => (
        <group key={i} position={[gx, 0.74, 0.16 + i * 0.14]}>
          <mesh><cylinderGeometry args={[0.042, 0.036, 0.14, 12]} />
            <meshStandardMaterial color="#ff9d2e" emissive="#ff7a14" emissiveIntensity={0.22} transparent opacity={0.88} roughness={0.18} /></mesh>
        </group>
      ))}
    </group>
    {ballInYard && <pointLight position={[-12.2, 2.2, -5.6]} intensity={1.8} distance={7.5} decay={1.6} color="#ffd588" />}
    <pointLight position={[-14.6, 2.4, -7.2]} intensity={1.9} distance={6.2} decay={1.6} color="#ffd894" />
  </group>
);

// ---------------------------------------------------------------- Articulated 3D Truth Shadow Figure (Pitch Charcoal Silhouette)
// Projected onto sunlit ground (y ~ 0.03m), animated completely independently of spoken dialogue!
function ActShadow({s}: {s: ShadowPose}) {
  const {origin, dir, pose, t, amt} = s;
  const yaw = Math.atan2(dir[0], dir[1]);
  const shake = pose === 'tremble' ? Math.sin(t * 28) * 0.09 : 0;
  const jump = pose === 'cheer_jump' ? Math.abs(Math.sin(t * 7.5)) * 0.36 : 0;
  const col = '#0a0d16';
  const matS = <meshBasicMaterial color={col} transparent opacity={0.94 * amt} />;

  // Living 3D Truth Shadow: semi-raised charcoal silhouette over soft warm highlight disc so it reads sharply from +14..+30 deg!
  return (
    <group position={[origin[0] + dir[0] * 0.48, 0.04 + jump, origin[2] + dir[1] * 0.48]}
      rotation={[0, yaw, 0]} scale={[1.05, pose === 'cheer_jump' ? 0.65 : 0.48, 1.24]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0.68]}>
        <circleGeometry args={[1.08, 24]} />
        <meshBasicMaterial color="#ffe5ac" transparent opacity={0.34 * amt} depthWrite={false} />
      </mesh>
      {pose === 'tremble' && <group position={[shake, 0, 0.35]}>
        {/* crouching shivering shadow covering its eyes with both shadow arms! */}
        <mesh position={[0, 0.52, 0.25]}><boxGeometry args={[0.48, 0.58, 0.56]} />{matS}</mesh>
        <mesh position={[0, 0.78, 0.75]}><sphereGeometry args={[0.25, 12, 10]} />{matS}</mesh>
        <mesh position={[-0.28, 0.72, 0.68]} rotation={[0.5, 0, -0.4]}><boxGeometry args={[0.15, 0.15, 0.50]} />{matS}</mesh>
        <mesh position={[0.28, 0.72, 0.68]} rotation={[0.5, 0, 0.4]}><boxGeometry args={[0.15, 0.15, 0.50]} />{matS}</mesh>
      </group>}
      {pose === 'give_vada' && <group position={[0, 0, 0.40]}>
        {/* leaning forward offering a crisp golden-rimmed vada silhouette to tiny stray pup silhouette! */}
        <mesh position={[0, 0.5, 0.20]}><boxGeometry args={[0.48, 0.5, 0.65]} />{matS}</mesh>
        <mesh position={[0, 0.6, 0.72]}><sphereGeometry args={[0.23, 12, 10]} />{matS}</mesh>
        <mesh position={[0.24, 0.55, 0.92]} rotation={[0, -0.25, 0]}><boxGeometry args={[0.15, 0.15, 0.62]} />{matS}</mesh>
        <mesh position={[0.26, 0.65, 1.24]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.10, 0.04, 8, 14]} />
          <meshBasicMaterial color="#e8a135" transparent opacity={0.95} />
        </mesh>
        {/* little cute puppy shadow wagging tail facing vada */}
        <group position={[0.32, 0.35, 1.68]}>
          <mesh><boxGeometry args={[0.22, 0.22, 0.36]} />{matS}</mesh>
          <mesh position={[0, 0.2, -0.22]}><sphereGeometry args={[0.12, 10, 8]} />{matS}</mesh>
          <mesh position={[0, 0.2, 0.24]} rotation={[0, Math.sin(t * 14) * 0.4, 0]}><boxGeometry args={[0.05, 0.05, 0.22]} />{matS}</mesh>
        </group>
      </group>}
      {pose === 'beg_parotta' && <group position={[0, 0, 0.38]}>
        {/* kneeling shadow bowing & begging with two outstretched palms */}
        <mesh position={[0, 0.5, 0.22]}><boxGeometry args={[0.46, 0.5, 0.55]} />{matS}</mesh>
        <mesh position={[0, 0.6, 0.66]}><sphereGeometry args={[0.22, 12, 10]} />{matS}</mesh>
        {[-0.22, 0.22].map((ax, i) => (
          <mesh key={i} position={[ax, 0.6, 0.96]} rotation={[0, i ? -0.15 : 0.15, 0]}><boxGeometry args={[0.13, 0.14, 0.54]} />{matS}</mesh>
        ))}
      </group>}
      {(pose === 'hug_ball' || pose === 'idle') && <group position={[0, 0, 0.36]}>
        {/* dropped shadow broomstick lying aside on courtyard */}
        <mesh position={[-0.68, 0.22, 0.65]} rotation={[0, 0.55, 0]}>
          <boxGeometry args={[0.08, 0.08, 1.15]} />{matS}
        </mesh>
        <mesh position={[-0.92, 0.22, 1.10]} rotation={[0, 0.55, 0]}>
          <boxGeometry args={[0.26, 0.10, 0.24]} />{matS}
        </mesh>
        {/* kneeling shadow gently embracing red cricket ball & raising hand to wipe a tear */}
        <mesh position={[0, 0.5, 0.22]}><boxGeometry args={[0.48, 0.5, 0.58]} />{matS}</mesh>
        <mesh position={[0, 0.6, 0.72]}><sphereGeometry args={[0.23, 12, 10]} />{matS}</mesh>
        <mesh position={[-0.24, 0.6, 0.68]} rotation={[0, 0.55, 0]}><boxGeometry args={[0.14, 0.14, 0.44]} />{matS}</mesh>
        {/* wiping eye hand */}
        <mesh position={[0.24, 0.68, 0.66 + Math.sin(t * 4) * 0.05]} rotation={[0, -0.45, 0]}>
          <boxGeometry args={[0.14, 0.14, 0.42]} />{matS}
        </mesh>
        {/* hugged glowing red cricket ball silhouette right over shadow chest */}
        {pose === 'hug_ball' && <mesh position={[-0.04, 0.85, 0.56]}>
          <sphereGeometry args={[0.13, 12, 10]} />
          <meshBasicMaterial color="#c92e28" />
        </mesh>}
      </group>}
      {pose === 'cheer_jump' && <group position={[0, 0, 0.35]}>
        {/* jubilant shadow jumping cleanly with both arms raised in victory V! */}
        <mesh position={[0, 0.5, 0.20]}><boxGeometry args={[0.46, 0.5, 0.55]} />{matS}</mesh>
        <mesh position={[0, 0.6, 0.65]}><sphereGeometry args={[0.23, 12, 10]} />{matS}</mesh>
        {[-0.32, 0.32].map((ax, i) => (
          <mesh key={i} position={[ax, 0.6, 0.88]} rotation={[0, i ? -0.45 : 0.45, 0]}><boxGeometry args={[0.14, 0.14, 0.56]} />{matS}</mesh>
        ))}
      </group>}
    </group>
  );
};

// ---------------------------------------------------------------- SetBefore / SetAfter
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const twist = t >= TWIST_SUN_T ? 1 : 0;
  const b = ballAt(t);
  return <>
    <hemisphereLight intensity={0.78} color="#ffd5a6" groundColor="#6b4e38" />
    {/* strong golden sunset sun pouring directly from Sarla Aunty horizon side */}
    <directionalLight position={[-22, 9.5, -14]} intensity={2.45} color="#ffb966" castShadow />
    <directionalLight position={[14, 5.0, 12]} intensity={0.85} color="#ffe0ba" />
    <HorizonWorld tex={tex} twist={twist} />
    <AnnachiBakery tex={tex} />
    <SarlaHouse tex={tex} ballInYard={b.p[0] < -8} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={inMemoryAt(t) ? 2.4 : 2.1} c="#ffe0aa" />
  </>;
};

const talkAt = (who: string, f: number) => {
  const m = MOUTH[Math.min(MOUTH.length - 1, Math.max(0, f))] ?? 0;
  const t = f / 30;
  if (who === 'mrsgreen' && ((t >= 30.4 && t < 33.4) || (t >= 62.0 && t < 66.9))) return m;
  return who === 'leo' ? m * 0.8 : 0;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const chars = ROBLOX(f);
  const shads = shadowsAt(t);
  const b = ballAt(t);
  const kp = posAt('leo', t);
  const sp = posAt('mrsgreen', t);
  return <>
    {chars.map((c, i) => <Roblox key={i} c={{...c, talk: talkAt(c.who, f)}} />)}
    {/* Articulated 3D Truth Shadows on ground */}
    {shads.map((s, i) => <ActShadow key={`sh-${i}`} s={s} />)}
    {/* Wooden Cricket Bat held by Kadhir during 17.8..24.5 & finale */}
    {((t >= 17.80 && t < 24.50) || t >= 67.20 || inMemoryAt(t)) && (
      <group position={[kp[0] + 0.28, 0.56, kp[2] + 0.22]}
        rotation={[t >= 21.4 && t < 22.4 ? 0.9 : 0.3, 0.35, -0.35]}>
        <mesh position={[0, -0.22, 0]} castShadow><boxGeometry args={[0.12, 0.52, 0.045]} />
          <Mat p={tex.wood} c="#d4a468" /></mesh>
        <mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.022, 0.022, 0.28, 8]} />
          <meshStandardMaterial color="#3c5270" /></mesh>
      </group>
    )}
    {/* Wooden Broomstick in Sarla Aunty's right hand (28.0..38.0s) */}
    {t >= 28.00 && t < 38.00 && (
      <group position={[sp[0] + 0.44, t < 33.8 ? 1.48 : 0.95, sp[2] + 0.24]}
        rotation={[t < 33.8 ? 0.45 : 0.15, 0, -0.38]}>
        <mesh castShadow><cylinderGeometry args={[0.024, 0.024, 1.15, 8]} />
          <Mat p={tex.wood} c="#8d5d34" /></mesh>
        <mesh position={[0, 0.58, 0]} castShadow><coneGeometry args={[0.14, 0.38, 10]} />
          <meshStandardMaterial color="#c99e4e" roughness={0.95} /></mesh>
      </group>
    )}
    {/* Bright Red Cricket Ball with crisp white seam visibility */}
    {b.vis && (
      <group position={b.p}>
        <mesh castShadow>
          <sphereGeometry args={[0.16, 16, 12]} />
          <meshStandardMaterial color="#e82e26" emissive="#a81b14" emissiveIntensity={0.28} roughness={0.32} />
        </mesh>
        <mesh rotation={[0.4, 0.6, 0]}>
          <torusGeometry args={[0.162, 0.014, 6, 18]} />
          <meshBasicMaterial color="#fff8e8" />
        </mesh>
      </group>
    )}
  </>;
};
