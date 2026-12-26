/** 房子：用一樣大的方塊拼起來，像俄羅斯方塊。這裡只算位置：碰撞的圓、外牆、屋脊、門。畫面（town.ts）照著這些資料蓋，兩邊才不會對不起來。
 *  想要新的形狀，在 SHAPES 加一筆就好。 */
export type Cell = [number, number];
/** 一段外牆：中心、朝外的方向、長度。l、r：這一頭是凸出來的轉角，more：右邊還接著同一面牆 */
export interface Wall { x: number; z: number; nx: number; nz: number; len: number; l: boolean; r: boolean; more: boolean }
/** 一段屋脊：中心、長度、屋頂半寬、轉幾度。a、b：這一頭是山牆（不是接到別的屋頂裡） */
export interface Ridge { x: number; z: number; len: number; half: number; turn: number; a: boolean; b: boolean }
export interface House { x: number; z: number; w: number; d: number; h: number; roof: number; shape: string; cells: { x: number; z: number; w: number; d: number }[]; walls: Wall[]; ridges: Ridge[]; doors: { wall: number; bay: number }[] }
/** 門：x、z 是門口外面一步的地方，face 是走出來的方向，house 是第幾間 */
export interface Door { x: number; z: number; face: number; house: number }
/** 一格多大，公尺。兩格深三格寬剛好放進巷子之間 */
export const CELL = 5.2;
interface Shape { cells: Cell[]; /** 屋脊從哪一格到哪一格，兩頭是不是山牆，wide：橫跨兩格的大屋頂 */ ridges: { from: Cell; to: Cell; a: boolean; b: boolean; wide?: boolean }[] }
const bar = (n: number, z = 0, x = 0) => ({ from: [x, z] as Cell, to: [x + n - 1, z] as Cell, a: true, b: true }), stub = (x: number) => ({ from: [x, 0] as Cell, to: [x, 1] as Cell, a: false, b: true });
export const SHAPES: Record<string, Shape> = {
  I: { cells: [[0, 0], [1, 0], [2, 0]], ridges: [bar(3)] },
  L: { cells: [[0, 0], [1, 0], [2, 0], [0, 1]], ridges: [bar(3), stub(0)] },
  T: { cells: [[0, 0], [1, 0], [2, 0], [1, 1]], ridges: [bar(3), stub(1)] },
  Z: { cells: [[0, 0], [1, 0], [1, 1], [2, 1]], ridges: [bar(2), bar(2, 1, 1), { from: [1, 0], to: [1, 1], a: false, b: false }] },
  O: { cells: [[0, 0], [1, 0], [0, 1], [1, 1]], ridges: [{ from: [0, 0.5], to: [1, 0.5], a: true, b: true, wide: true }] },
  U: { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]], ridges: [bar(3), stub(0), stub(2)] },
  /** 單獨一格，給倉庫用 */ one: { cells: [[0, 0]], ridges: [bar(1)] },
};
/** 蓋一間。fx、fz：左右、前後對調；swap：直的擺；w、d：一格多大 */
export function build(shape: string, x: number, z: number, roof: number, o: { fx?: boolean; fz?: boolean; swap?: boolean; w?: number; d?: number } = {}): House {
  const S = SHAPES[shape], w = o.w ?? CELL, d = o.d ?? CELL, turnCell = ([i, j]: Cell): Cell => { const a = o.fx ? -i : i, b = o.fz ? -j : j; return o.swap ? [b, a] : [a, b]; }, raw = S.cells.map(turnCell);
  const mid = (k: 0 | 1) => (Math.min(...raw.map(c => c[k])) + Math.max(...raw.map(c => c[k]))) / 2, mx = mid(0), mz = mid(1), px = (i: number) => x + (i - mx) * w, pz = (j: number) => z + (j - mz) * d, has = (i: number, j: number) => raw.some(c => c[0] === i && c[1] === j), size = (k: 0 | 1) => (Math.max(...raw.map(c => c[k])) - Math.min(...raw.map(c => c[k])) + 1) * (k ? d : w);
  const walls: Wall[] = []; for (const [i, j] of raw) for (const [nx, nz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    if (has(i + nx, j + nz)) continue; const tx = nz, tz = -nx, free = (s: number) => !has(i + tx * s, j + tz * s) && !has(i + tx * s + nx, j + tz * s + nz); // 站在牆外看，右手邊是 (tx, tz)
    walls.push({ x: px(i) + nx * w / 2, z: pz(j) + nz * d / 2, nx, nz, len: nz ? w : d, l: free(-1), r: free(1), more: has(i + tx, j + tz) && !has(i + tx + nx, j + tz + nz) });
  }
  const ridges = S.ridges.map(r => { const p = turnCell(r.from), q = turnCell(r.to), along = o.swap ? r.from[1] === r.to[1] ? 1 : 0 : r.from[0] !== r.to[0] || r.from[1] === r.to[1] ? 0 : 1; // 0：屋脊沿著 x，1：沿著 z
    const step = along ? d : w, wide = (along ? w : d) * (r.wide ? 2 : 1), c0 = along ? pz(p[1]) : px(p[0]), c1 = along ? pz(q[1]) : px(q[0]), up = c1 > c0 || (c1 === c0), lo = Math.min(c0, c1), hi = Math.max(c0, c1), a = up ? r.a : r.b, b = up ? r.b : r.a, s = lo - (a ? step / 2 : 0), e = hi + (b ? step / 2 : 0);
    return along ? { x: px(p[0]), z: (s + e) / 2, len: e - s, half: wide / 2, turn: -Math.PI / 2, a, b } : { x: (s + e) / 2, z: pz(p[1]), len: e - s, half: wide / 2, turn: 0, a, b }; });
  return { x, z, w: size(0), d: size(1), h: 3.6, roof, shape, cells: raw.map(([i, j]) => ({ x: px(i), z: pz(j), w, d })), walls, ridges, doors: [] };
}
/** 碰撞都是圓，所以沿著外牆擺一圈圓來代替方形 */
export function footprint(b: House): { x: number; z: number; r: number }[] {
  const r = 1.7, out: { x: number; z: number; r: number }[] = [], has = (x: number, z: number) => b.cells.some(c => Math.abs(c.x - x) < c.w / 2 && Math.abs(c.z - z) < c.d / 2), edge = (x: number, z: number) => [-2.2, 0, 2.2].some(u => [-2.2, 0, 2.2].some(v => !has(x + u, z + v)));
  const put = (x: number, z: number) => { if (edge(x, z)) out.push({ x, z, r }); };
  for (const c of b.cells) {
    const nx = Math.ceil((c.w - r * 2) / 2.2), nz = Math.ceil((c.d - r * 2) / 2.2), X = (i: number) => c.x - c.w / 2 + r + (c.w - r * 2) * i / nx, Z = (k: number) => c.z - c.d / 2 + r + (c.d - r * 2) * k / nz;
    for (let i = 0; i <= nx; i++) for (let k = 0; k <= nz; k++) if (i === 0 || k === 0 || i === nx || k === nz) put(X(i), Z(k));
    if (has(c.x + c.w, c.z)) for (const k of [0, nz]) put(c.x + c.w / 2, Z(k)); if (has(c.x, c.z + c.d)) for (const i of [0, nx]) put(X(i), c.z + c.d / 2); // 兩格相接的地方補一個，不然光和子彈會從縫裡穿過去
  }
  return out;
}
/** 一段牆分成幾格，柱子立在格線上，門和窗在格子中間 */
export const baysOf = (w: Wall) => Math.max(1, Math.round(w.len / 2.6));
/** 牆上第 bay 格的中心，往外 out 公尺 */
export const onWall = (w: Wall, bay: number, out: number) => { const u = -w.len / 2 + w.len * (bay + 0.5) / baysOf(w); return { x: w.x + w.nz * u + w.nx * out, z: w.z - w.nx * u + w.nz * out }; };
