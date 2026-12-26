/** 手機操作：左手搖桿、右手按鈕。上半部是純規則（搖桿怎麼變成油門和方向盤、自動瞄準誰），下半部才碰畫面上的按鈕。 */
import { config as C } from './config';
import { wrap, yawTo, type Input, type Sim } from './sim';

/** x、y：搖桿推到哪裡，右和上是正的，最遠是 1。yaw：同一個方向換成世界裡的角度，和車頭同一套；push：推多遠，0 到 1 */
export interface Stick { on: boolean; x: number; y: number; yaw: number; push: number }
export interface Foe { id: number; x: number; z: number }
/** 自動駕駛和自動瞄準要記住的事 */
export interface Hand { back: boolean; spin: boolean; stuck: number; free: number; mark: number | null }
export const hand = (): Hand => ({ back: false, spin: false, stuck: 0, free: 0, mark: null });
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** 看螢幕（手機預設）：往畫面哪邊推，車就往那邊開。車子照樣要有在動才轉得了彎，所以重量感一樣。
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
/** 看車頭（電腦預設）：左右兩小塊（水平線上下各 15 度）是原地旋轉，上面是前進、下面是後退，越偏旁邊轉得越多。車頭完全自己控制，不會自動幫忙。
 *  後退時和方向盤一樣，往哪邊推，車尾就往哪邊去。進了旋轉區要多離開一點才算出來，手指在邊界上才不會一直跳 */
export function wheel(s: Stick, h: Hand): { x: number; y: number; spin: number } {
  if (!s.on || s.push < 0.12) { h.spin = h.back = false; return { x: 0, y: 0, spin: 0 }; }
  h.spin = Math.abs(Math.atan2(s.y, Math.abs(s.x))) < (h.spin ? 0.33 : ZONE.car[2]); if (h.spin) return { x: 0, y: 0, spin: Math.sign(s.x) * s.push };
  h.back = s.y < 0; const side = Math.abs(s.x) / s.push; return { x: Math.sign(s.x) * clamp((side - 0.1) / 0.8, 0, 1) ** 1.2, y: h.back ? -s.push : s.push, spin: 0 };
}
/** 看車頭的鍵盤：只按 A 或 D 就原地轉，加上 W 或 S 就邊開邊轉 */
export const wheelKeys = (x: number, y: number) => y ? { x, y, spin: 0 } : { x: 0, y: 0, spin: x };
/** 兩種開法。car：看車頭；screen：看螢幕 */
export type Drive = 'car' | 'screen';
/** 搖桿外圈的分區，和上面兩種開法實際換檔的角度一樣。前兩個數：離正前方幾弧度以內一定是前進、幾弧度以外一定是後退；中間那段，看螢幕時照剛才的方向，看車頭時是原地旋轉 */
export const ZONE: Record<Drive, readonly number[]> = { car: [Math.PI * 5 / 12, Math.PI * 7 / 12, Math.PI / 12], screen: [1.4, 1.85] };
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
  drive: Drive = 'car'; private drawn = ''; private ring: SVGSVGElement; fire = false; net = false; crouch = false; private dashed = false; private stickId: number | null = null; private at = { x: 0, y: 0 }; private held = new Map<string, number>(); private knob: HTMLElement; private base: HTMLElement; private vec = { x: 0, y: 0 };
  constructor(private root: HTMLElement, private point: (e: PointerEvent) => { x: number; y: number }) {
    const q = (id: string) => root.querySelector<HTMLElement>('#' + id)!; this.base = q('stick'); this.knob = q('knob'); this.ring = root.querySelector<SVGSVGElement>('#zones')!;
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
  /** 外圈的顏色：綠色前進、橘色後退、藍色原地旋轉。推到哪一區，那一區就亮起來。看螢幕的開法跟著車頭轉 */
  private paint(sim: Sim, h: Hand, camera: number, on: boolean) {
    const turn = this.drive === 'screen' ? Math.round((camera - sim.car.yaw) * 180 / Math.PI) : 0, now = !on ? '' : h.spin ? (this.vec.x < 0 ? 'left' : 'right') : h.back ? 'back' : 'go', key = `${this.drive} ${turn} ${now} ${h.back}`; if (key === this.drawn) return;
    if (!this.drawn.startsWith(this.drive + ' ')) {
      const [a, b] = ZONE[this.drive], at = (t: number, r = 62) => `${(Math.sin(t) * r).toFixed(1)} ${(-Math.cos(t) * r).toFixed(1)}`, arc = (from: number, to: number) => `M${at(from)}A62 62 0 ${to - from > Math.PI ? 1 : 0} 1 ${at(to)}`, wedge = (from: number, to: number) => `${arc(from, to)}L0 0Z`, icon = (x: number, k: number) => `<g class="z-icon" transform="translate(${x} 0) scale(${k} 1)"><path class="z-line" d="M-3.6 -5.4A6.5 6.5 0 1 0 3.6 -5.4"/><path class="z-head" d="M-1 -8.2L5.6 -8.8L1.8 -2.2Z" stroke="none"/></g>`;
      this.ring.innerHTML = `<path class="z-go" d="${arc(-a, a)}"/><path class="z-back" d="${arc(b, 2 * Math.PI - b)}"/><path class="z-side z-right" d="${arc(a, b)}"/><path class="z-side z-left" d="${arc(-b, -a)}"/>` + (this.drive === 'car' ? `<path class="z-wedge z-left" d="${wedge(-b, -a)}"/><path class="z-wedge z-right" d="${wedge(a, b)}"/>${icon(-49, 1)}${icon(49, -1)}` : '') + `<path class="z-icon" d="M-8 -45L0 -53L8 -45"/><path class="z-icon" d="M-8 45L0 53L8 45"/>`;
    }
    this.drawn = key; this.ring.style.transform = `rotate(${turn}deg)`; this.base.dataset.drive = this.drive; this.base.dataset.now = now; this.base.dataset.gear = h.back ? 'back' : 'go';
  }
  read(sim: Sim, h: Hand, camera: number, dt: number): Input & { foe: Foe | null } {
    const a = aim(sim, h, this.net), dash = this.dashed; this.dashed = false; if (dash) this.crouch = false;
    const s = this.stick(camera);
    const go = this.drive === 'car' ? wheel(s, h) : steer(sim, s, h, dt); this.paint(sim, h, camera, s.on && s.push >= 0.12);
    return { ...go, aim: a.yaw, fire: this.fire, net: this.net, crouch: this.crouch, dash, lead: dash ? ramMark(sim) : undefined, foe: a.foe };
  }
}
