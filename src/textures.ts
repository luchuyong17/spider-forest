/** 像素貼圖：每張都是程式畫的小圖，放大時保持方塊感（NearestFilter）。 */
import * as T from 'three';
import { realTextures } from './realtex';
import { style } from './style';
import { noise, rng, RADIUS, ground, type World } from './world';

export const hex = (n: number): [number, number, number] => [(n >> 16) & 255, (n >> 8) & 255, n & 255];
type Px = (x: number, y: number, r: () => number) => [number, number, number, number?] | number;
/** 逐像素畫一張 size×size 的貼圖 */
export function paint(size: number, f: Px, seed = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d')!, d = g.createImageData(size, size), r = rng(seed);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const v = f(x, y, r), p = typeof v === 'number' ? hex(v) : v, i = (y * size + x) * 4; d.data[i] = p[0]; d.data[i + 1] = p[1]; d.data[i + 2] = p[2]; d.data[i + 3] = p[3] ?? 255; }
  g.putImageData(d, 0, 0); return pixelTex(c);
}
export function pixelTex(c: HTMLCanvasElement) {
  const t = new T.CanvasTexture(c); t.magFilter = T.NearestFilter; t.minFilter = T.NearestMipmapLinearFilter; t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const shade = (n: number, k: number): [number, number, number] => { const [a, b, c] = hex(n); return [a * k, b * k, c * k]; };
const pick = (list: number[], v: number) => list[Math.min(list.length - 1, Math.floor(v * list.length))];

/** 鋼板：底色分塊＋接縫＋鉚釘＋鏽斑 */
const plate = (cols: number[], rust: number, seed: number, patch = 9) => paint(64, (x, y, r) => {
  const n = noise(x / patch + seed * 9, y / patch + seed * 5) * 0.8 + noise(x / 4, y / 4 + seed) * 0.2;
  let c = pick(cols, Math.max(0, Math.min(0.999, (n - 0.2) * 1.6))), k = 0.86 + r() * 0.2;
  const sx = x % 32, sy = y % 16; if (sx === 0 || sy === 0) k *= 0.55; else if (sx === 1 || sy === 1) k *= 1.2;
  if ((sx === 3 || sx === 29) && (sy === 3 || sy === 13)) k *= 1.45;
  if (noise(x / 5 + seed * 31, y / 3 + 7) > 0.93 - rust * 0.4) c = r() < 0.5 ? 0x5c3722 : 0x74462a;
  return shade(c, k);
}, seed);
/** 垃圾山：每 2 到 5 像素換一片顏色，像照片裡那座山 */
const junk = (seed: number) => paint(64, (x, y, r) => {
  const row = Math.floor(y / 4), w = 5 + Math.floor(noise(row * 3.1, seed) * 8), col = Math.floor((x + row * 3) / w), v = noise(col * 7.3 + seed, row * 5.7);
  const v2 = noise(col * 3.3, row * 9.1 + seed * 3), c = v2 > 0.86 ? 0x3d7fa3 : v2 > 0.78 ? 0xd6a13a : v2 < 0.14 ? 0xcfc6b4 : pick([0x3c3a3f, 0xb8432a, 0x5a4638, 0xd0552f, 0x6b6250, 0x8a3a28, 0x7b7480], v);
  const e = (x + row * 3) % w === 0 || y % 4 === 0 ? 0.62 : 1; return shade(c, e * (0.85 + r() * 0.25));
}, seed);
const camo = (seed: number) => plate([0x6e5639, 0x8a6f49, 0xb8996a, 0xcdb184, 0xb8996a, 0x8a6f49], 0.1, seed, 11);

export interface Livery { name: string; a: T.Texture; b: T.Texture; leg: T.Texture }
export const makeTextures = () => style.real ? realTextures() : pixelTextures();
function pixelTextures() {
  const bark = (base: number[], moss: number, seed: number) => paint(64, (x, y, r) => {
    const ridge = noise(x / 3.2 + seed, y / 17), m = noise(x / 9 + seed * 3, y / 11);
    if (m > 1 - moss) return shade(pick([0x3f5a22, 0x55732b, 0x6d8a35, 0x47632a], noise(x / 2, y / 2 + seed)), 0.8 + r() * 0.35);
    return shade(pick(base, ridge), (ridge < 0.3 ? 0.55 : 0.9) + r() * 0.2);
  }, seed);
  const leaf = (cols: number[], seed: number) => paint(64, (x, y, r) => { // 針葉：往下垂的鋸齒，縫隙透明
    const col = Math.floor(x / 4), drop = 0.62 + noise(col * 3.7 + seed, 1) * 0.38, v = 1 - y / 64; // v 1=上緣
    const gap = noise(x / 2.2 + seed, y / 5) < 0.24 && y > 14; if (1 - v > drop || gap) return [0, 0, 0, 0];
    return [...shade(pick(cols, noise(x / 3, y / 6 + seed) * 0.8 + v * 0.2), 0.7 + r() * 0.3 + v * 0.15), 255] as [number, number, number, number];
  }, seed);
  return {
    liveries: [
      { name: '沙漠迷彩', a: camo(2), b: camo(5), leg: plate([0x8a6f49, 0xb8996a, 0xcdb184], 0.15, 4) },
      { name: '紅橘鏽甲', a: plate([0x8e3320, 0xb8412a, 0xcf5230, 0xc24a2c, 0x5a5a34], 0.35, 3), b: plate([0x4a4c30, 0x5d5f3a, 0x6d6a44, 0x565234], 0.35, 6), leg: plate([0xa53c26, 0xcf5230, 0x5d5f3a], 0.4, 8) },
      { name: '垃圾拼裝', a: junk(3), b: junk(11), leg: junk(17) },
    ] as Livery[],
    metal: plate([0x3a3a3c, 0x4a4844, 0x57534c], 0.3, 12), dark: paint(32, (x, y, r) => shade(0x232326, 0.8 + r() * 0.5), 5),
    brass: plate([0x7a5a2a, 0xa37a38, 0xc49a4c], 0.1, 14),
    tyre: paint(32, (x, y, r) => shade((x + (y % 8 < 4 ? 2 : 0)) % 8 < 3 ? 0x141416 : 0x34332f, 0.85 + r() * 0.35), 6),
    hub: paint(32, (x, y, r) => { const d = Math.hypot(x - 15.5, y - 15.5), a = Math.atan2(y - 15.5, x - 15.5); return shade(d > 14 ? 0x222222 : d > 12 ? 0x77736a : d < 4 ? 0x8c877a : Math.cos(a * 8) > 0.3 ? 0x5d5a53 : 0x2b2a28, 0.85 + r() * 0.25); }, 7),
    hazard: paint(32, (x, y, r) => shade((x + y) % 16 < 8 ? 0xc99a2e : 0x26241f, 0.75 + r() * 0.35), 15),
    wood: paint(64, (x, y, r) => shade(pick([0x5a4028, 0x6e5034, 0x7d5d3c], noise(x / 14, Math.floor(y / 8) * 3.3)), (y % 8 === 0 ? 0.5 : 0.85) + r() * 0.2), 8),
    glass: paint(16, (x, y, r) => shade(x + y < 11 ? 0x6b93a0 : 0x2f4954, 0.9 + r() * 0.15), 9),
    solar: paint(32, (x, y, r) => shade(x % 8 === 0 || y % 8 === 0 ? 0x9aa6b8 : 0x27407a, 0.85 + r() * 0.3), 10),
    pine: bark([0x2a2019, 0x3d2d22, 0x54402f, 0x3a2c22], 0.24, 21), moss: bark([0x2c2a1a, 0x443a26, 0x3a3a20], 0.68, 25),
    leafA: leaf([0x142a20, 0x1f3f2b, 0x2d5534, 0x3f6b3c], 31), leafB: leaf([0x26401c, 0x3d5f24, 0x5a7c30, 0x7c9a40], 37),
    stone: paint(64, (x, y, r) => { const c = noise(x / 7, y / 5 + 9) * 0.7 + noise(x / 2.5, y / 2.5) * 0.3; return shade(pick([0x4c514c, 0x656a62, 0x7b7f74, 0x8d9084], c), (noise(x / 13 + 3, y / 3) < 0.2 ? 0.6 : 0.88) + r() * 0.18); }, 41),
    brick: paint(64, (x, y, r) => { const row = Math.floor(y / 8), xx = (x + (row % 2) * 8) % 16; if (y % 8 === 0 || xx === 0) return shade(0x2b2d28, 0.9 + r() * 0.2); const v = noise(Math.floor((x + (row % 2) * 8) / 16) * 5.1, row * 3.3); return shade(v > 0.72 ? 0x5d7336 : pick([0x5f625a, 0x74766b, 0x85857a], v), 0.85 + r() * 0.25); }, 43),
    grass: paint(32, (x, y, r) => { const b = Math.floor(x / 2), top = 4 + noise(b * 5.1, 3) * 22, lean = Math.floor((32 - y) / 11); return y > top && (b + lean) % 2 === 0 ? [...shade(pick([0x2f4a22, 0x49682b, 0x6b8436, 0x8c9a4a], (32 - y) / 32 * 0.9 + r() * 0.1), 0.9), 255] as [number, number, number, number] : [0, 0, 0, 0]; }, 45),
    fern: paint(32, (x, y, r) => { const cx = Math.abs(x - 15.5), h = 31 - y, w = Math.max(0, 13 * Math.sin(Math.min(1, h / 31) * Math.PI) * (h % 4 < 2 ? 1 : 0.35)); return cx < w || cx < 1 ? [...shade(pick([0x35602a, 0x4b8034, 0x6ea142], h / 32 * 0.8 + r() * 0.2), 0.95), 255] as [number, number, number, number] : [0, 0, 0, 0]; }, 47),
    glow: (() => { const t = paint(32, (x, y) => { const d = Math.hypot(x - 15.5, y - 15.5) / 15.5, a = Math.max(0, 1 - d); return [255, 255, 255, Math.floor(a * a * 8) / 8 * 255]; }); return t; })(),
    soft: paint(32, (x, y) => { const a = Math.max(0, 1 - Math.hypot(x - 15.5, y - 15.5) / 15.5); return [255, 255, 255, a * a * 255]; }),
    shaft: paint(32, (x, y) => [255, 255, 255, Math.sin(x / 31 * Math.PI) * (0.35 + 0.65 * noise(x / 3, 1)) * Math.min(1, y / 8) * Math.min(1, (31 - y) / 12) * 255]),
  };
}
export type Tex = ReturnType<typeof pixelTextures>;

/** 整片地面一張圖：泥土路、落葉、青苔 */
export function groundTexture(world: World, size = style.lite ? 1024 : style.real ? 1536 : 2048) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d')!, d = g.createImageData(size, size), r = rng(99), span = (RADIUS + 14) * 2;
  // 路的距離算起來慢，先算粗格再內插
  const N = 200, pd = new Float32Array((N + 1) ** 2); for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = i / N * span - span / 2, z = j / N * span - span / 2; pd[j * (N + 1) + i] = Math.min(world.roadDist(x, z), ...world.clearings.map(q => Math.max(0, Math.hypot(x - q.x, z - q.z) - q.r * 0.45))); }
  const dirt = [0x3c2b1d, 0x4d3825, 0x5f4730, 0x6f5539].map(hex), moss = [0x22301a, 0x2f4220, 0x415629, 0x566b31].map(hex), dead = [0x5a3a20, 0x70482a, 0x85592f].map(hex);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const u = i / size * N, v = j / size * N, iu = u | 0, iv = v | 0, fu = u - iu, fv = v - iv, k = iv * (N + 1) + iu;
    const p = (pd[k] * (1 - fu) + pd[k + 1] * fu) * (1 - fv) + (pd[k + N + 1] * (1 - fu) + pd[k + N + 2] * fu) * fv;
    const x = i / size * span, z = j / size * span, n = noise(x * 0.9, z * 0.9), f = noise(x * 3.1 + 50, z * 3.1), rr = r();
    if (style.real) { // 寫實版：泥土和青苔平滑交界，細節交給重複貼圖
      const m = Math.max(0, Math.min(1, (p + (n - 0.5) * 3 + (f - 0.5) * 1.2 - 1.2) / 1.6)), b = noise(x * 0.22 + 9, z * 0.22), D = [92, 70, 48], G = b > 0.5 ? [72, 88, 38] : [56, 76, 36], o = (j * size + i) * 4, s = 0.8 + n * 0.3 + f * 0.15; for (let k = 0; k < 3; k++) d.data[o + k] = (D[k] + (G[k] - D[k]) * m) * s; d.data[o + 3] = 255; continue;
    }
    const set = p + (n - 0.5) * 3.2 < 1.9 ? dirt : f > 0.72 && rr < 0.6 ? dead : moss, q = set[Math.min(set.length - 1, Math.floor((n * 0.5 + f * 0.5) * set.length * 0.9 + rr * 0.8))], s = 0.85 + rr * 0.25, o = (j * size + i) * 4;
    d.data[o] = q[0] * s; d.data[o + 1] = q[1] * s; d.data[o + 2] = q[2] * s; d.data[o + 3] = 255;
  }
  g.putImageData(d, 0, 0); const t = pixelTex(c); if (style.real) { t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; } t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return { tex: t, span };
}
export { ground };
