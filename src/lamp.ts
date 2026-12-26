/** 高塔上的聚光燈：照固定路線一直掃，看得出規律。燈從高處斜斜照下來，所以房子、圍牆、大石和樹後面都有影子可以躲。
 *  被照滿一小段時間才算被看到。看到以後，燈會盯著那裡幾秒，附近的看守一個接一個走過來找。他們只知道你最後被照到的位置，趕快離開就找不到你。
 *  迷彩是靠鏡面映出旁邊的樹影，被強光直接照著會反光，所以藏不住。數值在 config.ts 的 lamp。 */
import { config as C } from './config';
import type { Mage, Sim } from './sim';
import { ground, type Obstacle } from './world';

export interface LampPost { x: number; z: number; route: { x: number; z: number }[] }
type Point = { x: number; z: number };
export class Searchlight {
  spot: Point;                   // 光圈的中心
  lit = 0;                       // 照到車多久了，1 就算被看到
  hold = 0;                      // 還要盯著那裡幾秒
  times = 0;                     // 給紀錄用：被看到幾次
  private seen: Point; private leg = 1; private calls = 0; private wait = 0; private sent = new Set<Mage>();
  constructor(private sim: Sim, readonly post: LampPost) { this.spot = { ...post.route[0] }; this.seen = { ...this.spot }; }
  get top() { return ground(this.post.x, this.post.z) + C.lamp.height; }
  /** 這些掩體有可能擋住照向光圈的光。畫面要一次檢查很多點，先挑出來比較省 */
  near(x: number, z: number, r: number): Obstacle[] {
    const P = this.post, dx = x - P.x, dz = z - P.z, l2 = dx * dx + dz * dz || 1;
    return this.sim.world.obstacles.filter(o => { const t = Math.max(0, Math.min(1, ((o.x - P.x) * dx + (o.z - P.z) * dz) / l2)); return Math.hypot(P.x + dx * t - o.x, P.z + dz * t - o.z) < o.r + r; });
  }
  /** 光從塔頂往這一點走，走到幾成的地方被擋住。1 就是照得到。up 是那一點離地多高 */
  reach(x: number, z: number, up = 0.3, among = this.sim.world.obstacles) {
    const P = this.post, dx = x - P.x, dz = z - P.z, l2 = dx * dx + dz * dz || 1, a = this.top, b = ground(x, z) + up; let best = 1;
    for (const o of among) {
      const t = ((o.x - P.x) * dx + (o.z - P.z) * dz) / l2; if (t <= 0 || t >= best) continue; const r = o.r * 0.9; if ((P.x + dx * t - o.x) ** 2 + (P.z + dz * t - o.z) ** 2 > r * r) continue;
      if (a + (b - a) * t < ground(o.x, o.z) + o.h + (o.kind === 'house' ? 1.2 : 0)) best = t; // 房子加上屋頂的高度
    }
    return best;
  }
  /** 現在正照著車嗎 */
  get on() { const c = this.sim.car; return !this.sim.safe && Math.hypot(c.x - this.spot.x, c.z - this.spot.z) < C.lamp.radius && this.reach(c.x, c.z, c.crouch ? 0.9 : 1.8) === 1; }

  step(dt: number) {
    const s = this.sim, c = s.car, L = C.lamp, held = this.hold > 0, to = held ? this.seen : this.post.route[this.leg], dx = to.x - this.spot.x, dz = to.z - this.spot.z, d = Math.hypot(dx, dz), go = (held ? L.follow : L.speed) * dt;
    if (d > go) { this.spot.x += dx / d * go; this.spot.z += dz / d * go; } else { this.spot = { x: to.x, z: to.z }; if (!held) this.leg = (this.leg + 1) % this.post.route.length; }
    const on = this.on; this.lit = Math.max(0, Math.min(1, this.lit + (on ? dt / L.need : -dt * 0.8)));
    if (on && (held || this.lit >= 1)) {
      if (!held) { this.times++; this.calls = L.calls; this.wait = L.gap * 0.4; this.sent.clear(); s.events.push({ t: 'lit', x: c.x, z: c.z }); }
      this.hold = L.hold; this.seen = { x: c.x, z: c.z }; this.calls = Math.max(this.calls, 1); // 一直照著的話，會一直有人來
      for (const m of this.sent) if (m.state === 'search') m.seen = { ...this.seen };
    } else if (held) this.hold -= dt;
    if (this.calls > 0 && (this.wait -= dt) <= 0) { this.wait = L.gap; this.calls--; this.call(); }
  }
  /** 叫最近的一個看守過來找 */
  private call() {
    const s = this.sim, far = (m: Mage) => Math.hypot(m.x - this.seen.x, m.z - this.seen.z), m = s.mages.filter(m => (m.state === 'patrol' || m.state === 'search') && !this.sent.has(m)).sort((a, b) => far(a) - far(b))[0]; if (!m) return;
    this.sent.add(m); m.state = 'search'; m.t = C.lamp.search + s.trip(m, this.seen); m.look = 0; m.seen = { ...this.seen }; s.events.push({ t: 'hear', x: m.x, z: m.z, el: m.el });
  }
}
