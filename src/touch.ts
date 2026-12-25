/** 手機操作：左手搖桿、右手按鈕。上半部是純規則（搖桿怎麼變成油門和方向盤、自動瞄準誰），下半部才碰畫面上的按鈕。 */
import { config as C } from './config';
import { wrap, yawTo, type Input, type Sim } from './sim';

/** x、y：搖桿推到哪裡，右和上是正的，最遠是 1。yaw：同一個方向換成世界裡的角度，和車頭同一套；push：推多遠，0 到 1 */
export interface Stick { on: boolean; x: number; y: number; yaw: number; push: number }
export interface Foe { id: number; x: number; z: number }
/** 自動駕駛和自動瞄準要記住的事 */
export interface Hand { back: boolean; stuck: number; free: number; mark: number | null }
export const hand = (): Hand => ({ back: false, stuck: 0, free: 0, mark: null });
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** 手機預設的開法，和鍵盤 WASD 一樣以車頭為準：上是前進、下是倒車、左右是方向盤。
 *  正上正下附近方向盤比較鈍，好微調。推到正左正右時，照剛才的前進或倒車慢慢開，因為車子要有在動才轉得了彎。
 *  倒車時如果前面有正在打你的人，車頭會自己慢慢對著他；自己打方向盤就聽你的。 */
export function wheel(sim: Sim, s: Stick, h: Hand): { x: number; y: number } {
  if (!s.on || s.push < 0.12) { h.back = false; return { x: 0, y: 0 }; }
  const up = s.y / s.push, side = Math.abs(s.x); if (Math.abs(up) > 0.25) h.back = up < 0;
  let x = Math.sign(s.x) * clamp((side - 0.14) / 0.7, 0, 1) ** 1.3; const y = (h.back ? -1 : 1) * s.push * clamp(Math.abs(up) * 1.5, 0.45, 1);
  if (h.back) { const f = facing(sim); if (f !== null) x += clamp(f * 1.8, -0.8, 0.8) * (1 - Math.abs(x)); }
  return { x, y };
}
/** 倒車時車頭該對著誰：有破咒核心時大巫師優先，不然是最近的、已經發現你的魔法師。回傳還差多少角度，沒有就是 null */
function facing(sim: Sim): number | null {
  const c = sim.car, l = targets(sim).filter(f => f.id === -1 || sim.mages.some(m => m.id === f.id && (m.state === 'alert' || m.state === 'stun'))).map(f => ({ off: wrap(yawTo(f.x - c.x, f.z - c.z) - c.yaw), d: f.id === -1 && sim.modules.has('core') ? 0 : Math.hypot(f.x - c.x, f.z - c.z) })).filter(f => Math.abs(f.off) < 1.9).sort((a, b) => a.d - b.d);
  return l[0]?.off ?? null;
}

/** 以螢幕方向為準的開法（可以選，電腦和手機共用）：往畫面哪邊推，車就往那邊開。車子照樣要有在動才轉得了彎，所以重量感一樣。
 *  車只能沿著車身前後走：往車頭那半邊推是前進、邊開邊轉過去；往車尾那半邊拉一律倒車，車頭不掉頭，不管面前有沒有敵人。
 *  想掉頭就先往旁邊推，車頭轉過去之後再往下。 */
export function steer(sim: Sim, s: Stick, h: Hand, dt: number): { x: number; y: number } {
  const c = sim.car; if (!s.on || s.push < 0.12) { h.back = false; h.stuck = h.free = 0; return { x: 0, y: 0 }; }
  const off = wrap(s.yaw - c.yaw), wide = Math.abs(off); h.back = wide > (h.back ? 1.4 : 1.85); // 兩個門檻不同，剛好在正側邊時才不會忽前忽後
  if (h.free > 0) { h.free -= dt; return { x: off > 0 ? 1 : -1, y: -1 }; } // 卡住了：先倒一點車，同時把車頭轉過去
  if (h.back) { const tail = wrap(off + Math.PI); return { x: clamp(tail * 2, -1, 1), y: -s.push }; }
  h.stuck = Math.abs(c.v) < 1 && s.push > 0.5 && !c.net && c.dash <= 0 ? h.stuck + dt : 0; if (h.stuck > 0.9) { h.stuck = 0; h.free = 0.7; }
  return { x: clamp(-off * 2.4, -1, 1), y: wide > 1.2 ? Math.min(s.push, 0.8) : s.push };
}
/** 鍵盤的四個方向也當成搖桿推到底。camera 是鏡頭朝哪邊 */
export const keyStick = (x: number, y: number, camera: number): Stick => ({ on: !!(x || y), x, y, push: x || y ? 1 : 0, yaw: wrap(camera + Math.atan2(-x, y)) });

/** 玩家現在看得到、也打得到的對象。藏在暗處的人不會因為自動瞄準而露餡 */
export function targets(sim: Sim): Foe[] {
  const c = sim.car, l: Foe[] = [];
  for (const m of sim.mages) { if (m.state === 'dead' || m.state === 'hidden' || sim.warded(m)) continue; const d = Math.hypot(m.x - c.x, m.z - c.z); if (d < C.gun.range - 4 && sim.blockAt(c.x, c.z, m.x, m.z, false) === 1 && (sim.spots(m.x, m.z) || sim.senses(m) || (m.state === 'alert' && d < C.vision.lamp * 0.88))) l.push(m); }
  const H = sim.hunter; if (H.here && Math.hypot(H.x - c.x, H.z - c.z) < C.gun.range) l.push({ id: -1, x: H.x, z: H.z }); return l;
}

/** 自動瞄準。射擊：車頭 120 度裡最正面、最近的人。接招：先轉向飛過來的魔法；抓著火球時改瞄敵人，任何方向都行 */
export function aim(sim: Sim, h: Hand, net: boolean): { yaw: number; foe: Foe | null } {
  const c = sim.car, to = (p: { x: number; z: number }) => yawTo(p.x - c.x, p.z - c.z), far = (p: { x: number; z: number }) => Math.hypot(p.x - c.x, p.z - c.z);
  if (net && !sim.orb) {
    let best = 26, yaw: number | null = null; for (const s of sim.shots) { if (s.kind === 'bullet' || s.kind === 'reflect' || s.kind === 'shard') continue; const d = far(s); if (d < best && (c.x - s.x) * s.vx + (c.z - s.z) * s.vz > 0) { best = d; yaw = to(s); } }
    const bolt = sim.mages.filter(m => m.el === 'bolt' && m.cast > 0.3 && sim.sees(m)).sort((a, b) => b.cast - a.cast)[0]; if (bolt && (yaw === null || (best > 12 && bolt.cast > C.spells.bolt.windup - 0.6))) yaw = to(bolt);
    if (yaw !== null) return { yaw, foe: null };
  }
  const all = net || sim.orb, score = (f: Foe) => Math.abs(wrap(to(f) - c.yaw)) * (all ? 5 : 14) + far(f) - (f.id === h.mark ? 6 : 0) - ((f.id === -1 && sim.modules.has('core')) || (sim.raid.on && sim.mages.some(m => m.id === f.id && m.raid?.sack.length)) ? 8 : 0); // 已經瞄著的人稍微優先，準星才不會跳來跳去
  const foe = targets(sim).filter(f => all || sim.inArc(to(f))).sort((a, b) => score(a) - score(b))[0] ?? null; h.mark = foe?.id ?? null;
  return { yaw: foe ? to(foe) : c.yaw, foe };
}

/** 充能衝撞的對象：車頭前方不遠的人。沒有就照車頭方向衝，閃招時不會被帶歪 */
export function ramMark(sim: Sim): number | undefined {
  const c = sim.car; if (c.charged <= 0) return undefined;
  const near = targets(sim).filter(f => f.id !== -1 || sim.hunter.weak).map(f => ({ yaw: yawTo(f.x - c.x, f.z - c.z), d: Math.hypot(f.x - c.x, f.z - c.z) })).filter(f => f.d < 15 && Math.abs(wrap(f.yaw - c.yaw)) < 0.7).sort((a, b) => a.d - b.d)[0]; return near?.yaw;
}

/** 介面文字換成手機的說法 */
const words: [RegExp, string][] = [
  [/重新按一次左鍵/g, '重新按一次「射擊」'], [/面向它按住右鍵/g, '按住「接招」'], [/按住 ?右鍵/g, '按住「接招」'], [/按住 Shift ?/g, '按「壓低」'], [/按空白鍵/g, '按「衝刺」'], [/按 E /g, '按「工作台」'], [/按 ?E 打開工作台/g, '按「工作台」'],
  [/右鍵/g, '「接招」'], [/左鍵/g, '「射擊」'], [/空白鍵/g, '「衝刺」'], [/Shift/g, '「壓低」'], [/飛向準星/g, '飛向瞄準的敵人'], [/射向準星/g, '射向瞄準的敵人'], [/對準之後/g, '']];
export const phrase = (t: string) => words.reduce((s, [a, b]) => s.replace(a, b), t).replace(/按「工作台」打開工作台/g, '按「工作台」');

/** 畫面上的搖桿和按鈕。point 把手指的位置換成遊戲畫面裡的座標（直拿時畫面是轉過來的） */
export class Pad {
  /** true：上下左右以車頭為準，和鍵盤一樣。false：以螢幕方向為準 */
  wheel = true; fire = false; net = false; crouch = false; private dashed = false; private stickId: number | null = null; private at = { x: 0, y: 0 }; private held = new Map<string, number>(); private knob: HTMLElement; private base: HTMLElement; private vec = { x: 0, y: 0 };
  constructor(private root: HTMLElement, private point: (e: PointerEvent) => { x: number; y: number }) {
    const q = (id: string) => root.querySelector<HTMLElement>('#' + id)!; this.base = q('stick'); this.knob = q('knob');
    const zone = q('stick-zone'), R = 52, place = (x: number, y: number) => { y -= zone.offsetTop; this.base.style.left = `${x}px`; this.base.style.top = `${y}px`; };
    // 搖桿：左半邊按哪裡都行，搖桿會出現在手指下面
    zone.addEventListener('pointerdown', e => { if (this.stickId !== null) return; e.preventDefault(); this.stickId = e.pointerId; this.grab(zone, e); this.at = this.point(e); place(this.at.x, this.at.y); this.base.classList.add('on'); });
    zone.addEventListener('pointermove', e => {
      if (e.pointerId !== this.stickId) return; const p = this.point(e); let x = p.x - this.at.x, y = p.y - this.at.y; const l = Math.hypot(x, y);
      if (l > R * 1.5) { this.at.x += x * (1 - R * 1.5 / l); this.at.y += y * (1 - R * 1.5 / l); place(this.at.x, this.at.y); } // 推太遠，底座跟著手指走，回頭比較快
      const k = Math.min(1, R / Math.max(l, 1)); x *= k; y *= k; this.vec = { x: x / R, y: y / R }; this.knob.style.transform = `translate(${x}px,${y}px)`;
    });
    const drop = (e: PointerEvent) => { if (e.pointerId === this.stickId) this.center(); }; for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) zone.addEventListener(t, drop);
    const hold = (id: string, down: () => void, up: () => void) => { const b = q(id); b.addEventListener('pointerdown', e => { e.preventDefault(); this.held.set(id, e.pointerId); this.grab(b, e); b.classList.add('on'); down(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(t, e => { if (this.held.get(id) !== e.pointerId) return; this.held.delete(id); b.classList.remove('on'); up(); }); };
    hold('t-fire', () => { this.fire = true; }, () => { this.fire = false; }); hold('t-net', () => { this.net = true; }, () => { this.net = false; }); hold('t-dash', () => { this.dashed = true; }, () => {}); hold('t-low', () => { this.crouch = !this.crouch; }, () => {});
  }
  private grab(el: HTMLElement, e: PointerEvent) { try { el.setPointerCapture(e.pointerId); } catch { /* 手指已經離開 */ } }
  private center() { this.stickId = null; this.vec = { x: 0, y: 0 }; this.knob.style.transform = ''; this.base.classList.remove('on'); this.base.style.left = this.base.style.top = ''; }
  /** 暫停、換畫面時全部放開 */
  reset() { this.center(); this.held.clear(); this.fire = this.net = this.dashed = this.crouch = false; this.root.querySelectorAll('.on').forEach(b => b.classList.remove('on')); }
  /** 搖桿推的方向，換成世界裡的角度 */
  stick(camera: number): Stick { const { x, y } = this.vec, push = Math.min(1, Math.hypot(x, y)); return { on: this.stickId !== null, x, y: -y, push, yaw: wrap(camera + Math.atan2(-x, -y)) }; }
  read(sim: Sim, h: Hand, camera: number, dt: number): Input & { foe: Foe | null } {
    const a = aim(sim, h, this.net), dash = this.dashed; this.dashed = false; if (dash) this.crouch = false;
    const s = this.stick(camera);
    return { ...(this.wheel ? wheel(sim, s, h) : steer(sim, s, h, dt)), aim: a.yaw, fire: this.fire, net: this.net, crouch: this.crouch, dash, lead: dash ? ramMark(sim) : undefined, foe: a.foe };
  }
}
