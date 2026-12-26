/** 偷東西：停在藍圖箱旁邊拆 → 看守發現箱子不見，敲鐘搜索，大巫師也來 → 箱子掛在車上會響，封印還亮著時他追得到 → 撐到封印熄掉、甩掉他，帶回領地才算到手。
 *  箱子裡是一張升級的藍圖（loot），帶回領地就直接裝上。
 *  站著才會拆，壓低就是停手躲好，所以不用新按鍵。數值在 config.ts 的 heist。 */
import { config as C } from './config';
import { Rouse } from './rouse';
import type { Goal } from './radar';
import { wrap, yawTo, type Sim } from './sim';
import { node, type Upgrade } from './tree';
import { home } from './world';

/** set：還在原地；car：掛在車上；dropped：車壞掉時掉在路上；home：帶回領地裝好了 */
export type HeistState = 'set' | 'car' | 'dropped' | 'home';
export class Heist {
  state: HeistState = 'set';
  x: number; z: number;          // 箱子現在在哪
  done = 0;                      // 拆了幾成，0 到 1。停手不會倒退
  strain = 0;                    // 連續拆了幾秒，越久越大聲。停手後慢慢降回去
  working = false;
  bell = false;                  // 敲鐘了嗎
  heat = 0;                      // 封印還要亮幾秒。這段時間大巫師一直知道你在哪附近，領地也藏不住你
  since = 0;                     // 得手後過了幾秒
  tries = 0; chased = 0;         // 給紀錄用：動手幾次、被追了幾秒
  readonly rouse: Rouse;
  private beat = 0; private knock = 0;
  readonly spot: { x: number; z: number };
  constructor(private sim: Sim, at: { x: number; z: number }, readonly loot: Upgrade) { this.spot = { ...at }; this.x = at.x; this.z = at.z; this.rouse = new Rouse(sim, sim.random); }
  /** 現在有多吵，0 到 1。前幾秒幾乎沒聲音，所以分幾次拆就不會引來看守 */
  get rough() { const H = C.heist; return Math.max(0, Math.min(1, (this.strain - H.still) / H.grow)); }
  /** 現在拆的聲音傳多遠 */
  get loud() { const H = C.heist; return H.quiet + (H.noise - H.quiet) * this.rough; }
  /** 有人正在打你：箱子的封印鎖住，拆不動。要先甩掉或打倒他，所以不能硬衝進去拆 */
  get locked() { const s = this.sim; return s.hunter.state === 'hunt' || s.mages.some(m => m.state === 'alert' && Math.hypot(m.x - this.x, m.z - this.z) < C.heist.lock); }
  get near() { const c = this.sim.car; return Math.hypot(c.x - this.x, c.z - this.z) < C.heist.reach; }

  step(dt: number) {
    const s = this.sim, c = s.car, H = C.heist, was = this.working; this.rouse.step(dt, this.state === 'car' && this.heat > 0); this.working = this.state === 'set' && this.near && !this.locked && Math.abs(c.v) < 1 && !c.crouch && !c.net && c.dash <= 0;
    if (this.state === 'set') {
      if (!this.working) { this.strain = Math.max(0, this.strain - H.calm * dt); if (was) s.events.push({ t: 'workStop', x: this.x, z: this.z, done: this.done }); return; }
      if (!was) { this.tries++; this.knock = 0; s.events.push({ t: 'work', x: this.x, z: this.z }); }
      this.strain = Math.min(H.still + H.grow, this.strain + dt); this.done = Math.min(1, this.done + dt / H.time); s.hunter.add((H.stir[0] + (H.stir[1] - H.stir[0]) * this.rough) * dt);
      if ((this.knock -= dt) <= 0) { this.knock = 0.5; s.noise(this.loud); s.events.push({ t: 'knock', x: this.x, z: this.z, loud: this.loud / H.noise }); }
      if (this.done >= 1) { this.since = 0; this.take(); s.events.push({ t: 'stolen', x: this.x, z: this.z }); } return;
    }
    if (this.state === 'dropped') { if (Math.hypot(c.x - this.x, c.z - this.z) < 3.4) { this.take(); s.events.push({ t: 'regain', x: this.x, z: this.z }); this.ring(H.again); } return; }
    if (this.state !== 'car') return;
    this.x = c.x; this.z = c.z; this.since += dt;
    if (!this.bell) { if (this.since > H.notice || s.inHome || this.missed()) this.ring(H.hot); return; }
    // 封印亮著：每隔幾秒閃一下，大巫師就往那裡找。閃完之後繼續移動，他找到的只會是舊的位置
    this.chased += dt; const K = s.hunter;
    if (this.heat > 0) {
      this.heat = Math.max(0, this.heat - dt); if (K.state === 'away') this.call(c.x, c.z);
      if ((this.beat -= dt) <= 0) { this.beat = H.pulse; K.hear(c.x, c.z, 999); s.noise(H.hum); s.events.push({ t: 'pulse', x: c.x, z: c.z }); }
      if (this.heat <= 0) s.events.push({ t: 'cooled', x: c.x, z: c.z });
    }
    K.hot = this.heat > 0 || K.state === 'hunt' || K.state === 'stun'; // 封印熄了以後，只要他沒盯著你，領地就又藏得住你
    if (this.heat <= 0 && s.safe && s.docked && Math.abs(c.v) < 1) { this.state = 'home'; this.x = home.x; this.z = home.z; s.burden = 0; s.fit(this.loot); s.events.push({ t: 'fitted', x: c.x, z: c.z }); }
  }
  /** 掛上車：開始會響，也比較難隱蔽 */
  private take() { this.state = 'car'; this.working = false; this.sim.burden = C.heist.weight; }
  /** 有看守看到空掉的台子嗎：在巡邏或搜索、看著那個方向、中間沒有東西擋住 */
  private missed() {
    const H = C.heist, p = this.spot, s = this.sim; return this.since > H.grace && s.mages.some(m => (m.state === 'patrol' || m.state === 'search') && Math.hypot(m.x - p.x, m.z - p.z) < H.look && Math.abs(wrap(yawTo(p.x - m.x, p.z - m.z) - m.yaw)) < C.stealth.halfAngle && s.blockAt(m.x, m.z, p.x, p.z, false) === 1);
  }
  /** 敲鐘：還沒在打的看守全部去找，一半去台子那裡，一半往你的方向 */
  private ring(heat: number) {
    const s = this.sim, c = s.car; this.bell = true; this.heat = heat; this.beat = C.heist.pulse; let n = 0;
    for (const m of s.mages) if (m.state === 'patrol' || m.state === 'search') { const to = n++ % 2 ? this.spot : c; m.state = 'search'; m.t = C.heist.search; m.look = 0; m.seen = { x: to.x, z: to.z }; }
    this.rouse.start(heat === C.heist.again ? C.rouse.again : C.rouse.count); s.events.push({ t: 'bell', x: this.spot.x, z: this.spot.z }); if (s.hunter.state === 'away') this.call(this.spot.x, this.spot.z); else s.hunter.hear(c.x, c.z, 999); s.hunter.hot = true;
  }
  private call(x: number, z: number) { this.sim.hunter.summon(x, z); }
  /** 車壞掉：箱子掉在原地，回來就能撿 */
  drop() { if (this.state !== 'car') return; const s = this.sim, at = s.opening(s.car.x, s.car.z); this.state = 'dropped'; this.x = at.x; this.z = at.z; this.heat = 0; s.burden = 0; s.events.push({ t: 'partDrop', ...at }); }
  /** 小地圖該指哪裡。undefined：照平常的規則 */
  goal(): Goal | null | undefined {
    if (this.state === 'set') return { x: this.x, z: this.z, text: '藍圖箱', color: '#7ff6ff' }; if (this.state === 'dropped') return { x: this.x, z: this.z, text: '撿回藍圖箱', color: '#7ff6ff' };
    if (this.state !== 'car') return undefined; return this.heat > 0 || !this.bell || this.sim.hunter.state === 'hunt' ? null : { x: home.x, z: home.z, text: '帶藍圖箱回領地', color: '#ffc34d', spot: true };
  }
  /** 左上角的目標 */
  get task() { return this.state === 'set' ? `目標：偷走藍圖箱（${node(this.loot).name}）` : this.state === 'dropped' ? '目標：撿回掉在路上的藍圖箱' : this.state === 'home' ? `${node(this.loot).name}裝好了` : !this.bell ? '得手了，趁沒人發現快走' : this.heat > 0 ? `封印還亮著，藏不住，剩 ${Math.ceil(this.heat)} 秒` : this.sim.hunter.state === 'hunt' ? '甩掉大巫師' : '帶藍圖箱回領地'; }
}
