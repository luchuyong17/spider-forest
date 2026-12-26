/** 入口：鍵盤滑鼠變成 Input，交給 sim 計算，再請 view 畫、audio 發聲、介面顯示。 */
import { config as C, elementInfo, type Element } from './config';
import { drawRadar, goal, legend, legendIcon } from './radar';
import { core, CORE_BRANCHES, nodes, before, matColor, materialName, materials, matSign, node, tree, type Cost, type Material } from './tree';
import { Sim, dirX, dirZ, idle, type Ev, type Input } from './sim';
import { bandOf, ground, home, RADIUS, SEEDS } from './world';
import * as T from 'three';
import { style } from './style';
import { View } from './view';
import * as snd from './audio';
import { Auto, levels } from './quality';
import { Log } from './log';
import { Meter } from './meter';
import { forest, village } from './chapter';
import { Pad, hand, keyStick, steer, wheelKeys, phrase, type Drive, type Foe } from './touch';

const $ = <E extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as E;
interface Saved { paint?: number; zoom?: number; real?: boolean; muted?: boolean; seen?: Element[]; learned?: boolean; done?: Element[]; tips?: string[]; known?: Element[]; near?: number; tall?: number; wide?: boolean; push?: boolean; /** 電腦和手機各記各的開車方式；沒選過就用預設 */ keyWay?: string; padWay?: string; quality?: number; meter?: boolean }
const KEY = 'spider-forest-4'; const saved: Saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } })();
/** 這個網頁是哪一章：index.html 是第一章，village.html 是第二章。程式同一份 */
const chapter = document.body.dataset.chapter === 'village' ? village : forest;
if (chapter === village && !saved.tips) Object.assign(saved, { learned: true, done: ['stone', 'wind'], known: ['fire', 'water', 'stone', 'wind', 'bolt'], tips: ['power', 'mats', 'raid', 'scout', 'stab', 'stir', 'rune', 'ward', 'rest', 'cannon'] }); // 第二章當作第一章的操作都會了，不再教一次
const known: Element[] = saved.known ?? (saved.tips?.includes('power') || saved.learned ? ['fire', 'water', 'stone', 'wind', 'bolt'] : []); // 接成功過哪些魔法。第三十版以前就玩過的人當作都會了
if (!saved.known && saved.tips?.includes('ward')) saved.tips.push('cannon', 'rune');
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* 存不了就算了，照常玩 */ } };
const phone = matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0; style.lite = phone; // 一開始就決定畫質
const steps = levels(phone), top = phone ? 2 : 3; // 自動畫質最高到哪一級；手動可以選更高
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = (n: number) => '#' + n.toString(16).padStart(6, '0');

function boot() {
  // ---------- 觸控和滑鼠 ----------
  let touch = false, turned = false; const app = $('app'), say2 = (t: string) => touch ? phrase(t) : t;
  /** 手機直拿有兩種玩法：tall 是直式版面，操作在下半部、車在上半部；玩家選「橫拿玩」就把整個畫面轉 90 度（turned），不靠系統的自動旋轉。滑鼠操作時都不用 */
  let tall = false; const fit = () => {
    const w = innerWidth, h = innerHeight, up = touch && h > w; tall = up && !saved.wide; turned = up && !tall; app.classList.toggle('turned', turned); app.classList.toggle('tall', tall); $('lay').hidden = $('lay2').hidden = !up;
    app.style.width = `${turned ? h : w}px`; app.style.height = `${turned ? w : h}px`; app.style.left = turned ? `${w}px` : '0'; document.querySelectorAll<HTMLElement>('[data-lay]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.lay === 'wide') === !!saved.wide)));
  };
  /** 直式版面：下半部操作區有多高（要和 index.html 的 --z 一樣），上面剩下的地方，車放在中間偏下，好看到前方 */
  const frame3d = () => { const h = app.clientHeight, px = (n: string) => parseFloat(getComputedStyle(app).getPropertyValue(n)) || 0; if (!tall) { view.lift = 0; view.far = 1; return; } const top = Math.max(10, px('--st')) + 74, low = Math.max(14, px('--sb')) + 286; view.lift = h / 2 - (top + Math.max(80, h - low - top) * 0.56); view.far = h / 393; };
  const local = (e: { clientX: number; clientY: number }) => turned ? { x: e.clientY, y: innerWidth - e.clientX } : { x: e.clientX, y: e.clientY };
  touch = phone; document.body.classList.toggle('touch', touch); fit();
  const canvas = $<HTMLCanvasElement>('stage'); const roll = () => Math.floor(Math.random() * SEEDS); let sim = new Sim(Math.random, roll(), chapter); const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }), views: { pixel?: View; real?: View } = {};
  const viewFor = (real: boolean) => { style.real = real; return views[real ? 'real' : 'pixel'] ??= new View(renderer, sim); }; let view = viewFor(saved.real ?? !phone);
  let mode: 'title' | 'play' | 'pause' | 'dead' | 'won' | 'shop' | 'loot' = 'title', caught = 0; // caught：這一局被發現幾次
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
  const zoom = $<HTMLInputElement>('zoom'), setZoom = (v: number) => { view.zoom = Math.max(34, Math.min(78, v)); zoom.value = String(view.zoom); saved[tall ? 'tall' : touch ? 'near' : 'zoom'] = view.zoom; save(); }, myZoom = () => setZoom((tall ? saved.tall : touch ? saved.near : saved.zoom) ?? (tall ? 66 : touch ? 54 : 56)); myZoom(); zoom.addEventListener('input', () => setZoom(Number(zoom.value)));
  const ways: Record<Drive, { name: string; keys: string; stick: string }> = {
    screen: { name: '看螢幕', keys: '往畫面上下左右開。往車尾那邊是倒車，車頭不掉頭；想掉頭就先往旁邊開', stick: '按住左半邊就有搖桿：往畫面哪邊推，車就往那邊開。往車尾那邊拉是倒車，車頭不掉頭；想掉頭就先往旁邊推。推一半是慢慢開，比較安靜' },
    car: { name: '看車頭', keys: 'W 前進，S 後退。只按 A 或 D 是原地旋轉，加上 W、S 就邊開邊轉', stick: '按住左半邊就有搖桿：綠色那半前進，橘色那半後退，左右藍色是原地旋轉。推一半是慢慢開，比較安靜' } };
  const drive = (): Drive => { const way = touch ? saved.padWay ?? 'screen' : saved.keyWay ?? 'car'; return way === 'screen' ? 'screen' : 'car'; }; // 舊版存過的其他選項都算看車頭。 看著車頭想和看著螢幕想不一樣：鍵盤順著車頭，拇指順著畫面
  const drives = () => { const d = pad.drive = drive(); $('how-keys').textContent = ways[d].keys; $('how-stick').textContent = ways[d].stick; document.querySelectorAll<HTMLElement>('button[data-drive]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.drive === d))); };
  document.querySelectorAll<HTMLElement>('button[data-drive]').forEach(b => b.addEventListener('click', () => { saved[touch ? 'padWay' : 'keyWay'] = b.dataset.drive as Drive; save(); drives(); })); drives();
  // 畫質：quality 是 undefined 就自動，不然固定用玩家選的那一級
  let auto = new Auto(top, phone ? 30 : 23), changed = false; const now = () => saved.quality ?? auto.level, refit = () => { const q = steps[now()]; changed = true; view.quality(q); frame3d(); view.resize(Math.min(devicePixelRatio, q.scale)); };
  const setQuality = (n?: number) => { saved.quality = n; save(); if (n === undefined) auto = new Auto(top, phone ? 30 : 23); refit(); document.querySelectorAll<HTMLElement>('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === String(n ?? 'auto')))); }; document.querySelectorAll<HTMLElement>('[data-q]').forEach(b => b.addEventListener('click', () => setQuality(b.dataset.q === 'auto' ? undefined : Number(b.dataset.q)))); setQuality(saved.quality);
  const meter = new Meter($('meter')), setMeter = (v: boolean) => { meter.show(v); saved.meter = v; save(); $('meter-go').textContent = v ? '關掉效能顯示' : '打開效能顯示'; }; $('meter-go').addEventListener('click', () => setMeter(!meter.on)); setMeter(!!saved.meter);
  const setMute = (v: boolean) => { snd.mute(v); saved.muted = v; save(); $('mute').textContent = v ? '打開聲音' : '關掉聲音'; }; $('mute').addEventListener('click', () => setMute(!snd.muted)); setMute(!!saved.muted);

  // ---------- 遊玩紀錄 ----------
  const browser = /Edg\//.test(navigator.userAgent) ? 'Edge' : /Chrome|CriOS/.test(navigator.userAgent) ? 'Chrome' : /Firefox|FxiOS/.test(navigator.userAgent) ? 'Firefox' : 'Safari';
  const VERSION = chapter === village ? '村莊試玩第六版' : '第四十二版'; // 每次改版都要改這裡，遊玩紀錄會用到
  const log = new Log(), about = (kind = '一般') => `${VERSION}，${new Date().toLocaleString('zh-TW', { hour12: false })}，${kind}開局，${phone ? '手機或平板' : '電腦'}，${browser}，${view.real ? '寫實版' : '像素版'}，開車方式：${ways[drive()].name}`;
  const copied = (b: HTMLElement, ok: boolean) => { const was = b.dataset.name ??= b.textContent!; b.textContent = ok ? '已複製，可以貼上了' : '請手動複製'; setTimeout(() => { b.textContent = was; }, 2500); };
  /** 先用瀏覽器的複製功能；被擋住就換舊的方法；都不行就把文字攤開讓人自己複製 */
  const copyLog = async (b: HTMLElement) => {
    const text = log.text(), box = $<HTMLTextAreaElement>('log-text'); box.value = text; let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch { /* 換下一種 */ }
    if (!ok) { $('log').hidden = false; box.focus(); box.setSelectionRange(0, text.length); try { ok = document.execCommand('copy'); } catch { /* 換下一種 */ } if (ok) $('log').hidden = true; }
    copied(b, ok);
  };
  document.querySelectorAll<HTMLElement>('[data-log]').forEach(b => b.addEventListener('click', () => void copyLog(b))); $('log-close').addEventListener('click', () => { $('log').hidden = true; });
  addEventListener('pagehide', () => log.save()); document.addEventListener('visibilitychange', () => { if (document.hidden) log.save(); });
  // ---------- 流程 ----------
  const show = (m: typeof mode) => { if (sim.time > 1 && m !== mode) { if (m === 'pause') { log.note('暫停'); log.save(); } else if (mode === 'pause' && m === 'play') log.note('繼續'); } if (m === 'title') $('title-log').hidden = log.empty; mode = m; view.title = m === 'title'; for (const id of ['title', 'pause', 'dead', 'won', 'shop', 'loot']) $(id).hidden = id !== m; $('hud').hidden = $('tags').hidden = m !== 'play'; $('meter').hidden = m !== 'play' || !saved.meter; document.body.classList.toggle('playing', m === 'play'); if (m !== 'play') { keys.clear(); mouse.l = mouse.r = false; pad.reset(); } };
  const play = () => { snd.wake(); show('play'); canvas.focus(); };
  /** 開新的一局。種子一樣就是同一片森林；不一樣要花一點時間長景物，先把提示畫出來 */
  const begin = (seed: number, then: () => void, kind?: string) => {
    const fresh = seed !== sim.world.seed; if (fresh) { $('load').textContent = `正在長出${chapter.place}`; $('load').hidden = false; }
    const go = () => { sim = new Sim(Math.random, seed, chapter); caught = 0; log.start(sim, about(kind)); sim.paint = saved.paint ?? 1; view.reset(sim); label(); $('load').hidden = true; then(); }; if (fresh) setTimeout(go, 60); else go();
  };
  const seedBox = $<HTMLInputElement>('seed'), label = () => { const n = String(sim.world.seed).padStart(4, '0'); seedBox.value = n; $('town-size').textContent = sim.heist ? sim.world.size > 1 ? '這座是大村莊，兩座塔' : '這座是小村莊，一座塔' : ''; document.querySelectorAll('.seed-now').forEach(e => { e.textContent = n; }); }; label();
  const typed = () => { const n = parseInt(seedBox.value, 10); return Number.isFinite(n) ? Math.abs(n) % SEEDS : sim.world.seed; }, stay = () => { show('title'); $('go').focus(); };
  $('seed-form').addEventListener('submit', e => { e.preventDefault(); begin(typed(), stay); }); $('reroll').addEventListener('click', () => begin(roll(), stay));
  $('go').addEventListener('click', () => { if (typed() === sim.world.seed) { if (sim.time < 1) log.start(sim, about()); play(); } else begin(typed(), play); }); $('resume').addEventListener('click', play); $('ride').addEventListener('click', play); $('retry').addEventListener('click', () => { sim.respawn(); play(); });
  for (const id of ['again', 'reset', 'again2']) $(id).addEventListener('click', () => begin(roll(), play)); document.querySelectorAll('[data-drill]').forEach(b => b.addEventListener('click', () => { const mine = typed(); begin(mode === 'title' ? mine : sim.world.seed, () => { sim.raid.drill(Number((b as HTMLElement).dataset.drill)); play(); }, `試守第 ${(b as HTMLElement).dataset.drill} 波`); }));
  for (const id of ['same', 'same2']) $(id).addEventListener('click', () => begin(sim.world.seed, play));

  // ---------- 領地的工作台 ----------
  const chip = (el: Material, n: number | string, lack = false) => { const d = document.createElement('span'); d.className = lack ? 'chip lack' : 'chip'; d.style.setProperty('--c', css(matColor(el))); const b = document.createElement('b'), t = document.createElement('i'); b.textContent = matSign(el); t.textContent = typeof n === 'string' ? `${materialName[el]}（${n}）` : `${materialName[el]} ${n}`; d.append(b, t); return d; };
  const chips = (c: Cost) => materials.filter(el => c[el]).map(el => chip(el, `${sim.store[el]}/${c[el]}`, sim.store[el] < c[el]!));
  const add = (to: HTMLElement, tag: string, text: string, cls = '') => { const e = document.createElement(tag); e.textContent = say2(text); e.className = cls; to.append(e); return e; };
  /** 畫出科技樹。按下去就做，做好的當場顯示新能力 */
  function workshop(note = '', fresh = '') {
    $('shop-store').replaceChildren(...materials.map(el => { const d = chip(el, sim.store[el]); d.classList.toggle('none', !sim.store[el]); return d; })); $('shop-note').textContent = say2(note);
    const card = (n: typeof core) => {
      const st = sim.status(n.id), k = document.createElement('button'); k.className = `node ${st}${n.id === fresh ? ' fresh' : ''}`; k.disabled = st !== 'ok' && !(st === 'broken' && sim.spare); k.dataset.id = n.id; add(k, 'b', n.name); add(k, 'span', n.text); const foot = document.createElement('div');
      if (st === 'done') add(foot, 'em', '已裝上'); else if (st === 'broken') { const el = sim.spare; if (el) foot.append(chip(el, `${sim.store[el]}/1`)); add(foot, 'em', el ? '受損了，按下修好' : '受損了，修理要 1 份普通材料'); } else { foot.append(...chips(n.cost)); add(foot, 'em', st === 'ok' ? '按下製作' : st === 'short' ? '材料不夠' : n === core ? `先把任兩條分支做到底（${sim.branches}／${CORE_BRANCHES}）` : `先做${before(n.id)!.name}`); } k.append(foot);
      k.addEventListener('click', () => { if (sim.build(n.id)) { const evs = sim.events; sim.events = []; view.play(evs, sim); snd.react(evs); log.step(evs, 0, 0); workshop(`${n.name}${st === 'broken' ? '修好了' : '裝好了'}。${n.text}`, n.id); ($('shop').querySelector<HTMLElement>('.ok') ?? $('leave')).focus(); } }); return k;
    };
    $('shop-tree').replaceChildren(...tree.map(b => { const col = document.createElement('section'); add(col, 'h3', b.name); add(col, 'p', b.note); col.append(...b.nodes.map(card)); return col; })); $('shop-core').replaceChildren(card(core));
  }
  const leave = () => play();
  let brought = '';
  const openShop = () => { show('shop'); workshop(brought); brought = ''; ($('shop').querySelector<HTMLElement>('.ok') ?? $('leave')).focus(); }; $('leave').addEventListener('click', leave);
  addEventListener('keydown', e => { if (mode === 'shop' && !e.repeat && (e.code === 'Escape' || e.code === 'KeyE')) { e.preventDefault(); e.stopImmediatePropagation(); leave(); } });
  addEventListener('blur', () => { if (mode === 'play') show('pause'); }); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') show('pause'); });

  // ---------- 輸入 ----------
  const used = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyE', 'KeyT', 'KeyG', 'KeyZ', 'KeyC', 'KeyP', 'Escape'];
  /** 打開工作台。車還沒停穩就按的話先卸貨，不然剛帶回來的材料不會算進去 */
  const bench = () => { if (!chapter.trade) return; if (sim.safe) { sim.unload(); const evs = sim.events; sim.events = []; view.play(evs, sim); snd.react(evs); log.step(evs, 0, 0); onEvents(evs); if (mode !== 'shop') openShop(); return; } if (sim.raid.state === 'fight') say('領地正被攻擊', '打退他們，才能用工作台'); else if (sim.inHome) say('先甩掉大巫師'); else say('回到領地才能用'); };
  /** 用手指碰就換成手機介面，用滑鼠或鍵盤就換回來。平板接鍵盤也能玩 */
  const hands = (on: boolean) => { if (touch === on) return; touch = on; drives(); document.body.classList.toggle('touch', on); pad.reset(); fit(); myZoom(); gearKey = ''; refit(); };
  document.querySelectorAll<HTMLElement>('[data-lay]').forEach(b => b.addEventListener('click', () => { saved.wide = b.dataset.lay === 'wide'; save(); pad.reset(); fit(); myZoom(); refit(); }));
  addEventListener('pointerdown', e => { hands(e.pointerType === 'touch'); }, true); addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) hands(false); });
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') snd.wake(); }, true); // iPhone 要手指碰過才肯出聲，來電後也要重新叫醒
  $('t-pause').addEventListener('click', () => show('pause')); $('t-shop').addEventListener('click', bench);
  // 不讓瀏覽器縮放、捲動、跳出長按選單
  for (const t of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(t, e => e.preventDefault(), { passive: false });
  document.addEventListener('contextmenu', e => { if (touch && (e.target as HTMLElement).id !== 'log-text') e.preventDefault(); });
  document.addEventListener('touchmove', e => { if (turned || mode === 'play' || !(e.target as HTMLElement).closest?.('.sheet,#log')) if ((e.target as HTMLInputElement).type !== 'range' || turned) e.preventDefault(); }, { passive: false });
  // 畫面轉過來時，瀏覽器的捲動方向不可靠，自己捲
  { let pane: HTMLElement | null = null, from = 0, top = 0; addEventListener('pointerdown', e => { pane = turned ? (e.target as HTMLElement).closest('.sheet') : null; if (pane) { from = local(e).y; top = pane.scrollTop; } }); addEventListener('pointermove', e => { if (pane) pane.scrollTop = top + from - local(e).y; }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { pane = null; }); }
  // 滑桿也一樣：畫面轉過來時，左右拖要自己換算
  zoom.addEventListener('pointerdown', e => { if (!turned) return; e.preventDefault(); const box = zoom.getBoundingClientRect(), go = (q: PointerEvent) => setZoom(34 + (q.clientY - box.top) / box.height * 44), end = () => { removeEventListener('pointermove', go); removeEventListener('pointerup', end); }; go(e); addEventListener('pointermove', go); addEventListener('pointerup', end); });
  addEventListener('keydown', e => {
    if (!$('log').hidden) { if (e.code === 'Escape') $('log').hidden = true; return; }
    if (used.includes(e.code) && mode === 'play') hands(false);
    if (e.metaKey || e.ctrlKey || mode !== 'play' || !used.includes(e.code)) return; e.preventDefault(); if (e.repeat) return; keys.add(e.code);
    if (e.code === 'Space') dash = true; if (e.code === 'KeyE') bench(); if (mode !== 'play') return;
    if (e.code === 'KeyG') setStyle(!view.real);
    if (e.code === 'KeyT') { livery((saved.paint ?? 1) + 1); say(`塗裝：${paints[saved.paint!].name}`); } if (e.code === 'KeyP' || e.code === 'Escape') show('pause');
  });
  addEventListener('keyup', e => keys.delete(e.code));
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('mousedown', e => { if (mode !== 'play' || touch) return; if (e.button === 0) mouse.l = true; if (e.button === 2) { mouse.r = true; log.press(e.timeStamp); } });
  addEventListener('mouseup', e => { if (e.button === 0) mouse.l = false; if (e.button === 2) { if (mouse.r) log.lift(e.timeStamp); mouse.r = false; } });
  addEventListener('mousemove', e => { view.cursor.x = e.clientX; view.cursor.y = e.clientY; });
  canvas.addEventListener('wheel', e => { if (mode === 'play') { e.preventDefault(); setZoom(view.zoom + Math.sign(e.deltaY) * 3); } }, { passive: false });
  function input(dt: number): Input {
    view.touch = touch;
    if (touch) { const i = pad.read(sim, h, view.yaw, dt); foe = i.foe; view.lookAt(sim, i.aim, foe); return i; }
    const k = (...c: string[]) => c.some(x => keys.has(x)) ? 1 : 0;
    view.yaw += (k('KeyZ') - k('KeyC')) * 1.6 * dt; // Z、C 轉動鏡頭
    const kx = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), ky = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown');
    const i: Input = { ...idle(view.point(sim)), ...(pad.drive === 'car' ? wheelKeys(kx, ky) : steer(sim, keyStick(kx, ky, view.yaw), h, dt)), fire: mouse.l, net: mouse.r, crouch: !!k('ShiftLeft', 'ShiftRight'), dash }; dash = false; return i;
  }

  // ---------- 介面 ----------
  let sayT = 0; const say = (t: string, sub = '', ms = 2400) => { $('say-main').textContent = say2(t); $('say-sub').textContent = say2(sub); $('say').hidden = false; clearTimeout(sayT); sayT = window.setTimeout(() => { $('say').hidden = true; }, ms); };
  const float = (x: number, z: number, text: string, color: string, big = false) => { const p = view.project(x, ground(x, z) + 5, z); if (!p) return; const d = document.createElement('b'); d.textContent = text; d.className = big ? 'big' : ''; d.style.cssText = `left:${p.x}px;top:${p.y}px;color:${color}`; $('floats').append(d); setTimeout(() => d.remove(), 900); };
  $('legend').append(...legend.filter(l => chapter.trade || (l[0] !== 'gate' && l[0] !== 'mat')).map(([s, c, h, t]) => { const d = document.createElement('span'); d.append(legendIcon(s, c, h), t); return d; }));
  const tags = new Map<number, HTMLElement>(), radar = $<HTMLCanvasElement>('radar'), rc = radar.getContext('2d')!; let spilt = 0; const signs = new Map<object, HTMLElement>();
  for (const el of document.querySelectorAll<HTMLElement>('[data-raid]')) el.hidden = !C.raid.on; // 關掉領地遇襲時，說明和捷徑一起收起來
  const nth = () => '零一二三四五六七八九'[sim.raid.wave];
  let slow = 0, spoils = ''; const bill = () => { const b = sim.raid.bill; return materials.filter(el => b[el]).map(el => `${materialName[el]} ${b[el]} 份`).join('、'); };
  /** 從領地看出去，在畫面的哪一邊 */
  const facing = (p: { x: number; z: number }) => { const dx = p.x - home.x, dz = p.z - home.z, x = dx * Math.cos(view.yaw) - dz * Math.sin(view.yaw), y = dx * Math.sin(view.yaw) + dz * Math.cos(view.yaw); return Math.abs(x) > Math.abs(y) ? x > 0 ? '右邊' : '左邊' : y > 0 ? '下方' : '上方'; };
  function onEvents(evs: Ev[]) {
    for (const e of evs) {
      if (e.t === 'pickup') { if (e.kind !== 'repair' && e.kind !== 'cell') float(e.x, e.z, `${materialName[e.kind]} +${e.n}`, css(matColor(e.kind)), true); }
      else if (e.t === 'home') { const got = materials.filter(el => e.got[el]).map(el => `${materialName[el]} ${e.got[el]}`).join('、'); if (!chapter.trade) continue; brought = got ? `帶回：${got}` : ''; if (sim.raid.state === 'omen') brought = `你一路太吵，第${nth()}波魔法師循著聲音跟來了，離開工作台後 ${C.raid.omen} 秒就到。他們會搶存著的材料；車被打壞的話，最後做的升級會受損。${brought}`; if (e.fresh || nodes.some(n => sim.status(n.id) === 'ok')) openShop(); }
      else if (e.t === 'raidOmen') say(sim.raid.wave < 2 ? '號角聲，有一隊魔法師找到你的領地了' : sim.raid.last ? '號角聲，最後一波，人最多也最強' : `號角聲，第${nth()}波來了，比上次更強`, `${facing(e)}有火光。他們要搬走你存的材料，守在黃圈旁邊`, 6500);
      else if (e.t === 'raidNext') say(sim.raid.final ? '最後一組人快到了，隊長帶著護盾' : '第二組人快到了', `${facing(e)}有火光`, 3500);
      else if (e.t === 'raidGrab') float(e.x, e.z, '在搬你的材料', '#ff8a66', true);
      else if (e.t === 'raidLoot') { float(e.x, e.z, `扛走 ${e.n} 份`, '#ff8a66', true); say('材料被扛走了，快追', '在他離開之前打倒他，就搶得回來。小地圖上閃白光的就是他', 4000); }
      else if (e.t === 'raidSaved') float(e.x, e.z, `搶回 ${e.n} 份`, '#ffd24a', true); else if (e.t === 'raidGone') say(`${e.n} 份材料被帶走了`, '', 2500);
      else if (e.t === 'raidEnd') { const R = sim.raid, back = R.back ? `，搶回 ${R.back} 份` : ''; if (e.outcome === 'fell') { spoils = `${R.lost.length ? `他們搬走了${bill()}。` : ''}${R.harmed ? `「${node(R.harmed).name}」受損，暫時沒有作用，在工作台花 1 份材料就能修好。` : ''}` || '這次沒有損失。'; } else { slow = performance.now() + 1100; say(e.outcome === 'held' ? R.last ? '三波都過去了，領地守住了' : '守住領地了' : '他們退走了', `${e.outcome === 'held' ? `打倒 ${R.down} 個${back}，材料一份都沒少` : `打倒 ${R.down} 個${back}，被搬走${bill()}`}。車修好了，他們掉的材料撿起來就能用${R.last ? '。之後他們不會再來了' : ''}`, 8000); } }
      else if (e.t === 'spot') caught++;
      else if (e.t === 'work') tip('work', true, '拆越久越大聲，壓低就停手躲好');
      else if (e.t === 'stolen') { float(e.x, e.z, '到手', '#7ff6ff', true); }
      else if (e.t === 'lit') tip('lamp', true, '燈光照得穿迷彩，躲到房子或牆後面');
      else if (e.t === 'bell') say('鐘響了，整個村子都醒了', '別戀戰，快走。封印亮著，領地也藏不住你', 4500);
      else if (e.t === 'cooled') tip('cooled', true, '封印熄了，甩掉他就能回領地');
      else if (e.t === 'fitted') setTimeout(() => { if (sim.heist?.state === 'home') booty(); }, 1500);
      else if (e.t === 'spill') spilt = e.n;
      else if (e.t === 'respawn') { if (sim.raid.state === 'done' && sim.raid.harmed) say(`「${node(sim.raid.harmed).name}」受損了`, '回工作台修'); }
      else if (e.t === 'throw') { if (e.grade === 'perfect' || sim.stats.reflect >= 3) { saved.learned = true; save(); } if (e.grade === 'perfect') float(e.x, e.z, '金色', '#ffd24a', true); }
      else if (e.t === 'hit' && e.damage >= 9) float(e.x, e.z, String(Math.round(e.damage)), '#fff');
      else if (e.t === 'hear') float(e.x, e.z, '？', '#ffb45a', true);
      else if (e.t === 'counter') { if (!known.includes(e.el)) { known.push(e.el); saved.known = known; save(); } }
      else if (e.t === 'block') tip('ward', true, '有護盾的，先接他一招再撞');
      else if (e.t === 'empty') tip('rest', true, '能量不足，接招就能補');
      else if (e.t === 'store') { if (e.n >= C.cannon.full) tip('cannon', true, '蓄能砲滿了，重新按一次左鍵'); }
      else if (e.t === 'bossHit') { if (e.damage >= 9) float(e.x, e.z, String(Math.round(e.damage)), '#ffd24a', true); }
      else if (e.t === 'gateOpen') say('石門打開了', '', 4000);
      else if (e.t === 'die') { setTimeout(() => { if (sim.phase === 'dead') { $('dead-text').textContent = spilt ? `${spilt} 份材料掉在原地，開回去就能撿` : sim.heist?.state === 'dropped' ? '藍圖箱掉在原地，開回去就能撿' : ''; if (spoils) $('dead-text').textContent = `領地沒守住。${spoils}${sim.raid.harmed ? '其他升級都還在。' : '做好的升級都還在。'}${spilt ? `身上的 ${spilt} 份材料掉在領地裡。` : ''}`; $('dead-text').textContent = say2($('dead-text').textContent!); spoils = ''; show('dead'); } }, 1300); }
      else if (e.t === 'win') { const s = sim.stats, m = Math.floor(sim.time / 60), rows: [string, string][] = [['用時', `${m} 分 ${Math.floor(sim.time % 60)} 秒`], ['射回火球', `${s.reflect} 次，金色 ${s.perfect} 次`], ['打碎滾石', `${s.smash} 次`], ['扛過龍捲風', `${s.wind} 次`], ['接住閃電', `${s.charge} 次`], ['偷襲', `${s.sneak} 次`], ['衝撞', `${s.ram} 次，充能 ${s.power} 次`], ['打倒魔法師', `${s.kill} 個`], ['打破護盾', `${s.broke} 次`], ['回領地', `${s.trips} 趟`], ['甩掉大巫師', `${s.escape} 次`], ...(C.raid.on ? [['守領地', sim.raid.record.length ? `${sim.raid.record.length} 波，守住 ${sim.raid.record.filter(r => r.outcome !== 'fell').length} 波，被搬走 ${sim.raid.record.reduce((n, r) => n + r.lost, 0)} 份` : '沒有遇到'] as [string, string]] : []), ['做好的升級', `${sim.modules.size + sim.broken.size} 個`], ['車體全毀', `${sim.deaths} 次`]]; $('score').replaceChildren(...rows.flatMap(([a, b]) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; })); show('won'); }
      if (e.t === 'die') spilt = evs.some(e => e.t === 'spill') ? spilt : 0;
      if (e.t === 'hurt') { $('hurt').classList.remove('on'); void $('hurt').offsetWidth; $('hurt').classList.add('on'); }
    }
  }
  /** 一排排的成績 */
  const score = (id: string, rows: [string, string][]) => $(id).replaceChildren(...rows.flatMap(([a, b]) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; }));
  /** 把藍圖帶回領地：裝好了，告訴他多了什麼能力，開出去就能用 */
  const booty = () => { const J = sim.heist!, up = node(J.loot); $('loot-name').textContent = `${up.name}裝好了`; $('loot-text').textContent = say2(up.text); score('loot-score', [['用時', `${Math.floor(sim.time / 60)} 分 ${Math.floor(sim.time % 60)} 秒`], ['拆箱', `動手 ${J.tries} 次`], ['被發現', `${caught} 次`], ['被燈照到', `${sim.lampTimes} 次`], ['被追', `${Math.round(J.chased)} 秒`], ['車體全毀', `${sim.deaths} 次`]]); show('loot'); $('ride').focus(); };
  let wasGold = false, wasRock = false;
  /** 教學：每一種這輩子只出現一次，換一局也不會再出現；畫面上已經有別的文字時先等等 */
  const tip = (id: string, when: boolean, text: string) => { saved.tips ??= []; if (!when || saved.tips.includes(id) || !$('say').hidden || !$('warn').hidden) return; saved.tips.push(id); save(); say(text, '', 4500); fresh = { id, at: performance.now() }; };
  /** 正在顯示的教學。還沒看滿兩秒就被接招的字蓋掉的話不算教過，之後再補一次 */
  let fresh: { id: string; at: number } | null = null;
  const cut = () => { if (!fresh) return; if (performance.now() - fresh.at < 2000) { saved.tips = saved.tips!.filter(t => t !== fresh!.id); save(); $('say').hidden = true; } fresh = null; };
  function coach() {
    if (sim.hunter.state !== 'away' || sim.raid.on) return; // 大巫師在的時候、守家的時候不插嘴
    if (sim.heist) return; // 第二章的提示都跟著事件走
    const c = sim.car, idleFoe = sim.mages.filter(m => m.state === 'patrol' || m.state === 'search'), dist = (m: { x: number; z: number }) => Math.hypot(m.x - c.x, m.z - c.z);
    tip('power', c.charged > 0, '車頭燒紅了，按空白鍵撞他');
    tip('mats', idleFoe.some(m => dist(m) < 40), '打倒魔法師會掉材料，帶回領地換升級');
    tip('raid', sim.raid.armed && sim.load > 0 && sim.hunter.stir >= C.raid.loud, '動靜太大，回家會有人跟來');
    tip('scout', idleFoe.some(m => dist(m) < 31), '按住 Shift 壓低，看得到他的視線');
    tip('stab', c.crouch && idleFoe.some(m => dist(m) < 24), '繞到正後方開槍最痛');
    tip('stir', sim.hunter.stir > 45 && sim.hunter.state === 'away', '動靜滿了，大巫師就會來');
    tip('rune', bandOf(c.x, c.z) === 2, '深處有護盾的，會掉古符石');
  }
  const bar = (id: string, v: number) => { $(id).style.transform = `scaleX(${Math.max(0, Math.min(1, v))})`; };
  let beat = 0;
  /** 畫面上方的動靜條。大巫師來了之後，改成顯示他在做什麼 */
  function stalk() {
    const Q = sim.raid; if (Q.on) { const n = Q.next, box = $('stir'), thief = Q.foes.filter(m => m.raid!.sack.length).length, grab = Q.foes.some(m => m.raid!.grab > 0); box.className = 'raid'; $('boss').hidden = true; $('stir-text').textContent = Q.state === 'omen' ? `第${nth()}波 ${Math.ceil(n!.t)} 秒後攻進來，${facing(n!)}` : thief ? `快追，材料被扛走了。還有 ${Q.left} 個` : grab ? `有人在搬材料。還有 ${Q.left} 個` : `第${nth()}波，還有 ${Q.left} 個`; bar('stir-bar', Q.state === 'omen' ? n!.t / C.raid.omen : Q.left / Q.size); return; }
    const H = sim.hunter, box = $('stir'), away = H.state === 'away', loud = Q.armed && sim.load > 0 && H.stir >= C.raid.loud, text = { away: loud ? `動靜${H.calming > 0 ? ' ▼' : ''} 現在回家會有人跟來` : H.calming > C.stir.calm ? '動靜 ▼▼ 迷彩中，快速下降' : H.calming > 0 ? '動靜 ▼ 下降中' : '動靜', omen: '他要來了，快離開躲好', search: '他在找你', hunt: '被他盯上了', stun: sim.modules.has('core') ? '他停住了，快打' : '他停住了，快跑', leave: '他走遠了', dead: '森林安靜下來了' }[H.state];
    $('stir-text').textContent = text; box.className = H.state === 'hunt' ? 'hunt' : away ? H.calming > 0 ? H.calming > C.stir.calm ? 'calm fast' : 'calm' : H.stir > 60 ? 'loud' : '' : 'near'; bar('stir-bar', away ? H.stir / 100 : H.state === 'omen' ? 1 - H.t / (H.duel ? C.boss.omen : C.hunter.omen) : H.state === 'search' ? 1 - H.t / (H.duel ? C.boss.guard : C.hunter.patience) : H.state === 'stun' ? H.t / (sim.modules.has('core') ? C.boss.stun : C.hunter.stun) : H.state === 'dead' ? 0 : 1);
    const p = H.here ? view.project(H.x, ground(H.x, H.z) + 9.5, H.z) : null, tag = $('boss'); tag.hidden = !p; if (p) { const right = app.clientWidth - (tall ? p.y < 215 ? 170 : 50 : touch && p.y < 190 ? 260 : 60); // 手機右上角是小地圖，名牌不要疊上去
      tag.style.transform = `translate(${Math.max(60, Math.min(right, p.x))}px,${Math.max(tall ? 178 : touch ? 104 : 130, Math.min(app.clientHeight - 20, p.y))}px) translate(-50%,-100%)`; $('boss-life').hidden = !sim.modules.has('core'); bar('boss-hp', H.hp / C.boss.hp); bar('boss-bar', H.state === 'stun' ? 1 : H.stagger / 100); $('boss-safe').hidden = sim.modules.has('core'); { const all = sim.modules.has('core') ? C.boss.stun : C.hunter.stun, on = C.hunter.wake && H.state === 'stun', soon = H.t < 1.2, w = $('wake'); w.hidden = !on; if (on) { w.classList.toggle('soon', soon); w.classList.toggle('side', !!p && p.y < (tall ? 178 : touch ? 104 : 130) + 76); /* 他太靠近畫面上緣時，改放在名牌旁邊 */ w.style.setProperty('--k', String(Math.max(0, H.t / all))); $('wake-n').textContent = String(Math.max(1, Math.ceil(H.t))); } } // 快醒的 1.2 秒變紅，差不多是衝過去來不及的時間
      $('boss-text').textContent = H.state === 'search' && H.sense > 0.02 ? `察覺 ${Math.round(Math.min(1, H.sense) * 100)}%` : ''; } // 追殺、停住了，上方的條已經寫了，這裡不再重複
  }
  /** 左上角：身上帶的材料，和裝好的升級 */
  let gearKey = '';
  function gear() {
    const key = [...sim.modules, '|', ...sim.broken, sim.car.cells, sim.car.steam, '|', ...materials.map(el => sim.carry[el])].join(), box = $('gear'); if (key === gearKey) return; gearKey = key; box.replaceChildren();
    if (sim.load) { const d = document.createElement('div'); d.className = 'haul'; d.append(...materials.filter(el => sim.carry[el]).map(el => chip(el, sim.carry[el]))); box.append(d); }
    for (const id of sim.broken) { const d = document.createElement('div'); d.className = 'harm'; add(d, 'b', node(id).name); add(d, 'span', '受損，回工作台修'); box.append(d); }
    // 只列名字，正在用的才多附一句現在的狀態。這一章的升級一開始就裝好、不會變的話，就不列
    if (sim.modules.size && chapter.trade) add(box, 'p', [...sim.modules].map(id => id === 'cannon' && sim.car.cells ? `${node(id).name} ${sim.car.cells}／${C.cannon.full}` : node(id).name).join('、'));
  }
  /** 離石門多遠 */
  const away = () => Math.round(Math.hypot(sim.world.gate.x - sim.car.x, sim.world.gate.z - sim.car.z));
  /** 手機按鈕的狀態：哪個現在有用就亮哪個 */
  function thumbs() {
    const c = sim.car, t = sim.threat(), now = !!t?.near && !c.net && sim.slots > 0 && c.overheated <= 0, gold = sim.orbAim()?.grade === 'perfect', set = (id: string, cls: string, on: boolean) => $(id).classList.toggle(cls, on);
    set('t-net', 'now', now || gold); set('t-net', 'off', c.overheated > 0 || (sim.slots <= 0 && !sim.orb)); set('t-dash', 'off', c.thrust < 1); set('t-dash', 'now', c.charged > 0); set('t-low', 'held', c.crouch); set('t-fire', 'off', c.energy < C.gun.energy); set('t-fire', 'now', c.cells >= C.cannon.full);
    $('t-net-text').textContent = sim.orb ? '放開射回' : sim.gust ? '按住' : '接招'; $('t-shop').hidden = !sim.safe || !chapter.trade;
  }
  function hud() {
    const c = sim.car; bar('b-hp', c.hp / C.car.hp); bar('b-en', c.energy / 100); bar('b-th', c.thrust / C.car.dashCharges); bar('b-he', c.overheated > 0 ? 1 : c.heat / 100); $('k-dash').classList.toggle('lit', c.charged > 0); $('b-en').classList.toggle('over', c.overload > 0); $('row-he').classList.toggle('hot', c.heat > 65 || c.overheated > 0);
    $('left').textContent = sim.heist ? sim.heist.task : sim.raid.on ? `領地存著 ${materials.reduce((n, el) => n + sim.store[el], 0)} 份材料` : sim.gateOpen ? `石門開了，跟著燈籠走，${away()} 公尺` : sim.modules.has('core') ? `到石門前打敗大巫師，${away()} 公尺` : sim.branches >= CORE_BRANCHES ? '目標：回領地做破咒核心' : `目標：破咒核心，分支 ${sim.branches}／${CORE_BRANCHES}`; gear(); stalk(); { const J = sim.heist; if (J && J.state === 'set' && J.near && J.locked && !c.crouch) tip('locked', true, '有人在打你，箱子鎖住了，先甩掉他'); } $('k-e').hidden = !sim.safe || !chapter.trade; $('k-dash').classList.toggle('off', c.thrust < 1); $('k-net').classList.toggle('off', c.overheated > 0 || (sim.slots <= 0 && !sim.orb));
    $('hide').textContent = sim.raid.state === 'omen' && sim.safe ? '他們快到了。按 E 還能用工作台，花掉的材料就搶不走' : sim.raid.state === 'fight' ? sim.inHome ? '領地正被攻擊，藏不住你，也不能修車' : '' : ''; $('hide').textContent = say2($('hide').textContent!); $('hide').hidden = !$('hide').textContent; if (touch) thumbs();
    // 來襲提示
    let hold = 0; const o = sim.orbAim(), t = sim.threat(), w = $('warn'), gold = '#ffd24a', warn = (sign: string, text: string, color: string, now = false) => { w.hidden = false; w.classList.toggle('now', now); w.style.setProperty('--c', color); $('warn-sign').textContent = sign; $('warn-text').textContent = say2(text); $('warn-text').hidden = !text; w.classList.toggle('busy', sim.slots <= 0 && !o && !sim.gust || c.overheated > 0); }, first = (el: Element, text: string) => known.includes(el) ? '' : text; // 接成功過一次的魔法，之後只剩圖示
    if (o) { const hit = o.grade === 'perfect'; if (hit && !wasGold) snd.tick(); wasGold = hit; warn('轉', saved.learned ? '' : hit ? '現在放開' : '繞到金色再放開', hit ? gold : '#ff8a3c', hit); }
    else if (sim.gust) { wasGold = false; hold = sim.gust.held / sim.windHold; warn('風', first('wind', '繼續按住'), '#35d67a', true); }
    else if (t) { const i = elementInfo[t.el]; if (t.el === 'stone' && t.near && !wasRock) snd.tick(); wasRock = t.el === 'stone' && t.near; wasGold = false; if (sim.slots <= 0 || c.overheated > 0) warn(i.sign, '', css(i.color)); else if (t.near && !c.net) warn(i.sign, first(t.el, t.el === 'fire' || t.el === 'wind' ? '現在按住右鍵' : '現在按右鍵'), gold, true); else warn(i.sign, first(t.el, i.tip), css(i.color)); } else { w.hidden = true; wasGold = false; }
    $('warn-bar').style.transform = `scaleX(${Math.min(1, hold)})`; { const busy = !w.hidden && !!$('warn-text').textContent; $('say').classList.toggle('wait', busy); if (busy) cut(); } $('acts').classList.toggle('known', !!saved.learned); coach(); // 同一時間最多一則：接招的字優先
    // 魔法師頭上的牌子
    for (const m of sim.mages) {
      let el = tags.get(m.id); const d = Math.hypot(m.x - c.x, m.z - c.z), p = m.state !== 'dead' && m.state !== 'hidden' && d < 60 && (sim.spots(m.x, m.z) || !!m.point || (!!m.raid && d < 46) || sim.senses(m)) ? view.project(m.x, ground(m.x, m.z) + 4.5, m.z) : null; if (!p) { if (el) el.hidden = true; continue; }
      if (!el) { el = document.createElement('div'); el.innerHTML = '<span></span><i><u></u></i><em></em><i class="cast"><u></u></i>'; el.style.setProperty('--c', css(elementInfo[m.el].color)); el.children[0].textContent = elementInfo[m.el].sign; tags.set(m.id, el); $('tags').append(el); }
      el.hidden = false; el.style.transform = `translate(${p.x}px,${p.y > 0 && Math.abs(p.x - app.clientWidth / 2) < 220 ? Math.max(touch ? 64 : 118, p.y) : p.y}px) translate(-50%,-100%)`; (el.querySelector('u') as HTMLElement).style.transform = `scaleX(${m.hp / (m.raid?.full ?? (m.level > 1 ? C.shield.hp : C.mage.hp))})`; const mark = m.raid?.sack.length ? `扛著 ${m.raid.sack.length} 份` : m.raid?.grab ? `搬 ${Math.round(m.raid.grab / C.raid.grab * 100)}%` : m.state !== 'alert' && m.state !== 'stun' && m.sense > 0.02 ? `察覺 ${Math.round(m.sense * 100)}%` : ''; el.children[2].textContent = mark;
      { const cast = el.children[3] as HTMLElement, on = m.state === 'alert' && m.cast > 0; cast.hidden = !on; if (on) { const all = C.spells[m.el].windup; (cast.children[0] as HTMLElement).style.transform = `scaleX(${Math.min(1, m.cast / all)})`; cast.classList.toggle('now', m.el === 'bolt' && m.cast > all - 0.5); } } // 唱咒的讀條，滿了就出手。閃電沒有飛行時間，最後半秒變金色就是該接招了
    } for (const [id, el] of tags) if (!sim.mages.some(m => m.id === id)) { el.remove(); tags.delete(id); }
    // 地上東西的名字，靠近才顯示
    for (const q of sim.world.pickups) { let el = signs.get(q); const near = !q.taken && Math.hypot(q.x - c.x, q.z - c.z) < 17, p = near ? view.project(q.x, ground(q.x, q.z) + 2.6, q.z) : null; if (!p) { if (el) { el.remove(); signs.delete(q); } continue; }
      if (!el) { el = document.createElement('p'); el.style.color = q.kind === 'repair' ? '#ff9a7a' : q.kind === 'cell' ? '#9ff4ff' : css(matColor(q.kind)); signs.set(q, el); $('tags').append(el); } el.textContent = q.kind === 'repair' ? c.hp >= C.car.hp ? '修理包，車體已滿' : '修理包' : q.kind === 'cell' ? c.energy >= C.energy.max ? '電池，能量已滿' : '電池' : `${materialName[q.kind]} ${q.n ?? 1}`; el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-100%)`; }
    for (const [q, el] of signs) if (!sim.world.pickups.includes(q as never)) { el.remove(); signs.delete(q); }
    // 小地圖：方向和畫面一致，下面寫出現在最該去哪
    { const to = goal(sim); drawRadar(rc, radar.width, sim, view.yaw, to, touch); $('goal').textContent = to?.text ?? ''; if (to) $('goal').style.color = to.color === '#ff5a32' ? '#ff8a66' : to.color; }
    $('cross').classList.toggle('off', !sim.inArc(c.aim) && !c.net && !sim.orb); { let at: { x: number; y: number } | null = view.cursor; if (touch) at = foe && view.project(foe.x, ground(foe.x, foe.z) + 1.8, foe.z); $('cross').hidden = !at; if (at) $('cross').style.transform = `translate(${at.x}px,${at.y}px)`; }
  }

  // ---------- 主迴圈 ----------
  let last = performance.now(), acc = 0, paused = false;
  /** 第一次遇到火球、滾石、龍捲風時，到了該按右鍵的瞬間放慢時間；接成功過一次就不再放慢 */
  const lesson = () => {
    if (performance.now() < slow) return 0.3; // 守住的那一刻放慢
    const c = sim.car, S = sim.stats; saved.done ??= []; for (const [el, n] of [['stone', S.smash], ['wind', S.wind]] as const) if (n > 0 && !saved.done.includes(el)) { saved.done.push(el); save(); }
    if (!saved.learned && sim.orb) return 0.55; if (touch && sim.orb) return 0.75; // 手機抓著火球時稍微放慢，拇指才來得及放
    const t = sim.threat(); if (!t?.near || c.net || sim.slots <= 0 || c.overheated > 0) return 1;
    return t.el === 'fire' && !saved.learned ? 0.12 : (t.el === 'stone' || t.el === 'wind') && !saved.done.includes(t.el) ? 0.2 : 1;
  };
  function tick(dt: number, custom?: Input, real = dt) {
    const t0 = performance.now();
    if (mode === 'play' || custom) { const i = custom ?? input(dt); acc += dt * (custom ? 1 : lesson()); for (; acc >= 1 / 60; acc -= 1 / 60) { sim.step(1 / 60, i); i.dash = false; } }
    const t1 = performance.now(), evs = sim.events; sim.events = []; view.play(evs, sim); if (calm) view.shake = 0; view.draw(sim, dt); const t2 = performance.now(); snd.react(evs); if (mode === 'play' || evs.length) log.step(evs, mode === 'play' ? dt : 0, mode === 'play' ? real : 0); onEvents(evs); if (mode !== 'title') hud();
    const c = sim.car, on = mode === 'play' ? 1 : 0; const near = sim.hunter.here ? Math.max(0, 1 - Math.hypot(sim.hunter.x - c.x, sim.hunter.z - c.z) / 45) : 0; if (on && near > 0 && (beat -= dt) <= 0) { beat = 1.15 - near * 0.65; snd.heart(); } snd.level('dread', on * sim.hunter.dread * 1.6); snd.level('wind', 0.05 + 0.12 * sim.hunter.dread); snd.level('engine', on * (0.12 + Math.hypot(c.vx, c.vz) * 0.029)); snd.level('net', on * (c.net ? 0.25 + c.heat * 0.004 : 0)); snd.level('storm', on * (sim.shots.some(s => s.kind === 'wind') ? 0.5 : 0));
    if (meter.on) { const I = view.renderer.info, heap = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize ?? 0; meter.work({ sim: t1 - t0, draw: t2 - t1, ui: performance.now() - t2, programs: I.programs?.length ?? 0, textures: I.memory.textures, models: I.memory.geometries, heap, evs, quality: changed }); changed = false; }
  }
  function frame(time: number) {
    requestAnimationFrame(frame); if (paused) return; const raw = (time - last) / 1000; last = time; tick(Math.min(0.05, raw), undefined, raw);
    meter.frame(raw * 1000, mode === 'play', () => `${view.real ? '寫實版' : '像素版'}，畫質${saved.quality === undefined ? '自動，現在是' : '固定'}${steps[now()].name}，${view.renderer.domElement.width}×${view.renderer.domElement.height}，${browser}`);
    if (mode === 'play' && saved.quality === undefined && raw < 0.5 && auto.push(raw * 1000) !== null) refit();
  }
  addEventListener('resize', () => { const was = tall; fit(); if (tall !== was) { pad.reset(); myZoom(); } refit(); }); refit(); log.start(sim, about()); $('load').hidden = true; show('title'); if (!touch) $('go').focus();
  Object.assign(window, { __game: { get sim() { return sim; }, get view() { return view; }, setStyle, tick, show, log, pad, get touch() { return touch; }, get turned() { return turned; }, get tall() { return tall; }, stop() { paused = true; }, idle, dirX, dirZ, RADIUS } }); requestAnimationFrame(t => { last = t; frame(t); });
}
// 先讓「正在長出森林」顯示出來，再做比較花時間的生成
requestAnimationFrame(() => setTimeout(() => { try { boot(); } catch (e) { $('load').textContent = '這個瀏覽器打不開 3D 畫面，請換最新版 Chrome 或 Safari，並確認有開啟硬體加速。'; console.error(e); } }, 30));
