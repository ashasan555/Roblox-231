#!/usr/bin/env python3
"""Generate engine/chars/facepack.ts from the professional face pack catalog.
100% free local asset pack (eyes/mouths/decals PNGs + catalog.json)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CAT = ROOT / "public/pro-pack/faces/catalog.json"
HD_CAT = ROOT / "public/pro-pack/hd/catalog.json"
OUT = ROOT / "src/engine/chars/facepack.ts"
cat = json.loads(CAT.read_text())
hd_raw = json.loads(HD_CAT.read_text()) if HD_CAT.exists() else {}
hd_map = {k: v["file"] for k, v in hd_raw.items()}
CORE_HD = [k for k in [
    "absolutely_shocked", "adoration", "aghast", "angry_zombie", "anguished", "anime_surprise",
    "awkward", "awkward_eyeroll", "awkward_grin", "big_sad_eyes", "blinky", "cheerful_grin",
    "chill", "classic_scared_noob", "crazy_happy", "crimson_evil_eye", "crying", "cute_kitty",
    "evil_skeptic", "fearless", "frightful", "friendly_grin", "friendly_smile", "friendly_trusting_smile",
    "happy_arc", "happy_d_face", "happy_wink", "joyful_smile", "joyous_surprise", "know_it_all_grin",
    "laughing_fun_face", "nervous", "oh_deer", "overjoyed_smile", "roblox_madness_face",
    "sad", "sad_clown", "sad_d", "scarecrow", "shocked", "side_glare", "smug", "stare",
    "super_crazy_face", "super_happy_joy", "super_super_happy_face", "surprise", "surprise_2",
    "suspicious", "sweat_it_out", "thinking", "tired_face", "toothy_grin", "true_love_smile",
    "uh_oh", "unimpressed", "winning_smile", "xtreme_happy", "zomg",
] if k in hd_map]

IDENTITIES = {
  "classic": {"calm":"Normal+Normal","happy":"Happy+HappyOpened","happy_big":"DefaultHappyFaceEyes+happyyellingteeth","smug":"RaisedEyebrow+smirk","sad":"sadsquint+Sad",
    "angry":"AngryEyes+angryteeth","angry_big":"AngryEyes+yellteeth","shock":"Scared+Oooh","shock_big":"Scared+yell","worried":"concerned+SadHalf",
    "love":"Cute2+kiss+Blush","crazy":"crazyiv+derp","sleep":"ClosedEyes+Normal"},
  "wide": {"calm":"Normal2+Normal2","happy":"Happy2+HappyOpened2","happy_big":"DefaultHappyFaceEyes+happyyellingteeth","smug":"wink_right+smirk","sad":"worried_sad+Sad2",
    "angry":"Grumpy+gr","angry_big":"AngryEyes+yell","shock":"Scared+Oooh","shock_big":"Scared+yellingsad","worried":"stressed+SadHalf2",
    "love":"Cute2+craving","crazy":"twitchiv+munching","sleep":"ClosedEyes+Normal2"},
  "sleepy": {"calm":"Tired+neutral","happy":"originaltired+happyclosed","happy_big":"DefaultHappyFaceEyes+happyyelling","smug":"nonchalant+smirk","sad":"tired+sadclosed",
    "angry":"AngrySquint+teeth","angry_big":"AngrySquintBetter+yellteeth","shock":"Scared+o","shock_big":"Scared+yell","worried":"stressed+SadHalf",
    "love":"Cute1+kiss","crazy":"twitch+confusedmouth","sleep":"ClosedEyes+neutral"},
  "sharp": {"calm":"blockysideeye+smirk","happy":"RaisedEyebrow+happyteethmouth","happy_big":"Excited+yellhappyteeth","smug":"nonchalant+smirk","sad":"sadsquint+smirksad",
    "angry":"evil+agressivef","angry_big":"AngryEyesBEST+yellteeth","shock":"ScaredSquint+Oooh","shock_big":"ScaredSquint+yell","worried":"focusedsquintscared+SadHalf",
    "love":"wink_right+smirk","crazy":"devestoahhiv+derp","sleep":"HardBlink+neutral"},
  "cute": {"calm":"Cute1+cutemouth","happy":"Cute2+cutermouth+Blush","happy_big":"Excited+happyyelling","smug":"wink_left+smirk","sad":"Cute1iv+cutermouthsad",
    "angry":"AngryEyesiv+agressivef","angry_big":"AngryEyesiv+yell","shock":"Scared+Oooh2","shock_big":"Scared+yellingsad","worried":"Cute1iv+cutermouthsad",
    "love":"Cute2+kiss+Blush","crazy":"crazyiv+derpiv","sleep":"ClosedEyes+Normal"},
  "brow": {"calm":"Normaleyebrow+HappyHalf","happy":"happyeyebrow+HappyOpened","happy_big":"happyeyebrow+happyyellingteeth","smug":"RaisedEyebrow+smirk","sad":"eyebrowconfused+sadclosed",
    "angry":"AngryEyesBEST+angryteeth","angry_big":"AngryEyesBEST+yellteeth","shock":"eyebrowscared+Oooh","shock_big":"eyebrowscared+yell","worried":"eyebrowconfusedraised+SadHalf",
    "love":"Cute1+cutermouth+Blush","crazy":"devestoahh+derp","sleep":"Blinkeyebrow+neutral"},
}

J = lambda x: json.dumps(x, ensure_ascii=False)
src = f'''// AUTO-GENERATED from public/pro-pack/faces/catalog.json by engine/tools/gen_facepack.py
// Professional face pack: 90 eyes + 84 mouths + 7 decals + talk visemes, matched into identities.
// All PNGs are transparent grayscale-ink overlays (420x420 / 1000x1000) composited onto the Roblox head.
import {{staticFile}} from 'remotion';
import {{preloadImage}} from '../core/preload';

export const EYES: Record<string, {{file: string; mood: string; blink: string}}> = {J(cat["eyes"])};
export const MOUTHS: Record<string, {{file: string; mood: string}}> = {J(cat["mouths"])};
export const DECALS: Record<string, {{file: string}}> = {J(cat["decals"])};
export const TALK: Record<string, string[]> = {J(cat["talk"])};
export const HD_FACES: Record<string, string> = {J(hd_map)};
export const CORE_HD: string[] = {J(CORE_HD)};
export type FaceIdentity = {J(list(IDENTITIES))}[number];
export type FaceEmotion = keyof typeof IDENTITIES["classic"];
export const IDENTITIES: Record<FaceIdentity, Record<FaceEmotion, string>> = {J(IDENTITIES)};

const PAIR_OK: Record<string, string[]> = {{
  calm: ['calm','happy','smug','scared','sad','crazy'],
  happy: ['happy','love','cute','calm','smug'],
  sad: ['sad','scared','calm'],
  angry: ['angry','calm','sad','smug','happy'],
  scared: ['scared','sad','angry','calm','happy'],
  smug: ['smug','happy','calm','angry','love','scared'],
  tired: ['calm','sad','happy','crazy','smug','scared','angry','love'],
  cute: ['cute','happy','love','sad'],
  confused: ['calm','crazy','scared','smug','sad','happy','angry'],
  crazy: ['crazy','happy','angry','scared'],
  dead: ['crazy','scared','calm','sad'],
}};

export type FacePair = {{eyes: string; mouth: string; decal?: string; mood: string; blink: string}};
/** "Eyes+mouth[+decal]" or an identity+emotion ("classic:shock", "wide:angry_big") -> resolved PNG files. */
export function resolveFace(spec: string): FacePair | null {{
  let s = spec.trim();
  if (s.startsWith('hd:')) {{
    const f = HD_FACES[s.slice(3)];
    if (!f) return null;
    return {{eyes: 'hd/' + f, mouth: '', mood: 'calm', blink: ''}};
  }}
  if (s.includes(':')) {{ const [id, em] = s.split(':'); const pair = IDENTITIES[id as FaceIdentity]?.[em as FaceEmotion]; if (!pair) return null; s = pair; }}
  const [en, mn, dn] = s.split('+').map((x) => x.trim());
  const E = EYES[en]; if (!E) return null;
  let mouth = MOUTHS[mn];
  if (!mouth) {{ const ok = PAIR_OK[E.mood]?.[0] ?? 'calm'; const c = Object.entries(MOUTHS).find(([, v]) => v.mood === ok && !/iv$|\\d$/.test(v.file.replace('mouth-',''))); mouth = c?.[1] ?? MOUTHS.Normal; }}
  return {{eyes: E.file, mouth: mouth.file, decal: dn ? DECALS[dn]?.file : undefined, mood: mouth.mood, blink: E.blink}};
}}
export function talkMouths(spec: string): string[] {{
  const p = resolveFace(spec); if (!p) return TALK.calm;
  const k = ({{love:'happy',cute:'happy',smug:'happy',crazy:'calm',tired:'calm',dead:'scared'}} as Record<string,string>)[p.mood] ?? p.mood;
  return TALK[k] ?? TALK.calm;
}}

// ---------- preload every PNG before the first frame ----------
export const FACE_IMAGES = new Map<string, HTMLImageElement>();
let started = false;
export function preloadHdFaces(slugs: string[]) {{
  if (typeof document === 'undefined') return;
  for (const raw of slugs) {{
    const slug = raw.startsWith('hd:') ? raw.slice(3) : raw;
    const f = HD_FACES[slug];
    if (!f) continue;
    const key = 'hd/' + f;
    if (!FACE_IMAGES.has(key)) FACE_IMAGES.set(key, preloadImage(staticFile('pro-pack/hd/' + f)));
  }}
}}
export function preloadFacePack() {{
  if (started || typeof document === 'undefined') return;
  started = true;
  const files = new Set<string>();
  for (const v of Object.values(EYES)) {{ files.add(v.file); files.add(v.blink); }}
  for (const v of Object.values(MOUTHS)) files.add(v.file);
  for (const v of Object.values(DECALS)) files.add(v.file);
  for (const v of Object.values(TALK)) v.forEach((f) => files.add(f));
  for (const f of files) {{
    const src = staticFile('pro-pack/faces/' + f);
    FACE_IMAGES.set(f, preloadImage(src));
  }}
  preloadHdFaces(CORE_HD);
}}
preloadFacePack();

/** transparent-pixel bounding box of an image, cached on the HTMLImageElement */
type Box = {{x: number; y: number; w: number; h: number}};
const BOX = new WeakMap<HTMLImageElement, Box>();
function inkBox(im: HTMLImageElement): Box {{
  const b = BOX.get(im); if (b) return b;
  const c = document.createElement('canvas'); c.width = im.naturalWidth || 420; c.height = im.naturalHeight || 420;
  const g = c.getContext('2d', {{willReadFrequently: true}})!;
  g.drawImage(im, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {{
    if (d[(y * c.width + x) * 4 + 3] > 12) {{ if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }}
  }}
  const r = x1 > x0 && y1 > y0 ? {{x: x0, y: y0, w: x1 - x0, h: y1 - y0}} : {{x: 0, y: 0, w: c.width, h: c.height}};
  BOX.set(im, r); return r;
}}
/** draw one face-pack PNG so its ink bounding box fits (cx,cy,w,h) on the 512 canvas */
function drawPart(g: CanvasRenderingContext2D, file: string | undefined, cx: number, cy: number, w: number, h: number) {{
  const im = file ? FACE_IMAGES.get(file) : undefined;
  if (!im || !im.complete || !im.naturalWidth) return false;
  const b = inkBox(im);
  const sc = Math.min(w / Math.max(1, b.w), h / Math.max(1, b.h));
  const dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
  const dx = cx - (b.x + b.w / 2) * sc, dy = cy - (b.y + b.h / 2) * sc;
  g.drawImage(im, dx, dy, dw, dh); return true;
}}
/** true once every PNG referenced by a face spec has finished loading (so we never cache an empty face texture). */
export function facePackReady(spec: string): boolean {{
  const s = spec.trim();
  if (s.startsWith('hd:')) {{
    const slug = s.slice(3);
    const f = HD_FACES[slug]; if (!f) return false;
    preloadHdFaces([slug]);
    const im = FACE_IMAGES.get('hd/' + f);
    return !!im && im.complete && im.naturalWidth > 0;
  }}
  const p = resolveFace(spec); if (!p) return false;
  const files = [p.eyes, p.blink, p.mouth, ...talkMouths(spec), ...(p.decal ? [p.decal] : [])];
  return files.every((f) => {{ const im = FACE_IMAGES.get(f); return !!im && im.complete && im.naturalWidth > 0; }});
}}

/** composite pro face pack (or hd:<slug> transparent face) onto the character's 512x512 face canvas. */
export function drawFacePack(g: CanvasRenderingContext2D, spec: string, o: {{closed?: boolean; mouthLevel?: number}} = {{}}) {{
  const s = spec.trim();
  if (s.startsWith('hd:')) {{
    const slug = s.slice(3);
    const f = HD_FACES[slug]; if (!f) return false;
    preloadHdFaces([slug]);
    return drawPart(g, 'hd/' + f, 256, 280, 224, 174);
  }}
  const p = resolveFace(spec); if (!p) return false;
  const eyes = o.closed && p.blink ? p.blink : p.eyes;
  const ok = drawPart(g, eyes, 256, 236, 224, 78);
  let mouthFile = p.mouth;
  if (o.mouthLevel && o.mouthLevel > 0) {{
    const tv = talkMouths(spec); const idx = Math.min(tv.length - 1, o.mouthLevel);
    if (tv[idx]) mouthFile = tv[idx];
  }}
  drawPart(g, mouthFile, 256, 340, o.mouthLevel ? 88 : 76, o.mouthLevel ? 62 : 46);
  if (p.decal) drawPart(g, p.decal, 256, 256, 430, 430);
  return ok;
}}
'''
OUT.write_text(src)
print("wrote", OUT, len(src), "bytes; identities", len(IDENTITIES))
