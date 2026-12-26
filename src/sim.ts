/** 遊戲規則。完全不碰畫面和聲音，之後可以整檔翻成 Godot 的 GDScript（Godot 同樣是 -Z 朝前、Y 朝上，角度直接通用）。
 *  每一步 step(dt, input) 更新狀態，並把發生的事寫進 events，讓畫面和聲音自己反應。 */
import { config as C, type Element } from './config';
import { before, core, CORE_BRANCHES, materials, node, none, tree, type Material, type Upgrade } from './tree';
import { Hunter } from './hunter';
import { forest, type Chapter } from './chapter';
import { Heist } from './heist';
import { Searchlight } from './lamp';
import { Raid, type Outcome, type Raider } from './raid';
import { bandOf, ground, home, start, RADIUS, type Obstacle, type World } from './world';

export interface Input { x: number; y: number; aim: number; fire: boolean; net: boolean; crouch: boolean; dash: boolean; /** 只有手機用：這次衝刺要自動對準的方向 */ lead?: number; /** 只有「看車頭」的開法用：原地旋轉，1 是順時針、-1 是逆時針 */ spin?: number }
export const idle = (aim = 0): Input => ({ x: 0, y: 0, aim, fire: false, net: false, crouch: false, dash: false });
export type MageState = 'hidden' | 'patrol' | 'alert' | 'search' | 'stun' | 'dead';
export interface Mage {
  id: number; el: Element; group: number; ambush: number; home: { x: number; z: number; face: number; /** 固定巡邏路線 */ route?: { x: number; z: number }[] }; leg: number; // leg：走到路線的第幾點
  x: number; z: number; yaw: number; hp: number; state: MageState;
  level: 1 | 2; shield: boolean; // 中級有護盾，打破了就和初級一樣
  push: { x: number; z: number }; // 被車撞飛的速度，很快就停
  trail: { x: number; z: number }; look: number; dodge: number; // 你最後的車速；張望還剩幾秒；撞到障礙物後往旁邊繞還剩幾秒
  caught: boolean;               // 被偷襲後還暈著，這時打倒他很安靜
  sense: number;                 // 0 沒發現，1 完全發現
  t: number; wander: { x: number; z: number };
  cast: number; rest: number;    // cast > 0 表示正在唱咒，數值是已經唱了幾秒
  poke: number;                  // 這次唱咒已經吃了多少傷害，夠多就被打斷
  raid?: Raider;                 // 來襲領地的人才有
  castYaw: number; seen: { x: number; z: number }; unseen: number; side: number; moving: boolean;
  mob?: boolean; hurry?: boolean; // 鐘響後從房子裡跑出來的人；還在趕去你最後的位置
  busy?: boolean;                // 大巫師要來時已經在跟你打：他在場也繼續打，沒有防護罩
  point?: boolean;               // 正用光束照著車，幫大巫師指路
}
export type ShotKind = Element | 'bullet' | 'reflect' | 'shard';
export interface Shot { id: number; kind: ShotKind; x: number; z: number; y: number; vx: number; vz: number; r: number; life: number; age: number; damage: number; perfect?: boolean; /** 蓄能砲的砲彈 */ heavy?: boolean; grip: number; target?: number; /** 龍捲風掙脫前撐了多久，until（用 age 算）之前再抓就接著算 */ kept?: { held: number; until: number } }
export type Ev =
  | { t: 'shoot' | 'catchFire' | 'dash' | 'overheat' | 'splash' | 'early' | 'hurt' | 'die' | 'win' | 'soak' | 'windGrab' | 'windSlip' | 'windOver' | 'empty' | 'noDash' | 'cloak' | 'gateOpen' | 'respawn'; x: number; z: number }
  | { t: 'throw'; x: number; z: number; grade: 'perfect' | 'good'; turns: number }
  | { t: 'hit'; x: number; z: number; damage: number; el: Element }
  | { t: 'sneak'; x: number; z: number; el: Element; back: boolean }
  | { t: 'ward'; x: number; z: number; el: Element; id: number; ram: boolean } // 打在防護罩上，沒有作用
  | { t: 'interrupt' | 'hear' | 'kill' | 'cast' | 'spot' | 'lost' | 'appear'; x: number; z: number; el: Element }
  /** 大巫師：預兆、到場、發現你、跟丟、被打到暫停、離開、你甩掉他了 */
  | { t: 'omen' | 'hunterCome' | 'hunterSpot' | 'hunterLost' | 'hunterStun' | 'hunterLeave' | 'escape' | 'resist'; x: number; z: number }
  /** 大巫師受傷、被打倒 */
  | { t: 'bossHit'; x: number; z: number; damage: number } | { t: 'bossDown' | 'duel'; x: number; z: number }
  /** 新能力：放出殘影、殘影被拆穿、噴出白霧、蓄能砲存了 n 格、開砲、網子接住紅圈、跳起來 */
  | { t: 'decoy' | 'decoyPop' | 'steam' | 'cannon' | 'catchMark' | 'jump'; x: number; z: number } | { t: 'store'; x: number; z: number; n: number }
  | { t: 'blast'; x: number; z: number; r: number } | { t: 'topple'; x: number; z: number; id: number }
  /** 停進領地：這趟帶回哪些材料，fresh 是有沒有新的一批魔法師進森林 */
  | { t: 'home'; x: number; z: number; got: Record<Material, number>; fresh: boolean }
  /** 領地遇襲：預兆、下一組快到了、一組人到了；開始搬、搬到 n 份、被搬走了、搶回來了；結束 */
  | { t: 'raidOmen' | 'raidNext' | 'raidGroup' | 'raidGrab'; x: number; z: number } | { t: 'raidLoot' | 'raidGone' | 'raidSaved'; x: number; z: number; n: number } | { t: 'raidEnd'; x: number; z: number; outcome: Outcome }
  /** 普通衝撞被護盾彈開；護盾破了 */
  | { t: 'block'; x: number; z: number; el: Element; id: number } | { t: 'break'; x: number; z: number; el: Element }
  | { t: 'install'; x: number; z: number; kind: Upgrade } | { t: 'rattle'; x: number; z: number; n: number }
  /** 衝刺撞到人。boss：撞的是大巫師。bump：一般開車把人推開 */
  | { t: 'ram'; x: number; z: number; boss: boolean; power: boolean }
  /** 接招成功：補了多少能量，下一次衝撞充能 */
  | { t: 'counter'; x: number; z: number; el: Element; energy: number }
  | { t: 'bump'; x: number; z: number }
  | { t: 'fizzle'; x: number; z: number; kind: ShotKind }
  | { t: 'smash'; x: number; z: number }
  /** 車壞掉，身上的 n 份材料掉在這裡 */
  | { t: 'spill'; x: number; z: number; n: number }
  | { t: 'soakUp'; x: number; z: number } | { t: 'charge'; x: number; z: number; stored: boolean }
  | { t: 'bolt'; x: number; z: number; x2: number; z2: number }
  /** 偷東西：開始拆、敲一下（loud 是 0 到 1）、停手、拆下來了；敲鐘、封印閃一下、封印熄了；車壞掉時掉了、撿回來、裝好 */
  | { t: 'rouse'; x: number; z: number; face: number }
  | { t: 'work' | 'lit' | 'stolen' | 'bell' | 'pulse' | 'cooled' | 'partDrop' | 'regain' | 'fitted'; x: number; z: number } | { t: 'knock'; x: number; z: number; loud: number } | { t: 'workStop'; x: number; z: number; done: number }
  | { t: 'pickup'; x: number; z: number; kind: Material | 'repair' | 'cell'; n: number };

const TAU = Math.PI * 2;
export const wrap = (a: number) => { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; };
/** 角度 0 朝北（-z）；這兩個函式和 Three.js 的 rotation.y 方向一致 */
export const dirX = (yaw: number) => -Math.sin(yaw), dirZ = (yaw: number) => -Math.cos(yaw);
export const yawTo = (dx: number, dz: number) => Math.atan2(-dx, -dz);
export const smooth = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export class Sim {
  world: World;
  car = {
    x: start.x, z: start.z, vx: 0, vz: 0, yaw: 0, aim: 0, hp: C.car.hp, energy: 70, heat: 0,
    dash: 0, dashCd: 0, dashDir: 1, v: 0, steer: 0, twist: 0, kx: 0, kz: 0, gunCd: 0, sinceShot: 9, overheated: 0, swing: 0,
    boost: 0, soaked: 0, overload: 0, charged: 0, // charged：充能衝撞還剩幾秒
    crouch: false, brace: false, net: false, inFern: false, spinning: 0,
    netAge: 9,      // 這次按住右鍵多久了
    busy: 0,        // 網子剛接完一招，還要多久才空得出來
    busy2: 0,       // 雙重網的第二格
    cells: 0,       // 蓄能砲存了幾格
    steam: false,   // 鍋爐裡有一份蒸氣，放開右鍵就噴
    lift: 0,        // 跳起來多高，給畫面用
    leap: 0,        // 這次衝刺因為跳在障礙物上方，已經延長了幾秒
    hidden: true,   // 沒有任何警覺中的魔法師看得到車
    disguise: 0,    // 0 到 1，1 是鏡面迷彩完全展開
    thrust: C.car.dashCharges as number, // 推進器剩幾格
  };
  /** 被重力網抓住、繞著車轉的火球 */
  orb: { angle: number; turned: number; /** 雙重網接到的第二顆，會一起射出去 */ twin?: boolean } | null = null;
  /** 被網子抓住的龍捲風，以及已經撐了幾秒 */
  gust: { id: number; held: number } | null = null;
  /** 殘影假車。t 是還剩幾秒 */
  decoy: { x: number; z: number; yaw: number; t: number } | null = null; private decoyWait = 0;
  /** 還沒散掉的白霧 */
  fogs: { x: number; z: number; t: number }[] = [];
  private trigger = false;
  /** 掛在車上的大件，和幾份材料一樣吵 */
  burden = 0;
  modules = new Set<Upgrade>();  // 裝好、能用的升級
  broken = new Set<Upgrade>();   // 做好了但受損的升級，修好之前沒有作用
  private made: Upgrade[] = [];  // 做升級的順序
  toll: Record<string, number> = {}; // 到目前為止，每種東西各造成多少傷害
  arrived = 0;                   // 上次停進領地那一刻的動靜
  outings = 0; roamed = false;   // 出門帶材料回來過幾趟；這次離開領地夠遠了嗎
  carry = none();                // 帶在身上、還沒送回領地的材料
  store = none();                // 存在領地的材料，用來換升級
  docked = true;                 // 這次進領地已經卸過貨了嗎
  private parked = 0;
  private clank = 0; private lead: number | null = null;
  mages: Mage[] = [];
  shots: Shot[] = [];
  events: Ev[] = [];
  phase: 'play' | 'dead' | 'won' = 'play';
  paint = 1; // 塗裝，會影響多容易被發現
  private rumble = 0; private watched = false;
  dim = 0; // 車燈暗掉多少：壓低車身時慢慢變成 1
  time = 0; gateOpen = false; deaths = 0;
  stats = { reflect: 0, perfect: 0, smash: 0, wind: 0, charge: 0, interrupt: 0, sneak: 0, kill: 0, escape: 0, ram: 0, counter: 0, power: 0, trips: 0, broke: 0 };
  hunter: Hunter; raid: Raid; /** 這張地圖有東西可以偷才有 */ heist: Heist | null; /** 高塔上的燈，一座塔一盞 */ lamps: Searchlight[];
  /** 開局時的全部掩體。world.obstacles 是現在還站著的 */
  readonly cover: Obstacle[];
  private nextId = 1;
  private rnd: () => number;

  /** random 決定魔法師的一舉一動，seed 決定地圖。死掉重來、回領地都還是同一張 */
  constructor(random: () => number = Math.random, seed = 0, readonly chapter: Chapter = forest) {
    this.world = chapter.map(seed); this.rnd = random; this.cover = [...this.world.obstacles]; this.hunter = new Hunter(this, random); this.raid = new Raid(this, random);
    this.mages = this.world.spawns.map(s => this.freshMage(s.el, s.group, s.ambush ?? 0, { x: s.x, z: s.z, face: s.face, route: s.route }, s.level));
    this.heist = this.world.prize && chapter.loot ? new Heist(this, this.world.prize, chapter.loot) : null; this.lamps = this.world.lamps.map(p => new Searchlight(this, p)); for (const id of chapter.gear) this.fit(id);
  }
  private freshMage(el: Element, group: number, ambush: number, post: Mage['home'], level: Mage['level']): Mage {
    return { id: this.nextId++, el, group, ambush, home: post, level, shield: level > 1, x: post.x, z: post.z, yaw: post.face, hp: level > 1 ? C.shield.hp : C.mage.hp, state: ambush ? 'hidden' : 'patrol', sense: 0, t: 0, wander: { x: post.x, z: post.z }, cast: 0, rest: 1, poke: 0, caught: false, push: { x: 0, z: 0 }, castYaw: 0, seen: { x: 0, z: 0 }, unseen: 0, trail: { x: 0, z: 0 }, look: 0, dodge: 0, side: this.rnd() < 0.5 ? -1 : 1, moving: false, leg: 0 };
  }
  get random() { return this.rnd; }
  recruit(el: Element, group: number, post: Mage['home'], level: Mage['level']) { return this.freshMage(el, group, 0, post, level); }
  /** 做到底的分支有幾條。滿 CORE_BRANCHES 條才能做破咒核心 */
  get branches() { return tree.filter(b => b.nodes.every(n => this.owns(n.id))).length; }
  /** 做過這個升級嗎，受損的也算 */
  owns(id: Upgrade) { return this.modules.has(id) || this.broken.has(id); }
  /** 裝上一個升級 */
  fit(id: Upgrade) { this.modules.add(id); this.broken.delete(id); if (!this.made.includes(id)) this.made.push(id); }
  /** 最後做的、還沒壞的那個升級受損。破咒核心不會。沒有東西可以壞就回傳 null */
  harm() { const id = [...this.made].reverse().find(id => id !== core.id && this.modules.has(id)) ?? null; if (id) { this.modules.delete(id); this.broken.add(id); } return id; }
  /** 修理會用掉哪種材料：存最多的那種，古符石除外。沒有就是 null */
  get spare(): Material | null { return materials.filter(el => el !== 'rune' && this.store[el] > 0).sort((a, b) => this.store[b] - this.store[a])[0] ?? null; }
  /** 移動中的迷彩比較容易被認出來 */
  get veiled() { return Math.abs(this.car.v) > 0.6 ? C.veil.spot : 1; }
  /** 站在 x、z 的人現在被騙過了嗎：你躲在白霧裡，或殘影正在吸引他。走到面前還是看得到 */
  fooled(x: number, z: number) {
    const c = this.car, d = Math.hypot(c.x - x, c.z - z), S = C.steam; if (d < S.near) return false; if (this.decoy) return true;
    return this.fogs.some(f => Math.hypot(f.x - c.x, f.z - c.z) < S.radius);
  }
  /** 身上帶著幾份材料 */
  get load() { return materials.reduce((n, el) => n + this.carry[el], 0); }
  /** 會響的份數，有上限 */
  get clatter() { return Math.min(this.load + this.burden, C.carry.max); }
  /** 人在領地的範圍裡 */
  get inHome() { return Math.hypot(this.car.x - home.x, this.car.z - home.z) < home.r; }
  /** 領地正在保護你嗎：裡面誰都看不到你，也能卸貨修車。被大巫師盯上之後，要等他離開才算數；有人攻進來時也藏不住 */
  get safe() { return this.inHome && !this.hunter.hot && this.raid.state !== 'fight'; }
  get left() { return this.mages.filter(m => m.state !== 'dead').length; }

  // ---------- 幾何 ----------
  /** 這個障礙物擋不擋得住視線或魔法：矮掩體只在車身壓低時有用 */
  private covers(o: Obstacle, lowOk: boolean) { return (o.kind !== 'low' && o.kind !== 'log') || lowOk; }
  /** 從 a 到 b 第一個擋路的障礙物在多遠（0 到 1），沒有就是 1 */
  blockAt(ax: number, az: number, bx: number, bz: number, lowOk: boolean) {
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1; let best = 1;
    for (const o of this.world.obstacles) {
      if (!this.covers(o, lowOk)) continue;
      const t = ((o.x - ax) * dx + (o.z - az) * dz) / l2; if (t <= 0 || t >= best) continue;
      const r = o.r * 0.9; if ((ax + dx * t - o.x) ** 2 + (az + dz * t - o.z) ** 2 < r * r) best = t;
    }
    return best;
  }
  /** 中間有沒有山坡擋住視線：沿路取樣，看地面有沒有高過兩邊眼睛的連線 */
  private hill(m: Mage) {
    const c = this.car, a = ground(m.x, m.z) + 2.8, b = ground(c.x, c.z) + (c.crouch ? 1.3 : 3.2), n = Math.ceil(Math.hypot(m.x - c.x, m.z - c.z) / 2);
    for (let i = 1; i < n; i++) { const t = i / n; if (ground(m.x + (c.x - m.x) * t, m.z + (c.z - m.z) * t) > a + (b - a) * t) return true; } return false;
  }
  sees(m: Mage) { return !this.safe && !this.fooled(m.x, m.z) && this.blockAt(m.x, m.z, this.car.x, this.car.z, this.car.crouch) === 1 && !this.hill(m); }
  /** 大巫師來的時候霧會變濃，可視範圍縮小 */
  get haze() { return 1 - 0.22 * this.hunter.dread; }
  /** 掩體被毀掉 */
  topple(o: Obstacle) { const i = this.world.obstacles.indexOf(o); if (i < 0) return; this.world.obstacles.splice(i, 1); this.events.push({ t: 'topple', x: o.x, z: o.z, id: o.id }); }
  /** 大巫師要來或在場。已經在跟你打的小魔法師繼續打，其他的不出手，改成幫他指路 */
  get called() { return this.hunter.here || this.hunter.state === 'omen'; }
  /** 這個小魔法師現在有大巫師的防護罩，什麼攻擊都沒用 */
  warded(m: Mage) { return C.hunter.ward && this.called && !m.busy && !m.raid && m.state !== 'dead' && m.state !== 'hidden'; }
  /** 打得傷的對象：小魔法師和大巫師。瞄準輔助和火球鎖定都用這份名單，所以不會去鎖定有防護罩的人 */
  private foes() { const l: { id: number; x: number; z: number }[] = this.mages.filter(m => m.state !== 'dead' && m.state !== 'hidden' && !this.warded(m)); if (this.hunter.here) l.push({ id: Hunter.ID, x: this.hunter.x, z: this.hunter.z }); return l; }
  /** 這個魔法師現在最遠能從多遠發現你。畫面上的視線扇形也用同一個數字 */
  sightOf(m: Mage) {
    const c = this.car, S = C.stealth, P = C.paint[this.paint] ?? 1;
    return S.sight * (m.state === 'search' ? 1.15 : 1) * P * (c.crouch ? c.inFern ? S.fern : S.crouch : 1) * (1 + (Math.min(1, C.disguise.sight + this.clatter * C.carry.sight) - 1) * c.disguise);
  }
  /** 壓低時能隔著掩體感應到附近的魔法師 */
  senses(m: Mage) { return this.car.crouch && m.state !== 'dead' && m.state !== 'hidden' && Math.hypot(m.x - this.car.x, m.z - this.car.z) < C.stealth.scan; }
  /** 村莊裡的看守走到聲音那裡才開始算搜索的時間，所以引得開。森林裡從聽到就開始算 */
  trip(m: Mage, to: { x: number; z: number }) { return this.heist ? Math.hypot(m.x - to.x, m.z - to.z) / C.chase.search : 0; }
  /** 發出聲音：附近還沒發現你的魔法師會走過來查看 */
  noise(range: number) {
    const c = this.car; if (this.raid.on) return; this.hunter.hear(c.x, c.z, range * C.hunter.ears); // 領地打起來時，森林裡其他人不會來湊熱鬧
    for (const m of this.mages) if ((m.state === 'patrol' || m.state === 'search') && Math.hypot(m.x - c.x, m.z - c.z) < range) {
      if (m.state === 'patrol') this.events.push({ t: 'hear', x: m.x, z: m.z, el: m.el }); m.state = 'search'; m.t = C.stealth.searchTime + this.trip(m, c); m.look = 0; m.seen = { x: c.x, z: c.z };
    }
  }
  /** 玩家看不看得到這個點：在可視範圍內，而且中間沒有掩體 */
  spots(x: number, z: number) {
    const c = this.car, V = C.vision, dx = x - c.x, dz = z - c.z, off = Math.abs(wrap(yawTo(dx, dz) - c.aim)), k = smooth(this.dim);
    const far = V.lamp + (V.around - V.lamp) * smooth((off / V.halfAngle - 0.75) / 0.6), reach = (far + (V.crouch - far) * k) * this.haze;
    return Math.hypot(dx, dz) < reach * 0.88 && this.blockAt(c.x, c.z, x, z, false) === 1;
  }
  /** 跳得過去的東西。岩壁、高大的針葉樹和領地的棚子不行 */
  private static hop(o: Obstacle) { return o.kind === 'rock' || o.kind === 'moss' || o.kind === 'wall' || o.kind === 'low' || o.kind === 'log'; }
  /** 車子是不是正在障礙物上方。ahead 是多看多遠 */
  private over(ahead: number) { const c = this.car; return this.world.obstacles.some(o => Sim.hop(o) && o.kind !== 'low' && o.kind !== 'log' && Math.hypot(o.x - c.x, o.z - c.z) < o.r + C.car.radius + ahead); }
  /** 殘影：被盯上時衝刺，在原地留下一台假車 */
  private ghost() {
    const c = this.car; if (!this.modules.has('decoy') || this.decoyWait > 0 || !(this.watched || this.hunter.state === 'hunt')) return;
    this.decoy = { x: c.x, z: c.z, yaw: c.yaw, t: C.decoy.time }; this.decoyWait = C.decoy.wait; this.events.push({ t: 'decoy', x: c.x, z: c.z });
  }
  popDecoy() { if (this.decoy) this.events.push({ t: 'decoyPop', x: this.decoy.x, z: this.decoy.z }); this.decoy = null; }
  /** 雙重網接住大巫師的紅圈 */
  catchMark(m: { x: number; z: number }) {
    const c = this.car; if (!this.modules.has('twin') || !this.free() || Math.hypot(m.x - c.x, m.z - c.z) > C.twin.reach) return false;
    this.occupy(); c.heat = Math.min(95, c.heat + C.twin.heat); this.events.push({ t: 'catchMark', x: m.x, z: m.z }); this.countered('fire'); return true;
  }
  private collide(p: { x: number; z: number }, r: number, climb: boolean, fly = false) {
    for (const o of this.world.obstacles) {
      if (climb && (o.kind === 'low' || o.kind === 'log')) continue; // 蜘蛛腿直接跨過矮掩體
      if (fly && Sim.hop(o)) continue;
      const dx = p.x - o.x, dz = p.z - o.z, min = r + o.r, d2 = dx * dx + dz * dz;
      if (d2 < min * min && d2 > 1e-6) { const d = Math.sqrt(d2); p.x = o.x + dx / d * min; p.z = o.z + dz / d * min; }
    }
    const d = Math.hypot(p.x, p.z), lim = RADIUS - 2; if (d > lim && !(this.gateOpen && Math.hypot(p.x - this.world.gate.x, p.z - this.world.gate.z) < 9)) { p.x *= lim / d; p.z *= lim / d; }
  }

  // ---------- 主迴圈 ----------
  step(dt: number, i: Input) {
    if (this.phase !== 'play') return;
    this.time += dt;
    const awake = this.mages.filter(m => m.state === 'alert' || m.state === 'search'); const hunted = this.hunter.sees(); this.car.hidden = !hunted && !awake.some(m => this.sees(m)); this.watched = (hunted && this.hunter.state === 'hunt') || awake.some(m => m.state === 'alert' && this.sees(m) && !this.blends(m)); // 迷彩展開後，離得夠遠的人就算望過來也認不出你
    this.stepCar(dt, i); this.stepRam(); this.stepTools(dt, i); this.stepPickups(); this.stepHome(dt);
    this.raid.step(dt); for (const m of this.mages) this.stepMage(m, dt);
    this.hunter.step(dt); this.stepShots(dt); if (this.phase === 'play') { this.heist?.step(dt); for (const l of this.lamps) l.step(dt); }
    // 決戰：帶著破咒核心開到石門前，大巫師會來守門。打倒他，石門就開
    const H = this.hunter, G = this.world.gate; if (this.modules.has('core') && H.state === 'away' && !this.raid.on && Math.hypot(this.car.x - G.x, this.car.z - G.z) < C.boss.gate) { H.summon(this.car.x, this.car.z, true); this.events.push({ t: 'duel', x: G.x, z: G.z }); }
    // 頭目倒了，其他魔法師也都散了
    if (!this.gateOpen && H.state === 'dead') { this.gateOpen = true; this.shots = []; for (const m of this.mages) if (m.state !== 'dead') { m.state = 'dead'; m.t = 0; } this.events.push({ t: 'gateOpen', x: G.x, z: G.z }); }
    if (this.gateOpen && Math.hypot(this.car.x - this.world.gate.x, this.car.z - this.world.gate.z) < 5) { this.phase = 'won'; this.events.push({ t: 'win', x: this.world.gate.x, z: this.world.gate.z }); }
  }

  /** 車子碰到魔法師：衝刺中就是衝撞，撞一個就停下來；沒衝刺只把人推開 */
  private stepRam() {
    const c = this.car, R = C.ram, H = this.hunter, dashing = c.dash > 0;
    if (dashing && H.here && Math.hypot(H.x - c.x, H.z - c.z) < R.bossReach) {
      const a = yawTo(c.x - H.x, c.z - H.z); c.dash = 0; c.v = 0; c.kx = dirX(a) * 14; c.kz = dirZ(a) * 14;
      if (H.weak) { const power = c.charged > 0; c.charged = 0; this.stats.ram++; this.events.push({ t: 'ram', x: H.x, z: H.z, boss: false, power }); H.hit(0, power ? C.counter.damage : R.damage); return; } // 有破咒核心，他暫停時撞得動
      H.bumped(); this.events.push({ t: 'ram', x: H.x, z: H.z, boss: true, power: false }, { t: 'hurt', x: c.x, z: c.z }); this.hurt(R.bossSelf, '撞大巫師'); return;
    }
    for (const m of this.mages) {
      if (m.state === 'dead' || m.state === 'hidden') continue; const d = Math.hypot(m.x - c.x, m.z - c.z); if (d >= R.reach) continue; const a = d > 0.05 ? yawTo(m.x - c.x, m.z - c.z) : c.yaw;
      if (c.dash > 0) {
        if (this.warded(m)) { // 撞在防護罩上：車被彈開，兩邊都沒事，充能也留著
          c.dash = 0; c.v = 0; c.kx = -dirX(a) * 9; c.kz = -dirZ(a) * 9; this.events.push({ t: 'ward', x: m.x, z: m.z, el: m.el, id: m.id, ram: true }); if (m.state !== 'alert' && m.state !== 'stun') this.alarm(m); return;
        }
        if (m.shield && c.charged <= 0) { // 撞在護盾上：自己被彈開，他沒事
          c.dash = 0; c.v = 0; c.kx = -dirX(a) * 15; c.kz = -dirZ(a) * 15; this.stats.ram++; this.hunter.add(C.shield.stir); this.events.push({ t: 'block', x: m.x, z: m.z, el: m.el, id: m.id }, { t: 'hurt', x: c.x, z: c.z }); this.alarm(m); this.hurt(R.self, '自己衝撞'); return;
        }
        const power = c.charged > 0, K = C.counter; c.charged = 0; if (power) this.stats.power++;
        c.dash = 0; c.v *= R.keep; m.caught = false; m.push = { x: dirX(a) * R.push, z: dirZ(a) * R.push }; this.stats.ram++; this.hunter.add(power ? K.stir : R.stir); this.events.push({ t: 'ram', x: m.x, z: m.z, boss: false, power }); if (!power) this.events.push({ t: 'hurt', x: c.x, z: c.z });
        const broke = m.shield;
        if (broke) { m.shield = false; this.stats.broke++; this.events.push({ t: 'break', x: m.x, z: m.z, el: m.el }); if (m.state !== 'alert') this.alarm(m); } // 撞破護盾的力道全被護盾吃掉，不扣血
        else this.damage(m, power ? K.damage : R.damage, false, 0);
        if (m.hp > 0) { m.state = 'stun'; m.t = broke ? C.shield.stun : power ? K.stun : R.stun; m.cast = 0; m.poke = 0; } if (!power) this.hurt(R.self, '自己衝撞'); if (this.phase !== 'play') return; continue;
      }
      m.x = c.x + dirX(a) * R.reach; m.z = c.z + dirZ(a) * R.reach; this.collide(m, 0.6, false);
      if (Math.abs(c.v) > 1 && (m.state === 'patrol' || m.state === 'search')) { this.events.push({ t: 'bump', x: m.x, z: m.z }); this.alarm(m); }
    }
  }
  /** 接招成功的回報：補能量，下一次衝撞充能 */
  private countered(el: Element, energy = C.counter.energy[el]) {
    const c = this.car; c.energy = Math.min(C.energy.max, c.energy + energy); c.charged = C.counter.time; this.stats.counter++; this.events.push({ t: 'counter', x: c.x, z: c.z, el, energy });
    if (this.modules.has('cannon') && c.cells < C.cannon.full) { c.cells++; this.events.push({ t: 'store', x: c.x, z: c.z, n: c.cells }); }
  }
  private stepCar(dt: number, i: Input) {
    const c = this.car, K = C.car;
    for (const k of ['dash', 'dashCd', 'gunCd', 'overheated', 'swing', 'busy', 'busy2', 'boost', 'soaked', 'overload', 'charged', 'spinning'] as const) c[k] = Math.max(0, c[k] - dt);
    c.sinceShot += dt; c.aim = i.aim; c.crouch = i.crouch && c.dash <= 0; this.dim = clamp(this.dim + (c.crouch ? 3 : -3) * dt, 0, 1);
    c.brace = !!this.gust; c.thrust = Math.min(K.dashCharges, c.thrust + dt / K.dashRefill);
    c.inFern = this.world.ferns.some(f => Math.hypot(c.x - f.x, c.z - f.z) < f.r);
    // 開車：y 是油門（負的是倒車），x 是方向盤。車只會往輪子滾的方向走，不會橫移
    const top = c.crouch ? K.crouchSpeed : c.boost > 0 ? K.boostSpeed : K.speed; let want = i.y >= 0 ? i.y * top : i.y * Math.min(top, K.reverse);
    if (c.brace) want *= C.wind.drive; else if (c.net) want *= C.net.drive; if (c.soaked > 0) want *= 0.6; if (c.spinning > 0) want *= 0.25;
    const fx = dirX(c.yaw), fz = dirZ(c.yaw), slope = (ground(c.x + fx * 2.5, c.z + fz * 2.5) - ground(c.x - fx * 2.5, c.z - fz * 2.5)) / 5;
    want *= 1 - clamp(slope * Math.sign(want) * K.slope, -0.25, 0.45);
    if (i.dash && c.dashCd <= 0 && c.thrust < 1) this.events.push({ t: 'noDash', x: c.x, z: c.z });
    else if (i.dash && c.dashCd <= 0) { c.thrust -= 1; const hush = this.modules.has('silent'); this.noise(C.noise.dash * (hush ? C.silent.noise : 1)); this.hunter.add(C.stir.dash * (1 + this.clatter * C.carry.dash) * (hush ? C.silent.stir : 1)); this.ghost(); c.leap = 0; c.dash = K.dashTime; c.dashCd = K.dashCooldown; c.dashDir = i.y < 0 ? -1 : 1; this.events.push({ t: 'dash', x: c.x, z: c.z }); }
    if (i.dash && c.dash > 0) this.lead = i.lead ?? null; if (this.lead !== null) { if (c.dash <= 0) this.lead = null; else c.yaw = this.turn(c.yaw, this.lead, 7 * dt); }
    // 跳躍腿：衝刺結束時還在障礙物上方，就繼續飛到落地
    const jumping = this.modules.has('jump'), above = jumping && c.v !== 0 && this.over(1.2); if (jumping && c.dash <= 0 && c.leap >= 0 && c.leap < C.jump.extra && Math.abs(c.v) > K.dashSpeed * 0.8 && this.over(0)) { c.dash = dt; c.leap += dt; }
    if (above && c.dash > 0 && c.lift < 0.1) this.events.push({ t: 'jump', x: c.x, z: c.z }); c.lift += ((above && c.dash > 0 ? C.jump.high : 0) - c.lift) * (1 - Math.exp(-(c.dash > 0 ? 16 : 9) * dt));
    if (c.dash > 0) c.v = c.dashDir * K.dashSpeed;
    else { const braking = want * c.v < 0 || Math.abs(want) < Math.abs(c.v); c.v += (want - c.v) * (1 - Math.exp(-(braking ? K.brake : K.accel) * dt)); }
    c.steer += (clamp(i.x, -1, 1) - c.steer) * (1 - Math.exp(-K.steer * dt));
    c.yaw = wrap(c.yaw - c.steer * K.turn * clamp(c.v / 4, -1, 1) * (c.dash > 0 ? 1.7 : 1) * dt); // 車有在動才轉得了彎，倒車時方向相反
    // 原地旋轉：左右兩邊的輪子反著轉。衝刺時不算；開網子、被風吹、被潑濕時跟車速一樣變慢
    const twist = c.dash > 0 ? 0 : clamp(i.spin ?? 0, -1, 1) * (c.crouch ? 0.5 : 1) * (c.brace ? C.wind.drive : c.net ? C.net.drive : 1) * (c.soaked > 0 ? 0.6 : 1); if (twist || c.twist) { c.twist += (twist - c.twist) * (1 - Math.exp(-K.steer * dt)); if (Math.abs(c.twist) < 0.002) c.twist = 0; c.yaw = wrap(c.yaw - c.twist * K.spin * dt); }
    // 被石頭撞開的力道另外算，很快就停
    const fade = Math.exp(-4 * dt); c.kx *= fade; c.kz *= fade; c.vx = dirX(c.yaw) * c.v + c.kx; c.vz = dirZ(c.yaw) * c.v + c.kz;
    const wx = c.x + c.vx * dt, wz = c.z + c.vz * dt; c.x = wx; c.z = wz; this.collide(c, K.radius, true, jumping && c.dash > 0);
    const push = Math.hypot(c.x - wx, c.z - wz);
    if (push > 0.001) { // 碰到東西：車頭自動往旁邊滑開，只有正面撞上才會慢下來
      const nx = (c.x - wx) / push, nz = (c.z - wz) / push, go = Math.sign(c.v) || 1, fwd = yawTo(dirX(c.yaw) * go, dirZ(c.yaw) * go), head = -(nx * dirX(fwd) + nz * dirZ(fwd));
      if (head > 0) { const side = wrap(fwd - yawTo(-nx, -nz)) >= 0 ? 1 : -1; c.yaw = wrap(c.yaw + side * head * 2.6 * Math.min(1, Math.abs(i.y) + 0.2) * dt); c.v *= 1 - Math.max(0, head - 0.55) * 5 * dt; }
    }
    if (c.spinning > 0) c.yaw = wrap(c.yaw + 7 * dt);
    // 引擎聲：開得快，附近的魔法師會聽到
    if ((this.rumble += dt) > 0.5) { this.rumble = 0; if (Math.abs(c.v) > C.noise.quiet) this.noise(Math.abs(c.v) * C.noise.drive * (1 + this.clatter * C.carry.noise)); }
    this.stepClatter(dt);
    // 偽裝：壓低停住，而且沒被盯著，慢慢展開鏡面迷彩
    const still = c.crouch && (Math.abs(c.v) < 0.6 || (this.modules.has('veil') && Math.abs(c.v) <= K.crouchSpeed * 1.3)) && (Math.abs(c.twist) < 0.1 || this.modules.has('veil')) && !i.net && c.sinceShot > 0.8 && !this.watched, before = c.disguise; c.disguise = clamp(c.disguise + (still ? dt / C.disguise.time : -4 * dt), 0, 1); if (before < 1 && c.disguise >= 1) this.events.push({ t: 'cloak', x: c.x, z: c.z });
  }

  private stepTools(dt: number, i: Input) {
    const c = this.car, N = C.net;
    // 能量：自己恢復有上限，只夠應急；停下或壓低、沒被看到時恢復得快。要補滿得靠接招
    const E = C.energy, pack = this.modules.has('battery'), cap = pack ? E.batteryCap : E.trickleCap, resting = c.hidden && (c.crouch || Math.abs(c.v) < 1);
    if (c.energy >= cap) { /* 接招多出來的能量會留著 */ }
    else if (resting && c.sinceShot > E.hideDelay) c.energy = Math.min(cap, c.energy + (pack ? E.hideBattery : E.hide) * dt);
    else if (c.sinceShot > E.delay) c.energy = Math.min(cap, c.energy + (pack ? E.batteryTrickle : E.trickle) * dt);

    // 重力網
    const wasNet = c.net; c.net = i.net && c.overheated <= 0; c.netAge = !c.net ? 9 : wasNet ? c.netAge + dt : 0;
    if (c.net) c.heat += (this.orb ? N.heatFire : N.heatOpen) * dt; else c.heat = Math.max(0, c.heat - N.cool * dt);
    if (this.orb) { this.orb.angle += N.spin * dt; this.orb.turned += N.spin * dt; if (wasNet && !c.net) this.throwOrb(); }
    // 鍋爐：接過水球，放開右鍵就噴出白霧
    if (c.steam && !c.net) { c.steam = false; this.fogs.push({ x: c.x, z: c.z, t: C.steam.time }); this.events.push({ t: 'steam', x: c.x, z: c.z }); }
    for (const f of this.fogs) f.t -= dt; this.fogs = this.fogs.filter(f => f.t > 0); this.decoyWait -= dt; if (this.decoy && (this.decoy.t -= dt) <= 0) this.popDecoy();
    if (c.heat >= 100) {
      c.overheated = N.overheatTime; c.heat = 99; c.net = false; this.events.push({ t: 'overheat', x: c.x, z: c.z });
      if (this.orb) { this.orb = null; this.hurt(15, '網子過熱'); }
    }
    // 蓄能砲：存滿後，重新按一次左鍵就射出去。一直按著不會誤射
    const pull = i.fire && !this.trigger; this.trigger = i.fire;
    if (pull && c.cells >= C.cannon.full && !this.orb && !c.brace && !c.net) {
      const K = C.cannon, a = this.gunAim(i.aim, 0.2); c.cells = 0; c.sinceShot = 0; c.gunCd = 0.5; this.shoot('reflect', c.x + dirX(a) * 3, c.z + dirZ(a) * 3, a, K.speed, K.radius, 1.4, K.damage, true); this.shots[this.shots.length - 1].heavy = true;
      c.kx -= dirX(a) * 7; c.kz -= dirZ(a) * 7; this.events.push({ t: 'cannon', x: c.x, z: c.z }); this.noise(C.noise.gun); this.hunter.add(C.stir.dash);
    }
    // 機槍：弱，但能打斷唱咒
    if (i.fire && !this.orb && !c.brace && !c.net && c.gunCd <= 0) {
      if (c.energy >= C.gun.energy) {
        const over = c.overload > 0; c.gunCd = 1 / C.gun.rate; c.energy -= over ? 0 : C.gun.energy; c.sinceShot = 0;
        const a = this.gunAim(i.aim, 0.07) + (this.rnd() - 0.5) * 0.02;
        this.shoot('bullet', c.x + dirX(a) * 2, c.z + dirZ(a) * 2, a, C.gun.speed, 0.15, C.gun.range / C.gun.speed, C.gun.damage * (over ? C.gun.overloadMult : 1), over);
        this.events.push({ t: 'shoot', x: c.x, z: c.z });
        this.noise(C.noise.gun); this.hunter.add(C.stir.shot);
      } else { c.gunCd = 0.4; this.events.push({ t: 'empty', x: c.x, z: c.z }); }
    }
  }
  /** 網子還空幾格。平常一格，有雙重網是兩格；抓著火球、抓著龍捲風、剛接完一招都各佔一格 */
  get slots() { const c = this.car; return (this.modules.has('twin') ? 2 : 1) - Number(!!this.orb) - Number(!!this.orb?.twin) - Number(!!this.gust) - Number(c.busy > 0) - Number(c.busy2 > 0); }
  private free() { return this.car.net && this.slots > 0; }
  /** 接完一招，佔住一格 */
  private occupy(time: number = C.net.busy) { const c = this.car; if (c.busy > 0) c.busy2 = time; else c.busy = time; }
  /** 目標在準星方向的扇形內嗎 */
  private inCone(x: number, z: number, range: number, half: number) {
    const dx = x - this.car.x, dz = z - this.car.z; return Math.hypot(dx, dz) < range && Math.abs(wrap(yawTo(dx, dz) - this.car.aim)) < half;
  }
  /** 輕微瞄準輔助：準星附近有魔法師就對準他 */
  /** 迷彩完全展開，而且他離得夠遠：看過來也認不出你 */
  private blends(m: Mage) { return this.car.disguise >= 1 && Math.hypot(m.x - this.car.x, m.z - this.car.z) > C.disguise.spot + this.clatter * C.carry.spot; }
  /** 準星在機槍射得到的範圍裡嗎 */
  inArc(aim: number) { return Math.abs(wrap(aim - this.car.yaw)) <= C.gun.arc; }
  /** 機槍實際射的方向。準星超出範圍就往最近的邊界射 */
  /** 第一座塔的燈 */ get lamp(): Searchlight | null { return this.lamps[0] ?? null; } /** 被塔燈照到幾次，全部的塔加起來 */ get lampTimes() { return this.lamps.reduce((n, l) => n + l.times, 0); }
  gunAim(aim: number, max = 0) { const yaw = this.car.yaw, cut = (a: number) => wrap(yaw + clamp(wrap(a - yaw), -C.gun.arc, C.gun.arc)); return cut(this.assist(cut(aim), max)); }
  assist(aim: number, max: number) {
    let best = max, out = aim;
    for (const m of this.foes()) { if (!this.spots(m.x, m.z)) continue; const a = yawTo(m.x - this.car.x, m.z - this.car.z), d = Math.abs(wrap(a - aim)); if (d < best && Math.hypot(m.x - this.car.x, m.z - this.car.z) < 46) { best = d; out = a; } }
    return out;
  }
  /** 抓著的火球在哪、會飛往哪，以及現在是不是在軌道上金色那一段 */
  orbAim() {
    if (!this.orb) return null; const c = this.car, N = C.net, gold = c.aim - Math.PI / 2;
    return { x: c.x + dirX(this.orb.angle) * N.orbitRadius, z: c.z + dirZ(this.orb.angle) * N.orbitRadius, heading: c.aim, gold, grade: Math.abs(wrap(this.orb.angle - gold)) < N.gold && this.orb.turned > 0.4 ? 'perfect' as const : 'good' as const };
  }
  /** 放開右鍵：不管火球轉到哪，都會飛向準星。準星附近有魔法師就鎖定他 */
  private throwOrb() {
    const N = C.net, o = this.orbAim()!, turns = Math.min(N.maxTurns, Math.floor(this.orb!.turned / TAU)), c = this.car, perfect = o.grade === 'perfect', both = !!this.orb!.twin; this.orb = null;
    let mark: { id: number; x: number; z: number } | null = null, best = N.assist;
    for (const m of this.foes()) { if (Math.hypot(m.x - c.x, m.z - c.z) > 40 || !this.spots(m.x, m.z)) continue; const d = Math.abs(wrap(yawTo(m.x - c.x, m.z - c.z) - c.aim)); if (d < best) { best = d; mark = m; } }
    const tx = mark ? mark.x : c.x + dirX(c.aim) * 24, tz = mark ? mark.z : c.z + dirZ(c.aim) * 24;
    this.stats.reflect++; if (perfect) this.stats.perfect++; this.countered('fire');
    this.shoot('reflect', o.x, o.z, yawTo(tx - o.x, tz - o.z), N.throwSpeed, 0.8, 2, (N.damage + turns * N.perTurn) * (perfect ? N.perfectMult : 1), perfect); if (mark) this.shots[this.shots.length - 1].target = mark.id;
    if (both) { this.shoot('reflect', 2 * c.x - o.x, 2 * c.z - o.z, yawTo(tx - 2 * c.x + o.x, tz - 2 * c.z + o.z), N.throwSpeed, 0.8, 2, N.damage + turns * N.perTurn); if (mark) this.shots[this.shots.length - 1].target = mark.id; } // 雙重網：另一顆從對面飛出去
    this.events.push({ t: 'throw', x: o.x, z: o.z, grade: o.grade, turns });
  }
  shoot(kind: ShotKind, x: number, z: number, yaw: number, speed: number, r: number, life: number, damage: number, perfect = false) {
    this.shots.push({ id: this.nextId++, kind, x, z, y: 1.5, vx: dirX(yaw) * speed, vz: dirZ(yaw) * speed, r, life, age: 0, damage, perfect, grip: 0 });
  }

  /** why：被什麼傷到，給遊玩紀錄用 */
  hurt(d: number, why = '其他') {
    const c = this.car; if (this.phase !== 'play') return; this.toll[why] = (this.toll[why] ?? 0) + Math.min(d, c.hp);
    c.hp -= d;
    if (c.hp <= 0) { c.hp = 0; this.phase = 'dead'; this.deaths++; this.orb = null; this.events.push({ t: 'die', x: c.x, z: c.z }); this.spill(); this.heist?.drop(); this.raid.fall(); }
  }
  /** 車壞掉：身上的材料掉在原地，之後開回來就能撿。以前掉的還沒撿的也留著 */
  private spill() {
    const n = this.load, c = this.car; if (!n) return; const at = this.opening(c.x, c.z);
    materials.filter(el => this.carry[el]).forEach((el, k) => this.world.pickups.push({ kind: el, x: at.x + Math.cos(k * 1.26) * 1.4, z: at.z + Math.sin(k * 1.26) * 1.4, taken: false, n: this.carry[el], lost: true }));
    this.carry = none(); this.events.push({ t: 'spill', ...at, n });
  }
  /** 護盾只擋普通衝撞，子彈照樣穿過去。breaks：這一下連護盾一起打破（射回的火球、重砲）。充能衝撞另外處理，只破盾不扣血 */
  private damage(m: Mage, d: number, sneakable: boolean, poke = d, breaks = false) {
    if (m.state === 'dead' || m.state === 'hidden') return;
    if (this.warded(m)) { this.events.push({ t: 'ward', x: m.x, z: m.z, el: m.el, id: m.id, ram: false }); if (m.state !== 'alert' && m.state !== 'stun') this.alarm(m); return; }
    const cracked = m.shield && breaks; if (cracked) { m.shield = false; this.stats.broke++; this.events.push({ t: 'break', x: m.x, z: m.z, el: m.el }); }
    if (m.state === 'patrol' || m.state === 'search') {
      const c = this.car, S = C.stealth, near = Math.hypot(m.x - c.x, m.z - c.z) < S.ambushRange, sly = sneakable && near, back = Math.abs(wrap(yawTo(c.x - m.x, c.z - m.z) - m.yaw)) > S.back; this.alarm(m, sly);
      if (sly) { m.caught = true; d += back ? S.backstab : S.ambushDamage; this.stats.sneak++; this.events.push({ t: 'sneak', x: m.x, z: m.z, el: m.el, back }); m.state = 'stun'; m.t = back ? S.backStun : S.ambushStun; }
    }
    if (cracked) { d *= C.shield.through; m.state = 'stun'; m.t = C.shield.stun; m.cast = 0; m.poke = 0; }
    m.hp -= d; if (d > 1) this.events.push({ t: 'hit', x: m.x, z: m.z, damage: d, el: m.el });
    if (m.hp <= 0) {
      m.state = 'dead'; m.t = 0; m.cast = 0; this.stats.kill++; if (m.raid) this.raid.fallen(m); this.hunter.add(m.caught ? C.stir.quietKill : C.stir.kill); this.events.push({ t: 'kill', x: m.x, z: m.z, el: m.el });
      if (this.car.hp < C.mage.mercy) this.world.pickups.push({ kind: 'repair', x: m.x, z: m.z, taken: false, lost: true }); if (this.chapter.trade) this.world.pickups.push({ kind: m.el, ...this.opening(m.x, m.z), taken: false, n: m.level > 1 ? C.shield.drop : 1 });
      if (this.chapter.trade && m.level > 1 && bandOf(m.home.x, m.home.z) === 2) { const at = this.opening(m.x + 2.4, m.z); this.world.pickups.push({ kind: 'rune', ...at, taken: false, n: 1 }); } // 古符石只有深處的中級才有
      return;
    }
    if (m.cast > 0 && (m.poke += poke) >= C.mage.interrupt) {
      m.cast = 0; m.poke = 0; m.state = 'stun'; m.t = C.mage.stun; m.rest = 1; this.stats.interrupt++; this.events.push({ t: 'interrupt', x: m.x, z: m.z, el: m.el });
    }
  }
  /** 現在衝撞撞得破他的護盾嗎。畫面用它改變護盾的樣子 */
  crackable(m: Mage) { return m.shield && !this.warded(m) && this.car.charged > 0 && Math.hypot(m.x - this.car.x, m.z - this.car.z) < 34; }
  /** 離這裡最近、車子開得到的空地。材料掉在這裡，不會卡在石頭縫裡拿不到 */
  opening(x: number, z: number) {
    for (let r = 0; r < 14; r++) for (let k = 0; k < 12; k++) { const px = x + Math.cos(k / 12 * TAU) * r, pz = z + Math.sin(k / 12 * TAU) * r; if (Math.hypot(px, pz) < RADIUS - 4 && this.world.obstacles.every(o => o.kind === 'low' || o.kind === 'log' || Math.hypot(o.x - px, o.z - pz) > o.r + C.car.radius)) return { x: px, z: pz }; }
    return { x, z };
  }
  private alarm(m: Mage, sly = false) {
    if (m.state !== 'alert' && !sly) this.hunter.add(C.stir.spotted);
    if (m.state !== 'alert') this.events.push({ t: 'spot', x: m.x, z: m.z, el: m.el });
    // 偷襲時同伴不會立刻知道，只會被槍聲引過來查看
    for (const o of this.mages) if ((o === m || !sly) && o.group === m.group && Math.hypot(o.x - m.x, o.z - m.z) < C.stealth.alarm && (o === m || o.state === 'patrol' || o.state === 'search')) { o.state = 'alert'; o.sense = 1; o.unseen = 0; o.seen = { x: this.car.x, z: this.car.z }; o.rest = Math.max(o.rest, 0.5 + this.rnd()); }
  }

  // ---------- 魔法師 ----------
  private stepMage(m: Mage, dt: number) {
    const c = this.car, S = C.stealth, dx = c.x - m.x, dz = c.z - m.z, dist = Math.hypot(dx, dz), toCar = yawTo(dx, dz);
    m.moving = m.point = false;
    if (m.state === 'dead') { m.t += dt; return; }
    if (m.push.x || m.push.z) { m.x += m.push.x * dt; m.z += m.push.z * dt; const k = Math.exp(-5 * dt); m.push.x *= k; m.push.z *= k; if (Math.hypot(m.push.x, m.push.z) < 0.4) m.push = { x: 0, z: 0 }; this.collide(m, 0.6, false); }
    if (m.state === 'hidden') { if (dist < m.ambush) { m.state = 'alert'; m.rest = 1.6 + this.rnd() * 1.5; m.sense = 1; m.yaw = toCar; m.seen = { x: c.x, z: c.z }; this.events.push({ t: 'appear', x: m.x, z: m.z, el: m.el }); } return; }
    if (m.state === 'stun') { if ((m.t -= dt) <= 0) { m.state = 'alert'; m.caught = false; m.unseen = 0; m.seen = { x: c.x, z: c.z }; } return; }
    const visible = this.sees(m) && (m.state !== 'alert' || dist < (m.raid ? C.raid.sight : C.chase.sight) * (c.crouch ? 0.5 : 1)) && !this.blends(m);
    if (m.raid && this.raid.think(m, visible, dt)) return;
    if (m.state === 'patrol' || m.state === 'search') {
      const sight = this.sightOf(m), inView = visible && dist < sight && Math.abs(wrap(toCar - m.yaw)) < S.halfAngle, near = visible && dist < S.near * (c.crouch ? 0.6 : 1) * (1 - 0.4 * c.disguise);
      if (inView || near) { m.sense += dt * (0.45 + 1.8 * (1 - dist / S.sight)); if (m.sense >= 1) { m.state = 'patrol'; return this.alarm(m); } m.yaw = this.turn(m.yaw, toCar, dt * 0.6); }
      else m.sense = Math.max(0, m.sense - dt * 0.35);
      m.t -= dt;
      if (m.state === 'search') {
        const K = C.chase; if (Math.hypot(m.x - m.home.x, m.z - m.home.z) > K.leash) m.t = 0; // 追太遠了，回崗位
        if (Math.hypot(m.seen.x - m.x, m.seen.z - m.z) > 2 && m.look <= 0) this.walk(m, m.seen.x, m.seen.z, m.hurry ? C.rouse.run : K.search, dt);
        else if (m.look <= 0) { m.look = 1.4; m.hurry = false; } // 到了先左右張望，再去附近下一個地方找
        else { m.yaw += Math.sin(this.time * 2.6 + m.id) * dt * 2.4; if ((m.look -= dt) <= 0) { const a = this.rnd() * TAU, d = 4 + this.rnd() * K.roam; m.seen = { x: m.seen.x + Math.cos(a) * d, z: m.seen.z + Math.sin(a) * d }; const l = Math.hypot(m.seen.x, m.seen.z); if (l > RADIUS - 6) { m.seen.x *= (RADIUS - 6) / l; m.seen.z *= (RADIUS - 6) / l; } } }
        if (m.t <= 0) { m.state = 'patrol'; m.busy = false; m.wander = { ...m.home }; m.t = 4; }
      } else if (m.home.route) this.beat(m, m.home.route, dt);
      else if (Math.hypot(m.wander.x - m.x, m.wander.z - m.z) > 0.6 && m.t > 0) this.walk(m, m.wander.x, m.wander.z, Math.hypot(m.x - m.home.x, m.z - m.home.z) > 9 ? C.chase.back : C.mage.walk, dt);
      else if (m.t < -2.5) { const a = this.rnd() * TAU; m.wander = { x: m.home.x + Math.cos(a) * 5, z: m.home.z + Math.sin(a) * 5 }; m.t = 5; }
      return;
    }
    // 戰鬥中：保持距離、繞圈、唱咒
    if (visible) { m.unseen = 0; m.seen = { x: c.x, z: c.z }; m.trail = { x: c.vx, z: c.vz }; }
    else if (m.unseen === 0) { const a = this.rnd() * TAU, d = (0.4 + this.rnd() * 0.6) * C.chase.miss * dist; m.seen.x += Math.cos(a) * d; m.seen.z += Math.sin(a) * d; } // 剛跟丟：猜的位置不會剛好準
    else if (m.unseen < C.chase.guess) { m.seen.x += m.trail.x * dt; m.seen.z += m.trail.z * dt; } // 照你最後的方向猜
    if (visible) { /* 還看得到，繼續打 */ } else if ((m.unseen += dt) > (this.fooled(m.x, m.z) ? C.chase.fooled : S.loseAfter) && m.cast <= 0) { m.state = 'search'; m.t = S.searchTime; m.look = 0; m.sense = 0.4; this.events.push({ t: 'lost', x: m.x, z: m.z, el: m.el }); return; }
    if (this.called && visible) this.hunter.hear(c.x, c.z, 999); // 看得到你的人都會幫大巫師報位置
    if (this.called && !m.busy) { m.cast = 0; m.rest = Math.max(m.rest, 2); m.yaw = this.turn(m.yaw, toCar, dt * 4); if (visible && C.hunter.point) this.aside(m, dist, dt); return; } // 沒在交戰的小魔法師不出手，退開照著你
    const sp = C.spells[m.el];
    if (m.cast > 0) {
      m.cast += dt;
      if (m.el !== 'bolt' || m.cast < sp.windup - 0.35) { const lead = m.el === 'bolt' ? 0 : dist / Math.max(sp.speed, 1) * 0.55; if (visible) m.castYaw = yawTo(dx + c.vx * lead, dz + c.vz * lead); }
      m.yaw = this.turn(m.yaw, m.castYaw, dt * 3);
      if (m.cast >= sp.windup) { m.cast = 0; m.poke = 0; m.rest = sp.rest * (m.level > 1 ? C.shield.rest : 1) * (0.85 + this.rnd() * 0.4); this.release(m); }
      return;
    }
    m.yaw = this.turn(m.yaw, toCar, dt * 2); m.rest -= dt;
    const want = visible ? (dist < C.mage.keepMin ? -1 : dist > C.mage.keepMax ? 1 : 0) : 1;
    const px = Math.cos(toCar) * m.side, pz = -Math.sin(toCar) * m.side; // 側移方向
    const tx = visible ? m.x + dirX(toCar) * want * 4 + px * 3 : m.seen.x, tz = visible ? m.z + dirZ(toCar) * want * 4 + pz * 3 : m.seen.z;
    // 你跑遠或躲起來：全速追。同伴不會排成一列，會往兩側散開、抄你前方
    const K = C.chase, far = !visible || dist > C.mage.keepMax, pals = this.mages.filter(o => o.group === m.group && o.state === 'alert'), lane = pals.length > 1 ? (pals.indexOf(m) - (pals.length - 1) / 2) * K.flank : 0;
    const gx = far && visible ? c.x + c.vx * K.cut + Math.cos(toCar) * lane : tx, gz = far && visible ? c.z + c.vz * K.cut - Math.sin(toCar) * lane : tz;
    const bx = m.x, bz = m.z; if (m.dodge > 0) m.dodge -= dt; const slip = far && m.dodge > 0; this.walk(m, slip ? m.x + px * 4 + dirX(toCar) * 1.5 : gx, slip ? m.z + pz * 4 + dirZ(toCar) * 1.5 : gz, far ? (visible || m.unseen < 1.2 ? K.run : K.search) : want ? C.mage.run : C.mage.run * 0.5, dt, false);
    if (Math.hypot(m.x - bx, m.z - bz) < (far ? K.search * 0.35 : C.mage.run * 0.2) * dt) { m.side *= -1; if (far) m.dodge = 0.7; }
    if (m.rest <= 0 && visible && dist < C.chase.cast) { m.cast = 0.001; m.poke = 0; m.castYaw = toCar; if (this.rnd() < 0.4) m.side *= -1; this.events.push({ t: 'cast', x: m.x, z: m.z, el: m.el }); }
  }
  /** 固定巡邏：照路線一點一點走，到了停下來左右張望。只有一個點就是站崗 */
  private beat(m: Mage, route: { x: number; z: number }[], dt: number) {
    const p = route[m.leg % route.length], G = C.guard; if (Math.hypot(p.x - m.x, p.z - m.z) > 0.9) { m.look = 0; this.walk(m, p.x, p.z, Math.hypot(p.x - m.x, p.z - m.z) > 45 ? C.chase.back : G.walk, dt); return; }
    if (route.length < 2) { m.yaw = this.turn(m.yaw, m.home.face + Math.sin(this.time * 0.55 + m.id) * 0.9, dt * 1.2); return; }
    if (m.look <= 0) m.look = G.pause; m.yaw += Math.sin(m.look / G.pause * TAU) * dt * 1.3; if ((m.look -= dt) <= 0) m.leg = (m.leg + 1) % route.length;
  }
  /** 幫大巫師指路：讓出車和大巫師之間的路，退到旁邊，光束一直照著車。不會主動追上去 */
  private aside(m: Mage, dist: number, dt: number) {
    const c = this.car, H = this.hunter, K = C.hunter; m.point = true; if (dist > K.aside * 2) return;
    const line = yawTo(H.x - c.x, H.z - c.z), off = wrap(yawTo(m.x - c.x, m.z - c.z) - line), between = Math.abs(off) < K.lane, side = Math.abs(off) < 0.1 ? m.side : Math.sign(off), crowd = this.mages.some(o => o.id < m.id && o.point && Math.hypot(o.x - m.x, o.z - m.z) < 5); if (dist >= K.aside && !between && !crowd) return; // crowd：和同伴擠在一起，再往旁邊讓一點
    const a = between ? line + side * (K.lane + 0.3) : line + off + (crowd ? side * 0.35 : 0), r = Math.max(dist, K.aside + 1);
    this.walk(m, c.x + dirX(a) * r, c.z + dirZ(a) * r, C.mage.run, dt, false);
  }
  private turn(from: number, to: number, max: number) { return wrap(from + clamp(wrap(to - from), -max, max)); }
  walk(m: Mage, x: number, z: number, speed: number, dt: number, face = true) {
    if (this.world.via) ({ x, z } = this.world.via(m.x, m.z, x, z)); // 有巷子的地圖：先走到下一個路口
    const a = yawTo(x - m.x, z - m.z); if (this.fogs.some(f => { const d = Math.hypot(m.x - f.x, m.z - f.z); return d < C.steam.radius && Math.hypot(m.x + dirX(a) - f.x, m.z + dirZ(a) - f.z) < d; })) { m.yaw = this.turn(m.yaw, a, dt * 3); return; } // 不敢往白霧裡面走
    m.x += dirX(a) * speed * dt; m.z += dirZ(a) * speed * dt; m.moving = true; this.collide(m, 0.6, false);
    const hx = m.x - home.x, hz = m.z - home.z, hd = Math.hypot(hx, hz) || 1, keep = home.r + 4; if (hd < keep && !m.raid) { m.x = home.x + hx / hd * keep; m.z = home.z + hz / hd * keep; } // 找不到領地，只會從旁邊繞過去
    for (const o of this.mages) if (o !== m && o.state !== 'dead' && o.state !== 'hidden') { const d = Math.hypot(m.x - o.x, m.z - o.z); if (d < 3 && d > 0.01) { m.x += (m.x - o.x) / d * dt * 2; m.z += (m.z - o.z) / d * dt * 2; } }
    if (face) m.yaw = this.turn(m.yaw, a, dt * 3);
  }
  private release(m: Mage) {
    const sp = C.spells[m.el], a = m.castYaw, x = m.x + dirX(a) * 1.4, z = m.z + dirZ(a) * 1.4;
    if (m.el !== 'bolt') return this.shoot(m.el, x, z, a, sp.speed, sp.radius, m.el === 'wind' ? 8 : 4.5, sp.damage);
    // 閃電瞬間命中：沿著鎖定的方向打，被掩體擋住就停
    const c = this.car, len = 40, ex = x + dirX(a) * len, ez = z + dirZ(a) * len; let stop = this.blockAt(x, z, ex, ez, c.crouch) * len;
    const along = (c.x - x) * dirX(a) + (c.z - z) * dirZ(a), off = Math.abs((c.x - x) * dirZ(a) - (c.z - z) * dirX(a));
    if (along > 0 && along < stop && off < sp.radius) {
      stop = along;
      if (this.free() && this.inCone(m.x, m.z, 99, C.net.halfAngle)) {
        this.occupy();
        const stored = this.modules.has('coil');
        this.stats.charge++; if (stored) c.overload = C.gun.overloadTime; else { c.heat = Math.min(95, c.heat + 40); this.hurt(sp.damage * 0.3, '接下的閃電'); }
        this.events.push({ t: 'charge', x: c.x, z: c.z, stored }); if (this.phase === 'play') this.countered('bolt', stored ? C.energy.lightning : undefined);
      } else if (c.dash <= 0) { this.hurt(sp.damage, '閃電'); this.events.push({ t: 'hurt', x: c.x, z: c.z }); }
    }
    this.events.push({ t: 'bolt', x, z, x2: x + dirX(a) * stop, z2: z + dirZ(a) * stop });
  }

  // ---------- 飛行物 ----------
  private stepShots(dt: number) {
    const c = this.car;
    for (const s of this.shots) {
      s.age += dt; s.life -= dt; if (s.life <= 0) continue;
      const ox = s.x, oz = s.z, dx = c.x - s.x, dz = c.z - s.z, dist = Math.hypot(dx, dz);
      if (s.kind === 'wind') { // 龍捲風慢慢追車
        const a = yawTo(dx, dz), v = C.spells.wind.speed; s.vx += (dirX(a) * v - s.vx) * dt * 1.4; s.vz += (dirZ(a) * v - s.vz) * dt * 1.4;
      }
      const mark = s.target ? this.foes().find(m => m.id === s.target) : null;
      if (mark) { const v = Math.hypot(s.vx, s.vz), a = this.turn(yawTo(s.vx, s.vz), yawTo(mark.x - s.x, mark.z - s.z), C.net.homing * dt); s.vx = dirX(a) * v; s.vz = dirZ(a) * v; }
      if (s.kind === 'stone') { s.vx *= 1 + 0.25 * dt; s.vz *= 1 + 0.25 * dt; }
      s.x += s.vx * dt; s.z += s.vz * dt;
      const mine = s.kind === 'bullet' || s.kind === 'reflect' || s.kind === 'shard';
      // 撞到掩體
      if (s.kind !== 'wind') {
        const hit = this.blockAt(ox, oz, s.x, s.z, !mine && (c.crouch || s.kind === 'stone')) < 1 || this.world.obstacles.some(o => o.kind !== 'low' && o.kind !== 'log' && Math.hypot(o.x - s.x, o.z - s.z) < o.r + (s.kind === 'stone' ? 0.6 : 0));
        if (hit) { s.life = 0; this.events.push({ t: 'fizzle', x: s.x, z: s.z, kind: s.kind }); continue; }
      }
      if (mine) {
        const H = this.hunter; if (H.here) { const vx = s.x - ox, vz = s.z - oz, t = clamp(((H.x - ox) * vx + (H.z - oz) * vz) / (vx * vx + vz * vz || 1), 0, 1); if (Math.hypot(ox + vx * t - H.x, oz + vz * t - H.z) < s.r + 1.7) { s.life = 0; H.hit(s.kind === 'reflect' ? s.perfect ? C.hunter.perfectPower : C.hunter.reflectPower : C.hunter.gunPower, s.damage, !!s.heavy); this.events.push({ t: 'fizzle', x: s.x, z: s.z, kind: s.kind }); continue; } }
        for (const m of this.mages) {
          if (m.state === 'dead' || m.state === 'hidden') continue;
          // 子彈很快，用線段最近點判斷才不會穿過去
          const vx = s.x - ox, vz = s.z - oz, t = clamp(((m.x - ox) * vx + (m.z - oz) * vz) / (vx * vx + vz * vz || 1), 0, 1);
          if (Math.hypot(ox + vx * t - m.x, oz + vz * t - m.z) < s.r + 0.65) { s.life = 0; this.damage(m, s.damage, true, s.kind === 'bullet' ? s.damage : 99, s.kind === 'reflect'); if (s.kind === 'reflect') this.events.push({ t: 'fizzle', x: m.x, z: m.z, kind: 'reflect' }); break; }
        }
        continue;
      }
      if (s.kind === 'wind') { this.stepWind(s, dist, dt); continue; }
      if (s.kind === 'stone') {
        if (this.free() && dist < C.net.range) { // 石頭從哪個方向來都接得到，重點只在時機
          s.life = 0; this.occupy();
          if (c.netAge > C.net.timing) { c.heat = Math.min(95, c.heat + C.stone.heat * 1.4); this.hurt(s.damage * C.stone.early, '石頭按太早'); this.events.push({ t: 'early', x: s.x, z: s.z }, { t: 'hurt', x: c.x, z: c.z }, { t: 'fizzle', x: s.x, z: s.z, kind: 'stone' }); continue; }
          c.swing = C.hammer.active; this.stats.smash++; this.events.push({ t: 'smash', x: s.x, z: s.z }); this.countered('stone');
          if (this.modules.has('hammer')) { const aim = this.assist(c.aim, 0.3); for (let n = 0; n < C.hammer.shards; n++) this.shoot('shard', s.x, s.z, aim + (n - (C.hammer.shards - 1) / 2) * 0.05, 26, 0.3, 0.9, C.hammer.shardDamage); }
          else c.heat = Math.min(95, c.heat + C.stone.heat);
          continue;
        }
      } else if (this.free() && this.inCone(s.x, s.z, C.net.range, C.net.halfAngle)) { // 重力網接住
        s.life = 0;
        if (s.kind === 'fire' && this.orb) { this.orb.twin = true; this.events.push({ t: 'catchFire', x: s.x, z: s.z }); }
        else if (s.kind === 'fire') { this.orb = { angle: yawTo(s.x - c.x, s.z - c.z), turned: 0 }; this.events.push({ t: 'catchFire', x: s.x, z: s.z }); }
        else { this.occupy(); if (this.modules.has('boiler')) c.steam = true; c.heat = Math.max(0, c.heat - 20); this.events.push({ t: 'soakUp', x: s.x, z: s.z }); this.countered('water'); }
        continue;
      }
      if (dist < C.car.radius + s.r * 0.5 && c.dash <= 0) {
        s.life = 0; this.hurt(s.damage, s.kind === 'fire' ? '火球' : s.kind === 'water' ? '水球' : '滾石'); this.events.push({ t: 'hurt', x: c.x, z: c.z }, { t: 'fizzle', x: s.x, z: s.z, kind: s.kind });
        if (s.kind === 'water') { c.soaked = 3; this.events.push({ t: 'soak', x: c.x, z: c.z }); }
        if (s.kind === 'stone' && !c.brace) { const v = Math.hypot(s.vx, s.vz); c.kx = s.vx / v * 14; c.kz = s.vz / v * 14; c.v *= 0.4; }
      }
    }
    this.shots = this.shots.filter(s => s.life > 0);
  }
  private stepWind(s: Shot, dist: number, dt: number) {
    const c = this.car, W = C.wind, g = this.gust;
    if (g && g.id === s.id) {
      if (!c.net) { this.gust = null; s.grip = 0; s.kept = { held: g.held, until: s.age + W.keep }; this.events.push({ t: 'windSlip', x: s.x, z: s.z }); return; } // 太早放開：龍捲風掙脫，還可以再抓一次；一秒內再抓，進度接著算
      g.held += dt; s.life = Math.max(s.life, 1); s.vx = s.vz = 0; const k = 1 - Math.exp(-8 * dt); s.x += (c.x + dirX(c.aim) * W.pin - s.x) * k; s.z += (c.z + dirZ(c.aim) * W.pin - s.z) * k;
      if (g.held >= this.windHold) { this.gust = null; s.life = 0; this.occupy(C.net.busy * 0.5); this.stats.wind++; if (this.modules.has('armor')) c.boost = W.boostTime; this.events.push({ t: 'windOver', x: s.x, z: s.z }); this.countered('wind'); }
      return;
    }
    if (!g && this.free() && dist < W.reach) { this.gust = { id: s.id, held: s.kept && s.age < s.kept.until ? s.kept.held : 0 }; this.events.push({ t: 'windGrab', x: s.x, z: s.z }); return; } // 提早按住、已經被捲住才按，都算抓到
    if (dist > s.r + 1 || c.dash > 0) return;
    if (s.grip === 0) this.events.push({ t: 'hurt', x: c.x, z: c.z });
    s.grip += dt; s.vx *= 1 - 5 * dt; s.vz *= 1 - 5 * dt; this.hurt(s.damage * dt, '龍捲風'); c.spinning = 0.15; c.x += (s.x - c.x) * dt * 2; c.z += (s.z - c.z) * dt * 2;
    if (s.grip > 1.8) s.life = 0;
  }
  /** 要按住幾秒才能打散龍捲風 */
  get windHold() { return this.modules.has('armor') ? C.wind.armorHold : C.wind.hold; }
  /** 這顆滾石可以按了嗎。wait：還要幾秒才能按，0 以下就是現在 */
  stoneCue(s: Shot) { const v = Math.hypot(s.vx, s.vz) || 1; return (Math.hypot(this.car.x - s.x, this.car.z - s.z) - C.net.range) / v - C.net.timing + 0.08; }

  /** 身上的材料：開快會哐啷響 */
  private stepClatter(dt: number) {
    const c = this.car, n = this.clatter; if (!n || Math.abs(c.v) <= C.noise.quiet) return;
    this.hunter.add(n * C.carry.rattle * dt); if ((this.clank -= dt) <= 0) { this.clank = C.carry.gap / (1 + n * C.carry.dense) * (0.7 + this.rnd() * 0.6); this.events.push({ t: 'rattle', x: c.x, z: c.z, n }); }
  }

  // ---------- 領地 ----------
  /** 停進領地：卸下材料、修好車，累積的動靜也歸零。帶了材料回來的話，中段和深處會補上新的一批魔法師和補給；領地附近的打倒就不再回來 */
  private stepHome(dt: number) {
    const c = this.car, gone = Math.hypot(c.x - home.x, c.z - home.z); if (gone > home.r + 2) this.docked = false; if (gone > C.raid.trip && !this.raid.on) this.roamed = true;
    if (this.inHome && (!this.safe || this.load > 0)) this.docked = false; // 他走了以後，或在領地裡撿回掉落的材料，都會自動卸貨
    this.parked = this.safe && Math.abs(c.v) < 1 ? this.parked + dt : 0; if (!this.docked && this.parked >= C.home.dock) this.unload();
  }
  /** 卸貨。停好會自動做；打開工作台時也會先做，這樣第一次打開看到的就是最新的存量 */
  unload() {
    const c = this.car; if (!this.safe || (this.docked && !this.load)) return;
    this.docked = true; const got = this.carry, fresh = this.load > 0; this.carry = none(); for (const el of materials) this.store[el] += got[el];
    Object.assign(c, { hp: C.car.hp, energy: C.energy.max, heat: 0, overheated: 0, thrust: C.car.dashCharges });
    this.arrived = this.hunter.stir; if (fresh) { if (this.roamed) this.outings++; this.roamed = false; this.raid.hear(this.hunter.stir); } this.hunter.hush();
    if (fresh) { this.stats.trips++; this.mages = this.mages.map(m => m.state === 'dead' && bandOf(m.home.x, m.home.z) > 0 ? this.freshMage(m.el, m.group, m.ambush, m.home, m.level) : m); for (const p of this.world.pickups) if (!p.lost && (p.kind === 'repair' || p.kind === 'cell')) p.taken = false; }
    this.events.push({ t: 'home', x: c.x, z: c.z, got, fresh });
  }
  /** 這個升級現在能不能做：done 做好了、broken 受損了、locked 前一級還沒做、short 材料不夠、ok 可以做 */
  status(id: Upgrade): 'done' | 'broken' | 'locked' | 'short' | 'ok' {
    const n = node(id), prev = before(id); if (this.modules.has(id)) return 'done'; if (this.broken.has(id)) return 'broken'; if (id === core.id && this.branches < CORE_BRANCHES) return 'locked'; if (prev && !this.owns(prev.id)) return 'locked';
    return materials.every(el => this.store[el] >= (n.cost[el] ?? 0)) ? 'ok' : 'short';
  }
  /** 在領地用材料做升級，或花 1 份材料修好受損的。做不成就回傳 false */
  build(id: Upgrade) {
    if (this.safe && this.status(id) === 'broken') { const el = this.spare; if (!el) return false; this.store[el]--; this.fit(id); this.events.push({ t: 'install', x: this.car.x, z: this.car.z, kind: id }); return true; }
    if (!this.safe || this.status(id) !== 'ok') return false; const cost = node(id).cost; for (const el of materials) this.store[el] -= cost[el] ?? 0;
    this.fit(id); this.events.push({ t: 'install', x: this.car.x, z: this.car.z, kind: id }); return true;
  }

  private stepPickups() {
    const c = this.car;
    for (const p of this.world.pickups) {
      if (p.taken || Math.hypot(p.x - c.x, p.z - c.z) > 3.4) continue;
      if (p.kind === 'repair') { if (c.hp >= C.car.hp) continue; c.hp = Math.min(C.car.hp, c.hp + 35); }
      else if (p.kind === 'cell') { if (c.energy >= C.energy.max) continue; c.energy = Math.min(C.energy.max, c.energy + C.energy.cell); }
      else this.carry[p.kind] += p.n ?? 1;
      if (p.kind !== 'repair' && p.kind !== 'cell') this.hunter.add(C.stir.loot); p.taken = true; this.events.push({ t: 'pickup', x: p.x, z: p.z, kind: p.kind, n: p.n ?? 1 });
    }
  }
  /** 車壞掉後送回領地。存著的材料、做好的升級和打倒的魔法師都保留 */
  respawn() {
    const c = this.car; Object.assign(c, { x: start.x, z: start.z, yaw: 0, disguise: 0, vx: 0, vz: 0, v: 0, steer: 0, twist: 0, kx: 0, kz: 0, hp: C.car.hp, energy: Math.max(60, c.energy), heat: 0, overheated: 0, soaked: 0, boost: 0, charged: 0, spinning: 0, net: false, thrust: C.car.dashCharges });
    this.hunter.dismiss(); this.shots = []; this.fogs = []; this.decoy = null; this.orb = this.gust = null; Object.assign(c, { cells: 0, steam: false, lift: 0, busy: 0, busy2: 0 }); this.phase = 'play'; this.docked = true;
    this.mages = this.mages.filter(m => !m.raid && !m.mob).map(m => m.state === 'dead' ? m : this.freshMage(m.el, m.group, m.ambush, m.home, m.level));
    this.events.push({ t: 'respawn', x: c.x, z: c.z });
  }
  /** 最急的威脅，給介面提示用 */
  threat(): { el: Element; near: boolean } | null {
    const c = this.car; let best = 1e9, el: Element | null = null, now = false;
    for (const s of this.shots) {
      if (s.kind === 'bullet' || s.kind === 'reflect' || s.kind === 'shard') continue;
      const dx = c.x - s.x, dz = c.z - s.z, d = Math.hypot(dx, dz); if (d < 26 && dx * s.vx + dz * s.vz > 0 && d < best) { best = d; el = s.kind; now = s.kind === 'stone' ? this.stoneCue(s) <= 0 : d < (s.kind === 'wind' ? C.wind.reach + 1 : C.net.range + 0.5); }
    }
    if (el) return { el, near: now };
    const m = this.mages.find(m => m.el === 'bolt' && m.cast > 0.3 && this.sees(m)); return m ? { el: 'bolt', near: m.cast > C.spells.bolt.windup - 0.5 } : null;
  }
}
