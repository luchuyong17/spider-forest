/** 第二章的地圖：一小塊魔法師村莊。位置全部寫在這個檔案裡，規則和畫面都只讀這份資料，不知道自己在哪一章。
 *  座標：x 往右、z 往下（往領地），單位公尺。車子兩側要各留 1.7 公尺，所以巷子至少留 7 公尺寬。
 *  種子是單數時左右對調；房子的形狀、市集的位置、村子的大小也都跟著種子變。 */
import type { Element } from './config';
import { baysOf, build, footprint, onWall, SHAPES, type Door, type House } from './house';
import { home, reachable, relief, rng, roadDist, solid, RADIUS, type Kind, type Obstacle, type Spawn, type Spot, type World } from './world';

type P = [number, number];
/** 村子有兩種大小，看種子決定。小的一座塔；大的往北、往兩側多出幾排房子，還有第二座塔。rim：外圍岩壁的圓心和半徑 */
const SMALL = { rim: { x: 0, z: 38, r: 70 }, side: 46 }, BIG = { rim: { x: 0, z: 22, r: 86 }, side: 48 };
export const sizeOf = (seed: number): 1 | 2 => rng(seed + 501)() < 0.5 ? 1 : 2;
/** 巷子。看守走這裡，地上會畫成泥土路，樹和石頭不會長在上面 */
const lanesOf = (e: number): P[][] => [
  [[0, 96], [0, 66], [0, 47], [0, 29], [0, 10.5], [0, 0]],
  [[-e, 47], [e, 47]], [[-e, 29], [e, 29]], [[-e, 10.5], [e, 10.5]],
  [[-24, 66], [-24, -22], [24, -22], [24, 66]], [[0, 66], [-24, 66]], [[0, 66], [24, 66]], [[-24, -13], [-12, -13]], [[24, -6.5], [12, -6.5]],
];
const OUTER: P[][] = [[[-48, 47], [-48, 29], [-48, 10.5], [-48, -22], [-48, -40], [-24, -40], [0, -40], [24, -40], [48, -40], [48, -22], [48, 10.5], [48, 29], [48, 47]], [[-48, -22], [-24, -22], [-24, -40]], [[48, -22], [24, -22], [24, -40]]];
/** 巷子之間的空地，每塊放一間房子。中間六塊會挑一塊當市集（老樹、蕨叢、矮牆，大村莊的第二座塔也在這裡）；兩側六塊會挑一塊空著 */
const INNER: P[] = [[-12, 56.5], [12, 56.5], [-12, 38], [12, 38], [-12, 19.75], [12, 19.75]], SIDES: P[] = [[-36, 56.5], [36, 56.5], [-36, 38], [36, 38], [-36, 19.75], [36, 19.75]];
/** 直著擺的地。後面幾塊只有大村莊才有 */
const TALL: P[] = [[-36, -5], [36, -5]], TALL2: P[] = [[-57.8, 38], [57.8, 38], [-57.8, 3], [57.8, 3]], NORTH: P[] = [[-36, -31], [-12, -31], [12, -31], [36, -31]];
/** 倉庫的院子：四面圍牆，三個入口。正門有人守，兩側是小門 */
const YARD = { l: -17, r: 17, t: -18, b: 6 }, STORE = { x: 4, z: -14, w: 16, d: 6, roof: 2 };
const WALLS: [P, P][] = [[[-17, 6], [-5, 6]], [[5, 6], [17, 6]], [[17, 6], [17, -2.5]], [[17, -10.5], [17, -18]], [[17, -18], [-17, -18]], [[-17, -18], [-17, -17]], [[-17, -9], [-17, 6]], [[5, -3.5], [5, 0]]]; // 最後一段是院子裡的斷牆
/** 箱子旁邊一道比較高的牆：後面照不到塔上的燈，拆到一半退幾步就躲得到 */
const SHADE: P[] = [[0.8, -4.7], [1.1, -5.5]];
/** 可以偷的東西放在哪 */
const PRIZE = { x: -2, z: -4 }, BELL = { x: -13.5, z: 2.6 };
/** 塔上的燈照過的路線，走完接回第一點。每一圈三十幾秒，經過箱子一次 */
const SWEEP: P[] = [[-2, -4], [-17, -13], [-24, 8], [-24, 45], [24, 45], [24, 10.5], [0, 10.5], [0, 45], [0, 8]];
/** 第二座塔的燈：照村子外圈和南邊的入口，不照箱子 */
const SWEEP2: P[] = [[0, 60], [-24, 66], [-36, 47], [-48, 47], [-48, 29], [0, 29], [48, 29], [48, 47], [24, 66]];
/** 看守：元素、等級、巡邏路線。走到每一點會停下來張望，再往下一點，最後一點接回第一點。只有一個點就是站崗，face 是面向 */
const GUARDS: { el: Element; level: 1 | 2; route: P[]; face?: number }[] = [
  { el: 'fire', level: 1, route: [[0, 60], [0, 47], [-24, 47], [-24, 29], [0, 29], [0, 47]] },
  { el: 'stone', level: 1, route: [[24, 47], [24, 10.5], [2, 10.5], [2, 29], [24, 29]] },
  { el: 'water', level: 1, route: [[-24, 10.5], [-24, -22], [24, -22], [24, 10.5], [24, -22], [-24, -22]] },
  { el: 'bolt', level: 1, route: [[-12, -7], [-12, 3], [12, 3], [12, -7], [24, -7], [24, -22], [-24, -22], [-24, -13], [-12, -13]] },
  { el: 'wind', level: 2, route: [[0, 3], [0, 10.5], [10, 10.5], [0, 10.5]] },
  { el: 'water', level: 1, route: [[24, 66], [-24, 66], [-24, 47], [24, 47]] },
  { el: 'stone', level: 1, route: [[-24, 29], [24, 29], [24, 10.5], [-24, 10.5]] },
  { el: 'fire', level: 2, route: [[20, -22], [-20, -22]] },
];
/** 大村莊多兩個，走倉庫北邊的巷子。南邊的入口和兩側留給第二座塔的燈，不然每條路都有人 */
const MORE: typeof GUARDS = [{ el: 'stone', level: 1, route: [[48, -22], [48, -40], [0, -40], [48, -40]] }, { el: 'wind', level: 1, route: [[-48, -22], [-48, -40], [-24, -40], [-24, -22]] }];
/* 院子的看守（雷）繞院子半圈就從側門出去，沿北邊的路繞一大圈才回來，這段時間箱子旁沒有人。大門的哨兵（風）在門口來回，每二十幾秒進來看一眼。想要更長的空檔，就在別處弄出聲音或讓塔燈照到，把他引開。
   他在院子裡時走ㄇ字形，不會繞到箱子後面，所以箱子北邊可以展開迷彩躲他 */
/** 躲的地方：蕨叢，和跨得過去的矮掩體 */
const FERNS: P[] = [[28, 8], [-21, -17], [21, -15], [-39, 12], [30, 66], [21.2, 60], [-28, 20]], LOWS: P[] = [[-9, -0.5], [-9.5, -11], [30, 30], [-29, 50]];
/** 市集裡的東西，位置從市集中心算 */
const MARKET = { ferns: [[5, 3], [-8, 0]] as P[], lows: [[4, -3], [-3.5, -4.2], [6.5, 4.8]] as P[], tree: [-1.5, 0.5] as P, tower: [4.5, 0] as P };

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
  relief(seed, 0.3); const size = sizeOf(seed), V = size > 1 ? BIG : SMALL, RIM = V.rim, LANES = [...lanesOf(V.side), ...(size > 1 ? OUTER : [])], R = rng(seed + 77), flip = seed % 2 ? -1 : 1, at = (p: P): P => [p[0] * flip, p[1]], obstacles: Obstacle[] = [], paths = LANES.map(l => l.map(at)), off = (x: number, z: number) => roadDist(paths, x, z);
  const add = (kind: Kind, x: number, z: number, r: number, h: number, rot = R() * 6.28) => { obstacles.push({ kind, x, z, r, h, rot, id: obstacles.length }); };
  // 1. 外圍岩壁
  const ring = Math.round(RIM.r * 1.66); for (let i = 0; i < ring; i++) { const a = i / ring * Math.PI * 2, d = RIM.r + 2 + R() * 2; add('cliff', RIM.x + Math.cos(a) * d, RIM.z + Math.sin(a) * d, 3 + R() * 0.9, 6 + R() * 6); }
  // 2. 房子和圍牆。形狀從袋子裡輪流抽，一袋抽完才換新的一袋，所以每座村莊各種形狀都看得到
  let bag: string[] = []; const pull = () => { if (!bag.length) bag = Object.keys(SHAPES).filter(k => k !== 'one').map(k => [R(), k] as const).sort((a, b) => a[0] - b[0]).map(x => x[1]); return bag.pop()!; }, coin = () => R() < 0.5;
  const market = INNER[Math.floor(R() * INNER.length)], empty = SIDES[Math.floor(R() * SIDES.length)], raise = (p: P, swap: boolean) => build(pull(), p[0] * flip, p[1], Math.floor(R() * 3), { fx: coin(), fz: coin(), swap });
  const houses: House[] = [...[...INNER, ...SIDES, ...(size > 1 ? NORTH : [])].filter(p => p !== market && p !== empty).map(p => raise(p, false)), ...[...TALL, ...(size > 1 ? TALL2 : [])].map(p => raise(p, true)), build('one', STORE.x * flip, STORE.z, STORE.roof, { w: STORE.w, d: STORE.d })];
  for (const b of houses) for (const c of footprint(b)) add('house', c.x, c.z, c.r, b.h, 0);
  for (const [p, q] of WALLS) { const [a, b] = [at(p), at(q)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 1.3)); for (let i = 0; i <= n; i++) add('wall', a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 0.85, 2.6 + R() * 0.5, a[0] === b[0] ? Math.PI / 2 : 0); } // 院子的圍牆：大巫師撞得倒，有跳躍腿就跳得過去
  for (const p of SHADE) { const [x, z] = at(p); add('wall', x, z, 0.85, 3.7, Math.PI / 2); }
  const inMarket = (p: P): P => [market[0] + p[0], market[1] + p[1]];
  for (const p of [...LOWS, ...MARKET.lows.map(inMarket)]) { const [x, z] = at(p); add('low', x, z, 1.3 + R() * 0.3, 1.15); }
  for (const p of [inMarket(MARKET.tree), empty]) { const [x, z] = at(p); add('moss', x, z, 1.75, 12); } // 市集和空地的老樹
  // 3. 樹和石頭只長在巷子和房子以外
  const ferns: Spot[] = [...FERNS, ...MARKET.ferns.map(inMarket)].map(p => ({ x: p[0] * flip, z: p[1], r: 3.2 })), prize = { x: PRIZE.x * flip, z: PRIZE.z }, inYard = (x: number, z: number) => x > YARD.l - 5 && x < YARD.r + 5 && z > YARD.t - 5 && z < YARD.b + 5;
  const grow = (n: number, kind: Kind, r: () => number, h: () => number) => { for (let i = 0, tries = 0; i < n && tries < n * 40; tries++) { const a = R() * 6.28, d = Math.sqrt(R()) * (RIM.r + 24), x = RIM.x + Math.cos(a) * d, z = RIM.z + Math.sin(a) * d, s = r(); if (Math.hypot(x, z) < RADIUS && !inYard(x, z) && off(x, z) > s + 5 && Math.hypot(x - home.x, z - home.z) > home.r + 7 + s && ferns.every(f => Math.hypot(f.x - x, f.z - z) > f.r + s) && obstacles.every(o => Math.hypot(o.x - x, o.z - z) > o.r + s + (d > RIM.r ? 2 : 4.5))) { add(kind, x, z, s, h()); i++; } } };
  grow(14, 'moss', () => 1.75, () => 12); grow(12, 'rock', () => 2.2 + R(), () => 4.5 + R()); grow(120, 'pine', () => 0.95 + R() * 0.4, () => 15 + R() * 8);
  for (const [x, z, r] of [[-8.6, -1, 1.9], [-8.6, 2.4, 1.9], [9.2, -2.4, 1.9]]) add('base', home.x + x, home.z + z, r, 3, 0);
  // 門：外面兩步都空著、開得到的才算，不然人會卡在屋子和樹中間。每間最多兩扇，開在不同方向
  const blocks = obstacles.filter(solid), go = reachable(obstacles), clear = (x: number, z: number) => blocks.every(o => Math.hypot(o.x - x, o.z - z) > o.r + 0.4), doors: Door[] = [];
  houses.forEach((b, n) => {
    const all = b.walls.flatMap((w, wall) => Array.from({ length: baysOf(w) }, (_, bay) => ({ wall, bay, w, sort: R() }))).sort((a, c) => a.sort - c.sort), good = all.filter(({ w, bay }) => { const p = onWall(w, bay, 1.6), q = [2.7, 3.7].map(k => onWall(w, bay, k)); return clear(p.x, p.z) && q.some(k => go(k.x, k.z)); }), one = good[0], two = one && good.find(d => d.w.nx !== one.w.nx || d.w.nz !== one.w.nz);
    for (const d of [one, two]) if (d) { const p = onWall(d.w, d.bay, 1); b.doors.push({ wall: d.wall, bay: d.bay }); doors.push({ x: p.x, z: p.z, face: Math.atan2(-d.w.nx, -d.w.nz), house: n }); } if (!one) b.doors.push({ wall: all[0].wall, bay: all[0].bay });
  });
  // 4. 看守
  const turnOf = rng(seed + 311), spawns: Spawn[] = [...GUARDS, ...(size > 1 ? MORE : [])].map(g => { const all = g.route.map(at).map(flat), from = Math.floor(turnOf() * all.length), route = [...all.slice(from), ...all.slice(0, from)]; // 每一局從路線上不同的點開始，所以不能背時間，要用看的
    return { el: g.el, level: g.level, x: route[0].x, z: route[0].z, face: g.face ?? 0, group: 1, route }; });
  const solidOnes = obstacles.filter(solid), cross = LANES.flat(), e = V.side, posts = [...cross, ...[-24, 24].flatMap((x): P[] => [47, 29, 10.5, -7, -13].map((z): P => [x, z])), [0, 47], [0, 29], [-12, -5], [12, 2], [-12, 2], [-4, 1.5], [-e, 66], [e, 66], [-e, -12], [e, -12]].map(p => flat(at(p as P)));
  const pickups = [[-41, 47, 'repair'], [42, 29, 'cell'], [-30, -20, 'cell'], [30, -20, 'repair'], ...(size > 1 ? [[0, -40, 'repair'], [-48, 20, 'cell']] : [])].map(([x, z, kind]) => ({ kind: kind as 'repair' | 'cell', x: (x as number) * flip, z: z as number, taken: false }));
  const spots = ([[-24, 47, 9], [24, 29, 9], [0, 29, 9], [0, -5, 13]] as [number, number, number][]).map(([x, z, r], i) => ({ x: x * flip, z, r, band: (i > 2 ? 1 : 0) as 0 | 1 })); // 只用來分配霧和植物的顏色
  const tower = flat(at(inMarket(MARKET.tower))), bell = flat(at([BELL.x, BELL.z])), lamps = [{ ...bell, route: SWEEP.map(at).map(flat) }, ...(size > 1 ? [{ ...tower, route: SWEEP2.map(at).map(flat) }] : [])];
  return {
    seed, size, key: `village-${seed}`, tries: 1, obstacles, ferns, pickups, spawns, camps: spots, clearings: [{ ...home, r: 7 }, { x: 0, z: -4, r: 16 }], paths, gate: { x: 0, z: -(RADIUS - 2) }, roadDist: off,
    houses, doors, prize, bell, lamps, via: guide(solidOnes, posts), toGate: () => ({ steps: [], length: 0 }),
  };
}
/** 這張地圖哪裡不能玩。空的就是可以 */
export function villageFlaws(w: World) {
  const bad: string[] = [], go = reachable(w.obstacles), solidOnes = w.obstacles.filter(solid);
  for (const p of [...w.spawns, ...w.pickups, w.prize!]) if (!go(p.x, p.z)) bad.push(`開不到 ${p.x},${p.z}`);
  for (const s of w.spawns) s.route!.forEach((a, i, l) => { const b = l[(i + 1) % l.length]; const o = solidOnes.find(o => gap(o.x, o.z, a.x, a.z, b.x, b.z) < o.r + 0.6); if (o) bad.push(`${s.el}看守的路被${o.kind}擋住 ${a.x},${a.z} 到 ${b.x},${b.z}`); });
  if (w.doors.length < w.houses.length) bad.push(`門太少 ${w.doors.length}`); for (const b of w.houses) if (!w.doors.some(d => w.houses[d.house] === b)) bad.push(`${b.shape}形房子沒有門開得出來 ${b.x},${b.z}`);
  return bad;
}
