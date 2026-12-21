// 08 SQUEAKY LOCKER (v1) — Custom Self-Contained 3D School Corridor & Locker Bank:
//   - Tiled linoleum floor (moody slate midnight <-> bright golden morning for world2!)
//   - Bank of 6 teal steel lockers (#09..#14), star Locker #12 with swinging door + dark cavity
//   - Heavy animated 3D Brass Padlock with snapping shackle & emerald LOCKED badge
//   - Big green Chalkboard with crisp readable canvas textures (SILENCE / MISSING KAVI)
//   - Red Digital Wall Clock (11:59 -> 12:00) + Vibrating Brass School Bell
//   - 3 Ceiling Fluorescent Tube Fixtures (flicker / morning white / emergency red-blue)
//   - Bright Neon-Yellow 3D Squeaky Sneaker + Flying Arc + Concentric SQUEAK! Soundwave Rings
//   - Dark classroom doorway with black recessed portal (ZERO blue sky bleed!)
//   - Lighting & bloom caps <= 3.2, cool rim behind void-black 'shadow' head!
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {AUDIO} from './audio';
import {MOUTH} from './mouth';
import {ROBLOX, MORNING_SHOTS, type Stage} from './stage';
import {TAKES} from './takes';
import {cutAt} from './cuts';

export {AUDIO};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => {
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()];
}));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number; side?: number; c?: string}> = ({n, cam, i = 2.4, side = 1, c = '#ffe4c8'}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z);
  if (d.lengthSq() < 1e-6) d.set(0, 0, 1);
  d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.72);
  return <pointLight position={[s.x + d.x * 1.15, s.y + 0.55, s.z + d.z * 1.15]} intensity={i} distance={3.8} decay={1.7} color={c} />;
};

function makeTex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const SqueakyShoe: React.FC<{p: [number, number, number]; rot?: [number, number, number]; squeak: number; t: number; scale?: number}> = ({p, rot = [0, 0, 0], squeak, t, scale = 1}) => {
  const ring = (t * 3.8) % 1;
  return (
    <group position={p} rotation={rot} scale={[scale, scale, scale]}>
      {/* White rubber sole */}
      <mesh position={[0, 0.025, 0]} castShadow><boxGeometry args={[0.14, 0.05, 0.30]} /><meshStandardMaterial color="#f2f4f8" roughness={0.65} /></mesh>
      {/* Neon-yellow upper */}
      <mesh position={[0, 0.08, -0.02]} castShadow><boxGeometry args={[0.125, 0.08, 0.24]} /><meshStandardMaterial color="#ffe01b" emissive="#d4a000" emissiveIntensity={0.22} roughness={0.42} /></mesh>
      {/* Ankle collar */}
      <mesh position={[0, 0.135, -0.09]} castShadow><boxGeometry args={[0.12, 0.07, 0.11]} /><meshStandardMaterial color="#ffd000" roughness={0.45} /></mesh>
      {/* Red laces stripes */}
      {[0.01, 0.05, 0.09].map((z, i) => (
        <mesh key={i} position={[0, 0.122, z]}><boxGeometry args={[0.09, 0.012, 0.018]} /><meshBasicMaterial color="#e62b2b" /></mesh>
      ))}
      {/* Sound-OFF pulsing concentric SQUEAK rings */}
      {squeak > 0.05 && [0, 0.45].map((off, i) => {
        const k = (ring + off) % 1;
        return (
          <mesh key={i} position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1 + k * 2.8, 1 + k * 2.8, 1]}>
            <ringGeometry args={[0.11, 0.135, 24]} />
            <meshBasicMaterial color="#ffe84d" transparent opacity={(1 - k) * squeak * 0.9} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

const BrassPadlock: React.FC<{p: [number, number, number]; locked: number; lockTex: THREE.CanvasTexture | null}> = ({p, locked, lockTex}) => {
  const shackleY = lerp(0.115, 0.072, locked);
  return (
    <group position={p}>
      {/* Brass lock body */}
      <mesh castShadow>
        <boxGeometry args={[0.11, 0.13, 0.048]} />
        <meshStandardMaterial color="#e3b136" metalness={0.78} roughness={0.28} emissive="#9b6e08" emissiveIntensity={locked > 0.6 ? 0.25 : 0.08} />
      </mesh>
      {/* Keyhole */}
      <mesh position={[0.025, 0, 0]} rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[0.016, 12]} /><meshBasicMaterial color="#181208" /></mesh>
      {/* Shackle */}
      <mesh position={[0, shackleY, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.036, 0.011, 10, 20, Math.PI]} />
        <meshStandardMaterial color="#b8c4d4" metalness={0.55} roughness={0.48} />
      </mesh>
      {/* Emerald LOCKED badge tag proudly 7mm ahead of lock face (half-width 0.055) — zero z-fighting! */}
      {locked > 0.65 && lockTex && (
        <mesh position={[0.062, -0.005, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.135, 0.058]} />
          <meshBasicMaterial map={lockTex} />
        </mesh>
      )}
    </group>
  );
};

const LockerBank: React.FC<{
  door12Open: number;
  shake12: number;
  padlockLocked: number;
  showPadlock: boolean;
  lockTex: THREE.CanvasTexture | null;
  numTex: (n: string) => THREE.CanvasTexture | null;
}> = ({door12Open, shake12, padlockLocked, showPadlock, lockTex, numTex}) => {
  const nums = ['09', '10', '11', '12', '13', '14'];
  return (
    <group>
      {nums.map((num, idx) => {
        const z = 5.41 + idx * 0.68; // idx=3 -> z=7.45 (Locker #12!)
        const is12 = num === '12';
        const sx = is12 ? shake12 * 0.028 : 0;
        const sz = is12 ? shake12 * 0.012 : 0;
        const doorAng = is12 ? -door12Open * 1.48 : 0;
        const tex = numTex(num);
        return (
          <group key={num} position={[-2.35 + sx, 0, z + sz]}>
            {/* Outer cabinet frame (solid hollow for #12) */}
            <mesh position={[-0.26, 1.05, 0]} receiveShadow><boxGeometry args={[0.06, 2.10, 0.66]} /><meshStandardMaterial color="#1f3b56" roughness={0.62} metalness={0.35} /></mesh>
            <mesh position={[0, 1.05, -0.32]} receiveShadow><boxGeometry args={[0.56, 2.10, 0.03]} /><meshStandardMaterial color="#274a6a" roughness={0.55} metalness={0.35} /></mesh>
            <mesh position={[0, 1.05, 0.32]} receiveShadow><boxGeometry args={[0.56, 2.10, 0.03]} /><meshStandardMaterial color="#274a6a" roughness={0.55} metalness={0.35} /></mesh>
            <mesh position={[0, 2.08, 0]}><boxGeometry args={[0.58, 0.05, 0.68]} /><meshStandardMaterial color="#1a3248" roughness={0.55} metalness={0.4} /></mesh>
            <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.58, 0.06, 0.68]} /><meshStandardMaterial color="#1a3248" roughness={0.55} metalness={0.4} /></mesh>
            {/* Dark interior back + shelf for #12 */}
            {is12 && (<>
              <mesh position={[-0.22, 1.05, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.60, 2.0]} /><meshBasicMaterial color="#060910" /></mesh>
              <mesh position={[-0.02, 1.62, 0]}><boxGeometry args={[0.48, 0.025, 0.60]} /><meshStandardMaterial color="#1e2d3d" roughness={0.7} /></mesh>
            </>)}
            {/* Hinged steel door (hinge at z=-0.32 local -> swings open toward -z!) */}
            <group position={[0.29, 0, -0.32]} rotation={[0, doorAng, 0]}>
              <mesh position={[0, 1.05, 0.32]} castShadow receiveShadow>
                <boxGeometry args={[0.04, 2.02, 0.62]} />
                <meshStandardMaterial color={is12 ? '#2c6694' : '#2a567a'} roughness={0.42} metalness={0.48} />
              </mesh>
              {/* Vent louvers */}
              {[1.72, 1.64, 1.56, 1.48].map((vy, vi) => (
                <mesh key={vi} position={[0.023, vy, 0.32]}><boxGeometry args={[0.01, 0.028, 0.42]} /><meshBasicMaterial color="#0b1521" /></mesh>
              ))}
              {/* Number plate */}
              {tex && (
                <mesh position={[0.024, 1.88, 0.32]} rotation={[0, Math.PI / 2, 0]}>
                  <planeGeometry args={[0.16, 0.10]} />
                  <meshBasicMaterial map={tex} />
                </mesh>
              )}
              {/* Metallic handle + padlock hasp */}
              <mesh position={[0.036, 1.08, 0.56]}><boxGeometry args={[0.032, 0.22, 0.05]} /><meshStandardMaterial color="#b4bcc6" metalness={0.8} roughness={0.25} /></mesh>
              <mesh position={[0.048, 1.04, 0.56]}><boxGeometry args={[0.035, 0.045, 0.032]} /><meshStandardMaterial color="#8c96a4" metalness={0.82} roughness={0.28} /></mesh>
              {is12 && showPadlock && (
                <BrassPadlock p={[0.068, 0.96, 0.56]} locked={padlockLocked} lockTex={lockTex} />
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const t = f / 30;
  const c = cutAt(t);
  const n = c.name;
  const u = c.u;

  const isMorning = MORNING_SHOTS.has(n);
  const isRed = n === 'hook_bell' || n === 'world1_clock' || n === 'world1_bell' || n === 'oneday_clock' || n === 'oneday_jump' || n === 'monitor_head' || n === 'panic_turn' || n === 'twist_bang';
  const isDark = !isMorning;

  const silenceTex = useMemo(() => makeTex(512, 320, (g, w, h) => {
    g.fillStyle = '#1d4430'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d7e6dc'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = '#e02424'; g.beginPath(); g.arc(256, 86, 48, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = 'round';
    g.beginPath(); g.moveTo(232, 62); g.lineTo(280, 110); g.moveTo(280, 62); g.lineTo(232, 110); g.stroke();
    g.fillStyle = '#fffdf2'; g.font = '900 66px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('SILENCE!', 256, 192);
    g.fillStyle = '#ffe57f'; g.font = '800 40px sans-serif';
    g.fillText('12:00 = NO SOUND', 256, 260);
  }), []);

  const missingTex = useMemo(() => makeTex(512, 320, (g, w, h) => {
    g.fillStyle = '#1b3d2b'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ff4b4b'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = '#ff4b4b'; g.font = '900 68px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('MISSING!', 256, 112);
    g.fillStyle = '#f8f9fa'; g.font = '800 52px sans-serif';
    g.fillText('KAVI — 12:00', 256, 204);
    g.fillStyle = '#ffe082'; g.font = '700 32px sans-serif';
    g.fillText('COUGHED ONCE', 256, 266);
  }), []);

  const clock1159 = useMemo(() => makeTex(256, 112, (g, w, h) => {
    g.fillStyle = '#0c0d12'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#4bff7c'; g.font = '900 72px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('11:59', 128, 58);
  }), []);

  const clock1200 = useMemo(() => makeTex(256, 112, (g, w, h) => {
    g.fillStyle = '#180508'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ff2929'; g.font = '900 72px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('12:00', 128, 58);
  }), []);

  const lockTex = useMemo(() => makeTex(256, 112, (g, w, h) => {
    g.fillStyle = '#0c6b36'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#7dffb2'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#ffffff'; g.font = '900 56px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('LOCKED', 128, 58);
  }), []);

  const numTexCache = useMemo(() => {
    const map: Record<string, THREE.CanvasTexture | null> = {};
    for (const num of ['09', '10', '11', '12', '13', '14']) {
      map[num] = makeTex(128, 80, (g, w, h) => {
        g.fillStyle = num === '12' ? '#ffe01b' : '#dfe6ed'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#111827'; g.font = '900 52px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(num, 64, 42);
      });
    }
    return map;
  }, []);

  // Story-driven animated states
  const clockIs12 = !(n === 'oneday_night' || (n === 'oneday_clock' && u < 0.45));
  const bellShake = (n === 'hook_bell' || n === 'world1_bell' || n === 'oneday_clock' && u >= 0.45 || n === 'oneday_jump') ? Math.sin(t * 58) : 0;

  const door12Open =
    (n === 'idea_look' || n === 'idea_locker' || n === 'kick_unlace' || n === 'kick_swing' || n === 'kick_fly' || n === 'trap_chase') ? 0.92
      : n === 'trap_slam' ? (1 - sm(Math.min(1, u * 1.4))) * 0.92
      : 0;
  const shake12 = (n === 'twist_bang' || n === 'cb_locker') ? Math.sin(t * 48) * (0.65 + 0.35 * Math.sin(t * 14))
    : (n === 'trap_slam' && u > 0.65) ? Math.sin(t * 60) * 0.5
    : 0;
  const showPadlock = n === 'trap_latch' || n === 'trap_locked' || n === 'twist_wide' || n === 'twist_bang' || n === 'cb_locker';
  const padlockLocked = n === 'trap_latch' ? sm(u * 1.45) : (showPadlock ? 1 : 0);

  const classDoorOpen = n === 'monitor_door' ? sm(u) * 0.55 : n === 'monitor_step' ? 0.72 : 0;
  const tubeFlicker = isMorning ? 1 : (n === 'world1_hall' || n === 'oneday_jump' || n === 'monitor_door') ? (Math.sin(t * 42) > 0.1 ? 0.85 : 0.15) : isRed ? 0.25 : 0.55;

  // Shoe visual props (flying arc into Locker #12 + held squeaky shoe on twist_smirk!)
  const flyK = n === 'kick_fly' ? sm(u) : 0;
  const showFlyShoe = n === 'kick_fly';
  const showLockerShoe = n === 'trap_chase' || n === 'trap_slam' || n === 'twist_wide';
  const showWorld2Bag = n === 'world2_bag';
  const showSqueakWave = n === 'me_shoes' || n === 'step_heel' || n === 'step_gasp' || n === 'panic_shoe' || n === 'kick_fly' || (n === 'twist_smirk' && u > 0.48);

  return (<>
    <color attach="background" args={[isMorning ? '#d8e6f5' : '#090e1a']} />
    <fog attach="fog" args={[isMorning ? '#e6eef8' : '#0b1222', 9, 26]} />

    {/* Corridor Shell */}
    <group>
      {/* Tiled floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 8.7]} receiveShadow>
        <planeGeometry args={[5.4, 11.4]} />
        <meshStandardMaterial color={isMorning ? '#cfd6df' : '#2a3345'} roughness={0.42} metalness={0.08} />
      </mesh>
      {/* Subtle floor stripe tiles */}
      {[4.5, 6.0, 7.5, 9.0, 10.5, 12.0].map((tz, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, tz]} receiveShadow>
          <planeGeometry args={[5.3, 0.72]} />
          <meshStandardMaterial color={isMorning ? '#b8c3d0' : '#1e2636'} roughness={0.48} />
        </mesh>
      ))}
      {/* Ceiling */}
      <mesh position={[0, 3.16, 8.7]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 11.4]} />
        <meshStandardMaterial color={isMorning ? '#eef2f6' : '#1a2030'} roughness={0.85} />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-2.68, 1.58, 8.7]} receiveShadow>
        <boxGeometry args={[0.08, 3.16, 11.4]} />
        <meshStandardMaterial color={isMorning ? '#dde4ec' : '#1f2838'} roughness={0.82} />
      </mesh>
      {/* Right Wall */}
      <mesh position={[2.68, 1.58, 8.7]} receiveShadow>
        <boxGeometry args={[0.08, 3.16, 11.4]} />
        <meshStandardMaterial color={isMorning ? '#dde4ec' : '#1f2838'} roughness={0.82} />
      </mesh>
      {/* Back Wall + Arched Window */}
      <mesh position={[0, 1.58, 3.16]} receiveShadow>
        <boxGeometry args={[5.4, 3.16, 0.12]} />
        <meshStandardMaterial color={isMorning ? '#d5dee8' : '#1b2435'} roughness={0.82} />
      </mesh>
      {/* Window glow behind clock */}
      <mesh position={[-1.4, 1.72, 3.24]}>
        <planeGeometry args={[1.1, 1.55]} />
        <meshBasicMaterial color={isMorning ? '#fff6d6' : '#1d3258'} />
      </mesh>
      {/* Back Double Doors */}
      <mesh position={[0, 1.05, 3.24]}><boxGeometry args={[1.4, 2.10, 0.06]} /><meshStandardMaterial color="#3c2f26" roughness={0.68} /></mesh>
      {/* Front closing wall pushed far back so zoom-out WS cameras NEVER clip behind it! */}
      <mesh position={[0, 1.58, 20.0]}><boxGeometry args={[5.4, 3.16, 0.12]} /><meshStandardMaterial color={isMorning ? '#ccd6e2' : '#151c29'} /></mesh>

      {/* Ceiling Fluorescent Tube Fixtures */}
      {[5.0, 8.2, 11.4].map((fz, i) => (
        <group key={i} position={[0, 3.06, fz]}>
          <mesh><boxGeometry args={[1.3, 0.06, 0.18]} /><meshStandardMaterial color="#4a5360" /></mesh>
          <mesh position={[0, -0.04, 0]}>
            <boxGeometry args={[1.18, 0.03, 0.10]} />
            <meshBasicMaterial color={isMorning ? '#ffffff' : isRed ? '#ff3a3a' : '#bfe2ff'} />
          </mesh>
          <pointLight
            position={[0, -0.35, 0]}
            intensity={(isMorning ? 2.4 : isRed ? 1.5 : 1.65) * tubeFlicker}
            distance={6.8}
            decay={1.6}
            color={isMorning ? '#fff4d8' : isRed ? '#ff4433' : '#b8d8ff'}
          />
        </group>
      ))}

      {/* Red Digital Wall Clock */}
      <group position={[0, 2.48, 3.28]}>
        <mesh castShadow><boxGeometry args={[0.74, 0.34, 0.08]} /><meshStandardMaterial color="#181c24" roughness={0.45} /></mesh>
        <mesh position={[0, 0, 0.044]}>
          <planeGeometry args={[0.66, 0.27]} />
          <meshBasicMaterial map={clockIs12 ? clock1200 : clock1159} />
        </mesh>
      </group>

      {/* Antique Vibrating Brass School Bell */}
      <group position={[0.62 + bellShake * 0.025, 2.38, 3.34]} rotation={[0, 0, bellShake * 0.22]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.08, 20]} />
          <meshStandardMaterial color="#d8a228" metalness={0.82} roughness={0.25} emissive={bellShake !== 0 ? '#ff3322' : '#000000'} emissiveIntensity={bellShake !== 0 ? 0.5 : 0} />
        </mesh>
        {/* Red alert ring when ringing */}
        {bellShake !== 0 && (
          <mesh position={[0, 0, 0.06]} scale={[1.1 + 0.3 * Math.abs(bellShake), 1.1 + 0.3 * Math.abs(bellShake), 1]}>
            <ringGeometry args={[0.17, 0.21, 24]} />
            <meshBasicMaterial color="#ff3b30" transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
        )}
      </group>

      {/* Left Wall Bank of 6 Steel Lockers (Hero Locker #12 at z=7.45) */}
      <LockerBank
        door12Open={door12Open}
        shake12={shake12}
        padlockLocked={padlockLocked}
        showPadlock={showPadlock}
        lockTex={lockTex}
        numTex={(num) => numTexCache[num] ?? null}
      />

      {/* Right Wall Big Green Chalkboard (proud at x=+2.58, faces -x!) */}
      <group position={[2.58, 1.48, 8.40]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow><boxGeometry args={[2.18, 1.38, 0.06]} /><meshStandardMaterial color="#6b4423" roughness={0.72} /></mesh>
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[2.02, 1.22]} />
          <meshBasicMaterial map={isMorning ? missingTex : silenceTex} />
        </mesh>
      </group>

      {/* Bully Kavi's abandoned red backpack beside chalkboard in morning world2 */}
      {showWorld2Bag && (
        <group position={[2.22, 0.24, 8.35]} rotation={[0, -1.2, 0.14]}>
          <mesh castShadow><boxGeometry args={[0.38, 0.48, 0.22]} /><meshStandardMaterial color="#c92a2a" roughness={0.72} /></mesh>
          <mesh position={[0, -0.06, 0.12]}><boxGeometry args={[0.28, 0.20, 0.05]} /><meshStandardMaterial color="#9c1b1b" roughness={0.75} /></mesh>
        </group>
      )}

      {/* Right Wall Classroom Doorway with pitch-black recessed portal */}
      <group position={[2.60, 0, 5.45]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 1.05, -0.08]}><boxGeometry args={[0.98, 2.12, 0.06]} /><meshBasicMaterial color="#03050a" /></mesh>
        {/* Hinge on left */}
        <group position={[-0.46, 0, 0]} rotation={[0, classDoorOpen * 1.4, 0]}>
          <mesh position={[0.46, 1.05, 0]} castShadow><boxGeometry args={[0.92, 2.08, 0.06]} /><meshStandardMaterial color="#4e3422" roughness={0.68} /></mesh>
          <mesh position={[0.80, 0.98, 0.05]}><sphereGeometry args={[0.04, 12, 12]} /><meshStandardMaterial color="#d4b04e" metalness={0.8} roughness={0.25} /></mesh>
        </group>
      </group>

      {/* Hero's Yellow Squeaky Shoes prop highlights on floor ECUs */}
      {(n === 'me_shoes' || n === 'bullies_shoes' || n === 'step_heel' || n === 'panic_shoe') && (
        <SqueakyShoe p={n === 'me_shoes' ? [-0.10, 0.0, 8.75] : [-0.35, 0.0, 8.25]} squeak={showSqueakWave ? 1 : 0.25} t={t} scale={1.15} />
      )}
      {/* Flying yellow squeaky shoe arcing into Locker #12! */}
      {showFlyShoe && (
        <SqueakyShoe
          p={[lerp(-0.55, -2.28, flyK), 0.14 + Math.sin(flyK * Math.PI) * 1.05, lerp(7.95, 7.45, flyK)]}
          rot={[flyK * Math.PI * 3.0, -1.2, flyK * 1.4]}
          squeak={1}
          t={t}
          scale={1.15}
        />
      )}
      {/* Shoe resting inside Locker #12 */}
      {showLockerShoe && (
        <SqueakyShoe p={[-2.28, 0.08, 7.45]} rot={[0, -0.8, 0]} squeak={n === 'trap_chase' ? 0.9 : 0} t={t} scale={1.08} />
      )}
      {/* Hero holding up his OTHER yellow squeaky shoe on twist_smirk! */}
      {n === 'twist_smirk' && (
        <SqueakyShoe p={[-0.38, 1.02, 8.15]} rot={[0.35, 0.4, 0.18]} squeak={showSqueakWave ? 1 : 0} t={t} scale={1.05} />
      )}
    </group>

    {/* Ambient & Storytelling Lighting (capped <= 3.2 for zero white bloom!) */}
    <ambientLight intensity={isMorning ? 0.85 : isDark ? 0.36 : 0.55} color={isMorning ? '#fff6e3' : '#7b95c4'} />
    <hemisphereLight args={[isMorning ? '#ffffff' : '#6f92cc', isMorning ? '#b8c0cc' : '#1b2233', isMorning ? 0.72 : 0.35]} />
    {isMorning && <directionalLight position={[1.5, 4.5, 6.0]} intensity={1.1} color="#fff2d2" />}

    {/* Focused macro key light for brass padlock / Locker #12 ECUs (softened to zero hotspot!) */}
    {(n === 'trap_latch' || n === 'trap_locked' || n === 'cb_locker' || n === 'twist_bang' || n === 'idea_locker') && (
      <pointLight position={[-1.25, 1.18, 7.65]} intensity={1.45} distance={3.2} decay={1.7} color="#ffe0a6" />
    )}
    {/* Cool rim behind tall void-black 'shadow' head + crisp doorway spill on monitor shots */}
    {(n === 'price_cu' || n === 'price_walk' || n === 'monitor_door' || n === 'monitor_step' || n === 'monitor_head' || n === 'panic_turn') && (<>
      <pointLight position={[n === 'price_cu' || n === 'price_walk' ? 0.45 : 1.05, 1.98, 4.65]} intensity={3.2} distance={4.8} decay={1.5} color={isRed ? '#ff5544' : '#8ab6ff'} />
      <pointLight position={[1.45, 1.45, 6.25]} intensity={2.2} distance={5.0} decay={1.6} color="#9bc0ff" />
    </>)}
    {/* Chalkboard readability key light (wider even wash for full frame!) */}
    {(n === 'price_board' || n === 'rule_board' || n === 'world2_bag') && (
      <pointLight position={[1.35, 1.55, 8.40]} intensity={2.0} distance={4.2} decay={1.6} color="#fff6df" />
    )}
    <FaceKey n={n} cam={cam} i={isRed ? 2.0 : 2.3} c={isRed ? '#ff9d94' : '#ffe4c4'} />
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c, i) => <Roblox key={c.who + String(i)} c={c} />)}</>);
