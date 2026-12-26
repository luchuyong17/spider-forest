/** 第二章的畫面：房子、鐘樓、藍圖箱。只讀 World 和 Heist 的資料來畫，不改規則。 */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { boxGeo } from './car';
import { config as C } from './config';
import { dimming, lit } from './light';
import { surf } from './style';
import type { Tex } from './textures';
import type { Sim } from './sim';
import { ground, type House, type World } from './world';

type Put = (geo: T.BufferGeometry, mat: T.Material, list: { x: number; y: number; z: number; ry: number; s: [number, number, number]; c?: number }[], shadow?: boolean) => void;
const ROOFS = [0x8a3324, 0x2f6a5c, 0x5a5f70], CYAN = 0x7ff6ff, HOT = 0xff5a24, GOLD = 0xffc34d;
const COL = new T.Color();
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
    const long = b.w >= b.d, w = (long ? b.w : b.d) - 0.5, d = (long ? b.d : b.w) - 0.5, h = b.h, y = ground(b.x, b.z) - 0.1, turn = long ? 0 : Math.PI / 2, at = { x: b.x, y, z: b.z, ry: turn, s: [1, 1, 1] as [number, number, number] };
    const hx = w / 2, hz = d / 2, walls = [box(w + 0.5, 1.7, d + 0.5, 0, -0.4, 0)], wood: T.BufferGeometry[] = [], lit1: T.BufferGeometry[] = [], red: T.BufferGeometry[] = [];
    walls.push(box(w, h - 0.4, 0.4, 0, h / 2 + 0.2, hz - 0.2), box(w, h - 0.4, 0.4, 0, h / 2 + 0.2, 0.2 - hz), box(0.4, h - 0.4, d - 0.4, hx - 0.2, h / 2 + 0.2, 0), box(0.4, h - 0.4, d - 0.4, 0.2 - hx, h / 2 + 0.2, 0));
    const bays = Math.max(2, Math.round(w / 3.4)); for (const s of [-1, 1]) {
      for (let i = 0; i <= bays; i++) wood.push(box(0.36, h, 0.3, -hx + 0.1 + (w - 0.2) * i / bays, h / 2 + 0.1, s * hz)); wood.push(box(w + 0.3, 0.32, 0.34, 0, h, s * hz), box(w, 0.2, 0.26, 0, 1.25, s * hz), box(0.34, 0.32, d + 0.3, s * hx, h, 0));
      const door = (n + (s > 0 ? 0 : 1)) % bays; for (let i = 0; i < bays; i++) { const x = -hx + w * (i + 0.5) / bays; if (i === door) { wood.push(box(1.7, 2.5, 0.2, x, 1.65, s * (hz + 0.05), 0.8)); continue; } if ((i * 7 + n * 3 + (s > 0 ? 1 : 0)) % 3 === 0) continue; lit1.push(box(1.2, 0.95, 0.12, x, 2.1, s * (hz + 0.04))); wood.push(box(0.1, 0.95, 0.16, x, 2.1, s * (hz + 0.07)), box(1.2, 0.1, 0.16, x, 2.1, s * (hz + 0.07))); }
      const rx = -hx + w * (door + 0.5) / bays, q = (px: number, pz: number) => ({ x: b.x + Math.cos(turn) * px + Math.sin(turn) * pz, z: b.z - Math.sin(turn) * px + Math.cos(turn) * pz }); for (const o of [-1.25, 1.25]) { red.push(new T.SphereGeometry(0.36, 12, 8).scale(1, 0.85, 1).translate(rx + o, 2.75, s * (hz + 0.75))); wood.push(box(0.08, 0.08, 0.8, rx + o, 3.2, s * (hz + 0.4))); } const p = q(rx, s * (hz + 0.9)), g = glow(0xff6a34, 3.6); g.position.set(p.x, y + 2.75, p.z); land.add(g); lamps.push({ x: p.x, y: y + 2.75, z: p.z });
    }
    const rise = hz * 0.55 + 0.4, roof = [...slope(w + 2, hz + 1, rise, 1), ...slope(w + 2, hz + 1, rise, -1), box(w + 2.3, 0.42, 0.5, 0, 0.12, 0), box(0.5, 0.7, 0.6, w / 2 + 1.1, 0.4, 0), box(0.5, 0.7, 0.6, -w / 2 - 1.1, 0.4, 0)].map(g => g.translate(0, h + rise + 0.05 - (rise / (hz + 1)) * 0.2, 0));
    const gable = (x: number) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x, h, -hz, x, h, hz, x, h + rise * hz / (hz + 1), 0, x, h, hz, x, h, -hz, x, h + rise * hz / (hz + 1), 0], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 1, 1, 0, 0, 2, 0, 1, 1], 2)); g.computeVertexNormals(); return g; };
    put(merge(walls), wallM, [{ ...at, c: 0xc8bca8 }]); put(merge(wood), woodM, [{ ...at, c: 0x9a7a62 }]); put(merge([...roof, gable(hx), gable(-hx)]), roofM, [{ ...at, c: ROOFS[b.roof] }]); if (lit1.length) put(merge(lit1), glowM, [{ ...at, c: 0xffb04a }], false); put(merge(red), glowM, [{ ...at, c: 0xff4a22 }], false);
  };
  world.houses.forEach(house); return lamps;
}

/** 藍圖箱和鐘樓。箱子的光：青色可以拆，紅色是被鎖住或封印還亮著 */
export class HeistView {
  root = new T.Group(); private chest = new T.Group(); private strips = new T.MeshBasicMaterial({ color: CYAN }); private ticks: T.Mesh[] = []; private meter = new T.Group(); private loud: T.Mesh; private wave: T.Mesh; private beam: T.Mesh; private halo: T.Sprite; private bell = new T.Group(); private swing = 0; private ping = 9; private jolt = 0; private table = new T.Group(); lamps: { x: number; y: number; z: number }[] = [];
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
    // 鐘樓
    const b = world.bell!, by = ground(b.x, b.z), tower = new T.Group(); tower.position.set(b.x, by, b.z); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) mesh(boxGeo(0.28, 6.4, 0.28, 0.6).translate(x, 3, z), wood, tower); for (const h of [1.6, 4]) for (const s of [-1, 1]) { mesh(boxGeo(2.2, 0.2, 0.2, 0.6).translate(0, h, s), wood, tower); mesh(boxGeo(0.2, 0.2, 2.2, 0.6).translate(s, h, 0), wood, tower); }
    const cap = lit(surf(tex.wood, { color: ROOFS[0] })); mesh(new T.ConeGeometry(2.3, 1.5, 4, 1).rotateY(Math.PI / 4).translate(0, 6.9, 0), cap, tower); mesh(new T.CylinderGeometry(0.32, 0.72, 1.1, 14).translate(0, -0.75, 0), lit(surf(tex.metal, { color: 0xffc860 })), this.bell); mesh(new T.SphereGeometry(0.16, 8, 6).translate(0, -1.35, 0), metal, this.bell); this.bell.position.y = 6; tower.add(this.bell); this.root.add(tower);
  }
  /** 規則發生的事：敲鐘、敲箱子、封印閃一下 */
  hear(t: string) { if (t === 'bell') this.swing = 1; if (t === 'pulse') this.ping = 0; if (t === 'knock') this.jolt = 1; }
  /** car：車身中心的高度和傾斜，箱子掛在車尾 */
  update(sim: Sim, dt: number, time: number, title: boolean, face: (x: number, z: number) => number, car: T.Object3D, shine: (x: number, y: number, z: number, c: number, p: number) => void) {
    const J = sim.heist; if (!J) return; const y = ground(J.x, J.z), set = J.state === 'set', on = J.state === 'car', hot = (set && J.locked) || (on && (J.heat > 0 || !J.bell)), col = hot && !(on && !J.bell) ? HOT : on && J.bell ? GOLD : CYAN, flash = on && J.heat > 0 ? 0.55 + 0.45 * Math.sin(time * 9) : 1;
    this.jolt = Math.max(0, this.jolt - dt * 5); this.ping += dt; this.swing = Math.max(0, this.swing - dt / 9); this.bell.rotation.z = Math.sin(time * 6.5) * 0.75 * Math.min(1, this.swing * 2);
    this.chest.visible = J.state !== 'home' && !(on && title); if (on) { car.updateWorldMatrix(true, false); this.chest.position.set(0, 2.05, 3).applyMatrix4(car.matrixWorld); this.chest.quaternion.setFromRotationMatrix(car.matrixWorld); this.chest.scale.setScalar(0.85); } else { this.chest.position.set(J.x + Math.sin(time * 60) * 0.06 * this.jolt, y + (set ? 0.84 : 0.1), J.z); this.chest.rotation.set(0, set ? 0 : 0.6, set ? 0 : 0.12); this.chest.scale.setScalar(1); }
    this.strips.color.setHex(col).multiplyScalar(0.35 + 1.1 * flash); this.halo.material.color.setHex(col); this.halo.material.opacity = 0.75 * flash; if (J.state !== 'home' && !title) shine(this.chest.position.x, this.chest.position.y + 1.4, this.chest.position.z, col, 26 * flash);
    this.beam.visible = !on && J.state !== 'home' && !title; this.beam.position.set(J.x, y, J.z); this.beam.rotation.y = face(J.x, J.z); (this.beam.material as T.MeshBasicMaterial).color.setHex(col);
    this.meter.visible = set && !title && (J.near || J.done > 0); this.meter.position.set(J.x, y + 0.55, J.z); const lit1 = J.done * this.ticks.length; this.ticks.forEach((o, i) => { const m = o.material as T.MeshBasicMaterial, k = i < lit1; m.color.setHex(J.locked ? HOT : k ? CYAN : 0xffffff); m.opacity = k ? J.working ? 1 : 0.7 : 0.14; });
    const L = this.loud, lm = L.material as T.MeshBasicMaterial; L.visible = set && J.working && !title; L.position.set(J.x, y + 0.6, J.z); L.scale.setScalar(J.loud); lm.color.set(0xffffff).lerp(COL.setHex(HOT), Math.min(1, J.strain / C.heist.grow)); lm.opacity = 0.35 + 0.45 * this.jolt;
    const k = this.ping / 1.4; this.wave.visible = k < 1 && on && !title; this.wave.position.set(J.x, y + 0.8, J.z); this.wave.scale.setScalar(2 + k * C.heist.hum); const wm = this.wave.material as T.MeshBasicMaterial; wm.color.setHex(HOT); wm.opacity = 0.9 * (1 - Math.min(1, k));
    for (const l of this.lamps) shine(l.x, l.y, l.z, 0xff7a3a, 16);
  }
}
