/** 自動畫質：看最近一段時間每一格花多久，決定要不要降或升。只管判斷，不碰畫面，所以可以單獨測試。
 *  偶爾停頓一下不算慢（那不是解析度造成的），所以看的是中位數，不是平均。 */
export interface Level { name: string; scale: number; ao: boolean; every: number } // scale：最高幾倍解析度；ao：角落陰影；every：陰影隔幾格更新
const table = (l: [string, number, boolean, number][]): Level[] => l.map(([name, scale, ao, every]) => ({ name, scale, ao, every }));
export const levels = (phone: boolean) => phone ? table([['最低', 0.8, false, 4], ['低', 1, false, 3], ['中', 1.35, false, 2], ['高', 1.8, false, 2]]) : table([['最低', 0.8, false, 3], ['低', 1, false, 2], ['中', 1.25, true, 2], ['高', 1.5, true, 1]]);

const WINDOW = 90, SKIP = 20, CALM = 6;
export class Auto {
  level: number; private times: number[] = []; private skip = SKIP; private calm = 0; private need = CALM; private rest = 0; private fresh = 0;
  /** 正在試降：from 是原本的等級，was 是當時每格幾毫秒 */
  private trial: { from: number; was: number } | null = null;
  constructor(private top: number, private slow: number) { this.level = top; }
  /** 每格呼叫一次，ms 是這一格花多久。要換等級就回傳新的等級 */
  push(ms: number): number | null {
    if (this.skip > 0) { this.skip--; return null; } this.times.push(ms); if (this.times.length < WINDOW) return null;
    const s = this.times.sort((a, b) => a - b), mid = s[WINDOW >> 1], high = s[Math.floor(WINDOW * 0.8)]; this.times = []; this.rest = Math.max(0, this.rest - 1); this.fresh = Math.max(0, this.fresh - 1);
    if (this.trial) {
      const { from, was } = this.trial; if (mid < was * 0.88) { this.trial = mid > this.slow && this.level > 0 ? { from: this.level, was: mid } : null; return this.trial ? this.go(this.level - 1) : null; }
      if (this.level > 0 && from - this.level < 2) return this.go(this.level - 1); // 螢幕每秒只換固定次數，降一級常常看不出差別，再試一級
      this.trial = null; this.rest = 40; return this.go(from); // 降了也沒用，表示慢的不是畫質（例如省電模式把畫面鎖在 30 格），還原
    }
    if (mid > this.slow) { this.calm = 0; if (this.level === 0 || this.rest) return null; if (this.fresh) { this.need = Math.min(60, this.need * 3); this.fresh = 0; } this.trial = { from: this.level, was: mid }; return this.go(this.level - 1); }
    if (high < 18.5 && this.level < this.top) { if (++this.calm >= this.need) { this.calm = 0; this.fresh = 3; return this.go(this.level + 1); } } else this.calm = 0;
    return null;
  }
  private go(n: number) { this.level = n; this.skip = SKIP; return n; }
}
