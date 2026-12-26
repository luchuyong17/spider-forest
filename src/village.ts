/** 第二章的地圖：一小塊魔法師村莊。位置全部寫在這個檔案裡，規則和畫面都只讀這份資料，不知道自己在哪一章。
 *  座標：x 往右、z 往下（往領地），單位公尺。車子兩側要各留 1.7 公尺，所以巷子至少留 7 公尺寬。
 *  種子是單數時左右對調，看起來就是另一座村子。 */
import type { Element } from './config';
import { home, reachable, relief, rng, roadDist, solid, RADIUS, type House, type Kind, type Obstacle, type Spawn, type Spot, type World } from './world';

type P = [number, number];
/** 村子外圍的岩壁：圓心和半徑 */
const RIM = { x: 0, z: 38, r: 70 };
/** 巷子。看守走這裡，地上會畫成泥土路，樹和石頭不會長在上面 */
const LANES: P[][] = [
  [[0, 96], [0, 66], [0, 47], [0, 29], [0, 10.5], [0, 0]],
  [[-46, 47], [46, 47]], [[-46, 29], [46, 29]], [[-46, 10.5], [46, 10.5]],
  [[-24, 66], [-24, -22], [24, -22], [24, 66]], [[0, 66], [-24, 66]], [[0, 66], [24, 66]], [[-24, -13], [-12, -13]], [[24, -6.5], [12, -6.5]],
];
/** 房子：x、z、寬、深、屋頂顏色 */
const HOUSES: [number, number, number, number, number][] = [
  [-12.2, 56.5, 13, 9, 0], [12.4, 56, 14, 10, 1], [-35, 57, 11, 9, 2], [35, 56, 12, 10, 0],
  [12.2, 38, 14, 9.5, 2], [-34.5, 38, 12, 10, 1], [35, 38, 11, 10, 1],
  [-12.2, 19.8, 14, 9, 1], [12.6, 19.5, 13, 9, 0], [35.5, 20, 11, 9, 2],
  [-35, -5, 10, 15, 0], [35, -5, 10, 15, 1],
];
/** 倉庫的院子：四面圍牆，三個入口。正門有人守，兩側是小門 */
const YARD = { l: -17, r: 17, t: -18, b: 6 }, STORE: [number, number, number, number, number] = [4, -13, 16, 7, 2];
const WALLS: [P, P][] = [[[-17, 6], [-5, 6]], [[5, 6], [17, 6]], [[17, 6], [17, -2.5]], [[17, -10.5], [17, -18]], [[17, -18], [-17, -18]], [[-17, -18], [-17, -17]], [[-17, -9], [-17, 6]]];
/** 可以偷的東西放在哪 */
const PRIZE = { x: -2, z: -4 }, BELL = { x: -13.5, z: 2.6 };
/** 看守：元素、等級、巡邏路線。走到每一點會停下來張望，再往下一點，最後一點接回第一點。只有一個點就是站崗，face 是面向 */
const GUARDS: { el: Element; level: 1 | 2; route: P[]; face?: number }[] = [
  { el: 'fire', level: 1, route: [[0, 60], [0, 47], [-24, 47], [-24, 29], [0, 29], [0, 47]] },
  { el: 'stone', level: 1, route: [[24, 47], [24, 10.5], [2, 10.5], [2, 29], [24, 29]] },
  { el: 'water', level: 1, route: [[-24, 10.5], [-24, -22], [24, -22], [24, 10.5], [24, -22], [-24, -22]] },
  { el: 'bolt', level: 1, route: [[-12, -7], [-12, 3], [12, 3], [12, -7], [12, 3], [-12, 3]] },
  { el: 'wind', level: 2, route: [[0, 4]], face: Math.PI },
];
/* 院子裡的看守走ㄇ字形，不會繞到箱子後面，所以箱子北邊永遠有一塊可以展開迷彩躲他的地方 */
/** 躲的地方：蕨叢，和跨得過去的矮掩體 */
const FERNS: P[] = [[-21, 38], [21.2, 60], [-28, 20], [28, 8], [-21, -17], [21, -15], [-8, 40], [-39, 12], [30, 66]], LOWS: P[] = [[-9, 36], [-15, 34], [-6, 42.5], [-9, -0.5], [9, -2], [-9.5, -11], [30, 30], [-29, 50]];

const flat = (p: P): { x: number; z: number } => ({ x: p[0], z: p[1] });
/** 一點到一段線的最短距離 */
const gap = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(px - ax - dx * t, pz - az - dz * t); };

/** 在巷子裡帶路。直線走得到就回傳目的地，不然回傳下一個路口 */
function guide(walls: Obstacle[], posts: { x: number; z: number }[]) {
  const open = (ax: number, az: number, bx: number, bz: number) => walls.every(o => gap(o.x, o.z, ax, az, bx, bz) > o.r + 0.6), n = posts.length;
  const far = posts.map((a, i) => posts.map((b, j) => i === j ? 0 : open(a.x, a.z, b.x, b.z) ? Math.hypot(a.x - b.x, a.z - b.z) : 1e9)); // 路口之間有多遠
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) far[i][j] = Math.min(far[i][j], far[i][k] + far[k][j]);
  /** 目的地最靠近哪個路口。目的地常常是同一個，記住最近算過的 */
  const memo = new Map<string, number>(), exit = (x: number, z: number) => { const key = `${Math.round(x)},${Math.round(z)}`; let hit = memo.get(key); if (hit === undefined) { let best = 1e9; hit = 0; posts.forEach((p, i) => { const d = Math.hypot(p.x - x, p.z - z) + (open(p.x, p.z, x, z) ? 0 : 500); if (d < best) { best = d; hit = i; } }); if (memo.size > 400) memo.clear(); memo.set(key, hit); } return hit; };
  return (ax: number, az: number, bx: number, bz: number) => {
    if (open(ax, az, bx, bz)) return { x: bx, z: bz }; const to = exit(bx, bz); let best = 1e9, go = { x: bx, z: bz };
    posts.forEach((p, i) => { const d = Math.hypot(p.x - ax, p.z - az); if (d > 0.8 && d + far[i][to] < best && open(ax, az, p.x, p.z)) { best = d + far[i][to]; go = p; } });
    return go; // 目的地在屋子裡面時，會走到最近的路口為止
  };
}

export function makeVillage(seed = 0): World {
  relief(seed, 0.3); const R = rng(seed + 77), flip = seed % 2 ? -1 : 1, at = (p: P): P => [p[0] * flip, p[1]], obstacles: Obstacle[] = [], paths = LANES.map(l => l.map(at)), off = (x: number, z: number) => roadDist(paths, x, z);
  const add = (kind: Kind, x: number, z: number, r: number, h: number, rot = R() * 6.28) => { obstacles.push({ kind, x, z, r, h, rot, id: obstacles.length }); };
  // 1. 外圍岩壁
  const ring = Math.round(RIM.r * 1.66); for (let i = 0; i < ring; i++) { const a = i / ring * Math.PI * 2, d = RIM.r + 2 + R() * 2; add('cliff', RIM.x + Math.cos(a) * d, RIM.z + Math.sin(a) * d, 3 + R() * 0.9, 6 + R() * 6); }
  // 2. 房子和圍牆。碰撞都是圓，所以沿著邊擺一圈圓來代替方形
  const houses: House[] = [...HOUSES, STORE].map(([x, z, w, d, roof]) => ({ x: x * flip, z, w, d, h: 3.6, roof }));
  for (const b of houses) { const r = 1.7, nx = Math.ceil((b.w - r * 2) / 2.2), nz = Math.ceil((b.d - r * 2) / 2.2); for (let i = 0; i <= nx; i++) for (let k = 0; k <= nz; k++) if (i === 0 || k === 0 || i === nx || k === nz) add('house', b.x - b.w / 2 + r + (b.w - r * 2) * i / nx, b.z - b.d / 2 + r + (b.d - r * 2) * k / nz, r, b.h, 0); }
  for (const [p, q] of WALLS) { const [a, b] = [at(p), at(q)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 1.3)); for (let i = 0; i <= n; i++) add('wall', a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 0.85, 2.6 + R() * 0.5, a[0] === b[0] ? Math.PI / 2 : 0); } // 院子的圍牆：大巫師撞得倒，有跳躍腿就跳得過去
  for (const p of LOWS) { const [x, z] = at(p); add('low', x, z, 1.3 + R() * 0.3, 1.15); }
  add('moss', -12 * flip, 38, 1.75, 12); add('moss', -35 * flip, 20, 1.75, 12); // 市集和空地的老樹
  // 3. 樹和石頭只長在巷子和房子以外
  const ferns: Spot[] = FERNS.map(p => ({ x: p[0] * flip, z: p[1], r: 3.2 })), prize = { x: PRIZE.x * flip, z: PRIZE.z }, inYard = (x: number, z: number) => x > YARD.l - 5 && x < YARD.r + 5 && z > YARD.t - 5 && z < YARD.b + 5;
  const grow = (n: number, kind: Kind, r: () => number, h: () => number) => { for (let i = 0, tries = 0; i < n && tries < n * 40; tries++) { const a = R() * 6.28, d = Math.sqrt(R()) * (RIM.r + 24), x = RIM.x + Math.cos(a) * d, z = RIM.z + Math.sin(a) * d, s = r(); if (Math.hypot(x, z) < RADIUS && !inYard(x, z) && off(x, z) > s + 5 && Math.hypot(x - home.x, z - home.z) > home.r + 7 + s && ferns.every(f => Math.hypot(f.x - x, f.z - z) > f.r + s) && obstacles.every(o => Math.hypot(o.x - x, o.z - z) > o.r + s + (d > RIM.r ? 2 : 4.5))) { add(kind, x, z, s, h()); i++; } } };
  grow(14, 'moss', () => 1.75, () => 12); grow(12, 'rock', () => 2.2 + R(), () => 4.5 + R()); grow(120, 'pine', () => 0.95 + R() * 0.4, () => 15 + R() * 8);
  for (const [x, z, r] of [[-8.6, -1, 1.9], [-8.6, 2.4, 1.9], [9.2, -2.4, 1.9]]) add('base', home.x + x, home.z + z, r, 3, 0);
  // 4. 看守
  const spawns: Spawn[] = GUARDS.map(g => { const route = g.route.map(at).map(flat); return { el: g.el, level: g.level, x: route[0].x, z: route[0].z, face: g.face ?? 0, group: 1, route }; });
  const solidOnes = obstacles.filter(solid), cross = LANES.flat(), posts = [...cross, ...[-24, 24].flatMap((x): P[] => [47, 29, 10.5, -7, -13].map((z): P => [x, z])), [0, 47], [0, 29], [-12, -5], [12, 2], [-12, 2], [-4, 1.5], [-46, 66], [46, 66], [-46, -12], [46, -12]].map(p => flat(at(p as P)));
  const pickups = [[-41, 47, 'repair'], [42, 29, 'cell'], [-30, -20, 'cell'], [30, -20, 'repair']].map(([x, z, kind]) => ({ kind: kind as 'repair' | 'cell', x: (x as number) * flip, z: z as number, taken: false }));
  const spots = ([[-24, 47, 9], [24, 29, 9], [0, 29, 9], [0, -5, 13]] as [number, number, number][]).map(([x, z, r], i) => ({ x: x * flip, z, r, band: (i > 2 ? 1 : 0) as 0 | 1 })); // 只用來分配霧和植物的顏色
  return {
    seed, key: `village-${seed}`, tries: 1, obstacles, ferns, pickups, spawns, camps: spots, clearings: [{ ...home, r: 7 }, { x: 0, z: -4, r: 16 }], paths, gate: { x: 0, z: -(RADIUS - 2) }, roadDist: off,
    houses, prize, bell: { x: BELL.x * flip, z: BELL.z }, via: guide(solidOnes, posts), toGate: () => ({ steps: [], length: 0 }),
  };
}
/** 這張地圖哪裡不能玩。空的就是可以 */
export function villageFlaws(w: World) {
  const bad: string[] = [], go = reachable(w.obstacles), solidOnes = w.obstacles.filter(solid);
  for (const p of [...w.spawns, ...w.pickups, w.prize!]) if (!go(p.x, p.z)) bad.push(`開不到 ${p.x},${p.z}`);
  for (const s of w.spawns) s.route!.forEach((a, i, l) => { const b = l[(i + 1) % l.length]; const o = solidOnes.find(o => gap(o.x, o.z, a.x, a.z, b.x, b.z) < o.r + 0.6); if (o) bad.push(`${s.el}看守的路被${o.kind}擋住 ${a.x},${a.z} 到 ${b.x},${b.z}`); });
  return bad;
}
