/** 領地遇襲：帶著材料、又弄出太大動靜回家，一小隊魔法師會循聲找來。一局最多三波，一波比一波強，兩波之間要先出門搜刮兩趟。
 *  流程：quiet 沒事 → omen 預兆 → fight 三組人分批進攻 → done 結束 → 還有下一波就回到 quiet
 *  打手看得到你就打你，看不到就去搬材料；搬運工只管搬。扛著材料離開才算被搬走，半路打倒就搶得回來。車被打壞才算守輸，最後做的升級會受損。 */
import { config as C, type Element } from './config';
import { materials, none, tree, type Material, type Upgrade } from './tree';
import type { Mage, Sim } from './sim';
import { home, RADIUS, wayTo } from './world';

type Point = { x: number; z: number };
type Way = ReturnType<typeof wayTo>;
/** 來襲的魔法師多帶的資料 */
export interface Raider {
  fighter: boolean; full: number;          // full：滿血是多少
  grab: number;                            // 正在搬材料，已經搬了幾秒
  sack: Material[]; leaving: boolean;      // 扛著的材料；正要離開
  gate: number;                            // 從哪個入口來，也從那裡走
  path: Point[]; redo: number;
}
/** 結果：held 一份都沒少、partly 被搬走一些、fell 車被打壞 */
export type Outcome = 'held' | 'partly' | 'fell';

/** 料堆。他們會走到這裡搬 */
export const stash = { x: home.x + 5.2, z: home.z - 2.2 };

export class Raid {
  state: 'quiet' | 'omen' | 'fight' | 'done' = 'quiet';
  t = 0;
  lost: Material[] = []; back = 0; down = 0;     // 被搬走的、搶回來幾份、打倒幾個
  outcome: Outcome | null = null;
  wave = 0;                                // 現在是第幾波，1 開始。還沒來過是 0
  record: { outcome: Outcome; lost: number }[] = []; // 每一波的結果
  harmed: Upgrade | null = null;           // 這次守輸弄壞了哪個升級
  private due = 0;                         // 至少要帶回第幾趟，下一波才會來
  gates: Point[] = [];                     // 三組人各從哪裡進來
  private sent = 0; private soon = -1; private since = 0; private told = false; private had = 0;
  private inn: Way | null = null; private out: Way[] = [];
  constructor(private sim: Sim, private rnd: () => number) {}

  /** 正在來襲，包括預兆 */
  get on() { return this.state === 'omen' || this.state === 'fight'; }
  /** 還能被搬走幾份。整波最多搬走開打時的一半 */
  private get room() { return Math.max(0, Math.ceil(this.had * C.raid.cap) - this.lost.length - this.foes.reduce((n, m) => n + m.raid!.sack.length, 0)); }
  private get total() { return materials.reduce((n, el) => n + this.sim.store[el], 0); }
  private get plan() { return C.raid.waves[Math.max(1, this.wave) - 1]; }
  get last() { return this.wave >= C.raid.waves.length; }
  /** 下一組就是這一波的最後一組 */
  get final() { return this.sent >= this.plan.groups.length - 1; }
  /** 如果現在帶著材料回家，下一波有可能會來嗎 */
  get armed() { return C.raid.on && this.state === 'quiet' && !this.last && this.sim.outings + (this.sim.roamed ? 1 : 0) >= this.due; }
  get size() { return this.plan.groups.reduce((n, g) => n + g.length, 0); }
  get foes() { return this.sim.mages.filter(m => m.raid && m.state !== 'dead'); }
  /** 還要對付幾個，包括還沒到的 */
  get left() { return this.foes.length + this.plan.groups.slice(this.sent).reduce((n, g) => n + g.length, 0); }
  /** 下一組人從哪裡來、幾秒後到。沒有就是 null */
  get next(): (Point & { t: number }) | null {
    if (this.state === 'omen') return { ...this.gates[0], t: C.raid.omen - this.t };
    return this.state === 'fight' && this.soon > 0 ? { ...this.gates[this.sent], t: this.soon } : null;
  }

  /** 帶著材料停進領地時問一次：這趟太吵了嗎 */
  hear(stir: number) { if (this.armed && this.sim.hunter.state === 'away' && !this.sim.gateOpen && stir >= C.raid.loud) this.call(); }
  call() {
    const s = this.sim; this.sweep(true); this.wave++; this.state = 'omen'; this.t = this.sent = this.since = this.back = this.down = this.had = 0; this.soon = -1; this.told = false; this.lost = []; this.outcome = this.harmed = null; this.inn = wayTo(stash, s.world.obstacles, () => 99); this.gates = this.entries(this.inn); this.out = this.gates.map(g => wayTo(g, s.world.obstacles, () => 99));
  }
  /** 直接試玩第 n 波：車子的升級大約是平常玩到那時候的樣子，第一波四個、第二波六個、第三波八個 */
  drill(n = 1) {
    const s = this.sim; this.wave = n - 1; for (const id of [...tree.map(b => b.nodes[0].id), ...tree.slice(1, 3).map(b => b.nodes[1].id), tree[0].nodes[1].id, tree[3].nodes[1].id].slice(0, 2 + n * 2)) s.fit(id);
    for (const el of materials) if (el !== 'rune') s.store[el] = 1 + n;
    this.call();
  }

  /** 三個入口：北、東、西各一個，順序隨機，走得到料堆 */
  private entries(way: Way) {
    const R = C.raid, sides = [-1, 0, 1].sort(() => this.rnd() - 0.5);
    return sides.map(side => {
      let best: Point = { x: home.x, z: home.z - R.far }, score = 1e9;
      for (let i = 0; i < 14; i++) {
        const a = side * 1.05 + (this.rnd() - 0.5) * 0.5; let x = home.x + Math.sin(a) * R.far, z = home.z - Math.cos(a) * R.far; const l = Math.hypot(x, z), lim = RADIUS - 6; if (l > lim) { x *= lim / l; z *= lim / l; }
        const w = way(x, z); if (!w.steps.length) continue; const n = Math.abs(w.length - R.far); if (n < score) { score = n; best = { x: w.steps[0].x, z: w.steps[0].z }; }
      }
      return best;
    });
  }

  step(dt: number) {
    if (!this.on) { if (this.state === 'done' && (this.t += dt) > 3) { this.sweep(true); if (!this.last) this.state = 'quiet'; } return; }
    const s = this.sim, R = C.raid; this.t += dt;
    if (this.state === 'omen') {
      if (!this.told && this.t > 0.2) { this.told = true; s.events.push({ t: 'raidOmen', ...this.gates[0] }); } // 晚一點點才出聲，讓工作台先打開
      if (this.t < R.omen) return; this.state = 'fight'; this.had = this.total; this.send(); return;
    }
    this.sweep(false); this.since += dt;
    if (this.sent < this.plan.groups.length) {
      if (this.soon > 0) { if ((this.soon -= dt) <= 0) this.send(); }
      else if (this.since > R.gap || (this.since > 3 && this.foes.length <= 1)) { this.soon = R.warn; s.events.push({ t: 'raidNext', ...this.gates[this.sent] }); }
    } else if (!this.foes.length) this.end(this.lost.length ? 'partly' : 'held');
  }
  private send() {
    const s = this.sim, R = C.raid, at = this.gates[this.sent], P = this.plan; this.soon = -1; this.since = 0;
    this.plan.groups[this.sent].forEach((job, i, all) => {
      const chief = job === 'chief', pool: Element[] = chief ? ['wind', 'bolt'] : P.every ? ['fire', 'water', 'stone', 'fire', 'water', 'stone', 'wind', 'bolt'] : ['fire', 'water', 'stone'], el = pool[Math.floor(this.rnd() * pool.length)], off = (i - (all.length - 1) / 2) * 2.2, face = Math.atan2(-(home.x - at.x), -(home.z - at.z));
      const m = s.recruit(el, 90 + this.sent, { x: at.x + Math.cos(face) * off, z: at.z - Math.sin(face) * off, face }, chief ? 2 : 1), hp = chief ? P.chief : P.hp;
      Object.assign(m, { hp, state: 'alert', sense: 1, unseen: 99, rest: 0.6 + this.rnd(), seen: { x: home.x, z: home.z } }); m.raid = { fighter: job !== 'loot', full: hp, grab: 0, sack: [], leaving: false, gate: this.sent, path: [], redo: 0 }; s.mages.push(m);
    });
    this.sent++; s.events.push({ t: 'raidGroup', ...at });
  }

  /** 這個人現在不打你，去搬材料或離開。回傳 false 表示照平常的方式戰鬥 */
  think(m: Mage, visible: boolean, dt: number) {
    const r = m.raid!, s = this.sim, R = C.raid;
    if (r.fighter && !r.leaving && (visible || m.unseen < R.give || m.cast > 0)) { r.grab = 0; r.path = []; return false; }
    m.cast = 0; m.unseen += dt;
    if (r.leaving) { if (this.go(m, this.out[r.gate], this.gates[r.gate], r.sack.length ? R.haul : R.flee, dt)) { this.lost.push(...r.sack); if (r.sack.length) s.events.push({ t: 'raidGone', x: m.x, z: m.z, n: r.sack.length }); m.state = 'dead'; m.t = 99; } return true; }
    if (!this.go(m, this.inn!, stash, R.march, dt)) { r.grab = 0; return true; }
    const n = Math.min(this.total, this.room); if (!n) { r.leaving = true; r.path = []; return true; } // 沒東西可搬
    if (r.grab === 0) s.events.push({ t: 'raidGrab', x: m.x, z: m.z }); m.yaw = Math.atan2(-(home.x + 9.2 - m.x), -(home.z - 2.4 - m.z));
    if ((r.grab += dt) < R.grab) return true;
    r.sack = this.take(Math.min(R.most, n, Math.ceil(this.had * R.share))); r.leaving = true; r.grab = 0; r.path = []; s.events.push({ t: 'raidLoot', x: m.x, z: m.z, n: r.sack.length }); return true;
  }
  /** 從最多的材料開始拿，古符石留到最後 */
  private take(n: number) {
    const s = this.sim, got: Material[] = [];
    for (; n > 0; n--) { const el = [...materials].sort((a, b) => Number(a === 'rune') - Number(b === 'rune') || s.store[b] - s.store[a]).find(el => s.store[el] > 0); if (!el) break; s.store[el]--; got.push(el); }
    return got;
  }
  /** 照著走得通的路走過去，到了回傳 true */
  private go(m: Mage, way: Way, to: Point, speed: number, dt: number) {
    const r = m.raid!, d = Math.hypot(to.x - m.x, to.z - m.z); if (d < 1.6) return true; if (d < 5 || (d < 9 && r.path.length === 1 && Math.hypot(r.path[0].x - m.x, r.path[0].z - m.z) < 1.6)) { this.sim.walk(m, to.x, to.z, speed, dt); return false; } // 找路只找到附近，最後幾步直接走過去
    if (!r.path.length || (r.redo -= dt) <= 0) { r.path = way(m.x, m.z).steps; r.redo = 1.2; }
    while (r.path.length > 1 && Math.hypot(r.path[0].x - m.x, r.path[0].z - m.z) < 1.6) r.path.shift();
    const p = r.path[0] ?? to; this.sim.walk(m, p.x, p.z, speed, dt); return false;
  }

  /** 打倒一個。扛著的材料放回領地 */
  fallen(m: Mage) {
    const r = m.raid!, n = r.sack.length; this.down++; if (!n) return; for (const el of r.sack) this.sim.store[el]++; r.sack = []; this.back += n; this.sim.events.push({ t: 'raidSaved', x: m.x, z: m.z, n });
  }
  /** 車被打壞：剩下的人再搬走一部分，最後做的升級受損 */
  fall() {
    if (!this.on) return; if (this.state === 'omen') this.had = this.total; const more = Math.min(this.room, Math.ceil(this.total * C.raid.fall)); for (const m of this.foes) { this.lost.push(...m.raid!.sack); m.raid!.sack = []; }
    this.lost.push(...this.take(more)); this.harmed = this.sim.harm(); this.end('fell');
  }
  private end(o: Outcome) {
    const s = this.sim, c = s.car; this.state = 'done'; this.t = 0; this.outcome = o; this.record.push({ outcome: o, lost: this.lost.length }); this.due = s.outings + C.raid.rest;
    if (o !== 'fell') { s.docked = true; Object.assign(c, { hp: C.car.hp, energy: C.energy.max, heat: 0, thrust: C.car.dashCharges }); }
    s.events.push({ t: 'raidEnd', x: c.x, z: c.z, outcome: o });
  }
  /** 收掉走遠的和倒下很久的人 */
  private sweep(all: boolean) { const s = this.sim; if (s.mages.some(m => m.raid)) s.mages = s.mages.filter(m => !m.raid || (!all && !(m.state === 'dead' && m.t > 3))); }
  /** 每種材料被搬走幾份 */
  get bill() { const b = none(); for (const el of this.lost) b[el]++; return b; }
}
