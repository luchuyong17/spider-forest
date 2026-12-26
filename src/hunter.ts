/** 大巫師：一開始打不贏的追獵者。平常不在場，玩家弄出的動靜累積滿了才會來；做了破咒核心才傷得了他。
 *  流程：away 不在 → omen 預兆 → search 搜索 ⇄ hunt 追殺（被打會 stun 暫停）→ leave 離開 → away
 *  之後要加劇情點，直接呼叫 summon() 就會走同一套流程。 */
import { config as C } from './config';
import { dirX, dirZ, wrap, yawTo, type Sim } from './sim';
import { home, RADIUS, type Obstacle } from './world';

/** 毀不掉的東西 */
const fixed = (o: Obstacle) => o.kind === 'cliff' || o.kind === 'base' || o.kind === 'house';

export type HunterState = 'away' | 'omen' | 'search' | 'hunt' | 'stun' | 'leave' | 'dead';
export class Hunter {
  /** 其他規則用這個編號指到他，例如火球鎖定目標 */
  static readonly ID = -1;
  state: HunterState = 'away';
  stir = 0;                      // 動靜，滿 100 他就會來
  dread = 0;                     // 0 到 1，壓迫感。畫面用它決定霧多濃、燈熄了多少
  x = 0; z = 0; yaw = 0; t = 0;
  sense = 0;                     // 搜索時察覺玩家的程度
  stagger = 0;                   // 累積挨了多少打，滿了會暫停
  hp = C.boss.hp as number;      // 只有玩家裝了破咒核心，而且他正在暫停時才會扣
  duel = false;                  // 石門前的決戰：來得快，不輕易離開
  hot = false;                   // 盯上過你，而且還沒離開。這時領地也藏不住你
  /** 紅圈：t 秒後爆炸，沒有雙重網就只能離開 */
  marks: { x: number; z: number; t: number }[] = [];
  charge = 0;                    // 大於 0 表示正在出招，給動作用
  private goal = { x: 0, z: 0 }; private lead = { x: 0, z: 0 }; private pause = 0; private lost = 0; private rest = 0; private turnNo = 0; private immune = 0; private shove = 0; private alarm = 0; private quiet = 9; private grace = 0;
  private volley = 0; private volleyT = 0;
  constructor(private sim: Sim, private rnd: () => number) {}
  /** 人在場上嗎 */
  get here() { return this.state === 'search' || this.state === 'hunt' || this.state === 'stun'; }

  /** 現在每秒降多少，0 表示沒有在降 */
  get calming() { const S = C.stir; return this.state !== 'away' || this.quiet <= S.delay || this.stir <= 0 ? 0 : this.sim.car.disguise >= 1 ? S.calmHidden : S.calm; }
  /** 弄出動靜。他已經來了就不再累積 */
  add(n: number) { if (this.sim.raid.on) return; if (this.state === 'away') { this.stir = Math.min(100, this.stir + n * (this.grace > 0 ? 0.4 : 1)); this.quiet = 0; } }
  /** 回到領地，動靜歸零。他已經來了就沒用 */
  hush() { if (this.state === 'away') this.stir = 0; }
  /** 他聽到聲音，會往那裡找 */
  hear(x: number, z: number, range: number) {
    if (this.sim.raid.on) return;
    if (this.state === 'omen' && range > 30) this.lead = { x, z }; // 預兆時只有槍聲和衝刺會改變他要去的地方，慢慢開走沒關係
    if (this.state !== 'search' || Math.hypot(x - this.x, z - this.z) > range) return;
    this.lead = { x, z }; this.goal = { x, z }; this.pause = 0; if (this.alarm <= 0) { this.alarm = 3; this.t = Math.max(0, this.t - 1.5); } // 有新線索會多找一下，但不會沒完沒了
  }
  /** 叫他來。x、z 是他會先去查看的地方 */
  summon(x = this.sim.car.x, z = this.sim.car.z, duel = false) {
    if (this.state !== 'away') return; this.duel = duel; const c = this.sim.car; this.state = 'omen'; this.t = 0; this.stir = 100; this.lead = { x, z };
    this.place(); for (const m of this.sim.mages) m.busy = C.hunter.fight && (m.state === 'alert' || m.state === 'stun'); // 這一刻正在跟你打的人會繼續打
    this.sim.events.push({ t: 'omen', x: this.x, z: this.z });
  }
  /** 選一個離玩家夠遠、又在森林裡的地方現身 */
  private place() {
    const c = this.sim.car;
    let best = -1; for (let i = 0; i < 12; i++) { const a = this.rnd() * Math.PI * 2, px = c.x + Math.cos(a) * C.hunter.enter, pz = c.z + Math.sin(a) * C.hunter.enter, room = RADIUS - 4 - Math.hypot(px, pz), score = Math.min(room, 0) + this.rnd() * 0.5; if (i === 0 || score > best) { best = score; this.x = px; this.z = pz; } }
  }
  /** 玩家車壞掉後重來：他暫時離開 */
  dismiss() { if (this.state === 'dead') return; this.state = 'away'; this.hot = false; this.hp = C.boss.hp; this.duel = false; this.stir = 0; this.marks = []; this.grace = C.hunter.grace; this.sense = this.stagger = this.charge = this.volley = 0; }
  /** 小魔法師的聚光燈讓他看得多遠，1 是沒人照著車。躲開燈光就馬上變回 1 */
  get lit() { return this.sim.chapter.lamps ? 1 + C.hunter.lit * this.sim.mages.filter(m => m.point && m.state === 'alert').length : 1; }
  /** 他的視距。和小魔法師一樣，壓低會變短；迷彩完全展開時要走到面前才看得到。被聚光燈照著會變長 */
  sight() { const c = this.sim.car, H = C.hunter; return this.lit * (c.disguise >= 1 ? (H.spot + this.sim.clatter * C.carry.spot) * this.sim.veiled : H.sight * (c.crouch ? c.inFern ? 0.3 : 0.55 : 1)); }
  sees() {
    const c = this.sim.car, H = C.hunter, d = Math.hypot(c.x - this.x, c.z - this.z); if (!this.here || this.sim.safe || this.sim.fooled(this.x, this.z) || d > this.sight()) return false;
    return (d < H.near * (c.crouch ? 0.6 : 1) || Math.abs(wrap(yawTo(c.x - this.x, c.z - this.z) - this.yaw)) < H.halfAngle) && this.sim.blockAt(this.x, this.z, c.x, c.z, c.crouch) === 1;
  }
  /** 現在傷得了他嗎 */
  get weak() { return this.state === 'stun' && this.sim.modules.has('core'); }
  /** 挨打：power 累積滿 100 會暫停一下；暫停時有破咒核心才扣得到血。force 不管他剛剛才暫停過 */
  hit(power: number, damage = 0, force = false) {
    if (this.weak) {
      this.hp -= damage; this.sim.events.push({ t: 'bossHit', x: this.x, z: this.z, damage });
      if (this.hp <= 0) { this.hp = 0; this.state = 'dead'; this.t = 0; this.marks = []; this.charge = this.volley = this.stir = 0; this.sim.events.push({ t: 'bossDown', x: this.x, z: this.z }); }
      return;
    }
    if (this.here && !this.sim.modules.has('core')) this.sim.events.push({ t: 'resist', x: this.x, z: this.z }); // 沒有核心，打中也傷不了，讓畫面說清楚
    if (!this.here || this.state === 'stun' || (this.immune > 0 && !force)) return;
    if ((this.stagger += power) >= 100) { this.stagger = 0; this.immune = C.hunter.immune; this.state = 'stun'; this.t = this.sim.modules.has('core') ? C.boss.stun : C.hunter.stun; this.charge = this.volley = 0; this.sim.events.push({ t: 'hunterStun', x: this.x, z: this.z }); }
    else if (this.state === 'search') this.spot();
  }
  /** 被車撞：他完全不受影響，但會發現你 */
  bumped() { this.shove = 2.5; if (this.state === 'search') this.spot(); }
  private spot() { this.hot = true; this.state = 'hunt'; this.sense = 1; this.lost = 0; this.rest = 1.1; this.sim.events.push({ t: 'hunterSpot', x: this.x, z: this.z }); }

  step(dt: number) {
    const H = C.hunter, c = this.sim.car, ev = this.sim.events; this.quiet += dt; this.alarm -= dt; this.grace = Math.max(0, this.grace - dt); this.immune = Math.max(0, this.immune - dt); this.shove = Math.max(0, this.shove - dt);
    const mood = this.state === 'omen' ? Math.min(1, this.t / (this.duel ? C.boss.omen : H.omen)) : this.here ? 1 : 0; this.dread += Math.max(-dt * 0.35, Math.min(dt * 0.6, mood - this.dread));
    this.stepMarks(dt);
    if (this.state === 'away') { this.stir = Math.max(0, this.stir - this.calming * dt); if (this.stir >= 100) this.summon(); return; }
    if (this.state === 'dead') { this.t += dt; return; }
    if (this.state === 'omen') { if ((this.t += dt) >= (this.duel ? C.boss.omen : H.omen)) { if (Math.hypot(this.x - c.x, this.z - c.z) < 32) this.place(); this.state = 'search'; this.t = 0; this.sense = 0; this.goal = { ...this.lead }; this.yaw = yawTo(this.goal.x - this.x, this.goal.z - this.z); ev.push({ t: 'hunterCome', x: this.x, z: this.z }); } return; }
    if (this.state === 'leave') { if ((this.t += dt) > 2.5) { this.dismiss(); ev.push({ t: 'escape', x: c.x, z: c.z }); this.sim.stats.escape++; } return; }
    if (this.state === 'stun') { if ((this.t -= dt) <= 0) { this.state = 'hunt'; this.lost = 0; this.rest = 0.8; } return; }
    const see = this.sees(), dx = c.x - this.x, dz = c.z - this.z, dist = Math.hypot(dx, dz);
    this.stagger = Math.max(0, this.stagger - 3 * dt);
    if (this.state === 'search') {
      this.t += dt; if (see) { this.sense += dt * (0.7 + 2.2 * (1 - dist / (H.sight * this.lit))); this.yaw = this.turn(yawTo(dx, dz), dt * 1.5); if (this.sense >= 1) this.spot(); return; }
      this.sense = Math.max(0, this.sense - dt * 0.4);
      if (this.pause > 0) { this.pause -= dt; this.yaw += Math.sin(this.t * 1.7) * 1.7 * dt; if (this.pause <= 0) this.next(); }
      else if (this.walk(this.goal.x, this.goal.z, H.walk, dt)) { this.pause = 1.8; this.wreck(); }
      if (this.t > (this.duel ? C.boss.guard : H.patience)) { this.state = 'leave'; this.t = 0; ev.push({ t: 'hunterLeave', x: this.x, z: this.z }); }
      return;
    }
    // 被殘影騙了：放下你去追假車，走到面前才發現，然後從那裡重新找
    const D = this.sim.decoy; if (D) { this.charge = this.volley = 0; this.yaw = this.turn(yawTo(D.x - this.x, D.z - this.z), dt * 3); if (Math.hypot(D.x - this.x, D.z - this.z) < C.decoy.touch || this.walk(D.x, D.z, H.run, dt)) { this.sim.popDecoy(); this.marks.push({ x: this.x, z: this.z, t: H.fuse }); this.state = 'search'; this.t = 0; this.sense = 0; this.pause = 1.8; this.lead = { x: this.x, z: this.z }; ev.push({ t: 'hunterLost', x: this.x, z: this.z }); } return; }
    // 追殺
    if (see) { this.lost = 0; this.lead = { x: c.x + c.vx * 0.8, z: c.z + c.vz * 0.8 }; this.yaw = this.turn(yawTo(dx, dz), dt * 3); if (dist > H.keep) this.walk(c.x, c.z, H.run, dt); }
    else { this.lost += dt; const there = this.walk(this.lead.x, this.lead.z, H.run, dt); if ((there && this.lost > 1.2) || this.lost > 4) { this.state = 'search'; this.t = 0; this.sense = 0.3; this.pause = 1.8; this.charge = this.volley = 0; ev.push({ t: 'hunterLost', x: this.x, z: this.z }); this.wreck(); return; } }
    if (dist < H.shoveRange && this.shove <= 0 && c.dash <= 0) { // 靠太近會被震開
      this.shove = 2.5; const a = yawTo(dx, dz); c.kx = dirX(a) * 22; c.kz = dirZ(a) * 22; c.v *= 0.3; this.sim.hurt(H.shoveDamage, '大巫師震開'); ev.push({ t: 'blast', x: this.x, z: this.z, r: H.shoveRange }, { t: 'hurt', x: c.x, z: c.z });
    }
    // 兩種招式輪流：紅圈只能躲，連發火球接得住、可以打回去
    if (this.volley > 0 && (this.volleyT -= dt) <= 0) { this.volley--; this.volleyT = 0.42; const F = C.spells.fire, lead = dist / F.speed * 0.5, a = yawTo(dx + c.vx * lead, dz + c.vz * lead); this.sim.shoot('fire', this.x + dirX(a) * 2.5, this.z + dirZ(a) * 2.5, a, F.speed * 1.15, F.radius, 4.5, F.damage); }
    if (this.volley <= 0) this.charge = Math.max(0, this.charge - dt);
    if ((this.rest -= dt) <= 0 && see) {
      this.rest = H.rest * (this.hp < C.boss.hp / 2 ? C.boss.half : 1); this.charge = 1.1;
      if (this.turnNo++ % 2) { this.volley = 3; this.volleyT = 0.5; }
      else for (let i = 0; i < 3; i++) { const ahead = 0.35 + i * 0.55; this.marks.push({ x: c.x + c.vx * ahead + (this.rnd() - 0.5) * 3, z: c.z + c.vz * ahead + (this.rnd() - 0.5) * 3, t: H.fuse + i * 0.28 }); }
    }
  }
  private stepMarks(dt: number) {
    const H = C.hunter, c = this.sim.car;
    for (const m of this.marks) if ((m.t -= dt) <= 0) {
      this.sim.events.push({ t: 'blast', x: m.x, z: m.z, r: H.blast });
      for (const o of [...this.sim.world.obstacles]) if (!fixed(o) && Math.hypot(o.x - m.x, o.z - m.z) < H.blast + o.r * 0.5) this.sim.topple(o);
      if (this.sim.catchMark(m)) continue; // 雙重網接住了
      if (Math.hypot(c.x - m.x, c.z - m.z) < H.blast + 0.6 && c.dash <= 0) { this.sim.hurt(H.blastDamage, '紅圈爆炸'); this.sim.events.push({ t: 'hurt', x: c.x, z: c.z }); }
    }
    this.marks = this.marks.filter(m => m.t > 0);
  }
  /** 搜索時選下一個要看的地方：多半在線索附近，偶爾剛好走向玩家 */
  private next() { const c = this.sim.car, warm = this.rnd() < C.hunter.hunch, a = this.rnd() * Math.PI * 2, d = 5 + this.rnd() * 13, o = warm ? c : this.lead; this.goal = { x: o.x + Math.cos(a) * d, z: o.z + Math.sin(a) * d }; const l = Math.hypot(this.goal.x, this.goal.z), lim = RADIUS - 4; if (l > lim) { this.goal.x *= lim / l; this.goal.z *= lim / l; } }
  /** 把最近的掩體炸掉，逼人出來 */
  private wreck() {
    let best = C.hunter.wreck, hit = null; for (const o of this.sim.world.obstacles) { if (fixed(o) || o.kind === 'log' || o.kind === 'low') continue; const d = Math.hypot(o.x - this.x, o.z - this.z); if (d < best) { best = d; hit = o; } }
    if (hit) { this.marks.push({ x: hit.x, z: hit.z, t: C.hunter.fuse }); this.charge = 1; }
  }
  private turn(to: number, max: number) { return wrap(this.yaw + Math.max(-max, Math.min(max, wrap(to - this.yaw)))); }
  /** 他浮在空中直線前進，岩壁飛過去，其他東西直接撞倒。到了就回傳 true */
  private walk(x: number, z: number, speed: number, dt: number) {
    const a = yawTo(x - this.x, z - this.z); if (Math.hypot(x - this.x, z - this.z) < 2.5) return true;
    this.x += dirX(a) * speed * dt; this.z += dirZ(a) * speed * dt; if (this.state === 'search') this.yaw = this.turn(a, dt * 2.2);
    const hx = this.x - home.x, hz = this.z - home.z, hd = Math.hypot(hx, hz) || 1, keep = home.r + 5; if (hd < keep && !this.hot) { this.x = home.x + hx / hd * keep; this.z = home.z + hz / hd * keep; } // 還沒盯上你的話，他找不到領地，只會從旁邊繞過去
    for (const o of [...this.sim.world.obstacles]) if (!fixed(o) && Math.hypot(o.x - this.x, o.z - this.z) < o.r + 1.4) this.sim.topple(o); return false;
  }
}
