/** 鐘響後，村子醒過來：魔法師從各間房子的門口分批跑出來，往你最後的位置趕。
 *  目的是逼你趕快撤，不是要你打光：他們跑得比車慢，門口離車太近的不會開，封印熄了、你走遠了就各自回家。
 *  一開始的看守有沒有清光都一樣會出來。數值在 config.ts 的 rouse。 */
import { config as C, type Element } from './config';
import type { Mage, Sim } from './sim';
import type { Door } from './world';

const KINDS: Element[] = ['fire', 'water', 'stone', 'fire', 'bolt', 'water', 'stone', 'wind'];
export class Rouse {
  total = 0;                       // 給紀錄用：一共跑出來幾個
  private left = 0; private wait = 0; private used = new Set<Door>();
  constructor(private sim: Sim, private rnd: () => number) {}
  get mob() { return this.sim.mages.filter(m => m.mob); }
  /** 叫醒 n 個。場上同時最多 most 個，太多手機會跑不動 */
  start(n: number) { const R = C.rouse; this.left = Math.max(0, Math.min(n, R.most - this.mob.filter(m => m.state !== 'dead').length)); this.wait = R.first; this.used.clear(); }
  stop() { this.left = 0; }
  /** hot：封印還亮著 */
  step(dt: number, hot: boolean) {
    if (hot) { if (this.left > 0 && (this.wait -= dt) <= 0) { this.wait = C.rouse.gap; for (let i = 0; i < C.rouse.batch && this.left > 0; i++) this.out(); } return; }
    this.left = 0; const s = this.sim, c = s.car; if (this.mob.length) s.mages = s.mages.filter(m => !m.mob || m.state === 'alert' || m.state === 'stun' || Math.hypot(m.x - c.x, m.z - c.z) < C.rouse.gone); // 封印熄了，走遠的就回家
  }
  /** 開一扇門，跑出一個人。挑離車最近、但不會直接撞上的門 */
  private out() {
    const s = this.sim, c = s.car, R = C.rouse, far = (d: Door) => Math.hypot(d.x - c.x, d.z - c.z), door = s.world.doors.filter(d => !this.used.has(d) && far(d) > R.near && far(d) < R.far).sort((a, b) => far(a) - far(b))[0]; if (!door) return;
    for (const d of s.world.doors) if (d.house === door.house) this.used.add(d); // 一間房子一次只開一扇門
    const m: Mage = s.recruit(KINDS[Math.floor(this.rnd() * KINDS.length)], 70 + this.total % 5, { x: door.x, z: door.z, face: door.face }, 1);
    Object.assign(m, { mob: true, hurry: true, busy: this.total % 2 === 0, state: 'search', sense: 0.3, t: R.search + s.trip(m, c), seen: { x: c.x, z: c.z }, rest: 1.5 }); // 一半的人大巫師在場也照打，另一半幫他照著你
    s.mages.push(m); this.total++; this.left--; s.events.push({ t: 'rouse', x: door.x, z: door.z, face: door.face });
  }
}
