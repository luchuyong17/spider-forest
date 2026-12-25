/** 效能顯示：每秒幾格、最久的一格、目前畫質，以及每次停頓時程式正在做什麼。截圖就能看出原因。 */
import type { Ev } from './sim';

const doing: Partial<Record<Ev['t'], string>> = { appear: '魔法師出現', cast: '施法', bolt: '閃電', break: '護盾破了', block: '撞上護盾', ram: '衝撞', dash: '衝刺', kill: '打倒魔法師', pickup: '撿東西', home: '回領地', omen: '大巫師預兆', hunterCome: '大巫師到場', hunterSpot: '大巫師發現你', blast: '爆炸', topple: '掩體倒下', cloak: '迷彩', steam: '白霧', decoy: '殘影', die: '車壞掉', respawn: '重來', throw: '射回', counter: '接招成功', hunterStun: '大巫師停住', gateOpen: '石門打開', raidOmen: '來襲預兆', raidGroup: '來襲的人到場', raidLoot: '材料被搬', raidEnd: '守家結束' };
export interface Work { sim: number; draw: number; ui: number; programs: number; textures: number; models: number; heap: number; evs: Ev[]; quality: boolean }
export class Meter {
  on = false; private times: number[] = []; private stalls: { at: number; ms: number; why: string }[] = []; private count = 0; private total = 0; private worst = 0; private next = 0; private prev: Work | null = null; private before: Work | null = null;
  constructor(private box: HTMLElement) {}
  show(v: boolean) { this.on = v; this.box.hidden = !v; this.times = []; this.stalls = []; this.count = this.total = this.worst = 0; this.prev = this.before = null; }
  /** ms：和上一格隔了多久。真正花掉這段時間的是上一格做的事，所以用上一格的紀錄來找原因 */
  frame(ms: number, playing: boolean, info: () => string) {
    if (!this.on) return; if (!playing || ms > 3000) { this.prev = this.before = null; return; }
    this.total += ms; this.times.push(ms); while (this.times.length > 300) this.times.shift(); if (ms > 50 && this.prev) { this.count++; this.worst = Math.max(this.worst, ms); this.stalls.unshift({ at: this.total, ms, why: this.why(ms) }); this.stalls.length = Math.min(5, this.stalls.length); }
    if ((this.next -= ms) > 0) return; this.next = 500;
    const last = this.times.slice(-60), fps = 1000 * last.length / last.reduce((a, b) => a + b, 0), clock = (t: number) => `${Math.floor(t / 60000)}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}`;
    this.box.textContent = [`每秒 ${Math.round(fps)} 格，最近最久一格 ${Math.round(Math.max(...this.times))} 毫秒`, info(), `${clock(this.total)} 內停頓 ${this.count} 次，最久 ${Math.round(this.worst)} 毫秒`, ...this.stalls.map(s => `${clock(s.at)} 停 ${Math.round(s.ms)} 毫秒：${s.why}`)].join('\n');
  }
  work(w: Work) { if (this.on) { this.before = this.prev; this.prev = w; } }
  private why(ms: number) {
    const w = this.prev!, b = this.before, l: string[] = [], cpu = w.sim + w.draw + w.ui; if (b) { const p = w.programs - b.programs, t = w.textures - b.textures, m = w.models - b.models; if (p > 0) l.push(`編譯特效 ${p} 個`); if (t > 0) l.push(`新貼圖 ${t} 張`); if (m > 3) l.push(`新模型 ${m} 個`); if (b.heap - w.heap > 4e6) l.push(`記憶體回收 ${Math.round((b.heap - w.heap) / 1e6)}MB`); }
    if (w.quality) l.push('換畫質'); if (cpu > ms * 0.5) l.push(w.sim >= w.draw && w.sim >= w.ui ? '規則計算' : w.draw >= w.ui ? '準備畫面' : '更新介面'); else l.push('等顯示卡或瀏覽器'); l.push(`程式 ${Math.round(cpu)} 毫秒`);
    const e = [...new Set(w.evs.map(e => doing[e.t]).filter(Boolean))]; if (e.length) l.push(`當時：${e.join('、')}`); return l.join('，');
  }
}
