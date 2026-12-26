/** 蜘蛛車模型：方塊拼成，貼上像素貼圖。做好的升級是一個個可以打開的零件組。 */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ground, type World } from './world';
import type { Upgrade } from './tree';
import { config as C } from './config';
import { wrap, type Sim } from './sim';
import { lit } from './light';
import { boxUV, roundBox, style, surf } from './style';
import type { Tex } from './textures';

type Mat = 'a' | 'b' | 'metal' | 'dark' | 'brass' | 'wood' | 'glass' | 'solar' | 'lamp' | 'warm' | 'cyan' | 'tyre' | 'red' | 'hazard';
const DENSITY = 22 / 64; // 每公尺 22 個像素
let seed = 0;
/** 依實際尺寸展開貼圖的方塊，所以大小零件的像素一樣大 */
export function boxGeo(w: number, h: number, d: number, density = DENSITY) {
  if (style.real) return Math.min(w, h, d) < 0.055 ? boxUVPlain(w, h, d, density) : roundBox(w, h, d, density, (seed += 0.37) % 1);
  const g = new T.BoxGeometry(w, h, d), uv = g.attributes.uv, s = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]], o = (seed += 0.37) % 1;
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * s[f][0] * density + o, uv.getY(k) * s[f][1] * density + o * 0.7); }
  return g;
}
const boxUVPlain = (w: number, h: number, d: number, density: number) => boxUV(new T.BoxGeometry(w, h, d).toNonIndexed(), density);
class Builder {
  parts = new Map<Mat, T.BufferGeometry[]>();
  add(m: Mat, g: T.BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1)));
    this.parts.set(m, [...(this.parts.get(m) ?? []), g.index ? g.toNonIndexed() : g]); return this;
  }
  box(m: Mat, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) { return this.add(m, boxGeo(w, h, d), x, y, z, rx, ry, rz); }
  /** 左右對稱各放一個 */
  pair(m: Mat, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) { return this.box(m, w, h, d, x, y, z, rx, ry, rz).box(m, w, h, d, -x, y, z, rx, -ry, -rz); }
  cyl(m: Mat, r: number, h: number, x: number, y: number, z: number, rx = 0, rz = 0, n = 8, r2 = r) { return this.add(m, new T.CylinderGeometry(r2, r, h, style.real ? Math.max(n, 20) : n), x, y, z, rx, 0, rz); }
  rail(x: number, y: number, z: number, w: number, d: number) { // 甲板欄杆
    for (const s of [-1, 1]) { this.box('metal', 0.05, 0.05, d, x + s * w / 2, y + 0.32, z).box('metal', w, 0.05, 0.05, x, y + 0.32, z + s * d / 2); for (let i = 0; i <= 3; i++) this.box('metal', 0.05, 0.34, 0.05, x + s * w / 2, y + 0.16, z - d / 2 + d * i / 3); } return this;
  }
  /** 面板細節：門、窗、通風口，貼在側面。side 是 1 或 -1 */
  door(side: number, x: number, y: number, z: number) { return this.box('metal', 0.06, 0.95, 0.55, side * x, y, z).box('b', 0.08, 0.82, 0.42, side * x, y, z).box('warm', 0.1, 0.16, 0.24, side * x, y + 0.22, z); }
  window(side: number, x: number, y: number, z: number, w = 0.5) { return this.box('dark', 0.07, 0.4, w + 0.12, side * x, y, z).box('glass', 0.1, 0.27, w, side * x, y, z).box('metal', 0.16, 0.05, w + 0.2, side * (x + 0.05), y + 0.23, z); }
  vent(side: number, x: number, y: number, z: number, w = 0.5) { this.box('dark', 0.06, 0.4, w, side * x, y, z); for (let i = 0; i < 4; i++) this.box('metal', 0.12, 0.04, w, side * x, y - 0.14 + i * 0.1, z, 0, 0, side * 0.5); return this; }
  ladder(x: number, y: number, z: number, h: number, alongZ = false) { for (const s of [-1, 1]) this.box('metal', 0.05, h, 0.05, x + (alongZ ? 0 : s * 0.2), y + h / 2, z + (alongZ ? s * 0.2 : 0)); for (let i = 0.12; i < h; i += 0.24) this.box('metal', alongZ ? 0.05 : 0.4, 0.05, alongZ ? 0.4 : 0.05, x, y + i, z); return this; }
  build(mats: Record<Mat, T.Material>) {
    const g = new T.Group(); for (const [m, list] of this.parts) {
      // 每個零件明暗差一點、下方較暗，遠看才分得出層次
      for (const p of list) { const n = p.attributes.position, c = new Float32Array(n.count * 3), k = 0.86 + ((seed += 0.618) % 1) * 0.28; for (let i = 0; i < n.count; i++) c.fill(k * (0.62 + 0.4 * Math.min(1, Math.max(0, (n.getY(i) + 0.4) / 2.2))), i * 3, i * 3 + 3); p.setAttribute('color', new T.BufferAttribute(c, 3)); }
      const mesh = new T.Mesh(mergeGeometries(list)!, mats[m]); mesh.castShadow = !['lamp', 'cyan', 'warm', 'red'].includes(m); mesh.receiveShadow = true; g.add(mesh);
    } return g;
  }
}
const L1 = 1.6, L2 = 1.95, WHEEL = 0.8, ROWS = [-2.75, -0.95, 0.95, 2.75]; // 大腿、小腿長度，輪子半徑，四排輪子的前後位置
interface Leg { side: number; row: number; hip: T.Vector3; foot: T.Vector3; upper: T.Object3D; lower: T.Object3D; joint: T.Object3D; wheel: T.Object3D; spin: T.Object3D; tube: T.Object3D; rod: T.Object3D }

export class CarView {
  root = new T.Group(); body = new T.Group(); turret = new T.Group(); turret2 = new T.Group(); hammerArm = new T.Group(); hammer = new T.Group(); mods: Partial<Record<Upgrade, T.Group>>; shield: T.Mesh; muzzle = new T.Object3D(); stacks = [new T.Object3D(), new T.Object3D()];
  mats: Record<Mat, T.Material>; legMat: T.MeshLambertMaterial | T.MeshStandardMaterial; private legs: Leg[] = []; private y = 0; private vy = 0; private pitch = 0; private roll = 0; private lastV = 0; private ready = false; private wide = 2.5; private tall = 2; private dish!: T.Object3D; private grid!: T.Object3D;
  constructor(private tex: Tex, public world: World) {
    const lam = (map: T.Texture, o = {}) => lit(surf(map, { vertexColors: true, ...o }), { mud: true }), glow = (c: number, k: number) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) });
    this.mats = { a: lam(tex.liveries[0].a), b: lam(tex.liveries[0].b), metal: lam(tex.metal), dark: lam(tex.dark), brass: lam(tex.brass), wood: lam(tex.wood), glass: lam(tex.glass, { emissive: 0x22343a }), solar: lam(tex.solar, { emissive: 0x0a1428 }), lamp: glow(0xfff3c8, 3), warm: glow(0xffb347, 2), cyan: glow(0x4fd8e6, 1.8), red: glow(0xff3a22, 2.2), tyre: lam(tex.tyre), hazard: lam(tex.hazard) };
    this.legMat = lam(tex.liveries[0].leg); const B = () => new Builder(), M = this.mats, S = [-1, 1], group = (b: Builder) => b.build(M);
    // ---------- 第一層：底盤、車頭、主艙 ----------
    const base = B().box('metal', 1.7, 0.42, 6.6, 0, 0, 0).pair('dark', 0.34, 0.34, 6, 0.92, -0.08, 0).box('dark', 1.2, 0.34, 3.8, 0, -0.34, 0.3).pair('metal', 0.18, 0.18, 6.2, 0.6, -0.42, 0);
    for (const z of ROWS) base.pair('metal', 0.5, 0.52, 0.66, 0.98, 0.04, z).pair('brass', 0.2, 0.3, 0.3, 1.2, 0.04, z);
    // 車頭：斜面裝甲、格柵、四顆大燈、防撞桿
    base.box('a', 2.3, 0.72, 1.7, 0, 0.58, -3.3).box('a', 2.12, 0.3, 1.5, 0, 1.02, -3.2, -0.1).box('a', 2.0, 0.62, 1.15, 0, 1.35, -2.75).box('glass', 1.72, 0.32, 0.1, 0, 1.4, -3.34, 0.22).pair('metal', 0.07, 0.42, 0.14, 0.45, 1.42, -3.36, 0.22).box('a', 2.14, 0.12, 1.35, 0, 1.7, -2.75).box('metal', 1.9, 0.08, 0.16, 0, 1.64, -3.46)
      .box('dark', 1.05, 0.46, 0.1, 0, 0.52, -4.16); for (let i = 0; i < 6; i++) base.box('metal', 0.06, 0.46, 0.06, -0.42 + i * 0.17, 0.52, -4.22);
    base.pair('dark', 0.46, 0.36, 0.12, 0.84, 0.6, -4.16).pair('lamp', 0.17, 0.18, 0.08, 0.95, 0.62, -4.23).pair('lamp', 0.17, 0.18, 0.08, 0.73, 0.62, -4.23).pair('warm', 0.12, 0.08, 0.06, 0.84, 0.36, -4.18)
      .box('metal', 2.6, 0.18, 0.2, 0, 0.12, -4.36).box('metal', 2.1, 0.1, 0.1, 0, 0.86, -4.34).pair('metal', 0.12, 0.86, 0.12, 0.5, 0.45, -4.36).pair('metal', 0.12, 0.8, 0.12, 1.02, 0.45, -4.32).box('hazard', 1.6, 0.16, 0.06, 0, 0.12, -4.48).pair('metal', 0.1, 0.1, 0.4, 0.6, 0.02, -4.5);
    for (const s of S) base.vent(s, 1.16, 0.66, -3.3, 0.6).window(s, 1.02, 1.38, -2.75, 0.55).box('metal', 0.3, 0.06, 0.06, s * 1.2, 1.5, -3.2).box('dark', 0.08, 0.34, 0.22, s * 1.36, 1.44, -3.2);
    // 車頭和主艙之間的蛇腹段
    for (let i = 0; i < 4; i++) base.box(i % 2 ? 'metal' : 'a', i % 2 ? 2.0 : 2.34, i % 2 ? 1.1 : 1.34, 0.2, 0, 0.88, -2.08 + i * 0.2);
    // 主艙：兩側有門、窗、通風口、管線、樓梯
    base.box('b', 2.5, 0.3, 4.9, 0, 0.34, 1.15).box('b', 2.36, 1.5, 4.7, 0, 1.1, 1.15).pair('metal', 0.08, 0.1, 4.9, 1.22, 0.5, 1.15).pair('metal', 0.08, 0.1, 4.9, 1.22, 1.72, 1.15);
    for (const z of [-1.2, 0.35, 1.9, 3.45]) base.pair('metal', 0.1, 1.4, 0.12, 1.21, 1.1, z);
    for (const s of S) base.door(s, 1.2, 1.02, s > 0 ? -0.4 : 1.1).window(s, 1.19, 1.25, s > 0 ? 0.85 : -0.45, 0.6).window(s, 1.19, 1.25, s > 0 ? 1.45 : 2.45, 0.42).vent(s, 1.2, 0.95, 2.95, 0.6).box('a', 0.06, 0.6, 0.9, s * 1.2, 0.92, s > 0 ? 2.35 : 0.25).box('hazard', 0.07, 0.12, 1.2, s * 1.23, 0.58, -0.4).cyl('brass', 0.06, 2.6, s * 1.28, 0.72, 1.9, Math.PI / 2).box('wood', 0.3, 0.4, 0.6, s * 1.4, 0.62, 3.0).box('metal', 0.36, 0.05, 0.8, s * 1.4, 0.4, 3.0);
    // 車尾：備胎、油桶、尾燈、梯子
    base.box('metal', 2.3, 0.14, 0.5, 0, 0.3, 3.75).cyl('tyre', 0.5, 0.3, 0.55, 1.05, 3.68, Math.PI / 2, 0, 12).cyl('metal', 0.22, 0.34, 0.55, 1.05, 3.68, Math.PI / 2, 0, 8).ladder(-0.55, 0.3, 3.58, 1.75).pair('red', 0.16, 0.14, 0.05, 1.04, 0.55, 3.54).pair('b', 0.2, 0.42, 0.3, 0.98, 0.6, 3.82).box('hazard', 2.2, 0.14, 0.05, 0, 0.28, 4.02);
    // ---------- 第二層：甲板、欄杆、太陽能板、上層艙房 ----------
    base.box('metal', 3.0, 0.12, 5.1, 0, 1.92, 1.1).rail(0, 1.98, 1.1, 2.94, 5.04).pair('solar', 1.15, 0.06, 1.35, 1.95, 1.72, 0.1, 0, 0, -0.42).pair('solar', 1.15, 0.06, 1.35, 1.95, 1.72, 1.6, 0, 0, -0.42);
    for (const z of [-0.55, 0.85, 2.25]) base.pair('metal', 1.2, 0.07, 0.07, 1.93, 1.67, z, 0, 0, -0.42).pair('metal', 0.95, 0.05, 0.05, 1.65, 1.38, z, 0, 0, 0.42);
    base.box('a', 1.75, 0.95, 1.7, 0.1, 2.44, 0.35).box('metal', 1.85, 0.08, 1.8, 0.1, 2.06, 0.35).box('dark', 1.5, 0.34, 0.08, 0.1, 2.62, -0.52).box('glass', 1.4, 0.24, 0.1, 0.1, 2.62, -0.54).box('metal', 0.06, 0.3, 0.14, 0.1, 2.62, -0.55).box('hazard', 1.75, 0.1, 0.05, 0.1, 2.2, -0.52);
    for (const s of S) base.box('dark', 0.06, 0.34, 1.2, 0.1 + s * 0.89, 2.62, 0.25).box('glass', 0.08, 0.24, 1.1, 0.1 + s * 0.89, 2.62, 0.25);
    base.box('metal', 2.05, 0.1, 2.0, 0.1, 2.96, 0.35).rail(0.1, 3.0, 0.35, 1.98, 1.94)
      .box('a', 1.1, 0.55, 0.95, 0.15, 3.28, 0.4).box('warm', 0.7, 0.16, 0.04, 0.15, 3.34, -0.09).box('b', 1.3, 0.1, 1.12, 0.15, 3.6, 0.4).box('metal', 0.5, 0.2, 0.4, 0.4, 3.75, 0.6)
      .box('metal', 0.6, 0.45, 0.6, 1.0, 2.2, -0.95).box('wood', 0.5, 0.4, 0.5, -1.1, 2.18, -0.7).box('wood', 0.42, 0.34, 0.6, -1.12, 2.14, 0.1).box('b', 0.3, 0.42, 0.22, 1.2, 2.2, 1.75).box('b', 0.3, 0.42, 0.22, 1.2, 2.2, 2.05).ladder(0.75, 1.95, 1.28, 1.05);
    // 瞭望塔
    base.box('b', 0.95, 1.7, 0.95, -0.72, 2.8, 2.35).box('metal', 1.0, 0.08, 1.0, -0.72, 3.2, 2.35).ladder(-1.22, 1.98, 2.35, 1.7, true).box('metal', 1.4, 0.1, 1.4, -0.72, 3.68, 2.35).rail(-0.72, 3.72, 2.35, 1.34, 1.34).box('b', 0.9, 0.72, 0.9, -0.72, 4.05, 2.35).box('glass', 0.95, 0.26, 0.95, -0.72, 4.16, 2.35).box('a', 1.35, 0.12, 1.35, -0.72, 4.46, 2.35).box('a', 0.8, 0.12, 0.8, -0.72, 4.57, 2.35).box('red', 0.12, 0.14, 0.12, -0.72, 4.7, 2.35).box('dark', 0.05, 1.7, 0.05, -1.2, 5.3, 2.8).box('dark', 0.05, 1.3, 0.05, -0.3, 5.1, 2.85).box('red', 0.09, 0.09, 0.09, -1.2, 6.15, 2.8);
    // 三支煙囪
    [[1.05, 2.75, 1.5], [0.72, 3.05, 1.75], [0.4, 2.75, 1.5]].forEach(([x, z, h]) => base.cyl('metal', 0.2, 0.3, x, 2.1, z).cyl('brass', 0.13, h, x, 2.0 + h / 2, z).cyl('a', 0.17, 0.35, x, 2.35 + h * 0.3, z).cyl('dark', 0.18, 0.22, x, 2.0 + h, z));
    this.stacks[0].position.set(1.05, 3.7, 2.75); this.stacks[1].position.set(0.72, 3.9, 3.05); this.body.add(base.build(M), ...this.stacks);
    // ---------- 砲塔 ----------
    this.turret.add(B().cyl('metal', 0.6, 0.18, 0, 0, 0, 0, 0, 10).box('b', 0.95, 0.44, 1.05, 0, 0.3, 0.1).box('a', 0.8, 0.12, 0.8, 0, 0.56, 0.1).box('dark', 0.7, 0.24, 0.1, 0, 0.32, -0.46).pair('metal', 0.13, 0.13, 1.5, 0.2, 0.32, -1.1).pair('dark', 0.19, 0.19, 0.34, 0.2, 0.32, -1.8).pair('cyan', 0.17, 0.17, 0.2, 0.2, 0.32, -0.75).pair('brass', 0.2, 0.3, 0.5, 0.56, 0.3, 0.15).cyl('metal', 0.14, 0.2, -0.2, 0.68, 0.2).build(M)); this.turret.position.set(0, 1.98, -0.95); this.muzzle.position.set(0, 0.32, -2);
    this.turret2.add(B().cyl('metal', 0.4, 0.14, 0, 0, 0).box('b', 0.56, 0.34, 0.66, 0, 0.23, 0).box('dark', 0.1, 0.1, 1.1, 0, 0.26, -0.75).box('metal', 0.18, 0.18, 0.4, 0, 0.26, -0.4).box('brass', 0.2, 0.26, 0.36, 0.34, 0.2, 0.05).build(M)); this.turret2.position.set(0, 1.78, -2.7); this.turret.add(this.muzzle); this.body.add(this.turret, this.turret2);
    const dish = B().cyl('metal', 0.07, 0.5, 0, 0, 0).cyl('brass', 0.1, 0.18, 0, 0.42, -0.08, 1.0, 0, 9, 0.55).box('red', 0.08, 0.08, 0.08, 0, 0.66, -0.36).build(M); dish.position.set(-0.05, 3.85, 0.45); this.dish = dish; this.body.add(dish);
    // ---------- 做了升級才會裝上的裝備 ----------
    this.hammer.add(B().pair('metal', 0.2, 0.2, 1.3, 0.8, 0, -0.5).pair('brass', 0.12, 0.12, 1.1, 0.8, 0.2, -0.45).box('brass', 2.7, 0.8, 0.6, 0, 0, -1.3).pair('dark', 0.34, 0.94, 0.72, 0.95, 0, -1.3).box('hazard', 2.0, 0.24, 0.66, 0, 0.3, -1.31).box('metal', 2.2, 0.6, 0.18, 0, 0, -1.68).build(M)); this.hammer.position.set(0, 0.2, -4.0); this.hammerArm.add(this.hammer);
    const coil = B().cyl('dark', 0.16, 1.7, 0.95, 2.8, 1.2).cyl('metal', 0.36, 0.25, 0.95, 2.08, 1.2); for (let i = 0; i < 5; i++) coil.cyl('brass', 0.44 - i * 0.05, 0.11, 0.95, 2.4 + i * 0.27, 1.2, 0, 0, 10); coil.box('cyan', 0.32, 0.32, 0.32, 0.95, 3.85, 1.2, 0.6, 0.78, 0);
    const pack = B(); for (let i = 0; i < 3; i++) pack.box('metal', 0.46, 0.5, 0.36, -1.12, 2.24, 0.75 + i * 0.44).box('cyan', 0.48, 0.08, 0.26, -1.12, 2.4, 0.75 + i * 0.44).box('hazard', 0.48, 0.07, 0.37, -1.12, 2.08, 0.75 + i * 0.44); pack.box('brass', 0.08, 0.08, 1.6, -0.9, 2.5, 1.2);
    const radar = B().box('metal', 1.5, 0.06, 0.06, 0, 0.75, 0).box('metal', 1.5, 0.06, 0.06, 0, 0.1, 0).cyl('metal', 0.07, 0.5, 0, -0.1, 0.05).box('cyan', 0.12, 0.12, 0.12, 0, 0.42, -0.25); for (let i = 0; i < 7; i++) radar.box('brass', 0.05, 0.65, 0.05, -0.72 + i * 0.24, 0.42, 0.02); for (let i = 0; i < 2; i++) radar.box('brass', 1.5, 0.04, 0.04, 0, 0.3 + i * 0.22, 0.02); const grid = radar.build(M); grid.position.set(0.5, 4.1, 0.6); this.grid = grid; const radarG = new T.Group(); radarG.add(grid);
    this.mods = {
      hammer: this.hammerArm,
      armor: group(B().pair('a', 0.16, 0.8, 1.5, 1.42, 0.95, -0.1, 0, 0, -0.1).pair('a', 0.16, 0.8, 1.5, 1.42, 0.95, 1.55, 0, 0, -0.1).pair('hazard', 0.18, 0.12, 1.5, 1.46, 0.62, -0.1, 0, 0, -0.1).pair('a', 0.14, 0.8, 1.5, 1.28, 0.72, -3.3, 0, 0.05, -0.12).box('b', 1.9, 0.16, 1.1, 0, 1.24, -3.75, -0.14).pair('brass', 0.1, 0.12, 3.1, 1.5, 1.3, 0.7)),
      coil: group(coil), battery: group(pack), radar: radarG,
    };
    for (const g of Object.values(this.mods)) { g.visible = false; this.body.add(g); }
    this.shield = new T.Mesh(new T.IcosahedronGeometry(4.9, 1), new T.MeshBasicMaterial({ color: 0x8affb8, wireframe: true, transparent: true, opacity: 0.35, depthWrite: false })); this.shield.visible = false; this.root.add(this.shield);
    // ---------- 八條避震腿 ----------
    const plain = (g: T.BufferGeometry) => { const n = g.index ? g.toNonIndexed() : g; n.setAttribute('color', new T.BufferAttribute(new Float32Array(n.attributes.position.count * 3).fill(1), 3)); return n; };
    const drum = new T.CylinderGeometry(WHEEL * 0.94, WHEEL * 0.94, 0.6, style.real ? 32 : 16).rotateZ(Math.PI / 2), uv = drum.attributes.uv; for (let i = 0; i < (style.real ? 66 : 34); i++) uv.setXY(i, uv.getX(i) * 6, uv.getY(i));
    const lugs: T.BufferGeometry[] = []; for (let i = 0; i < 16; i++) for (const s of S) lugs.push(plain(boxGeo(0.3, 0.12, 0.17).translate(s * 0.16, WHEEL * 0.95, 0).rotateX((i + (s > 0 ? 0.5 : 0)) / 16 * Math.PI * 2)));
    const lugG = mergeGeometries(lugs)!, hubG = plain(new T.CylinderGeometry(0.26, 0.34, 0.74, 8).rotateZ(Math.PI / 2)), hubMat = lit(surf(tex.hub), { mud: true }), side = lit(surf(tex.tyre), { mud: true });
    for (let row = 0; row < 4; row++) for (const s of S) {
      const mesh = (g: T.BufferGeometry, m: T.Material | T.Material[]) => { const o = new T.Mesh(Array.isArray(m) ? g : g.attributes.color ? g : plain(g), m); o.castShadow = o.receiveShadow = true; return o; }, part = (m: T.Material, w: number, h: number, d: number, x: number, y: number, z: number) => { const o = mesh(boxGeo(w, h, d), m); o.position.set(x, y, z); return o; };
      const upper = new T.Group(), lower = new T.Group(), joint = new T.Group(), wheel = new T.Group(), spin = new T.Group(), tube = new T.Group(), rod = new T.Group();
      upper.add(part(M.metal, 0.22, 0.22, L1, 0, 0, 0), part(this.legMat, 0.46, 0.4, L1 * 0.62, 0, 0.04, 0.06), part(M.brass, 0.5, 0.1, 0.12, 0, 0.18, -0.3), part(M.dark, 0.08, 0.08, L1 * 0.9, 0.2, 0.24, 0));
      lower.add(part(M.metal, 0.24, 0.24, L2, 0, 0, 0), part(this.legMat, 0.5, 0.42, L2 * 0.4, 0, 0, -L2 * 0.2), part(M.metal, 0.36, 0.34, 0.2, 0, 0, L2 * 0.12), part(M.hazard, 0.52, 0.1, 0.16, 0, 0.18, -L2 * 0.36));
      joint.add(part(M.metal, 0.5, 0.42, 0.42, 0, 0, 0), part(M.brass, 0.6, 0.22, 0.22, 0, 0, 0)); spin.add(mesh(drum, [side, hubMat, hubMat]), mesh(lugG, M.tyre), mesh(hubG, M.metal)); wheel.add(spin);
      // 避震筒：外筒固定長度，內桿跟著伸縮，外面套彈簧圈
      tube.add(part(M.dark, 0.2, 0.2, 0.7, 0, 0, 0.35)); for (let i = 0; i < 4; i++) tube.add(part(M.brass, 0.28, 0.28, 0.06, 0, 0, 0.12 + i * 0.16)); rod.add(part(M.metal, 0.1, 0.1, 1, 0, 0, 0.5));
      this.root.add(upper, lower, joint, wheel, tube, rod); this.legs.push({ side: s, row, hip: new T.Vector3(s * 1.1, 0.08, ROWS[row]), foot: new T.Vector3(), upper, lower, joint, wheel, spin, tube, rod });
    }
    this.root.add(this.body);
  }
  livery(i: number) { const l = this.tex.liveries[i]; (this.mats.a as T.MeshLambertMaterial).map = l.a; (this.mats.b as T.MeshLambertMaterial).map = l.b; this.legMat.map = l.leg; }
  /** 輪子碾過的高度：地面，加上矮石頭或倒木 */
  private footY(x: number, z: number) {
    let y = ground(x, z); for (const o of this.world.obstacles) if (o.kind === 'low' || o.kind === 'log') { const d = Math.hypot(x - o.x, z - o.z), r = o.r + 0.7; if (d < r) y = Math.max(y, ground(o.x, o.z) + o.h * Math.sqrt(1 - (d / r) ** 2)); } return y;
  }
  private v = new T.Vector3(); private w = new T.Vector3(); private k = new T.Vector3(); private q = new T.Vector3();
  update(s: Sim, dt: number) {
    const c = s.car, cos = Math.cos(c.yaw), sin = Math.sin(c.yaw), ease = (r: number) => 1 - Math.exp(-r * dt); let avg = 0, l = 0, r = 0, f = 0, b = 0, high = -99;
    this.wide += ((c.brace ? 3.2 : c.crouch ? 3.05 : 2.65) - this.wide) * ease(9); this.tall += ((c.brace ? 1.15 : c.crouch ? 1.0 - c.disguise * 0.25 : 2.05) - this.tall) * ease(9);
    // 輪子永遠貼著地面滾，高低差全部由腿吸收
    for (const g of this.legs) {
      const lx = g.side * this.wide, lz = ROWS[g.row] * 1.06, x = c.x + lx * cos + lz * sin, z = c.z - lx * sin + lz * cos, y = this.footY(x, z) + WHEEL + c.lift * 0.8;
      g.foot.set(x, this.ready ? g.foot.y + (y - g.foot.y) * ease(28) : y, z); g.spin.rotation.x -= (c.v - c.steer * g.side * 2.2 * Math.min(1, Math.abs(c.v) / 4) - c.twist * g.side * 3) * dt / WHEEL;
      const h = g.foot.y - WHEEL; avg += h / 8; high = Math.max(high, h); if (g.side < 0) l += h / 4; else r += h / 4; if (g.row < 2) f += h / 4; else b += h / 4;
    }
    // 車身掛在彈簧上：會慢半拍、會晃一下才停，而且不會完全跟著坡度傾斜，剩下的由腿補
    const goal = Math.max(avg, high - 0.95) + this.tall + c.lift * 0.2; if (!this.ready) { this.y = goal; this.ready = true; }
    for (let n = 0, h = Math.min(dt, 0.1) / 4; n < 4; n++) { this.vy += ((goal - this.y) * 95 - this.vy * 9) * h; this.y += this.vy * h; } this.y = T.MathUtils.clamp(this.y, goal - 0.55, goal + 0.55);
    const acc = T.MathUtils.clamp((c.v - this.lastV) / Math.max(dt, 0.001) * 0.006, -0.11, 0.11); this.lastV = c.v;
    this.pitch += (Math.atan2(f - b, 3.8) * 0.75 + acc - this.pitch) * ease(6); this.roll += (Math.atan2(r - l, this.wide * 2) * 0.7 + c.steer * c.v * 0.009 - this.roll) * ease(6);
    this.body.position.set(c.x, this.y, c.z); this.body.rotation.set(this.pitch, c.yaw, this.roll, 'YXZ'); this.body.updateMatrixWorld();
    this.turret.rotation.y = this.turret2.rotation.y = Math.max(-C.gun.arc, Math.min(C.gun.arc, wrap(c.aim - c.yaw))); this.shield.position.copy(this.body.position); this.shield.rotation.y += dt; this.shield.visible = false;
    for (const k of ['lamp', 'warm', 'cyan', 'red'] as const) this.mats[k].visible = c.disguise < 0.5; // 迷彩展開時，車上的燈全部關掉
    this.hammerArm.rotation.y = c.swing > 0 ? c.aim - c.yaw : 0; this.hammer.position.z = -4 - (c.swing > 0 ? Math.sin(c.swing / 0.3 * Math.PI) * 2 : 0); this.dish.rotation.y += dt * 1.2; this.grid.rotation.y -= dt * 2;
    for (const m of Object.keys(this.mods) as Upgrade[]) this.mods[m]!.visible = s.modules.has(m);
    // 兩段式反向運動學：已知髖和輪子的位置，算出膝蓋在哪
    for (const g of this.legs) {
      const hip = this.v.copy(g.hip).applyMatrix4(this.body.matrixWorld), reach = L1 + L2 - 0.08, flat = Math.hypot(g.foot.x - hip.x, g.foot.z - hip.z), lowest = hip.y - Math.sqrt(Math.max(0, reach * reach - flat * flat));
      if (g.foot.y < lowest) g.foot.y = lowest; // 腿伸到底了，輪子就懸空
      const d = this.w.copy(g.foot).sub(hip), len = Math.min(d.length(), L1 + L2 - 0.02); d.normalize();
      const a = (L1 * L1 - L2 * L2 + len * len) / (2 * len), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), up = this.k.set(0, 1, 0).addScaledVector(d, -d.y).normalize(), knee = this.q.copy(hip).addScaledVector(d, a).addScaledVector(up, h);
      g.upper.position.copy(hip).lerp(knee, 0.5); g.upper.lookAt(knee); g.lower.position.copy(g.foot).lerp(knee, 0.5); g.lower.lookAt(g.foot); g.lower.scale.z = g.foot.distanceTo(knee) / L2;
      g.joint.position.copy(knee); g.joint.rotation.y = c.yaw; g.wheel.position.copy(g.foot); g.wheel.rotation.y = c.yaw - c.steer * (g.row === 0 ? 0.5 : g.row === 1 ? 0.22 : g.row === 2 ? -0.22 : -0.5);
      // 避震筒接在車身下緣和小腿中段
      const low = this.k.copy(knee).lerp(g.foot, 0.55); hip.y -= 0.15; g.tube.position.copy(hip); g.tube.lookAt(low); g.rod.position.copy(hip); g.rod.lookAt(low); g.rod.scale.z = hip.distanceTo(low);
    }
  }
}
