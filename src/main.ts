/** 入口：鍵盤滑鼠變成 Input，交給 sim 計算，再請 view 畫、audio 發聲、介面顯示。 */
import { config as C, elementInfo, type Element } from './config';
import { core, CORE_BRANCHES, nodes, before, matColor, materialName, materials, matSign, node, tree, type Cost, type Material } from './tree';
import { Sim, dirX, dirZ, idle, type Ev, type Input } from './sim';
import { bandOf, ground, home, RADIUS, SEEDS } from './world';
import * as T from 'three';
import { style } from './style';
import { View } from './view';
import * as snd from './audio';
import { Auto, levels } from './quality';
import { Meter } from './meter';
import { Pad, hand, keyStick, steer, phrase, type Foe } from './touch';

const $ = <E extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as E;
interface Saved { paint?: number; zoom?: number; real?: boolean; muted?: boolean; seen?: Element[]; learned?: boolean; done?: Element[]; tips?: string[]; near?: number; push?: boolean; quality?: number; meter?: boolean }
const KEY = 'spider-forest-4'; const saved: Saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* 存不了就算了，照常玩 */ } };
const phone = matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0; style.lite = phone; // 一開始就決定畫質
const steps = levels(phone), top = phone ? 2 : 3; // 自動畫質最高到哪一級；手動可以選更高
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = (n: number) => '#' + n.toString(16).padStart(6, '0');

function boot() {
  // ---------- 觸控和滑鼠 ----------
  let touch = false, turned = false; const app = $('app'), say2 = (t: string) => touch ? phrase(t) : t;
  /** 手機直拿時把整個畫面轉 90 度，橫過來就能玩，不靠系統的自動旋轉。滑鼠操作時不轉 */
  const fit = () => { const w = innerWidth, h = innerHeight; turned = touch && h > w; app.classList.toggle('turned', turned); app.style.width = `${turned ? h : w}px`; app.style.height = `${turned ? w : h}px`; app.style.left = turned ? `${w}px` : '0'; };
  const local = (e: { clientX: number; clientY: number }) => turned ? { x: e.clientY, y: innerWidth - e.clientX } : { x: e.clientX, y: e.clientY };
  touch = phone; document.body.classList.toggle('touch', touch); fit();
  const canvas = $<HTMLCanvasElement>('stage'); const roll = () => Math.floor(Math.random() * SEEDS); let sim = new Sim(Math.random, roll()); const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }), views: { pixel?: View; real?: View } = {};
  const viewFor = (real: boolean) => { style.real = real; return views[real ? 'real' : 'pixel'] ??= new View(renderer, sim); }; let view = viewFor(saved.real ?? !phone);
  let zone = 0; // 上次提示過的區域：0 近處、1 中段、2 深處
  let mode: 'title' | 'play' | 'pause' | 'dead' | 'won' | 'shop' = 'title';
  const pad = new Pad($('pad'), local), h = hand(); let foe: Foe | null = null;
  const keys = new Set<string>(), mouse = { l: false, r: false }; let dash = false;

  // ---------- 塗裝、設定 ----------
  const paints = view.tex.liveries; const livery = (i: number) => { saved.paint = sim.paint = i % paints.length; view.car.livery(saved.paint); save(); document.querySelectorAll<HTMLElement>('[data-paint]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.paint) === saved.paint))); };
  for (const box of document.querySelectorAll('.paints')) paints.forEach((p, i) => { const b = document.createElement('button'); b.textContent = p.name; b.dataset.paint = String(i); b.addEventListener('click', () => livery(i)); box.append(b); });
  livery(saved.paint ?? 1);
  /** 像素版和寫實版切換：遊戲進度不變，只換一套畫面。第一次切換要花一點時間生成 */
  const setStyle = (real: boolean) => {
    if (view.real === real) return; $('load').textContent = real ? '正在生成寫實版' : '正在生成像素版'; $('load').hidden = false;
    setTimeout(() => { const old = view; view = viewFor(real); view.reset(sim); view.yaw = old.yaw; view.zoom = old.zoom; view.title = old.title; view.cursor = old.cursor; if (phone) { old.dispose(); delete views[real ? 'pixel' : 'real']; } refit(); view.car.livery(saved.paint ?? 1); saved.real = real; save(); styles(); $('load').hidden = true; }, 60);
  };
  const styles = () => document.querySelectorAll<HTMLElement>('[data-real]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.real === '1') === view.real))); document.querySelectorAll<HTMLElement>('[data-real]').forEach(b => b.addEventListener('click', () => setStyle(b.dataset.real === '1'))); styles();
  const zoom = $<HTMLInputElement>('zoom'), setZoom = (v: number) => { view.zoom = Math.max(34, Math.min(78, v)); zoom.value = String(view.zoom); saved[touch ? 'near' : 'zoom'] = view.zoom; save(); }; setZoom((touch ? saved.near : saved.zoom) ?? (touch ? 54 : 56)); zoom.addEventListener('input', () => setZoom(Number(zoom.value)));
  const setStick = (push: boolean) => { pad.wheel = !push; saved.push = push; save(); $('how-keys').textContent = push ? '往畫面上下左右開。往車尾那邊是倒車，車頭不掉頭；想掉頭就先往旁邊開' : '前進、煞車和倒車，A、D 是方向盤，車有在動才會轉'; $('how-stick').textContent = push ? '按住左半邊就有搖桿：往畫面哪邊推，車就往那邊開。往車尾那邊拉是倒車，車頭不掉頭；想掉頭就先往旁邊推。推一半是慢慢開，比較安靜' : '按住左半邊就有搖桿：上是前進，下是倒車，左右是方向盤，都以車頭為準。推一半是慢慢開，比較安靜'; document.querySelectorAll<HTMLElement>('[data-push]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.push === '1') === push))); }; document.querySelectorAll<HTMLElement>('[data-push]').forEach(b => b.addEventListener('click', () => setStick(b.dataset.push === '1'))); setStick(!!saved.push);
  // 畫質：quality 是 undefined 就自動，不然固定用玩家選的那一級
  let auto = new Auto(top, phone ? 30 : 23), changed = false; const now = () => saved.quality ?? auto.level, refit = () => { const q = steps[now()]; changed = true; view.quality(q); view.resize(Math.min(devicePixelRatio, q.scale)); };
  const setQuality = (n?: number) => { saved.quality = n; save(); if (n === undefined) auto = new Auto(top, phone ? 30 : 23); refit(); document.querySelectorAll<HTMLElement>('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === String(n ?? 'auto')))); }; document.querySelectorAll<HTMLElement>('[data-q]').forEach(b => b.addEventListener('click', () => setQuality(b.dataset.q === 'auto' ? undefined : Number(b.dataset.q)))); setQuality(saved.quality);
  const meter = new Meter($('meter')), setMeter = (v: boolean) => { meter.show(v); saved.meter = v; save(); $('meter-go').textContent = v ? '關掉效能顯示' : '打開效能顯示'; }; $('meter-go').addEventListener('click', () => setMeter(!meter.on)); setMeter(!!saved.meter);
  const setMute = (v: boolean) => { snd.mute(v); saved.muted = v; save(); $('mute').textContent = v ? '打開聲音' : '關掉聲音'; }; $('mute').addEventListener('click', () => setMute(!snd.muted)); setMute(!!saved.muted);

  const paintNote = ['在森林裡最不顯眼', '最顯眼，被看到的距離沒有減少', '有一點雜色，稍微不顯眼'];
  // ---------- 流程 ----------
  const show = (m: typeof mode) => { mode = m; view.title = m === 'title'; for (const id of ['title', 'pause', 'dead', 'won', 'shop']) $(id).hidden = id !== m; $('hud').hidden = $('tags').hidden = m !== 'play'; $('meter').hidden = m !== 'play' || !saved.meter; document.body.classList.toggle('playing', m === 'play'); if (m !== 'play') { keys.clear(); mouse.l = mouse.r = false; pad.reset(); } };
  const play = () => { snd.wake(); show('play'); canvas.focus(); };
  /** 開新的一局。種子一樣就是同一片森林；不一樣要花一點時間長景物，先把提示畫出來 */
  const begin = (seed: number, then: () => void) => {
    const fresh = seed !== sim.world.seed; if (fresh) { $('load').textContent = '正在長出森林'; $('load').hidden = false; }
    const go = () => { sim = new Sim(Math.random, seed); sim.paint = saved.paint ?? 1; view.reset(sim); zone = 0; label(); $('load').hidden = true; then(); }; if (fresh) setTimeout(go, 60); else go();
  };
  const seedBox = $<HTMLInputElement>('seed'), label = () => { const n = String(sim.world.seed).padStart(4, '0'); seedBox.value = n; document.querySelectorAll('.seed-now').forEach(e => { e.textContent = n; }); }; label();
  const typed = () => { const n = parseInt(seedBox.value, 10); return Number.isFinite(n) ? Math.abs(n) % SEEDS : sim.world.seed; }, stay = () => { show('title'); $('go').focus(); };
  $('seed-form').addEventListener('submit', e => { e.preventDefault(); begin(typed(), stay); }); $('reroll').addEventListener('click', () => begin(roll(), stay));
  $('go').addEventListener('click', () => { if (typed() === sim.world.seed) play(); else begin(typed(), play); }); $('resume').addEventListener('click', play); $('retry').addEventListener('click', () => { sim.respawn(); play(); });
  for (const id of ['again', 'reset']) $(id).addEventListener('click', () => begin(roll(), play)); for (const id of ['same', 'same2']) $(id).addEventListener('click', () => begin(sim.world.seed, play));

  // ---------- 領地的工作台 ----------
  const chip = (el: Material, n: number, lack = false) => { const d = document.createElement('span'); d.className = lack ? 'chip lack' : 'chip'; d.style.setProperty('--c', css(matColor(el))); const b = document.createElement('b'), t = document.createElement('i'); b.textContent = matSign(el); t.textContent = `${materialName[el]} ${n}`; d.append(b, t); return d; };
  const chips = (c: Cost) => materials.filter(el => c[el]).map(el => chip(el, c[el]!, sim.store[el] < c[el]!));
  const add = (to: HTMLElement, tag: string, text: string, cls = '') => { const e = document.createElement(tag); e.textContent = say2(text); e.className = cls; to.append(e); return e; };
  /** 畫出科技樹。按下去就做，做好的當場顯示新能力 */
  function workshop(note = '', fresh = '') {
    $('shop-store').replaceChildren(...materials.map(el => { const d = chip(el, sim.store[el]); d.classList.toggle('none', !sim.store[el]); return d; })); $('shop-note').textContent = say2(note); 
    const card = (n: typeof core) => {
      const st = sim.status(n.id), k = document.createElement('button'); k.className = `node ${st}${n.id === fresh ? ' fresh' : ''}`; k.disabled = st !== 'ok'; k.dataset.id = n.id; add(k, 'b', n.name); add(k, 'span', n.text); const foot = document.createElement('div');
      if (st === 'done') add(foot, 'em', '已裝上'); else { foot.append(...chips(n.cost)); add(foot, 'em', st === 'ok' ? '按下製作' : st === 'short' ? '材料不夠' : n === core ? `先把任兩條分支做到底（${sim.branches}／${CORE_BRANCHES}）` : `先做${before(n.id)!.name}`); } k.append(foot);
      k.addEventListener('click', () => { if (sim.build(n.id)) { const evs = sim.events; sim.events = []; view.play(evs, sim); snd.react(evs); workshop(`${n.name}裝好了。${n.text}`, n.id); ($('shop').querySelector<HTMLElement>('.ok') ?? $('leave')).focus(); } }); return k;
    };
    $('shop-tree').replaceChildren(...tree.map(b => { const col = document.createElement('section'); add(col, 'h3', b.name); add(col, 'p', b.note); col.append(...b.nodes.map(card)); return col; })); $('shop-core').replaceChildren(card(core));
  }
  /** 離開工作台。剛做好破咒核心的話，告訴玩家接下來去哪 */
  let told = false; const leave = () => { play(); if (sim.modules.has('core') && !sim.gateOpen) { if (!told) say('大巫師守在石門前', '跟著地上的紅色燈籠走，小地圖上的紅色拱門就是石門', 9000); told = true; } else told = false; };
  let brought = '';
  const openShop = () => { show('shop'); workshop(brought); brought = ''; ($('shop').querySelector<HTMLElement>('.ok') ?? $('leave')).focus(); }; $('leave').addEventListener('click', leave);
  addEventListener('keydown', e => { if (mode === 'shop' && !e.repeat && (e.code === 'Escape' || e.code === 'KeyE')) { e.preventDefault(); e.stopImmediatePropagation(); leave(); } });
  addEventListener('blur', () => { if (mode === 'play') show('pause'); }); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') show('pause'); });

  // ---------- 輸入 ----------
  const used = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyE', 'KeyT', 'KeyG', 'KeyZ', 'KeyC', 'KeyP', 'Escape'];
  const bench = () => { if (sim.safe) return openShop(); if (sim.inHome) say('大巫師還盯著你', '先甩掉他，等他離開，才能整理裝備'); else say('回到領地才能整理裝備', '小地圖上的屋子就是領地'); };
  /** 用手指碰就換成手機介面，用滑鼠或鍵盤就換回來。平板接鍵盤也能玩 */
  const hands = (on: boolean) => { if (touch === on) return; touch = on; document.body.classList.toggle('touch', on); pad.reset(); fit(); setZoom((on ? saved.near : saved.zoom) ?? (on ? 54 : 56)); gearKey = ''; refit(); };
  addEventListener('pointerdown', e => { hands(e.pointerType === 'touch'); }, true); addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) hands(false); });
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') snd.wake(); }, true); // iPhone 要手指碰過才肯出聲，來電後也要重新叫醒
  $('t-pause').addEventListener('click', () => show('pause')); $('t-shop').addEventListener('click', bench);
  // 不讓瀏覽器縮放、捲動、跳出長按選單
  for (const t of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(t, e => e.preventDefault(), { passive: false });
  document.addEventListener('contextmenu', e => { if (touch) e.preventDefault(); });
  document.addEventListener('touchmove', e => { if (turned || mode === 'play' || !(e.target as HTMLElement).closest?.('.sheet')) if ((e.target as HTMLInputElement).type !== 'range' || turned) e.preventDefault(); }, { passive: false });
  // 畫面轉過來時，瀏覽器的捲動方向不可靠，自己捲
  { let pane: HTMLElement | null = null, from = 0, top = 0; addEventListener('pointerdown', e => { pane = turned ? (e.target as HTMLElement).closest('.sheet') : null; if (pane) { from = local(e).y; top = pane.scrollTop; } }); addEventListener('pointermove', e => { if (pane) pane.scrollTop = top + from - local(e).y; }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { pane = null; }); }
  // 滑桿也一樣：畫面轉過來時，左右拖要自己換算
  zoom.addEventListener('pointerdown', e => { if (!turned) return; e.preventDefault(); const box = zoom.getBoundingClientRect(), go = (q: PointerEvent) => setZoom(34 + (q.clientY - box.top) / box.height * 44), end = () => { removeEventListener('pointermove', go); removeEventListener('pointerup', end); }; go(e); addEventListener('pointermove', go); addEventListener('pointerup', end); });
  addEventListener('keydown', e => {
    if (used.includes(e.code) && mode === 'play') hands(false);
    if (e.metaKey || e.ctrlKey || mode !== 'play' || !used.includes(e.code)) return; e.preventDefault(); if (e.repeat) return; keys.add(e.code);
    if (e.code === 'Space') dash = true; if (e.code === 'KeyE') bench(); if (mode !== 'play') return;
    if (e.code === 'KeyG') setStyle(!view.real);
    if (e.code === 'KeyT') { livery((saved.paint ?? 1) + 1); say(`塗裝：${paints[saved.paint!].name}`, paintNote[saved.paint!]); } if (e.code === 'KeyP' || e.code === 'Escape') show('pause');
  });
  addEventListener('keyup', e => keys.delete(e.code));
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('mousedown', e => { if (mode !== 'play' || touch) return; if (e.button === 0) mouse.l = true; if (e.button === 2) mouse.r = true; });
  addEventListener('mouseup', e => { if (e.button === 0) mouse.l = false; if (e.button === 2) mouse.r = false; });
  addEventListener('mousemove', e => { view.cursor.x = e.clientX; view.cursor.y = e.clientY; });
  canvas.addEventListener('wheel', e => { if (mode === 'play') { e.preventDefault(); setZoom(view.zoom + Math.sign(e.deltaY) * 3); } }, { passive: false });
  function input(dt: number): Input {
    view.touch = touch;
    if (touch) { const i = pad.read(sim, h, view.yaw, dt); foe = i.foe; view.lookAt(sim, i.aim, foe); return i; }
    const k = (...c: string[]) => c.some(x => keys.has(x)) ? 1 : 0;
    view.yaw += (k('KeyZ') - k('KeyC')) * 1.6 * dt; // Z、C 轉動鏡頭
    const kx = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), ky = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown');
    const i: Input = { ...idle(view.point(sim)), ...(saved.push ? steer(sim, keyStick(kx, ky, view.yaw), h, dt) : { x: kx, y: ky }), fire: mouse.l, net: mouse.r, crouch: !!k('ShiftLeft', 'ShiftRight'), dash }; dash = false; return i;
  }

  // ---------- 介面 ----------
  let sayT = 0; const say = (t: string, sub = '', ms = 2400) => { $('say-main').textContent = say2(t); $('say-sub').textContent = say2(sub); $('say').hidden = false; clearTimeout(sayT); sayT = window.setTimeout(() => { $('say').hidden = true; }, ms); };
  const float = (x: number, z: number, text: string, color: string, big = false) => { const p = view.project(x, ground(x, z) + 5, z); if (!p) return; const d = document.createElement('b'); d.textContent = text; d.className = big ? 'big' : ''; d.style.cssText = `left:${p.x}px;top:${p.y}px;color:${color}`; $('floats').append(d); setTimeout(() => d.remove(), 900); };
  const tags = new Map<number, HTMLElement>(), radar = $<HTMLCanvasElement>('radar'), rc = radar.getContext('2d')!; let noteT = 0, shieldT = 0, spilt = 0; const signs = new Map<object, HTMLElement>();
  function onEvents(evs: Ev[]) {
    for (const e of evs) {
      if (e.t === 'pickup') { if (e.kind === 'repair') say('車體修好一些'); else if (e.kind === 'cell') say('能量補充'); else { const el = e.kind; float(e.x, e.z, `${materialName[el]} +${e.n}`, css(matColor(el)), true); const open = nodes.find(n => n !== core && n.cost[el] && !sim.modules.has(n.id) && (!before(n.id) || sim.modules.has(before(n.id)!.id))); say(`撿到${materialName[el]} ${e.n} 份`, open ? `帶回領地可以用來做${open.name}：${open.brief}` : '帶回領地存起來', 4500); } }
      else if (e.t === 'home') { const got = materials.filter(el => e.got[el]).map(el => `${materialName[el]} ${e.got[el]}`).join('、'); brought = got ? `這趟帶回：${got}。車修好了，能量補滿了，動靜歸零。中段和深處來了新的一批魔法師，領地附近的打倒就不會再來。` : '車修好了，能量補滿了，動靜也歸零。'; if (e.fresh || nodes.some(n => sim.status(n.id) === 'ok')) openShop(); else say('回到領地', '車修好了，能量補滿了，動靜歸零。按 E 打開工作台', 4000); }
      else if (e.t === 'block') { float(e.x, e.z, '沒充能，撞不破', '#ff8a66', true); float(sim.car.x, sim.car.z, `車體 -${C.ram.self}`, '#ff8a66'); if (performance.now() > shieldT) { shieldT = performance.now() + 14000; say('護盾擋住了衝撞', '接他一招，車頭燒紅了再撞。機槍不受護盾影響', 5500); } }
      else if (e.t === 'spill') spilt = e.n;
      else if (e.t === 'respawn') say('車被拖回領地了', spilt ? `身上的 ${spilt} 份材料掉在剛才的地方，小地圖上閃爍的圈就是，開回去就能撿` : '存著的材料和升級都還在', 7000);
      else if (e.t === 'break') float(e.x, e.z, '護盾破了', '#ffd24a', true);
      else if (e.t === 'throw') { if (e.grade === 'perfect' || sim.stats.reflect >= 3) { saved.learned = true; save(); } if (e.grade === 'perfect') float(e.x, e.z, e.turns ? `金色射回，轉了 ${e.turns} 圈` : '金色射回', '#ffd24a', true); }
      else if (e.t === 'hit' && e.damage >= 9) float(e.x, e.z, String(Math.round(e.damage)), '#fff');
      else if (e.t === 'ram') { float(e.x, e.z, e.boss ? '撞不動他' : e.power ? '充能衝撞' : '撞飛', e.boss ? '#ff8a66' : '#ffd24a', true); if (!e.power) float(sim.car.x, sim.car.z, `車體 -${e.boss ? C.ram.bossSelf : C.ram.self}`, '#ff8a66'); } else if (e.t === 'bump') tip('bump', true, '只把他推開了', '按空白鍵衝刺才撞得傷人，但車也會受損，而且很吵'); else if (e.t === 'interrupt') float(e.x, e.z, '打斷', '#fff', true); else if (e.t === 'sneak') float(e.x, e.z, e.back ? '背後偷襲' : '偷襲', '#ffd24a', true); else if (e.t === 'hear') float(e.x, e.z, '聽到聲音', '#ffb45a'); else if (e.t === 'early') say('按太早，石頭撞穿了網子', '等圈圈縮到石頭上、變成金色再按'); else if (e.t === 'smash') float(e.x, e.z, '打碎', '#ffd24a', true);
      else if (e.t === 'counter') { float(e.x, e.z, `能量 +${e.energy}`, '#7ff6ff', true); tip('power', true, '接招成功，衝撞充能了', '車頭的防撞桿燒紅時，按空白鍵撞他。傷害加倍，車也不會受損，護盾也擋不住'); } else if (e.t === 'charge') say(e.stored ? '接住閃電，機槍超載' : '擋下大半道閃電', e.stored ? '' : '做出集電塔就能完全不受傷');
      else if (e.t === 'overheat') say('重力網過熱'); else if (e.t === 'windOver') float(e.x, e.z, '龍捲風打散了', '#ffd24a', true); else if (e.t === 'windGrab') float(e.x, e.z, '抓住了，別放開', '#7ff6ff', true); else if (e.t === 'windSlip') float(e.x, e.z, '太早放開，掙脫了', '#ff8a3c', true); else if (e.t === 'lost') float(e.x, e.z, '跟丟了', '#cfe', true); else if (e.t === 'empty' && performance.now() > noteT) { noteT = performance.now() + 4000; say('能量不足', '躲到看不見你的地方停下或壓低，能量會很快回來'); }
      else if (e.t === 'gateOpen') say('大巫師倒下了，石門打開了', '其他魔法師都逃走了。跟著金色的燈籠開到石門，離開這片森林', 9000);
      else if (e.t === 'duel') say('大巫師守在石門前', '接他的火球射回去，讓他停住，再趁他停住的時候打', 6000); else if (e.t === 'bossHit') { if (e.damage >= 9) float(e.x, e.z, String(Math.round(e.damage)), '#ffd24a', true); }
      else if (e.t === 'decoy') float(e.x, e.z, '留下殘影', '#7ff6ff', true); else if (e.t === 'decoyPop') float(e.x, e.z, '殘影消失', '#cfe'); else if (e.t === 'steam') float(e.x, e.z, '白霧', '#e8f6f4', true); else if (e.t === 'catchMark') float(e.x, e.z, '接住紅圈', '#7ff6ff', true); else if (e.t === 'store') { if (e.n >= C.cannon.full) say('蓄能砲存滿了', '對準之後重新按一次左鍵，射出重砲', 3500); }
      else if (e.t === 'omen') { if (!evs.some(q => q.t === 'duel')) say('有什麼東西被吵醒了', '離開剛才發出聲音的地方，找掩體停住、壓低，等他走', 6500); } else if (e.t === 'hunterCome') say('大巫師來了', '躲好別被他看到。一旦被盯上，領地也藏不住你', 4000); else if (e.t === 'hunterSpot') { if (sim.modules.has('core')) say('他看到你了', '讓他停住，才打得傷他', 2500); else say('他看到你了，快跑', '現在打不贏他。打中只能讓他停一下', 3000); } else if (e.t === 'hunterLost') say('他跟丟了，正在附近找', '別出聲，停住展開迷彩', 3500); else if (e.t === 'hunterStun') float(e.x, e.z, sim.modules.has('core') ? '他停住了，快打' : '他停住了，快跑', '#ffd24a', true); else if (e.t === 'escape') say('甩掉他了', '森林恢復平靜。動靜大了，他還會再來', 5000); else if (e.t === 'spot') { saved.seen ??= []; if (!saved.seen.includes(e.el)) { saved.seen.push(e.el); save(); const i = elementInfo[e.el]; say(`${i.name}魔法師發現你了`, i.tip, 5000); } }
      else if (e.t === 'die') setTimeout(() => { if (sim.phase === 'dead') { $('dead-text').textContent = spilt ? `身上的 ${spilt} 份材料掉在這裡，開回來就能撿，不用重打。領地裡的材料和升級都還在。` : '領地裡的材料和升級都還在。'; show('dead'); } }, 1300);
      else if (e.t === 'win') { const s = sim.stats, m = Math.floor(sim.time / 60), rows: [string, string][] = [['用時', `${m} 分 ${Math.floor(sim.time % 60)} 秒`], ['射回火球', `${s.reflect} 次，金色 ${s.perfect} 次`], ['打碎滾石', `${s.smash} 次`], ['扛過龍捲風', `${s.wind} 次`], ['接住閃電', `${s.charge} 次`], ['偷襲', `${s.sneak} 次`], ['衝撞', `${s.ram} 次，充能 ${s.power} 次`], ['打倒魔法師', `${s.kill} 個`], ['打破護盾', `${s.broke} 次`], ['回領地', `${s.trips} 趟`], ['甩掉大巫師', `${s.escape} 次`], ['做好的升級', `${sim.modules.size} 個`], ['車體全毀', `${sim.deaths} 次`]]; $('score').replaceChildren(...rows.flatMap(([a, b]) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; })); show('won'); }
      if (e.t === 'die') spilt = evs.some(e => e.t === 'spill') ? spilt : 0;
      if (e.t === 'hurt') { $('hurt').classList.remove('on'); void $('hurt').offsetWidth; $('hurt').classList.add('on'); }
    }
  }
  let wasGold = false, wasRock = false;
  /** 一次性的提示：情況第一次出現時才說 */
  const tip = (id: string, when: boolean, main: string, sub: string) => { saved.tips ??= []; if (!when || saved.tips.includes(id) || !$('say').hidden) return; saved.tips.push(id); save(); say(main, sub, 7000); };
  function coach() {
    if (sim.hunter.state !== 'away') return; // 大巫師在的時候不插嘴
    const c = sim.car, idleFoe = sim.mages.filter(m => m.state === 'patrol' || m.state === 'search'), dist = (m: { x: number; z: number }) => Math.hypot(m.x - c.x, m.z - c.z);
    tip('gate', !sim.modules.has('core') && away() < 24, '這是石門，現在關著', '大巫師守著這道門。做出破咒核心再來，打倒他門才會開');
    tip('mats', idleFoe.some(m => dist(m) < 40), '打倒魔法師會掉材料', '什麼魔法就掉什麼材料。帶回領地，就能換成車子的升級');
    tip('haul', sim.load >= 2, '身上的材料會哐啷響', '帶得越多越吵，迷彩也越容易露餡。小地圖上的屋子是領地，開回去停下就能卸貨、修車，動靜也會歸零');
    tip('ward', idleFoe.some(m => m.shield && dist(m) < 34 && sim.spots(m.x, m.z)), '他身上有護盾，會掉兩份材料', '護盾只擋衝撞，機槍照樣打得傷。想撞他，先接他一招，車頭燒紅了再撞');
    tip('scout', idleFoe.some(m => dist(m) < 31), '前面有一個魔法師，還沒發現你', '按住 Shift 壓低，能隔著掩體看到他和他的視線範圍');
    tip('stab', c.crouch && idleFoe.some(m => dist(m) < 24), '地上的扇形是他看得到的範圍', '慢慢繞到背後，靠近再開槍，傷害高很多。開太快會被聽到');
    tip('disguise', c.disguise >= 1 && idleFoe.some(m => dist(m) < 26), '鏡面迷彩展開', '他要走到很近才認得出來。等他轉身，再從背後開槍');
    tip('rest', c.energy < 28 && c.hidden, '能量快沒了', '躲好之後停下或壓低，能補回一點應急。想補滿就用右鍵接招');
    tip('stir', sim.hunter.stir > 45 && sim.hunter.state === 'away', '動靜太大了', '畫面上方的動靜滿了，大巫師就會來。別出聲就會慢慢下降，停住開迷彩降得最快。偷襲比正面開打安靜');
  }
  const bar = (id: string, v: number) => { $(id).style.transform = `scaleX(${Math.max(0, Math.min(1, v))})`; };
  let beat = 0;
  /** 畫面上方的動靜條。大巫師來了之後，改成顯示他在做什麼 */
  function stalk() {
    const H = sim.hunter, box = $('stir'), away = H.state === 'away', text = { away: H.calming > C.stir.calm ? '動靜 ▼▼ 迷彩中，快速下降' : H.calming > 0 ? '動靜 ▼ 下降中' : '動靜', omen: '他要來了，快離開躲好', search: '他在找你', hunt: '被他盯上了', stun: sim.modules.has('core') ? '他停住了，快打' : '他停住了，快跑', leave: '他走遠了', dead: '森林安靜下來了' }[H.state];
    $('stir-text').textContent = text; box.className = H.state === 'hunt' ? 'hunt' : away ? H.calming > 0 ? H.calming > C.stir.calm ? 'calm fast' : 'calm' : H.stir > 60 ? 'loud' : '' : 'near'; bar('stir-bar', away ? H.stir / 100 : H.state === 'omen' ? 1 - H.t / (H.duel ? C.boss.omen : C.hunter.omen) : H.state === 'search' ? 1 - H.t / (H.duel ? C.boss.guard : C.hunter.patience) : H.state === 'stun' ? H.t / (sim.modules.has('core') ? C.boss.stun : C.hunter.stun) : H.state === 'dead' ? 0 : 1);
    const p = H.here ? view.project(H.x, ground(H.x, H.z) + 9.5, H.z) : null, tag = $('boss'); tag.hidden = !p; if (p) { const right = app.clientWidth - (touch && p.y < 190 ? 260 : 60); // 手機右上角是小地圖，名牌不要疊上去
      tag.style.transform = `translate(${Math.max(60, Math.min(right, p.x))}px,${Math.max(touch ? 70 : 130, Math.min(app.clientHeight - 20, p.y))}px) translate(-50%,-100%)`; $('boss-life').hidden = !sim.modules.has('core'); bar('boss-hp', H.hp / C.boss.hp); bar('boss-bar', H.state === 'stun' ? 1 : H.stagger / 100); $('boss-text').textContent = H.state === 'stun' ? '停住了' : H.state === 'hunt' ? '追殺' : H.sense > 0.02 ? `察覺 ${Math.round(Math.min(1, H.sense) * 100)}%` : '搜索'; }
  }
  /** 左上角：身上帶的材料，和裝好的升級 */
  let gearKey = '';
  function gear() {
    const key = [...sim.modules, sim.car.cells, sim.car.steam, '|', ...materials.map(el => sim.carry[el])].join(), box = $('gear'); if (key === gearKey) return; gearKey = key; box.replaceChildren();
    if (sim.load) { const d = document.createElement('div'); d.className = 'haul'; d.append(...materials.filter(el => sim.carry[el]).map(el => chip(el, sim.carry[el]))); box.append(d); add(box, 'em', '還沒送回領地，開快會響'); }
    // 升級多了以後，只有最新的三個和正在用的會附說明，其餘只列名字
    const all = [...sim.modules], full = all.filter((id, n) => all.length < 6 || n >= all.length - 3 || (id === 'cannon' && sim.car.cells) || (id === 'boiler' && sim.car.steam)); if (full.length < all.length) add(box, 'p', all.filter(id => !full.includes(id)).map(id => node(id).name).join('、'));
    for (const id of full) { const d = document.createElement('div'); add(d, 'b', node(id).name); add(d, 'span', id === 'cannon' && sim.car.cells ? sim.car.cells >= C.cannon.full ? '存滿了，按左鍵射出' : `存了 ${sim.car.cells}／${C.cannon.full} 招` : id === 'boiler' && sim.car.steam ? '放開右鍵噴出白霧' : node(id).brief); box.append(d); }
  }
  /** 離石門多遠 */
  const away = () => Math.round(Math.hypot(sim.world.gate.x - sim.car.x, sim.world.gate.z - sim.car.z));
  /** 手機按鈕的狀態：哪個現在有用就亮哪個 */
  function thumbs() {
    const c = sim.car, t = sim.threat(), now = !!t?.near && !c.net && sim.slots > 0 && c.overheated <= 0, gold = sim.orbAim()?.grade === 'perfect', set = (id: string, cls: string, on: boolean) => $(id).classList.toggle(cls, on);
    set('t-net', 'now', now || gold); set('t-net', 'off', c.overheated > 0 || (sim.slots <= 0 && !sim.orb)); set('t-dash', 'off', c.thrust < 1); set('t-dash', 'now', c.charged > 0); set('t-low', 'held', c.crouch); set('t-fire', 'off', c.energy < C.gun.energy); set('t-fire', 'now', c.cells >= C.cannon.full);
    $('t-net-text').textContent = sim.orb ? '放開射回' : sim.gust ? '按住' : '接招'; $('t-shop').hidden = !sim.safe;
  }
  function hud() {
    const c = sim.car; bar('b-hp', c.hp / C.car.hp); bar('b-en', c.energy / 100); bar('b-th', c.thrust / C.car.dashCharges); bar('b-he', c.overheated > 0 ? 1 : c.heat / 100); $('power').hidden = c.charged <= 0; bar('power-bar', c.charged / C.counter.time); $('k-dash').classList.toggle('lit', c.charged > 0); $('b-en').classList.toggle('over', c.overload > 0); $('row-he').classList.toggle('hot', c.heat > 65 || c.overheated > 0);
    $('left').textContent = sim.gateOpen ? `石門開了，跟著燈籠走，${away()} 公尺` : sim.modules.has('core') ? `到石門前打敗大巫師，${away()} 公尺` : sim.branches >= CORE_BRANCHES ? '做出破咒核心' : `做到底的分支 ${sim.branches}／${CORE_BRANCHES}`; gear(); stalk(); $('k-e').hidden = !sim.safe; $('k-dash').classList.toggle('off', c.thrust < 1); $('k-net').classList.toggle('off', c.overheated > 0 || (sim.slots <= 0 && !sim.orb));
    const foes = sim.mages.filter(m => m.state === 'alert' || m.state === 'search'); $('hide').textContent = sim.inHome && !sim.safe ? '大巫師盯上你了，領地藏不住，也不能修車。先甩掉他' : sim.safe ? '在領地裡，誰都看不到你。按 E 打開工作台' : sim.fogs.some(f => Math.hypot(f.x - c.x, f.z - c.z) < C.steam.radius) ? '白霧裡，走到面前才看得到你' : c.disguise >= 1 ? '鏡面迷彩展開，幾乎看不到你' : c.disguise > 0 ? '迷彩展開中，別動' : foes.length && c.hidden ? '魔法師看不到你，停下或壓低可以補一點能量' : c.crouch ? c.inFern ? '藏在蕨叢裡，幾乎看不到你' : '壓低中，停下來會展開鏡面迷彩' : c.inFern ? '按住 Shift 躲進蕨叢' : ''; $('hide').textContent = say2($('hide').textContent!); $('hide').hidden = !$('hide').textContent; if (touch) thumbs();
    // 來襲提示
    let hold = 0; const o = sim.orbAim(), t = sim.threat(), w = $('warn'), gold = '#ffd24a', warn = (sign: string, text: string, color: string, now = false) => { w.hidden = false; w.classList.toggle('now', now); w.style.setProperty('--c', color); $('warn-sign').textContent = sign; $('warn-text').textContent = say2(text); };
    if (o) { const hit = o.grade === 'perfect'; if (hit && !wasGold) snd.tick(); wasGold = hit; warn('轉', hit ? '金色，現在放開' : sim.orb!.turned < 6.28 ? '放開就會飛向準星，轉滿一圈更痛' : '等它繞到金色那段再放開', hit ? gold : '#ff8a3c', hit); }
    else if (sim.gust) { wasGold = false; hold = sim.gust.held / sim.windHold; warn('風', '抓住了，繼續按住', '#35d67a', true); }
    else if (t) { const i = elementInfo[t.el]; if (t.el === 'stone' && t.near && !wasRock) snd.tick(); wasRock = t.el === 'stone' && t.near; wasGold = false; if (sim.slots <= 0 || c.overheated > 0) warn(i.sign, c.overheated > 0 ? '網子過熱，衝刺或躲到掩體後面' : '網子還在處理上一招，衝刺或躲到掩體後面', css(i.color)); else if (t.near && !c.net) warn(i.sign, t.el === 'fire' || t.el === 'wind' ? '現在按住右鍵' : '現在按右鍵', gold, true); else warn(i.sign, i.tip, css(i.color)); } else { w.hidden = true; wasGold = false; }
    $('warn-bar').style.transform = `scaleX(${Math.min(1, hold)})`; coach();
    // 開進另一區時提示一次。來回跨線不會一直跳
    { const b = bandOf(c.x, c.z); if (b > zone && $('say').hidden) { zone = b; say(b === 1 ? '森林中段' : '森林深處', b === 1 ? '開始有帶護盾的魔法師，也有風和雷的材料' : '這裡帶護盾的會掉古符石，做高級升級和破咒核心都要用', 3200); } if (sim.safe) zone = 0; }
    // 魔法師頭上的牌子
    for (const m of sim.mages) {
      let el = tags.get(m.id); const d = Math.hypot(m.x - c.x, m.z - c.z), p = m.state !== 'dead' && m.state !== 'hidden' && d < 60 && (sim.spots(m.x, m.z) || sim.senses(m)) ? view.project(m.x, ground(m.x, m.z) + 4.5, m.z) : null; if (!p) { if (el) el.hidden = true; continue; }
      if (!el) { el = document.createElement('div'); el.innerHTML = '<span></span><i><u></u></i><em></em>' + (m.level > 1 ? '<strong>護盾</strong>' : ''); el.style.setProperty('--c', css(elementInfo[m.el].color)); el.children[0].textContent = elementInfo[m.el].sign; tags.set(m.id, el); $('tags').append(el); }
      el.hidden = false; el.style.transform = `translate(${p.x}px,${p.y > 0 && Math.abs(p.x - app.clientWidth / 2) < 220 ? Math.max(touch ? 64 : 118, p.y) : p.y}px) translate(-50%,-100%)`; { const w = el.querySelector('strong'); if (w) { w.hidden = !m.shield; const open = sim.crackable(m); w.classList.toggle('open', open); w.textContent = open ? '現在撞得破' : '護盾擋衝撞'; } } (el.querySelector('u') as HTMLElement).style.transform = `scaleX(${m.hp / (m.level > 1 ? C.shield.hp : C.mage.hp)})`; const mark = m.state === 'stun' ? '暈' : m.state === 'alert' ? m.cast > 0 ? '唱咒' : '' : m.sense > 0.02 ? `察覺 ${Math.round(m.sense * 100)}%` : m.state === 'search' ? '搜索' : '沒發現'; el.children[2].textContent = mark;
    } for (const [id, el] of tags) if (!sim.mages.some(m => m.id === id)) { el.remove(); tags.delete(id); }
    // 地上東西的名字，靠近才顯示
    for (const q of sim.world.pickups) { let el = signs.get(q); const near = !q.taken && Math.hypot(q.x - c.x, q.z - c.z) < 17, p = near ? view.project(q.x, ground(q.x, q.z) + 2.6, q.z) : null; if (!p) { if (el) { el.remove(); signs.delete(q); } continue; }
      if (!el) { el = document.createElement('p'); el.style.color = q.kind === 'repair' ? '#ff9a7a' : q.kind === 'cell' ? '#9ff4ff' : css(matColor(q.kind)); signs.set(q, el); $('tags').append(el); } el.textContent = q.kind === 'repair' ? c.hp >= C.car.hp ? '修理包，車體已滿' : '修理包' : q.kind === 'cell' ? c.energy >= C.energy.max ? '電池，能量已滿' : '電池' : `${materialName[q.kind]} ${q.n ?? 1}`; el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-100%)`; }
    for (const [q, el] of signs) if (!sim.world.pickups.includes(q as never)) { el.remove(); signs.delete(q); }
    // 雷達：方向和畫面一致，中間的箭頭是車頭方向
    const R = radar.width / 2, k = R / 42; rc.clearRect(0, 0, R * 2, R * 2); rc.fillStyle = '#0d1614cc'; rc.beginPath(); rc.arc(R, R, R, 0, 7); rc.fill(); const cs = Math.cos(view.yaw), sn = Math.sin(view.yaw);
    const dot = (x: number, z: number, col: string, s: number, edge = false) => { const dx = x - c.x, dz = z - c.z; let px = (dx * cs - dz * sn) * k, py = (dx * sn + dz * cs) * k; const l = Math.hypot(px, py); if (l > R - 8) { if (!edge) return; px *= (R - 9) / l; py *= (R - 9) / l; } rc.fillStyle = col; rc.fillRect(R + px - s, R + py - s, s * 2, s * 2); };
    for (const b of sim.world.obstacles) if (b.kind !== 'low' && b.kind !== 'log') dot(b.x, b.z, b.kind === 'pine' || b.kind === 'moss' ? '#37553f' : '#6f776e', b.kind === 'cliff' ? 5 : 2.5);
    for (const q of sim.world.pickups) if (!q.taken) { const small = q.kind === 'repair' || q.kind === 'cell'; dot(q.x, q.z, q.kind === 'repair' ? '#ff6a4a' : q.kind === 'cell' ? '#7ff6ff' : '#fff', small ? 3 : 7, !small); if (q.kind !== 'repair' && q.kind !== 'cell') { if (q.lost && performance.now() % 700 < 420) dot(q.x, q.z, '#fff', 11, true); dot(q.x, q.z, css(matColor(q.kind)), 5, true); } }
    // 有雷達：全部標出來。沒有的話，邊緣只指出最近的兩個，不會找不到人
    const scan = sim.modules.has('radar'), living = sim.mages.filter(m => m.state !== 'dead' && (scan || m.state !== 'hidden')).sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z)); living.forEach((m, n) => { if (!scan && n > 1 && !sim.spots(m.x, m.z) && !sim.senses(m) && m.cast <= 0) return; if (m.shield) dot(m.x, m.z, '#fff', 8, true); dot(m.x, m.z, css(elementInfo[m.el].color), 6, true); });
    if (!sim.inHome) { const dx = home.x - c.x, dz = home.z - c.z; let px = (dx * cs - dz * sn) * k, py = (dx * sn + dz * cs) * k; const l = Math.hypot(px, py); if (l > R - 16) { px *= (R - 17) / l; py *= (R - 17) / l; } rc.fillStyle = sim.hunter.hot ? '#8a4a3a' : '#ffc34d'; rc.beginPath(); rc.moveTo(R + px, R + py - 14); rc.lineTo(R + px + 13, R + py - 1); rc.lineTo(R + px + 8, R + py - 1); rc.lineTo(R + px + 8, R + py + 11); rc.lineTo(R + px - 8, R + py + 11); rc.lineTo(R + px - 8, R + py - 1); rc.lineTo(R + px - 13, R + py - 1); rc.fill(); }
    // 石門：一開始就標出來。灰色是關著，紅色是該去決戰了，金色閃爍是打開了
    { const G = sim.world.gate, dx = G.x - c.x, dz = G.z - c.z, live = sim.gateOpen || sim.modules.has('core'); let px = (dx * cs - dz * sn) * k, py = (dx * sn + dz * cs) * k; const l = Math.hypot(px, py); if (l > R - 18) { px *= (R - 19) / l; py *= (R - 19) / l; } const s = live ? 1.35 + Math.sin(performance.now() / 180) * 0.2 : 1; rc.save(); rc.translate(R + px, R + py); rc.scale(s, s); rc.fillStyle = '#0d1614'; rc.fillRect(-15, -14, 30, 28); rc.fillStyle = sim.gateOpen ? '#ffd24a' : live ? '#ff4a22' : '#aebbb4'; rc.fillRect(-13, -11, 26, 6); rc.fillRect(-10, -5, 5, 16); rc.fillRect(5, -5, 5, 16); rc.restore(); }
    if (sim.hunter.here) dot(sim.hunter.x, sim.hunter.z, sim.hunter.state === 'hunt' ? '#ff5a32' : '#fff6e0', 10, true);
    rc.save(); rc.translate(R, R); rc.rotate(view.yaw - c.yaw); rc.fillStyle = '#fff'; rc.beginPath(); rc.moveTo(0, -11); rc.lineTo(7, 8); rc.lineTo(-7, 8); rc.fill(); rc.restore();
    $('cross').classList.toggle('off', !sim.inArc(c.aim) && !c.net && !sim.orb); { let at: { x: number; y: number } | null = view.cursor; if (touch) at = foe && view.project(foe.x, ground(foe.x, foe.z) + 1.8, foe.z); $('cross').hidden = !at; if (at) $('cross').style.transform = `translate(${at.x}px,${at.y}px)`; }
  }

  // ---------- 主迴圈 ----------
  let last = performance.now(), acc = 0, paused = false;
  /** 第一次遇到火球、滾石、龍捲風時，到了該按右鍵的瞬間放慢時間；接成功過一次就不再放慢 */
  const lesson = () => {
    const c = sim.car, S = sim.stats; saved.done ??= []; for (const [el, n] of [['stone', S.smash], ['wind', S.wind]] as const) if (n > 0 && !saved.done.includes(el)) { saved.done.push(el); save(); }
    if (!saved.learned && sim.orb) return 0.55; if (touch && sim.orb) return 0.75; // 手機抓著火球時稍微放慢，拇指才來得及放
    const t = sim.threat(); if (!t?.near || c.net || sim.slots <= 0 || c.overheated > 0) return 1;
    return t.el === 'fire' && !saved.learned ? 0.12 : (t.el === 'stone' || t.el === 'wind') && !saved.done.includes(t.el) ? 0.2 : 1;
  };
  function tick(dt: number, custom?: Input) {
    const t0 = performance.now();
    if (mode === 'play' || custom) { const i = custom ?? input(dt); acc += dt * (custom ? 1 : lesson()); for (; acc >= 1 / 60; acc -= 1 / 60) { sim.step(1 / 60, i); i.dash = false; } }
    const t1 = performance.now(), evs = sim.events; sim.events = []; view.play(evs, sim); if (calm) view.shake = 0; view.draw(sim, dt); const t2 = performance.now(); snd.react(evs); onEvents(evs); if (mode !== 'title') hud();
    const c = sim.car, on = mode === 'play' ? 1 : 0; const near = sim.hunter.here ? Math.max(0, 1 - Math.hypot(sim.hunter.x - c.x, sim.hunter.z - c.z) / 45) : 0; if (on && near > 0 && (beat -= dt) <= 0) { beat = 1.15 - near * 0.65; snd.heart(); } snd.level('dread', on * sim.hunter.dread * 1.6); snd.level('wind', 0.05 + 0.12 * sim.hunter.dread); snd.level('engine', on * (0.12 + Math.hypot(c.vx, c.vz) * 0.035)); snd.level('net', on * (c.net ? 0.25 + c.heat * 0.004 : 0)); snd.level('storm', on * (sim.shots.some(s => s.kind === 'wind') ? 0.5 : 0));
    if (meter.on) { const I = view.renderer.info, heap = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize ?? 0; meter.work({ sim: t1 - t0, draw: t2 - t1, ui: performance.now() - t2, programs: I.programs?.length ?? 0, textures: I.memory.textures, models: I.memory.geometries, heap, evs, quality: changed }); changed = false; }
  }
  const browser = /Edg\//.test(navigator.userAgent) ? 'Edge' : /Chrome|CriOS/.test(navigator.userAgent) ? 'Chrome' : /Firefox|FxiOS/.test(navigator.userAgent) ? 'Firefox' : 'Safari';
  function frame(time: number) {
    requestAnimationFrame(frame); if (paused) return; const raw = (time - last) / 1000; last = time; tick(Math.min(0.05, raw));
    meter.frame(raw * 1000, mode === 'play', () => `${view.real ? '寫實版' : '像素版'}，畫質${saved.quality === undefined ? '自動，現在是' : '固定'}${steps[now()].name}，${view.renderer.domElement.width}×${view.renderer.domElement.height}，${browser}`);
    if (mode === 'play' && saved.quality === undefined && raw < 0.5 && auto.push(raw * 1000) !== null) refit();
  }
  addEventListener('resize', () => { fit(); refit(); }); refit(); $('load').hidden = true; show('title'); if (!touch) $('go').focus();
  Object.assign(window, { __game: { get sim() { return sim; }, get view() { return view; }, setStyle, tick, show, pad, get touch() { return touch; }, get turned() { return turned; }, stop() { paused = true; }, idle, dirX, dirZ, RADIUS } }); requestAnimationFrame(t => { last = t; frame(t); });
}
// 先讓「正在長出森林」顯示出來，再做比較花時間的生成
requestAnimationFrame(() => setTimeout(() => { try { boot(); } catch (e) { $('load').textContent = '這個瀏覽器打不開 3D 畫面，請換最新版 Chrome 或 Safari，並確認有開啟硬體加速。'; console.error(e); } }, 30));
