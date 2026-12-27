// Hostel 2AM Knock — heavily engineered procedural 3D: hostel study room (bunk/desk/Maggi station/window
// night vista) + newly-built apartment corridor zone (archway spine: caged tube lights, ROOM 204/205/206
// doors, extinguisher, EXIT, shoe rack, receding arches) + wet tiled bathroom. All props self-authored
// multi-part; all surfaces CanvasTexture PBR (map + bumpMap + roughnessMap, anisotropy=8). Echo Warden =
// floating antagonist with spine ridges, long fingers, tattered hem + oversized glowing round spectacles.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {ROBLOX, wardenAt, type Stage} from './stage';
import {TAKES} from './takes';
import {WORDS} from './timeline';
import {setupAt} from '../../engine/camera/camera';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// Spoken knock cues from LOCKED WORDS (Takk! x3 @30.159/30.943/31.220, knock-back thatti, @33.801, senior shout @12.166).
const KNOCK_TS: number[] = WORDS.filter((w) => w[0].startsWith('Takk')).map((w) => w[1]);
const THATTI_T = WORDS.find((w) => w[0].startsWith('thatti'))?.[1] ?? 33.801;
const SHAKE_TS: number[] = [...KNOCK_TS, THATTI_T, 12.166];

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.0, side = 1, c = '#ffe1b0'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.75);
  return <pointLight position={[s.x + d.x * 1.15, s.y + 0.55, s.z + d.z * 1.15]} intensity={i} distance={5.0} decay={1.6} color={c} />;
};

// ---------- PBR CanvasTexture painters ----------
function seeded(seed0: number) { let s = seed0 >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function paintWood(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(11);
  g.fillStyle = '#6e4a26'; g.fillRect(0, 0, 512, 512);
  for (let p = 0; p < 6; p++) {
    const y = p * 86; g.fillStyle = ['#7a5230', '#654321', '#75502c', '#5f3d1e'][p % 4]; g.fillRect(0, y, 512, 84);
    for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(${40 + R() * 60},${26 + R() * 36},${10 + R() * 18},${0.25 + R() * 0.4})`; g.lineWidth = 1 + R() * 2.4;
      g.beginPath(); const yy = y + 8 + R() * 68; g.moveTo(0, yy); g.bezierCurveTo(150, yy + (R() - 0.5) * 9, 340, yy + (R() - 0.5) * 9, 512, yy + (R() - 0.5) * 6); g.stroke(); }
    for (let i = 0; i < 3; i++) { const kx = R() * 512, ky = y + 18 + R() * 48; g.strokeStyle = 'rgba(46,29,12,0.65)'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(kx, ky, 7 + R() * 8, 4 + R() * 5, 0, 0, Math.PI * 2); g.stroke(); }
    g.fillStyle = 'rgba(24,14,5,0.85)'; g.fillRect(0, y + 84, 512, 2);
  }
  return c;
}
function paintPlaster(base = '#8a7a63', dark = '#77664f'): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(23);
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,244,220,0.07)' : 'rgba(40,30,18,0.08)'; g.fillRect(R() * 512, R() * 512, 1 + R() * 3, 1 + R() * 3); }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(60,48,32,${0.03 + R() * 0.06})`; g.beginPath(); g.ellipse(R() * 512, R() * 512, 22 + R() * 70, 14 + R() * 40, R(), 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = 'rgba(52,40,26,0.35)'; g.lineWidth = 1.4;
  for (let i = 0; i < 5; i++) { let x = R() * 512, y = R() * 300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (R() - 0.5) * 46; y += 22 + R() * 34; g.lineTo(x, y); } g.stroke(); }
  const gr = g.createLinearGradient(0, 380, 0, 512); gr.addColorStop(0, 'rgba(64,50,34,0)'); gr.addColorStop(1, dark); g.globalAlpha = 0.16; g.fillStyle = gr; g.fillRect(0, 380, 512, 132); g.globalAlpha = 1;
  return c;
}
function paintTileFloor(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(37);
  g.fillStyle = '#49606a'; g.fillRect(0, 0, 512, 512);
  const cols = ['#9db8bd', '#8fa9b2', '#a7c0c2', '#93adb4'];
  for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
    g.fillStyle = cols[(tx + ty * 4) % 4]; g.fillRect(tx * 128 + 3, ty * 128 + 3, 122, 122);
    for (let i = 0; i < 320; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(30,50,58,0.08)'; g.fillRect(tx * 128 + R() * 122, ty * 128 + R() * 122, 2, 2); }
    g.strokeStyle = 'rgba(230,245,248,0.20)'; g.lineWidth = 5; g.beginPath(); g.moveTo(tx * 128 + 16, ty * 128 + 12); g.lineTo(tx * 128 + 66, ty * 128 + 12); g.stroke();
  }
  for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(190,225,235,${0.05 + R() * 0.08})`; g.beginPath(); g.ellipse(R() * 512, R() * 512, 20 + R() * 60, 10 + R() * 26, R(), 0, Math.PI * 2); g.fill(); }
  return c;
}
function paintTileWall(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const R = seeded(41);
  g.fillStyle = '#5d737b'; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 8; r++) { const off = (r % 2) * 64; for (let col = -1; col < 5; col++) {
    g.fillStyle = ['#b8d2d0', '#a9c6c6', '#c1d9d7'][((col + r) % 3 + 3) % 3]; g.fillRect(col * 128 + off + 3, r * 64 + 3, 122, 58);
    for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(col * 128 + off + R() * 120, r * 64 + R() * 56, 2, 2); }
  } }
  return c;
}
function paintBedding(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!; const R = seeded(53);
  g.fillStyle = '#3d5a80'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#46688f' : '#37516f'; g.fillRect(0, i * 32, 256, 16); }
  for (let i = 0; i < 1600; i++) { g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(R() * 256, R() * 256, 2, 2); }
  return c;
}
function paintScreen(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d')!; const R = seeded(67);
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#16283f'; g.fillRect(0, 0, 512, 44);
  g.fillStyle = '#ff5f57'; g.beginPath(); g.arc(24, 22, 7, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#febc2e'; g.beginPath(); g.arc(48, 22, 7, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#28c840'; g.beginPath(); g.arc(72, 22, 7, 0, Math.PI * 2); g.fill();
  const cols = ['#7ee787', '#79c0ff', '#d2a8ff', '#ffa657', '#a5d6ff'];
  for (let i = 0; i < 11; i++) { const y = 66 + i * 20; let x = 24 + (i % 3) * 26;
    for (let k = 0; k < 3 + R() * 3; k++) { const w = 30 + R() * 80; g.fillStyle = cols[Math.floor(R() * cols.length)]; g.globalAlpha = 0.85; g.fillRect(x, y, w, 8); g.globalAlpha = 1; x += w + 14; if (x > 430) break; } }
  g.fillStyle = '#ffffff'; g.font = 'bold 54px sans-serif'; g.textAlign = 'right'; g.fillText('2:00 AM', 488, 302);
  g.fillStyle = '#ff6b5e'; g.beginPath(); g.arc(492, 66, 6, 0, Math.PI * 2); g.fill();
  return c;
}
function paintClock(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = '#ece5d4'; g.beginPath(); g.arc(128, 128, 122, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#2b2b30'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 116, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#2b2b30';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.save(); g.translate(128, 128); g.rotate(a); g.fillRect(-4, -108, 8, i % 3 === 0 ? 24 : 14); g.restore(); }
  g.strokeStyle = '#1c1c22'; g.lineCap = 'round';
  g.lineWidth = 13; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(Math.PI / 3) * 62, 128 - Math.cos(Math.PI / 3) * 62); g.stroke(); // hour hand at 2:00
  g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 36); g.stroke();
  g.fillStyle = '#1c1c22'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('2:00', 128, 196);
  return c;
}
function paintSpectacles(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 128);
  g.strokeStyle = '#8ef4ff'; g.lineWidth = 10; g.shadowColor = '#54e0ff'; g.shadowBlur = 16;
  g.beginPath(); g.arc(70, 64, 40, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(186, 64, 40, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(110, 58); g.lineTo(146, 58); g.stroke();
  g.shadowBlur = 0;
  return c;
}
function paintSign(text: string, sub: string): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d')!;
  g.fillStyle = '#22303a'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#cfe6ee'; g.lineWidth = 6; g.strokeRect(10, 10, 492, 140);
  g.fillStyle = '#f2f8fa'; g.font = 'bold 58px sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 82);
  g.fillStyle = '#9fc8d8'; g.font = 'bold 30px sans-serif'; g.fillText(sub, 256, 128);
  return c;
}
function paintPoster(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 384; const g = c.getContext('2d')!; const R = seeded(71);
  g.fillStyle = '#e8dfc8'; g.fillRect(0, 0, 256, 384);
  g.fillStyle = '#8a3324'; g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#fff4e0'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('EXAM WEEK', 128, 42);
  g.fillStyle = '#33414e';
  for (let i = 0; i < 9; i++) g.fillRect(28, 92 + i * 28, 140 + R() * 60, 10);
  g.fillStyle = '#8a3324'; g.font = 'bold 44px sans-serif'; g.fillText('214', 128, 356);
  return c;
}

function paintWindowNight(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d')!; const R = seeded(83);
  const sky = g.createLinearGradient(0, 0, 0, 320); sky.addColorStop(0, '#0a1526'); sky.addColorStop(0.7, '#12233d'); sky.addColorStop(1, '#1a2f4d');
  g.fillStyle = sky; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#dfeaf5'; g.beginPath(); g.arc(438, 52, 17, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(223,234,245,0.25)'; g.beginPath(); g.arc(438, 52, 30, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(230,240,255,${0.25 + R() * 0.6})`; g.fillRect(R() * 512, R() * 150, 1.6, 1.6); }
  // exterior night apartment blocks (parallax layers) with lit windows
  const blocks: [number, number, number, number, string][] = [[-10, 110, 130, 210, '#16283f'], [105, 70, 110, 250, '#1d3350'], [205, 130, 140, 190, '#14263e'], [335, 55, 120, 265, '#1b3049'], [445, 120, 90, 200, '#16283f']];
  for (const [bx, by, bw, bh, col] of blocks) {
    g.fillStyle = col; g.fillRect(bx, by, bw, bh);
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(bx, by, bw, 10);
    for (let wy = by + 16; wy < by + bh - 12; wy += 18) for (let wx = bx + 8; wx < bx + bw - 10; wx += 16) {
      if (R() > 0.42) { g.fillStyle = R() > 0.3 ? 'rgba(255,196,110,0.92)' : 'rgba(190,220,255,0.85)'; g.fillRect(wx, wy, 8, 10); }
    }
  }
  g.fillStyle = '#0b1728'; g.fillRect(0, 292, 512, 28);
  // rain streaks on the pane
  for (let i = 0; i < 46; i++) { const x = R() * 512, y = R() * 300, l = 14 + R() * 42; g.strokeStyle = `rgba(190,220,240,${0.10 + R() * 0.22})`; g.lineWidth = 1 + R() * 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + l); g.stroke(); }
  return c;
}
function paintBoard(title: string, bar: string, rows: string[]): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 340; const g = c.getContext('2d')!; const R = seeded(89);
  g.fillStyle = '#a87f52'; g.fillRect(0, 0, 512, 340);
  for (let i = 0; i < 2400; i++) { g.fillStyle = R() > 0.5 ? 'rgba(70,45,20,0.10)' : 'rgba(255,230,190,0.08)'; g.fillRect(R() * 512, R() * 340, 2, 2); }
  g.fillStyle = '#f3ead2'; g.fillRect(26, 22, 460, 296);
  g.fillStyle = 'rgba(120,90,40,0.20)'; g.fillRect(26, 292, 460, 26);
  g.fillStyle = bar; g.fillRect(26, 22, 460, 52);
  g.fillStyle = '#fff6e0'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText(title, 256, 60);
  g.textAlign = 'left'; g.font = 'bold 25px sans-serif';
  rows.forEach((r, i) => { g.fillStyle = i % 2 ? '#3a3f4a' : '#5a3a32'; g.fillText(r, 48, 118 + i * 34); });
  return c;
}
function paintMaggi(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d')!; const R = seeded(97);
  g.fillStyle = '#d81f26'; g.fillRect(0, 0, 256, 320);
  g.fillStyle = '#f7c948'; g.fillRect(0, 96, 256, 46); g.fillRect(0, 232, 256, 12);
  g.fillStyle = '#ffffff'; g.font = 'bold 52px sans-serif'; g.textAlign = 'center'; g.fillText('MAGGI', 128, 186);
  g.font = 'bold 19px sans-serif'; g.fillStyle = '#ffe9b0'; g.fillText('2-MIN NOODLES', 128, 214);
  g.strokeStyle = '#f2c14e'; g.lineWidth = 5;
  for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(128, 262, 16 + i * 9, R() * 3, R() * 3 + 4.2); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = 'bold 15px sans-serif'; g.fillText('MASALA', 128, 60);
  return c;
}
function paintPlaque(text: string): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 384; c.height = 128; const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#c9a45c'); gr.addColorStop(0.5, '#a8843c'); gr.addColorStop(1, '#8a6a2e');
  g.fillStyle = gr; g.fillRect(0, 0, 384, 128);
  g.strokeStyle = '#5f4a1e'; g.lineWidth = 7; g.strokeRect(9, 9, 366, 110);
  g.fillStyle = '#2e2410'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.fillText(text, 192, 86);
  g.fillStyle = '#e8d5a0'; [[22, 22], [362, 22], [22, 106], [362, 106]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill(); });
  return c;
}
function paintExit(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 384; c.height = 144; const g = c.getContext('2d')!;
  g.fillStyle = '#07301c'; g.fillRect(0, 0, 384, 144);
  g.strokeStyle = '#39e08a'; g.lineWidth = 6; g.strokeRect(10, 10, 364, 124);
  g.fillStyle = '#b8ffd9'; g.font = 'bold 74px sans-serif'; g.textAlign = 'center'; g.fillText('EXIT', 176, 98);
  g.beginPath(); g.moveTo(292, 56); g.lineTo(338, 72); g.lineTo(292, 88); g.closePath(); g.fill();
  return c;
}
function paintBreaker(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 320; c.height = 420; const g = c.getContext('2d')!;
  g.fillStyle = '#707a84'; g.fillRect(0, 0, 320, 420);
  g.strokeStyle = '#3c444c'; g.lineWidth = 8; g.strokeRect(8, 8, 304, 404);
  g.fillStyle = '#f7c948'; g.beginPath(); g.moveTo(160, 26); g.lineTo(206, 100); g.lineTo(114, 100); g.closePath(); g.fill();
  g.fillStyle = '#1c1c22'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('!', 160, 92);
  g.font = 'bold 27px sans-serif'; g.fillText('CAUTION 415V', 160, 140);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { g.fillStyle = '#2c333a'; g.fillRect(48 + i * 84, 168 + r * 52, 52, 34); g.fillStyle = '#c8ccd0'; g.fillRect(48 + i * 84 + 18, 168 + r * 52 + 8, 16, 18); }
  g.fillStyle = '#b03030'; g.fillRect(128, 382, 64, 22);
  return c;
}
function paintSubscribeCard(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 512; c.height = 144; const g = c.getContext('2d')!;
  g.fillStyle = '#14141e'; g.fillRect(0, 0, 512, 144);
  const gr = g.createLinearGradient(0, 0, 512, 144);
  gr.addColorStop(0, '#f58529'); gr.addColorStop(0.5, '#dd2a7b'); gr.addColorStop(1, '#8134af');
  g.strokeStyle = gr; g.lineWidth = 7; g.strokeRect(8, 8, 496, 128);
  g.fillStyle = gr; g.fillRect(26, 28, 88, 88);
  g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.strokeRect(42, 44, 56, 56);
  g.beginPath(); g.arc(70, 72, 15, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(87, 55, 4, 0, Math.PI * 2); g.fill();
  g.font = 'bold 44px sans-serif'; g.textAlign = 'left'; g.fillText('FOLLOW ME', 136, 70);
  g.fillStyle = '#ffd166'; g.font = 'bold 28px sans-serif'; g.fillText('TO SAVE US!  PART 2?', 136, 112);
  return c;
}
function paintWetFloor(): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d')!;
  g.fillStyle = '#f7c948'; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#1c1c22'; g.lineWidth = 8; g.strokeRect(8, 8, 240, 304);
  g.beginPath(); g.moveTo(128, 44); g.lineTo(200, 168); g.lineTo(56, 168); g.closePath(); g.stroke();
  g.strokeStyle = '#1c1c22'; g.lineWidth = 9; g.lineCap = 'round';
  g.beginPath(); g.moveTo(128, 84); g.lineTo(112, 126); g.lineTo(138, 122); g.lineTo(122, 152); g.moveTo(138, 122); g.lineTo(158, 148); g.stroke();
  g.fillStyle = '#1c1c22'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('WET FLOOR', 128, 216);
  g.font = 'bold 19px sans-serif'; g.fillText('CAUTION', 128, 248);
  g.strokeStyle = '#3a6ea8'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(56, 282); g.bezierCurveTo(96, 266, 160, 298, 200, 282); g.stroke();
  return c;
}

function texFrom(canvas: HTMLCanvasElement, rx = 1, ry = 1): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
type TexSet = {woodFloor: THREE.CanvasTexture; wood: THREE.CanvasTexture; plaster: THREE.CanvasTexture; plasterDark: THREE.CanvasTexture;
  tileFloor: THREE.CanvasTexture; tileWall: THREE.CanvasTexture; bedding: THREE.CanvasTexture; screen: THREE.CanvasTexture;
  clock: THREE.CanvasTexture; spect: THREE.CanvasTexture; doorSign: THREE.CanvasTexture; roomSign: THREE.CanvasTexture; poster: THREE.CanvasTexture;
  windowNight: THREE.CanvasTexture; timetable: THREE.CanvasTexture; messMenu: THREE.CanvasTexture; maggi: THREE.CanvasTexture;
  plaque204: THREE.CanvasTexture; plaque205: THREE.CanvasTexture; plaque206: THREE.CanvasTexture; exit: THREE.CanvasTexture;
  breaker: THREE.CanvasTexture; wetFloor: THREE.CanvasTexture; subCard: THREE.CanvasTexture};
function makeAllTex(): TexSet {
  if (typeof document === 'undefined') return {} as TexSet;
  const wood = paintWood(), plaster = paintPlaster(), plasterD = paintPlaster('#6f6250', '#55483a'), tf = paintTileFloor(), tw = paintTileWall();
  return {woodFloor: texFrom(wood, 5, 5), wood: texFrom(wood, 1, 1), plaster: texFrom(plaster, 4, 2), plasterDark: texFrom(plasterD, 3, 2),
    tileFloor: texFrom(tf, 3, 4), tileWall: texFrom(tw, 5, 2), bedding: texFrom(paintBedding(), 2, 2), screen: texFrom(paintScreen()),
    clock: texFrom(paintClock()), spect: texFrom(paintSpectacles()), doorSign: texFrom(paintSign('BATHROOM', '2 AM KNOCK ZONE')),
    roomSign: texFrom(paintSign('HOSTEL  ROOM 214', 'STUDY  -  MAGGI  -  NO GHOSTS')), poster: texFrom(paintPoster()),
    windowNight: texFrom(paintWindowNight()), timetable: texFrom(paintBoard('TIME TABLE', '#274156', ['6 AM  DSA', '9 AM  OS', '11 AM MATHS-IV', '2 PM  DBMS LAB', '6 PM  MAGGI BREAK'])),
    messMenu: texFrom(paintBoard('MESS MENU', '#8a3324', ['MON  DOSA', 'TUE  PONGAL', 'WED  SAMBAR', 'THU  CURD RICE', 'FRI  BIRIYANI?'])),
    maggi: texFrom(paintMaggi()), plaque204: texFrom(paintPlaque('ROOM 204')), plaque205: texFrom(paintPlaque('ROOM 205')),
    plaque206: texFrom(paintPlaque('ROOM 206')), exit: texFrom(paintExit()), breaker: texFrom(paintBreaker()), wetFloor: texFrom(paintWetFloor()),
    subCard: texFrom(paintSubscribeCard())};
}
function makeGlowTex(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,244,200,1)'); gr.addColorStop(0.35, 'rgba(255,220,150,0.5)'); gr.addColorStop(1, 'rgba(255,210,130,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// PBR material shorthand: map + bumpMap + roughnessMap all from the same painted canvas texture.
const Mat: React.FC<{tex: THREE.Texture; c?: string; r?: number; m?: number; e?: string; ei?: number; b?: number; o?: number}> =
  ({tex, c = '#ffffff', r = 0.82, m = 0.02, e, ei = 0, b = 0.5, o = 1}) => (
    <meshStandardMaterial map={tex} bumpMap={tex} roughnessMap={tex} bumpScale={b} roughness={r} metalness={m}
      color={c} emissive={e ?? '#000000'} emissiveIntensity={ei} transparent={o < 1} opacity={o} />);

const BOOK_COLS = ['#7a3b2e', '#33526b', '#2e5a44', '#8a6d2f', '#5b3a6e', '#274156'];
const SHELF_BOOKS: [number, number, string][] = [];
{ let x = -0.82; const R = seeded(97); for (let row = 0; row < 3; row++) { x = -0.55; while (x < 0.5) { const w = 0.05 + R() * 0.05, h = 0.24 + R() * 0.13; SHELF_BOOKS.push([x + w / 2, row, BOOK_COLS[Math.floor(R() * BOOK_COLS.length)]]); x += w + 0.015; } } }
const STEAM_SEEDS: [number, number][] = Array.from({length: 9}, (_, i) => [((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1, (i * 0.37) % 1]);
const MIST_SEEDS: [number, number, number][] = Array.from({length: 10}, (_, i) => [Math.sin(i * 7.3) * 0.55, Math.cos(i * 3.1) * 0.3, -0.4 - (i % 4) * 0.3]);

// ---------- bathroom stall door (knock shake + expanding knock rings + frosted vent spectacles) ----------
const BathroomDoor: React.FC<{t: number; shake: number; vent: number; tex: TexSet; glowTex: THREE.CanvasTexture | null}> = ({t, shake, vent, tex, glowTex}) => (
  <group position={[5.0, 0, 5.02]} rotation={[shake, 0, 0]}>
    {/* frame */}
    {[-0.56, 0.56].map((x, i) => (<mesh key={i} position={[x, 1.08, 0.03]} castShadow><boxGeometry args={[0.12, 2.16, 0.12]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>))}
    <mesh position={[0, 2.2, 0.03]}><boxGeometry args={[1.24, 0.12, 0.12]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>
    {/* panel with vertical slats */}
    <mesh position={[0, 1.05, 0.06]} castShadow receiveShadow><boxGeometry args={[1.0, 2.1, 0.06]} /><Mat tex={tex.wood} c="#9a7a54" r={0.62} m={0.08} /></mesh>
    {[-0.34, -0.17, 0, 0.17, 0.34].map((x, i) => (<mesh key={i} position={[x, 0.85, 0.1]}><boxGeometry args={[0.035, 1.5, 0.02]} /><Mat tex={tex.wood} c="#6e5638" r={0.7} /></mesh>))}
    {/* frosted vent window (upper) — Warden spectacles glow through it before the twist */}
    <mesh position={[0, 1.68, 0.095]}><boxGeometry args={[0.56, 0.42, 0.015]} /><meshStandardMaterial color="#cfe8e2" emissive="#9fd8cc" emissiveIntensity={0.25 + vent * 1.4} roughness={0.4} transparent opacity={0.92} /></mesh>
    {[-0.14, 0.14].map((x, i) => (<mesh key={i} position={[x, 1.68, 0.11]}><torusGeometry args={[0.085, 0.016, 8, 20]} /><meshBasicMaterial color="#8ef4ff" transparent opacity={vent * 0.95} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>))}
    <mesh position={[0, 1.68, 0.115]}><planeGeometry args={[0.62, 0.62]} /><meshBasicMaterial map={glowTex ?? undefined} color="#9fe8ff" transparent opacity={vent * 0.4} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    {/* latch + independently rattling handle */}
    <mesh position={[-0.38, 1.08, 0.11]}><boxGeometry args={[0.09, 0.22, 0.03]} /><meshStandardMaterial color="#8f979e" metalness={0.85} roughness={0.3} /></mesh>
    <mesh position={[-0.38, 1.08, 0.16]} rotation={[0, 0, 0.5 + shake * 5.2]}><boxGeometry args={[0.2, 0.035, 0.035]} /><meshStandardMaterial color="#c7ced4" metalness={0.9} roughness={0.25} /></mesh>
    <mesh position={[-0.3, 1.08, 0.14]}><sphereGeometry args={[0.028, 10, 8]} /><meshStandardMaterial color="#39424a" metalness={0.8} roughness={0.35} /></mesh>
    {/* sign plate */}
    <mesh position={[0, 2.02, 0.1]}><boxGeometry args={[0.78, 0.24, 0.02]} /><meshStandardMaterial color="#ffffff" map={tex.doorSign} bumpMap={tex.doorSign} roughnessMap={tex.doorSign} bumpScale={0.3} roughness={0.5} /></mesh>
    {/* expanding knock rings on the panel face at each spoken Knock / thatti */}
    {SHAKE_TS.map((kt, i) => {
      const dt = t - kt; if (dt < 0 || dt > 0.55) return null;
      const r = 0.08 + dt * 0.55;
      return <mesh key={i} position={[0.1, 1.3, 0.13]}><ringGeometry args={[r * 0.82, r, 24]} /><meshBasicMaterial color="#ffe9b0" transparent opacity={(1 - dt / 0.55) * 0.75} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>;
    })}
  </group>
);

// ---------- cracked senior spectacles (morning drop @14.24 Kaalaila, cleared cleanly before 18.161 night Maggi) ----------
const CrackedGlasses: React.FC<{t: number}> = ({t}) => {
  if (t < 10.147 || t >= 18.161) return null;
  const drop = Math.min(1, Math.max(0, (t - 14.08) / 0.42));
  const bounce = t > 14.50 ? Math.abs(Math.sin((t - 14.50) * 10)) * Math.exp(-(t - 14.50) * 3.5) * 0.04 : 0;
  const y = drop <= 0 ? 1.02 : drop < 1 ? 1.02 - drop * 0.97 : 0.05 + bounce;
  const tilt = drop * -Math.PI / 2 + (1 - drop) * 0.5;
  const spin = t < 14.08 || t >= 14.50 ? 0 : (t - 14.08) * 6;
  return (
    <group position={[4.55, y, 5.92]} rotation={[tilt, spin + 0.4, 0]}>
      {[-0.085, 0.085].map((x, i) => (<group key={i} position={[x, 0, 0]}>
        <mesh><torusGeometry args={[0.072, 0.011, 8, 22]} /><meshStandardMaterial color="#1d2126" metalness={0.85} roughness={0.3} /></mesh>
        <mesh><circleGeometry args={[0.062, 20]} /><meshStandardMaterial color="#cfe4ea" metalness={0.4} roughness={0.15} transparent opacity={0.38} /></mesh>
      </group>))}
      {/* crack web on the right lens (visible in the glasses ECU) */}
      <group position={[0.085, 0, 0.004]}>
        {[[0.5, 0.6], [2.4, 0.55], [4.2, 0.6], [5.6, 0.5]].map((p, i) => (
          <mesh key={i} position={[Math.cos(p[0]) * 0.028, Math.sin(p[0]) * 0.028, 0]} rotation={[0, 0, p[0]]}><boxGeometry args={[p[1] * 0.06, 0.004, 0.002]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.9} /></mesh>))}
      </group>
      <mesh position={[0, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.009, 0.009, 0.05, 8]} /><meshStandardMaterial color="#1d2126" metalness={0.85} /></mesh>
      {[-0.16, 0.16].map((x, i) => (<mesh key={i} position={[x, 0.03, -0.07]} rotation={[Math.PI / 2.4, 0, i === 0 ? 0.25 : -0.9]}><boxGeometry args={[0.014, 0.13, 0.008]} /><meshStandardMaterial color="#1d2126" metalness={0.85} /></mesh>))}
    </group>
  );
};

// ---------- Echo Warden: floating horizontal spectacles ghost (custom multi-part prop) ----------
const EchoWarden: React.FC<{t: number; glowTex: THREE.CanvasTexture | null; btex: THREE.Texture}> = ({t, glowTex, btex}) => {
  const mist = useMemo(() => MIST_SEEDS, []);
  const w = wardenAt(t);
  if (w.amt <= 0.01) return null;
  const amt = w.amt;
  const bob = Math.sin(t * 1.7) * 0.045;
  const robeO = 0.92 * amt;
  return (
    <group position={[w.p[0], w.p[1] + bob, w.p[2]]} rotation={[0, w.ry, 0.04 * Math.sin(t * 0.9)]}>
      {/* head at group origin — takes anchors (wardenHead/wardenSpect) solve on this point */}
      <mesh castShadow><sphereGeometry args={[0.26, 18, 14]} /><meshStandardMaterial color="#a8bfb4" roughness={0.55} metalness={0.05} transparent opacity={amt} /></mesh>
      <mesh position={[0, 0.1, -0.05]} scale={[1.02, 0.72, 1.02]}><sphereGeometry args={[0.265, 16, 12]} /><meshStandardMaterial color="#23282c" roughness={0.9} transparent opacity={amt} /></mesh>
      {/* oversized glowing round spectacles facing +z (toward camera) — balanced cyan glow without blowout */}
      {[-0.115, 0.115].map((x, i) => (<group key={i} position={[x, 0.02, 0.235]}>
        <mesh><torusGeometry args={[0.105, 0.018, 10, 26]} /><meshStandardMaterial color="#123238" emissive="#46e6ff" emissiveIntensity={0.72 * amt} metalness={0.6} roughness={0.3} transparent opacity={amt} /></mesh>
        <mesh><circleGeometry args={[0.092, 22]} /><meshBasicMaterial color="#7ef2ff" transparent opacity={0.14 * amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
        <mesh position={[0, 0.01, 0.012]}><sphereGeometry args={[0.022, 8, 6]} /><meshBasicMaterial color="#d9fdff" transparent opacity={0.85 * amt} /></mesh>
      </group>))}
      <mesh position={[0, 0.045, 0.24]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.013, 0.013, 0.07, 8]} /><meshStandardMaterial color="#123238" emissive="#46e6ff" emissiveIntensity={0.65 * amt} transparent opacity={amt} /></mesh>
      {[-0.225, 0.225].map((x, i) => (<mesh key={i} position={[x, 0.05, 0.12]} rotation={[0.5, 0, i === 0 ? 0.35 : -0.35]}><cylinderGeometry args={[0.011, 0.011, 0.24, 8]} /><meshStandardMaterial color="#123238" emissive="#46e6ff" emissiveIntensity={0.5 * amt} transparent opacity={amt} /></mesh>))}
      <mesh position={[0, -0.03, 0.245]}><planeGeometry args={[0.68, 0.68]} /><meshBasicMaterial map={glowTex ?? undefined} color="#6fe8ff" transparent opacity={0.2 * amt} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      {/* mouth slit + nose shadow */}
      <mesh position={[0, -0.13, 0.235]} rotation={[0.3, 0, 0]}><boxGeometry args={[0.13, 0.028, 0.015]} /><meshBasicMaterial color="#0a1214" transparent opacity={0.9 * amt} /></mesh>
      {/* horizontal tattered robe trailing back (-z local = NE in world) */}
      <group position={[0, -0.06, -0.55]} rotation={[Math.PI / 2 - 0.12, 0, 0]}>
        <mesh castShadow><coneGeometry args={[0.44, 1.35, 14, 3, true]} /><meshStandardMaterial map={btex} bumpMap={btex} roughnessMap={btex} bumpScale={0.8} color="#4a5d5a" roughness={0.95} transparent opacity={robeO} side={THREE.DoubleSide} /></mesh>
        {[0.25, 0.75, 1.15].map((y, i) => (<mesh key={i} position={[Math.sin(i * 2.2) * 0.1, -y, Math.cos(i * 1.7) * 0.08]} rotation={[0.2, i, 0.15]}><torusGeometry args={[0.3 - i * 0.05, 0.028, 6, 14]} /><meshStandardMaterial color="#2c3a37" roughness={1} transparent opacity={robeO} /></mesh>))}
      </group>
      {/* robe shoulders + reaching sleeves/hands toward camera */}
      <mesh position={[0, -0.12, -0.28]} scale={[1.25, 0.6, 1]}><sphereGeometry args={[0.3, 14, 10]} /><meshStandardMaterial color="#3d4f4b" roughness={0.95} transparent opacity={robeO} /></mesh>
      {/* spine ridges down the robe back + torn collar */}
      {[0, 1, 2, 3, 4].map((i) => (<mesh key={i} position={[0, -0.04 - i * 0.07, -0.42 - i * 0.17]} scale={[1, 0.62, 1]}><sphereGeometry args={[0.062 - i * 0.005, 10, 8]} /><meshStandardMaterial color="#26332f" roughness={1} transparent opacity={robeO} /></mesh>))}
      <mesh position={[0, -0.2, -0.1]} rotation={[1.15, 0, 0]}><torusGeometry args={[0.17, 0.055, 8, 18]} /><meshStandardMaterial color="#2c3a37" roughness={1} transparent opacity={robeO} /></mesh>
      {[-1, 1].map((s, i) => (<group key={i} position={[s * 0.28, -0.14, 0.22]} rotation={[1.15, 0, s * -0.35]}>
        <mesh><cylinderGeometry args={[0.075, 0.11, 0.55, 10, 1, true]} /><meshStandardMaterial color="#42534e" roughness={0.95} transparent opacity={robeO} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, -0.34, 0]}><sphereGeometry args={[0.065, 10, 8]} /><meshStandardMaterial color="#a8bfb4" roughness={0.6} transparent opacity={amt} /></mesh>
        {[-0.35, 0, 0.35].map((fa, fi) => (<mesh key={fi} position={[fa * 0.06, -0.42, 0.06]} rotation={[0.35, 0, fa]}><cylinderGeometry args={[0.011, 0.007, 0.17, 6]} /><meshStandardMaterial color="#a8bfb4" roughness={0.6} transparent opacity={amt} /></mesh>))}
      </group>))}
      {/* tattered robe hem: torn cones trailing at the robe tail */}
      {[0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.05; return (<mesh key={i} position={[Math.sin(a) * 0.3, -0.2 + Math.cos(a * 1.3) * 0.05, -1.12]} rotation={[0.7, 0, a * 0.4]}><coneGeometry args={[0.075, 0.26, 4]} /><meshStandardMaterial color="#3a4a45" roughness={1} transparent opacity={robeO} /></mesh>); })}
      {/* drifting mist puffs around the robe */}
      {mist.map((m, i) => (<mesh key={i} position={[m[0] + Math.sin(t * 0.7 + i * 1.7) * 0.08, m[1] + bob * 0.5, m[2]]}><sphereGeometry args={[0.12 + (i % 3) * 0.04, 10, 8]} /><meshBasicMaterial color="#bfe8dd" transparent opacity={0.08 * amt} depthWrite={false} /></mesh>))}
      <pointLight position={[0, 0.1, 0.5]} intensity={1.0 * amt} distance={5} decay={1.7} color="#6fe8ff" />
    </group>
  );
};

// ---------- corridor zone: newly-built apartment corridor along the archway spine ----------
// Deep sightlines study -> archway -> bathroom, dressed on partition faces + north bathroom wall so
// dressing always sits in backdrop (never in camera corridors south of subjects).
const BRASS = '#b08d3e';
const Extinguisher: React.FC<{p: [number, number, number]; ry: number; tex: THREE.Texture}> = ({p, ry, tex}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.12, -0.07]}><boxGeometry args={[0.16, 0.36, 0.04]} /><meshStandardMaterial color="#39424c" metalness={0.6} roughness={0.5} /></mesh>
    <mesh position={[0, 0, 0]} castShadow><cylinderGeometry args={[0.072, 0.072, 0.42, 14]} /><meshStandardMaterial color="#b02a24" metalness={0.35} roughness={0.42} /></mesh>
    <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.03, 0.045, 0.07, 10]} /><meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.3} /></mesh>
    <mesh position={[0, 0.28, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 0.13, 8]} /><meshStandardMaterial color="#22262c" metalness={0.7} roughness={0.4} /></mesh>
    {/* pressure gauge with white face + needle */}
    <mesh position={[0.055, 0.2, 0.045]} rotation={[Math.PI / 2.6, 0, 0]}><cylinderGeometry args={[0.03, 0.03, 0.016, 12]} /><meshStandardMaterial color="#e8e4da" roughness={0.5} /></mesh>
    <mesh position={[0.055, 0.205, 0.058]} rotation={[0, 0, 0.7]}><boxGeometry args={[0.004, 0.022, 0.003]} /><meshBasicMaterial color="#b03030" /></mesh>
    {/* hose loop + nozzle */}
    <mesh position={[-0.1, 0.08, 0.02]} rotation={[0.2, 0.4, 1.9]}><torusGeometry args={[0.085, 0.013, 8, 16, Math.PI * 0.85]} /><meshStandardMaterial color="#1c1e22" roughness={0.7} /></mesh>
    <mesh position={[-0.13, -0.08, 0.05]} rotation={[0.4, 0, 0.3]}><coneGeometry args={[0.022, 0.07, 10]} /><meshStandardMaterial color="#39424c" metalness={0.6} /></mesh>
    <mesh position={[0, -0.02, 0.072]}><planeGeometry args={[0.1, 0.16]} /><Mat tex={tex} c="#e8e4da" r={0.8} /></mesh>
  </group>
);

const CorridorZone: React.FC<{t: number; tex: TexSet; flicker: number}> = ({t, tex, flicker}) => (
  <group>
    {/* ceiling ribs over the archway spine (z 7.5..10.1) */}
    {[-0.6, 1.4, 3.4].map((x, i) => (<mesh key={i} position={[x, 2.9, 8.8]}><boxGeometry args={[0.14, 0.12, 2.6]} /><Mat tex={tex.wood} c="#5d4630" r={0.8} /></mesh>))}
    {/* caged fluorescent tubes along the corridor spine */}
    {[-0.8, 1.4, 3.6].map((x, i) => (
      <group key={i} position={[x, 2.76, 8.8]}>
        <mesh><boxGeometry args={[1.5, 0.06, 0.15]} /><meshStandardMaterial color="#39424c" metalness={0.5} roughness={0.5} /></mesh>
        <mesh position={[0, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.032, 0.032, 1.35, 12]} /><meshBasicMaterial color={i === 1 ? (flicker > 0.6 ? '#dcf4ff' : '#8fb4c9') : '#cfe8f5'} /></mesh>
        {[-0.5, 0, 0.5].map((dx, j) => (<mesh key={j} position={[dx, -0.05, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.056, 0.006, 6, 18]} /><meshStandardMaterial color="#8f979e" metalness={0.8} roughness={0.35} /></mesh>))}
        {i === 1 && (<group><pointLight position={[0, -0.35, 0.35]} intensity={1.5 * flicker} distance={7} decay={1.7} color="#cfe8ff" /><mesh position={[0, -0.05, 0.02]} rotation={[0, 0, 0]}><planeGeometry args={[1.6, 0.3]} /><meshBasicMaterial color="#bfe0ff" transparent opacity={0.18 * flicker} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh></group>)}
      </group>))}
    {/* two-tone wainscot + chair rail + skirting: partition both faces */}
    {[6.45, 12.5].map((z, si) => { const len = si === 0 ? 2.9 : 5.6; return (<group key={si}>
      <mesh position={[1.26, 0.55, z]}><boxGeometry args={[0.04, 1.1, len]} /><Mat tex={tex.plasterDark} c="#5d6a63" r={0.85} /></mesh>
      <mesh position={[1.54, 0.55, z]}><boxGeometry args={[0.04, 1.1, len]} /><Mat tex={tex.plasterDark} c="#5d6a63" r={0.85} /></mesh>
      <mesh position={[1.25, 1.12, z]}><boxGeometry args={[0.06, 0.07, len]} /><Mat tex={tex.wood} c="#5d4630" r={0.75} /></mesh>
      <mesh position={[1.55, 1.12, z]}><boxGeometry args={[0.06, 0.07, len]} /><Mat tex={tex.wood} c="#5d4630" r={0.75} /></mesh>
      <mesh position={[1.25, 0.07, z]}><boxGeometry args={[0.07, 0.14, len]} /><Mat tex={tex.wood} c="#4a3a28" r={0.8} /></mesh>
      <mesh position={[1.55, 0.07, z]}><boxGeometry args={[0.07, 0.14, len]} /><Mat tex={tex.wood} c="#4a3a28" r={0.8} /></mesh>
    </group>); })}
    {/* north bathroom wall wainscot segments (avoid door x 4.4..5.6) */}
    {[[3.2, 2.4], [6.5, 1.8]].map(([x, len], i) => (<group key={i}>
      <mesh position={[x, 0.55, 5.04]}><boxGeometry args={[len, 1.1, 0.04]} /><Mat tex={tex.plasterDark} c="#5d6a63" r={0.85} /></mesh>
      <mesh position={[x, 1.12, 5.04]}><boxGeometry args={[len, 0.07, 0.06]} /><Mat tex={tex.wood} c="#5d4630" r={0.75} /></mesh>
    </group>))}
    {/* south wall wainscot (corridor far wall) */}
    <mesh position={[0.6, 0.55, 15.18]}><boxGeometry args={[14.0, 1.1, 0.04]} /><Mat tex={tex.plasterDark} c="#5d6a63" r={0.85} /></mesh>
    {/* corridor doors on partition west face with brass plaques ROOM 206 / 204 / 205 */}
    {([['206', 6.4, tex.plaque206], ['204', 11.0, tex.plaque204], ['205', 12.6, tex.plaque205]] as [string, number, THREE.CanvasTexture][]).map(([label, z, ptex], i) => (
      <group key={i} position={[1.25, 0, z]}>
        <mesh position={[0, 1.05, 0]} castShadow><boxGeometry args={[0.06, 2.1, 0.95]} /><Mat tex={tex.wood} c="#6e5638" r={0.72} b={0.4} /></mesh>
        <mesh position={[-0.035, 1.32, 0]}><boxGeometry args={[0.015, 0.85, 0.62]} /><Mat tex={tex.wood} c="#54402a" r={0.8} /></mesh>
        <mesh position={[-0.035, 0.45, 0]}><boxGeometry args={[0.015, 0.55, 0.62]} /><Mat tex={tex.wood} c="#54402a" r={0.8} /></mesh>
        <mesh position={[-0.07, 1.05, 0.36]}><sphereGeometry args={[0.035, 12, 10]} /><meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.25} /></mesh>
        <mesh position={[-0.045, 1.05, 0.36]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.014, 0.014, 0.05, 8]} /><meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.3} /></mesh>
        <mesh position={[-0.05, 2.3, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.62, 0.21]} /><meshStandardMaterial map={ptex} bumpMap={ptex} roughnessMap={ptex} bumpScale={0.3} metalness={0.55} roughness={0.45} /></mesh>
        <mesh position={[0, 2.16, 0]}><boxGeometry args={[0.1, 0.1, 1.05]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>
      </group>))}
    {/* illuminated EXIT over the archway (west face) */}
    <group position={[1.27, 2.47, 8.8]}>
      <mesh><boxGeometry args={[0.05, 0.26, 0.8]} /><meshStandardMaterial color="#22303a" roughness={0.6} /></mesh>
      <mesh position={[-0.03, 0, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.72, 0.22]} /><meshBasicMaterial map={tex.exit} color="#ffffff" /></mesh>
      <mesh position={[-0.06, 0, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.95, 0.42]} /><meshBasicMaterial color="#39e08a" transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
    {/* fire extinguishers: north bathroom wall + partition east face by the arch */}
    <Extinguisher p={[3.72, 1.15, 5.12]} ry={0} tex={tex.poster} />
    <Extinguisher p={[1.62, 1.15, 10.05]} ry={Math.PI / 2} tex={tex.poster} />
    {/* electrical breaker panel + conduit (study north wall) */}
    <group position={[-4.6, 1.55, 5.04]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 1.05, -0.01]}><cylinderGeometry args={[0.02, 0.02, 1.5, 8]} /><meshStandardMaterial color="#39424c" metalness={0.6} /></mesh>
      <mesh castShadow><boxGeometry args={[0.55, 0.72, 0.07]} /><meshStandardMaterial color="#707a84" metalness={0.5} roughness={0.55} /></mesh>
      <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.5, 0.66]} /><meshStandardMaterial map={tex.breaker} bumpMap={tex.breaker} roughnessMap={tex.breaker} bumpScale={0.25} roughness={0.6} /></mesh>
    </group>
    {/* shoe rack against partition west face (south segment) */}
    <group position={[1.08, 0, 11.2]}>
      {[-0.52, 0.52].map((z, i) => (<group key={i}>{[-0.14, 0.14].map((x, j) => (<mesh key={j} position={[x, 0.27, z]}><boxGeometry args={[0.04, 0.55, 0.04]} /><Mat tex={tex.wood} c="#6e5638" r={0.8} /></mesh>))}</group>))}
      {[0.18, 0.48].map((y, i) => (<mesh key={i} position={[0, y, 0]}><boxGeometry args={[0.3, 0.03, 1.1]} /><Mat tex={tex.wood} c="#86643f" r={0.75} /></mesh>))}
      {([[-0.38, '#7a3b2e'], [0, '#33526b'], [0.38, '#5b3a6e']] as [number, string][]).map(([z, col], i) => (
        <group key={i} position={[-0.02, 0.195, z]} rotation={[0, i * 0.15 - 0.1, 0]}>{[-0.06, 0.06].map((dx, j) => (<mesh key={j} position={[dx, 0, 0]} castShadow><boxGeometry args={[0.09, 0.07, 0.26]} /><meshStandardMaterial color={col} roughness={0.8} /></mesh>))}</group>))}
      {([[-0.2, '#2e5a44'], [0.22, '#8a6d2f']] as [number, string][]).map(([z, col], i) => (
        <group key={i} position={[-0.02, 0.495, z]} rotation={[0, -i * 0.2, 0]}>{[-0.06, 0.06].map((dx, j) => (<mesh key={j} position={[dx, 0, 0]} castShadow><boxGeometry args={[0.09, 0.06, 0.24]} /><meshStandardMaterial color={col} roughness={0.85} /></mesh>))}</group>))}
    </group>
    {/* umbrella stand by the arch south jamb */}
    <group position={[1.02, 0, 10.05]}>
      <mesh position={[0, 0.25, 0]}><cylinderGeometry args={[0.14, 0.12, 0.5, 14, 1, true]} /><meshStandardMaterial color="#39424c" metalness={0.7} roughness={0.45} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.5, 0]}><torusGeometry args={[0.14, 0.012, 8, 18]} /><meshStandardMaterial color="#8f979e" metalness={0.8} /></mesh>
      <mesh position={[0, 0.015, 0]}><cylinderGeometry args={[0.13, 0.13, 0.03, 14]} /><meshStandardMaterial color="#2c333a" metalness={0.6} /></mesh>
      {([[-0.05, 0.16, '#6e2430'], [0.06, -0.14, '#274156']] as [number, number, string][]).map(([dx, rz, col], i) => (
        <group key={i} position={[dx, 0.2, 0]} rotation={[0, 0, rz]}>
          <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.011, 0.011, 0.85, 8]} /><meshStandardMaterial color="#8f979e" metalness={0.85} /></mesh>
          <mesh position={[0, 0.42, 0]}><coneGeometry args={[0.045, 0.52, 10]} /><meshStandardMaterial color={col} roughness={0.75} /></mesh>
          <mesh position={[0, 0.74, 0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.045, 0.011, 8, 14, Math.PI]} /><meshStandardMaterial color="#1c1e22" roughness={0.6} /></mesh>
        </group>))}
    </group>
    {/* wet-floor A-sign (bathroom, west of the glasses spot) */}
    <group position={[3.55, 0, 5.85]}>
      <mesh position={[0, 0.27, 0.07]} rotation={[0.25, 0, 0]}><planeGeometry args={[0.42, 0.55]} /><meshStandardMaterial map={tex.wetFloor} bumpMap={tex.wetFloor} roughnessMap={tex.wetFloor} bumpScale={0.25} roughness={0.55} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.27, -0.07]} rotation={[-0.25, Math.PI, 0]}><planeGeometry args={[0.42, 0.55]} /><meshStandardMaterial map={tex.wetFloor} bumpMap={tex.wetFloor} roughnessMap={tex.wetFloor} bumpScale={0.25} roughness={0.55} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.55, 0]}><boxGeometry args={[0.42, 0.03, 0.06]} /><meshStandardMaterial color="#8a6d1f" roughness={0.6} /></mesh>
    </group>
    {/* mop bucket + wringer + leaning mop (bathroom NE corner) */}
    <group position={[6.85, 0, 5.55]}>
      <mesh position={[0, 0.17, 0]} castShadow><cylinderGeometry args={[0.19, 0.15, 0.34, 16]} /><meshStandardMaterial color="#d8a028" roughness={0.5} /></mesh>
      <mesh position={[0, 0.34, 0]}><torusGeometry args={[0.185, 0.014, 8, 18]} /><meshStandardMaterial color="#b08018" roughness={0.55} /></mesh>
      <mesh position={[-0.05, 0.42, -0.1]}><boxGeometry args={[0.24, 0.2, 0.18]} /><meshStandardMaterial color="#5a646e" metalness={0.5} roughness={0.55} /></mesh>
      <mesh position={[0, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.17, 0.012, 8, 16, Math.PI]} /><meshStandardMaterial color="#8f979e" metalness={0.8} /></mesh>
      <group position={[0.18, 0.3, 0]} rotation={[0, 0, -0.32]}>
        <mesh position={[0, 0.32, 0]}><cylinderGeometry args={[0.016, 0.016, 1.05, 8]} /><Mat tex={tex.wood} c="#a07c4e" r={0.7} /></mesh>
        {[0, 1, 2].map((i) => (<mesh key={i} position={[(i - 1) * 0.035, 0.92, 0]} rotation={[0, 0, (i - 1) * 0.3]}><coneGeometry args={[0.028, 0.2, 6]} /><meshStandardMaterial color="#cfc4ae" roughness={0.95} /></mesh>))}
      </group>
    </group>
    {/* receding corridor arches + stair rail silhouette (partition east face, bathroom side) */}
    {([1.0, 0.82, 0.66] as number[]).map((sc, i) => (
      <group key={i} position={[1.58, 0, 11.3 + i * 1.4]}>
        {[-0.45, 0.45].map((z, j) => (<mesh key={j} position={[0, 0.95 * sc, z * sc]}><boxGeometry args={[0.05, 1.9 * sc, 0.09]} /><Mat tex={tex.plasterDark} c="#4a4238" r={0.9} /></mesh>))}
        <mesh position={[0, 1.9 * sc, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.45 * sc, 0.045, 8, 18, Math.PI]} /><meshStandardMaterial color="#4a4238" roughness={0.9} /></mesh>
      </group>))}
    <group position={[1.66, 0, 12.5]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.95, 0]}><cylinderGeometry args={[0.025, 0.025, 4.2, 10]} /><meshStandardMaterial color="#6e5638" metalness={0.4} roughness={0.5} /></mesh>
      {[-1.9, -1.35, -0.8, -0.25, 0.3, 0.85, 1.4, 1.95].map((z, i) => (<mesh key={i} position={[0, 0.47, z]}><cylinderGeometry args={[0.012, 0.012, 0.95, 8]} /><meshStandardMaterial color="#54402a" metalness={0.4} roughness={0.55} /></mesh>))}
      <mesh position={[0, 0.5, 2.05]}><boxGeometry args={[0.09, 1.0, 0.09]} /><Mat tex={tex.wood} c="#5d4630" r={0.75} /></mesh>
      <mesh position={[0, 1.04, 2.05]}><sphereGeometry args={[0.055, 10, 8]} /><meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.3} /></mesh>
    </group>
    {/* south corridor doors (far wall dressing) */}
    {[-2.5, 2.5].map((x, i) => (
      <group key={i} position={[x, 0, 15.17]}>
        <mesh><boxGeometry args={[0.95, 2.1, 0.06]} /><Mat tex={tex.wood} c="#6e5638" r={0.72} /></mesh>
        <mesh position={[0, 1.05, -0.035]}><sphereGeometry args={[0.035, 12, 10]} /><meshStandardMaterial color={BRASS} metalness={0.9} roughness={0.25} /></mesh>
      </group>))}
  </group>
);

// ---------- the hostel set ----------
const HostelRoom: React.FC<{t: number; fxT: number; tex: TexSet; glowTex: THREE.CanvasTexture | null; vent: number; spectAmt: number; flicker: number; shake: number}> =
  ({t, fxT, tex, glowTex, vent, spectAmt, flicker, shake}) => (
  <group>
    {/* floors: study wood (west) + wet bathroom tile (east) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.42, 0.012, 10.1]} receiveShadow><planeGeometry args={[7.9, 10.25]} /><Mat tex={tex.woodFloor} c="#9a7a56" r={0.72} b={0.35} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.46, 0.014, 10.1]} receiveShadow><planeGeometry args={[5.92, 10.25]} /><Mat tex={tex.tileFloor} c="#d7e6e8" r={0.32} m={0.12} b={0.25} /></mesh>
    {/* ceiling + beams */}
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0.6, 2.96, 10.1]}><planeGeometry args={[14.2, 10.5]} /><Mat tex={tex.plasterDark} c="#8d8272" r={0.95} /></mesh>
    {[-4, -1, 2, 5].map((x, i) => (<mesh key={i} position={[x, 2.88, 10.1]}><boxGeometry args={[0.16, 0.14, 10.3]} /><Mat tex={tex.wood} c="#5d4630" r={0.8} /></mesh>))}
    {/* shell walls */}
    <mesh position={[0.6, 1.5, 4.86]} receiveShadow><boxGeometry args={[14.2, 3.0, 0.26]} /><Mat tex={tex.tileWall} c="#cfdcd8" r={0.55} b={0.3} /></mesh>
    <mesh position={[0.6, 1.5, 5.0]}><boxGeometry args={[7.6, 1.15, 0.03]} /><Mat tex={tex.tileWall} c="#e2efec" r={0.4} b={0.2} /></mesh>
    <mesh position={[0.6, 1.5, 15.34]}><boxGeometry args={[14.2, 3.0, 0.26]} /><Mat tex={tex.plasterDark} c="#9c8f7c" r={0.92} /></mesh>
    <mesh position={[-6.32, 1.5, 10.15]}><boxGeometry args={[0.26, 3.0, 10.5]} /><Mat tex={tex.plaster} c="#b3a48c" r={0.9} /></mesh>
    <mesh position={[7.52, 1.5, 10.15]}><boxGeometry args={[0.26, 3.0, 10.5]} /><Mat tex={tex.tileWall} c="#c3d4d0" r={0.6} /></mesh>
    {/* partition with open corridor archway (opening z 7.9..9.7, h 2.25) */}
    <mesh position={[1.4, 1.5, 6.31]} castShadow receiveShadow><boxGeometry args={[0.24, 3.0, 3.18]} /><Mat tex={tex.plaster} c="#b8a992" r={0.9} /></mesh>
    <mesh position={[1.4, 1.5, 12.58]} castShadow receiveShadow><boxGeometry args={[0.24, 3.0, 5.76]} /><Mat tex={tex.plaster} c="#b8a992" r={0.9} /></mesh>
    <mesh position={[1.4, 2.62, 8.8]}><boxGeometry args={[0.24, 0.76, 1.8]} /><Mat tex={tex.plaster} c="#b8a992" r={0.9} /></mesh>
    {[7.9, 9.7].map((z, i) => (<mesh key={i} position={[1.4, 1.12, z]} castShadow><boxGeometry args={[0.34, 2.25, 0.14]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>))}
    <mesh position={[1.4, 2.28, 8.8]}><boxGeometry args={[0.34, 0.14, 1.95]} /><Mat tex={tex.wood} c="#7d6248" r={0.7} /></mesh>
    {/* skirting */}
    <mesh position={[-2.4, 0.07, 5.02]}><boxGeometry args={[7.6, 0.14, 0.05]} /><Mat tex={tex.wood} c="#5d4630" r={0.8} /></mesh>
    <mesh position={[4.4, 0.07, 5.02]}><boxGeometry args={[5.9, 0.14, 0.05]} /><meshStandardMaterial color="#7d949c" roughness={0.35} metalness={0.3} /></mesh>

    {/* ---- corridor zone (archway spine dressing) ---- */}
    <CorridorZone t={t} tex={tex} flicker={flicker} />

    {/* ---- study: desk, laptop, books, Maggi hotplate/kettle/bowl, bunk, shelf ---- */}
    <group position={[-2.5, 0, 6.35]}>
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow><boxGeometry args={[2.7, 0.07, 0.86]} /><Mat tex={tex.wood} c="#a07c4e" r={0.62} b={0.4} /></mesh>
      {[-1.25, 1.25].map((x, i) => (<mesh key={i} position={[x, 0.37, 0]} castShadow><boxGeometry args={[0.09, 0.74, 0.7]} /><Mat tex={tex.wood} c="#7a5a38" r={0.75} /></mesh>))}
      <mesh position={[0.95, 0.45, 0]}><boxGeometry args={[0.55, 0.55, 0.66]} /><Mat tex={tex.wood} c="#86643f" r={0.75} /></mesh>
      {[0.45, 0.62].map((y, i) => (<group key={i}><mesh position={[0.95, y, 0.34]}><boxGeometry args={[0.4, 0.02, 0.02]} /><meshStandardMaterial color="#c8a86a" metalness={0.8} roughness={0.3} /></mesh></group>))}
      {/* laptop (glowing screen facing south/camera) */}
      <group position={[-0.95, 0.79, -0.05]} rotation={[0, 0.18, 0]}>
        <mesh position={[0, 0.015, 0.02]} castShadow><boxGeometry args={[0.52, 0.03, 0.36]} /><meshStandardMaterial color="#39424c" metalness={0.7} roughness={0.4} /></mesh>
        <group position={[0, 0.03, -0.17]} rotation={[-0.32, 0, 0]}>
          <mesh position={[0, 0.19, 0]}><boxGeometry args={[0.52, 0.38, 0.02]} /><meshStandardMaterial color="#20262e" metalness={0.6} roughness={0.4} /></mesh>
          <mesh position={[0, 0.19, 0.012]}><planeGeometry args={[0.48, 0.34]} /><meshBasicMaterial map={tex.screen} color="#ffffff" /></mesh>
        </group>
      </group>
      {/* stacked textbooks + open notebook */}
      {[-1.15, -0.55, 0.5].map((x, si) => (<group key={si} position={[x, 0.79, 0.22]} rotation={[0, si * 0.35 - 0.2, 0]}>
        {[0, 1, 2].map((i) => (<group key={i} position={[0, 0.02 + i * 0.045, 0]} rotation={[0, i * 0.12, 0]}>
          <mesh castShadow><boxGeometry args={[0.3 - i * 0.02, 0.04, 0.22]} /><meshStandardMaterial color={BOOK_COLS[(si + i) % BOOK_COLS.length]} roughness={0.82} /></mesh>
          <mesh position={[0.005, 0, 0]}><boxGeometry args={[0.28 - i * 0.02, 0.03, 0.2]} /><meshStandardMaterial color="#e8dfc8" roughness={0.95} /></mesh>
        </group>))}
      </group>))}
      <mesh position={[0.1, 0.795, 0.18]} rotation={[0, -0.25, 0]}><boxGeometry args={[0.42, 0.012, 0.3]} /><meshStandardMaterial color="#ece2c8" roughness={0.95} /></mesh>
      {/* electric hotplate + kettle (west of bowl) */}
      <group position={[0.05, 0.79, -0.05]}>
        <mesh position={[0, 0.035, 0]}><cylinderGeometry args={[0.17, 0.19, 0.07, 18]} /><meshStandardMaterial color="#2c3036" metalness={0.5} roughness={0.5} /></mesh>
        <mesh position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.07, 0.13, 20]} /><meshBasicMaterial color="#ff7a26" transparent opacity={0.55 + 0.3 * Math.sin(fxT * 6)} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.19, 0]} castShadow><cylinderGeometry args={[0.135, 0.155, 0.2, 18]} /><meshStandardMaterial color="#c3ccd4" metalness={0.88} roughness={0.28} /></mesh>
        <mesh position={[0, 0.31, 0]}><cylinderGeometry args={[0.09, 0.135, 0.05, 18]} /><meshStandardMaterial color="#aeb8c2" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[0, 0.365, 0]}><sphereGeometry args={[0.028, 10, 8]} /><meshStandardMaterial color="#22262c" roughness={0.6} /></mesh>
        <mesh position={[0.15, 0.22, 0]} rotation={[0, 0, -0.8]}><cylinderGeometry args={[0.016, 0.03, 0.15, 10]} /><meshStandardMaterial color="#c3ccd4" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[-0.16, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.06, 0.013, 8, 16, Math.PI * 1.2]} /><meshStandardMaterial color="#24272c" roughness={0.65} /></mesh>
      </group>
      {/* Maggi bowl with noodle swirls + spoon */}
      <group position={[0.55, 0.79, 0.2]}>
        <mesh castShadow><cylinderGeometry args={[0.155, 0.1, 0.11, 18]} /><meshStandardMaterial color="#b9c2ca" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[0, 0.045, 0]}><cylinderGeometry args={[0.14, 0.14, 0.025, 18]} /><meshStandardMaterial color="#e89a2e" emissive="#8a4d08" emissiveIntensity={0.35} roughness={0.6} /></mesh>
        {[0.05, -0.04, 0.0].map((dx, i) => (<mesh key={i} position={[dx, 0.062, dx * 0.6]} rotation={[Math.PI / 2, 0, i]}><torusGeometry args={[0.045 - i * 0.008, 0.009, 6, 16]} /><meshStandardMaterial color="#f2c14e" roughness={0.7} /></mesh>))}
        <mesh position={[0.1, 0.1, 0.05]} rotation={[0.7, 0, -0.5]}><boxGeometry args={[0.02, 0.012, 0.19]} /><meshStandardMaterial color="#d3d9de" metalness={0.9} roughness={0.25} /></mesh>
      </group>
      {/* coffee mug with rising steam (fxT freezes on knock beats) */}
      <group position={[-0.48, 0.79, 0.28]}>
        <mesh castShadow><cylinderGeometry args={[0.045, 0.038, 0.1, 14]} /><meshStandardMaterial color="#2e7d74" roughness={0.35} /></mesh>
        <mesh position={[0, 0.045, 0]}><cylinderGeometry args={[0.038, 0.038, 0.012, 14]} /><meshStandardMaterial color="#2a1608" roughness={0.25} /></mesh>
        <mesh position={[0.05, 0, 0]} rotation={[0, 0, 0]}><torusGeometry args={[0.028, 0.008, 8, 14, Math.PI * 1.3]} /><meshStandardMaterial color="#2e7d74" roughness={0.35} /></mesh>
        {[0, 1, 2].map((i) => { const ph = (fxT * 0.5 + i * 0.33) % 1; return (<mesh key={i} position={[Math.sin(fxT * 1.6 + i * 2.1) * 0.015, 0.09 + ph * 0.17, 0]}><sphereGeometry args={[0.012 + ph * 0.02, 8, 6]} /><meshBasicMaterial color="#eef6fb" transparent opacity={(1 - ph) * 0.3} depthWrite={false} /></mesh>); })}
      </group>
      {/* twin-bell alarm clock set to 2:00 (desk west end) */}
      <group position={[-1.18, 0.79, 0.26]} rotation={[0, 0.35, 0]}>
        <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.072, 0.072, 0.045, 18]} /><meshStandardMaterial color="#8a3324" metalness={0.4} roughness={0.45} /></mesh>
        <mesh position={[0, 0.075, 0.024]}><circleGeometry args={[0.064, 18]} /><meshBasicMaterial map={tex.clock} color="#ffffff" /></mesh>
        {[-0.055, 0.055].map((x, i) => (<mesh key={i} position={[x, 0.155, 0]}><sphereGeometry args={[0.026, 10, 8]} /><meshStandardMaterial color="#c8a86a" metalness={0.85} roughness={0.3} /></mesh>))}
        <mesh position={[0, 0.165, 0]} rotation={[0, 0, 0.4]}><cylinderGeometry args={[0.006, 0.006, 0.05, 6]} /><meshStandardMaterial color="#39424c" metalness={0.7} /></mesh>
        {[-0.04, 0.04].map((x, i) => (<mesh key={i} position={[x, 0.012, 0.01]} rotation={[0.3, 0, x > 0 ? -0.4 : 0.4]}><cylinderGeometry args={[0.007, 0.007, 0.035, 6]} /><meshStandardMaterial color="#39424c" metalness={0.7} /></mesh>))}
      </group>
      {/* pen stand with pens */}
      <group position={[0.3, 0.79, 0.3]}>
        <mesh castShadow><cylinderGeometry args={[0.036, 0.032, 0.09, 12]} /><meshStandardMaterial color="#274156" roughness={0.5} /></mesh>
        {([['#d8b25e', -0.25], ['#b03030', 0.15], ['#33526b', 0.35], ['#2e5a44', -0.1]] as [string, number][]).map(([col, rz], i) => (
          <group key={i} position={[(i - 1.5) * 0.014, 0.1, (i % 2) * 0.016 - 0.008]} rotation={[rz * 0.4, 0, rz]}>
            <mesh><cylinderGeometry args={[0.005, 0.005, 0.16, 6]} /><meshStandardMaterial color={col} roughness={0.5} /></mesh>
            <mesh position={[0, 0.09, 0]}><coneGeometry args={[0.006, 0.025, 6]} /><meshStandardMaterial color="#c8a86a" metalness={0.8} /></mesh>
          </group>))}
      </group>
      {/* coiled charger cable + plug by the laptop */}
      <group position={[-0.6, 0.79, -0.3]}>
        {[0, 1, 2].map((i) => (<mesh key={i} position={[0, 0.012 + i * 0.018, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.065 - i * 0.006, 0.009, 8, 20]} /><meshStandardMaterial color="#1c1e22" roughness={0.6} /></mesh>))}
        <mesh position={[0.1, 0.015, 0.05]} rotation={[0, 0.6, 0]}><boxGeometry args={[0.07, 0.025, 0.035]} /><meshStandardMaterial color="#39424c" roughness={0.5} /></mesh>
        <mesh position={[0.16, 0.015, 0.09]} rotation={[0, 0.6, 0]}><boxGeometry args={[0.03, 0.018, 0.02]} /><meshStandardMaterial color="#c8ccd0" metalness={0.6} /></mesh>
      </group>
      {/* induction hob + steel Maggi pot + actively stirring ladle & bubbling noodles (shifted SE for unobstructed cooking view) */}
      <group position={[1.08, 0.79, 0.14]}>
        <mesh position={[0, 0.013, 0]} castShadow><boxGeometry args={[0.38, 0.026, 0.32]} /><meshStandardMaterial color="#14181d" metalness={0.4} roughness={0.22} /></mesh>
        {[0.105, 0.065].map((r, i) => (<mesh key={i} position={[0, 0.028, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[r * 0.78, r, 24]} /><meshBasicMaterial color="#ff7a26" transparent opacity={0.6 + 0.3 * Math.sin(fxT * 6)} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>))}
        <mesh position={[0, 0.105, 0]} castShadow><cylinderGeometry args={[0.12, 0.105, 0.15, 20]} /><meshStandardMaterial color="#c3ccd4" metalness={0.88} roughness={0.28} /></mesh>
        <mesh position={[0, 0.178, 0]}><torusGeometry args={[0.118, 0.011, 8, 22]} /><meshStandardMaterial color="#aeb8c2" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[0, 0.168, 0]}><cylinderGeometry args={[0.106, 0.106, 0.02, 20]} /><meshStandardMaterial color="#e89a2e" emissive="#8a4d08" emissiveIntensity={0.45} roughness={0.55} /></mesh>
        {/* swirling golden Maggi noodle rings + active cooking ladle */}
        {[0.03, -0.03, 0].map((dx, i) => (<mesh key={i} position={[dx, 0.184, dx * 0.7]} rotation={[Math.PI / 2, 0, t * 2.2 + i]}><torusGeometry args={[0.048 - i * 0.008, 0.01, 6, 16]} /><meshStandardMaterial color="#f5c94c" roughness={0.65} /></mesh>))}
        <group position={[Math.cos(t * 6.5) * 0.04, 0.19, Math.sin(t * 6.5) * 0.04]} rotation={[0.45, t * 6.5 * 0.15, -0.45 + Math.sin(t * 9.5) * 0.2]}>
          <mesh position={[0.06, 0.12, 0]} rotation={[0, 0, -0.4]}><cylinderGeometry args={[0.01, 0.01, 0.28, 8]} /><meshStandardMaterial color="#d8dfe6" metalness={0.9} roughness={0.22} /></mesh>
          <mesh position={[0, 0.0, 0]}><sphereGeometry args={[0.028, 10, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} /><meshStandardMaterial color="#d8dfe6" metalness={0.9} roughness={0.22} /></mesh>
        </group>
        {[-0.145, 0.145].map((x, i) => (<mesh key={i} position={[x, 0.12, 0]} rotation={[0, 0, i === 0 ? 1.2 : -1.2]}><torusGeometry args={[0.034, 0.009, 8, 14, Math.PI]} /><meshStandardMaterial color="#39424c" metalness={0.7} roughness={0.4} /></mesh>))}
        {[0, 1, 2, 3].map((i) => { const ph = (fxT * 0.48 + i * 0.25 + 0.1) % 1; return (<mesh key={i} position={[(i - 1.5) * 0.035, 0.22 + ph * 0.34, Math.sin(i * 2.4) * 0.03]}><sphereGeometry args={[0.024 + ph * 0.048, 10, 8]} /><meshBasicMaterial color="#eef6fb" transparent opacity={(1 - ph) * 0.28} depthWrite={false} /></mesh>); })}
      </group>
      <group position={[0.8, 0.79, 0.14]} rotation={[0.5, 0.4, 1.25]}>
        <mesh><cylinderGeometry args={[0.095, 0.095, 0.014, 18]} /><meshStandardMaterial color="#aeb8c2" metalness={0.88} roughness={0.3} /></mesh>
        <mesh position={[0, 0.018, 0]}><sphereGeometry args={[0.02, 10, 8]} /><meshStandardMaterial color="#22262c" roughness={0.6} /></mesh>
      </group>
      {([[0.66, -0.3, -0.3], [0.74, -0.34, 0.15], [0.58, -0.26, 0.55]] as [number, number, number][]).map(([x, rz, ry], i) => (
        <group key={i} position={[x, 0.87, rz]} rotation={[-0.35, ry, 0]}>
          <mesh><planeGeometry args={[0.14, 0.18]} /><meshStandardMaterial map={tex.maggi} bumpMap={tex.maggi} roughnessMap={tex.maggi} bumpScale={0.2} roughness={0.45} side={THREE.DoubleSide} /></mesh>
        </group>))}
      <mesh position={[0.8, 0.795, 0.24]} rotation={[0, 0.7, 0]}><boxGeometry args={[0.07, 0.008, 0.09]} /><meshStandardMaterial color="#c8b8a8" metalness={0.5} roughness={0.4} /></mesh>
      <group position={[-0.16, 0.79, 0.28]}>
        <mesh castShadow><cylinderGeometry args={[0.11, 0.085, 0.018, 20]} /><meshStandardMaterial color="#d3d9de" metalness={0.9} roughness={0.22} /></mesh>
        <mesh position={[0, 0.008, 0]}><cylinderGeometry args={[0.09, 0.09, 0.008, 20]} /><meshStandardMaterial color="#e8edf0" metalness={0.7} roughness={0.3} /></mesh>
      </group>
      <group position={[0.02, 0.792, 0.28]} rotation={[0, 0.45, 0]}>
        <mesh><boxGeometry args={[0.018, 0.008, 0.13]} /><meshStandardMaterial color="#d3d9de" metalness={0.9} roughness={0.25} /></mesh>
        <mesh position={[0, 0, -0.085]}><boxGeometry args={[0.032, 0.006, 0.045]} /><meshStandardMaterial color="#d3d9de" metalness={0.9} roughness={0.25} /></mesh>
        {[-0.011, 0, 0.011].map((x, i) => (<mesh key={i} position={[x, 0, -0.115]}><boxGeometry args={[0.005, 0.005, 0.03]} /><meshStandardMaterial color="#d3d9de" metalness={0.9} /></mesh>))}
      </group>
    </group>
    {/* rising Maggi/kettle steam (fxT freezes on knock + twist-silence beats) */}
    {STEAM_SEEDS.map((s, i) => {
      const ph = (fxT * 0.38 + s[1]) % 1;
      return <mesh key={i} position={[-2.45 + s[0] * 0.5 + Math.sin(fxT * 1.4 + i) * 0.04, 1.12 + ph * 0.62, 6.4 + Math.cos(i * 2.1) * 0.12]}>
        <sphereGeometry args={[0.03 + ph * 0.075, 10, 8]} /><meshBasicMaterial color="#eef6fb" transparent opacity={(1 - ph) * 0.16} depthWrite={false} />
      </mesh>;
    })}
    {/* bunk bed (NW corner) */}
    <group position={[-5.08, 0, 5.72]}>
      {[-0.92, 0.92].map((x, i) => (<group key={i}>{[-0.48, 0.48].map((z, j) => (<mesh key={j} position={[x, 0.85, z]} castShadow><boxGeometry args={[0.08, 1.7, 0.08]} /><meshStandardMaterial color="#4a5560" metalness={0.7} roughness={0.4} /></mesh>))}</group>))}
      {[0.42, 1.28].map((y, i) => (<group key={i}>
        <mesh position={[0, y, 0]} castShadow><boxGeometry args={[1.9, 0.14, 1.0]} /><Mat tex={tex.bedding} c={i === 0 ? '#b8c8dc' : '#d8c8b0'} r={0.92} /></mesh>
        <mesh position={[-0.72, y + 0.12, 0]}><boxGeometry args={[0.42, 0.1, 0.62]} /><meshStandardMaterial color="#e6ddc8" roughness={0.95} /></mesh>
        <mesh position={[0.3, y + 0.09, 0.1]}><boxGeometry args={[0.9, 0.045, 0.8]} /><meshStandardMaterial color={i === 0 ? '#8a4a3a' : '#3a5a68'} roughness={0.95} /></mesh>
      </group>))}
      {[-0.22, 0.22].map((z, i) => (<mesh key={i} position={[0.98, 0.9, z]} castShadow><boxGeometry args={[0.05, 1.7, 0.05]} /><meshStandardMaterial color="#6a7682" metalness={0.8} roughness={0.35} /></mesh>))}
      {[0.35, 0.7, 1.05, 1.42].map((y, i) => (<mesh key={i} position={[0.98, y, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.02, 0.02, 0.44, 8]} /><meshStandardMaterial color="#6a7682" metalness={0.8} /></mesh>))}
      {/* rumpled blanket mounds + folded throws */}
      {[0.42, 1.28].map((y, bi) => (<group key={bi}>
        {[[-0.45, -0.15], [0.05, 0.18], [0.5, -0.1]].map(([x, z], i) => (<mesh key={i} position={[x, y + 0.13, z]} scale={[1.4, 0.38, 1]}><sphereGeometry args={[0.24, 12, 8]} /><Mat tex={tex.bedding} c={bi === 0 ? '#9a5a44' : '#4a6a78'} r={0.95} /></mesh>))}
        <mesh position={[0.68, y + 0.14, 0.18]} rotation={[0, 0.3, 0]}><boxGeometry args={[0.34, 0.09, 0.4]} /><meshStandardMaterial color={bi === 0 ? '#c8a86a' : '#8a9ab0'} roughness={0.95} /></mesh>
      </group>))}
      {/* trolley suitcase under the lower bunk */}
      <group position={[-0.1, 0.17, 0.05]}>
        <mesh castShadow><boxGeometry args={[0.98, 0.3, 0.6]} /><meshStandardMaterial color="#6e2a3a" roughness={0.6} /></mesh>
        {[-0.3, 0, 0.3].map((x, i) => (<mesh key={i} position={[x, 0, 0.305]}><boxGeometry args={[0.05, 0.3, 0.012]} /><meshStandardMaterial color="#4a1c28" roughness={0.6} /></mesh>))}
        <mesh position={[0.32, 0.19, 0]}><boxGeometry args={[0.06, 0.08, 0.24]} /><meshStandardMaterial color="#2c2f36" roughness={0.5} /></mesh>
        {[-0.38, 0.38].map((x, i) => (<mesh key={i} position={[x, -0.15, 0.2]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.03, 0.03, 0.035, 10]} /><meshStandardMaterial color="#1c1e22" roughness={0.6} /></mesh>))}
      </group>
      {/* stacked books on the lower bunk */}
      {[0, 1].map((i) => (<mesh key={i} position={[-0.62 + i * 0.02, 0.52 + i * 0.045, 0.22]} rotation={[0, i * 0.3, 0]} castShadow><boxGeometry args={[0.3 - i * 0.03, 0.04, 0.22]} /><meshStandardMaterial color={BOOK_COLS[(i + 2) % BOOK_COLS.length]} roughness={0.85} /></mesh>))}
    </group>
    {/* bookshelf on north wall (study middle) */}
    <group position={[-0.3, 0, 5.18]}>
      <mesh position={[0, 0.96, 0]} castShadow><boxGeometry args={[1.35, 1.92, 0.3]} /><Mat tex={tex.wood} c="#6e5638" r={0.78} /></mesh>
      {[0.35, 0.95, 1.55].map((y, i) => (<mesh key={i} position={[0, y, 0.17]}><boxGeometry args={[1.2, 0.04, 0.02]} /><Mat tex={tex.wood} c="#8a6c46" r={0.75} /></mesh>))}
      {SHELF_BOOKS.map((b, i) => (<mesh key={i} position={[b[0], 0.18 + b[1] * 0.6 + 0.14, 0.19]}><boxGeometry args={[0.045, 0.28, 0.16]} /><meshStandardMaterial color={b[2]} roughness={0.85} /></mesh>))}
    </group>
    {/* wall clock 2:00 + exam poster + room sign */}
    <mesh position={[-1.2, 2.32, 5.02]}><circleGeometry args={[0.27, 24]} /><meshBasicMaterial map={tex.clock} color="#ffffff" /></mesh>
    <mesh position={[-1.2, 2.32, 5.0]}><torusGeometry args={[0.27, 0.025, 8, 28]} /><meshStandardMaterial color="#2b2b30" metalness={0.5} roughness={0.5} /></mesh>
    <mesh position={[0.55, 1.95, 5.02]}><planeGeometry args={[0.52, 0.78]} /><meshStandardMaterial color="#ffffff" map={tex.poster} bumpMap={tex.poster} roughnessMap={tex.poster} bumpScale={0.25} roughness={0.9} /></mesh>
    <mesh position={[-3.4, 2.35, 5.02]}><planeGeometry args={[1.5, 0.47]} /><meshStandardMaterial color="#ffffff" map={tex.roomSign} bumpMap={tex.roomSign} roughnessMap={tex.roomSign} bumpScale={0.3} roughness={0.55} /></mesh>
    {/* barred window with rainy night apartment blocks outside (parallax depth behind the bunk) */}
    <group position={[-5.05, 1.95, 5.02]}>
      <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.74, 1.09, 0.07]} /><Mat tex={tex.wood} c="#54402a" r={0.75} /></mesh>
      <mesh position={[0, 0, 0.02]}><planeGeometry args={[1.56, 0.92]} /><meshBasicMaterial map={tex.windowNight} color="#ffffff" /></mesh>
      <mesh position={[0, 0, 0.045]}><boxGeometry args={[0.05, 0.98, 0.03]} /><meshStandardMaterial color="#39424c" metalness={0.7} roughness={0.4} /></mesh>
      <mesh position={[0, 0, 0.045]}><boxGeometry args={[1.6, 0.05, 0.03]} /><meshStandardMaterial color="#39424c" metalness={0.7} roughness={0.4} /></mesh>
      {[-0.55, -0.19, 0.19, 0.55].map((x, i) => (<mesh key={i} position={[x, 0, 0.07]}><cylinderGeometry args={[0.014, 0.014, 0.98, 8]} /><meshStandardMaterial color="#2c333a" metalness={0.8} roughness={0.35} /></mesh>))}
      <mesh position={[0, -0.58, 0.06]}><boxGeometry args={[1.86, 0.06, 0.16]} /><Mat tex={tex.wood} c="#6e5638" r={0.7} /></mesh>
      <mesh position={[0, 0.58, 0.05]}><boxGeometry args={[1.78, 0.07, 0.09]} /><Mat tex={tex.wood} c="#6e5638" r={0.7} /></mesh>
    </group>
    {/* timetable + mess-menu pinboards with coloured pins (above desk / clock) */}
    <group position={[-2.05, 1.95, 5.03]}>
      <mesh position={[0, 0, -0.015]}><boxGeometry args={[1.0, 0.66, 0.03]} /><Mat tex={tex.wood} c="#6e5638" r={0.8} /></mesh>
      <mesh position={[0, 0, 0.005]}><planeGeometry args={[0.94, 0.6]} /><meshStandardMaterial map={tex.timetable} bumpMap={tex.timetable} roughnessMap={tex.timetable} bumpScale={0.2} roughness={0.9} /></mesh>
      {([['#d83a34', -0.42, 0.26], ['#2e7d74', 0.42, 0.26], ['#f7c948', -0.42, -0.26], ['#33526b', 0.42, -0.26]] as [string, number, number][]).map(([col, x, y], i) => (<mesh key={i} position={[x, y, 0.02]}><sphereGeometry args={[0.016, 8, 6]} /><meshStandardMaterial color={col} roughness={0.4} /></mesh>))}
    </group>
    <group position={[-1.15, 1.7, 5.03]}>
      <mesh position={[0, 0, -0.015]}><boxGeometry args={[0.64, 0.44, 0.03]} /><Mat tex={tex.wood} c="#6e5638" r={0.8} /></mesh>
      <mesh position={[0, 0, 0.005]}><planeGeometry args={[0.58, 0.38]} /><meshStandardMaterial map={tex.messMenu} bumpMap={tex.messMenu} roughnessMap={tex.messMenu} bumpScale={0.2} roughness={0.9} /></mesh>
      <mesh position={[0.24, 0.15, 0.02]}><sphereGeometry args={[0.014, 8, 6]} /><meshStandardMaterial color="#d83a34" roughness={0.4} /></mesh>
    </group>
    {/* ceiling fan (blades spin on fxT: freeze on knock / twist beats) */}
    <group position={[-3.4, 2.62, 9.4]}>
      <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.022, 0.022, 0.4, 8]} /><meshStandardMaterial color="#39424c" metalness={0.6} /></mesh>
      <mesh><cylinderGeometry args={[0.11, 0.13, 0.09, 14]} /><meshStandardMaterial color="#54402a" metalness={0.5} roughness={0.5} /></mesh>
      <group rotation={[0, fxT * 7, 0]}>
        {[0, 1, 2].map((i) => (<mesh key={i} position={[Math.cos(i * 2.094) * 0.34, -0.01, Math.sin(i * 2.094) * 0.34]} rotation={[0, -i * 2.094, 0]}><boxGeometry args={[0.46, 0.015, 0.15]} /><meshStandardMaterial color="#6e5638" metalness={0.4} roughness={0.55} /></mesh>))}
      </group>
      <mesh position={[0, -0.09, 0]}><sphereGeometry args={[0.055, 12, 10]} /><meshBasicMaterial color="#ffe1b0" /></mesh>
    </group>
    {/* stool by the desk */}
    <group position={[-3.3, 0, 7.5]}>
      <mesh position={[0, 0.47, 0]} castShadow><cylinderGeometry args={[0.27, 0.27, 0.05, 16]} /><Mat tex={tex.wood} c="#8a6844" r={0.7} /></mesh>
      {[-0.18, 0.18].map((x, i) => (<mesh key={i} position={[x, 0.23, 0]}><boxGeometry args={[0.05, 0.46, 0.05]} /><Mat tex={tex.wood} c="#6e5638" r={0.8} /></mesh>))}
    </group>
    {/* backpack by the desk leg */}
    <group position={[-3.78, 0, 7.3]} rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.25, 0]} castShadow><boxGeometry args={[0.34, 0.5, 0.22]} /><Mat tex={tex.bedding} c="#33526b" r={0.9} /></mesh>
      <mesh position={[0, 0.47, 0]}><boxGeometry args={[0.3, 0.1, 0.2]} /><meshStandardMaterial color="#274156" roughness={0.9} /></mesh>
      <mesh position={[0, 0.22, 0.14]}><boxGeometry args={[0.24, 0.26, 0.07]} /><meshStandardMaterial color="#8a3324" roughness={0.9} /></mesh>
      <mesh position={[0, 0.55, 0]}><torusGeometry args={[0.07, 0.016, 8, 14, Math.PI]} /><meshStandardMaterial color="#1c1e22" roughness={0.7} /></mesh>
      {[-0.09, 0.09].map((x, i) => (<mesh key={i} position={[x, 0.28, -0.12]}><torusGeometry args={[0.13, 0.02, 8, 14, Math.PI]} /><meshStandardMaterial color="#1c2733" roughness={0.85} /></mesh>))}
      <mesh position={[0.19, 0.2, 0]}><cylinderGeometry args={[0.04, 0.038, 0.16, 10]} /><meshStandardMaterial color="#d8b25e" metalness={0.6} roughness={0.4} /></mesh>
    </group>
    {/* water cooler jug */}
    <group position={[-1.08, 0, 6.9]}>
      <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[0.115, 0.13, 0.28, 16]} /><meshStandardMaterial color="#5aa8d8" roughness={0.12} metalness={0.1} transparent opacity={0.55} /></mesh>
      <mesh position={[0, 0.21, 0]}><cylinderGeometry args={[0.13, 0.14, 0.4, 16]} /><meshStandardMaterial color="#bfe3f2" roughness={0.08} metalness={0.05} transparent opacity={0.35} /></mesh>
      <mesh position={[0, 0.44, 0]}><cylinderGeometry args={[0.045, 0.075, 0.08, 12]} /><meshStandardMaterial color="#bfe3f2" roughness={0.08} transparent opacity={0.4} /></mesh>
      <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.05, 0.05, 0.035, 12]} /><meshStandardMaterial color="#274156" roughness={0.5} /></mesh>
      <mesh position={[0, 0.3, 0.145]}><boxGeometry args={[0.05, 0.07, 0.03]} /><meshStandardMaterial color="#274156" roughness={0.5} /></mesh>
    </group>
    {/* scattered slippers by the archway south jamb */}
    {([[0.92, 9.5, 0.3, '#33526b'], [1.08, 9.62, -0.2, '#8a3324']] as [number, number, number, string][]).map(([x, z, ry, col], i) => (
      <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
        <mesh position={[0, 0.018, 0]} castShadow><boxGeometry args={[0.11, 0.03, 0.28]} /><meshStandardMaterial color={col} roughness={0.75} /></mesh>
        <mesh position={[0, 0.045, -0.05]}><torusGeometry args={[0.05, 0.012, 8, 14, Math.PI]} /><meshStandardMaterial color={col} roughness={0.7} /></mesh>
      </group>))}
    {/* warm pendant bulb over desk */}
    <group position={[-2.5, 2.92, 7.15]}>
      <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.012, 0.012, 0.6, 6]} /><meshStandardMaterial color="#222" /></mesh>
      <mesh position={[0, -0.64, 0]}><sphereGeometry args={[0.07, 14, 12]} /><meshBasicMaterial color="#ffd9a0" /></mesh>
      <mesh position={[0, -0.64, 0.03]}><planeGeometry args={[0.85, 0.85]} /><meshBasicMaterial map={glowTex ?? undefined} color="#ffcf8a" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <pointLight position={[0, -0.7, 0.2]} intensity={2.8} distance={8} decay={1.6} color="#ffb35c" />
    </group>

    {/* ---- bathroom ---- */}
    <BathroomDoor t={t} shake={shake} vent={vent} tex={tex} glowTex={glowTex} />
    {/* mirror cabinet + faint spectacles reflection (price/knock) */}
    <group position={[3.05, 1.45, 5.06]}>
      <mesh castShadow><boxGeometry args={[0.98, 1.08, 0.1]} /><meshStandardMaterial color="#7d949c" metalness={0.6} roughness={0.35} /></mesh>
      <mesh position={[0, 0, 0.056]}><planeGeometry args={[0.86, 0.96]} /><meshStandardMaterial color="#bcd8e8" metalness={0.92} roughness={0.08} /></mesh>
      <mesh position={[0, 0.05, 0.065]}><planeGeometry args={[0.7, 0.35]} /><meshBasicMaterial map={tex.spect} color="#aef2ff" transparent opacity={spectAmt * 0.85} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      {/* bevel trim + LED strip */}
      {[-0.47, 0.47].map((x, i) => (<mesh key={i} position={[x, 0, 0.06]}><boxGeometry args={[0.035, 1.08, 0.02]} /><meshStandardMaterial color="#8a6d2e" metalness={0.7} roughness={0.35} /></mesh>))}
      <mesh position={[0, 0.555, 0.06]}><boxGeometry args={[0.98, 0.035, 0.02]} /><meshStandardMaterial color="#8a6d2e" metalness={0.7} roughness={0.35} /></mesh>
      <mesh position={[0, -0.555, 0.06]}><boxGeometry args={[0.98, 0.035, 0.02]} /><meshStandardMaterial color="#8a6d2e" metalness={0.7} roughness={0.35} /></mesh>
      <mesh position={[0, 0.62, 0.07]}><boxGeometry args={[0.7, 0.025, 0.02]} /><meshBasicMaterial color="#dcf4ff" /></mesh>
    </group>
    {/* wall soap dispenser with pump */}
    <group position={[3.68, 1.22, 5.1]}>
      <mesh castShadow><boxGeometry args={[0.13, 0.24, 0.1]} /><meshStandardMaterial color="#e8e4da" roughness={0.45} /></mesh>
      <mesh position={[0, 0.15, 0.01]}><cylinderGeometry args={[0.018, 0.018, 0.07, 10]} /><meshStandardMaterial color="#39424c" metalness={0.7} /></mesh>
      <mesh position={[0.045, 0.185, 0.01]} rotation={[0, 0, -0.5]}><cylinderGeometry args={[0.011, 0.011, 0.09, 8]} /><meshStandardMaterial color="#39424c" metalness={0.7} /></mesh>
      <mesh position={[0, -0.01, 0.052]}><planeGeometry args={[0.09, 0.13]} /><meshStandardMaterial color="#7fb069" roughness={0.6} /></mesh>
    </group>
    {/* sink + faucet + cup */}
    <group position={[3.05, 0, 5.3]}>
      <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[1.0, 0.84, 0.52]} /><Mat tex={tex.tileWall} c="#c8d8d4" r={0.45} /></mesh>
      <mesh position={[0, 0.9, 0.02]}><cylinderGeometry args={[0.26, 0.19, 0.14, 16]} /><meshStandardMaterial color="#eef4f4" roughness={0.25} /></mesh>
      <mesh position={[0, 0.95, 0.02]}><cylinderGeometry args={[0.2, 0.2, 0.02, 16]} /><meshStandardMaterial color="#9fc4d4" roughness={0.1} metalness={0.3} /></mesh>
      <mesh position={[0, 1.08, -0.14]}><cylinderGeometry args={[0.025, 0.025, 0.24, 10]} /><meshStandardMaterial color="#b9c2ca" metalness={0.9} roughness={0.25} /></mesh>
      <mesh position={[0, 1.18, -0.05]} rotation={[Math.PI / 2.4, 0, 0]}><cylinderGeometry args={[0.02, 0.02, 0.2, 10]} /><meshStandardMaterial color="#b9c2ca" metalness={0.9} roughness={0.25} /></mesh>
      {[-0.11, 0.11].map((x, i) => (<mesh key={i} position={[x, 1.0, -0.14]}><boxGeometry args={[0.07, 0.03, 0.03]} /><meshStandardMaterial color="#8f979e" metalness={0.85} /></mesh>))}
      <mesh position={[0.38, 0.92, 0.05]}><cylinderGeometry args={[0.045, 0.038, 0.11, 12]} /><meshStandardMaterial color="#c85a4a" roughness={0.5} /></mesh>
    </group>
    {/* wet puddles + drip rings */}
    {[[4.6, 6.1, 0.85], [3.4, 5.9, 0.55], [5.6, 7.4, 0.7], [2.6, 8.6, 0.5]].map((p, i) => (
      <mesh key={i} position={[p[0], 0.02, p[1]]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[p[2], 22]} /><meshStandardMaterial color="#7fb2c9" roughness={0.06} metalness={0.35} transparent opacity={0.42} /></mesh>))}
    {[0, 1, 2].map((i) => { const ph = (t * 1.1 + i * 0.37) % 1; const r = 0.04 + ph * 0.16; return (
      <mesh key={i} position={[4.6, 0.028, 6.1]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[r * 0.8, r, 20]} /><meshBasicMaterial color="#d8f0ff" transparent opacity={(1 - ph) * 0.4} depthWrite={false} /></mesh>); })}
    {/* bucket + mug (east wall) */}
    <group position={[6.75, 0, 6.3]}>
      <mesh position={[0, 0.19, 0]} castShadow><cylinderGeometry args={[0.21, 0.16, 0.38, 16]} /><meshStandardMaterial color="#3a7ca5" roughness={0.5} /></mesh>
      <mesh position={[0, 0.39, 0]}><torusGeometry args={[0.2, 0.015, 8, 18, Math.PI]} /><meshStandardMaterial color="#2c5a78" roughness={0.5} /></mesh>
      <mesh position={[0.32, 0.07, 0.1]}><cylinderGeometry args={[0.05, 0.042, 0.13, 12]} /><meshStandardMaterial color="#d8b25e" metalness={0.7} roughness={0.35} /></mesh>
    </group>
    {/* towel rail + towel (east wall) */}
    <mesh position={[7.32, 1.65, 8.6]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.018, 0.018, 1.1, 8]} /><meshStandardMaterial color="#b9c2ca" metalness={0.9} /></mesh>
    <mesh position={[7.3, 1.28, 8.6]}><boxGeometry args={[0.04, 0.72, 0.62]} /><Mat tex={tex.bedding} c="#e8b08a" r={0.95} /></mesh>
    {/* wall exhaust vent grill with spinning fan (fxT freezes it on knock beats) */}
    <group position={[6.3, 2.35, 5.04]}>
      <mesh><boxGeometry args={[0.52, 0.42, 0.06]} /><meshStandardMaterial color="#7d949c" metalness={0.5} roughness={0.5} /></mesh>
      <group position={[0, 0, 0.035]} rotation={[0, 0, fxT * 6]}>
        {[0, 1, 2].map((i) => (<mesh key={i} position={[Math.cos(i * 2.094) * 0.09, Math.sin(i * 2.094) * 0.09, 0]} rotation={[0, 0, -i * 2.094 + 0.7]}><boxGeometry args={[0.16, 0.055, 0.012]} /><meshStandardMaterial color="#39424c" metalness={0.5} roughness={0.5} /></mesh>))}
      </group>
      {[0, 1, 2, 3, 4].map((i) => (<mesh key={i} position={[0, -0.16 + i * 0.08, 0.045]} rotation={[0.5, 0, 0]}><boxGeometry args={[0.46, 0.035, 0.012]} /><meshStandardMaterial color="#aebfc6" metalness={0.5} roughness={0.45} /></mesh>))}
    </group>
    {/* shattered glass shards + tortoiseshell temple piece + morning drag scuff (strictly morning flashback 14.52..18.161) */}
    {t >= 14.52 && t < 18.161 && (<group>
      {([[4.32, 5.8, 0.4], [4.68, 6.08, 1.2], [4.78, 5.78, 2.1], [4.42, 6.14, 2.8], [4.62, 5.72, 0.9], [4.85, 5.98, 1.7], [4.25, 6.02, 2.4]] as [number, number, number][]).map(([x, z, ry], i) => (
        <mesh key={i} position={[x, 0.022, z]} rotation={[0, ry, 0]}><coneGeometry args={[0.02 + (i % 3) * 0.007, 0.009, 3]} /><meshStandardMaterial color="#cfe4ea" metalness={0.35} roughness={0.15} transparent opacity={0.7} /></mesh>))}
      <group position={[4.74, 0.03, 6.1]} rotation={[0, 0.7, 0]}>
        <mesh><boxGeometry args={[0.15, 0.012, 0.022]} /><meshStandardMaterial color="#6e3a1a" roughness={0.4} /></mesh>
        <mesh position={[0.08, 0.004, -0.02]} rotation={[0, -0.5, 0]}><boxGeometry args={[0.05, 0.012, 0.022]} /><meshStandardMaterial color="#6e3a1a" roughness={0.4} /></mesh>
      </group>
      {/* wet drag streak from door sill into bathroom (storytelling clue) */}
      <mesh position={[4.72, 0.02, 5.55]} rotation={[-Math.PI / 2, 0, -0.25]}><planeGeometry args={[0.26, 0.85]} /><meshStandardMaterial color="#273642" roughness={0.15} metalness={0.2} transparent opacity={0.42} /></mesh>
    </group>)}
    {/* crisp glowing Subscribe card placed cleanly upper-left above Krishnan & clear of Echo Warden (45.20..50.77) */}
    {t >= 45.20 && (<group position={[2.35, 2.72, 5.12]}>
      <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.12, 0.32, 0.03]} /><meshStandardMaterial color="#181c24" roughness={0.5} /></mesh>
      <mesh position={[0, 0, 0.0]}><planeGeometry args={[1.08, 0.28]} /><meshBasicMaterial map={tex.subCard} color="#ffffff" /></mesh>
      <mesh position={[0, 0, 0.01]}><planeGeometry args={[1.26, 0.38]} /><meshBasicMaterial color="#e1306c" transparent opacity={0.18 + 0.08 * Math.sin(t * 7)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>)}
    {/* bathroom tube light (flickers on knock shake; cool white morning lift in morning scene) */}
    <group position={[4.3, 2.84, 6.9]}>
      <mesh><boxGeometry args={[1.7, 0.07, 0.16]} /><meshStandardMaterial color="#39424c" metalness={0.5} roughness={0.5} /></mesh>
      <mesh position={[0, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 1.55, 12]} /><meshBasicMaterial color="#dcf4ff" /></mesh>
      <pointLight position={[0, -0.35, 0.3]} intensity={(t >= 14.24 && t < 18.161 ? 3.8 : 2.4) * flicker} distance={10} decay={1.5} color={t >= 14.24 && t < 18.161 ? '#fff4e2' : '#bfe0ff'} />
    </group>
    {/* archway warm spill */}
    <pointLight position={[1.4, 2.35, 8.8]} intensity={1.3} distance={6} decay={1.7} color="#ffcf9a" />
    <pointLight position={[-0.3, 2.5, 8.2]} intensity={1.1} distance={8} decay={1.7} color="#ffc98a" />
  </group>
);

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const tex = useMemo(() => makeAllTex(), []);
  const glowTex = useMemo(() => makeGlowTex(), []);
  const t = f / 30;
  // world clock: steam/fan freeze on knock (27.487..31.742, 8% creep) and full-stop on twist silence (35.294..43.62)
  const ov1 = Math.max(0, Math.min(t, 31.742) - 27.487);
  const ov2 = Math.max(0, Math.min(t, 43.62) - 35.294);
  const fxT = t - 0.92 * ov1 - ov2;
  let shake = 0;
  for (const kt of SHAKE_TS) { const dt = t - kt; if (dt >= 0 && dt < 0.55) shake += Math.sin(dt * 45) * Math.exp(-dt * 8) * 0.048; }
  const hookKnockDt = t - 2.695;
  if (hookKnockDt >= 0 && hookKnockDt < 0.45) shake += Math.sin(hookKnockDt * 40) * Math.exp(-hookKnockDt * 8) * 0.035;
  const flicker = Math.abs(shake) > 0.012 ? (Math.sin(t * 47) > 0 ? 0.35 : 1) : 1;
  const vent = (t >= 0.0 && t < 5.535) || (t >= 27.487 && t < 35.294) ? 0.45 : 0;
  const cl01v = (x: number) => Math.min(1, Math.max(0, x));
  const spectAmt = Math.max(
    0.75 * cl01v((t - 5.535) / 1.2) * (1 - cl01v((t - 9.3) / 0.4)),
    t >= 27.487 && t < 33.8 ? 0.45 : 0);
  const isMorning = t >= 14.24 && t < 18.161;
  return <>
    <hemisphereLight intensity={isMorning ? 1.45 : 0.5} color={isMorning ? '#eef5ff' : '#7d94b8'} groundColor={isMorning ? '#8a98a8' : '#2a2118'} />
    <directionalLight position={[2, 5, 12]} intensity={isMorning ? 1.35 : 0.35} color={isMorning ? '#fff5e6' : '#9db8e8'} />
    <HostelRoom t={t} fxT={fxT} tex={tex} glowTex={glowTex} vent={vent} spectAmt={spectAmt} flicker={flicker} shake={shake} />
    <EchoWarden t={t} glowTex={glowTex} btex={tex.plasterDark} />
    <CrackedGlasses t={t} />
    <FaceKey n={setupAt(t).shot} cam={cam} i={2.75} side={1} c="#ffe6be" />
  </>;
};

/** Narrator is off-screen VO (single Krishnan POV voice) — no on-camera mouth moves (14_P2 convention). */
const talkAt = (_who: string, _t: number) => 0;

export const SetAfter: React.FC<P> = ({f}) => {
  const chars = ROBLOX(f);
  const t = f / 30;
  return <>
    {chars.map((c, i) => <Roblox key={i} c={{...c, talk: talkAt(c.who, t)}} />)}
  </>;
};
