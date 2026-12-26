/** 小地圖。用形狀分種類，顏色只表示元素：尖帽是魔法師，菱形是材料，十字是修理包，電池是電池，房子是領地，拱門是石門。
 *  邊緣只留領地、石門和「現在最該去的地方」，其他東西開到附近才出現。 */
import { config as C, elementInfo } from './config';
import { matColor, materials, nodes } from './tree';
import type { Sim } from './sim';
import { home } from './world';

const css = (n: number | string) => typeof n === 'string' ? n : `#${n.toString(16).padStart(6, '0')}`;
const DARK = '#0b1311', GOLD = '#ffc34d', RED = '#ff5a32';
type Shape = 'mage' | 'boss' | 'mat' | 'fix' | 'cell' | 'home' | 'gate' | 'car';
export interface Goal { x: number; z: number; text: string; color: string; /** 本身就有圖示的地方（領地、石門），閃圓圈就好 */ spot?: boolean }

/** 以原點為中心畫一個圖示，大小約 24 格。hollow 是只有外框，用在還沒發現你的魔法師 */
function icon(g: CanvasRenderingContext2D, s: Shape, color: string, hollow = false) {
  g.lineJoin = 'round'; g.beginPath();
  if (s === 'mage' || s === 'boss') { g.moveTo(1, -13); g.lineTo(7, 4); g.lineTo(13, 6); g.lineTo(13, 10); g.lineTo(-13, 10); g.lineTo(-13, 6); g.lineTo(-7, 4); g.closePath(); }
  else if (s === 'mat') { g.moveTo(0, -12); g.lineTo(9, 0); g.lineTo(0, 12); g.lineTo(-9, 0); g.closePath(); }
  else if (s === 'fix') { g.rect(-3.5, -10, 7, 20); g.rect(-10, -3.5, 20, 7); }
  else if (s === 'cell') { g.rect(-6, -8, 12, 18); g.rect(-3, -11, 6, 3); }
  else if (s === 'home') { g.moveTo(0, -14); g.lineTo(14, 0); g.lineTo(9, 0); g.lineTo(9, 12); g.lineTo(-9, 12); g.lineTo(-9, 0); g.lineTo(-14, 0); g.closePath(); }
  else if (s === 'gate') { g.rect(-13, -11, 26, 6); g.rect(-10, -5, 5, 16); g.rect(5, -5, 5, 16); }
  else { g.moveTo(0, -13); g.lineTo(9, 10); g.lineTo(0, 5); g.lineTo(-9, 10); g.closePath(); }
  g.strokeStyle = DARK; g.lineWidth = 6; g.stroke(); // 深色外框，疊在一起也分得開
  if (hollow) { g.fillStyle = DARK; g.fill(); g.strokeStyle = color; g.lineWidth = 3; g.stroke(); } else { g.fillStyle = color; g.fill(); }
  if (s === 'boss') { g.fillStyle = DARK; g.fillRect(-5, 0, 4, 4); g.fillRect(2, 0, 4, 4); }
}

/** 暫停畫面的圖例 */
export const legend: [Shape, string, boolean, string][] = [
  ['mage', '#ffffff', true, '魔法師，還沒發現你'], ['mage', '#ffffff', false, '魔法師，正在打你'], ['boss', RED, false, '大巫師'], ['mat', '#ffffff', false, '材料'],
  ['fix', '#ff7a5a', false, '修理包，車受傷才出現'], ['cell', '#7ff6ff', false, '電池，能量少才出現'], ['home', GOLD, false, '領地'], ['gate', '#aebbb4', false, '石門'],
];
export function legendIcon(shape: Shape, color: string, hollow: boolean) { const c = document.createElement('canvas'), g = c.getContext('2d')!; c.width = c.height = 40; g.translate(20, 20); g.scale(1.15, 1.15); icon(g, shape, color, hollow); return c; }

/** 有明確目的地時才指路，一次一個。平常亂晃找魔法師時沒有，也不指出魔法師在哪；被大巫師盯上時也沒有，那時候只管逃 */
export function goal(sim: Sim): Goal | null {
  const c = sim.car, far = (p: { x: number; z: number }) => Math.hypot(p.x - c.x, p.z - c.z), near = <T extends { x: number; z: number }>(l: T[]) => l.sort((a, b) => far(a) - far(b))[0] as T | undefined;
  if (sim.raid.on) {
    const thief = near(sim.raid.foes.filter(m => m.raid!.sack.length)); if (thief) return { x: thief.x, z: thief.z, text: '搶回材料', color: '#ffffff' };
    const n = sim.raid.next; if (n) return { x: n.x, z: n.z, text: '他們從這裡來', color: '#ff8a3c' };
    const foe = near([...sim.raid.foes]); return foe ? { x: foe.x, z: foe.z, text: '打退他們', color: '#ff8a3c' } : null;
  }
  const loot = sim.heist?.goal(); if (loot !== undefined) return loot;
  const G = sim.world.gate; if (sim.gateOpen) return { x: G.x, z: G.z, text: '開進石門', color: '#ffd24a', spot: true };
  if (sim.hunter.state === 'hunt' || sim.hunter.state === 'stun') return null;
  const lost = near(sim.world.pickups.filter(q => !q.taken && q.lost && q.kind !== 'repair' && q.kind !== 'cell')); if (lost) return { x: lost.x, z: lost.z, text: '撿回掉落的材料', color: '#ffffff' };
  if (sim.modules.has('core')) return { x: G.x, z: G.z, text: '找大巫師決戰', color: RED, spot: true };
  if (sim.inHome) return null;
  // 身上的加上存著的，剛好湊得出新的升級。光靠存著的就夠做的不提，那是玩家自己先留著的
  const up = nodes.find(n => sim.status(n.id) === 'short' && materials.every(el => sim.store[el] + sim.carry[el] >= (n.cost[el] ?? 0)));
  return up ? { x: home.x, z: home.z, text: `回去做${up.name}`, color: GOLD, spot: true } : null;
}

export function drawRadar(g: CanvasRenderingContext2D, size: number, sim: Sim, turn: number, to: Goal | null, small: boolean) {
  const R = size / 2, k = R / 42, c = sim.car, cs = Math.cos(turn), sn = Math.sin(turn), now = performance.now(), big = small ? 1.3 : 1; // 手機上的小地圖比較小，圖示畫大一點
  g.clearRect(0, 0, size, size); g.fillStyle = '#0d1614cc'; g.beginPath(); g.arc(R, R, R, 0, 7); g.fill();
  /** 世界座標換成小地圖上的位置。超出範圍的 out 是 true，位置貼在邊上 */
  const at = (x: number, z: number, pad = 20) => { const dx = x - c.x, dz = z - c.z; let px = (dx * cs - dz * sn) * k, py = (dx * sn + dz * cs) * k; const l = Math.hypot(px, py), lim = R - pad, out = l > lim; if (out) { px *= lim / l; py *= lim / l; } return { x: R + px, y: R + py, out, a: Math.atan2(py, px) }; };
  const put = (p: { x: number; y: number }, s: Shape, color: string, scale = 1, hollow = false) => { g.save(); g.translate(p.x, p.y); g.scale(scale * big, scale * big); icon(g, s, color, hollow); g.restore(); };

  // 地形只留大岩壁，當成認路的底圖
  g.fillStyle = '#48554d'; for (const o of sim.world.obstacles) if (o.kind === 'cliff') { const p = at(o.x, o.z, 4); if (!p.out) { g.beginPath(); g.arc(p.x, p.y, Math.max(4, o.r * k), 0, 7); g.fill(); } }
  for (const q of sim.world.pickups) if (!q.taken) {
    const p = at(q.x, q.z, 12); if (p.out) continue;
    if (q.kind === 'repair') { if (c.hp < C.car.hp * 0.7) put(p, 'fix', '#ff7a5a', 0.75); } else if (q.kind === 'cell') { if (c.energy < 40) put(p, 'cell', '#7ff6ff', 0.75); } else put(p, 'mat', css(matColor(q.kind)), 0.95);
  }
  // 有偵測雷達：範圍內全部標出來，更遠的在邊緣點一個小點。沒有的話，只有看得到、感覺得到和正在打你的
  const scan = sim.modules.has('radar'), living = sim.mages.filter(m => m.state !== 'dead' && (!!m.raid || !sim.raid.on) && (scan || m.state !== 'hidden')).sort((a, b) => Math.hypot(b.x - c.x, b.z - c.z) - Math.hypot(a.x - c.x, a.z - c.z));
  living.forEach(m => {
    const awake = m.state === 'alert' || m.state === 'stun' || !!m.raid; if (!scan && !awake && !sim.spots(m.x, m.z) && !sim.senses(m) && m.cast <= 0) return;
    const p = at(m.x, m.z, 14), color = css(elementInfo[m.el].color);
    if (p.out && !awake) { g.fillStyle = color; g.beginPath(); g.arc(p.x + (p.x - R) * 0.05, p.y + (p.y - R) * 0.05, 4 * big, 0, 7); g.fill(); } else put(p, 'mage', color, p.out ? 0.7 : 0.95, !awake);
  });
  if (!sim.heist) { const p = at(sim.world.gate.x, sim.world.gate.z); put(p, 'gate', sim.gateOpen ? '#ffd24a' : sim.modules.has('core') ? RED : '#8d9a93', p.out ? 0.8 : 1); }
  if (!sim.inHome) put(at(home.x, home.z), 'home', sim.hunter.hot ? '#8a4a3a' : GOLD, 0.9);
  if (sim.hunter.here) put(at(sim.hunter.x, sim.hunter.z), 'boss', sim.hunter.state === 'hunt' ? RED : '#fff6e0', 1.4 + (sim.hunter.state === 'hunt' ? Math.sin(now / 110) * 0.15 : 0));

  // 最該去的地方：遠的在邊緣閃箭頭，近的閃圓圈
  if (to) { const p = at(to.x, to.z, 20), on = now % 700 < 460; if (on) { g.save(); g.translate(p.x, p.y); g.strokeStyle = g.fillStyle = to.color; g.lineWidth = 4;
    if (p.out && !to.spot) { g.rotate(p.a); g.beginPath(); g.moveTo(19, 0); g.lineTo(2, -17 * big); g.lineTo(2, 17 * big); g.closePath(); g.strokeStyle = DARK; g.stroke(); g.fill(); } else { g.beginPath(); g.arc(0, 0, 18 * big, 0, 7); g.stroke(); } g.restore(); } }
  g.save(); g.translate(R, R); g.rotate(turn - c.yaw); g.scale(0.9 * big, 0.9 * big); icon(g, 'car', '#fff'); g.restore();
}
