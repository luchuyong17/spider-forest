/** 魔法師模型：一顆一顆小方塊（voxel）堆出來，重點色依元素換，而且畫得比參考圖更粗。 */
import * as T from 'three';
import { elementInfo, type Element } from './config';
import { lit as lamp } from './light';
import { style } from './style';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { noise, rng } from './world';

/** 小魔法師有五種元素；大巫師用同一套比例，配色是骨白色 */
export type Look = Element | 'hunter';
export const HUNTER = 0xf2e8d2;
const hueOf = (el: Look) => el === 'hunter' ? HUNTER : elementInfo[el].color;
const V = 0.082; // 一顆方塊的邊長
type Grid = Map<string, number>;
const put = (g: Grid, x: number, y: number, z: number, c: number) => g.set(`${x},${y},${z}`, c);
const FACES: [number[], number[][]][] = [
  [[1, 0, 0], [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]]], [[-1, 0, 0], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]],
  [[0, 1, 0], [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]]], [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]],
  [[0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [[0, 0, -1], [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]]],
];
/** 把方塊格子變成網格，只留看得到的面 */
function mesh(g: Grid, seed: number) {
  const pos: number[] = [], col: number[] = [], nor: number[] = [], idx: number[] = [], r = rng(seed), c = new T.Color();
  for (const [key, color] of g) {
    const [x, y, z] = key.split(',').map(Number), k = 0.82 + r() * 0.36;
    for (const [n, q] of FACES) {
      if (g.has(`${x + n[0]},${y + n[1]},${z + n[2]}`)) continue;
      const b = pos.length / 3; c.setHex(color).multiplyScalar(k);
      for (const v of q) { pos.push((x + v[0] - 0.5) * V, (y + v[1]) * V, (z + v[2] - 0.5) * V); col.push(c.r, c.g, c.b); nor.push(...n); } idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
  }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); geo.setIndex(idx); return geo;
}
const NAVY = [0x2a2a38, 0x32323f, 0x3a3a48, 0x242430], WOOD = [0x4a3524, 0x5b4330];
const voxel = lamp(new T.MeshLambertMaterial({ vertexColors: true })), glow = new T.MeshBasicMaterial({ vertexColors: true, color: new T.Color(2.2, 2.2, 2.2) });
const cloth = lamp(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, side: T.DoubleSide, forceSinglePass: true }));
const cache = new Map<string, Record<'body' | 'left' | 'right' | 'eyes' | 'gem', T.BufferGeometry>>();

function parts(el: Look) {
  const hit = cache.get(el + style.real); if (hit) return hit; if (style.real) { const p = realParts(el); cache.set(el + true, p); return p; }
  const r = rng(el.length * 31 + el.charCodeAt(0)), C = hueOf(el), hue = (k: number) => new T.Color(C).multiplyScalar(k).getHex(), main = hue(0.8), deep = hue(0.45), navy = () => NAVY[Math.floor(r() * 4)];
  const body: Grid = new Map(), left: Grid = new Map(), right: Grid = new Map(), eyes: Grid = new Map(), gem: Grid = new Map();
  for (const s of [-1, 1]) for (let y = 0; y < 5; y++) for (let x = 1; x <= 3; x++) for (let z = -2; z <= 1; z++) put(body, s * x, y, z, y === 4 ? 0x6b4a30 : 0x3d2a1e); // 靴子
  const ring = (y: number, w: number, d: number, f: (x: number, z: number, a: number) => number | null) => { for (let x = -Math.ceil(w); x <= w; x++) for (let z = -Math.ceil(d); z <= d; z++) if ((x / (w + 0.4)) ** 2 + (z / (d + 0.4)) ** 2 <= 1) { const c = f(x, z, Math.atan2(z, x)); if (c !== null) put(body, x, y, z, c); } };
  // 長袍：下寬上窄，下緣破破的，粗色帶
  for (let y = 3; y <= 21; y++) { const t = (y - 3) / 18, w = 6.6 - t * 2.6, d = 4.6 - t * 1.6; ring(y, w, d, (x, z, a) => { const tear = 3 + ((Math.sin(a * 7) + Math.sin(a * 13 + 1)) * 0.9 + 1.2); if (y < tear) return null; if (y < tear + 3.2) return y < tear + 1 ? deep : main; if (y === 13 || y === 14) return Math.abs(x) <= 1 && z < 0 ? 0xb8b4a8 : main; if (z < 0 && Math.abs(x) >= 1 && Math.abs(x) <= 2 && z <= -d + 1.6) return main; return navy(); }); }
  // 披風：背後一大片，邊緣和下半部是元素色
  for (let y = 2; y <= 22; y++) { const w = 8.5 - (y - 2) * 0.2, z = Math.round(5.6 - y * 0.12); for (let x = -Math.floor(w); x <= w; x++) { if (y < 3 + Math.abs(Math.sin(x * 1.7)) * 3) continue; const edge = Math.abs(x) > w - 2.2 || y < 8 + Math.sin(x * 2.1) * 2; put(body, x, y, z, edge ? (r() < 0.7 ? main : deep) : navy()); put(body, x, y, z - 1, edge ? main : deep); } }
  for (let y = 20; y <= 24; y++) ring(y, 5.2 - (y - 20) * 0.5, 3.8 - (y - 20) * 0.2, () => y === 21 ? main : navy()); // 圍巾
  for (let y = 25; y <= 28; y++) ring(y, 3, 2.7, () => 0x101016);
  for (const s of [-1, 1]) { put(eyes, s * 2, 26, -4, C); put(eyes, s, 26, -4, C); put(eyes, s * 2, 27, -4, C); }
  // 帽子：寬帽簷、粗帽帶、尖端往旁邊捲
  ring(29, 9, 8, (x, z) => Math.hypot(x, z) > 7.2 ? main : navy()); ring(30, 5.6, 5.2, navy);
  for (let y = 31; y <= 45; y++) { const t = (y - 31) / 14, w = 4.6 * (1 - t) + 0.5, off = Math.round(t * t * t * 5); for (let x = -Math.ceil(w); x <= w; x++) for (let z = -Math.ceil(w); z <= w; z++) if (x * x + z * z <= w * w + 0.6) put(body, x + off, y, z + Math.round(t * 1.5), y <= 33 ? main : navy()); }
  for (let x = 5; x <= 8; x++) put(body, x, 45 - (x - 5), 1, x === 8 ? main : navy());
  // 手臂（肩膀在原點，往下垂）
  const arm = (g: Grid) => { for (let y = -10; y <= 1; y++) { const w = y < -6 ? 2 : 1; for (let x = -w; x <= w; x++) for (let z = -w; z <= w; z++) put(g, x, y, z, y <= -8 ? main : y === -7 ? deep : navy()); } for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) put(g, x, -11, z, 0x15151c); };
  arm(left); arm(right);
  for (let y = -21; y <= 14; y++) { const w = Math.round(Math.sin(y * 0.5) * 0.6); put(right, w, y, -2, WOOD[y & 1]); put(right, w + 1, y, -2, WOOD[(y + 1) & 1]); }
  for (const [x, y] of [[-2, 15], [-2, 16], [3, 15], [3, 16], [-3, 17], [4, 17]]) put(right, x, y, -2, WOOD[0]);
  for (let y = 15; y <= 22; y++) { const w = 2.2 - Math.abs(y - 18.5) * 0.55; for (let x = -2; x <= 3; x++) for (let z = -4; z <= 0; z++) if (Math.abs(x - 0.5) + Math.abs(z + 2) <= w + 0.5) put(gem, x, y, z, r() < 0.35 ? hue(1) | 0x404040 : C); }
  const out = { body: mesh(body, 1), left: mesh(left, 2), right: mesh(right, 3), eyes: mesh(eyes, 4), gem: mesh(gem, 5) }; cache.set(el + false, out); return out;
}
/** 寫實版：同樣的比例和配色，改用平滑曲面做布料、帽子和法杖 */
function realParts(el: Look) {
  const base = new T.Color(hueOf(el)), main = base.clone().offsetHSL(0, 0.15, 0).multiplyScalar(0.36), deep = base.clone().multiplyScalar(0.16), navy = new T.Color(0x20202c), skin = new T.Color(0x0a0a0d), wood = new T.Color(0x4a3422), steel = new T.Color(0x9a958a);
  type Fn = (x: number, y: number, z: number, u: number, v: number) => T.Color; const tone = (g: T.BufferGeometry, f: T.Color | Fn) => { const n = g.index ? g.toNonIndexed() : g, p = n.attributes.position, uv = n.attributes.uv, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = f instanceof T.Color ? f : f(x, y, z, uv.getX(i), uv.getY(i)), k = 0.8 + noise(x * 14 + 40, y * 9 + z * 11 + 40) * 0.4; c.set([q.r * k, q.g * k, q.b * k], i * 3); } n.setAttribute('color', new T.BufferAttribute(c, 3)); for (const a of Object.keys(n.attributes)) if (!['position', 'normal', 'color'].includes(a)) n.deleteAttribute(a); return n; };
  /** 由下往上一圈圈圍起來的布面：f 給出每個角度、高度的半徑與高度 */
  const wrapCloth = (a0: number, a1: number, na: number, nt: number, f: (a: number, t: number) => [number, number, number]) => { const g = new T.PlaneGeometry(1, 1, na, nt), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const a = a0 + (a1 - a0) * uv.getX(i), t = uv.getY(i), [r, y, d] = f(a, t); p.setXYZ(i, Math.sin(a) * r, y, -Math.cos(a) * r * d); } g.computeVertexNormals(); return g; };
  const tear = (a: number) => (noise(Math.sin(a) * 6 + 20, Math.cos(a) * 6 + 20) - 0.3) * 0.34;
  const robe = tone(wrapCloth(0, Math.PI * 2, 72, 26, (a, t) => [(0.6 - 0.3 * t ** 0.8 + (t > 0.55 && t < 0.62 ? -0.02 : 0)) * (1 + (1 - t) * (0.07 * Math.sin(a * 9) + 0.05 * Math.sin(a * 14 + 2))), 0.2 + tear(a) * (1 - t) ** 2 + t * 1.6, 0.75]), (_x, y, z, u, v) => { const front = Math.min(u, 1 - u); return v < 0.05 ? deep : v < 0.2 ? main : v > 0.53 && v < 0.6 ? (front < 0.03 ? steel : main) : front > 0.035 && front < 0.06 && z < 0 ? main : navy; });
  const cape = tone(wrapCloth(0.95, Math.PI * 2 - 0.95, 60, 24, (a, t) => { const back = Math.sin((a - 0.95) / (Math.PI * 2 - 1.9) * Math.PI); return [(0.8 - 0.42 * t) * (1 + (1 - t) * (0.08 * Math.sin(a * 8 + 1) + 0.05 * Math.sin(a * 15))) + back * (1 - t) * 0.14, 0.14 + tear(a + 2) * (1 - t) + t * 1.72, 0.9]; }), (_x, _y, _z, u, v) => { const e = Math.min(u, 1 - u); return e < 0.09 || v < 0.24 + noise(u * 30, 3) * 0.12 ? (v < 0.06 ? deep : main) : navy; });
  const hat = tone(wrapCloth(0, Math.PI * 2, 48, 4, (a, t) => [0.3 + (1 - t) * 0.46, 2.36 + (1 - t) ** 2 * (0.05 * Math.sin(a * 2 + 1) - 0.07), 0.95]), (_x, _y, _z, _u, v) => v < 0.28 ? main : navy);
  const cone = wrapCloth(0, Math.PI * 2, 36, 28, (a, t) => [0.36 * (1 - t) ** 0.9 * (1 + 0.05 * Math.sin(t * 22)) + 0.012, 2.34 + t * 1.3, 1]), cp = cone.attributes.position; for (let i = 0; i < cp.count; i++) { const t = (cp.getY(i) - 2.34) / 1.3; cp.setX(i, cp.getX(i) + t ** 3 * 0.55); cp.setZ(i, cp.getZ(i) + t * t * 0.18); cp.setY(i, cp.getY(i) - Math.max(0, t - 0.7) ** 2 * 3.2); } cone.computeVertexNormals();
  const boots = [-1, 1].map(s => tone(new T.CapsuleGeometry(0.11, 0.22, 4, 10).rotateX(0.15).translate(s * 0.17, 0.2, -0.05), wood)), scarf = [0, 1].map(i => tone(new T.TorusGeometry(0.27 - i * 0.03, 0.1, 10, 28).rotateX(Math.PI / 2 + (i ? 0.14 : -0.1)).translate(0, 1.82 + i * 0.13, 0), i ? navy : main));
  const body = mergeGeometries([robe, cape, hat, tone(cone, (_x, _y, _z, _u, v) => v > 0.03 && v < 0.2 ? main : navy), ...scarf, ...boots, tone(new T.SphereGeometry(0.25, 18, 14).translate(0, 2.18, 0), skin)])!;
  const sleeve = () => mergeGeometries([tone(new T.CylinderGeometry(0.1, 0.21, 0.92, 18, 6, true).translate(0, -0.38, 0), (_x, y) => y < -0.68 ? main : y < -0.62 ? deep : navy), tone(new T.SphereGeometry(0.14, 14, 10).translate(0, 0.06, 0), navy), tone(new T.SphereGeometry(0.085, 12, 10).translate(0, -0.88, 0), skin)])!;
  const pole = new T.CatmullRomCurve3([-1.75, -1, -0.3, 0.4, 0.95, 1.22].map((y, i) => new T.Vector3(Math.sin(i * 1.9) * 0.035, y, -0.16))), claw = (s: number, k: number) => tone(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0, 1.15, -0.16), new T.Vector3(s * 0.2, 1.32, -0.16 + k), new T.Vector3(s * 0.23, 1.55, -0.16 + k), new T.Vector3(s * 0.1, 1.78, -0.16 + k * 0.5)]), 14, 0.028, 7), wood);
  const eye = [-1, 1].map(s => tone(new T.SphereGeometry(0.05, 10, 8).scale(1.3, 0.62, 0.6).translate(s * 0.1, 2.2, -0.24), base)), gem = tone(new T.OctahedronGeometry(0.17, 0).scale(1, 1.75, 1).translate(0.04, 1.56, -0.16), base);
  return { body, left: sleeve(), right: mergeGeometries([sleeve(), tone(new T.TubeGeometry(pole, 40, 0.042, 9), wood), claw(1, 0), claw(-1, 0.02), claw(0.1, 0.18), claw(-0.1, -0.18)])!, eyes: mergeGeometries(eye)!, gem };
}
/** 五角星，兩面都看得到 */
const starGeo = (() => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.15 : 0.36; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }).translate(0, 0, -0.05).rotateX(-0.7); })(), starMat = new T.MeshBasicMaterial({ color: 0xffc21a });
export class MageView {
  root = new T.Group(); private inner = new T.Group(); private left: T.Group; private right: T.Group; gem = new T.Object3D(); halo: T.Sprite; private walk = 0;
  private ghost: T.MeshBasicMaterial; private solid = new Map<T.Mesh, T.Material | T.Material[]>();
  /** seen：正常顯示。sensed：隔著掩體感應到，畫成透過去的輪廓。都不是就只留法杖上的一點微光 */
  reveal(seen: boolean, sensed = false) { for (const [o, m] of this.solid) { o.visible = seen || sensed; o.material = seen ? m : this.ghost; o.renderOrder = seen ? 0 : 5; } }
  /** 暈住時繞著帽子轉的星星 */
  private stars = new T.Group();
  constructor(el: Look, glowTex: T.Texture) {
    const lit = style.real ? cloth : voxel, p = parts(el), m = (g: T.BufferGeometry, mat: T.Material) => { const o = new T.Mesh(g, mat); o.castShadow = mat === lit; o.receiveShadow = mat === lit; return o; };
    this.left = new T.Group(); this.left.position.set(-5.4 * V, 21 * V, 0); this.left.add(m(p.left, lit)); this.right = new T.Group(); this.right.position.set(5.4 * V, 21 * V, 0); this.right.add(m(p.right, lit), m(p.gem, glow));
    this.gem.position.set(0.5 * V, 19 * V, -2 * V); this.right.add(this.gem); this.halo = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: hueOf(el), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); this.gem.add(this.halo);
    this.inner.add(m(p.body, lit), m(p.eyes, glow), this.left, this.right); this.root.add(this.inner);
    this.ghost = new T.MeshBasicMaterial({ color: hueOf(el), transparent: true, opacity: 0.32, depthTest: false, depthWrite: false, blending: T.AdditiveBlending }); this.root.traverse(o => { const m = o as T.Mesh; if (m.isMesh) this.solid.set(m, m.material); });
    for (let i = 0; i < 5; i++) { const s = new T.Mesh(starGeo, starMat), a = i / 5 * Math.PI * 2; s.position.set(Math.cos(a) * 1.3, 0, Math.sin(a) * 1.3); s.scale.setScalar(i % 2 ? 1.15 : 1.5); this.stars.add(s); } this.stars.position.y = 3.3; this.stars.visible = false; this.root.add(this.stars);
  }
  /** left：還要暈幾秒。快醒的時候星星會縮小 */
  daze(left: number, time: number) {
    this.stars.visible = left > 0; if (left <= 0) return; this.stars.scale.setScalar(Math.min(1, 0.25 + left * 1.6)); this.stars.rotation.set(Math.sin(time * 3) * 0.16, time * 4.5, Math.cos(time * 3) * 0.16);
    for (const [i, s] of this.stars.children.entries()) { s.rotation.y = time * 3 + i; s.position.y = Math.sin(time * 7 + i * 2.5) * 0.12; }
  }
  /** charge：0 到 1 的唱咒進度 */
  pose(state: string, charge: number, moving: boolean, time: number, t: number, dt: number) {
    this.walk += moving ? dt * 9 : 0; const sway = moving ? Math.sin(this.walk) * 0.35 : Math.sin(time * 1.6) * 0.05;
    const k = Math.min(1, dt * 10), lift = charge > 0 ? 1.1 + Math.sin(time * 30) * 0.03 * charge : 0;
    this.right.rotation.x += ((charge > 0 ? 0.9 : 0.12) - this.right.rotation.x) * k; this.right.position.y += (21 * V + (charge > 0 ? 0.35 : 0) - this.right.position.y) * k;
    this.left.rotation.x += ((lift ? 1.5 : sway) - this.left.rotation.x) * k; this.left.rotation.z = lift ? -0.4 : -0.12;
    this.inner.position.y = moving ? Math.abs(Math.sin(this.walk)) * 0.08 : 0; this.inner.rotation.z = state === 'stun' ? Math.sin(time * 14) * 0.12 : 0; this.inner.rotation.x = state === 'stun' ? 0.3 : charge > 0 ? 0.08 : 0;
    this.halo.scale.setScalar(1 + charge * 2.6 + Math.sin(time * 5) * 0.12); if (state === 'dead') { const f = Math.min(1, t / 0.7); this.inner.scale.set(1 - f * 0.4, 1 - f, 1 - f * 0.4); this.root.visible = t < 0.7; }
  }
}

/** 大巫師：兩倍多高、飄在空中，頭上有一圈破掉的光環和鹿角，身邊繞著熄滅的燈籠 */
export class HunterView {
  root = new T.Group(); body: MageView; private halo = new T.Group(); private orbit = new T.Group(); private bone: T.MeshBasicMaterial;
  constructor(glowTex: T.Texture) {
    this.body = new MageView('hunter', glowTex); this.body.root.scale.setScalar(2.2); this.root.add(this.body.root);
    const bone = this.bone = new T.MeshBasicMaterial({ color: new T.Color(HUNTER).multiplyScalar(1.5) }), horn = lamp(new T.MeshStandardMaterial({ color: 0xb8a888, roughness: 0.8 })), iron = lamp(new T.MeshStandardMaterial({ color: 0x24242c, roughness: 0.5 })), bar = (to: T.Object3D, m: T.Material, w: number, h: number, d: number, x: number, y: number, z: number, rz = 0) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.z = rz; o.castShadow = m !== bone; to.add(o); return o; };
    // 光環：二十四段缺了幾段
    for (let i = 0; i < 24; i++) { if ([3, 4, 11, 17, 18].includes(i)) continue; const a = i / 24 * Math.PI * 2; bar(this.halo, bone, 0.42, i % 3 ? 0.12 : 0.5, 0.1, Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0, a + Math.PI / 2); } this.halo.position.set(0, 6.1, 1.1); this.halo.rotation.x = -0.35; this.root.add(this.halo);
    // 鹿角：左右對稱，每邊三個分叉
    for (const s of [-1, 1]) for (const [x, y, len, tilt, w] of [[0.9, 5.9, 1.5, 1.05, 0.2], [1.75, 6.75, 1.4, 0.35, 0.16], [1.3, 6.7, 0.9, -0.1, 0.12], [2.35, 7.2, 0.9, 1, 0.11]]) bar(this.root, horn, w, len, w, s * x, y, 0.1, -s * tilt);
    for (let i = 0; i < 6; i++) { const g = new T.Group(), a = i / 6 * Math.PI * 2; bar(g, iron, 0.5, 0.1, 0.5, 0, 0.45, 0); bar(g, iron, 0.5, 0.1, 0.5, 0, -0.35, 0); bar(g, bone, 0.26, 0.5, 0.26, 0, 0.05, 0); g.position.set(Math.cos(a) * 2.6, 2.4 + (i % 2) * 0.9, Math.sin(a) * 2.6); this.orbit.add(g); } this.root.add(this.orbit);
  }
  pose(state: string, charge: number, moving: boolean, time: number, dt: number) {
    this.body.reveal(true); this.body.pose(state === 'stun' ? 'stun' : 'alert', charge, false, time, 0, dt); this.body.root.rotation.x = moving ? 0.16 : 0; this.root.children[0].position.y = 0.9 + Math.sin(time * 1.3) * 0.22;
    this.halo.rotation.z += dt * (state === 'hunt' ? 1.6 : 0.3); this.orbit.rotation.y += dt * (state === 'stun' ? 0.1 : 0.7); this.bone.color.setHex(state === 'hunt' ? 0xff5a32 : HUNTER).multiplyScalar(state === 'stun' ? 0.4 : 1.5);
  }
}
