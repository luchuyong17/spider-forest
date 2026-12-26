/** 第二章的畫面：房子、鐘樓、藍圖箱。只讀 World 和 Heist 的資料來畫，不改規則。 */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { boxGeo } from './car';
import { config as C } from './config';
import { dimming, lit } from './light';
import { surf } from './style';
import type { Tex } from './textures';
import type { Sim } from './sim';
import { baysOf, onWall } from './house';
import type { LampPost, Searchlight } from './lamp';
import { ground, type House, type World } from './world';

type Put = (geo: T.BufferGeometry, mat: T.Material, list: { x: number; y: number; z: number; ry: number; s: [number, number, number]; c?: number }[], shadow?: boolean) => void;
const ROOFS = [0x8a3324, 0x2f6a5c, 0x5a5f70], CYAN = 0x7ff6ff, HOT = 0xff5a24, GOLD = 0xffc34d;
const COL = new T.Color();
/** 地上光圈的格子：幾圈、一圈幾格 */
const POOL = { rings: 7, n: 36 };
const merge = (l: T.BufferGeometry[]) => mergeGeometries(l.map(g => g.index ? g.toNonIndexed() : g))!;
const box = (w: number, h: number, d: number, x: number, y: number, z: number, density = 0.5) => boxGeo(w, h, d, density).translate(x, y, z);
/** 一片斜屋頂和上面一條條的瓦脊。run：斜面往下多長；屋簷末端微微翹起來 */
function slope(w: number, run: number, rise: number, side: number) {
  const len = Math.hypot(run, rise), a = Math.atan2(rise, run), l = [boxGeo(w, 0.22, len, 0.6).translate(0, 0, len / 2)]; for (let i = 0, n = Math.round(w / 0.85); i <= n; i++) l.push(boxGeo(0.16, 0.16, len, 0.6).translate(-w / 2 + w * i / n, 0.17, len / 2));
  l.push(boxGeo(w + 0.2, 0.2, 0.9, 0.6).rotateX(-a * 0.8).translate(0, 0.12, len + 0.3)); // 翹起來的屋簷
  return l.map(g => g.rotateX(a).rotateY(side > 0 ? 0 : Math.PI));
}

/** 蓋房子。每棟分成牆、木架、屋頂、亮著的窗四種材質；屋頂只有擋到車子旁邊時才讓開。回傳燈籠的位置，讓光源輪流分給最近的 */
export function buildTown(world: World, tex: Tex, put: Put, glow: (color: number, size: number) => T.Sprite, land: T.Group) {
  const lamps: { x: number; y: number; z: number }[] = []; if (!world.houses?.length) return lamps;
  const wallM = lit(surf(tex.brick), { keep: 2.4, near: true }), woodM = lit(surf(tex.wood), { keep: 2.4, near: true }), roofM = lit(surf(tex.wood), { leaf: true, near: true }), glowM = dimming(new T.MeshBasicMaterial({ color: new T.Color(1.5, 1.5, 1.5) }));
  roofM.color.setScalar(2.4); // 木紋貼圖偏暗，屋瓦從正上方看會黑成一片
  const house = (b: House, n: number) => {
    const h = b.h, y = ground(b.x, b.z) - 0.1, at = { x: b.x, y, z: b.z, ry: 0, s: [1, 1, 1] as [number, number, number] }, walls: T.BufferGeometry[] = [], wood: T.BufferGeometry[] = [], lit1: T.BufferGeometry[] = [], red: T.BufferGeometry[] = [], roof: T.BufferGeometry[] = [];
    for (const c of b.cells) walls.push(box(c.w, 1.7, c.d, c.x - b.x, -0.4, c.z - b.z)); // 每一格的地基
    // 外牆：每一段都是同一套零件，柱子、橫樑、窗或門。先當作面向 +z 做好，再轉到該去的方向
    b.walls.forEach((w, k) => {
      const turn = Math.atan2(w.nx, w.nz), to = <G extends T.BufferGeometry>(g: G) => g.rotateY(turn).translate(w.x - b.x, 0, w.z - b.z) as G, bays = baysOf(w), side = w.nx !== 0, l = side && w.l ? 0.4 : 0, r = side && w.r ? 0.4 : 0, L = w.len;
      walls.push(to(box(L - l - r, h - 0.4, 0.4, (l - r) / 2, h / 2 + 0.2, -0.2)), to(box(L + (w.l && !side ? 0.25 : 0) + (w.r && !side ? 0.25 : 0), 1.7, 0.5, ((w.r && !side ? 0.25 : 0) - (w.l && !side ? 0.25 : 0)) / 2, -0.4, 0)));
      for (let i = 0; i <= bays; i++) if (i < bays || !w.more) wood.push(to(box(0.34, h, 0.3, -L / 2 + L * i / bays, h / 2 + 0.1, side ? 0.01 : 0))); wood.push(to(box(L + 0.3, 0.32, 0.34, 0, side ? h - 0.01 : h, 0)), to(box(L, 0.2, 0.26, 0, 1.25, 0)));
      for (let i = 0; i < bays; i++) {
        const x = -L / 2 + L * (i + 0.5) / bays; if (b.doors.some(d => d.wall === k && d.bay === i)) {
          wood.push(to(box(1.7, 2.5, 0.2, x, 1.65, 0.05, 0.8))); for (const o of [-1.25, 1.25]) { red.push(to(new T.SphereGeometry(0.36, 12, 8).scale(1, 0.85, 1).translate(x + o, 2.75, 0.75))); wood.push(to(box(0.08, 0.08, 0.8, x + o, 3.2, 0.4))); }
          const p = onWall(w, i, 0.9), g = glow(0xff6a34, 3.6); g.position.set(p.x, y + 2.75, p.z); land.add(g); lamps.push({ x: p.x, y: y + 2.75, z: p.z }); continue;
        }
        if ((i * 7 + n * 3 + k * 5) % 3 === 0) continue; lit1.push(to(box(1.2, 0.95, 0.12, x, 2.1, 0.04))); wood.push(to(box(0.1, 0.95, 0.16, x, 2.1, 0.07)), to(box(1.2, 0.1, 0.16, x, 2.1, 0.07)));
      }
    });
    // 屋頂：每段屋脊兩片斜面。接到別的屋頂的那一頭停在對方的屋脊下面，自然會接出一條溝
    for (const r of b.ridges) {
      const run = r.half + 0.75, rise = (r.half - 0.25) * 0.55 + 0.4, a = r.a ? 1 : 0, c = r.b ? 1 : 0, w = r.len + a + c, mid = (c - a) / 2, up = h + rise + 0.05 - rise / run * 0.2, to = (g: T.BufferGeometry) => g.rotateY(r.turn).translate(r.x - b.x, 0, r.z - b.z);
      for (const s of [1, -1]) for (const g of slope(w, run, rise, s)) roof.push(to(g.translate(mid, up, 0))); roof.push(to(box(w + (a + c) * 0.15, 0.42, 0.5, mid, up + 0.12, 0)));
      for (const [on, x] of [[r.a, -1], [r.b, 1]] as const) if (on) { const e = x * (r.len / 2 + 0.98), q = x * (r.len / 2 - 0.05), z = r.half - 0.05, top = h + rise * z / run, g = new T.BufferGeometry(); roof.push(to(box(0.5, 0.7, 0.6, e, up + 0.4, 0))); g.setAttribute('position', new T.Float32BufferAttribute([q, h, -z, q, h, z, q, top, 0, q, h, z, q, h, -z, q, top, 0], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 1, 1, 0, 0, 2, 0, 1, 1], 2)); g.computeVertexNormals(); roof.push(to(g)); }
    }
    put(merge(walls), wallM, [{ ...at, c: 0xc8bca8 }]); put(merge(wood), woodM, [{ ...at, c: 0x9a7a62 }]); put(merge(roof), roofM, [{ ...at, c: ROOFS[b.roof] }]); if (lit1.length) put(merge(lit1), glowM, [{ ...at, c: 0xffb04a }], false); if (red.length) put(merge(red), glowM, [{ ...at, c: 0xff4a22 }], false);
  };
  world.houses.forEach(house); return lamps;
}

/** 藍圖箱和鐘樓。箱子的光：青色可以拆，紅色是被鎖住或封印還亮著 */
export class HeistView {
  root = new T.Group(); private chest = new T.Group(); private strips = new T.MeshBasicMaterial({ color: CYAN }); private ticks: T.Mesh[] = []; private meter = new T.Group(); private loud: T.Mesh; private wave: T.Mesh; private beam: T.Mesh; private halo: T.Sprite; private towers: TowerView[] = []; private ping = 9; private jolt = 0; private table = new T.Group(); lamps: { x: number; y: number; z: number }[] = [];
  constructor(world: World, tex: Tex, glow: (color: number, size: number) => T.Sprite) {
    const p = world.prize!, y = ground(p.x, p.z), stone = lit(surf(tex.brick)), wood = lit(surf(tex.wood)), metal = lit(surf(tex.metal)), mesh = (g: T.BufferGeometry, m: T.Material, to: T.Object3D) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
    const add = (c: number, o: number) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, fog: false });
    // 石台
    mesh(new T.CylinderGeometry(1.75, 2, 0.9, 8).translate(0, 0, 0), stone, this.table); mesh(new T.CylinderGeometry(1.25, 1.4, 0.5, 8).translate(0, 0.6, 0), stone, this.table); this.table.position.set(p.x, y, p.z); this.root.add(this.table);
    // 箱子：木箱、鐵角、封印的光條，上面露出捲起來的藍圖
    mesh(boxGeo(1.7, 0.95, 1.15, 0.7).translate(0, 0.5, 0), wood, this.chest); for (const x of [-0.72, 0.72]) mesh(boxGeo(0.2, 1.03, 1.23, 0.7).translate(x, 0.5, 0), metal, this.chest); for (const z of [-0.3, 0.05, 0.4]) mesh(new T.CylinderGeometry(0.14, 0.14, 1.5, 10).rotateZ(Math.PI / 2).translate(0, 1.1, z - 0.05), new T.MeshLambertMaterial({ color: 0xe8dcb8 }), this.chest);
    for (const g of [boxGeo(1.1, 0.12, 1.21, 1).translate(0, 0.55, 0), boxGeo(0.3, 0.42, 1.24, 1).translate(0, 0.55, 0)]) mesh(g, this.strips, this.chest).castShadow = false; this.halo = glow(CYAN, 5); this.halo.position.y = 0.8; this.chest.add(this.halo); this.root.add(this.chest);
    this.beam = new T.Mesh(new T.PlaneGeometry(3.4, 26).translate(0, 13, 0), new T.MeshBasicMaterial({ map: tex.shaft, color: CYAN, transparent: true, opacity: 0.4, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.AdditiveBlending, fog: false })); this.root.add(this.beam);
    // 拆到哪了：圍著箱子的一圈刻度；聲音傳多遠：地上的圈
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, o = new T.Mesh(new T.BoxGeometry(0.42, 0.1, 0.3), add(0xffffff, 0.9)); o.position.set(Math.sin(a) * 2.9, 0, -Math.cos(a) * 2.9); o.rotation.y = -a; o.renderOrder = 7; this.meter.add(o); this.ticks.push(o); } this.root.add(this.meter);
    const ring = (o: number) => { const m = new T.Mesh(new T.RingGeometry(0.975, 1, 96).rotateX(-Math.PI / 2), add(0xffffff, o)); m.renderOrder = 6; this.root.add(m); return m; }; this.loud = ring(0.8); this.wave = ring(0.9);
    this.towers = world.lamps.map(p => new TowerView(p, tex, glow)); this.root.add(...this.towers.map(t => t.root));
  }
  /** 規則發生的事：敲鐘、敲箱子、封印閃一下 */
  hear(t: string) { if (t === 'bell') for (const o of this.towers) o.swing = 1; if (t === 'pulse') this.ping = 0; if (t === 'knock') this.jolt = 1; }
  /** car：車身中心的高度和傾斜，箱子掛在車尾 */
  update(sim: Sim, dt: number, time: number, title: boolean, face: (x: number, z: number) => number, car: T.Object3D, shine: (x: number, y: number, z: number, c: number, p: number) => void) {
    const J = sim.heist; if (!J) return; const y = ground(J.x, J.z), set = J.state === 'set', on = J.state === 'car', hot = (set && J.locked) || (on && (J.heat > 0 || !J.bell)), col = hot && !(on && !J.bell) ? HOT : on && J.bell ? GOLD : CYAN, flash = on && J.heat > 0 ? 0.55 + 0.45 * Math.sin(time * 9) : 1;
    this.jolt = Math.max(0, this.jolt - dt * 5); this.ping += dt;
    this.chest.visible = J.state !== 'home' && !(on && title); if (on) { car.updateWorldMatrix(true, false); this.chest.position.set(0, 2.05, 3).applyMatrix4(car.matrixWorld); this.chest.quaternion.setFromRotationMatrix(car.matrixWorld); this.chest.scale.setScalar(0.85); } else { this.chest.position.set(J.x + Math.sin(time * 60) * 0.06 * this.jolt, y + (set ? 0.84 : 0.1), J.z); this.chest.rotation.set(0, set ? 0 : 0.6, set ? 0 : 0.12); this.chest.scale.setScalar(1); }
    this.strips.color.setHex(col).multiplyScalar(0.35 + 1.1 * flash); this.halo.material.color.setHex(col); this.halo.material.opacity = 0.75 * flash; if (J.state !== 'home' && !title) shine(this.chest.position.x, this.chest.position.y + 1.4, this.chest.position.z, col, 26 * flash);
    this.beam.visible = !on && J.state !== 'home' && !title; this.beam.position.set(J.x, y, J.z); this.beam.rotation.y = face(J.x, J.z); (this.beam.material as T.MeshBasicMaterial).color.setHex(col);
    this.meter.visible = set && !title && (J.near || J.done > 0); this.meter.position.set(J.x, y + 0.55, J.z); const lit1 = J.done * this.ticks.length; this.ticks.forEach((o, i) => { const m = o.material as T.MeshBasicMaterial, k = i < lit1; m.color.setHex(J.locked ? HOT : k ? CYAN : 0xffffff); m.opacity = k ? J.working ? 1 : 0.7 : 0.14; });
    const L = this.loud, lm = L.material as T.MeshBasicMaterial; L.visible = set && J.working && !title; L.position.set(J.x, y + 0.6, J.z); L.scale.setScalar(J.loud); lm.color.set(0xffffff).lerp(COL.setHex(HOT), J.rough); lm.opacity = 0.35 + 0.45 * this.jolt;
    const k = this.ping / 1.4; this.wave.visible = k < 1 && on && !title; this.wave.position.set(J.x, y + 0.8, J.z); this.wave.scale.setScalar(2 + k * C.heist.hum); const wm = this.wave.material as T.MeshBasicMaterial; wm.color.setHex(HOT); wm.opacity = 0.9 * (1 - Math.min(1, k));
    this.towers.forEach((t, i) => t.update(sim.lamps[i], title, dt, time, shine)); for (const l of this.lamps) shine(l.x, l.y, l.z, 0xff7a3a, 16);
  }
}

/** 一座鐘樓：木塔、鐘、塔頂的聚光燈 */
class TowerView {
  root = new T.Group(); swing = 0; private bell = new T.Group(); private light = new T.Group(); private rays: T.Mesh[] = []; private pool: T.Mesh; private eye: T.Sprite;
  constructor(b: LampPost, tex: Tex, glow: (color: number, size: number) => T.Sprite) {
    const by = ground(b.x, b.z), wood = lit(surf(tex.wood)), metal = lit(surf(tex.metal)), mesh = (g: T.BufferGeometry, m: T.Material, to: T.Object3D) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; to.add(o); return o; }, tower = new T.Group(); tower.position.set(b.x, by, b.z); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) mesh(boxGeo(0.28, 10.4, 0.28, 0.6).translate(x, 5, z), wood, tower); for (const h of [1.6, 4, 6.4, 8.4]) for (const s of [-1, 1]) { mesh(boxGeo(2.2, 0.2, 0.2, 0.6).translate(0, h, s), wood, tower); mesh(boxGeo(0.2, 0.2, 2.2, 0.6).translate(s, h, 0), wood, tower); }
    const cap = lit(surf(tex.wood, { color: ROOFS[0] })); mesh(new T.ConeGeometry(2.3, 1.5, 4, 1).rotateY(Math.PI / 4).translate(0, 10.9, 0), cap, tower); mesh(new T.CylinderGeometry(0.32, 0.72, 1.1, 14).translate(0, -0.75, 0), lit(surf(tex.metal, { color: 0xffc860 })), this.bell); mesh(new T.SphereGeometry(0.16, 8, 6).translate(0, -1.35, 0), metal, this.bell); this.bell.position.y = 10; tower.add(this.bell); this.root.add(tower);
    // 塔頂的聚光燈：桿子、燈罩、亮面。整組轉向光圈
    const H = C.lamp.height, white = new T.MeshBasicMaterial({ color: new T.Color(1.6, 1.62, 1.7), fog: false }); mesh(new T.CylinderGeometry(0.16, 0.2, H - 11, 8).translate(0, (H + 11) / 2, 0), metal, tower);
    mesh(new T.CylinderGeometry(0.75, 0.42, 1.2, 14).rotateX(Math.PI / 2), metal, this.light); mesh(new T.CircleGeometry(0.62, 20).translate(0, 0, 0.62), white, this.light).castShadow = false; this.eye = glow(0xf4f6ff, 6); this.eye.position.z = 0.9; this.light.add(this.eye); this.light.position.set(b.x, by + H, b.z); this.root.add(this.light);
    // 光束，和小魔法師照車的白光同一種畫法；地上的光圈一塊一塊算有沒有被擋住，影子才會落在對的地方
    const cone = new T.CylinderGeometry(1, 0.09, 1, 28, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2), q = cone.attributes.position, l: number[] = []; for (let i = 0; i < q.count; i++) { const k = 1 - 0.75 * q.getZ(i); l.push(k, k, k); } cone.setAttribute('color', new T.Float32BufferAttribute(l, 3));
    for (const o of [0.13, 0.1]) { const m = new T.Mesh(cone, new T.MeshBasicMaterial({ color: 0xf4f6ff, vertexColors: true, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending, fog: false })); m.frustumCulled = false; this.rays.push(m); this.root.add(m); }
    const g = new T.BufferGeometry(), ix: number[] = []; for (let r = 0; r < POOL.rings; r++) for (let i = 0; i < POOL.n; i++) { const a = r * POOL.n + i, c = r * POOL.n + (i + 1) % POOL.n; ix.push(a, a + POOL.n, c, c, a + POOL.n, c + POOL.n); } const size = (POOL.rings + 1) * POOL.n * 3; g.setAttribute('position', new T.BufferAttribute(new Float32Array(size), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(size), 3)); g.setIndex(ix);
    this.pool = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xf4f6ff, vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.AdditiveBlending, fog: false })); this.pool.frustumCulled = false; this.root.add(this.pool);
  }
  /** 塔上的燈照到哪裡 */
  update(L: Searchlight | undefined, title: boolean, dt: number, time: number, shine: (x: number, y: number, z: number, c: number, p: number) => void) {
    this.swing = Math.max(0, this.swing - dt / 9); this.bell.rotation.z = Math.sin(time * 6.5) * 0.75 * Math.min(1, this.swing * 2); for (const o of [...this.rays, this.pool]) o.visible = !!L && !title; if (!L) return; const S = L.spot, R = C.lamp.radius, from = this.light.position, y = ground(S.x, S.z); this.light.lookAt(S.x, y, S.z); if (title) return;
    const among = L.near(S.x, S.z, R), cut = L.reach(S.x, S.z, 0.3, among), far = Math.hypot(S.x - from.x, y - from.y, S.z - from.z) * cut, hot = 0.75 + 0.5 * L.lit;
    this.rays.forEach((m, i) => { const w = R * cut * (i ? 0.6 : 0.95); m.position.copy(from); m.lookAt(S.x, y, S.z); m.scale.set(w, w, far); });
    const p = this.pool.geometry.attributes.position, c = this.pool.geometry.attributes.color; for (let r = 0; r <= POOL.rings; r++) for (let i = 0; i < POOL.n; i++) { const a = i / POOL.n * Math.PI * 2, d = R * r / POOL.rings, x = S.x + Math.sin(a) * d, z = S.z + Math.cos(a) * d, k = L.reach(x, z, 0.3, among) < 1 ? 0 : hot * (r === POOL.rings ? 0 : 0.2 - 0.04 * r / POOL.rings), n = r * POOL.n + i; p.setXYZ(n, x, ground(x, z) + 0.35, z); c.setXYZ(n, k, k, k); } p.needsUpdate = c.needsUpdate = true;
    if (cut === 1) shine(S.x, y + 4, S.z, 0xf4f6ff, 38);
  }
}
