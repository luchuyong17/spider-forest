/** 不開畫面，直接驗證每種魔法和反制都照規則運作。執行：npm run check */
import { config as C, type Element } from './config';
import { core, elements, materials, node, none, nodes, tree, type Upgrade } from './tree';
import { Sim, idle, wrap, dirX, dirZ, yawTo, type Input, type Mage } from './sim';
import { Auto } from './quality';
import { aim, hand, keyStick, ramMark, steer, wheel, wheelKeys, ZONE, type Hand, type Stick } from './touch';
import { village } from './chapter';
import { makeVillage, villageFlaws } from './village';
import { bandOf, flaws, ground, home, makeWorld, rng, solid, RADIUS, SEEDS } from './world';

/** 慢的自動玩家可以分開跑：npm run check rules、raid、bots、patient。不給就全部跑 */
declare const process: { argv: string[] };
// ARC=90 之類的環境變數可以暫時改機槍角度（單邊幾度），用來比較
if ((globalThis as any).process.env.ARC) C.gun.arc = Number((globalThis as any).process.env.ARC) / 180 * Math.PI;
/** TOUCH=1：自動玩家改用手機的自動瞄準 */
const thumbs = !!(globalThis as any).process.env.TOUCH;
const only = process.argv[2], slow = (name: string, f: () => void) => { if (!only || only === name) f(); };
let bad = 0;
const ok = (name: string, pass: boolean, info: unknown = '') => { if (!pass) bad++; console.log(`${pass ? '通過' : '失敗'}  ${name}`, info); };
/** 空場地，一台車對一個魔法師，相距 14 公尺 */
function duel(el: Element, mods: Upgrade[] = []) {
  const s = new Sim(rng(3)); s.world.obstacles = []; s.world.pickups = []; s.world.ferns = [];
  const m = s.mages.find(x => x.el === el && !x.ambush)!; Object.assign(s.car, { x: 0, z: 14 }); s.mages = [m];
  Object.assign(s.car, { x: 0, z: 14 }); Object.assign(m, { x: 0, z: 0, yaw: Math.PI, state: 'alert', rest: 0, sense: 1 });
  mods.forEach(k => s.modules.add(k)); m.level = 1; m.shield = false; return { s, m };
}
function run(s: Sim, sec: number, f: (i: Input) => void) {
  const all: string[] = [];
  for (let t = 0; t < sec; t += 1 / 60) { const m = s.mages[0]; const i = idle(yawTo(m.x - s.car.x, m.z - s.car.z)); f(i); s.step(1 / 60, i); all.push(...s.events.map(e => e.t)); s.events = []; } return all;
}
const near = (s: Sim, k: string, d: number) => s.shots.some(x => x.kind === k && Math.hypot(x.x - s.car.x, x.z - s.car.z) < d);

{ const { s } = duel('fire'); run(s, 6, () => {}); ok('不反制會被火球打傷', s.car.hp < 100, s.car.hp); }
{ const { s, m } = duel('fire'); let hold = false;
  run(s, 9, i => { hold = hold || near(s, 'fire', 9); const o = s.orbAim(); if (o && s.orb!.turned > 6.3 && o.grade === 'perfect') hold = false; i.net = hold; });
  ok('接火球、轉一圈、金色時射回', s.stats.perfect > 0 && m.hp <= 0, { perfect: s.stats.perfect, 車: s.car.hp }); }
{ const { s } = duel('fire'); const e = run(s, 14, i => { i.net = true; }); ok('網子一直開會過熱', e.includes('overheat')); }
{ const { s } = duel('water'); run(s, 5, i => { i.net = near(s, 'water', 9); }); ok('水球被網子吸走', s.stats.counter > 0 && s.car.hp === 100, s.stats.counter); }
{ const { s, m } = duel('fire'); m.rest = 99; s.orb = { angle: 2.5, turned: 1 }; s.car.net = true; run(s, 1.2, i => { i.aim += 0.2; }); ok('火球隨便放也會飛向準星附近的人', m.hp < 60 && s.stats.perfect === 0, m.hp); }
{ const { s, m } = duel('stone', ['hammer']); run(s, 5, i => { i.net = near(s, 'stone', 6); }); ok('快撞到時按右鍵打碎滾石、碎片反擊', s.stats.smash > 0 && m.hp < 100 && s.car.hp === 100, m.hp); }
{ const { s } = duel('stone'); const e = run(s, 4, i => { i.net = s.shots.length > 0; }); ok('太早按會被滾石撞穿', e.includes('early') && s.stats.smash === 0 && s.car.hp < 100, s.car.hp); }
{ const { s } = duel('stone'); run(s, 5, i => { const x = s.shots.find(x => x.kind === 'stone'); i.net = !!x && s.stoneCue(x) <= 0; i.aim += 2.5; }); ok('圈圈變金色就按，背對著也打得碎', s.stats.smash > 0 && s.car.hp === 100, s.stats.smash); }
{ const take = (from: number, mods: Upgrade[], hold = 9) => { const { s } = duel('wind', mods); let t = 0; const e = run(s, 9, i => { const on = from > 0 && s.shots.some(x => x.kind === 'wind') && (t > 0 || near(s, 'wind', from)); if (on) t += 1 / 60; i.net = on && t < hold; }); return { hp: Math.round(s.car.hp), over: e.filter(x => x === 'windOver').length, slip: e.includes('windSlip') }; };
  const none = take(0, []), early = take(12, []), late = take(3, []), slip = take(6, [], 0.4), armor = take(6, ['armor']);
  ok('龍捲風：不接會受傷；提早按住、捲到才按都抓得到；太早放開會掙脫', none.hp < 90 && early.over > 0 && early.hp === 100 && late.over > 0 && slip.slip && armor.over > 0, { none, early, late, slip, armor }); }
{ const { s } = duel('fire'); s.mages[0].rest = 99; for (const x of [-0.6, 0.6]) s.shots.push({ id: 900 + x, kind: 'water', x, z: 5, y: 1, vx: 0, vz: 12, r: 0.7, life: 3, age: 0, damage: 9, grip: 0 }); run(s, 1.5, i => { i.net = true; }); ok('一次只能接一招，第二顆會打中', s.car.hp === 91, s.car.hp); }
{ const { s } = duel('fire'); s.mages[0].rest = 99; s.car.energy = 0; let n = 0; const e = run(s, 2, i => { i.dash = n++ % 25 === 0; }), many = e.filter(x => x === 'dash').length; ok('沒能量也能衝刺，連衝三次後要等推進器補充', many >= 3 && many <= 4 && e.includes('noDash'), { many, 剩: s.car.thrust }); }
{ const { s } = duel('bolt', ['coil']); s.car.energy = 10; run(s, 3, i => { i.net = s.mages[0].cast > 1; }); ok('接閃電回充', s.car.energy > 60 && s.car.hp === 100, s.car.energy); }
{ const gun = (el: Element) => { const { s } = duel(el); return run(s, 4, i => { i.fire = s.mages[0].cast > 0; }).includes('interrupt'); }; ok('機槍要專心打，才打得斷唱得慢的龍捲風；唱得快的火球壓不住', gun('wind') && !gun('fire')); }
{ const { s, m } = duel('fire'); run(s, 12, i => { i.fire = true; }); ok('只靠機槍，一格能量打不倒滿血魔法師', m.hp > 0, m.hp); }
{ const see = (crouch: boolean) => { const { s, m } = duel('fire'); m.state = 'patrol'; m.sense = 0; s.car.z = 20; run(s, 3, i => { i.crouch = crouch; }); return (m.state as Mage['state']) === 'alert'; };
  ok('站著會被看到，壓低不會', see(false) && !see(true)); }
{ const { s, m } = duel('fire'); m.rest = 99; s.world.obstacles = [{ kind: 'rock', x: 0, z: 12, r: 2, h: 4, rot: 0, id: 0 }]; m.home = { x: 0, z: 0, face: 0 }; let lost = false;
  run(s, 6, () => { if (m.state === 'search') lost = true; }); ok('躲在石頭後面會跟丟', lost, m.state); }
{ const stab = (yaw: number, z: number) => { const { s, m } = duel('fire'); m.state = 'patrol'; m.sense = 0; m.yaw = yaw; m.rest = 99; m.wander = { x: 0, z: 0 }; s.car.z = z; const e: number[] = []; for (let t = 0; t < 1.2; t += 1 / 60) { s.step(1 / 60, { ...idle(0), fire: t < 0.02 }); e.push(m.hp); } return Math.round(100 - Math.min(...e)); }, back = stab(0, 13), front = stab(Math.PI, 13), far = stab(0, 26);
  ok('靠近背後偷襲最痛，正面次之，遠遠開槍沒有加成', back > 70 && front < 40 && front > 20 && far < 10, { 背後: back, 正面: front, 太遠: far }); }
{ const hear = (y: number, crouch: boolean) => { const { s, m } = duel('fire'); m.state = 'patrol'; m.yaw = 0; m.sense = 0; m.wander = { x: 0, z: 0 }; Object.assign(s.car, { x: 9, z: 12, yaw: 0 }); let on = false; for (let t = 0; t < 2; t += 1 / 60) { s.step(1 / 60, { ...idle(0), y, crouch }); on ||= (m.state as Mage['state']) === 'search'; } return on; }; ok('開快會被聽到，壓低慢行不會', hear(1, false) && !hear(1, true)); }
{ const spot = (still: boolean) => { const { s, m } = duel('fire'); m.state = 'search'; m.t = 99; m.sense = 0; m.seen = { x: 0, z: 0 }; s.car.z = 9; s.car.disguise = still ? 1 : 0; for (let t = 0; t < 1.6; t += 1 / 60) { m.yaw = Math.PI; s.step(1 / 60, { ...idle(0), crouch: true, y: still ? 0 : t % 0.6 < 0.3 ? 1 : -1 }); } return (m.state as Mage['state']) === 'alert'; }; ok('鏡面迷彩展開時，搜索的人走過也認不出來', !spot(true) && spot(false)); }
{ const rest = (hide: boolean) => { const { s, m } = duel('fire'); m.rest = 99; s.car.energy = 0; if (hide) s.world.obstacles = [{ kind: 'rock', x: 0, z: 12, r: 2, h: 4, rot: 0, id: 0 }]; for (let t = 0; t < 3; t += 1 / 60) { Object.assign(m, { x: 0, z: 0 }); s.step(1 / 60, idle(0)); } return Math.round(s.car.energy); }; ok('躲著時能量恢復快很多', rest(true) > rest(false) + 25, [rest(true), rest(false)]); }
{ // ---------- 大巫師 ----------
  const lone = (seed = 5) => { const s = new Sim(rng(seed)); s.mages = []; Object.assign(s.car, { x: 0, z: 20 }); return s; }, go = (s: Sim, sec: number, f: (i: Input, t: number) => void) => { const all: string[] = []; for (let t = 0; t < sec && s.phase === 'play'; t += 1 / 60) { const i = idle(yawTo(s.hunter.x - s.car.x, s.hunter.z - s.car.z)); f(i, t); s.step(1 / 60, i); all.push(...s.events.map(e => e.t)); s.events = []; } return all; };
  { const s = lone(), e = go(s, 60, i => { i.fire = true; }); console.log('  動靜', s.hunter.stir, s.hunter.state); ok('開槍的動靜會把大巫師引來，先有預兆', e.indexOf('omen') > 0 && e.indexOf('hunterCome') > e.indexOf('omen')); }
  { const s = lone(); s.hunter.add(60); go(s, 60, () => {}); ok('安靜下來，動靜會消退', s.hunter.stir < 40 && s.hunter.state === 'away', s.hunter.stir); }
  { let away = 0, hurt = 0; for (let n = 0; n < 12; n++) { const s = lone(n); s.hunter.summon(); go(s, 60, (i, t) => { i.crouch = t > 4; i.y = t < 4 ? 1 : 0; }); if (s.stats.escape) away++; if (s.car.hp < 100) hurt++; } ok('預兆時先開離原地再躲好開迷彩，大多躲得掉', away >= 8, { 躲掉: `${away}/12`, 受傷: hurt }); }
  { let dead = 0; for (let n = 0; n < 6; n++) { const s = lone(n); s.hunter.summon(); go(s, 70, () => {}); if (s.phase === 'dead') dead++; } ok('站著不動會被找到並打倒', dead >= 5, `${dead}/6`); }
  { const s = lone(); s.hunter.summon(); const e = go(s, 60, i => { s.car.hp = 100; s.car.energy = 100; s.car.yaw = i.aim; i.fire = true; }); ok('一直開槍只能讓他暫停，打不倒', e.filter(x => x === 'hunterStun').length >= 2 && s.hunter.state !== 'away', { 暫停: e.filter(x => x === 'hunterStun').length }); }
  { const s = new Sim(rng(3)), m = s.mages[0]; s.mages = [m]; Object.assign(m, { x: 0, z: 0, state: 'patrol' }); Object.assign(s.car, { x: 0, z: 12 }); s.hunter.state = 'search'; Object.assign(s.hunter, { x: -60, z: 0 }); let t = 0; for (; t < 90 && s.hunter.here; t += 1 / 60) { s.car.hp = 100; Object.assign(s.hunter, { x: -60, z: 0 }); s.step(1 / 60, idle(0)); } ok('小魔法師一直看著你，大巫師會找更久，但還是會走', t > C.hunter.patience && t < 80, Math.round(t)); }
  { let n = 0; for (const seed of [5, 6, 7]) { const s = new Sim(rng(seed), seed), all = s.world.obstacles.length, c = s.world.camps[4]; s.mages = []; Object.assign(s.car, { x: c.x, z: c.z }); s.hunter.summon(); go(s, 45, i => { s.car.hp = 100; i.crouch = s.time >= 4; i.y = s.time < 4 ? 1 : 0; }); n += all - s.world.obstacles.length; if (!s.world.obstacles.some(o => o.kind === 'cliff')) n = 0; } ok('他會一路毀掉掩體，岩壁除外', n >= 6, { 三場共毀掉: n }); }
}
{ // 開車：只按左右不會動；邊開邊轉會畫弧線；坡度要夠明顯但開得上去
  const { s } = duel('fire'); s.mages = []; const drive = (sec: number, x: number, y: number) => { for (let t = 0; t < sec; t += 1 / 60) s.step(1 / 60, { ...idle(0), x, y }); }; s.gateOpen = true;
  drive(1, 1, 0); ok('只按 A、D 不會橫移', Math.hypot(s.car.x, s.car.z - 14) < 0.01); drive(1.5, 0, 1); drive(0.7, 1, 1); ok('邊開邊按 D 會右轉', s.car.yaw < -0.8 && s.car.x > 0.5, s.car.yaw);
  let max = 0, lo = 9, hi = -9; for (let x = -70; x < 70; x++) for (let z = -70; z < 70; z++) { const h = ground(x, z); lo = Math.min(lo, h); hi = Math.max(hi, h); max = Math.max(max, Math.hypot(ground(x + 1, z) - h, ground(x, z + 1) - h)); } ok('地形有起伏', hi - lo > 5 && max < 1.4, { 高低差: hi - lo, 最陡: `${Math.round(Math.atan(max) * 57.3)} 度` });
}
{ // 地圖：很多種子都要能玩。flaws 會檢查魔法師、補給、石門都開得到，每個遭遇點有掩體，五種材料都有
  const bad: string[] = [], shapes = new Set<string>(); let tries = 0, first = 0, near2 = 1e9, far2 = 0; const N = 150;
  for (let n = 0; n < N; n++) { const seed = Math.floor(n * SEEDS / N), w = makeWorld(seed); tries = Math.max(tries, w.tries); for (const f of flaws(w)) bad.push(`${seed} ${f}`); shapes.add(w.camps.map(c => `${Math.round(c.x / 10)},${Math.round(c.z / 10)}`).join(' '));
    if (w.obstacles.some(o => solid(o) && w.roadDist(o.x, o.z) < o.r + 1.8)) bad.push(`${seed} 路被擋住 ${w.obstacles.filter(o => solid(o) && w.roadDist(o.x, o.z) < o.r + 1.8).map(o => `${o.kind} ${Math.round(Math.hypot(o.x, o.z))}`)}`); const d = w.spawns.map(m => Math.hypot(m.x - home.x, m.z - home.z)); near2 = Math.min(near2, ...d); far2 = Math.max(far2, ...d); if (w.spawns.filter(m => m.level === 2).length < 5 || w.spawns.length !== 18) bad.push(`${seed} 魔法師數量不對`); if (bandOf(w.gate.x, w.gate.z) === 2) first++; }
  ok(`${N} 個種子的地圖都能玩，而且長得都不一樣`, !bad.length && shapes.size === N && near2 > 25, { 最多重排: tries, 最近的魔法師: +near2.toFixed(0), 最遠: +far2.toFixed(0), 石門在深處: first, 問題: bad.slice(0, 5) });
  const same = (a: number, b: number) => JSON.stringify(makeWorld(a).obstacles) === JSON.stringify(makeWorld(b).obstacles); ok('同一個種子永遠是同一張', same(4821, 4821) && !same(4821, 4822)); const s = new Sim(rng(1), 4821), before = JSON.stringify(s.world.camps); s.hurt(999); s.respawn(); ok('死掉回領地，地圖不變', s.safe && JSON.stringify(s.world.camps) === before && s.world.seed === 4821);
}
/** 自動玩家：照路線走完全程、會用每種反制。大巫師來了會躲，被追就跑，跑到他看不見再停下來開迷彩。summon：第幾秒把他叫來 */
/** 自動玩家的打算：缺什麼材料就去找誰，湊夠了就回領地做升級，全部做好就去石門 */
/** 這個種子的自動玩家走哪兩條分支。六種組合輪流 */
const picks = (s: Sim) => [[0, 1], [2, 3], [1, 2], [0, 3], [1, 3], [0, 2]][s.world.seed % 6];
/** 這些局的自動玩家只在領地附近打 */
const stay = new WeakSet<Sim>();
/** 來襲時最該先打的人：扛著材料的，再來是正在搬的 */
const thief = (s: Sim) => s.raid.foes.find(m => m.raid!.sack.length) ?? s.raid.foes.find(m => m.raid!.grab > 0);
function plan(s: Sim, from: { x: number; z: number }): { x: number; z: number; prey?: Mage; back?: boolean } {
  if (s.gateOpen) return { ...s.world.gate };
  if (s.raid.on) { const m = thief(s) ?? s.raid.foes.sort((a, b) => Math.hypot(a.x - from.x, a.z - from.z) - Math.hypot(b.x - from.x, b.z - from.z))[0]; return m ? { x: Math.round(m.x / 3) * 3, z: Math.round(m.z / 3) * 3, prey: m } : { x: home.x, z: home.z, back: true }; }
  if (s.safe) for (const n of [...picks(s).flatMap(b => tree[b].nodes), core]) s.build(n.id); if (s.modules.has('core')) return { x: s.world.gate.x * 0.93, z: s.world.gate.z * 0.93 };
  const drop = s.world.pickups.find(p => !p.taken && p.kind !== 'repair' && p.kind !== 'cell'); if (drop) return drop;
  if (s.load >= 5) return { x: home.x, z: home.z, back: true };
  const aims = [...picks(s).flatMap(b => tree[b].nodes), core], want = aims.filter(n => !s.owns(n.id)), lack = materials.filter(el => want.reduce((a, n) => a + (n.cost[el] ?? 0), 0) > s.store[el] + s.carry[el]);
  const deep = lack.includes('rune'), prey = s.mages.filter(m => m.state !== 'dead' && (!stay.has(s) || bandOf(m.home.x, m.home.z) === 0) && (lack.includes(m.el) || (deep && m.level > 1 && bandOf(m.home.x, m.home.z) === 2))).sort((a, b) => a.level - b.level || Math.hypot(a.x - from.x, a.z - from.z) - Math.hypot(b.x - from.x, b.z - from.z))[0];
  return prey ? { x: Math.round(prey.x / 3) * 3, z: Math.round(prey.z / 3) * 3, prey } : { x: home.x, z: home.z, back: true };
}
/** 對準他開過去、夠近就衝刺。回傳還要倒車幾秒 */
function ramAt(s: Sim, i: Input, foe: Mage, back: number) {
  const c = s.car, a = yawTo(foe.x - c.x, foe.z - c.z), turn = wrap(a - c.yaw), d = Math.hypot(foe.x - c.x, foe.z - c.z); i.aim = a; if (d < 5 && Math.abs(turn) > 0.5) back = 0.5;
  if (back > 0) { back -= 1 / 60; i.y = -1; i.x = turn > 0 ? 1 : -1; } else { i.y = 1; i.x = Math.max(-1, Math.min(1, -turn * 3)); } i.dash = back <= 0 && Math.abs(turn) < 0.2 && d < 9 && c.thrust >= 1; return back;
}
/** 有接不住的火球快打到了 */
const missed = (s: Sim) => s.slots <= 0 && near(s, 'fire', 3.6);
/** 和大巫師打：躲紅圈、接火球射回去，他停住時開槍和充能衝撞 */
function duelist(s: Sim, i: Input, t: number, mem: { back: number }) {
  const c = s.car, H = s.hunter; if (!H.here) { i.crouch = false; return; } const dx = H.x - c.x, dz = H.z - c.z, d = Math.hypot(dx, dz), a = yawTo(dx, dz), o = s.orbAim(), mark = H.marks.find(m => m.t < 0.9 && Math.hypot(m.x - c.x, m.z - c.z) < C.hunter.blast + 2); i.aim = a;
  if (H.state === 'stun') { i.fire = !s.orb && s.inArc(a); if (s.orb) i.net = false; const turn = wrap(a - c.yaw); if (!s.inArc(a)) i.fire = false; i.y = d > 9 ? 0.6 : -0.6; i.x = Math.max(-1, Math.min(1, -turn * 3)) * (c.v < 0 ? -1 : 1); if (c.charged > 0 && s.modules.has('core')) { if (d < 5 && Math.abs(turn) > 0.5) mem.back = 0.4; if (mem.back > 0) { mem.back -= 1 / 60; i.y = -1; } else { i.y = 1; i.x = Math.max(-1, Math.min(1, -turn * 3)); } i.dash = Math.abs(turn) < 0.2 && d < 10 && c.thrust >= 1; } return; }
  i.net = near(s, 'fire', 9) || (!!o && !(o.grade === 'perfect' && s.orb!.turned > 0.4)) || (s.modules.has('twin') && !!mark && c.heat < 60); i.fire = !i.net && !s.orb && s.inArc(a) && (s.car.cells < C.cannon.full || Math.floor(t * 4) % 2 === 0);
  // 繞著他開，太近就拉開，快到邊界就往裡轉
  const edge = Math.hypot(c.x, c.z) > RADIUS - 14, want = edge ? yawTo(-c.x, -c.z) : wrap(a + (d < 13 ? 2.4 : d > 20 ? 0.4 : 1.5)), turn = wrap(want - c.yaw); i.y = 1; i.x = Math.max(-1, Math.min(1, -turn * 2));
  // 地上有紅圈：試開九種走法，挑爆炸時離紅圈最遠的
  if (H.marks.length) { let best = -1e9; const pick = { x: i.x, y: 1 }; for (const y of [1, 0, -1]) for (const x of [i.x, -1, 0, 1]) { let px = c.x, pz = c.z, yaw = c.yaw, v = c.v, safe = 9; for (let k = 0; k < 20; k++) { const w = (y < 0 ? -6 : y * 10.5) * (i.net ? 0.5 : 1); v += (w - v) * (1 - Math.exp(-0.3)); yaw -= x * C.car.turn * Math.max(-1, Math.min(1, v / 4)) * 0.1; px += dirX(yaw) * v * 0.1; pz += dirZ(yaw) * v * 0.1; for (const m of H.marks) if (Math.abs(m.t - k * 0.1) < 0.06) safe = Math.min(safe, Math.hypot(m.x - px, m.z - pz) - C.hunter.blast - 1); } const score = Math.min(safe, 1.5) * 4 - Math.abs(Math.hypot(H.x - px, H.z - pz) - 16) * 0.1 - Math.max(0, Math.hypot(px, pz) - RADIUS + 6) + (y === 1 ? 0.3 : 0); if (score > best) { best = score; pick.x = x; pick.y = y; } } i.x = pick.x; i.y = pick.y; }
  i.dash = !!mark && !i.net && Math.hypot(mark.x - c.x, mark.z - c.z) < C.hunter.blast + 0.8 && mark.t < 0.25;
  if (missed(s)) i.dash = true; // 網子滿了，後面的火球用衝刺閃
}
function bot(seed: number, summon = 0, style: 'counter' | 'rush' | 'combo' = 'combo', limit = summon ? 240 : 1500, near0 = false, drill: 0 | 1 | 2 | 3 = 0) {
  const s = new Sim(rng(seed), seed * 97); if (near0) stay.add(s); if (drill) s.raid.drill(drill); const log: string[] = []; if (summon) s.mages = []; const H0 = RADIUS + 4, W = H0 * 2, dist = new Int16Array(W * W), free = new Uint8Array(W * W), at = (x: number, z: number) => (Math.round(z) + H0) * W + Math.round(x) + H0;
  for (let z = 1 - H0; z < H0 - 1; z++) for (let x = 1 - H0; x < H0 - 1; x++) free[at(x, z)] = Number(s.world.obstacles.every(o => o.kind === 'low' || o.kind === 'log' || Math.hypot(o.x - x, o.z - z) > o.r + C.car.radius));
  let goal = ''; const field = (x: number, z: number) => { if (goal === `${x},${z}`) return; goal = `${x},${z}`; dist.fill(9999); const q: number[] = []; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) { const k = at(x + a, z + b); if (free[k]) { dist[k] = 0; q.push(k); } } for (let n = 0; n < q.length; n++) for (const d of [1, -1, W, -W]) { const k = q[n] + d; if (free[k] && dist[k] === 9999) { dist[k] = dist[q[n]] + 1; q.push(k); } } };
  const duelMem = { back: 0 }, h = hand(); let haven: { x: number; z: number } | null = null, t = 0, back = 0, stuck = 0;
  for (; t < limit && s.phase !== 'won' && !(drill && s.raid.state === 'done'); t += 1 / 60) {
    if (s.phase === 'dead') s.respawn(); if (summon && s.hunter.state === 'away' && t > summon) { s.hunter.summon(); summon = t + 20; } const c = s.car, foe = s.mages.filter(m => (m.state === 'alert' || m.state === 'stun' || m.state === 'search' || m.state === 'patrol') && Math.hypot(m.x - c.x, m.z - c.z) < 30 && s.sees(m) && !s.warded(m)).sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z) + (s.raid.on ? 40 * (Number(thief(s) === b) - Number(thief(s) === a)) * -1 : 0))[0];
    let next: ReturnType<typeof plan> = plan(s, c); const back2 = next.back; if (s.hunter.state === 'away' || (haven && Math.hypot(haven.x - c.x, haven.z - c.z) < 8)) haven = null; if (summon && s.hunter.state !== 'away') next = haven ??= s.world.clearings.reduce((a, b) => Math.hypot(b.x - s.hunter.x, b.z - s.hunter.z) - Math.hypot(b.x - c.x, b.z - c.z) > Math.hypot(a.x - s.hunter.x, a.z - s.hunter.z) - Math.hypot(a.x - c.x, a.z - c.z) ? b : a); field(Math.round(next.x), Math.round(next.z));
    let bx = 0, bz = 0, best = 1e9; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) { const v = dist[at(c.x + a, c.z + b)] + Math.hypot(a, b) * 0.1; if ((a || b) && v < best) { best = v; bx = a; bz = b; } }
    const i = idle(foe ? yawTo(foe.x - c.x, foe.z - c.z) : yawTo(bx, bz)), off = wrap(yawTo(bx, bz) - c.yaw); let go = foe ? 0 : 1;
    const H = s.hunter; if ((H.state === 'omen' && H.t > 5) || (H.state === 'search' && (H.t > 3 || H.sense < 0.3))) { i.crouch = true; i.fire = false; go = 0; } else if (H.state === 'hunt' && !H.sees() && s.car.dash <= 0 && Math.hypot(H.x - c.x, H.z - c.z) > 16) { i.crouch = true; go = 0; } else if (H.state === 'hunt') { go = 1; i.dash = s.car.thrust >= 1 && Math.floor(t * 60) % 40 === 0; }
    if (go) { if (back > 0) { back -= 1 / 60; i.y = -1; i.x = off > 0 ? 1 : -1; } else { i.y = Math.abs(off) > 1.2 ? 0.45 : 1; i.x = Math.max(-1, Math.min(1, -off * 2)); stuck = Math.abs(c.v) < 1 ? stuck + 1 / 60 : 0; if (stuck > 0.8) { back = 0.9; stuck = 0; } } }
    if (foe && H.state === 'away') {
      // rush：邊開槍邊衝撞，從不接招。combo：看到魔法就接，充能了才去撞。counter：接招和開槍，不撞
      const a = yawTo(foe.x - c.x, foe.z - c.z), turn = wrap(a - c.yaw), d = Math.hypot(foe.x - c.x, foe.z - c.z), o = s.orbAim(); i.aim = a; i.fire = !s.orb;
      const charge = () => { back = ramAt(s, i, foe, back); };
      if (style !== 'rush') i.net = near(s, 'fire', 9) || near(s, 'water', 9) || s.shots.some(x => x.kind === 'stone' && s.stoneCue(x) <= 0) || near(s, 'wind', 7) || !!s.gust || (foe.el === 'bolt' && foe.cast > 1.2) || (!!o && !(o.grade === 'perfect' && s.orb!.turned > 3));
      if (i.net) i.fire = false; if ((style === 'rush' && !foe.shield) || (style === 'combo' && c.charged > 0 && !i.net)) charge(); else if (style === 'combo' && foe.shield && d > 13) { i.y = 1; i.x = Math.max(-1, Math.min(1, -turn * 3)); } else { i.y = Math.sin(t * 1.3); i.x = Math.max(-1, Math.min(1, -turn * 3)) * (c.v < 0 ? -1 : 1); } // 邊晃邊把車頭轉向他
    }
    if (s.modules.has('core') && s.hunter.here) { const n = idle(0); duelist(s, n, t, duelMem); Object.assign(i, n); }
    if (back2 && !foe && s.safe && !s.docked) { i.x = i.y = 0; i.dash = false; } // 開進領地就停下來
    if (thumbs) i.aim = aim(s, h, i.net).yaw;
    s.step(1 / 60, i); log.push(...s.events.filter(e => e.t === 'omen' || e.t.startsWith('hunter') || e.t === 'escape' || e.t.startsWith('raid')).map(e => e.t)); s.events = [];
  }
  return { s, t, log };
}
slow('raid', () => { // 領地遇襲。平常關著，測試時打開
  C.raid.on = true;
  const quiet = (sec: number, s: Sim) => { const e: string[] = []; for (let t = 0; t < sec && s.phase === 'play'; t += 1 / 60) { s.step(1 / 60, idle(0)); e.push(...s.events.map(x => x.t)); s.events = []; } return e; };
  const back = (stir: number, load = 2) => { const s = new Sim(rng(4), 4); s.mages = []; s.carry.fire = load; s.hunter.stir = stir; s.docked = false; for (let k = 0; k < 40; k++) s.step(1 / 60, idle(0)); return s; };
  ok('帶材料回家：太吵才會引來人；安靜、或沒帶東西都不會', back(60).raid.state === 'omen' && back(10).raid.state === 'quiet' && back(60, 0).raid.state === 'quiet');
  { const s = back(60); s.store.stone = 6; s.modules.add('battery'); const e = quiet(3, s), safe = s.safe; ok('預兆時還能用工作台', e.includes('raidOmen') && safe); for (let t = 0; t < 120 && s.raid.on; t += 1 / 60) { s.car.x = 0; s.car.z = -60; s.step(1 / 60, idle(0)); } const kept = materials.reduce((a, el) => a + s.store[el], 0); ok('丟下領地跑掉：材料最多被搬走一半，升級都還在', s.raid.outcome === 'partly' && kept === 4 && s.modules.has('battery'), { 剩: kept, 被搬走: s.raid.lost.length, 秒: Math.round(s.time) }); }
  { const s = back(60); s.store.stone = 6; quiet(16, s); s.hurt(999); ok('車被打壞：只再少一部分，不會全沒', (s.phase as string) === 'dead' && s.raid.outcome === 'fell' && s.store.stone >= 3 && s.raid.lost.length > 0, s.raid.lost.length); s.respawn(); quiet(4, s); ok('重來後來襲的人都走了，可以正常繼續', s.raid.state === 'quiet' && s.safe && !s.mages.some(m => m.raid)); }
  { const s = back(60); s.store.stone = 6; let m = null as Mage | null; for (let t = 0; t < 90 && !m; t += 1 / 60) { s.car.hp = 100; s.step(1 / 60, idle(0)); m = s.mages.find(m => m.raid?.sack.length) ?? null; } const n = s.store.stone + s.store.fire; m!.hp = 1; s.shoot('bullet', m!.x, m!.z + 1, 0, 60, 0.3, 1, 5); for (let k = 0; k < 6; k++) s.step(1 / 60, idle(0)); ok('打倒扛材料的人，材料會回來', s.raid.back > 0 && s.store.stone + s.store.fire > n, { 搶回: s.raid.back }); }
  { const s = new Sim(rng(4), 4); s.mages = []; const own = (id: Upgrade) => s.owns(id); s.fit('radar'); s.fit('battery'); s.fit('core'); s.store.water = 2; s.raid.call(); quiet(13, s); s.hurt(999); const first = s.raid.harmed; s.respawn();
    ok('守輸：最後做的升級受損沒作用，破咒核心不會壞', first === 'battery' && !s.modules.has('battery') && own('battery') && s.modules.has('core') && s.status('battery') === 'broken'); const left = s.store.water; ok('花 1 份材料修好', s.build('battery') && s.modules.has('battery') && s.store.water === left - 1);
    s.raid.state = 'quiet'; s.raid.call(); quiet(13, s); s.hurt(999); s.respawn(); s.raid.state = 'quiet'; s.raid.call(); quiet(13, s); s.hurt(999); s.respawn(); ok('連輸：壞的是下一個，不會重複', s.broken.size === 2 && s.modules.has('core'), [...s.broken]); s.store = none(); s.store.rune = 3; ok('沒有普通材料就修不了，不會用掉古符石', !s.build('battery') && s.store.rune === 3); }
  { const s = new Sim(rng(4), 4); s.mages = []; const came: number[] = [], loot = (roam: boolean) => { if (roam) { Object.assign(s.car, { x: home.x, z: home.z - 40, v: 0 }); quiet(0.1, s); } Object.assign(s.car, { x: home.x, z: home.z, v: 0 }); s.docked = false; s.carry.fire = 2; s.hunter.stir = 80; quiet(1, s); }; for (let k = 1; k <= 10; k++) { loot(false); loot(true); if (s.raid.on) { came.push(k); s.raid.fall(); quiet(4, s); } } ok('一局最多三波，中間隔兩趟；在領地裡撿東西不算一趟', JSON.stringify(came) === '[3,5]' || JSON.stringify(came) === '[1,3,5]' || s.raid.wave === 3, { came, 波: s.raid.wave }); }
  { let odd = 0, far = 0; for (let n = 0; n < 60; n++) { const s = new Sim(rng(n), n * 166); s.raid.call(); for (const g of s.raid.gates) { if (Math.hypot(g.x - home.x, g.z - home.z) < 24) odd++; far = Math.max(far, Math.hypot(g.x - home.x, g.z - home.z)); } if (Math.hypot(s.raid.gates[0].x - s.raid.gates[1].x, s.raid.gates[0].z - s.raid.gates[1].z) < 12) odd++; } ok('60 張地圖的入口都走得通，也不會貼著領地', odd === 0, { odd, far: Math.round(far) }); }
  const rows: Record<string, string> = {}; for (const wave of [1, 2, 3] as const) for (const style of ['combo', 'counter', 'rush'] as const) { const o = { held: 0, partly: 0, fell: 0, none: 0 }, N = style === 'rush' ? 5 : 10; let sec = 0, lost = 0; for (let n = 1; n <= N; n++) { const { s, t } = bot(n + 70, 0, style, 240, false, wave); o[s.raid.outcome ?? 'none']++; sec += t; lost += s.raid.lost.length; } rows[`第 ${wave} 波，${{ combo: '接招加衝撞', rush: '射擊加衝撞', counter: '接招加射擊' }[style]}`] = `全守住 ${o.held}、被搬走一些 ${o.partly}、車壞 ${o.fell}、沒打完 ${o.none}，平均 ${Math.round(sec / N)} 秒、少 ${lost / N} 份`; }
  console.log('  守一波', rows); C.raid.on = false;
});
{ // 大巫師在場時的小魔法師：退開、照光束、罩著防護罩；他走了就恢復。領地遇襲關著時，再吵回家也不會有人來
  const scene = (state: 'search' | 'omen' | 'away') => { const s = new Sim(rng(3)), m = s.mages[0]; s.mages = [m]; s.world.obstacles = []; Object.assign(m, { x: 0, z: 0, state: 'alert', shield: false, hp: 100, rest: 0.5 }); Object.assign(s.car, { x: 0, z: 10, yaw: 0 }); s.hunter.state = state; Object.assign(s.hunter, { x: 0, z: -40, t: 0 }); return { s, m }; };
  const play = (s: Sim, sec: number, f: (i: Input) => void = () => {}) => { const e: string[] = []; for (let t = 0; t < sec; t += 1 / 60) { s.car.hp = 100; if (s.hunter.state !== 'away') Object.assign(s.hunter, { x: 0, z: -40, t: 0, sense: 0 }); const i = idle(yawTo(s.mages[0].x - s.car.x, s.mages[0].z - s.car.z)); f(i); s.step(1 / 60, i); e.push(...s.events.map(x => x.t)); s.events = []; } return e; };
  { const { s, m } = scene('search'), e = play(s, 5), d = Math.hypot(m.x - s.car.x, m.z - s.car.z), off = Math.abs(wrap(yawTo(m.x - s.car.x, m.z - s.car.z) - yawTo(0, -50))); ok('大巫師在場：小魔法師退到旁邊照著你，不出手', !!m.point && d > 15 && off > 0.85 && !e.includes('cast'), { 距離: +d.toFixed(1), 角度: +off.toFixed(2) }); }
  for (const st of ['omen', 'search'] as const) { const { s, m } = scene(st), e = play(s, 3, i => { i.fire = true; }); s.shoot('reflect', m.x, m.z + 2, 0, 20, 0.8, 1, 90); s.shoot('bullet', m.x, m.z + 2, 0, 20, 1, 1, 130); play(s, 0.3); ok(`防護罩（${st}）：機槍、射回的火球、重砲都打不動`, e.includes('ward') && m.hp === 100 && m.state === 'alert', m.hp); }
  { const { s, m } = scene('search'); Object.assign(s.car, { z: 4, charged: 9 }); let e: string[] = [], low = 100; for (let t = 0; t < 0.6; t += 1 / 60) { Object.assign(m, { x: 0, z: 0 }); s.step(1 / 60, { ...idle(0), y: 1, dash: t < 0.02 }); low = Math.min(low, s.car.hp); e.push(...s.events.map(x => x.t)); s.events = []; } ok('防護罩：充能衝撞也撞不動，車不受傷、充能留著', e.includes('ward') && m.hp === 100 && low === 100 && s.car.charged > 0, { 車: low, 充能: s.car.charged }); }
  { const { s, m } = scene('search'), far = C.hunter.sight, look = (at: number) => { Object.assign(s.hunter, { x: s.car.x, z: s.car.z - at, yaw: yawTo(0, 1) }); return s.hunter.sees(); }; const dark = s.hunter.sight(); play(s, 1); s.world.obstacles = []; const one = s.hunter.sight(), seen = look(far * 1.05), beyond = look(far * 1.15);
    for (const x of [-6, 6]) s.mages.push({ ...m, id: 90 + x, x: s.car.x + x, z: s.car.z + 16, home: { ...m.home }, push: { x: 0, z: 0 }, trail: { x: 0, z: 0 }, seen: { x: 0, z: 0 }, wander: { x: 0, z: 0 } }); play(s, 0.1); const three = s.hunter.sight(); s.world.obstacles = s.mages.map((q, i) => ({ ...makeWorld(3).obstacles.find(o => o.kind === 'rock')!, x: (q.x + s.car.x) / 2, z: (q.z + s.car.z) / 2, r: 2 })); play(s, 0.1); const hid = s.hunter.sight();
    ok('每一個照著車的小魔法師，讓大巫師看得遠一成；擋住燈光就馬上恢復', dark === far && Math.abs(one - far * 1.1) < 1e-6 && seen && !beyond && Math.abs(three - far * 1.3) < 1e-6 && hid === far, { 沒人照: dark, 一個: one, 三個: three, 擋住: hid }); }
  { const { s, m } = scene('search'); play(s, 1); s.hunter.dismiss(); const e = play(s, 6, i => { i.fire = true; }); ok('大巫師走了：防護罩消失，小魔法師恢復出手', !s.warded(m) && !m.point && m.hp < 100 && e.includes('cast'), m.hp); }
  { const { s, m } = scene('away'), o = { ...m, id: 99, group: 77, x: 12, z: -6, home: { x: 12, z: -6, face: 0 }, push: { x: 0, z: 0 }, trail: { x: 0, z: 0 }, seen: { x: 0, z: 10 }, wander: { x: 12, z: -6 }, state: 'patrol' as const, sense: 0 }; s.mages.push(o); s.hunter.summon(); (o as Mage).state = 'alert'; const e = play(s, 4, i => { i.fire = true; });
    ok('大巫師來時：交戰中的繼續施法、打得傷；之後才發現你的退開照光、打不動', !!m.busy && !s.warded(m) && !m.point && m.hp < 100 && e.includes('cast') && s.warded(o) && !!(o as Mage).point, { 交戰中的血: m.hp }); m.hp = 1; m.x = 0; m.z = 0; s.shoot('bullet', 0, 2, 0, 20, 1, 1, 9); play(s, 0.3); ok('交戰中的打得倒，會掉材料', (m.state as string) === 'dead' && s.world.pickups.some(p => p.kind === m.el && !p.taken)); }
  { const s = new Sim(rng(4), 4); s.mages = []; s.carry.fire = 2; s.hunter.stir = 90; s.outings = 5; s.docked = false; for (let k = 0; k < 40; k++) s.step(1 / 60, idle(0)); ok('領地遇襲關著：再吵回家也不會有人來', s.docked && s.raid.state === 'quiet' && !s.raid.armed); }
}
{ // 決戰：有破咒核心的人對上大巫師。沒有核心，再怎麼打都不會扣血
  const fight = (seed: number, ups: Upgrade[]) => { const s = new Sim(rng(seed), seed); s.mages = []; ups.forEach(u => s.modules.add(u)); const G = s.world.gate; Object.assign(s.car, { x: G.x * 0.86, z: G.z * 0.86 }); if (!ups.includes('core')) s.hunter.summon(); let t = 0, low = 999; const mem = { back: 0 }; for (; t < 240 && s.phase === 'play' && s.hunter.state !== 'dead'; t += 1 / 60) { const i = idle(0); duelist(s, i, t, mem); s.step(1 / 60, i); low = Math.min(low, s.hunter.hp); s.events = []; } return { s, t, low }; };
  /** 同一個打法、同樣慢 lag 秒的反應，換不同的操作方式打大巫師。kite：一直往後拉、邊退邊打，像人在玩；不然就是上面那個繞圈的自動玩家 */
  const hands = (seed: number, ups: Upgrade[], how: 'keys' | 'wheel' | 'push' | 'keysPush', kite: boolean, lag = 0.2) => {
    const s = new Sim(rng(seed), seed), h: Hand = hand(), mem = { back: 0 }, G = s.world.gate, late: Input[] = [], R = rng(seed + 50); s.mages = []; ups.forEach(u => s.modules.add(u)); Object.assign(s.car, { x: G.x * 0.86, z: G.z * 0.86 }); let t = 0;
    for (; t < 240 && s.phase === 'play' && s.hunter.state !== 'dead'; t += 1 / 60) {
      const w = idle(0), c = s.car, H = s.hunter; duelist(s, w, t, mem); if (s.orb && H.state !== 'stun') { const left = lag * C.net.spin, o = s.orbAim(); w.net = !(s.orb.turned > 0.4 && o && Math.abs(wrap(s.orb.angle + left - o.gold)) < 0.25); }
      if (kite && H.here && H.state !== 'stun') { const off = wrap(yawTo(H.x - c.x, H.z - c.z) - c.yaw), rim = Math.hypot(c.x, c.z) > RADIUS - 12; w.y = rim ? 1 : -1; w.x = rim ? 1 : Math.abs(off) < 0.25 ? 0 : off > 0 ? 1 : -1; }
      late.push({ ...w }); const i = late.length > lag * 60 ? late.shift()! : idle(0); if (how === 'keys' || how === 'keysPush') { i.x = Math.abs(i.x) < 0.35 ? 0 : Math.sign(i.x); i.y = Math.abs(i.y) < 0.3 ? 0 : Math.sign(i.y); i.aim += (R() - 0.5) * 0.1; if (how === 'keys') Object.assign(i, wheelKeys(i.x, i.y)); else { const to = kite && H.here && H.state !== 'stun', x = to && i.y < 0 ? 0 : i.x, k = Math.round(wrap((to ? yawTo(H.x - c.x, H.z - c.z) : c.yaw) + Math.atan2(-x, i.y)) / (Math.PI / 4)) * Math.PI / 4; Object.assign(i, steer(s, { ...keyStick(0, x || i.y ? 1 : 0, 0), yaw: wrap(k) }, h, 1 / 60)); } }
      else { const a = aim(s, h, i.net), l = Math.max(1, Math.hypot(i.x, i.y)), x = i.x / l, y = i.y / l, on = Math.hypot(x, y) > 0.12, stick: Stick = { on, x, y, push: Math.hypot(x, y), yaw: kite && H.here && H.state !== 'stun' ? wrap(yawTo(H.x - c.x, H.z - c.z) + Math.atan2(y < 0 ? 0 : -x, y)) : wrap(c.yaw + Math.atan2(-x, y)) }; i.lead = i.dash ? ramMark(s) : undefined; Object.assign(i, how === 'wheel' ? wheel(stick, h) : steer(s, stick, h, 1 / 60), { aim: a.yaw }); }
      s.step(1 / 60, i); s.events = [];
    } return { won: s.hunter.state === 'dead', t };
  };
  const branch = (...b: number[]) => [...b.flatMap(k => tree[k].nodes.map(n => n.id)), 'core'] as Upgrade[]; const combos = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], rows: Record<string, string> = {}; let won = 0, all = 0;
  for (const b of combos) { let n = 0, sec = 0; for (let k = 0; k < 6; k++) { const r = fight(k + 1, branch(...b)); all++; sec += r.t; if (r.s.hunter.state === 'dead') { n++; won++; } } rows[b.map(k => tree[k].name).join('加')] = `贏 ${n}／6，平均 ${Math.round(sec / 6)} 秒`; }
  ok('做了破咒核心，不管走哪兩條分支都打得贏大巫師，但不是必勝', won > all * 0.4, rows);
  slow('hands', () => { const out: Record<string, string> = {}, n: Record<string, number> = {}; for (const kite of [false, true]) for (const how of ['keys', 'keysPush', 'wheel', 'push'] as const) { let w = 0, sec = 0; for (const b of combos) for (let k = 0; k < 4; k++) { const r = hands(k + 1, branch(...b), how, kite); if (r.won) { w++; sec += r.t; } } const name = `${kite ? '邊退邊打' : '繞圈打'}，${{ keys: '鍵盤看車頭', keysPush: '鍵盤看螢幕', wheel: '手機看車頭', push: '手機看螢幕' }[how]}`; n[name] = w; out[name] = `贏 ${w}／24，平均 ${Math.round(sec / Math.max(1, w))} 秒`; }
    ok('四種操作打大巫師，邊退邊打都不比鍵盤看車頭難', (['鍵盤看螢幕', '手機看車頭', '手機看螢幕'].every(k => n[`邊退邊打，${k}`] >= n['邊退邊打，鍵盤看車頭'] - 5)), out); });
  const bare = fight(3, []); ok('沒有破咒核心，大巫師一滴血都不會少', bare.low === C.boss.hp && bare.s.hunter.state !== 'dead');
  const w = fight(2, branch(1, 2)); if (w.s.hunter.state === 'dead') { const G = w.s.world.gate; w.s.step(1 / 60, idle(0)); const open = w.s.gateOpen; Object.assign(w.s.car, { x: G.x * 0.98, z: G.z * 0.98 }); w.s.step(1 / 60, idle(0)); ok('打倒大巫師，石門打開，開過去就過關', open && (w.s.phase as string) === 'won'); }
}
{ // 科技樹其餘的能力
  const empty = (ups: Upgrade[], seed = 3) => { const { s, m } = duel('fire', ups); m.rest = 99; return { s, m }; }, go = (s: Sim, sec: number, f: (i: Input, t: number) => void) => { const e: string[] = []; for (let t = 0; t < sec; t += 1 / 60) { const i = idle(0); f(i, t); s.step(1 / 60, i); e.push(...s.events.map(x => x.t)); s.events = []; } return e; };
  { const creep = (ups: Upgrade[]) => { const { s, m } = empty(ups); m.state = 'patrol'; m.sense = 0; m.x = 40; Object.assign(s.car, { x: 0, z: 0 }); go(s, 3, i => { i.crouch = true; i.y = 1; }); return s.car.disguise; }; ok('行進迷彩：壓低慢慢開也不會關', creep(['veil']) === 1 && creep([]) === 0); }
  { const dash = (ups: Upgrade[]) => { const { s } = empty(ups); s.mages = []; go(s, 0.1, (i, t) => { i.dash = t === 0; }); return s.hunter.stir; }; ok('靜音推進：衝刺的動靜剩一成', dash(['silent']) < dash([]) * 0.15, [dash(['silent']), dash([])]); }
  { const leap = (ups: Upgrade[], kind: 'rock' | 'cliff') => { const { s } = empty(ups); s.mages = []; s.world.obstacles = [{ kind, x: 0, z: 4, r: 3, h: 5, rot: 0, id: 0 }]; Object.assign(s.car, { x: 0, z: 10.5, yaw: 0 }); go(s, 0.48, (i, t) => { i.y = 1; i.dash = t === 0; }); const c = s.car, o = s.world.obstacles[0]; return { past: c.z < 0, clear: Math.hypot(c.x - o.x, c.z - o.z) >= o.r + C.car.radius - 0.05 }; }, a = leap(['jump'], 'rock'), b = leap([], 'rock'), d = leap(['jump'], 'cliff'); ok('跳躍腿：衝刺跳得過大石，落在空地上；岩壁跳不過', a.past && a.clear && !b.past && !d.past && d.clear, { a, b, d }); }
  { const chase = (ups: Upgrade[]) => { let far = 0; for (let n = 0; n < 6; n++) { const s = new Sim(rng(n), 0); s.mages = []; ups.forEach(u => s.modules.add(u)); s.world.obstacles = []; Object.assign(s.car, { x: 0, z: 0, yaw: 0 }); s.hunter.state = 'hunt'; Object.assign(s.hunter, { x: 0, z: 14 }); go(s, 8, (i, t) => { s.car.hp = 100; i.y = 1; i.dash = t === 0; }); far += Math.hypot(s.hunter.x - s.car.x, s.hunter.z - s.car.z); } return Math.round(far / 6); }; const a = chase(['decoy']), b = chase([]); ok('殘影誘餌：大巫師先去追假車', a > b + 10, { 有殘影時相距: a, 沒有: b }); }
  { const { s, m } = empty(['boiler']); m.state = 'alert'; s.shots.push({ id: 901, kind: 'water', x: 0, z: 6, y: 1, vx: 0, vz: 12, r: 0.7, life: 3, age: 0, damage: 9, grip: 0 }); const lostAt: number[] = [], e = go(s, 6, (i, t) => { i.net = t < 0.6; if ((m.state as string) === 'search') lostAt.push(t); }); ok('蒸氣鍋爐：接水球放開右鍵噴霧，魔法師跟丟', e.includes('steam') && s.fogs.length === 1 && lostAt.length > 60, { 跟丟秒數: +(lostAt.length / 60).toFixed(1) }); }
  { const two = (ups: Upgrade[]) => { const { s } = empty(ups); for (const x of [-0.6, 0.6]) s.shots.push({ id: 900 + x, kind: 'water', x, z: 5, y: 1, vx: 0, vz: 12, r: 0.7, life: 3, age: 0, damage: 9, grip: 0 }); go(s, 1.5, i => { i.net = true; }); return s.car.hp; }, red = (ups: Upgrade[]) => { const { s } = empty(ups); s.mages = []; s.hunter.state = 'hunt'; Object.assign(s.hunter, { x: 0, z: -20 }); s.hunter.marks.push({ x: s.car.x, z: s.car.z, t: 0.2 }); go(s, 0.4, i => { i.net = true; }); return s.car.hp; }; ok('雙重網：同時接兩顆水球，也接得住紅圈', two(['twin']) === 100 && two([]) < 100 && red(['twin']) === 100 && red([]) < 100); }
  { const { s, m } = empty(['cannon']); s.car.cells = 3; m.level = 2; m.shield = true; const held = go(s, 0.6, i => { i.net = true; }).includes('cannon'), e = go(s, 1, i => { i.fire = true; }); const boss = empty(['cannon']).s; boss.mages = []; boss.car.cells = 3; boss.hunter.state = 'hunt'; Object.assign(boss.hunter, { x: 0, z: -6 }); const e2 = go(boss, 1, i => { i.fire = true; }); ok('蓄能砲：存滿後按左鍵一發，打破護盾、讓大巫師停住', !held && e.filter(x => x === 'cannon').length === 1 && !m.shield && m.hp < 100 && e2.includes('hunterStun'), m.hp); }
}
{ // 偷襲：正後方共 90 度才算背後，暈得久；其他方向只嚇一跳
  const hit = (deg: number) => { const { s, m } = duel('fire'); Object.assign(m, { state: 'patrol' }); Object.assign(s.car, { x: 0, z: 10 }); let e: { back: boolean } | undefined, t = 0; for (let k = 0; k < 240; k++) { if (!e) Object.assign(m, { sense: 0, yaw: yawTo(s.car.x - m.x, s.car.z - m.z) + deg / 180 * Math.PI }); /* 他會走動、轉頭，打中前先固定角度 */ s.step(1 / 60, { ...idle(yawTo(m.x - s.car.x, m.z - s.car.z)), fire: !e }); e ??= s.events.find(e => e.t === 'sneak') as typeof e; if (e && m.state === 'stun') t += 1 / 60; if (e && m.state !== 'stun') break; s.events = []; } return { back: e?.back, t: +t.toFixed(1) }; };
  const [rear, edge, side, front] = [180, 140, 125, 0].map(hit); ok('偷襲：正後方左右各 45 度內才算背後，暈 1.8 秒；側面和正面只暈 0.6 秒', !!rear.back && !!edge.back && side.back === false && front.back === false && rear.t > 1.6 && side.t < 0.8 && front.t < 0.8, { rear, edge, side, front });
}
{ // 龍捲風：放開後進度保留一秒
  const beat = (on: (t: number) => boolean) => { const { s } = duel('wind', ['armor']); let t0 = -1, t = 0; const e = run(s, 9, i => { t += 1 / 60; if (t0 < 0 && near(s, 'wind', 6)) t0 = t; i.net = t0 >= 0 && on(t - t0); }); return e.filter(x => x === 'windOver').length; };
  ok('龍捲風：一秒點三下也打得散；放開超過一秒就從頭來', beat(t => t * 3 % 1 < 0.5) > 0 && beat(t => t % 1.5 < 0.4) === 0, [beat(t => t * 3 % 1 < 0.5), beat(t => t % 1.5 < 0.4)]);
}
{ // 材料、領地、科技樹
  const s = new Sim(rng(1)); s.world.obstacles = []; const all = s.mages.map(m => m.el); ok('五種魔法師都有，近的是初級，深處才有護盾', elements.every(el => all.includes(el)) && s.world.spawns.filter(m => bandOf(m.x, m.z) === 0).every(m => m.level === 1));
  s.mages.sort((a, b) => Number(b.el === 'fire' && b.level === 1) - Number(a.el === 'fire' && a.level === 1)); const m = s.mages[0]; Object.assign(s.car, { x: m.x, z: m.z + 6 }); m.hp = 1; m.state = 'alert'; m.rest = 99; for (let t = 0; t < 1.5; t += 1 / 60) s.step(1 / 60, { ...idle(0), fire: t < 0.1, y: t > 0.5 ? 1 : 0 }); const got = s.carry[m.el];
  s.mages = s.mages.slice(0, 2); s.mages[1].state = 'patrol'; s.car.hp = 20; Object.assign(s.car, { x: home.x, z: home.z, v: 0, kx: 0, kz: 0 }); const early = s.build('battery'); s.events = []; for (let t = 0; t < 1; t += 1 / 60) s.step(1 / 60, idle(0)); const home1 = s.events.some(e => e.t === 'home');
  ok('打倒火球魔法師掉火晶，停進領地就卸貨、修車；近處打倒的不再回來', got === 1 && home1 && s.load === 0 && s.store.fire === 1 && s.car.hp === 100 && s.mages[0].state === 'dead' && !early);
  { const q = new Sim(rng(1)); q.mages = []; q.carry.fire = 1; Object.assign(q.car, { x: home.x, z: home.z, v: 6, kx: 0, kz: 0 }); q.step(1 / 60, idle(0)); const before = q.status('battery'); q.unload(); q.unload(); ok('還沒停穩就打開工作台，材料也已經算進去，而且只算一次', before === 'short' && q.status('battery') === 'ok' && q.store.fire === 1 && q.load === 0 && q.stats.trips === 1); }
  const locked = s.status('coil') === 'locked'; ok('材料夠才做得成，做好就有能力；前一級沒做、材料不夠、還沒開放的都做不了', locked && s.build('battery') && s.store.fire === 0 && s.modules.has('battery') && s.status('coil') === 'short' && s.status('radar') === 'short' && s.status('veil') === 'locked' && s.status('core') === 'locked' && !s.build('coil'));
  s.store.wind = 3; const die = (x: number) => { s.car.x = x; s.car.z = 0; s.carry.stone = 2; s.carry.bolt = 1; s.hurt(999); s.respawn(); }; die(20); const safe2 = s.safe && s.load === 0 && s.store.wind === 3 && s.modules.has('battery'); die(-20);
  const piles = s.world.pickups.filter(p => p.lost && !p.taken); Object.assign(s.car, { x: 20, z: 0 }); s.step(1 / 60, idle(0)); ok('車壞掉：回到領地，身上的材料掉在原地，再壞一次舊的也還在，開回去就能撿', safe2 && piles.length === 4 && s.carry.stone === 2 && s.carry.bolt === 1, { 堆數: piles.length }); s.car.x = 40; ok('不在領地做不了升級', !s.build('hammer'));
}
{ // 護盾
  const hit = (prep: (s: Sim, m: Mage) => void, f: (i: Input, t: number) => void, sec = 1.2) => { const { s, m } = duel('fire'); m.level = 2; m.shield = true; m.rest = 99; Object.assign(s.car, { z: 7, yaw: 0 }); prep(s, m); for (let t = 0; t < sec; t += 1 / 60) { const i = idle(0); f(i, t); s.step(1 / 60, i); } return { s, m }; }, dash = (i: Input, t: number) => { i.y = 1; i.dash = t === 0; };
  const shot = (shield: boolean) => { const { s, m } = duel('fire'); m.shield = shield; m.rest = 99; run(s, 2, i => { i.fire = true; }); return { s, m }; }, gun = shot(true), bareGun = shot(false), ram = hit(() => {}, dash), power = hit(s => { s.car.charged = 9; }, dash), orb = hit(s => { s.orb = { angle: 0, turned: 1 }; s.car.net = true; }, () => {}), sly = (yaw: number) => hit((s, m) => { m.state = 'patrol'; m.sense = 0; m.yaw = yaw; m.wander = { x: 0, z: 0 }; s.car.z = 12; }, (i, t) => { i.fire = t < 0.02; }), back = sly(0), front = sly(Math.PI);
  ok('護盾只擋普通衝撞：撞上去只有自己受傷，機槍照樣打得傷', gun.m.hp < 80 && gun.m.hp === bareGun.m.hp && gun.m.shield && ram.m.hp === 100 && ram.m.shield && ram.s.car.hp === 100 - C.ram.self, { 機槍兩秒: gun.m.hp, 衝撞: ram.m.hp });
  ok('充能衝撞和射回的火球打得破護盾；衝撞那一下只破盾、不扣血，他會暈住', !power.m.shield && power.m.hp === 100 && power.m.state === 'stun' && power.s.car.hp === 100 && !orb.m.shield && back.m.hp < front.m.hp && back.m.hp < 70, { 充能衝撞: power.m.hp, 火球: orb.m.hp, 背後偷襲: back.m.hp, 正面偷襲: front.m.hp });
  const { s, m } = duel('fire'); m.level = 2; m.shield = true; const cold = s.crackable(m); s.car.charged = 5; const hot = s.crackable(m); m.shield = false; ok('畫面上「現在撞得破」的提示和規則一致', !cold && hot && !s.crackable(m));
}
{ // 領地裡誰都看不到你，大巫師也走不進來
  let near2 = 99, seen = false; for (let n = 0; n < 4; n++) { const s = new Sim(rng(n)); s.mages = []; s.hunter.summon(); for (let t = 0; t < 45; t += 1 / 60) { s.step(1 / 60, idle(0)); if (s.hunter.here) { near2 = Math.min(near2, Math.hypot(s.hunter.x - home.x, s.hunter.z - home.z)); seen ||= s.hunter.state === 'hunt'; } } } ok('領地裡誰都看不到你，大巫師也走不進來', !seen && near2 > home.r + 4, +near2.toFixed(1));
}
{ // 一個零件都沒有，正面單挑每一種帶零件的魔法師。只用右鍵和機槍，不偷襲
  const out: Record<string, string> = {}; let all = true; for (const el of ['fire', 'stone', 'wind', 'bolt', 'water'] as Element[]) { const { s, m } = duel(el); let t = 0; for (; t < 90 && m.hp > 0 && s.phase === 'play'; t += 1 / 60) { const i = idle(yawTo(m.x - s.car.x, m.z - s.car.z)), o = s.orbAim(); i.net = near(s, 'fire', 9) || near(s, 'water', 9) || s.shots.some(x => x.kind === 'stone' && s.stoneCue(x) <= 0) || near(s, 'wind', 7) || !!s.gust || (el === 'bolt' && m.cast > 1.2) || (!!o && !(o.grade === 'perfect' && s.orb!.turned > 3)); i.fire = !i.net && !s.orb; i.y = Math.sin(t * 1.3); s.step(1 / 60, i); s.events = []; } all &&= m.hp <= 0; out[el] = `${Math.round(t)} 秒，車體剩 ${Math.round(s.car.hp)}`; } ok('沒有零件也打得贏每一種魔法師', all, out); }
{ // 正面開打和偷襲打倒，各留下多少動靜（不算撿零件）
  const loud = duel('fire'); run(loud.s, 30, i => { loud.s.car.hp = 100; loud.s.car.energy = 100; i.fire = loud.m.hp > 0; }); const front = loud.s.stats.kill;
  const peak = (sly: boolean) => { const { s, m } = duel('fire'); m.rest = 99; if (sly) { m.state = 'patrol'; m.sense = 0; m.yaw = 0; m.wander = { x: 0, z: 0 }; s.car.z = 12; } else { m.state = 'patrol'; m.sense = 0.99; } let top = 0; for (let t = 0; t < 20 && m.hp > 0; t += 1 / 60) { s.car.hp = 100; s.car.yaw = yawTo(m.x - s.car.x, m.z - s.car.z); s.step(1 / 60, { ...idle(s.car.yaw), fire: sly || (m.state as Mage['state']) === 'alert' }); top = Math.max(top, s.hunter.stir); } return m.hp > 0 ? 999 : Math.round(top); }, a = peak(true), b = peak(false);
  ok('背後偷襲打倒的動靜不到正面開打的一半', front === 1 && a < b / 2 && b < 999, { 偷襲: a, 正面: b }); }
{ const drop = (hide: boolean) => { const s = new Sim(rng(2)); s.mages = []; s.hunter.add(60); for (let t = 0; t < 8; t += 1 / 60) s.step(1 / 60, { ...idle(0), crouch: hide }); return Math.round(s.hunter.stir); };
  ok('安靜 3 秒後動靜就下降，迷彩降更快', drop(false) < 56 && drop(true) < 45, { 平常八秒: drop(false), 迷彩八秒: drop(true) }); }
slow('bots', () => { const { s, t } = bot(11);
  ok('自動玩家收集材料、回領地做到兩條分支和破咒核心、打贏大巫師', s.phase === 'won' && s.modules.has('core') && s.stats.trips > 0, { 分鐘: +(t / 60).toFixed(1), 全毀: s.deaths, 剩: s.left, 車: [Math.round(s.car.x), Math.round(s.car.z)], ...s.stats });
});
{ let hunts = 0, dead = 0, esc = 0; for (let n = 0; n < 8; n++) { const { s, log } = bot(20 + n, 12 + n * 2); hunts += log.filter(x => x === 'hunterSpot').length; esc += s.stats.escape; dead += s.deaths; } ok('被大巫師盯上也逃得掉，但有危險', esc > dead && hunts > 0, { 場次: 8, 被發現: hunts, 甩掉: esc, 被打倒: dead }); }
{ // 開著重力網開車：釘在同一個地方讓坡度一樣，量最後的車速；再衝刺一次，量衝了多遠
  const go = (net: boolean) => { const s = new Sim(rng(4)), c = s.car; s.mages = []; s.world.pickups = []; s.world.obstacles = []; const { x, z } = c; for (let t = 0; t < 3; t += 1 / 60) { s.step(1 / 60, { ...idle(0), y: 1, net }); Object.assign(c, { x, z }); } const speed = c.v; for (let t = 0; t < 0.3; t += 1 / 60) s.step(1 / 60, { ...idle(0), y: 1, net, dash: t === 0 }); return { speed, far: Math.hypot(c.x - x, c.z - z), open: c.net }; };
  const off = go(false), on = go(true); ok('開網時車速降到一半，但衝刺照樣能脫身', on.open && on.speed <= off.speed * 0.51 && on.far > 7, { 平常: +off.speed.toFixed(1), 開網: +on.speed.toFixed(1), 開網衝刺公尺: +on.far.toFixed(1) });
}
{ // 衝撞
  const hit = (dash: boolean, prep: (s: Sim, m: Mage) => void = () => {}) => { const { s, m } = duel('fire'); m.rest = 99; m.state = 'patrol'; m.wander = { x: 0, z: 0 }; Object.assign(s.car, { z: 7, yaw: 0 }); prep(s, m); const from = { x: m.x, z: m.z }; let stun = false; for (let t = 0; t < 1; t += 1 / 60) { s.step(1 / 60, { ...idle(0), y: 1, dash: dash && t === 0 }); stun ||= (m.state as Mage['state']) === 'stun'; } return { s, m, stun, moved: Math.hypot(m.x - from.x, m.z - from.z) }; };
  const a = hit(true), b = hit(false), low = hit(true, (_, m) => { m.hp = 35; });
  ok('衝刺撞到：撞飛、暈住、扣四成血，車體扣 8', a.m.hp === 100 - C.ram.damage && a.stun && a.moved > 2 && a.s.car.hp === 100 - C.ram.self && a.s.stats.ram === 1 && low.m.state === 'dead', { 魔法師: a.m.hp, 車: a.s.car.hp, 動靜: Math.round(a.s.hunter.stir), 飛出: +a.moved.toFixed(1) });
  ok('一般開過去只把人推開，他會發現你，雙方不受傷', b.m.hp === 100 && b.s.car.hp === 100 && b.moved > 0.5 && b.m.state === 'alert' && b.s.stats.ram === 0);
  const two = duel('fire'); two.s.mages.push({ ...two.m, id: 77, x: 0, z: -3, push: { x: 0, z: 0 } }); two.s.mages.forEach(m => { m.rest = 99; }); Object.assign(two.s.car, { z: 6, yaw: 0 }); for (let t = 0; t < 0.5; t += 1 / 60) two.s.step(1 / 60, { ...idle(0), y: 1, dash: t === 0 }); ok('一次衝刺只撞得到一個', two.s.stats.ram === 1);
  const boss = new Sim(rng(4)), H = boss.hunter; boss.mages = []; boss.world.obstacles = []; H.state = 'search'; Object.assign(boss.car, { x: 0, z: 20, yaw: 0 }); Object.assign(H, { x: 0, z: 13 }); for (let t = 0; t < 0.5; t += 1 / 60) boss.step(1 / 60, { ...idle(0), y: 1, dash: t === 0 }); ok('撞大巫師只有自己受傷', boss.car.hp === 100 - C.ram.bossSelf && H.stagger === 0 && (H.state as string) === 'hunt', boss.car.hp);
}
slow('bots', () => { // 護盾只擋衝撞之後，比較兩種打法，以及只待在近處划不划算。限時二十五分鐘
  const play = (style: 'rush' | 'combo', near0 = false, limit = 1500) => { let min = 0, dead = 0, omen = 0, won = 0, ups = 0; for (let n = 41; n < 49; n++) { const r = bot(n, 0, style, limit, near0); min += r.t / 480; dead += r.s.deaths; omen += r.log.filter(x => x === 'omen').length; won += Number(r.s.phase === 'won'); ups += r.s.modules.size / 8; } return { 平均分鐘: +min.toFixed(1), 全毀: dead, 大巫師: omen, 過關: won, 平均升級: +ups.toFixed(1) }; };
  const rush = play('rush'), combo = play('combo'), camp = play('combo', true, 900); ok('往深處走才過得了關，只待在領地附近做不完', combo.過關 >= 6 && camp.過關 === 0, { 射擊加衝撞: rush, 接招加衝撞: combo, 只待在近處十五分鐘: camp });
});
{ // 被大巫師盯上時，領地藏不住；他離開後又安全了
  let stuck = 0, caught = 0, inside = 0, freed = 0, repaired = 0; for (let n = 0; n < 6; n++) {
    const s = new Sim(rng(n)); s.mages = []; Object.assign(s.car, { x: home.x, z: home.z, hp: 60 }); s.carry.fire = 1; const H = s.hunter; H.state = 'hunt'; H.hot = true; H.sense = 1; Object.assign(H, { x: home.x, z: home.z - 24 });
    let t = 0; for (; t < 120 && H.hot && s.phase === 'play'; t += 1 / 60) { s.car.hp = 60; s.car.x = home.x; s.car.z = home.z; const back = t > 6; if (back) { const side = H.state === 'hunt' && H.x > 0 && H.z > 0 ? -40 : 40; s.car.x = side; s.car.z = side; } s.step(1 / 60, { ...idle(0), crouch: back }); if (!back && s.safe) inside++; if (H.hot && s.docked) repaired++; }
    if (s.phase === 'dead') { caught++; s.respawn(); s.carry.fire = s.store.fire ? 0 : 1; } if (H.hot) stuck++; Object.assign(s.car, { x: home.x, z: home.z, v: 0, kx: 0, kz: 0 }); for (let k = 0; k < 90; k++) s.step(1 / 60, idle(0)); if (s.safe && s.docked && s.store.fire === 1) freed++;
  }
  const p = new Sim(rng(1)); p.mages = []; p.world.pickups = [{ kind: 'stone', x: home.x, z: home.z, taken: false, n: 2, lost: true }]; for (let k = 0; k < 120; k++) p.step(1 / 60, idle(0)); ok('掉在領地裡的材料，撿起來會自動入庫', p.load === 0 && p.store.stone === 2);
  ok('被大巫師盯上時領地不庇護、不能修車；他離開後恢復，不會一直堵在門口', !stuck && !inside && !repaired && freed === 6, { 一直沒走: stuck, 被打倒: caught, 恢復: freed });
}
{ // 材料不會卡死：中段和深處每次都補得齊五種和古符石；光靠近處湊不齊
  let short = 0, gated = 0, reach = 0; for (let n = 1; n <= 60; n++) { const s = new Sim(rng(n), n * 37), far = s.mages.filter(m => bandOf(m.home.x, m.home.z) > 0); if (!elements.every(el => far.some(m => m.el === el))) short++; if (far.filter(m => m.level > 1 && bandOf(m.home.x, m.home.z) === 2).length < 3) gated++; const w = s.world.toGate(home.x, home.z); if (w.steps.length && Math.hypot(w.steps[w.steps.length - 1].x - s.world.gate.x, w.steps[w.steps.length - 1].z - s.world.gate.z) < 6) reach++; }
  ok('六十片森林：回來的那批一定有五種材料，古符石一輪至少三份，燈籠都引得到石門', !short && !gated && reach === 60, { 缺元素: short, 古符石不夠: gated, 引得到: reach });
}
{ // 機槍只能射車頭前方；重力網和射回的火球不受限
  const shot = (aim: number) => { const s = new Sim(rng(1)); s.mages = []; s.world.obstacles = []; Object.assign(s.car, { x: 0, z: 0, yaw: 0 }); s.step(1 / 60, { ...idle(aim), fire: true }); const b = s.shots[0]; return yawTo(b.vx, b.vz); }, side = shot(1.6), front = shot(0.5);
  ok('準星在範圍內照準星射，超出就射向最近的邊界', Math.abs(wrap(side - Math.min(1.6, C.gun.arc))) < 0.05 && Math.abs(wrap(front - 0.5)) < 0.05, [side.toFixed(2), front.toFixed(2)]);
}
{ // 自動畫質：每一級假裝固定花多少毫秒，看最後停在哪一級
  const play = (cost: (level: number, t: number) => number, sec: number) => { const a = new Auto(3, 23); let t = 0, moves = 0; const at: number[] = []; while (t < sec * 1000) { const ms = cost(a.level, t); t += ms; if (a.push(ms) !== null) moves++; at.push(a.level); } return { level: a.level, moves, low: Math.min(...at) }; }, sync = (ms: number) => Math.ceil(ms / 16.7) * 16.7;
  const spike = play((_, t) => t % 3000 < 17 ? 300 : 16.7, 60), weak = play(l => sync([9, 14, 21, 30][l]), 60), locked = play(() => 33.4, 60), brief = play((l, t) => t < 15000 ? sync([12, 16, 28, 36][l]) : 16.7, 90);
  ok('自動畫質：偶爾停頓不降；顯示卡慢才降；降了沒用就還原；順了會升回來', spike.level === 3 && spike.moves === 0 && weak.low <= 1 && weak.moves < 14 && locked.level === 3 && locked.moves <= 4 && brief.low < 3 && brief.level === 3, { spike, weak, locked, brief });
}
/** 搖桿推到底，a 是和正上方差幾弧度，往左是正的 */
const tilt = (a: number, push = 1): Stick => ({ on: true, x: -Math.sin(a) * push, y: Math.cos(a) * push, yaw: a, push });
{ // 以螢幕為準：八個方向推過去，車最後都沿著那個方向走，車頭朝著或背著都算
  let worst = 0; for (let k = 0; k < 8; k++) { const s = new Sim(rng(1)), h = hand(), yaw = wrap(k * Math.PI / 4); s.mages = []; s.world.obstacles = []; Object.assign(s.car, { x: 0, z: 0, yaw: 0 }); for (let t = 0; t < 2.5; t += 1 / 60) s.step(1 / 60, { ...idle(0), ...steer(s, { ...tilt(yaw), yaw }, h, 1 / 60) }); worst = Math.max(worst, Math.abs(wrap(yawTo(s.car.vx, s.car.vz) - yaw))); }
  ok('以螢幕為準：八個方向都往推的那邊開', worst < 0.1, +worst.toFixed(2));
}
{ // 看車頭：左右兩小塊原地旋轉，上下是前進後退
  const run = (f: (s: Sim, h: Hand) => Partial<Input>, sec = 1) => { const s = new Sim(rng(1)), h = hand(); s.mages = []; s.world.obstacles = []; Object.assign(s.car, { x: 0, z: 0, yaw: 0 }); for (let t = 0; t < sec; t += 1 / 60) s.step(1 / 60, { ...idle(0), ...f(s, h) }); return s.car; };
  const deg = Math.PI / 180, push = (a: number, p = 1) => run((_, h) => wheel(tilt(-a * deg, p), h)), right = push(90), left = push(-90), half = push(90, 0.5), key = (x: number, y: number) => run(() => wheelKeys(x, y)), a = key(-1, 0), d = key(1, 0), wd = key(1, 1), car = run(() => ({ x: 1, y: 1 })), sd = key(1, -1), old = run(() => ({ x: 1, y: -1 }));
  const still = (c: typeof a) => Math.hypot(c.x, c.z) < 0.05 && Math.abs(c.v) < 0.05;
  ok('看車頭的搖桿：推左右是原地旋轉，右邊順時針、左邊逆時針，推一半轉得慢', [right, left, half].every(still) && right.yaw < -1.2 && left.yaw > 1.2 && half.yaw < -0.5 && half.yaw > right.yaw + 0.4, { 右: +right.yaw.toFixed(2), 左: +left.yaw.toFixed(2), 一半: +half.yaw.toFixed(2) });
  ok('看車頭的搖桿：上面前進、下面後退，分界和畫面上的藍色區一樣', [0, 40, 73, -73].every(x => push(x).v > 5) && [180, 140, 107, -107].every(x => push(x).v < -3) && [77, 103, -77, -103].every(x => still(push(x))) && Math.abs(ZONE.car[0]! - 75 * deg) < 1e-6);
  ok('看車頭的鍵盤：只按 A、D 原地轉，加上 W、S 和原本一樣', still(a) && still(d) && a.yaw > 1.2 && d.yaw < -1.2 && wd.yaw === car.yaw && wd.x === car.x && sd.yaw === old.yaw && sd.z === old.z);
  const cloak = (spin: number) => { const s = new Sim(rng(1)); s.mages = []; s.world.obstacles = []; Object.assign(s.car, { x: 0, z: 0 }); for (let t = 0; t < 4; t += 1 / 60) s.step(1 / 60, { ...idle(0), crouch: true, spin }); return s.car.disguise; };
  ok('原地旋轉時，迷彩展不開', cloak(0) === 1 && cloak(1) === 0);
}
{ // 以螢幕方向為準：往車尾那半邊拉一律倒車；往旁邊推再往下，才會掉頭
  const drive = (yaw: number, steps: [number, number, number][]) => { const s = new Sim(rng(1)), h = hand(); s.mages = []; s.world.obstacles = []; Object.assign(s.car, { x: 0, z: 0, yaw }); let flips = 0, sign = 0; for (const [x, y, sec] of steps) for (let t = 0; t < sec; t += 1 / 60) { s.step(1 / 60, { ...idle(0), ...steer(s, keyStick(x, y, 0), h, 1 / 60) }); const g = Math.sign(Math.round(s.car.v)); if (g && g !== sign) { flips++; sign = g; } } return { yaw: s.car.yaw, x: s.car.x, z: s.car.z, v: s.car.v, flips }; };
  const down = drive(0, [[0, -1, 4]]), slant = drive(0, [[1, -1, 3]]), up = drive(Math.PI, [[0, 1, 3]]), skew = [-0.9, -0.5, 0.5, 0.9].map(y => drive(y, [[0, -1, 3]])), turn = drive(0, [[1, 0, 1.5], [0, -1, 2]]);
  ok('以螢幕為準：沒有敵人時往後拉也是倒車、不掉頭；先往旁邊再往下才會掉頭', Math.abs(down.yaw) < 0.1 && down.z > 12 && slant.v < -4 && slant.x > 4 && up.v < -4 && up.z < -8 && skew.every(d => d.v < -4 && d.z > 8 && d.flips === 1) && Math.abs(turn.yaw) > 2.8 && turn.v > 5, { down, slant, turn });
}
{ // 接招的回報
  const out: Record<string, number> = {}; let all = true;
  for (const el of ['fire', 'water', 'stone', 'wind', 'bolt'] as Element[]) { const { s, m } = duel(el); s.car.energy = 0; let gain = 0; for (let t = 0; t < 12 && !gain; t += 1 / 60) { const i = idle(yawTo(m.x - s.car.x, m.z - s.car.z)), o = s.orbAim(); i.net = near(s, 'fire', 9) || near(s, 'water', 9) || s.shots.some(x => x.kind === 'stone' && s.stoneCue(x) <= 0) || near(s, 'wind', 7) || !!s.gust || (el === 'bolt' && m.cast > 1.2) || (!!o && s.orb!.turned < 3); s.events = []; s.step(1 / 60, i); if (s.events.some(e => e.t === 'counter')) { gain = Math.round(s.car.energy); all &&= s.car.charged > 0; } } out[el] = gain; all &&= gain >= C.counter.energy[el]; }
  ok('五種魔法接招成功都會補能量、讓衝撞充能', all, out);
  const { s, m } = duel('fire'); m.rest = 99; s.car.charged = 5; Object.assign(s.car, { z: 7, yaw: 0 }); for (let t = 0; t < 0.6; t += 1 / 60) s.step(1 / 60, { ...idle(0), y: 1, dash: t === 0 }); ok('充能衝撞更痛、自己不受損，用一次就沒了', m.hp === 100 - C.counter.damage && s.car.hp === 100 && s.car.charged === 0, { 魔法師: m.hp, 車: s.car.hp });
  const idleCar = duel('fire'); idleCar.m.rest = 99; idleCar.s.car.charged = C.counter.time; run(idleCar.s, C.counter.time + 0.1, () => {}); ok('充能沒用掉會消失', idleCar.s.car.charged === 0);
}
{ // 身上帶著的材料
  const go = (n: number, f: (i: Input) => void, sec: number) => { const s = new Sim(rng(4)); s.mages = []; s.world.pickups = []; s.world.obstacles = []; s.carry.fire = n; Object.assign(s.car, { x: 0, z: 60 }); for (let t = 0; t < sec; t += 1 / 60) { const i = idle(0); f(i); s.step(1 / 60, i); } return s; };
  const fast = go(3, i => { i.y = 1; i.x = 0.4; }, 8), clean = go(0, i => { i.y = 1; i.x = 0.4; }, 8), slow = go(3, i => { i.y = 1; i.crouch = true; }, 8), all = go(10, i => { i.crouch = true; }, 1.6), full = go(8, i => { i.y = 1; i.x = 0.4; }, 8);
  ok('帶著材料開快會累積動靜，越多越快；壓低慢行不會', full.hunter.stir > fast.hunter.stir * 2 && fast.hunter.stir > 3 && clean.hunter.stir === 0 && slow.hunter.stir === 0, { 三份開快八秒: Math.round(fast.hunter.stir), 八份: Math.round(full.hunter.stir) });
  const cool = (hide: boolean) => { const s = go(0, () => {}, 0); s.hunter.add(99.9); let t = 0; for (; t < 200 && s.hunter.stir > 0; t += 1 / 60) s.step(1 / 60, { ...idle(0), crouch: hide }); return Math.round(t); }; ok('滿格的動靜，平常約 75 秒、開迷彩約 30 秒降完', Math.abs(cool(false) - 75) < 5 && Math.abs(cool(true) - 31) < 4, [cool(false), cool(true)]);
  const s = go(0, i => { i.crouch = true; }, 1.6); ok('帶著材料，迷彩比較容易被認出來', all.hunter.sight() > s.hunter.sight() + 2, [s.hunter.sight(), all.hunter.sight()]);
}
/** 有耐心的玩家：從背後慢慢靠近，每次出手前先躲著等動靜降下來。沒有一擊得手就照一般方式打完 */
function patient(seed: number) {
  const s = new Sim(rng(seed), seed * 131), H0 = RADIUS + 4, W = H0 * 2, dist = new Int16Array(W * W), at = (x: number, z: number) => (Math.round(z) + H0) * W + Math.round(x) + H0, free = new Uint8Array(W * W); const duelMem = { back: 0 }; let t = 0, omen = 0, key = '', back = 0, stuck = 0, top = 0;
  for (let z = 1 - H0; z < H0 - 1; z++) for (let x = 1 - H0; x < H0 - 1; x++) free[at(x, z)] = Number(s.world.obstacles.every(o => o.kind === 'low' || o.kind === 'log' || Math.hypot(o.x - x, o.z - z) > o.r + C.car.radius));
  for (; t < 3000 && s.phase !== 'won'; t += 1 / 60) {
    if (s.phase === 'dead') s.respawn(); const c = s.car, H = s.hunter, goal = s.load >= 3 && !s.gateOpen ? { x: home.x, z: home.z, back: true } as ReturnType<typeof plan> : plan(s, s.car), m = goal.prey, gap = (m: { x: number; z: number }) => Math.hypot(m.x - c.x, m.z - c.z);
    const angry = s.mages.filter(m => (m.state === 'alert' || m.state === 'stun') && gap(m) < 30 && s.sees(m)).sort((a, b) => gap(a) - gap(b))[0], i = idle(c.aim); let to: { x: number; z: number } | null = null;
    if (angry) { i.aim = yawTo(angry.x - c.x, angry.z - c.z); const o = s.orbAim(); i.net = near(s, 'fire', 9) || near(s, 'water', 9) || s.shots.some(x => x.kind === 'stone' && s.stoneCue(x) <= 0) || near(s, 'wind', 7) || !!s.gust || (angry.el === 'bolt' && angry.cast > 1.2) || (!!o && !(o.grade === 'perfect' && s.orb!.turned > 3)); i.fire = !i.net && !s.orb && (H.stir < 65 || angry.state === 'stun'); if (c.charged > 0 && !i.net && (angry.shield || (H.stir < 60 && angry.hp > 30))) back = ramAt(s, i, angry, back); else { i.y = Math.sin(t * 1.3); i.x = Math.max(-1, Math.min(1, -wrap(i.aim - c.yaw) * 3)) * (c.v < 0 ? -1 : 1); } if (!s.inArc(i.aim)) i.fire = false; } // 太吵了就停火，只用右鍵接招反擊
    else if (H.state === 'omen' || H.state === 'hunt') { to = { x: home.x, z: home.z }; i.dash = H.state === 'hunt' && c.thrust >= 1; } // 往領地逃
    else if (s.mages.some(o => o.state === 'patrol' && o.sense > 0.3 && gap(o) > 7)) i.crouch = true; // 快被看到了，先停住開迷彩
    else if (H.stir > 3 || c.energy < C.energy.trickleCap - 1) i.crouch = true; // 躲著等
    else if (!m) { to = goal; i.crouch = s.mages.some(m => m.state !== 'dead' && gap(m) < 34); }
    else if (m) { const d = gap(m), behind = Math.abs(wrap(yawTo(c.x - m.x, c.z - m.z) - m.yaw)) > C.stealth.back; i.crouch = d < 36; i.aim = yawTo(m.x - c.x, m.z - c.z); if (d < 14 && behind && s.sees(m) && s.inArc(i.aim)) i.fire = true; else to = { x: Math.round((m.x - dirX(m.yaw) * 10) / 2) * 2, z: Math.round((m.z - dirZ(m.yaw) * 10) / 2) * 2 }; }
    if (goal.back && s.safe && !s.docked) to = null; // 開進領地就停下來
    if (to) {
      const k = `${Math.round(to.x)},${Math.round(to.z)}`; if (k !== key) { key = k; dist.fill(9999); const q: number[] = []; for (let r = 0; r < 12 && !q.length; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const x = to.x + a, z = to.z + b; if (Math.hypot(x, z) < RADIUS - 2 && free[at(x, z)]) { dist[at(x, z)] = 0; q.push(at(x, z)); } } for (let n = 0; n < q.length; n++) for (const d of [1, -1, W, -W]) { const j = q[n] + d; if (free[j] && dist[j] === 9999) { dist[j] = dist[q[n]] + 1; q.push(j); } } }
      let bx = 0, bz = 0, best = 1e9; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) { const v = dist[at(c.x + a, c.z + b)] + Math.hypot(a, b) * 0.1; if ((a || b) && v < best) { best = v; bx = a; bz = b; } }
      const off = wrap(yawTo(bx, bz) - c.yaw); if (back > 0) { back -= 1 / 60; i.y = -1; i.x = off > 0 ? 1 : -1; } else { i.y = Math.abs(off) > 1.2 ? 0.45 : 0.8; i.x = Math.max(-1, Math.min(1, -off * 2)); stuck = Math.abs(c.v) < 0.6 ? stuck + 1 / 60 : 0; if (stuck > 0.9) { back = 0.9; stuck = 0; } }
    }
    if (s.modules.has('core') && H.here) { const n = idle(0); duelist(s, n, t, duelMem); Object.assign(i, n); }
    s.step(1 / 60, i); omen += s.events.filter(e => e.t === 'omen').length; if (H.state === 'away') top = Math.max(top, H.stir); s.events = [];
  }
  return { won: s.phase === 'won', omen, 分鐘: +(t / 60).toFixed(1), 最高動靜: Math.round(top), 偷襲: s.stats.sneak, 打倒: s.stats.kill, 全毀: s.deaths };
}
/** 第二章的自動玩家。rush：直接衝進去，被發現也拆到完。sneak：壓低繞側門，沒人看著才拆，快被看到就停手，一個都不打。blind：走一樣的路，但不看時機，到了就一直拆。回傳這一趟的結果 */
{ // 第二章：村莊地圖和偷藍圖
  const flaws = Array.from({ length: 24 }, (_, k) => villageFlaws(makeVillage(k + 1))).flat(); ok('二十四座村莊都走得通、領地和箱子旁邊沒被擋住', flaws.length === 0, flaws.slice(0, 3));
  { const all = Array.from({ length: 24 }, (_, k) => makeVillage(k + 1)), small = all.filter(w => w.size === 1), big = all.filter(w => w.size === 2), shapes = new Set(all.flatMap(w => w.houses.map(h => h.shape))); ok('小村莊一座塔、大村莊兩座塔，大的房子比較多，形狀和排法每座不一樣', small.length > 5 && big.length > 5 && small.every(w => w.lamps.length === 1) && big.every(w => w.lamps.length === 2) && big[0].houses.length > small[0].houses.length && shapes.size === 7 && new Set(all.map(w => w.houses.map(h => h.shape).join())).size === 24, { 小: small.length, 大: big.length }); }
  const raid = (guard = false) => { const s = new Sim(rng(4), 4, village), J = s.heist!; if (!guard) s.mages = []; Object.assign(s.car, { x: J.spot.x, z: J.spot.z - 4, v: 0 }); const run = (sec: number, i: Partial<Input> = {}) => { const seen: string[] = []; for (let t = 0; t < sec; t += 1 / 60) { s.step(1 / 60, { ...idle(0), ...i }); seen.push(...s.events.map(e => e.t)); s.events = []; } return seen; }; return { s, J, run }; };
  { const { s } = raid(true); ok('第二章開局：四條分支的前兩級都裝好，跳躍腿要用偷的', village.gear.length === 8 && village.gear.every(u => s.modules.has(u)) && !s.modules.has('jump')); }
  { const { J, run } = raid(); run(2.5); const first = J.loud; run(2); const a = J.done, loud = J.loud; run(3, { crouch: true }); const b = J.done, calm = J.loud; run(4); ok('停在箱子旁就會拆，前三秒很小聲、之後越拆越大聲，壓低就停手，進度留著', a > 0.2 && first === C.heist.quiet && b === a && loud > C.heist.quiet && calm < loud && J.state === 'car', { a, b, loud, calm }); }
  { const { s, J, run } = raid(true); const m = s.mages[0]!; Object.assign(m, { x: J.x + 10, z: J.z, state: 'alert' }); ok('有人在打你，箱子就鎖住', J.locked); s.mages = []; run(0.1); ok('沒人打你了，箱子就能拆', !J.locked && J.working); }
  { const { s, J, run } = raid(); const ev = run(7.3), quiet = !J.bell; ev.push(...run(C.heist.notice)); ok('得手後過一陣子一定會敲鐘，大巫師跟著來', quiet && ev.includes('stolen') && ev.includes('bell') && s.hunter.state !== 'away' && J.heat > 0);
    Object.assign(s.car, { x: home.x, z: home.z, v: 0 }); s.hunter.state = 'away'; J.heat = 5; run(1); const early = J.state; J.heat = 0; s.hunter.state = 'away'; s.hunter.hot = false; run(2); ok('封印還亮著回領地不算數，熄了才裝上跳躍腿', early === 'car' && (J.state as string) === 'home' && s.modules.has('jump')); }
  { const { s, J, run } = raid(); run(8); s.hurt(999); const at = { x: J.x, z: J.z }, fell = J.state; s.respawn(); s.mages = []; Object.assign(s.car, { x: at.x, z: at.z, v: 0 }); run(0.2); ok('車壞掉時箱子掉在路上，回去就撿得回來', fell === 'dropped' && (J.state as string) === 'car' && J.bell, { fell, 現在: J.state }); }
  { const make = (guard = false) => { const s = new Sim(rng(4), 4, village), L = s.lamp!; if (!guard) s.mages = []; s.car.v = 0; return { s, L }; }, still = (s: Sim, sec: number, i: Partial<Input> = {}) => { const e: string[] = []; for (let t = 0; t < sec; t += 1 / 60) { s.car.hp = 100; s.step(1 / 60, { ...idle(0), ...i }); e.push(...s.events.map(x => x.t)); s.events = []; } return e; };
    const { s, L } = make(); Object.assign(s.car, { x: 60, z: 90 }); const seen: string[] = []; let dark = 0, n = 0; for (let t = 0; t < 90; t += 1 / 60) { s.step(1 / 60, idle(0)); s.events = []; if (t > 5 && Math.abs(L.spot.x + 2) < 0.2 && Math.abs(L.spot.z + 4) < 0.2) { const k = t.toFixed(0); if (seen.at(-1) !== k) seen.push(k); } n++; if (L.reach(L.spot.x, L.spot.z) < 1) dark++; } ok('塔上的燈照固定路線掃，大部分時間照得到地面，也會被房子擋住', seen.length >= 2 && dark / n < 0.45 && dark > 0, { 幾秒經過箱子: seen, 被擋住: +(dark / n).toFixed(2) });
    const wait = (up: Partial<Input>, x: number, z: number) => { const { s, L } = make(); Object.assign(s.car, { x, z }); still(s, 45, up); return L.times; }, flip = s.world.prize!.x < 0 ? 1 : -1;
    ok('停在路中間會被燈照到，開迷彩也藏不住；躲在斷牆後面就照不到', wait({}, 0, 29) > 0 && wait({ crouch: true }, 0, 29) > 0 && wait({}, 3.4 * flip, -7) === 0 && wait({ crouch: true }, 3.4 * flip, -7) === 0 && wait({ crouch: true }, 8 * flip, -1.6) === 0, [wait({}, 0, 29), wait({ crouch: true }, 0, 29), wait({}, 3.4 * flip, -7), wait({ crouch: true }, 8 * flip, -1.6)]);
    { const { s, L } = make(true); s.mages.forEach((m, i) => { Object.assign(m, { x: -20 + i * 6, z: 90, yaw: Math.PI }); m.home = { ...m.home, x: m.x, z: m.z, route: undefined } as Mage['home']; }); Object.assign(s.car, { x: 0, z: 47 }); L.spot = { x: 0, z: 51 }; const out = () => s.mages.filter(m => m.state === 'search').length, e = still(s, 0.4); const early = out() + L.times; e.push(...still(s, 1.5)); const one = out(); Object.assign(s.car, { x: 46, z: 47 }); still(s, 2.6); const two = out(); still(s, 8); const most = out(); ok('被照滿 0.6 秒才算看到，看守一個一個過來，不會全部衝來', early === 0 && e.includes('lit') && one === 1 && two === 2 && most === C.lamp.calls && s.mages.every(m => m.state !== 'alert'), { early, one, two, most }); }
    { const { s, L } = make(); Object.assign(s.car, { x: 0, z: 47 }); L.spot = { x: 0, z: 47 }; still(s, 0.4); Object.assign(s.car, { x: 12, z: 47 }); still(s, 3); ok('只被掃過一下、馬上離開就沒事', L.times === 0 && L.lit === 0); }
    ok('第一章沒有塔上的燈', new Sim(rng(1), 1).lamp === null); }
  { // 潛行走得通：箱子旁會有沒人看的空檔，也能用聲音或塔燈把看守引開
    const gaps = [3, 4, 5, 6].map(n => { const s = new Sim(rng(n), n, village), p = s.world.prize!; Object.assign(s.car, { x: 60, z: 88 }); let run = 0, best = 0, clear = 0; for (let t = 0; t < 180; t += 1 / 60) { s.step(1 / 60, idle(0)); s.events = []; const seen = s.mages.some(m => Math.hypot(m.x - p.x, m.z - p.z) < C.stealth.sight && Math.abs(wrap(yawTo(p.x - m.x, p.z - m.z) - m.yaw)) < C.stealth.halfAngle && s.blockAt(m.x, m.z, p.x, p.z, false) === 1); run = seen ? 0 : run + 1 / 60; best = Math.max(best, run); if (!seen) clear += 1 / 60; } return { 最長空檔: Math.round(best), 沒人看: +(clear / 180).toFixed(2) }; });
    ok('箱子旁有夠長的空檔，但不是隨時都空著', gaps.every(g => g.最長空檔 >= 7 && g.最長空檔 < 30 && g.沒人看 > 0.25 && g.沒人看 < 0.8), gaps);
    const lure = (how: 'gun' | 'lamp') => { const s = new Sim(rng(4), 4, village), w = s.mages.find(m => m.el === 'wind')!, post = { x: 0, z: 7 }; s.mages = s.mages.filter(m => m === w || m.el === 'bolt'); const run = (sec: number, i: Partial<Input> = {}) => { let off = 0; for (let t = 0; t < sec; t += 1 / 60) { s.step(1 / 60, { ...idle(0), ...i }); s.events = []; if (Math.hypot(w.x - post.x, w.z - post.z) > 12) off += 1 / 60; } return off; };
      Object.assign(s.car, { x: -21, z: 10.5, v: 0, yaw: Math.PI / 2 }); if (how === 'gun') run(0.5, { fire: true, aim: Math.PI / 2 }); else { s.lamp!.spot = { x: -21, z: 10.5 }; s.lamp!.lit = 0.95; run(0.3); } Object.assign(s.car, { x: 60, z: 88 }); const off = run(60); return { 離崗: Math.round(off), 回來: Math.hypot(w.x - post.x, w.z - post.z) <= 12 }; };
    const gun = lure('gun'), lamp = lure('lamp'); ok('在別處開槍，或故意被塔燈照到，大門的哨兵會離開崗位去找，之後才回來', [gun, lamp].every(r => r.離崗 >= 12 && r.回來), { gun, lamp });
  }
  { // 鐘響後，村裡的人從房子裡跑出來。看守先清光也一樣
    const out = (move: boolean) => { const { s, J, run } = raid(); run(7.1); const near: number[] = [], when: number[] = []; let bell = 0, foes = 0, hurt = 0, hp = s.car.hp; for (let t = 0; t < 24; t += 1 / 60) { if (move) { s.car.x = 46; s.car.z = Math.min(66, -4 + t * 9); } if (s.phase === 'dead') break; s.step(1 / 60, idle(0)); hurt += Math.max(0, hp - s.car.hp); hp = s.car.hp; if (J.bell && !bell) bell = t || 0.01; for (const e of s.events) if (e.t === 'rouse') { when.push(+(t - bell).toFixed(1)); near.push(Math.hypot(e.x - s.car.x, e.z - s.car.z)); } s.events = []; foes = Math.max(foes, s.mages.filter(m => m.mob && m.state === 'alert').length); } return { s, J, 人數: when.length, 第幾秒: when, 最近: Math.round(Math.min(...near)), 圍上來: foes, 受傷: Math.round(hurt) }; };
    const stay = out(false), go = out(true), show = (r: typeof stay) => ({ 人數: r.人數, 第幾秒: r.第幾秒.join(' '), 最近: r.最近, 圍上來: r.圍上來, 受傷: r.受傷 });
    ok('看守清光了，鐘響後還是有人從房子裡分批跑出來，不會開在車旁邊；留在原地會被圍住', stay.人數 >= 6 && stay.最近 >= C.rouse.near && stay.圍上來 >= 3 && stay.受傷 > 50 && go.最近 >= C.rouse.near, { 留著: show(stay), 馬上走: show(go) });
{ const { s, J, run } = raid(); run(10.5); const n = s.mages.filter(m => m.mob).length; J.heat = 0; s.hunter.dismiss(); Object.assign(s.car, { x: 60, z: 95, hp: 100 }); s.phase = 'play'; s.mages.forEach(m => { m.state = 'search'; }); run(0.1); const left = s.mages.filter(m => m.mob && Math.hypot(m.x - s.car.x, m.z - s.car.z) > C.rouse.gone).length; ok('封印熄了、你走遠了，跑出來的人就回家', n >= 6 && left === 0, { n, left }); }
  }
  ok('第一章沒有偷東西的規則', new Sim(rng(1), 1).heist === null);
}
function burglar(seed: number, style: 'rush' | 'sneak' | 'blind', limit = 420) {
  const s = new Sim(rng(seed + 50), seed, village), J = s.heist!, side = seed % 2 ? 1 : -1, H0 = RADIUS + 4, W = H0 * 2, dist = new Int16Array(W * W), at = (x: number, z: number) => (Math.round(z) + H0) * W + Math.round(x) + H0, free = new Uint8Array(W * W); let t = 0, key = '', back = 0, stuck = 0, leg = 0, took = 0, bell = 0, got = 0, seen = 0, first = 0, stops = 0, spots = { x: 0, z: 0 }, pick = 0, flee = 0, duck = 0; const who: string[] = [];
  for (let z = 1 - H0; z < H0 - 1; z++) for (let x = 1 - H0; x < H0 - 1; x++) free[at(x, z)] = Number(s.world.obstacles.every(o => !solid(o) || Math.hypot(o.x - x, o.z - z) > o.r + C.car.radius + 0.2));
  const way = [{ x: 46 * side, z: 66 }, { x: 46 * side, z: 10 }, ...(side > 0 ? [{ x: 24, z: -6.5 }, { x: 13, z: -7.5 }] : [{ x: -24, z: -6.5 }, { x: -13, z: -7.5 }]), { x: 2 * side, z: -8 }], run = [[46, 47], [46, 10], [-46, 47], [-46, 10], [0, 29], [0, 66], [30, -20], [-30, -20]].map(([x, z]) => ({ x, z }));
  for (; t < limit && J.state !== 'home'; t += 1 / 60) {
    if (s.phase === 'dead') { s.respawn(); leg = 0; } const c = s.car, H = s.hunter, i = idle(c.aim), gap = (m: { x: number; z: number }) => Math.hypot(m.x - c.x, m.z - c.z); let to: { x: number; z: number } | null = null;
    const angry = s.mages.filter(m => m.state === 'alert' && gap(m) < 30 && s.sees(m)).sort((a, b) => gap(a) - gap(b))[0], o = s.orbAim(); if (angry) i.aim = yawTo(angry.x - c.x, angry.z - c.z); i.net = near(s, 'fire', 9) || near(s, 'water', 9) || s.shots.some(x => x.kind === 'stone' && s.stoneCue(x) <= 0) || near(s, 'wind', 7) || !!s.gust || (!!angry && angry.el === 'bolt' && angry.cast > 1.2) || (!!o && !(o.grade === 'perfect' && s.orb!.turned > 3));
    const watch = style !== 'blind' && s.mages.some(m => (m.state === 'patrol' || m.state === 'search') && (m.sense > 0.15 || (gap(m) < 25 && s.sees(m) && Math.abs(wrap(yawTo(c.x - m.x, c.z - m.z) - m.yaw)) < 1.15)));
    if (J.state === 'set') {
      if (J.near && !J.working && Math.abs(c.v) > 1) i.y = 0;
      if (style === 'rush') { to = J.near ? null : J.spot; if (angry) { i.fire = s.inArc(i.aim) && !i.net; to = gap(angry) > 14 ? angry : null; i.x = Math.max(-1, Math.min(1, -wrap(i.aim - c.yaw) * 2)); i.y = to ? 0 : -0.6; if (to && gap(angry) < 24 && s.inArc(i.aim)) to = null; } }
      else if (H.state !== 'away') to = null, i.crouch = true;
      else { while (leg < way.length && gap(way[leg]) < 4) leg++; const quiet = J.strain < (J.working ? 3 : 0.3) || J.done > 0.7; if (J.near) i.crouch = watch || (style === 'sneak' && !quiet); else { to = leg < way.length ? way[leg] : J.spot; i.crouch = leg > 1 || s.mages.some(m => m.state !== 'dead' && gap(m) < 34); if (watch) to = null;
        // 看時機：院子的看守出去了才從外圍靠近，哨兵走回門外才進院子
        const inYard = (m: { x: number; z: number }) => Math.abs(m.x) < 19 && m.z < 7 && m.z > -19, bolt = s.mages.find(m => m.el === 'bolt')!, wind = s.mages.find(m => m.el === 'wind')!, off = Math.hypot(bolt.x - way[2].x, bolt.z - way[2].z) < 30; if (style === 'sneak' && !J.near && ((leg === 2 && gap(way[1]) < 5 && (inYard(bolt) || off)) || (leg === 3 && gap(way[2]) < 5 && (inYard(wind) || inYard(bolt))))) { to = null; i.crouch = true; } } }
      // 塔上的燈快掃過來了：在箱子旁就退到斷牆後面；還在路上就先停一下，已經照到就快走
      const L = [...s.lamps].sort((a, b) => gap(a.spot) - gap(b.spot))[0], beam = Math.hypot(L.spot.x - c.x, L.spot.z - c.z), shade = { x: -3.4 * side, z: -7 }; if (style === 'sneak' && gap(J.spot) < 12) { if (beam < 18 && L.reach(c.x, c.z, 1.6) === 1) duck = 3.5; if ((duck -= 1 / 60) > 0) { to = gap(shade) > 1 && !watch ? shade : null; i.crouch = true; } } else if (style === 'sneak' && L.on) { i.crouch = false; to ??= way[Math.min(leg, way.length - 1)]; } else if (style === 'sneak' && beam < 13 && beam > C.lamp.radius + 1) to = null;
      if (style !== 'rush' && s.mages.some(m => m.state === 'alert')) flee = 4; if (flee > 0) { flee -= 1 / 60; i.crouch = false; to = way[0]; leg = 0; }
    } else if (J.state === 'dropped') to = J; else if (J.bell && J.heat <= 0 && H.state !== 'hunt') to = home;
    else { if ((pick -= 1 / 60) <= 0 || gap(spots) < 5) { pick = 5; const foe = H.here ? H : J.spot; spots = run.filter(p => gap(p) > 12).sort((a, b) => Math.hypot(b.x - foe.x, b.z - foe.z) - gap(b) * 0.5 - Math.hypot(a.x - foe.x, a.z - foe.z) + gap(a) * 0.5)[0]; } to = spots; i.dash = H.state === 'hunt' && c.thrust >= 1 && gap(H) < 16; if (H.state === 'search' && J.heat <= 0) { to = null; i.crouch = true; } }
    if (to && s.inHome && to === home) to = null;
    if (to) {
      const k = `${Math.round(to.x)},${Math.round(to.z)}`; if (k !== key) { key = k; dist.fill(9999); const q: number[] = []; for (let r = 0; r < 12 && !q.length; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const x = to.x + a, z = to.z + b; if (Math.hypot(x, z) < RADIUS - 2 && free[at(x, z)]) { dist[at(x, z)] = 0; q.push(at(x, z)); } } for (let n = 0; n < q.length; n++) for (const d of [1, -1, W, -W]) { const j = q[n] + d; if (free[j] && dist[j] === 9999) { dist[j] = dist[q[n]] + 1; q.push(j); } } }
      let bx = 0, bz = 0, best = 1e9; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) { const v = dist[at(c.x + a, c.z + b)] + Math.hypot(a, b) * 0.1; if ((a || b) && v < best) { best = v; bx = a; bz = b; } }
      const off = wrap(yawTo(bx, bz) - c.yaw); if (back > 0) { back -= 1 / 60; i.y = -1; i.x = off > 0 ? 1 : -1; } else { i.y = Math.abs(off) > 1.2 ? 0.45 : 1; i.x = Math.max(-1, Math.min(1, -off * 2)); stuck = Math.abs(c.v) < 0.6 ? stuck + 1 / 60 : 0; if (stuck > 0.9) { back = 0.9; stuck = 0; } }
    }
    s.step(1 / 60, i); for (const e of s.events) { if (e.t === 'spot' && !took) { seen++; who.push(`${e.el} ${Math.round(s.car.x)},${Math.round(s.car.z)}${s.car.crouch ? ' 壓低' : ''}`); } if (e.t === 'work' && !first) first = t; if (e.t === 'workStop') stops++; if (e.t === 'stolen') took = t; if (e.t === 'bell' && !bell) bell = t; if (e.t === 'hunterSpot') got++; } s.events = [];
  }
  return { 到手: J.state === 'home', 秒: Math.round(t), 動手: Math.round(first), 拆下: Math.round(took), 敲鐘: Math.round(bell), 停手: stops, 得手前被發現: seen, 被盯上: got, 車壞: s.deaths, 大小: s.world.size, 被燈照到: s.lampTimes, 車體: Math.round(s.car.hp), 被追: Math.round(J.chased) };
}
slow('heist', () => { for (const k of ['rush', 'sneak', 'blind'] as const) { const all = [0, 1, 2, 3, 4, 5, 6, 7].map(n => burglar(n, k)); console.log(k); console.table(all); } });
slow('patient', () => { const all = [1, 2, 3, 4, 5, 6].map(patient), min = all.reduce((a, r) => a + r.分鐘, 0), rate = min / Math.max(1, all.reduce((a, r) => a + r.omen, 0)); ok('慢慢偷襲、常回領地，大巫師很少來：平均五分鐘以上才一次', all.filter(r => r.won).length >= 5 && rate > 5, { 過關: all.filter(r => r.won).length, 平均分鐘: +(min / 6).toFixed(1), 幾分鐘遇到一次: +rate.toFixed(1), 每場全毀: +(all.reduce((a, r) => a + r.全毀, 0) / 6).toFixed(1) }); });
slow('bots', () => { const met = [1, 2, 3, 4, 5, 6].map(n => { const { log } = bot(30 + n); return log.filter(x => x === 'omen').length; }); ok('一路硬打會遇到大巫師', met.every(n => n > 0), met); });
if (bad) throw new Error(`${bad} 項失敗`);
