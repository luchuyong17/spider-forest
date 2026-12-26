/** 遊玩紀錄：把一局裡重要的事連同時間記成文字，玩家按「複製紀錄」就能貼出來。
 *  只存在玩家自己的瀏覽器，不會傳到任何地方。留最近三局，關掉頁面也還在。 */
import { config as C, elementInfo, type Element } from './config';
import { materials, materialName, node, type Upgrade } from './tree';
import type { Ev, Sim } from './sim';
import { bandOf, home } from './world';

const KEY = 'spider-forest-log', KEEP = 3, MAX = 900; // 最多留幾局、一局最多幾行
const BOUNCE = 50; // 放開後這麼多毫秒內又按下，手指做不到，多半是滑鼠按鍵接觸不良
const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const AREA = ['近處', '中段', '深處'], spell = (el: Element) => elementInfo[el].name;
const END = { held: '全守住', partly: '被搬走一些', fell: '守輸' };

export class Log {
  private lines: string[] = []; private head = ''; private old: string[] = []; private sim!: Sim; private saved = 0;
  private toll: Record<string, number> = {}; private pain: Record<string, number> = {}; private painAt = 0; private painT = 0; // 這一陣子被什麼打到
  private vain = 0; private dull = 0; private minute = 0; private span = { fight: 0, hide: 0, still: 0, drive: 0, frames: 0, real: 0, slow: 0, shots: 0 }; // 這一分鐘怎麼過的
  constructor() { try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(l)) this.old = l.filter(x => typeof x === 'string').slice(0, KEEP); } catch { /* 讀不到就從頭記 */ } }

  /** 右鍵（重力網）實際收到的訊號，用來分辨是人放開的，還是滑鼠自己斷掉。held：這次按了幾毫秒；gap：放開多久後又按下 */
  private net = { down: -1e9, up: -1e9, gap: 1e9, held: 0, skips: 0 };
  press(at: number) { const n = this.net; n.gap = at - n.up; n.down = at; if (n.gap < BOUNCE) n.skips++; }
  lift(at: number) { const n = this.net; n.up = at; n.held = at - n.down; }
  private slip() {
    const n = this.net, r = Math.round; if (this.sim.car.overheated > 0) return '網子過熱，龍捲風掙脫'; if (n.down < 0) return '龍捲風太早放開（手機按鈕）';
    return `龍捲風太早放開（右鍵按了 ${r(n.held)} 毫秒${n.gap < 2000 ? `，按下前只放開 ${r(n.gap)} 毫秒` : ''}）`;
  }

  /** 開新的一局。上一局玩超過十秒才留下來 */
  start(sim: Sim, head: string) {
    if (this.sim && this.sim.time > 10) { this.flush(); this.old = [this.page(), ...this.old].slice(0, KEEP); }
    this.sim = sim; this.head = head; this.lines = []; this.toll = {}; this.pain = {}; this.minute = 0; this.saved = 0; this.vain = this.dull = 0; this.clear();
  }
  private clear() { this.span = { fight: 0, hide: 0, still: 0, drive: 0, frames: 0, real: 0, slow: 0, shots: 0 }; }
  /** 記一行。at 不給就是現在 */
  note(text: string, at = this.sim.time) { if (this.lines.length < MAX) this.lines.push(`${clock(at)} ${text}`); }
  get empty() { return (!this.sim || this.sim.time < 1) && !this.old.length; }

  /** 每一格呼叫一次：evs 是這一格發生的事，dt 是遊戲時間，real 是實際隔了幾秒 */
  step(evs: Ev[], dt: number, real: number) {
    const s = this.sim, c = s.car, S = this.span, foes = s.mages.some(m => m.state === 'alert' || m.state === 'stun') || s.hunter.state === 'hunt';
    if (s.phase === 'play') { if (foes) S.fight += dt; else if (c.crouch) S.hide += dt; else if (Math.abs(c.v) < 1) S.still += dt; else S.drive += dt; }
    S.frames++; S.real += real; S.slow = Math.max(S.slow, real);
    // 受傷：連續挨打合成一行，隔三秒沒事才寫出來
    for (const [why, n] of Object.entries(s.toll)) { const d = n - (this.toll[why] ?? 0); if (d > 0) { if (!Object.keys(this.pain).length) this.painAt = s.time; this.pain[why] = (this.pain[why] ?? 0) + d; this.toll[why] = n; this.painT = s.time; } }
    if (evs.some(e => e.t === 'die') || s.time - this.painT > 3) this.flush();
    for (const e of evs) this.event(e, evs);
    if (s.time >= (this.minute + 1) * 60) { this.minute++; this.status(); }
    if (s.time - this.saved > 5 || evs.some(e => e.t === 'die' || e.t === 'fitted' || e.t === 'win' || e.t === 'raidEnd')) this.save();
  }
  private flush() { const l = Object.entries(this.pain); if (!l.length) return; this.note(`受傷 ${Math.round(l.reduce((a, [, n]) => a + n, 0))}（${l.map(([w, n]) => `${w} ${Math.round(n)}`).join('、')}），車體剩 ${Math.round(this.sim.car.hp)}`, this.painAt); this.pain = {}; }
  private where() { const s = this.sim, d = Math.round(Math.hypot(s.car.x - home.x, s.car.z - home.z)); return s.inHome ? '在領地' : `${AREA[bandOf(s.car.x, s.car.z)]}，離家 ${d} 公尺`; }
  private bag(b: Record<string, number>) { return materials.filter(el => b[el]).map(el => `${materialName[el]}${b[el]}`).join('、') || '沒有'; }
  private status() {
    const s = this.sim, S = this.span, r = Math.round, all = Math.max(1, S.fight + S.hide + S.still + S.drive), k = (n: number) => r(n / all * 100);
    this.note(`【每分鐘】${this.where()}｜車體 ${r(s.car.hp)}、能量 ${r(s.car.energy)}、動靜 ${r(s.hunter.stir)}、帶 ${s.load} 份｜這分鐘：打鬥 ${k(S.fight)}%、壓低 ${k(S.hide)}%、開車沒遇敵 ${k(S.drive)}%、停著 ${k(S.still)}%｜每秒 ${r(S.frames / Math.max(0.01, S.real))} 格，最久一格 ${r(S.slow * 1000)} 毫秒${this.net.skips ? `｜右鍵斷掉又馬上接上 ${this.net.skips} 次` : ''}`); this.net.skips = 0; this.clear();
  }
  private event(e: Ev, all: Ev[]) {
    const s = this.sim, n = (t: string) => this.note(t), stir = `動靜 ${Math.round(s.hunter.stir)}`;
    switch (e.t) {
      case 'spot': n(`被${spell(e.el)}魔法師發現（${this.where()}）`); break;
      case 'lost': n(`甩開${spell(e.el)}魔法師`); break;
      case 'sneak': n(`${e.back ? '背後' : ''}偷襲${spell(e.el)}魔法師`); break;
      case 'kill': n(`打倒${spell(e.el)}魔法師，${stir}${s.called ? '，大巫師來的時候' : ''}`); break;
      case 'counter': n(`接招成功：${spell(e.el)}`); break;
      case 'throw': n(`射回火球${e.grade === 'perfect' ? '（金色）' : ''}`); break;
      case 'early': n('打石頭按太早'); break; case 'windSlip': n(this.slip()); break; case 'overheat': n('網子過熱'); break; case 'empty': if (++this.span.shots === 1) n('能量不足，射不出來'); break;
      case 'ram': n(e.boss ? '撞大巫師' : e.power ? '充能衝撞' : '普通衝撞'); break; case 'block': n('撞在護盾上'); break; case 'break': n(`打破${spell(e.el)}魔法師的護盾`); break;
      case 'pickup': n(`撿到${e.kind === 'repair' ? '修理包' : e.kind === 'cell' ? '電池' : `${materialName[e.kind]} ${e.n}`}，身上 ${s.load} 份`); break;
      case 'home': n(`回領地卸貨：${this.bag(e.got)}，當時動靜 ${Math.round(s.arrived)}，存量 ${this.bag(s.store)}`); break;
      case 'install': n(`製作或修好「${node(e.kind).name}」，共 ${s.modules.size} 個能用`); break;
      case 'resist': if (++this.vain === 1) n('沒有破咒核心，還是開始打大巫師'); break;
      case 'ward': if (++this.dull === 1) n(e.ram ? '撞在大巫師給的防護罩上' : '打在大巫師給的防護罩上'); break;
      case 'omen': this.vain = this.dull = 0; { const k = s.mages.filter(m => m.busy && (m.state === 'alert' || m.state === 'stun')).length; n(`大巫師要來了（${this.where()}）${k ? `，${k} 個小魔法師還在跟你打` : ''}`); }; break; case 'hunterCome': n('大巫師到場'); break; case 'hunterSpot': n('被大巫師盯上'); break; case 'hunterLost': n('大巫師跟丟'); break; case 'hunterStun': n('大巫師停住'); break; case 'escape': n(`甩掉大巫師${this.vain ? `，沒有核心卻打中他 ${this.vain} 下` : ''}`); break;
      case 'duel': n(`到石門決戰，升級 ${s.modules.size} 個`); break; case 'gateOpen': n('打贏大巫師，石門開了'); break;
      case 'raidOmen': n(`【來襲】第 ${s.raid.wave} 波，共 ${s.raid.size} 個人，存量 ${this.bag(s.store)}，升級 ${s.modules.size} 個`); break;
      case 'raidGroup': n(`一組人到了，還有 ${s.raid.left} 個`); break; case 'raidLoot': n(`被扛走 ${e.n} 份`); break; case 'raidSaved': n(`搶回 ${e.n} 份`); break; case 'raidGone': n(`${e.n} 份被帶走`); break;
      case 'raidEnd': n(`【來襲結束】第 ${s.raid.wave} 波：${END[e.outcome]}，打倒 ${s.raid.down} 個，損失 ${this.bag(s.raid.bill)}${s.raid.harmed ? `，「${node(s.raid.harmed as Upgrade).name}」受損` : ''}`); break;
      case 'work': n(`開始拆箱子，第 ${s.heist!.tries} 次，已經拆了 ${Math.round(s.heist!.done * 100)}%`); break; case 'workStop': n(`停手，拆了 ${Math.round(e.done * 100)}%，連續拆了 ${s.heist!.strain.toFixed(1)} 秒`); break;
      case 'stolen': n(`【得手】箱子拆下來了，${stir}`); break; case 'lit': n(`被塔上的燈照到，第 ${s.lampTimes} 次（${this.where()}）`); break; case 'bell': n('敲鐘，村裡的人都跑出來了'); break; case 'cooled': n(`封印熄了，一共跑出來 ${s.heist!.rouse.total} 個`); break; case 'partDrop': n('箱子掉在路上'); break; case 'regain': n('撿回箱子，封印又亮了'); break; case 'fitted': n(`【帶回領地】裝上「${node(s.heist!.loot).name}」，被追了 ${Math.round(s.heist!.chased)} 秒`); break;
      case 'die': n(`【車壞了】第 ${s.deaths} 次，${this.where()}，${stir}，大巫師${s.hunter.here ? '在場' : '不在'}${s.hunter.here && !s.modules.has('core') ? `，還沒有核心，打中他 ${this.vain} 下` : ''}`); break; case 'spill': n(`掉了 ${e.n} 份材料`); break; case 'respawn': n('從領地重來'); break; case 'win': n('【過關】'); break;
    }
    void all;
  }
  /** 這一局的全部文字 */
  private page() {
    const s = this.sim, q = s.stats, pain = Object.entries(s.toll).sort((a, b) => b[1] - a[1]).map(([w, n]) => `${w} ${Math.round(n)}`).join('、') || '沒有';
    return [`== 魔法世界與機械堡壘紀錄${s.heist ? '，村莊試玩' : ''} ==`, this.head, `${s.heist ? s.world.size > 1 ? '大' : '小' : ''}${s.chapter.place} ${String(s.world.seed).padStart(4, '0')}，玩了 ${clock(s.time)}，${s.phase === 'won' || s.heist?.state === 'home' ? '過關' : s.phase === 'dead' ? '車壞了' : '還沒過關'}，車壞 ${s.deaths} 次，打倒 ${q.kill} 個，帶材料回家 ${s.outings} 趟`,
      `接招 ${q.counter}、射回 ${q.reflect}（金色 ${q.perfect}）、衝撞 ${q.ram}（充能 ${q.power}）、偷襲 ${q.sneak}、打斷 ${q.interrupt}、甩掉大巫師 ${q.escape}`, `受傷來源：${pain}`, `能用的升級：${[...s.modules].map(id => node(id).name).join('、') || '沒有'}${s.broken.size ? `；受損：${[...s.broken].map(id => node(id).name).join('、')}` : ''}`,
      C.raid.on ? `來襲：${s.raid.record.map((r, i) => `第 ${i + 1} 次${END[r.outcome]}、少 ${r.lost} 份`).join('；') || '沒有'}（引來的動靜門檻 ${C.raid.loud}）` : '來襲：這一版關閉', '--', ...this.lines].join('\n');
  }
  /** 最近幾局，最新的在最前面 */
  text() { if (this.sim.time >= 1) this.flush(); return [...(this.sim.time >= 1 ? [this.page()] : []), ...this.old].slice(0, KEEP).join('\n\n'); }
  save() { if (!this.sim || this.sim.time < 1) return; this.saved = this.sim.time; try { localStorage.setItem(KEY, JSON.stringify([this.page(), ...this.old].slice(0, KEEP))); } catch { /* 存不了，這次開著的時候還是能複製 */ } }
}
