// ENGINE GATES: a version may only be rendered / sent when every gate is 0 (or explicitly waived by the story with a reason).
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts        (render.command runs it first)
// Gates
//   LOGIC     people through people / cars / buildings / meters / tables (check_logic: PP PCAR CC PS PM PT)
//   FLOOR     a standing person, cart or car not on the floor (sunk or floating); a carried basket below the floor
//   CAMIN     camera inside set geometry, a car or a cart, or under the floor (check_framing)
//   CAMFACE   camera closer than 0.5 m to any character's head that is in view (camera inside / grazing a face)
//   CROP      the subject's face cut by the frame (unless the setup is marked ecu)
//   OCCL      the subject hidden behind set geometry / a car / a person for >= 5 frames
//   FGBLOCK   a non-subject in the foreground covering the subject
// Soft warnings (printed, never block): EDGE, OFFC, SIZE, HANDS, FEET, HEADROOM, CAPT, SIGN, MISS
import * as THREE from 'three';
import {TOTAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
import {camAt, applyCam, oldF, charPts, ASPECT} from '../camera/camera';
import {check} from './check_framing';
import {logic} from './check_logic';
import {GATE_WAIVERS} from '@story/solids';
import * as StageMod from '@story/stage';
import * as TimelineMod from '@story/timeline';
import * as SolidsMod from '@story/solids';
import {RWHO, RSPECS} from '../chars/roblox';
import {resolveFace} from '../chars/facepack';

const HARD = ['LOGIC', 'FLOOR', 'CAMIN', 'CAMFACE', 'CROP', 'OCCL', 'FGBLOCK', 'ROBLOX', 'TIMELINE_SYNC', 'ROBLOX_CLIP', 'ROBLOX_OCCL', 'PROP_GAZE', 'HORIZON_AUDIT'];
type G = {kind: string; key: string; f: number; msg: string};
const out: G[] = [];

// ---- LOGIC ----
for (const i of logic()) out.push({kind: 'LOGIC', key: i.shot, f: i.f, msg: i.msg});

// ---- FLOOR + CAMFACE (every real frame) ----
const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
for (let fr = 0; fr < TOTAL; fr++) {
  const rt = fr / 30, f = oldF(rt), st = stage(f), vel = velocities(f, st), c = camAt(rt); applyCam(cam, c);
  st.people.forEach((p, i) => {
    if (!p.inCar && !p.sit && Math.abs(p.p[1]) > 0.02) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `${p.who} ${p.p[1] > 0 ? 'floating' : 'sunk'} y=${p.p[1].toFixed(2)}`});
    if (p.bg && Math.abs(p.p[0] - c.p.x) > 32) return;
    const q = charPts(p, f, c.p, vel[i]);
    if (q.basket && q.basket.y < -0.04) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `${p.who} basket sinks into the floor (bottom y=${q.basket.y.toFixed(2)})`});   // q.basket = basket bottom; <= 4 cm graze is invisible
    const d = q.head.distanceTo(c.p), n = q.head.clone().project(cam);
    if (d < 0.5 && n.z < 1 && Math.abs(n.x) < 1.3 && Math.abs(n.y) < 1.3) out.push({kind: 'CAMFACE', key: c.key, f: fr, msg: `camera ${d.toFixed(2)} m from ${p.who}'s head`});
  });
  st.carts.forEach((k, j) => { if (Math.abs(k.p[1]) > 0.02) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `cart ${j} y=${k.p[1].toFixed(2)}`}); });
  st.cars.forEach((k, j) => { if (Math.abs(k.p[1]) > 0.02) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `car ${j} y=${k.p[1].toFixed(2)}`}); });
}

// ---- ROBLOX spec (who / expr / talk) — catches rig crashes before the renderer does ----
const REXPR = new Set(['laugh', 'smile', 'grin', 'wow', 'neutral', 'scared', 'angry', 'sad', 'sleep', 'blank', 'worried', 'trance']);
const roblox = (StageMod as any).ROBLOX as undefined | ((f: number) => any[]);
if (roblox) {
  for (let fr = 0; fr < TOTAL; fr += 10) {
    for (const c of roblox(fr) ?? []) {
      if (!RWHO.includes(c.who)) out.push({kind: 'ROBLOX', key: 'spec', f: fr, msg: `unknown who=${c.who}`});
      if (c.expr !== undefined && !REXPR.has(c.expr)) out.push({kind: 'ROBLOX', key: 'spec', f: fr, msg: `unknown expr=${c.expr}`});
      if (c.talk !== undefined && typeof c.talk !== 'number') out.push({kind: 'ROBLOX', key: 'spec', f: fr, msg: `talk must be a number, got ${typeof c.talk}`});
      if (c.face !== undefined && !resolveFace(c.face)) out.push({kind: 'ROBLOX', key: 'spec', f: fr, msg: `unknown pro face=${c.face}`});
    }
  }
}

// ---- framing (every 2nd real frame) ----
for (const i of check(2, 0, TOTAL)) out.push({kind: i.kind, key: i.key, f: i.f, msg: i.msg});

// ---- ZERO-REPEAT CINEMA GATES (enforced when story exports STRICT_GATES=true or scene audit hooks) ----
const strict = !!(StageMod as any).STRICT_GATES;
if (strict) {
  // 1) Timeline word monotonicity + no giant smeared non-exclamation word spans
  const words = ((TimelineMod as any).WORDS ?? []) as [string, number, number][];
  const caps = ((TimelineMod as any).CAPS ?? []) as [number, number][];
  for (let i = 0; i < words.length; i++) {
    const [w, a, b] = words[i];
    if (!(b > a) || b - a < 0.06) out.push({kind: 'TIMELINE_SYNC', key: 'words', f: Math.round(a * 30), msg: `bad span '${w}' [${a}..${b}]`});
    if (b - a > 0.95 && !/[!\-…]/.test(w)) out.push({kind: 'TIMELINE_SYNC', key: 'words', f: Math.round(a * 30), msg: `word '${w}' smeared ${(b - a).toFixed(2)}s`});
    if (i + 1 < words.length && words[i + 1][1] < b - 0.002) out.push({kind: 'TIMELINE_SYNC', key: 'words', f: Math.round(b * 30), msg: `overlap '${w}' -> '${words[i + 1][0]}'`});
  }
  for (const [ca, cb] of caps) {
    for (let k = ca; k < cb; k++) {
      if (words[k + 1][1] - words[k][2] > 0.12) out.push({kind: 'TIMELINE_SYNC', key: 'caps', f: Math.round(words[k][2] * 30), msg: `card crosses silence (${words[k][0]} -> ${words[k + 1][0]})`});
    }
  }
}

// 2) Roblox furniture clipping + camera-ray photobomb + prop-gaze + 360 horizon checks
const rSolids = ((SolidsMod as any).ROBLOX_SOLIDS ?? []) as {x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; t0?: number; t1?: number; whoAllow?: string[]; name: string}[];
const horizonTest = (StageMod as any).HORIZON_ORIGINS as undefined | [number, number][];
const horizonBoxes = ((SolidsMod as any).HORIZON_BOXES ?? []) as [number, number, number, number][]; // [x0,x1,z0,z1]
if (strict && roblox) {
  for (let fr = 0; fr < TOTAL; fr += 3) {
    const t = fr / 30, chars = roblox(fr) ?? [], cc = camAt(t);
    for (const ch of chars) {
      const sp = (RSPECS as any)[ch.who] ?? {stud: 0.25, legH: 1.7, torsoH: 1.5, depth: 0.9, torsoW: 1.8};
      const hr = (sp.torsoW * sp.stud) * 0.45, dr = (sp.depth * sp.stud) * 0.45;
      for (const b of rSolids) {
        if ((b.t0 !== undefined && t < b.t0) || (b.t1 !== undefined && t >= b.t1)) continue;
        if (b.whoAllow?.includes(ch.who) || ch.sit) continue;
        if (ch.p[0] + hr > b.x0 && ch.p[0] - hr < b.x1 && ch.p[2] + dr > b.z0 && ch.p[2] - dr < b.z1 && b.y0 < 1.1 && b.y1 > 0.2) {
          out.push({kind: 'ROBLOX_CLIP', key: cc.key, f: fr, msg: `${ch.who} intersects ${b.name}`});
        }
      }
      // Photobomb ray check against active camera->anchor
      const subjectWho = (StageMod as any).SUBJECT_AT?.(t) as string | undefined;
      if (subjectWho && ch.who !== subjectWho && !((StageMod as any).OTS_ALLOW?.(t, ch.who))) {
        const ax = cc.anchor.x - cc.p.x, az = cc.anchor.z - cc.p.z, l2 = ax * ax + az * az;
        if (l2 > 0.05) {
          const u = ((ch.p[0] - cc.p.x) * ax + (ch.p[2] - cc.p.z) * az) / l2;
          if (u > 0.08 && u < 0.92) {
            const dist = Math.hypot(cc.p.x + u * ax - ch.p[0], cc.p.z + u * az - ch.p[2]);
            if (dist < 0.48) out.push({kind: 'ROBLOX_OCCL', key: cc.key, f: fr, msg: `${ch.who} photobombs ${subjectWho} sightline (d=${dist.toFixed(2)}m)`});
          }
        }
      }
    }
    const gazes = (StageMod as any).PROP_GAZES?.(t) as {who: string; target: [number, number, number]; minDot?: number}[] | undefined;
    if (gazes) {
      for (const gz of gazes) {
        const ch = chars.find((q) => q.who === gz.who);
        if (!ch) continue;
        const sp = (RSPECS as any)[ch.who] ?? {stud: 0.25, legH: 1.7, torsoH: 1.5, headH: 1.3};
        const eyeY = ch.p[1] + (sp.legH + sp.torsoH + sp.headH * 0.45) * sp.stud;
        const hy = (ch.ry ?? 0) + (ch.anim?.head?.[1] ?? 0), hx = (ch.anim?.head?.[0] ?? 0);
        const fx = Math.sin(hy) * Math.cos(hx), fy = -Math.sin(hx), fz = Math.cos(hy) * Math.cos(hx);
        const dx = gz.target[0] - ch.p[0], dy = gz.target[1] - eyeY, dz = gz.target[2] - ch.p[2];
        const L = Math.hypot(dx, dy, dz) || 1;
        const dot = (fx * dx + fy * dy + fz * dz) / L;
        if (dot < (gz.minDot ?? 0.50)) out.push({kind: 'PROP_GAZE', key: cc.key, f: fr, msg: `${gz.who} not looking at held prop (dot=${dot.toFixed(2)})`});
      }
    }
  }
}
if (strict && horizonTest && horizonBoxes.length > 0) {
  for (const [ox, oz] of horizonTest) {
    let uncovered = 0;
    for (let deg = 0; deg < 360; deg += 10) {
      const r = deg * Math.PI / 180, dx = Math.sin(r), dz = Math.cos(r);
      let hit = false;
      for (const [x0, x1, z0, z1] of horizonBoxes) {
        let t0 = 0, t1 = 68;
        for (const [a, d, lo, hi] of [[ox, dx, x0, x1], [oz, dz, z0, z1]] as [number, number, number, number][]) {
          if (Math.abs(d) < 1e-9) { if (a < lo || a > hi) { t0 = 1e9; break; } continue; }
          let u = (lo - a) / d, v = (hi - a) / d; if (u > v) [u, v] = [v, u];
          t0 = Math.max(t0, u); t1 = Math.min(t1, v);
        }
        if (t0 <= t1 && t1 >= 4) { hit = true; break; }
      }
      if (!hit) uncovered++;
    }
    if (uncovered > 0) out.push({kind: 'HORIZON_AUDIT', key: 'horizon', f: 0, msg: `${uncovered}/36 rays uncovered from [${ox},${oz}]`});
  }
}

// ---- report ----
const waived = (g: G) => GATE_WAIVERS.some((w) => w.key === g.key && w.kind === g.kind);
const groups = new Map<string, G[]>();
for (const g of out) { const k = `${g.kind} ${g.key}`; if (!groups.has(k)) groups.set(k, []); groups.get(k)!.push(g); }
let hard = 0, soft = 0, wv = 0;
const lines: string[] = [];
for (const [k, l] of groups) {
  const g = l[0], isHard = HARD.includes(g.kind), w = isHard && waived(g);
  if (isHard && !w) hard += l.length; else if (w) wv += l.length; else soft += l.length;
  lines.push(`${isHard ? (w ? 'WAIVED' : 'FAIL  ') : 'warn  '} ${k.padEnd(22)} x${String(l.length).padStart(3)}  f${l[0].f}-${l[l.length - 1].f}  ${g.msg}`);
}
lines.sort();
console.log(lines.join('\n'));
console.log(`\nGATES: ${hard === 0 ? 'PASS' : 'FAIL'}  hard=${hard}  waived=${wv}  warnings=${soft}`);
process.exit(hard === 0 ? 0 : 1);
