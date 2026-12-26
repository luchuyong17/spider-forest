/** 地圖：一個種子長出一片森林，同一個種子永遠一樣。這裡只有資料，沒有畫面。 */
import type { Element } from './config';
import type { LampPost } from './lamp';
import type { Door, House } from './house';

export function rng(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = (x: number, y: number) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** 平滑雜訊，0 到 1 */
export function noise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
/** 每個種子的起伏從不同的地方取樣，所以山坡和谷地的位置也不一樣 */
let shift = { x: 0, z: 0, k: 1 };
/** 換地圖時設定地面：seed 決定從哪裡取樣，k 是起伏的倍數，0 就是全平 */
export const relief = (seed: number, k = 1) => { shift = { x: (seed * 137.31) % 900, z: (seed * 71.77) % 900, k }; };
/** 地面高度。起伏由四層疊起來：大丘陵、中坡、小坡用不同方向的正弦波，最後加一點不規則碎坡。每行最前面的數字是高度（公尺） */
export const ground = (x: number, z: number) => {
  x += shift.x; z += shift.z; const bend = noise(x * 0.03 + 9, z * 0.03) * 5; // 讓波峰彎彎的，不會像洗衣板
  return shift.k * (1.9 * Math.sin(x * 0.115 + z * 0.06 + bend) + 1.25 * Math.sin(z * 0.19 - x * 0.09 + bend * 0.7)
    + 0.42 * Math.sin(x * 0.36 + z * 0.27 + bend) + 0.13 * Math.sin(z * 0.85 + x * 0.35) + noise(x * 0.4, z * 0.4) * 0.35);
};

/** base：領地的工具棚，不會被毀掉。house：房子，也不會被毀掉、跳不過去。low：矮掩體。蜘蛛車跨得過去，壓低車身時才擋得住視線和魔法 */
export type Kind = 'pine' | 'moss' | 'rock' | 'cliff' | 'wall' | 'low' | 'log' | 'base' | 'house';
export interface Obstacle { x: number; z: number; r: number; kind: Kind; h: number; rot: number; /** 第幾個，固定不變。掩體被毀掉時，畫面靠它找到對應的模型 */ id: number }
export interface Spawn { el: Element; x: number; z: number; face: number; group: number; ambush?: number; /** 固定巡邏路線，沒有的話就在原地附近晃 */ route?: { x: number; z: number }[]; /** 1 初級；2 中級，身上有護盾，會掉兩份材料 */ level: 1 | 2 }
/** 地上的東西：修理包、電池，或某種元素的材料（n 份） */
export interface Pickup { kind: Element | 'rune' | 'repair' | 'cell'; x: number; z: number; taken: boolean; n?: number; /** 打鬥中掉下來的，不會重新補上。材料的話是車壞掉時掉的 */ lost?: boolean }
export type { House, Door } from './house';
export interface Spot { x: number; z: number; r: number }

/** 遭遇點。band：0 近處、1 中段、2 深處 */
export interface Camp extends Spot { band: 0 | 1 | 2 }
type P = [number, number];

export const RADIUS = 114;
/** 你的領地：不管種子是什麼都在最南邊。頭上有鏡面偽裝網，進到裡面誰都看不到你 */
export const home = { x: 0, z: 96, r: 7.5 };
export const start = { x: 0, z: 98 };
/** 離領地多遠算哪一區 */
export const bandOf = (x: number, z: number): 0 | 1 | 2 => { const d = Math.hypot(x - home.x, z - home.z); return d < 78 ? 0 : d < 133 ? 1 : 2; };
/** 車子寬度的一半，檢查走不走得過去用 */
const CAR = 1.7;

const segDist = (px: number, pz: number, a: P, b: P) => {
  const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(px - a[0] - dx * t, pz - a[1] - dz * t);
};
export const roadDist = (paths: P[][], x: number, z: number) => { let d = 1e9; for (const p of paths) for (let i = 1; i < p.length; i++) d = Math.min(d, segDist(x, z, p[i - 1], p[i])); return d; };
/** 擋得住車的掩體。矮石和倒木跨得過去 */
export const solid = (o: Obstacle) => o.kind !== 'low' && o.kind !== 'log';

/** 從領地出發，回傳哪些格子（一格一公尺）開得到 */
export function reachable(obstacles: Obstacle[]) {
  const W = RADIUS * 2 + 1, shut = new Uint8Array(W * W), seen = new Uint8Array(W * W), at = (x: number, z: number) => (z + RADIUS) * W + x + RADIUS;
  for (const o of obstacles) if (solid(o)) { const r = o.r + CAR; for (let z = Math.ceil(o.z - r); z <= o.z + r; z++) for (let x = Math.ceil(o.x - r); x <= o.x + r; x++) if (Math.abs(x) <= RADIUS && Math.abs(z) <= RADIUS && Math.hypot(x - o.x, z - o.z) < r) shut[at(x, z)] = 1; }
  const q: P[] = [[start.x, start.z]]; seen[at(start.x, start.z)] = 1;
  while (q.length) { const [x, z] = q.pop()!; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = z + b; if (Math.hypot(u, v) > RADIUS - 2 || seen[at(u, v)] || shut[at(u, v)]) continue; seen[at(u, v)] = 1; q.push([u, v]); } }
  /** 離這個點 2 公尺內有沒有開得到的格子 */
  return (x: number, z: number) => { for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const u = Math.round(x) + a, v = Math.round(z) + b; if (Math.abs(u) <= RADIUS && Math.abs(v) <= RADIUS && seen[at(u, v)]) return true; } return false; };
}

/** 排一次地圖。排出來不一定能玩，要再用 flaws 檢查 */
function draft(R: () => number) {
  const pick = <V>(l: V[]) => l[Math.floor(R() * l.length)], mix = <V>(l: V[]) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const obstacles: Obstacle[] = [], ferns: Spot[] = [], spawns: Spawn[] = [], camps: Camp[] = [], paths: P[][] = [];

  // 1. 石門在北邊的岩壁上；遭遇點由近到遠灑三圈，彼此離得夠遠
  const ga = (R() - 0.5) * 1.7, gate = { x: Math.sin(ga) * (RADIUS - 2), z: -Math.cos(ga) * (RADIUS - 2) };
  for (const [band, n, from, to, r] of [[0, 3, 34, 72, 9], [1, 4, 84, 128, 11], [2, 3, 138, 184, 13]] as const)
    for (let i = 0, tries = 0; i < n && tries < 900; tries++) {
      const a = (R() - 0.5) * Math.PI, d = from + R() * (to - from), x = home.x + Math.sin(a) * d, z = home.z - Math.cos(a) * d;
      if (Math.hypot(x, z) < RADIUS - 21 && camps.every(c => Math.hypot(c.x - x, c.z - z) > 37) && Math.hypot(x - gate.x, z - gate.z) > 26) { camps.push({ x, z, r, band }); i++; }
    }

  // 2. 路：每個遭遇點接到已經連上的最近一個，再多接幾條讓路線有得選，最深處接到石門
  const nodes: { x: number; z: number }[] = [{ x: home.x, z: home.z - 12 }, ...camps], road = (a: { x: number; z: number }, b: { x: number; z: number }) => {
    const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz), n = Math.max(3, Math.round(l / 9)), k = (R() - 0.5) * 0.36 * l, w = (R() - 0.5) * 7, line: P[] = [];
    for (let i = 0; i <= n; i++) { const t = i / n, off = Math.sin(t * Math.PI) * k + Math.sin(t * Math.PI * 2) * w; let x = a.x + dx * t - dz / l * off, z = a.z + dz * t + dx / l * off; const d = Math.hypot(x, z), lim = Math.max(RADIUS - 11, i === n ? 999 : 0); if (d > lim) { x *= lim / d; z *= lim / d; } line.push([x, z]); } paths.push(line); return line;
  };
  paths.push([[home.x, home.z], [home.x, home.z - 12]]); // 先直直開出領地，才不會壓到兩側的棚子
  const gap = (a: number, b: number) => Math.hypot(nodes[a].x - nodes[b].x, nodes[a].z - nodes[b].z), joined = new Set<string>(), join = (a: number, b: number) => { joined.add(`${Math.min(a, b)},${Math.max(a, b)}`); return road(nodes[a], nodes[b]); }, lines: { p: P[]; band: number }[] = [];
  for (let i = 1; i < nodes.length; i++) { let best = 0; for (let j = 1; j < i; j++) if (gap(i, j) < gap(i, best)) best = j; lines.push({ p: join(best, i), band: camps[i - 1].band }); }
  const spare: [number, number][] = []; for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) if (!joined.has(`${i},${j}`) && gap(i, j) < 75) spare.push([i, j]);
  spare.sort((a, b) => gap(...a) - gap(...b)); for (const [i, j] of spare.slice(0, 4)) join(i, j);
  const last = camps.reduce((a, b) => Math.hypot(b.x - gate.x, b.z - gate.z) < Math.hypot(a.x - gate.x, a.z - gate.z) ? b : a); road(last, gate).push([gate.x * 1.13, gate.z * 1.13]);
  const off = (x: number, z: number) => roadDist(paths, x, z);

  // 3. 魔法師：近處全是初級，只有火、石、水；中段開始有風、雷和帶護盾的中級；深處是中級帶隊
  const any: Element[] = ['fire', 'stone', 'water', 'wind', 'bolt'], hand: Element[][] = [mix(['fire', 'stone', 'water', pick(any.slice(0, 3))] as Element[]), mix([...any, 'wind', 'bolt'] as Element[]), mix([...any, pick(any), pick(any)])];
  const teams: (1 | 2)[][][] = [mix([[1], [1], [1, 1]]), mix([[2], [1, 1], [2, 1], [1, 1]]), mix([[2, 1], [2, 1, 1], [2, 2]])] as (1 | 2)[][][];
  camps.forEach((c, i) => {
    const first = camps.findIndex(q => q.band === c.band), team = teams[c.band][i - first] ?? [1], turn = R() * 6.28, sly = c.band > 0 && team.length > 1 && team[1] === 1 && R() < 0.4;
    team.forEach((level, k) => { const a = turn + k / team.length * 6.28, d = c.r * (0.3 + R() * 0.25); spawns.push({ el: hand[c.band].pop()!, x: c.x + Math.cos(a) * d, z: c.z + Math.sin(a) * d, face: R() * 6.28, group: i + 1, level, ...(sly && k === 1 ? { ambush: 13 } : {}) }); });
  });

  // 4. 岩壁：外圈只在石門開口；中段挑一條路，兩側夾成峽谷
  const add = (kind: Kind, x: number, z: number, r: number, h: number, rot = R() * 6.28) => { obstacles.push({ kind, x, z, r, h, rot, id: obstacles.length }); };
  const rim = Math.round(RADIUS * 1.66); for (let i = 0; i < rim; i++) { const a = i / rim * Math.PI * 2, d = RADIUS + 1 + R() * 2.5, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.hypot(x - gate.x * 1.05, z - gate.z * 1.05) > 7) add('cliff', x, z, 3 + R() * 0.9, 7 + R() * 7); }
  const clear = (x: number, z: number, r: number) => camps.every(c => Math.hypot(x - c.x, z - c.z) > c.r + r) && Math.hypot(x - home.x, z - home.z) > home.r + 7 + r;
  const gorge = lines.filter(l => l.band === 1).sort((a, b) => b.p.length - a.p.length)[0]?.p ?? [];
  for (let i = 1; i < gorge.length; i++) for (const t of [0, 1 / 3, 2 / 3]) for (const side of [-1, 1]) {
    const [ax, az] = gorge[i - 1], [bx, bz] = gorge[i], l = Math.hypot(bx - ax, bz - az), d = side * (8 + R()), r = 2.5 + R() * 0.5, x = ax + (bx - ax) * t - (bz - az) / l * d, z = az + (bz - az) * t + (bx - ax) / l * d;
    if (off(x, z) > r + 4.4 && clear(x, z, r) && Math.hypot(x, z) < RADIUS - 6) add('cliff', x, z, r, 6 + R() * 4);
  }

  // 5. 每個遭遇點都有大掩體、矮掩體和蕨叢，圍在空地外緣，不壓到路和魔法師
  const rock = (x: number, z: number, r: number) => add('rock', x, z, r * 1.35, r * 1.35 * 1.75), low = (x: number, z: number, r = 1.1) => add('low', x, z, r, 1.15);
  const log = (x: number, z: number, rot: number) => { for (let i = -2; i <= 2; i++) add('log', x + Math.cos(rot) * i * 1.2, z - Math.sin(rot) * i * 1.2, 0.75, 1.1, rot); };
  const wall = (x: number, z: number, rot: number, n: number) => { for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2; add('wall', x + Math.cos(rot) * k * 1.3, z - Math.sin(rot) * k * 1.3, 0.85, 2.6 + R() * 1.8, rot); } };
  /** 這裡放得下半徑 r 的東西嗎：不壓路、不貼著魔法師、和別的掩體之間車開得過去 */
  const open = (x: number, z: number, r: number, road = 3.4, room = 5) => Math.hypot(x, z) < RADIUS - 6 - r && off(x, z) > r + road && spawns.every(m => Math.hypot(x - m.x, z - m.z) > r + 3) && obstacles.every(o => Math.hypot(x - o.x, z - o.z) > o.r + r + room);
  for (const c of camps) {
    const put = (n: number, r: number, make: (x: number, z: number, a: number) => void) => { for (let i = 0, tries = 0; i < n && tries < 80; tries++) { const a = R() * 6.28, d = c.r * (0.55 + R() * 0.55), x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d; if (open(x, z, r)) { make(x, z, a); i++; } } };
    put(2, 2.8, (x, z) => rock(x, z, 1.7 + R() * 0.4)); if (c.band > 0) put(1, 3.2, (x, z, a) => wall(x, z, -a + Math.PI / 2, 4 + Math.floor(R() * 2))); put(1, 2.6, (x, z, a) => log(x, z, -a + 1.2 + R() * 0.7)); put(2, 1.5, (x, z) => low(x, z, 1.2 + R() * 0.4));
    for (let i = 0, tries = 0; i < 2 && tries < 60; tries++) { const a = R() * 6.28, d = c.r * (0.8 + R() * 0.5), x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d; if (Math.hypot(x, z) < RADIUS - 6 && ferns.every(f => Math.hypot(f.x - x, f.z - z) > 8) && obstacles.every(o => !solid(o) || Math.hypot(o.x - x, o.z - z) > o.r + 2)) { ferns.push({ x, z, r: 3.2 }); i++; } }
  }

  // 6. 急救用的補給，放在中段和深處的路邊。修車和補能量主要靠回領地；每次回去卸貨後會重新補上
  const pickups: Omit<Pickup, 'taken'>[] = []; for (let i = 0, tries = 0; i < 6 && tries < 400; tries++) { const p = pick(pick(paths)), x = p[0] + (R() - 0.5) * 5, z = p[1] + (R() - 0.5) * 5; if (Math.hypot(x, z) < RADIUS - 8 && Math.hypot(x - home.x, z - home.z) > 90 && pickups.every(q => Math.hypot(q.x - x, q.z - z) > 28) && spawns.every(m => Math.hypot(m.x - x, m.z - z) > 9) && obstacles.every(o => Math.hypot(o.x - x, o.z - z) > o.r + 2.5)) { pickups.push({ kind: i % 2 ? 'cell' : 'repair', x, z }); i++; } }

  // 7. 其他地方隨機長樹和石頭。掩體寧可少而大：一個就夠躲整台車，中間留得下轉彎的空間
  const scatter = (n: number, make: (x: number, z: number) => void, r: number) => {
    for (let i = 0, tries = 0; i < n && tries < n * 40; tries++) { const x = (R() * 2 - 1) * RADIUS, z = (R() * 2 - 1) * RADIUS; if (Math.hypot(x, z) < RADIUS - 2 && clear(x, z, r * 0.4 - 1) && obstacles.every(o => Math.hypot(x - o.x, z - o.z) > o.r + r + 7.5) && pickups.every(p => Math.hypot(x - p.x, z - p.z) > r + 3) && ferns.every(f => Math.hypot(x - f.x, z - f.z) > f.r) && off(x, z) > r + 4.6) { make(x, z); i++; } }
  };
  scatter(10, (x, z) => ferns.push({ x, z, r: 3.2 }), 3); scatter(56, (x, z) => add('moss', x, z, 1.75, 12), 2); scatter(40, (x, z) => rock(x, z, 1.7 + R() * 0.9), 2.8);
  scatter(18, (x, z) => low(x, z, 1.2 + R() * 0.5), 1.2); scatter(90, (x, z) => add('pine', x, z, 0.95 + R() * 0.4, 17 + R() * 8), 1.2);
  // 領地的工具棚和料堆，放在空地兩側，不擋路
  for (const [x, z, r] of [[-8.6, -1, 1.9], [-8.6, 2.4, 1.9], [9.2, -2.4, 1.9]]) add('base', home.x + x, home.z + z, r, 3, 0);
  return { obstacles, ferns, pickups: pickups.map(p => ({ ...p, taken: false })) as Pickup[], spawns, camps, clearings: [{ ...home, r: 7 }, ...camps] as Spot[], paths, gate };
}
type Draft = ReturnType<typeof draft>;

/** 這張地圖哪裡不能玩。空的就是可以 */
export function flaws(w: Draft) {
  const bad: string[] = [], go = reachable(w.obstacles); if (w.camps.length < 10) bad.push('遭遇點放不下'); if (w.pickups.length < 6) bad.push('補給放不下');
  for (const p of [...w.spawns, ...w.camps, ...w.pickups]) if (!go(p.x, p.z)) bad.push('有地方開不到'); if (!go(w.gate.x, w.gate.z)) bad.push('石門開不到');
  for (const c of w.camps) if (w.obstacles.filter(o => solid(o) && o.r > 0.8 && Math.hypot(o.x - c.x, o.z - c.z) < c.r + 6).length < 2) bad.push('遭遇點沒有掩體');
  for (const el of ['fire', 'stone', 'water', 'wind', 'bolt']) if (!w.spawns.some(m => m.el === el)) bad.push('少一種材料'); if (w.spawns.some(m => bandOf(m.x, m.z) === 0 && m.level > 1)) bad.push('領地附近太強');
  return bad;
}

/** 從任何地方走到石門的路，盡量走在泥土路上。回傳一串格子和總長度，畫面用它擺引路的燈籠 */
export function wayTo(gate: { x: number; z: number }, obstacles: Obstacle[], roadDist: (x: number, z: number) => number) {
  const W = RADIUS * 2 + 1, at = (x: number, z: number) => (z + RADIUS) * W + x + RADIUS, cost = new Uint8Array(W * W), far = new Int32Array(W * W).fill(1e9), round: [number, number, number, number][] = [[1, 0, 1, 0], [-1, 0, 1, 0], [0, 1, 1, 0], [0, -1, 1, 0], [1, 1, 0, 1], [1, -1, 0, 1], [-1, 1, 0, 1], [-1, -1, 0, 1]];
  for (let z = -RADIUS; z <= RADIUS; z++) for (let x = -RADIUS; x <= RADIUS; x++) if (Math.hypot(x, z) < RADIUS - 1) cost[at(x, z)] = roadDist(x, z) < 3 ? 5 : 11;
  for (const o of obstacles) if (solid(o)) { const r = o.r + CAR; for (let z = Math.ceil(o.z - r); z <= o.z + r; z++) for (let x = Math.ceil(o.x - r); x <= o.x + r; x++) if (Math.abs(x) <= RADIUS && Math.abs(z) <= RADIUS && Math.hypot(x - o.x, z - o.z) < r) cost[at(x, z)] = 0; }
  // 從石門往外擴散，先處理近的
  const line: number[][] = []; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) { const x = Math.round(gate.x) + a, z = Math.round(gate.z) + b; if (Math.abs(x) <= RADIUS && Math.abs(z) <= RADIUS && cost[at(x, z)]) { far[at(x, z)] = 0; (line[0] ??= []).push(at(x, z)); } }
  for (let d = 0; d < line.length; d++) for (const k of line[d] ?? []) { if (far[k] !== d) continue; const x = k % W - RADIUS, z = Math.floor(k / W) - RADIUS; for (const [a, b, , diag] of round) { const u = x + a, v = z + b; if (Math.abs(u) > RADIUS || Math.abs(v) > RADIUS) continue; const j = at(u, v), c = cost[j]; if (!c) continue; const n = d + (diag ? Math.round(c * 1.41) : c); if (n < far[j]) { far[j] = n; (line[n] ??= []).push(j); } } }
  return (fx: number, fz: number) => {
    let x = Math.round(fx), z = Math.round(fz), best = 1e9; for (let r = 0; r < 6 && best === 1e9; r++) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const u = Math.round(fx) + a, v = Math.round(fz) + b; if (Math.abs(u) <= RADIUS && Math.abs(v) <= RADIUS && far[at(u, v)] < best) { best = far[at(u, v)]; x = u; z = v; } }
    const steps: { x: number; z: number }[] = []; let length = 0; while (best > 0 && best < 1e9 && steps.length < 900) { steps.push({ x, z }); let nx = x, nz = z; for (const [a, b] of round) { const u = x + a, v = z + b; if (Math.abs(u) <= RADIUS && Math.abs(v) <= RADIUS && far[at(u, v)] < best) { best = far[at(u, v)]; nx = u; nz = v; } } if (nx === x && nz === z) break; length += Math.hypot(nx - x, nz - z); x = nx; z = nz; }
    return { steps, length };
  };
}

const cache = new Map<number, { map: Draft; tries: number }>();
/** 種子長出地圖。排出來不能玩就用同一串亂數接著再排，所以同一個種子還是永遠一樣 */
export function makeWorld(seed = 7) {
  relief(seed);
  let hit = cache.get(seed); if (!hit) { const R = rng(seed); let tries = 1, map = draft(R); while (flaws(map).length && tries < 40) { map = draft(R); tries++; } hit = { map, tries }; if (cache.size > 40) cache.clear(); cache.set(seed, hit); }
  const m = hit.map; let way: ReturnType<typeof wayTo> | null = null; const dist = (x: number, z: number) => roadDist(m.paths, x, z);
  return {
    /** 每張地圖不一樣的名字，畫面靠它知道要不要重長景物 */ key: `forest-${seed}`,
    /** 以下幾樣只有村莊才有：房子、可以偷的東西、鐘樓、巷子裡怎麼走 */ houses: [] as House[], doors: [] as Door[], prize: null as { x: number; z: number } | null, bell: null as { x: number; z: number } | null, /** 高塔上的聚光燈，一座塔一盞 */ lamps: [] as LampPost[], /** 村莊多大：1 小，2 大 */ size: 1, via: null as ((ax: number, az: number, bx: number, bz: number) => { x: number; z: number }) | null,
    ...m, seed, tries: hit.tries, toGate: (x: number, z: number) => (way ??= wayTo(m.gate, m.obstacles, dist))(x, z), obstacles: m.obstacles.map(o => ({ ...o })), pickups: m.pickups.map(p => ({ ...p })), roadDist: dist,
  };
}
export type World = ReturnType<typeof makeWorld>;
/** 種子是四位數字，好唸也好記 */
export const SEEDS = 10000;
