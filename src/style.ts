/** 畫面風格開關：像素版和寫實版共用規則、地圖和光影，只有貼圖、模型和材質不同。 */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { noise, rng } from './world';

/** lite：手機用的省電畫質，陰影較粗、沒有角落陰影 */
export const style = { real: false, lite: false };
/** 寫實貼圖附帶的表面性質：凹凸、粗糙度、金屬感 */
export const phys = new WeakMap<T.Texture, { bump?: T.Texture; bumpScale?: number; varied?: boolean; roughness: number; metalness: number }>();
export function surf(map: T.Texture, o: T.MeshStandardMaterialParameters = {}): T.MeshLambertMaterial | T.MeshStandardMaterial {
  const plain = style.lite && !((phys.get(map)?.metalness ?? 0) > 0.2 || phys.get(map)?.varied); // 手機的寫實版：只有車身和金屬用完整的反光材質，地面和樹石用省電的
  if (!style.real || plain) { const { roughness: _r, metalness: _m, ...rest } = o; return new T.MeshLambertMaterial({ map, ...(rest as T.MeshLambertMaterialParameters) }); } const p = phys.get(map);
  const skin = p?.bump && p.varied ? { roughness: 1, metalness: 1, roughnessMap: p.bump, metalnessMap: p.bump } : { roughness: p?.roughness ?? 0.85, metalness: p?.metalness ?? 0 };
  return new T.MeshStandardMaterial({ map, ...skin, ...(p?.bump && !style.lite ? { bumpMap: p.bump, bumpScale: p.bumpScale ?? 1 } : {}), ...o });
}
/** 依每個三角面朝哪邊，把貼圖從正面投影上去。不規則的石頭和圓角方塊都能用 */
export function boxUV(g: T.BufferGeometry, density: number, off = 0) {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
  for (let i = 0; i < p.count; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c); const x = Math.abs(b.x), y = Math.abs(b.y), z = Math.abs(b.z); for (let k = i; k < i + 3; k++) { const X = p.getX(k), Y = p.getY(k), Z = p.getZ(k); uv[k * 2] = (x > y && x > z ? Z : X) * density + off; uv[k * 2 + 1] = (y > x && y > z ? Z : Y) * density + off * 0.7; } }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); return g;
}
/** 圓角方塊：邊緣會反光，看起來才像真的鈑金 */
export function roundBox(w: number, h: number, d: number, density: number, off: number) { const m = Math.min(w, h, d), g = new RoundedBoxGeometry(w, h, d, m > 0.3 && Math.max(w, h, d) > 0.9 ? 2 : 1, Math.min(0.07, m * 0.3)); g.clearGroups(); return boxUV(g.index ? g.toNonIndexed() : g, density, off); }
const n3 = (x: number, y: number, z: number, f: number) => (noise(x * f + 31, y * f + z * f * 0.7 + 17) + noise(z * f + 57, y * f - x * f * 0.6 + 91)) / 2 - 0.5;
/** 天然石頭：把球擠成偏方的形狀，再疊幾層凹凸。strata 是岩層的明顯程度 */
export function rockGeo(seed: number, boxy: number, strata: number, density: number, detail = 9) {
  const g = mergeVertices(new T.IcosahedronGeometry(1, detail).deleteAttribute('uv').deleteAttribute('normal')), p = g.attributes.position, v = new T.Vector3(), r = rng(seed), o = r() * 50;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const e = 1 - boxy, q = Math.max(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)); v.multiplyScalar(e + boxy / q * 0.85); const ledge = strata * (noise(Math.floor(v.y * 7 + n3(v.x, v.y, v.z, 1.5) * 3) * 3.7 + o, 5) - 0.5), k = 1 + n3(v.x + o, v.y, v.z, 1.3) * 0.6 + n3(v.x, v.y + o, v.z, 3.5) * 0.24 + n3(v.x, v.y, v.z + o, 9) * 0.09; v.x *= k + ledge; v.z *= k + ledge; v.y *= 1 + n3(v.x + o, 3, v.z, 1.6) * 0.4; p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return boxUV(g.toNonIndexed(), density, r());
}
/** 樹葉片的法線改成從中心往外，整叢看起來才是圓的 */
export function puff(g: T.BufferGeometry, cx: number, cy: number, cz: number) { const p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.set(p.getX(i) - cx, p.getY(i) - cy, p.getZ(i) - cz).normalize(); v.y += 0.5; v.normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g; }
