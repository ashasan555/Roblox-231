// 17_thatha_rent_3000 — slightly old Tamil bachelor house (NOT ruined): Exterior Veranda & Gate Lane,
// Room 1 Main Hall (switchboard + Noto Sans Tamil sticky note, spinning ceiling fan, cot, parotta foil,
// vibuthi packet + ash cloud, wall clock, blinking/turning Thatha wall photo), Room 2 Mirror & Almirah
// Bedroom (mirror, almirah, bedside lamp, faded son photo, broomstick), Room 3 Side Kitchenette behind a
// real doorway. Camera-aware dynamic wall culling (x=0 west wall, z=3.5 south wall) + PBR CanvasTextures.
// HOOK RULE: ALL React hooks live at the top of SetBefore/SetAfter BEFORE any conditional return.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {
  ROBLOX, type Stage, lightOnAt, fanSpinAt, clockHandAt, photoClueAt, doorCrackAt,
  ownerKeyAt, vibuthiAt, ghostAt, kadhirPosAt, krishPosAt, BEDSIDE_LAMP_T,
  FLASH_START_T, FLASH_END_T, GHOST_REVEAL_T, LIGHT_ON_T, CLIMAX_FLIP_T, CTA_START_T, FREEZE_T, frozenT,
} from './stage';
import {MOUTH} from './mouth';
import {TAKES} from './takes';
import {setupAt} from '../../engine/camera/camera';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; c?: string}> = ({n, cam, i = 2.0, c = '#ffe6be'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.65);
  return <pointLight position={[s.x + d.x * 1.05, s.y + 0.55, s.z + d.z * 1.05]} intensity={i} distance={4.6} decay={1.6} color={c} />;
};

function seeded(seed0: number) { let s = seed0 >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const shade = (hex: string, k: number) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return '#' + c.getHexString(); };
function canvas(w: number, h: number, paint: (g: CanvasRenderingContext2D, w: number, h: number) => void): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!, w, h); return c;
}
function tex(c: HTMLCanvasElement, rx = 1, ry = 1, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}

function plasterMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(201);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#c9bb9e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) {
      g.fillStyle = R() > 0.55 ? 'rgba(255,250,235,0.07)' : 'rgba(90,72,50,0.08)';
      g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 3);
    }
    for (let i = 0; i < 14; i++) {
      g.fillStyle = `rgba(122,96,64,${0.10 + R() * 0.14})`;
      g.beginPath(); g.ellipse(R() * w, R() * h, 18 + R() * 46, 10 + R() * 26, R() * 3, 0, 7); g.fill();
    }
    g.strokeStyle = 'rgba(120,96,64,0.16)'; g.lineWidth = 1.2;
    for (let i = 0; i < 10; i++) {
      g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y);
      for (let j = 0; j < 4; j++) { x += (R() - 0.5) * 70; y += R() * 34; g.lineTo(x, y); }
      g.stroke();
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3200; i++) { const v = Math.round(96 + R() * 72); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#a8a8a8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { g.fillStyle = `rgba(190,190,190,${0.15 + R() * 0.2})`; g.beginPath(); g.ellipse(R() * w, R() * h, 16 + R() * 40, 10 + R() * 24, R(), 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function mosaicMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(211);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#7a3d2c'; g.fillRect(0, 0, w, h);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      g.fillStyle = shade((tx + ty) % 2 === 0 ? '#8c4a34' : '#a85840', (R() - 0.5) * 0.07);
      g.fillRect(tx * 128 + 3, ty * 128 + 3, 122, 122);
      for (let i = 0; i < 320; i++) {
        g.fillStyle = R() > 0.5 ? 'rgba(255,220,190,0.06)' : 'rgba(40,16,10,0.08)';
        g.fillRect(tx * 128 + 3 + R() * 120, ty * 128 + 3 + R() * 120, 2 + R() * 3, 2);
      }
      g.strokeStyle = 'rgba(50,20,12,0.28)'; g.lineWidth = 1;
      g.beginPath(); let x = tx * 128 + 20 + R() * 88, y = ty * 128 + 8; g.moveTo(x, y);
      for (let j = 0; j < 4; j++) { x += (R() - 0.5) * 36; y += 22 + R() * 22; g.lineTo(x, y); }
      g.stroke();
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#909090'; g.fillRect(0, 0, w, h); g.strokeStyle = '#383838'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#585858'; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(60,60,60,${0.2 + R() * 0.25})`; g.beginPath(); g.ellipse(R() * w, R() * h, 14 + R() * 34, 8 + R() * 20, R(), 0, 7); g.fill(); } });
  return [map, bump, rough];
}
function woodMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(223);
  const map = canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#75502b'; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) {
      const y = p * 86; g.fillStyle = ['#825a33', '#6a4523', '#7c5430', '#633f1e'][p % 4]; g.fillRect(0, y, w, 84);
      for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(${38 + R() * 50},${22 + R() * 30},${8 + R() * 14},${0.25 + R() * 0.35})`; g.lineWidth = 1 + R() * 2; g.beginPath(); const yy = y + 8 + R() * 68; g.moveTo(0, yy); g.bezierCurveTo(170, yy + (R() - 0.5) * 8, 340, yy + (R() - 0.5) * 8, w, yy); g.stroke(); }
      g.fillStyle = 'rgba(20,12,5,0.7)'; g.fillRect(0, y + 84, w, 2);
    }
  });
  const bump = canvas(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const v = Math.round(100 + R() * 55); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(256, 256, (g, w, h) => { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(70,70,70,${0.15 + R() * 0.2})`; g.fillRect(0, i * 6.4, w, 2); } });
  return [map, bump, rough];
}
function steelFanMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(229);
  const map = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#6e3a26'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.strokeStyle = R() > 0.5 ? 'rgba(255,210,170,0.12)' : 'rgba(30,14,8,0.14)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, R() * h); g.lineTo(w, R() * h); g.stroke(); }
  });
  const bump = canvas(128, 128, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { const v = Math.round(105 + R() * 45); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(128, 128, (g, w, h) => { g.fillStyle = '#555555'; g.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { const v = Math.round(55 + R() * 50); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 18, 1); } });
  return [map, bump, rough];
}
function brassMaps(): [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] {
  const R = seeded(233);
  const map = canvas(256, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8f6c2c'); gr.addColorStop(0.3, '#e2c26a'); gr.addColorStop(0.55, '#c69e40'); gr.addColorStop(1, '#78591f');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.strokeStyle = R() > 0.5 ? 'rgba(255,240,190,0.14)' : 'rgba(70,46,12,0.12)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, R() * h); g.lineTo(w, R() * h); g.stroke(); }
  });
  const bump = canvas(128, 128, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { const v = Math.round(115 + R() * 30); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, 1); } });
  const rough = canvas(128, 128, (g, w, h) => { g.fillStyle = '#3a3a3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { const v = Math.round(44 + R() * 44); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(R() * w, R() * h, 20, 2); } });
  return [map, bump, rough];
}

function paintNote(): HTMLCanvasElement {
  // Noto Sans Tamil Bold rendered natively in Chromium (preloaded by Video.tsx) — never via PIL.
  return canvas(1024, 700, (g, w, h) => {
    g.fillStyle = '#f7e9a8'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(180,140,40,0.15)';
    for (let i = 0; i < 300; i++) g.fillRect((i * 37) % w, (i * 91) % h, 3, 3);
    g.strokeStyle = '#7a5a18'; g.lineWidth = 10; g.strokeRect(20, 20, w - 40, h - 40);
    g.fillStyle = '#c0392b'; g.font = 'bold 58px "Noto Sans Tamil", sans-serif'; g.textAlign = 'center';
    g.fillText('12 மணிக்கப்புறம்', w / 2, 250);
    g.fillStyle = '#1a1a20'; g.fillText('லைட் ஆஃப்', w / 2, 355);
    g.fillText('பண்ணாதே!', w / 2, 460);
    g.fillStyle = '#555560'; g.font = 'bold 40px "Noto Sans Tamil", sans-serif';
    g.fillText('— வீட்டு உரிமையாளர்', w / 2, 575);
  });
}
function paintThathaPhoto(): HTMLCanvasElement {
  // B&W portrait: bald white-haired thatha, round spectacles, white veshti + angavastram.
  return canvas(512, 640, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a4238'); gr.addColorStop(1, '#241f1a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2b2620'; g.beginPath(); g.arc(w / 2, 330, 172, 0, 7); g.fill();
    g.fillStyle = '#e8e2d4'; g.beginPath(); g.ellipse(w / 2, 215, 86, 100, 0, 0, 7); g.fill();       // head
    g.fillStyle = '#f4efe2'; g.beginPath(); g.ellipse(w / 2 - 78, 190, 22, 58, -0.25, 0, 7); g.fill(); // white side hair L
    g.beginPath(); g.ellipse(w / 2 + 78, 190, 22, 58, 0.25, 0, 7); g.fill();                            // white side hair R
    g.fillStyle = '#f4efe2'; g.beginPath(); g.ellipse(w / 2, 300, 42, 52, 0, 0, 7); g.fill();            // white beard
    g.strokeStyle = '#181410'; g.lineWidth = 7;
    g.beginPath(); g.arc(w / 2 - 40, 205, 34, 0, 7); g.stroke();                                        // spectacle L
    g.beginPath(); g.arc(w / 2 + 40, 205, 34, 0, 7); g.stroke();                                        // spectacle R
    g.beginPath(); g.moveTo(w / 2 - 6, 202); g.lineTo(w / 2 + 6, 202); g.stroke();
    g.fillStyle = '#181410';
    g.beginPath(); g.arc(w / 2 - 40, 205, 6, 0, 7); g.fill();                                           // eyes
    g.beginPath(); g.arc(w / 2 + 40, 205, 6, 0, 7); g.fill();
    g.strokeStyle = '#181410'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(w / 2 - 62, 178); g.lineTo(w / 2 - 18, 168); g.stroke();                    // brows
    g.beginPath(); g.moveTo(w / 2 + 62, 178); g.lineTo(w / 2 + 18, 168); g.stroke();
    g.beginPath(); g.moveTo(w / 2, 215); g.lineTo(w / 2 - 6, 250); g.lineTo(w / 2 + 6, 252); g.stroke(); // nose
    g.lineWidth = 4; g.beginPath(); g.arc(w / 2, 282, 20, 0.25, Math.PI - 0.25); g.stroke();            // gentle mouth
    g.fillStyle = '#efeadf'; g.beginPath(); g.moveTo(w / 2 - 120, h); g.lineTo(w / 2 - 40, 395); g.lineTo(w / 2 + 40, 395); g.lineTo(w / 2 + 120, h); g.closePath(); g.fill(); // veshti + angavastram
    g.strokeStyle = '#8a6a3a'; g.lineWidth = 8;
    g.beginPath(); g.moveTo(w / 2 - 45, 400); g.lineTo(w / 2 + 65, 560); g.stroke();                    // gold zari border
    g.fillStyle = 'rgba(255,250,235,0.10)'; g.fillRect(0, 0, w, 90);
  });
}
function paintSonPhoto(): HTMLCanvasElement {
  // Faded colour photo of a young man (son) — warm sepia, slightly damaged corner.
  return canvas(256, 320, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8a6a44'); gr.addColorStop(1, '#4a3420');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#d9b98a'; g.beginPath(); g.ellipse(w / 2, 118, 48, 56, 0, 0, 7); g.fill();
    g.fillStyle = '#2a1c10'; g.beginPath(); g.ellipse(w / 2, 82, 50, 26, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#181410';
    g.beginPath(); g.arc(w / 2 - 20, 112, 4, 0, 7); g.fill();
    g.beginPath(); g.arc(w / 2 + 20, 112, 4, 0, 7); g.fill();
    g.strokeStyle = '#2a1c10'; g.lineWidth = 3;
    g.beginPath(); g.arc(w / 2, 144, 20, 0.2, Math.PI - 0.2); g.stroke();
    g.fillStyle = '#7a4a2c'; g.beginPath(); g.moveTo(w / 2 - 74, h); g.lineTo(w / 2 - 24, 190); g.lineTo(w / 2 + 24, 190); g.lineTo(w / 2 + 74, h); g.closePath(); g.fill();
    g.fillStyle = 'rgba(244,238,220,0.22)'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(60,40,20,0.35)'; g.beginPath(); g.moveTo(w - 42, 0); g.lineTo(w, 0); g.lineTo(w, 42); g.closePath(); g.fill();
  });
}
function paintVibuthi(): HTMLCanvasElement {
  return canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b51f22'; g.lineWidth = 8; g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = '#b51f22'; g.font = 'bold 54px "Noto Sans Tamil", sans-serif'; g.textAlign = 'center';
    g.fillText('விபூதி', w / 2, 118);
    g.fillStyle = '#6a4a18'; g.font = 'bold 26px "Noto Sans Tamil", sans-serif';
    g.fillText('SACRED ASH', w / 2, 168);
    g.fillStyle = '#8a8a90'; g.beginPath(); g.ellipse(w / 2, 208, 52, 16, 0, 0, 7); g.fill();
  });
}
function paintClock(): HTMLCanvasElement {
  return canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#f4efe2'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill();
    g.strokeStyle = '#2a2118'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.stroke();
    g.fillStyle = '#2a2118'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center';
    for (let i = 1; i <= 12; i++) {
      const a = i * Math.PI / 6 - Math.PI / 2;
      g.fillText(String(i), 128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88 + 12);
    }
  });
}
function paintGlow(): HTMLCanvasElement {
  return canvas(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,220,180,0.45)'); gr.addColorStop(1, 'rgba(255,200,150,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}
function paintCtaCards(): HTMLCanvasElement[] {
  const mk = (t1: string, t2: string, c1: string, c2: string) => canvas(512, 128, (g, w, h) => {
    g.fillStyle = '#11121b'; g.fillRect(0, 0, w, h);
    g.strokeStyle = c1; g.lineWidth = 7; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = c2; g.font = 'bold 36px sans-serif'; g.textAlign = 'center'; g.fillText(t1, w / 2, 52);
    g.fillStyle = '#f4e8c8'; g.font = 'bold 24px sans-serif'; g.fillText(t2, w / 2, 94);
  });
  return [
    mk('0:22 CLUE?', 'PHOTO SIMITTI + THIRUMBINA!', '#ff3b5c', '#fff6e0'),
    mk('OPTION A', 'LIGHT OFF - BILL AAGUM!', '#ffb03b', '#fff6e0'),
    mk('OPTION B', 'THATHA KOODA ADJUST!', '#2eff8a', '#fff6e0'),
    mk('SUBSCRIBE', 'BELL ADICHIDU!', '#ff3b5c', '#fff6e0'),
    mk('FOLLOW +', 'DROPDOWN ILLA... THODU!', '#3b82ff', '#fff6e0'),
    mk('LIKE + COMMENT', 'TAG UR SNORING FRIEND!', '#ff3b5c', '#fff6e0'),
  ];
}

type Pb = {map: THREE.CanvasTexture; bump: THREE.CanvasTexture; rough: THREE.CanvasTexture};
type TexSet = {
  plaster: Pb; mosaic: Pb; wood: Pb; fanSteel: Pb; brass: Pb;
  note: THREE.CanvasTexture; thathaPhoto: THREE.CanvasTexture; sonPhoto: THREE.CanvasTexture;
  vibuthi: THREE.CanvasTexture; clockFace: THREE.CanvasTexture; glow: THREE.CanvasTexture;
  cta: THREE.CanvasTexture[];
};
function pbrOf(maps: [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement], rx = 1, ry = 1): Pb {
  return {map: tex(maps[0], rx, ry), bump: tex(maps[1], rx, ry, false), rough: tex(maps[2], rx, ry, false)};
}
function makeAllTex(): TexSet {
  return {
    plaster: pbrOf(plasterMaps(), 3, 1), mosaic: pbrOf(mosaicMaps(), 4, 3), wood: pbrOf(woodMaps(), 1, 1),
    fanSteel: pbrOf(steelFanMaps()), brass: pbrOf(brassMaps()),
    note: tex(paintNote()), thathaPhoto: tex(paintThathaPhoto()), sonPhoto: tex(paintSonPhoto()),
    vibuthi: tex(paintVibuthi()), clockFace: tex(paintClock()), glow: tex(paintGlow()),
    cta: paintCtaCards().map((c) => tex(c)),
  };
}

const Mat: React.FC<{p: Pb; c?: string; r?: number; m?: number; b?: number; e?: string; ei?: number; o?: number}> =
  ({p, c = '#ffffff', r = 0.7, m = 0.1, b = 0.04, e, ei = 0, o = 1}) => (
    <meshStandardMaterial map={p.map} bumpMap={p.bump} roughnessMap={p.rough} bumpScale={b}
      roughness={r} metalness={m} color={c} emissive={e ?? '#000000'} emissiveIntensity={ei}
      transparent={o < 1} opacity={o} />);

const AshSeeds: [number, number, number][] = Array.from({length: 16}, (_, i) => [
  Math.sin(i * 2.7) * 0.30, Math.cos(i * 1.9) * 0.26, (i % 5) * 0.09,
]);

// ---------------------------------------------------------------- set pieces
const WallClock: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const h = clockHandAt(t);
  return <group position={[4.70, 2.55, -3.40]}>
    <mesh castShadow><cylinderGeometry args={[0.31, 0.31, 0.055, 24]} />
      <meshStandardMaterial color="#3a2a18" roughness={0.6} metalness={0.2} /></mesh>
    <mesh position={[0, 0, 0.030]}><circleGeometry args={[0.285, 24]} />
      <meshStandardMaterial map={tex.clockFace} bumpMap={tex.clockFace} roughnessMap={tex.clockFace} bumpScale={0.1} roughness={0.5} /></mesh>
    <group rotation={[0, 0, -h.hour * Math.PI / 180]}>
      <mesh position={[0, 0.062, 0.038]}><boxGeometry args={[0.026, 0.145, 0.008]} /><meshStandardMaterial color="#14100a" roughness={0.5} /></mesh>
    </group>
    <group rotation={[0, 0, -h.minute * Math.PI / 180]}>
      <mesh position={[0, 0.095, 0.040]}><boxGeometry args={[0.018, 0.205, 0.008]} /><meshStandardMaterial color="#14100a" roughness={0.5} /></mesh>
    </group>
    <mesh position={[0, 0, 0.044]}><sphereGeometry args={[0.018, 10, 8]} /><meshStandardMaterial color="#8a6a2c" metalness={0.8} roughness={0.35} /></mesh>
  </group>;
};

const ThathaWallPhoto: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const clue = photoClueAt(t);
  return <group position={[4.70, 1.80, -3.42]} rotation={[0, clue.turn * -0.38, 0]}>
    <mesh castShadow><boxGeometry args={[0.62, 0.80, 0.045]} />
      <meshStandardMaterial color="#4a3118" roughness={0.55} metalness={0.15} /></mesh>
    <mesh position={[0, 0, 0.024]}><planeGeometry args={[0.54, 0.72]} />
      <meshStandardMaterial map={tex.thathaPhoto} bumpMap={tex.thathaPhoto} roughnessMap={tex.thathaPhoto} bumpScale={0.12} roughness={0.85} /></mesh>
    <mesh position={[0, 0, 0.026]}><planeGeometry args={[0.54, 0.72]} />
      <meshBasicMaterial color="#cfe0ff" transparent opacity={0.10 * clue.lit} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    {clue.blink > 0.35 && [-0.042, 0.042].map((ex, ei) => (
      <mesh key={ei} position={[ex, 0.088, 0.028]}>
        <planeGeometry args={[0.056, 0.032]} />
        <meshBasicMaterial color="#4a4238" transparent opacity={0.95 * clue.blink} depthWrite={false} />
      </mesh>
    ))}
    {clue.turn > 0.05 && <pointLight position={[0, 0.1, 0.45]} intensity={0.8 * clue.turn} distance={2.4} decay={1.8} color="#9fc0ff" />}
  </group>;
};

const Switchboard: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const on = lightOnAt(t);
  return <group position={[0.08, 1.42, 1.90]} rotation={[0, Math.PI / 2, 0]}>
    <mesh castShadow><boxGeometry args={[0.42, 0.68, 0.055]} />
      <meshStandardMaterial color="#e8e2d4" roughness={0.5} metalness={0.05} /></mesh>
    <mesh position={[0, 0, 0.029]}><boxGeometry args={[0.36, 0.62, 0.006]} />
      <meshStandardMaterial color="#d8d2c2" roughness={0.55} /></mesh>
    <mesh position={[-0.10, 0.06, 0.036]}><boxGeometry args={[0.05, 0.13, 0.03]} />
      <meshStandardMaterial color={on ? '#20242c' : '#6a5a44'} emissive={on ? '#ffb833' : '#000000'} emissiveIntensity={on ? 0.5 : 0} roughness={0.4} /></mesh>
    <mesh position={[0.10, 0.06, 0.036]}><boxGeometry args={[0.05, 0.13, 0.03]} />
      <meshStandardMaterial color="#20242c" roughness={0.4} /></mesh>
    <mesh position={[0, -0.16, 0.034]}><circleGeometry args={[0.052, 18]} />
      <meshStandardMaterial color="#3a3f48" roughness={0.4} metalness={0.3} /></mesh>
    <mesh position={[0, -0.16, 0.036]}><circleGeometry args={[0.022, 12]} />
      <meshStandardMaterial color={on ? '#ff3535' : '#4a1a1a'} emissive={on ? '#ff2020' : '#000000'} emissiveIntensity={on ? 1.6 : 0} roughness={0.35} /></mesh>
    {/* gold name-tag on the plate */}
    <mesh position={[0, 0.26, 0.034]}><planeGeometry args={[0.24, 0.065]} />
      <meshStandardMaterial map={tex.brass.map} metalness={0.85} roughness={0.3} /></mesh>
    {/* Noto Sans Tamil sticky-note warning (tidily tucked next to plate so ECU never clips right edge) */}
    <group position={[0.26, 0.10, 0.040]} rotation={[0, 0, 0.05]} scale={0.80}>
      <mesh><boxGeometry args={[0.58, 0.40, 0.012]} />
        <meshStandardMaterial map={tex.note} bumpMap={tex.note} roughnessMap={tex.note} bumpScale={0.15} roughness={0.9} /></mesh>
      <mesh position={[0, 0.20, 0.008]}><boxGeometry args={[0.56, 0.03, 0.004]} />
        <meshBasicMaterial color="#f7e9a8" transparent opacity={0.65} /></mesh>
    </group>
  </group>;
};

const CeilingFan: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const spin = fanSpinAt(t);
  return <group position={[3.0, 3.08, -0.4]}>
    <mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.028, 0.028, 0.28, 10]} />
      <meshStandardMaterial color="#3a2c1c" metalness={0.6} roughness={0.45} /></mesh>
    <group rotation={[0, spin, 0]}>
      <mesh castShadow><cylinderGeometry args={[0.13, 0.15, 0.10, 16]} /><Mat p={tex.fanSteel} r={0.45} m={0.75} b={0.02} /></mesh>
      {[0, 1, 2].map((i) => (<group key={i} rotation={[0, i * Math.PI * 2 / 3, 0]}>
        <mesh castShadow position={[0.52, -0.03, 0]} rotation={[0, 0, 0.05]}>
          <boxGeometry args={[0.78, 0.014, 0.20]} /><Mat p={tex.fanSteel} c="#8a4a2e" r={0.42} m={0.78} b={0.018} /></mesh>
      </group>))}
      <mesh position={[0, -0.06, 0]}><sphereGeometry args={[0.045, 12, 8]} />
        <meshStandardMaterial color="#d9b45e" metalness={0.9} roughness={0.3} /></mesh>
    </group>
  </group>;
};

const Cot: React.FC<{pos: [number, number, number]; ry: number; tex: TexSet; blanket?: string}> = ({pos, ry, tex, blanket = '#7a2e22'}) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <mesh castShadow position={[0, 0.32, 0]}><boxGeometry args={[1.95, 0.10, 0.95]} /><Mat p={tex.wood} r={0.72} m={0.02} b={0.04} /></mesh>
    <mesh position={[0, 0.40, 0]}><boxGeometry args={[1.88, 0.07, 0.88]} />
      <meshStandardMaterial color={blanket} roughness={0.95} /></mesh>
    {[-0.88, 0.88].map((x, i) => ([-0.40, 0.40].map((z, j) => (
      <mesh key={`${i}-${j}`} position={[x, 0.16, z]}><boxGeometry args={[0.07, 0.32, 0.07]} /><Mat p={tex.wood} c="#5a3d1e" r={0.8} m={0.02} b={0.04} /></mesh>
    ))) )}
    <mesh position={[-0.72, 0.475, 0]}><boxGeometry args={[0.42, 0.09, 0.62]} />
      <meshStandardMaterial color="#e8dcc0" roughness={0.95} /></mesh>
  </group>
);

const ParottaTable: React.FC<{tex: TexSet}> = ({tex}) => (
  <group position={[3.00, 0, 0.55]}>
    <mesh castShadow position={[0, 0.38, 0]}><boxGeometry args={[1.15, 0.05, 0.72]} /><Mat p={tex.wood} r={0.72} m={0.02} b={0.04} /></mesh>
    {[-0.50, 0.50].map((x, i) => ([-0.30, 0.30].map((z, j) => (
      <mesh key={`${i}-${j}`} position={[x, 0.19, z]}><boxGeometry args={[0.06, 0.38, 0.06]} /><Mat p={tex.wood} c="#5a3d1e" r={0.8} m={0.02} b={0.04} /></mesh>
    ))) )}
    {/* torn foil parcel with parotta pieces */}
    <group position={[-0.10, 0.41, 0.02]}>
      <mesh castShadow><boxGeometry args={[0.34, 0.02, 0.26]} />
        <meshStandardMaterial color="#c8ccd2" metalness={0.85} roughness={0.35} /></mesh>
      <mesh position={[0, 0.02, 0]}><boxGeometry args={[0.26, 0.03, 0.20]} />
        <meshStandardMaterial color="#e8b64a" roughness={0.85} /></mesh>
      {[[-0.06, -0.02], [0.07, 0.03], [0.0, 0.08]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.045, z]} rotation={[0, i * 0.8, 0]}>
          <cylinderGeometry args={[0.045, 0.05, 0.02, 10]} /><meshStandardMaterial color="#f0c86a" roughness={0.9} /></mesh>
      ))}
      <mesh position={[0.20, 0.015, 0.06]} rotation={[0.2, 0.3, 0.1]}><boxGeometry args={[0.16, 0.006, 0.12]} />
        <meshStandardMaterial color="#d9dde2" metalness={0.9} roughness={0.28} side={THREE.DoubleSide} /></mesh>
    </group>
    {/* vibuthi packet lives here until the throw (see VibuthiProp) */}
  </group>
);

const VibuthiProp: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const v = vibuthiAt(t);
  const dp = kadhirPosAt(t);
  const smudge = v.smudge;
  return <group>
    {v.packetAmt > 0.02 && <group position={v.packet} rotation={[0.3, frozenT(t) * 0.2, 0.1]}>
      <mesh castShadow><boxGeometry args={[0.20, 0.26, 0.03]} />
        <meshStandardMaterial map={tex.vibuthi} bumpMap={tex.vibuthi} roughnessMap={tex.vibuthi} bumpScale={0.15} roughness={0.85} transparent opacity={v.packetAmt} /></mesh>
    </group>}
    {v.cloudAmt > 0.02 && <group position={v.cloud}>
      {AshSeeds.map(([x, y, s], i) => (
        <mesh key={i} position={[x, y * 0.4, (s - 0.18) * 0.6]}>
          <sphereGeometry args={[0.045 + (i % 4) * 0.012, 8, 6]} />
          <meshBasicMaterial color="#f4efe2" transparent opacity={0.62 * v.cloudAmt} depthWrite={false} />
        </mesh>
      ))}
    </group>}
    {smudge > 0.03 && <group position={[dp.x, 0.96, dp.z]} rotation={[0, 0, 0]}>
      <mesh position={[0, 0.06, 0.20]}><planeGeometry args={[0.34, 0.30]} />
        <meshBasicMaterial map={tex.glow} color="#f4efe2" transparent opacity={0.55 * smudge} depthWrite={false} /></mesh>
      <mesh position={[0.10, 0.10, 0.21]}><planeGeometry args={[0.16, 0.12]} />
        <meshBasicMaterial color="#f4efe2" transparent opacity={0.70 * smudge} depthWrite={false} /></mesh>
      <mesh position={[-0.09, 0.02, 0.21]}><planeGeometry args={[0.20, 0.10]} />
        <meshBasicMaterial color="#efeadd" transparent opacity={0.60 * smudge} depthWrite={false} /></mesh>
    </group>}
  </group>;
};

const OwnerKey: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const k = ownerKeyAt(t);
  if (k.amt <= 0) return null;
  return <group position={k.p} rotation={[0, k.ry, 0.4]}>
    <mesh castShadow rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.016, 0.016, 0.13, 10]} />
      <meshStandardMaterial color="#d9dee4" metalness={0.94} roughness={0.22} /></mesh>
    <mesh position={[-0.075, 0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.033, 0.007, 8, 18]} />
      <meshStandardMaterial color="#c8ced4" metalness={0.94} roughness={0.24} /></mesh>
    <mesh position={[0.045, 0.028, 0]}><boxGeometry args={[0.028, 0.045, 0.008]} />
      <meshStandardMaterial color="#d9dee4" metalness={0.94} roughness={0.22} /></mesh>
    <mesh position={[0.068, 0.022, 0]}><boxGeometry args={[0.022, 0.035, 0.008]} />
      <meshStandardMaterial color="#d9dee4" metalness={0.94} roughness={0.22} /></mesh>
    <mesh position={[0, 0.04, 0]}><planeGeometry args={[0.26, 0.22]} />
      <meshBasicMaterial map={tex.glow} color="#fff0c0" transparent opacity={0.38 * k.glint} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <pointLight position={[0, 0.10, 0]} intensity={0.8 * k.glint} distance={1.8} decay={1.8} color="#fff4d0" />
  </group>;
};

const MirrorAlmirah: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const creak = 0.06 * Math.sin(t * 0.7) * (t >= GHOST_REVEAL_T && t < 54.59 ? 1 : 0.2);
  return <group>
    {/* dusty wooden Mirror frame + reflective inner plane (Room 2 north wall, facing +Z south into room) */}
    <group position={[9.20, 1.55, -3.52]} rotation={[0, 0, 0]}>
      <mesh castShadow><boxGeometry args={[0.78, 1.30, 0.05]} /><Mat p={tex.wood} c="#7a552e" r={0.55} m={0.03} b={0.03} /></mesh>
      <mesh position={[0, 0, 0.028]}><planeGeometry args={[0.64, 1.16]} />
        <meshStandardMaterial color="#9fb0bd" metalness={0.95} roughness={0.12} envMapIntensity={1.2} transparent opacity={t >= GHOST_REVEAL_T && t < 54.59 ? 0.75 : 1} /></mesh>
      {[-0.18, 0.10, 0.22].map((dx, i) => (<mesh key={i} position={[dx, 0, 0.030]} rotation={[0, 0, 0.12]}>
        <planeGeometry args={[0.03 + i * 0.012, 1.0]} /><meshBasicMaterial color="#e6f0f8" transparent opacity={0.08} depthWrite={false} /></mesh>))}
    </group>
    {/* wooden Almirah / cupboard with creaking double doors (Room 2 south side) */}
    <group position={[10.90, 0, 2.90]} rotation={[0, Math.PI, 0]}>
      <mesh castShadow position={[0, 1.05, 0]}><boxGeometry args={[1.45, 2.10, 0.55]} /><Mat p={tex.wood} r={0.68} m={0.02} b={0.04} /></mesh>
      {[-1, 1].map((s, i) => (
        <group key={i} position={[s * 0.36, 1.05, 0.285]} rotation={[0, s * creak, 0]}>
          <mesh castShadow><boxGeometry args={[0.68, 1.90, 0.04]} /><Mat p={tex.wood} c="#8a6236" r={0.62} m={0.02} b={0.03} /></mesh>
          <mesh position={[-s * 0.26, 0.62, 0.026]}><boxGeometry args={[0.045, 0.16, 0.02]} />
            <meshStandardMaterial color="#a68338" metalness={0.85} roughness={0.35} /></mesh>
        </group>
      ))}
      <mesh position={[0, 2.14, 0]}><boxGeometry args={[1.55, 0.08, 0.62]} /><Mat p={tex.wood} c="#6a4523" r={0.7} m={0.02} b={0.04} /></mesh>
    </group>
  </group>;
};

const BedsideLampAndPhoto: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const on = t >= BEDSIDE_LAMP_T;
  const flick = on ? 0.92 + 0.08 * Math.sin(t * 11) : 0;
  return <group>
    {/* bedside table + glowing lamp (Room 2) */}
    <group position={[9.60, 0, 2.75]}>
      <mesh castShadow position={[0, 0.30, 0]}><boxGeometry args={[0.52, 0.60, 0.42]} /><Mat p={tex.wood} r={0.72} m={0.02} b={0.04} /></mesh>
      <mesh position={[0, 0.64, 0]}><cylinderGeometry args={[0.035, 0.05, 0.06, 12]} />
        <meshStandardMaterial color="#3a2c18" metalness={0.6} roughness={0.4} /></mesh>
      <mesh position={[0, 0.78, 0]}><cylinderGeometry args={[0.075, 0.075, 0.22, 12]} />
        <meshStandardMaterial color="#5a4a2c" roughness={0.6} /></mesh>
      <mesh position={[0, 0.98, 0]}><cylinderGeometry args={[0.10, 0.14, 0.18, 16, 1, true]} />
        <meshStandardMaterial color={on ? '#ffd98a' : '#8a7a5a'} emissive={on ? '#ffbe55' : '#000000'} emissiveIntensity={on ? 1.6 * flick : 0}
          roughness={0.85} side={THREE.DoubleSide} /></mesh>
      {on && <mesh position={[0, 0.98, 0.02]}><planeGeometry args={[0.55, 0.55]} />
        <meshBasicMaterial map={tex.glow} color="#ffca6a" transparent opacity={0.45 * flick} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
      {on && <pointLight position={[0, 1.15, 0.25]} intensity={2.4 * flick} distance={5.5} decay={1.5} color="#ffbe5e" />}
    </group>
    {/* faded son photo on Room 2 cot pillow */}
    <group position={[9.15, 0.86, 2.45]} rotation={[-0.5, 0.3, 0]}>
      <mesh castShadow><boxGeometry args={[0.26, 0.33, 0.02]} />
        <meshStandardMaterial color="#5a4020" roughness={0.6} /></mesh>
      <mesh position={[0, 0, 0.011]}><planeGeometry args={[0.22, 0.29]} />
        <meshStandardMaterial map={tex.sonPhoto} bumpMap={tex.sonPhoto} roughnessMap={tex.sonPhoto} bumpScale={0.12} roughness={0.9} /></mesh>
    </group>
  </group>;
};

const BroomProp: React.FC<{t: number; tex: TexSet; spot: [number, number, number]; ry: number; lean?: number}> = ({t, tex, spot, ry, lean = 0.22}) => (
  <group position={spot} rotation={[0, ry, lean]}>
    <mesh castShadow position={[0, 0.62, 0]}><cylinderGeometry args={[0.020, 0.024, 1.24, 10]} /><Mat p={tex.wood} c="#8a6236" r={0.7} m={0.02} b={0.03} /></mesh>
    <mesh position={[0, 0.10, 0]}><cylinderGeometry args={[0.075, 0.045, 0.20, 10]} />
      <meshStandardMaterial color="#c9a45c" roughness={0.95} /></mesh>
    {[-0.03, 0, 0.03].map((dx, i) => (
      <mesh key={i} position={[dx, 0.03, 0]} rotation={[0, 0, dx * 6]}><boxGeometry args={[0.012, 0.10, 0.012]} />
        <meshStandardMaterial color="#b08c46" roughness={0.95} /></mesh>
    ))}
    <mesh position={[0, 1.18, 0]}><cylinderGeometry args={[0.030, 0.030, 0.05, 10]} />
      <meshStandardMaterial color="#5a3d1e" roughness={0.8} /></mesh>
  </group>
);

const Kitchenette: React.FC<{tex: TexSet}> = ({tex}) => (
  <group>
    {/* Room 3 — Side Kitchenette / Storage Alcove (x 4.0..9.5, z 3.5..7.2) behind real doorway */}
    <group position={[5.20, 0, 6.55]}>
      <mesh castShadow position={[0, 0.44, 0]}><boxGeometry args={[1.70, 0.88, 0.60]} /><Mat p={tex.wood} c="#6a4a28" r={0.75} m={0.02} b={0.04} /></mesh>
      <mesh position={[0, 0.91, 0]}><boxGeometry args={[1.78, 0.05, 0.66]} /><Mat p={tex.wood} c="#9c7348" r={0.55} m={0.03} b={0.03} /></mesh>
      <mesh position={[-0.42, 0.97, 0]}><cylinderGeometry args={[0.21, 0.21, 0.05, 18]} />
        <meshStandardMaterial color="#1c1e22" metalness={0.4} roughness={0.5} /></mesh>
      <mesh position={[-0.42, 0.965, 0]}><torusGeometry args={[0.095, 0.012, 8, 20]} />
        <meshStandardMaterial color="#2a5ad9" emissive="#1a3aa8" emissiveIntensity={0.7} roughness={0.4} /></mesh>
      {/* brass kettle */}
      <group position={[0.38, 0.94, 0.05]}>
        <mesh castShadow><cylinderGeometry args={[0.11, 0.13, 0.17, 14]} /><Mat p={tex.brass} r={0.28} m={0.88} b={0.01} /></mesh>
        <mesh position={[0, 0.10, 0]}><sphereGeometry args={[0.10, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mat p={tex.brass} r={0.28} m={0.88} b={0.01} /></mesh>
        <mesh position={[0, 0.20, 0]}><sphereGeometry args={[0.025, 10, 8]} /><meshStandardMaterial color="#3a2c18" roughness={0.6} /></mesh>
        <mesh position={[0.13, 0.06, 0]} rotation={[0, 0, -0.7]}><cylinderGeometry args={[0.018, 0.028, 0.12, 10]} /><Mat p={tex.brass} r={0.28} m={0.88} b={0.01} /></mesh>
        <mesh position={[-0.08, 0.14, -0.08]} rotation={[0.5, 0, 0.5]}><torusGeometry args={[0.055, 0.010, 8, 16, Math.PI]} /><meshStandardMaterial color="#3a2c18" roughness={0.7} /></mesh>
      </group>
      <mesh position={[0.68, 0.98, -0.10]}><cylinderGeometry args={[0.045, 0.055, 0.09, 12]} /><Mat p={tex.brass} r={0.28} m={0.88} b={0.01} /></mesh>
    </group>
    {/* wall shelf + steel dabbas */}
    <group position={[5.20, 1.85, 6.85]}>
      <mesh castShadow><boxGeometry args={[1.60, 0.04, 0.30]} /><Mat p={tex.wood} r={0.7} m={0.02} b={0.04} /></mesh>
      {[-0.55, -0.18, 0.22, 0.58].map((x, i) => (
        <mesh key={i} position={[x, 0.11, 0]}><cylinderGeometry args={[0.085, 0.085, 0.18, 12]} />
          <meshStandardMaterial color={['#b8c0c6', '#c8a83a', '#d9dee4', '#a8b4ac'][i]} metalness={i === 1 ? 0.6 : 0.85} roughness={0.35} /></mesh>
      ))}
    </group>
    {/* spare painted trunk */}
    <group position={[8.40, 0, 6.20]}>
      <mesh castShadow position={[0, 0.26, 0]}><boxGeometry args={[0.95, 0.52, 0.55]} />
        <meshStandardMaterial color="#3a6a4a" roughness={0.55} metalness={0.25} /></mesh>
      <mesh position={[0, 0.54, 0]}><boxGeometry args={[0.97, 0.06, 0.57]} />
        <meshStandardMaterial color="#2e563c" roughness={0.55} metalness={0.25} /></mesh>
      <mesh position={[0, 0.40, 0.285]}><boxGeometry args={[0.14, 0.16, 0.02]} />
        <meshStandardMaterial color="#8a6a2c" metalness={0.85} roughness={0.35} /></mesh>
    </group>
  </group>
);

const ThathaGhost: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const g = ghostAt(t);
  if (g.amt <= 0.01) return null;
  const sitDrop = g.sit * 0.62;
  const knee = g.sit;
  const sxz = 1 / Math.sqrt(Math.max(0.7, g.squash));
  const blinkY = Math.max(0.08, 1 - g.blink * 0.92);
  const browTilt = g.brow * -0.30; // negative brow (-1) -> inward V-scowl; positive (+1) -> sad/warm raised arch
  const browLift = g.brow * 0.014;
  const mouthOpen = 0.014 + g.mouth * 0.050;
  const smileTilt = g.mouthMood === 'warm' ? 0.14 : (g.mouthMood === 'sad' ? -0.18 : 0);
  return <group visible={g.amt > 0.01} position={[g.p[0], g.p[1] + g.hover + g.sit * 0.14 - sitDrop * 0.30, g.p[2]]} rotation={[0, g.ry * Math.PI / 180, 0]} scale={[sxz, g.squash, sxz]}>
    {/* white veshti (floor-sweeping cylinder — legs + feet always modelled inside, NEVER footless) */}
    <mesh castShadow position={[0, 0.52 - sitDrop * 0.22, 0]}>
      <cylinderGeometry args={[0.24, 0.34, 1.02, 14, 1, true]} />
      <meshStandardMaterial color="#f2ecdc" roughness={0.95} transparent opacity={g.amt} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, 1.04, 0]}>
      <cylinderGeometry args={[0.255, 0.245, 0.07, 14]} />
      <meshStandardMaterial color="#e2d8c2" roughness={0.9} transparent opacity={g.amt} /></mesh>
    {/* hidden legs/feet stay planted (walk/sit cleanly on cot mattress, never poking under cot) */}
    {[-0.13, 0.13].map((x, i) => (
      <mesh key={i} position={[x, 0.30 - knee * 0.10, knee * 0.24]} rotation={[knee * -1.42, 0, 0]}>
        <boxGeometry args={[0.16, 0.54, 0.16]} />
        <meshStandardMaterial color="#ede6d8" roughness={0.95} transparent opacity={g.amt * 0.85} /></mesh>
    ))}
    {[-0.13, 0.13].map((x, i) => (
      <mesh key={i} position={[x, 0.04 + knee * 0.26, knee * 0.36]}>
        <boxGeometry args={[0.15, 0.07, 0.22]} />
        <meshStandardMaterial color="#d8cbb2" roughness={0.8} transparent opacity={g.amt} /></mesh>
    ))}
    {/* bare elderly torso + angavastram drape */}
    <mesh castShadow position={[0, 1.32 - sitDrop * 0.2, 0]}>
      <boxGeometry args={[0.46, 0.55, 0.24]} />
      <meshStandardMaterial color="#d9b98a" roughness={0.85} transparent opacity={g.amt} /></mesh>
    <mesh position={[0.05, 1.34 - sitDrop * 0.2, 0.13]} rotation={[0, 0, 0.35]}>
      <boxGeometry args={[0.30, 0.62, 0.02]} />
      <meshStandardMaterial color="#f4efe2" roughness={0.95} transparent opacity={g.amt} /></mesh>
    <mesh position={[-0.18, 1.34 - sitDrop * 0.2, 0.13]} rotation={[0, 0, 0.35]}>
      <boxGeometry args={[0.05, 0.62, 0.022]} />
      <meshStandardMaterial color="#a8842c" metalness={0.35} roughness={0.5} transparent opacity={g.amt} /></mesh>
    {/* rounded shoulder joints bridging torso & arms (no gap) */}
    {[-0.25, 0.25].map((sx, i) => (
      <mesh key={`sh-${i}`} position={[sx, 1.50 - sitDrop * 0.2, 0]}><sphereGeometry args={[0.068, 10, 8]} />
        <meshStandardMaterial color="#d9b98a" roughness={0.85} transparent opacity={g.amt} /></mesh>
    ))}
    {/* arms: warm/sad gesturing arms or fierce two-handed broom lunge */}
    <group position={[-0.30, 1.52 - sitDrop * 0.2, 0]} rotation={[g.broom ? -1.25 - g.armL : (g.photo ? 0.55 : 0.25 + g.armL), 0, g.broom ? -0.52 : 0.28]}>
      <mesh position={[0, -0.26, 0]}><cylinderGeometry args={[0.055, 0.045, 0.52, 10]} />
        <meshStandardMaterial color="#d9b98a" roughness={0.85} transparent opacity={g.amt} /></mesh>
      <mesh position={[0, -0.55, 0]}><sphereGeometry args={[0.055, 10, 8]} />
        <meshStandardMaterial color="#d9c09a" roughness={0.8} transparent opacity={g.amt} /></mesh>
    </group>
    <group position={[0.30, 1.52 - sitDrop * 0.2, 0]} rotation={[g.broom ? -1.05 + g.armR : (g.sit ? 0.85 + g.armR : 0.25 + g.armR), 0, g.broom ? 0.45 : -0.28]}>
      <mesh position={[0, -0.26, 0]}><cylinderGeometry args={[0.055, 0.045, 0.52, 10]} />
        <meshStandardMaterial color="#d9b98a" roughness={0.85} transparent opacity={g.amt} /></mesh>
      <mesh position={[0, -0.55, 0]}><sphereGeometry args={[0.055, 10, 8]} />
        <meshStandardMaterial color="#d9c09a" roughness={0.8} transparent opacity={g.amt} /></mesh>
    </group>
    {/* expressive elderly head: tilt/yaw, blinking eyes, articulated eyebrows, synced mouth + spectacles */}
    <group position={[0, 1.84 - sitDrop * 0.2, 0]} rotation={[(g.sit ? 0.16 : 0.04) + g.headTilt, g.headYaw, 0]}>
      <mesh castShadow><sphereGeometry args={[0.19, 18, 14]} />
        <meshStandardMaterial color="#e6c9a0" roughness={0.8} transparent opacity={g.amt} /></mesh>
      {[-0.175, 0.175].map((x, i) => (
        <mesh key={i} position={[x, 0.03, -0.01]} rotation={[0, 0, i === 0 ? 0.25 : -0.25]}>
          <boxGeometry args={[0.055, 0.16, 0.10]} />
          <meshStandardMaterial color="#f4efe2" roughness={0.95} transparent opacity={g.amt} /></mesh>
      ))}
      <mesh position={[0, -0.145, 0.095]}><sphereGeometry args={[0.115, 14, 10]} />
        <meshStandardMaterial color="#f4efe2" roughness={0.95} transparent opacity={g.amt} /></mesh>
      {[-0.07, 0.07].map((x, i) => (
        <mesh key={i} position={[x, 0.03, 0.175]}><torusGeometry args={[0.052, 0.008, 8, 20]} />
          <meshStandardMaterial color="#2a2118" metalness={0.5} roughness={0.4} transparent opacity={g.amt} /></mesh>
      ))}
      <mesh position={[0, 0.04, 0.175]}><boxGeometry args={[0.035, 0.008, 0.008]} />
        <meshStandardMaterial color="#2a2118" metalness={0.5} roughness={0.4} transparent opacity={g.amt} /></mesh>
      {/* articulated bushy white eyebrows */}
      {[-0.072, 0.072].map((x, i) => (
        <mesh key={`brow-${i}`} position={[x, 0.092 + browLift, 0.178]} rotation={[0, 0, (i === 0 ? 1 : -1) * browTilt]}>
          <boxGeometry args={[0.078, 0.022, 0.024]} />
          <meshStandardMaterial color="#f8f5ec" roughness={0.9} transparent opacity={g.amt} />
        </mesh>
      ))}
      {g.redEyes > 0 ? (
        <group>
          {[-0.07, 0.07].map((x, i) => (
            <mesh key={i} position={[x, 0.03, 0.182]} scale={[1, blinkY, 1]}><sphereGeometry args={[0.027, 10, 8]} />
              <meshBasicMaterial color="#ff1a1a" transparent opacity={g.amt} /></mesh>
          ))}
          <mesh position={[0, 0.03, 0.19]}><planeGeometry args={[0.42, 0.30]} />
            <meshBasicMaterial map={tex.glow} color="#ff2222" transparent opacity={0.55 * g.amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
          <pointLight position={[0, 0.05, 0.45]} intensity={2.2 * g.amt} distance={4.0} decay={1.6} color="#ff2a22" />
        </group>
      ) : (
        <group>
          {[-0.07, 0.07].map((x, i) => (
            <mesh key={i} position={[x, 0.03, 0.180]} scale={[1, blinkY, 1]}><sphereGeometry args={[0.022, 8, 6]} />
              <meshBasicMaterial color="#14100a" transparent opacity={g.amt} /></mesh>
          ))}
        </group>
      )}
      <mesh position={[0, -0.01, 0.19]}><boxGeometry args={[0.042, 0.068, 0.042]} />
        <meshStandardMaterial color="#d9b98a" roughness={0.8} transparent opacity={g.amt} /></mesh>
      {/* expressive white mustache */}
      {[-0.035, 0.035].map((x, i) => (
        <mesh key={`stache-${i}`} position={[x, -0.055, 0.182]} rotation={[0, 0, (i === 0 ? 1 : -1) * (0.15 + smileTilt * 0.6)]}>
          <boxGeometry args={[0.065, 0.020, 0.020]} />
          <meshStandardMaterial color="#f4efe2" roughness={0.95} transparent opacity={g.amt} />
        </mesh>
      ))}
      {/* animated mouth (speaks on MOUTH[f], widens on roar, curves on warm/sad mood) */}
      <mesh position={[0, -0.092, 0.175]} rotation={[0.25 - smileTilt * 0.5, 0, 0]}>
        <boxGeometry args={[g.mouthMood === 'roar' ? 0.095 : 0.078, mouthOpen, 0.024]} />
        <meshStandardMaterial color={g.mouthMood === 'roar' || g.mouth > 0.25 ? '#3a1414' : '#7a4a32'} roughness={0.75} transparent opacity={g.amt} />
      </mesh>
    </group>
    {/* wooden cane (lowered warmly, raised threateningly on lunge) */}
    {!g.broom && <group position={[-0.38, 0.95, 0.30]} rotation={[0.18, 0, 0.10]}>
      <mesh castShadow position={[0, -0.42, 0]}><cylinderGeometry args={[0.018, 0.022, 0.88, 10]} /><Mat p={tex.wood} c="#6a4523" r={0.7} m={0.02} b={0.03} /></mesh>
      <mesh position={[0, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.016, 0.016, 0.16, 10]} /><Mat p={tex.wood} c="#6a4523" r={0.7} m={0.02} b={0.03} /></mesh>
    </group>}
    {/* giant broomstick lunge prop (climax only) */}
    {g.broom > 0 && <group position={[0.42, 1.55, 0.55]} rotation={[-0.9 + g.broomSwing, 0.2, -0.55]}>
      <mesh castShadow position={[0, 0.55, 0]}><cylinderGeometry args={[0.026, 0.032, 1.50, 10]} /><Mat p={tex.wood} c="#8a6236" r={0.7} m={0.02} b={0.03} /></mesh>
      <mesh position={[0, -0.28, 0]}><cylinderGeometry args={[0.10, 0.055, 0.24, 10]} />
        <meshStandardMaterial color="#c9a45c" roughness={0.95} transparent opacity={g.amt} /></mesh>
    </group>}
    {/* faded son photo held in lap while seated sadly */}
    {g.photo > 0 && <group position={[0, 0.72, 0.34]} rotation={[-0.35, 0, 0]}>
      <mesh castShadow><boxGeometry args={[0.24, 0.30, 0.018]} />
        <meshStandardMaterial color="#5a4020" roughness={0.6} transparent opacity={g.amt} /></mesh>
      <mesh position={[0, 0, 0.010]}><planeGeometry args={[0.20, 0.26]} />
        <meshStandardMaterial map={tex.sonPhoto} bumpMap={tex.sonPhoto} roughnessMap={tex.sonPhoto} bumpScale={0.12} roughness={0.9} transparent opacity={g.amt} /></mesh>
    </group>}
    {/* cold-blue / warm-amber aura spill */}
    <pointLight position={[0, 1.35, 0.55]} intensity={(g.warm ? 1.1 : 1.6) * g.amt} distance={4.2} decay={1.6}
      color={g.warm ? '#ffc06a' : '#7aa0d8'} />
    {!g.warm && g.redEyes <= 0 && <pointLight position={[0, 1.0, -0.3]} intensity={0.7 * g.amt} distance={3.4} decay={1.8} color="#5a7fbc" />}
  </group>;
};

const FrontDoor: React.FC<{t: number; tex: TexSet; cam: THREE.Vector3}> = ({t, tex}) => {
  const crack = doorCrackAt(t);
  const open = t >= CLIMAX_FLIP_T ? 1 : crack;
  const ang = -Math.PI / 2 + open * 1.50;
  return <group position={[-0.02, 0, -1.00]} rotation={[0, ang, 0]}>
    <mesh castShadow position={[0.47, 1.10, 0]}><boxGeometry args={[0.94, 2.20, 0.045]} /><Mat p={tex.wood} c="#7a552e" r={0.62} m={0.02} b={0.03} /></mesh>
    {[0.55, 1.05, 1.55].map((y, i) => (
      <mesh key={i} position={[0.47, y, 0.026]}><boxGeometry args={[0.80, 0.05, 0.012]} />
        <meshStandardMaterial color="#3a2c18" roughness={0.85} /></mesh>
    ))}
    <mesh position={[0.47, 1.28, 0]}><boxGeometry args={[0.22, 0.42, 0.052]} />
      <meshStandardMaterial color="#4a3118" roughness={0.7} /></mesh>
    <mesh position={[0.88, 1.08, 0.045]}><sphereGeometry args={[0.035, 12, 10]} />
      <meshStandardMaterial color="#a68338" metalness={0.85} roughness={0.35} /></mesh>
  </group>;
};

const CTA_APPEAR = [107.41, 112.22, 115.06, 115.06, 118.09, 118.09]; // clue, A, B, SUBSCRIBE, FOLLOW, LIKE+COMMENT
const sm01x = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };

const CtaCards: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  if (t < CTA_START_T) return null;
  // Crisp glowing holographic cards inside SOLID Room 1 against North wall span (x=2.25..3.45, z=-3.25),
  // facing SOUTH (+Z, rotation=[0,0,0]) directly into the calm Quicksilver camera,
  // clean above both talking boys and cleanly right of frozen Thatha + clear left of Clock/Photo (x=4.70).
  const spots: [number, number, number][] = [ // [x, y, idx] clear right of frozen Thatha + broom (x=1.28)
    [2.36, 2.74, 0], [3.46, 2.74, 1], [3.46, 2.38, 2],
    [2.36, 2.38, 3], [3.46, 2.02, 4], [2.36, 2.02, 5],
  ];
  return <group>
    {spots.filter(([, , idx]) => t >= CTA_APPEAR[idx]).map(([x, y, idx]) => {
      const s = 1.24 * (0.25 + 0.75 * sm01x((t - CTA_APPEAR[idx]) / 0.45));
      const bob = Math.sin(t * 1.8 + idx * 1.3) * 0.008;
      return (
      <group key={idx} position={[x, y + bob, -3.22]} rotation={[0, 0, 0]} scale={s}>
        <mesh position={[0, 0, -0.02]}><boxGeometry args={[0.84, 0.24, 0.025]} />
          <meshStandardMaterial color="#14151f" roughness={0.55} /></mesh>
        <mesh><planeGeometry args={[0.80, 0.20]} /><meshBasicMaterial map={tex.cta[idx]} color="#ffffff" /></mesh>
        <mesh position={[0, 0, 0.012]}><planeGeometry args={[0.92, 0.28]} />
          <meshBasicMaterial color="#ff3b5c" transparent opacity={0.22 + 0.06 * Math.sin(t * 6 + idx)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      </group>);
    })}
  </group>;
};

// Suspended ash puffs + parotta crumbs hovering strictly between frozen Thatha ([1.28,0.46,-1.75]) and boys (never over faces).
const FreezeSeeds: [number, number, number, number][] = Array.from({length: 24}, (_, i) => [
  1.10 + ((i * 37) % 15) / 15 * 0.95, 1.15 + ((i * 53) % 13) / 13 * 0.85,
  -1.50 + ((i * 29) % 17) / 17 * 0.65, (i % 3) / 3,
]);

const FreezeParticles: React.FC<{t: number}> = ({t}) => {
  if (t < 102.61) return null;
  const u = t < FREEZE_T ? sm01x((t - 102.61) / (FREEZE_T - 102.61)) : 1;
  const creep = t >= FREEZE_T ? (t - FREEZE_T) * 0.003 : 0;
  const tip: [number, number, number] = [1.50, 1.48, -1.15];
  return <group>
    {FreezeSeeds.map(([x, y, z, k], i) => (
      <mesh key={i}
        position={[tip[0] + (x - tip[0]) * u + creep * (i % 2 ? 1 : -0.6),
                   tip[1] + (y - tip[1]) * u - creep * 0.5,
                   tip[2] + (z - tip[2]) * u]}
        rotation={[frozenT(t) * 0.3 + i, frozenT(t) * 0.2 + i * 0.7, 0]}>
        {k < 0.34
          ? <sphereGeometry args={[0.028 + (i % 4) * 0.008, 8, 6]} />
          : <boxGeometry args={[0.045, 0.028, 0.035]} />}
        <meshStandardMaterial color={k < 0.34 ? '#f4efe2' : (k < 0.67 ? '#e8b64a' : '#c98a3a')} roughness={0.95} />
      </mesh>
    ))}
  </group>;
};

const HouseShell: React.FC<{t: number; tex: TexSet; cam: THREE.Vector3}> = ({t, tex, cam}) => {
  // Solid architectural walls ALWAYS visible inside rooms; cull West wall ONLY for far exterior veranda lane shots (cam.x < -0.25).
  const showWest = cam.x >= -0.25;
  const showSouth = true;
  const on = lightOnAt(t);
  const warm = t >= LIGHT_ON_T && t < CLIMAX_FLIP_T;
  return <group>
    {/* floors */}
    <mesh position={[6.0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[12.0, 7.0]} /><Mat p={tex.mosaic} r={0.38} m={0.18} b={0.03} /></mesh>
    <mesh position={[6.75, 0.006, 5.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[5.50, 3.70]} /><Mat p={tex.mosaic} c="#a89078" r={0.45} m={0.14} b={0.03} /></mesh>
    <mesh position={[-12.0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[24.0, 14.0]} /><Mat p={tex.mosaic} c="#8a7a68" r={0.52} m={0.10} b={0.03} /></mesh>
    {/* ceilings + wooden beams */}
    <mesh position={[6.0, 3.24, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[12.0, 7.0]} /><Mat p={tex.plaster} c="#b8a888" r={0.9} m={0.02} b={0.02} /></mesh>
    <mesh position={[6.75, 3.24, 5.35]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[5.50, 3.70]} /><Mat p={tex.plaster} c="#b8a888" r={0.9} m={0.02} b={0.02} /></mesh>
    {[1.0, 3.0, 5.0, 7.0, 9.0, 11.0].map((x, i) => (
      <mesh key={i} castShadow position={[x, 3.10, 0]}><boxGeometry args={[0.16, 0.14, 6.80]} /><Mat p={tex.wood} c="#5a3d1e" r={0.8} m={0.02} b={0.04} /></mesh>
    ))}
    {/* north wall (always solid) */}
    <mesh position={[6.0, 1.62, -3.60]} receiveShadow><planeGeometry args={[12.15, 3.25]} /><Mat p={tex.plaster} r={0.88} m={0.02} b={0.04} /></mesh>
    {/* Room 2 east wall */}
    <mesh position={[12.10, 1.62, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[7.20, 3.25]} /><Mat p={tex.plaster} c="#b8a888" r={0.88} m={0.02} b={0.04} /></mesh>
    {/* kitchenette south wall */}
    <mesh position={[6.75, 1.62, 7.29]} rotation={[0, Math.PI, 0]} receiveShadow><planeGeometry args={[5.50, 3.25]} /><Mat p={tex.plaster} c="#b0a080" r={0.88} m={0.02} b={0.04} /></mesh>
    {/* Room1/Room2 partition with real doorway arch (z -1.02..1.02 open) */}
    <mesh position={[6.50, 1.62, -2.26]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[2.48, 3.25]} /><Mat p={tex.plaster} c="#c0b098" r={0.88} m={0.02} b={0.04} /></mesh>
    <mesh position={[6.50, 1.62, 2.26]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[2.48, 3.25]} /><Mat p={tex.plaster} c="#c0b098" r={0.88} m={0.02} b={0.04} /></mesh>
    <mesh position={[6.50, 2.62, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[2.04, 1.25]} /><Mat p={tex.plaster} c="#c0b098" r={0.88} m={0.02} b={0.04} /></mesh>
    <mesh position={[6.50, 1.12, -1.02]}><boxGeometry args={[0.18, 2.24, 0.16]} /><Mat p={tex.wood} c="#7a552e" r={0.62} m={0.02} b={0.03} /></mesh>
    <mesh position={[6.50, 1.12, 1.02]}><boxGeometry args={[0.18, 2.24, 0.16]} /><Mat p={tex.wood} c="#7a552e" r={0.62} m={0.02} b={0.03} /></mesh>
    {/* West front wall with front-door opening (z -1.0..0) — culled when camera outside (x < 0) */}
    {showWest && <group>
      <mesh position={[0, 1.62, -2.25]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[2.50, 3.25]} /><Mat p={tex.plaster} r={0.88} m={0.02} b={0.04} /></mesh>
      <mesh position={[0, 1.62, 2.25]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[2.50, 3.25]} /><Mat p={tex.plaster} r={0.88} m={0.02} b={0.04} /></mesh>
      <mesh position={[0, 2.72, -0.50]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.00, 1.05]} /><Mat p={tex.plaster} r={0.88} m={0.02} b={0.04} /></mesh>
      <mesh position={[0, 1.10, -1.02]}><boxGeometry args={[0.16, 2.20, 0.16]} /><Mat p={tex.wood} c="#7a552e" r={0.62} m={0.02} b={0.03} /></mesh>
      <mesh position={[0, 1.10, 0.02]}><boxGeometry args={[0.16, 2.20, 0.16]} /><Mat p={tex.wood} c="#7a552e" r={0.62} m={0.02} b={0.03} /></mesh>
    </group>}
    {/* South wall with Room3 kitchenette doorway (x 4.0..5.0 open) — culled when camera south (z > 3.5) */}
    {showSouth && <group>
      <mesh position={[2.0, 1.62, 3.60]} rotation={[0, Math.PI, 0]}><planeGeometry args={[4.0, 3.25]} /><Mat p={tex.plaster} c="#c4b43e" r={0.88} m={0.02} b={0.04} /></mesh>
      <mesh position={[7.25, 1.62, 3.60]} rotation={[0, Math.PI, 0]}><planeGeometry args={[4.50, 3.25]} /><Mat p={tex.plaster} c="#b8a888" r={0.88} m={0.02} b={0.04} /></mesh>
      <mesh position={[4.50, 2.72, 3.60]} rotation={[0, Math.PI, 0]}><planeGeometry args={[1.00, 1.05]} /><Mat p={tex.plaster} c="#c4b43e" r={0.88} m={0.02} b={0.04} /></mesh>
      <mesh position={[4.00, 1.10, 3.50]}><boxGeometry args={[0.16, 2.20, 0.16]} /><Mat p={tex.wood} c="#7a552e" r={0.62} m={0.02} b={0.03} /></mesh>
      <mesh position={[5.00, 1.10, 3.50]}><boxGeometry args={[0.16, 2.20, 0.16]} /><Mat p={tex.wood} c="#7a552e" r={0.62} m={0.02} b={0.03} /></mesh>
    </group>}
    {/* lane side walls (exterior) */}
    <mesh position={[-7.0, 1.20, -6.90]}><planeGeometry args={[14.0, 2.40]} /><Mat p={tex.plaster} c="#9a8a74" r={0.9} m={0.02} b={0.04} /></mesh>
    <mesh position={[-7.0, 1.20, 6.90]} rotation={[0, Math.PI, 0]}><planeGeometry args={[14.0, 2.40]} /><Mat p={tex.plaster} c="#9a8a74" r={0.9} m={0.02} b={0.04} /></mesh>
    {/* interior practicals: ceiling tube + warm/cold pools driven by lightOnAt / warm TOD */}
    {on && <group position={[3.0, 2.95, -0.4]}>
      <mesh><boxGeometry args={[1.15, 0.05, 0.10]} />
        <meshStandardMaterial color="#4a3a28" roughness={0.6} /></mesh>
      <mesh position={[0, -0.035, 0]}><boxGeometry args={[1.05, 0.03, 0.07]} />
        <meshBasicMaterial color={warm ? '#ffd98a' : '#cfe0ff'} /></mesh>
      <pointLight position={[0, -0.45, 0]} intensity={warm ? 3.1 : 1.9} distance={9.5} decay={1.4}
        color={warm ? '#ffbe60' : '#a8c2f0'} />
    </group>}
    {!on && <group position={[3.0, 2.95, -0.4]}>
      <mesh position={[0, -0.035, 0]}><boxGeometry args={[1.05, 0.03, 0.07]} />
        <meshStandardMaterial color="#2a2c30" roughness={0.7} /></mesh>
      <pointLight position={[0, -0.45, 0]} intensity={0.28} distance={5.5} decay={1.6} color="#5a7fbc" />
    </group>}
    {on && <pointLight position={[8.6, 2.7, 0.5]} intensity={warm ? 2.4 : 1.2} distance={7.5} decay={1.5}
      color={warm ? '#ffc06a' : '#a8c2f0'} />}
    {!on && <pointLight position={[8.6, 2.7, 0.5]} intensity={0.5} distance={6.0} decay={1.6} color="#5a7fbc" />}
  </group>;
};

const VerandaLane: React.FC<{t: number; tex: TexSet}> = ({t, tex}) => {
  const day = t >= FLASH_START_T && t < FLASH_END_T;
  return <group>
    {/* open veranda roof slab + outer columns clear of the sprint corridor */}
    <mesh castShadow position={[-0.75, 2.42, 0]}><boxGeometry args={[1.50, 0.10, 5.60]} /><Mat p={tex.plaster} c="#8a7a64" r={0.85} m={0.02} b={0.04} /></mesh>
    {[[-1.50, -2.55], [-1.50, 2.55]].map(([x, z], i) => (
      <mesh key={i} castShadow position={[x, 1.18, z]}><boxGeometry args={[0.16, 2.36, 0.16]} /><Mat p={tex.plaster} c="#b8a888" r={0.85} m={0.02} b={0.04} /></mesh>
    ))}
    {/* open compound gate at lane far end (x=-13.80): center z∈[-1.15,+1.15] wide open with swung leaves */}
    <group position={[-13.80, 0, 0]}>
      {[-2.2, -1.15, 1.15, 2.2].map((z, i) => (
        <mesh key={i} castShadow position={[0, 1.05, z]}><boxGeometry args={[0.18, 2.10, 0.18]} /><Mat p={tex.plaster} c="#8a7a64" r={0.85} m={0.02} b={0.04} /></mesh>
      ))}
      <mesh position={[0, 2.15, 0]} rotation={[Math.PI / 2, 0, 0]}><boxGeometry args={[0.12, 4.50, 0.12]} />
        <meshStandardMaterial color="#2a2e36" metalness={0.7} roughness={0.45} /></mesh>
      {[-1.90, -1.52, 1.52, 1.90].map((z, i) => (
        <mesh key={i} position={[0, 1.02, z]}><boxGeometry args={[0.045, 2.02, 0.045]} />
          <meshStandardMaterial color="#2a2e36" metalness={0.7} roughness={0.45} /></mesh>
      ))}
      {[-1, 1].map((s, wi) => (
        <group key={`wing-${wi}`} position={[0, 0, s * 1.15]} rotation={[0, s * -1.35, 0]}>
          {[-0.25, -0.55, -0.85].map((dx, bi) => (
            <mesh key={bi} position={[dx, 0.98, 0]}><boxGeometry args={[0.04, 1.90, 0.04]} />
              <meshStandardMaterial color="#2a2e36" metalness={0.7} roughness={0.45} /></mesh>
          ))}
          <mesh position={[-0.50, 1.85, 0]}><boxGeometry args={[1.00, 0.05, 0.05]} />
            <meshStandardMaterial color="#2a2e36" metalness={0.7} roughness={0.45} /></mesh>
        </group>
      ))}
    </group>
    {/* wall lantern on veranda (day: faint, night: warm) */}
    <group position={[-0.15, 2.05, 2.95]}>
      <mesh><boxGeometry args={[0.06, 0.05, 0.18]} /><meshStandardMaterial color="#2a2e36" metalness={0.7} roughness={0.45} /></mesh>
      <mesh position={[0, -0.10, 0.12]}><sphereGeometry args={[0.055, 12, 10]} />
        <meshStandardMaterial color={day ? '#a89a7a' : '#ffca6a'} emissive={day ? '#000000' : '#ffbe55'} emissiveIntensity={day ? 0 : 1.4} roughness={0.4} /></mesh>
      {!day && <pointLight position={[0, -0.10, 0.30]} intensity={1.4} distance={4.0} decay={1.6} color="#ffbe5e" />}
    </group>
  </group>;
};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const t = f / 30;
  const on = lightOnAt(t);
  const warm = t >= LIGHT_ON_T && t < CLIMAX_FLIP_T;
  const dayFlash = t >= FLASH_START_T && t < FLASH_END_T;
  return <>
    <hemisphereLight intensity={dayFlash ? 1.35 : (on ? (warm ? 0.95 : 0.62) : 0.38)}
      color={dayFlash ? '#f4f8ff' : (warm ? '#ffd9a0' : '#8098bc')} groundColor={dayFlash ? '#a8a294' : '#242a38'} />
    <directionalLight position={[2, 5, 9]} intensity={dayFlash ? 1.30 : (on ? 0.45 : 0.22)}
      color={dayFlash ? '#fff5e6' : '#9cb6e8'} />
    <HouseShell t={t} tex={tex} cam={cam} />
    <VerandaLane t={t} tex={tex} />
    <FrontDoor t={t} tex={tex} cam={cam} />
    <Switchboard t={t} tex={tex} />
    <CeilingFan t={t} tex={tex} />
    <WallClock t={t} tex={tex} />
    <ThathaWallPhoto t={t} tex={tex} />
    <ParottaTable tex={tex} />
    <Cot pos={[1.85, 0, 2.45]} ry={0} tex={tex} blanket="#7a2e22" />
    <Cot pos={[8.60, 0, 2.55]} ry={0} tex={tex} blanket="#2e4a6a" />
    <VibuthiProp t={t} tex={tex} />
    <FreezeParticles t={t} />
    <OwnerKey t={t} tex={tex} />
    <MirrorAlmirah t={t} tex={tex} />
    <BedsideLampAndPhoto t={t} tex={tex} />
    <BroomProp t={t} tex={tex} spot={[11.45, 0, -2.85]} ry={Math.PI} lean={0.20} />
    <Kitchenette tex={tex} />
    <CtaCards t={t} tex={tex} />
    <ThathaGhost t={t} tex={tex} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={t >= CLIMAX_FLIP_T && t < CTA_START_T ? 2.2 : 2.6} c={t >= CLIMAX_FLIP_T && t < CTA_START_T ? '#ffc4b0' : '#ffe6be'} />
  </>;
};

const talkAt = (who: string, t: number, f: number) => {
  const m = MOUTH[Math.min(MOUTH.length - 1, Math.max(0, f))] ?? 0;
  if (who === 'kid' && ((t >= 107.41 && t < 115.0) || (t >= 118.0 && t < 123.7))) return m; // Krishnan outside frozen time
  if (who === 'leo' && ((t >= 115.06 && t < 117.8) || (t >= 123.8 && t < 124.7))) return m; // Kadhir reacting/speaking turns
  if (who === 'dad' && t >= 19.655 && t <= 21.34) return m;                     // owner quoted line "Advance-um venaam..."
  return 0;
};

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f / 30;
  return <>
    {chars.map((c, i) => <Roblox key={i} c={{...c, talk: talkAt(c.who, t, f)}} />)}
  </>;
};
