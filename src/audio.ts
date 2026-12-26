/** 聲音全部即時合成，不用任何音檔。 */
import type { Ev } from './sim';
let ac: AudioContext | null = null, out: GainNode; export let muted = false; const loops: Record<string, GainNode> = {};
export function wake() {
  if (ac) { void ac.resume(); return; } try { ac = new AudioContext(); } catch { return; } out = ac.createGain(); out.gain.value = muted ? 0 : 0.5; out.connect(ac.destination);
  const loop = (name: string, freq: number, type: BiquadFilterType, q = 0.7) => { const s = ac!.createBufferSource(), f = ac!.createBiquadFilter(), g = ac!.createGain(); s.buffer = buf(2, false); s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(); loops[name] = g; };
  loop('wind', 320, 'lowpass'); loop('engine', 95, 'lowpass', 4); loop('net', 900, 'bandpass', 12); loop('dread', 58, 'bandpass', 5); loop('storm', 480, 'bandpass', 2);
}
export function mute(v: boolean) { muted = v; if (ac) out.gain.value = v ? 0 : 0.5; }
export function level(name: string, v: number) { if (ac) loops[name].gain.setTargetAtTime(v, ac.currentTime, 0.08); }
const noises = new Map<string, AudioBuffer>();
/** 雜訊算一次就留著重複用，不要每次出聲都重算 */
function buf(len: number, decay = true) { const key = `${len}${decay}`, old = noises.get(key); if (old) return old; const b = ac!.createBuffer(1, ac!.sampleRate * len, ac!.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (decay ? (1 - i / d.length) ** 2 : 1); noises.set(key, b); return b; }
function hiss(freq: number, len: number, vol: number, type: BiquadFilterType = 'lowpass') { if (!ac) return; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf(len); f.type = type; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(); }
function tone(from: number, to: number, len: number, vol: number, type: OscillatorType = 'square', wait = 0) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + wait; o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len); g.gain.setValueAtTime(0.0001, ac.currentTime); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len); }
/** 一小段沒有音高的摩擦聲：慢慢起來、慢慢下去，每次從雜訊的不同地方開始，所以不會重複 */
function scuff(freq: number, q: number, rise: number, len: number, vol: number, wait = 0) {
  if (!ac) return; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + wait; s.buffer = buf(2, false); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + rise); g.gain.exponentialRampToValueAtTime(0.0005, t + len); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 1.4, len + 0.02);
}
const CARGO = 1.3; // 貨物聲整體多大聲
let shift = 0; // 下一次可以出聲的時間
/** 車上綁著的貨跟著顛簸晃：帆布和繩子的摩擦聲，底下墊一點木箱悶響。全部用雜訊做，和輪子的聲音同一種質地，聽不出音高。
 *  n 是帶了幾份：越多越密，間隔忽長忽短，聽起來像一堆東西各晃各的，不是固定的拍子。變密時每一聲放輕，整體音量不變 */
function cargo(n: number) {
  if (!ac || ac.currentTime < shift) return; const r = Math.random, k = Math.min(1, n / 10), gap = 0.95 / (1 + n * 0.42), soft = Math.min(1, Math.sqrt(gap / 0.42)), len = 1 - k * 0.4; shift = ac.currentTime + gap * (0.45 + r() * 1.1);
  scuff(380 + r() * 420, 0.8, (0.05 + r() * 0.05) * len, (0.3 + r() * 0.16) * len, (0.16 + k * 0.14) * soft * CARGO); scuff(110 + r() * 80, 1.1, 0.012, 0.15 * len, (0.5 + k * 0.5) * soft * CARGO, r() * 0.07); if (r() < 0.3 + k * 0.3) scuff(1500 + r() * 700, 1.4, 0.03, 0.13, (0.05 + k * 0.04) * soft * CARGO, 0.08 + r() * 0.12);
}
const castTone = { fire: 180, water: 320, stone: 90, wind: 420, bolt: 640 };
export const tick = () => tone(1400, 1400, 0.05, 0.12, 'triangle');
/** 被追時的心跳 */
export const heart = () => { tone(62, 44, 0.14, 0.7, 'sine'); tone(56, 40, 0.16, 0.5, 'sine', 0.2); };
export function react(evs: Ev[]) {
  for (const e of evs) switch (e.t) {
    case 'shoot': tone(900, 260, 0.08, 0.1); break;
    case 'empty': tone(140, 110, 0.08, 0.2); break;
    case 'counter': tone(330, 660, 0.3, 0.22, 'sawtooth'); tone(990, 1320, 0.4, 0.18, 'sine', 0.08); break;
    case 'ram': if (e.power) { tone(60, 28, 0.6, 1, 'triangle'); hiss(900, 0.5, 1.4, 'bandpass'); } hiss(240, 0.35, e.boss ? 1.4 : 2); tone(105, 34, 0.32, 0.9, 'triangle'); tone(740, 520, 0.12, 0.3, 'square'); if (e.boss) tone(196, 185, 1.4, 0.35, 'sine'); break;
    case 'bump': tone(140, 90, 0.12, 0.3, 'triangle'); break;
    case 'dash': hiss(700, 0.35, 0.7, 'bandpass'); break;
    case 'catchFire': tone(220, 880, 0.25, 0.3, 'sine'); hiss(1600, 0.2, 0.4, 'bandpass'); break;
    case 'throw': hiss(500, 0.5, 0.9); if (e.grade === 'perfect') { tone(660, 660, 0.14, 0.25, 'triangle'); tone(990, 990, 0.3, 0.25, 'triangle', 0.09); } else tone(300, 120, 0.3, 0.3, 'sawtooth'); break;
    case 'smash': hiss(300, 0.6, 1.6); tone(120, 40, 0.35, 0.6, 'triangle'); break;
    case 'early': hiss(260, 0.5, 1.4); tone(110, 45, 0.3, 0.5, 'sawtooth'); break;
    case 'hear': tone(420, 560, 0.18, 0.18, 'sine'); tone(560, 700, 0.2, 0.16, 'sine', 0.16); break;
    case 'hurt': hiss(220, 0.45, 1.4); tone(150, 50, 0.3, 0.4, 'sawtooth'); break;
    case 'fizzle': if (e.kind !== 'bullet' && e.kind !== 'shard') hiss(420, 0.4, 0.7); break;
    case 'interrupt': tone(500, 90, 0.3, 0.3); break;
    case 'sneak': tone(330, 330, 0.1, 0.25, 'triangle'); tone(495, 495, 0.2, 0.25, 'triangle', 0.08); break;
    case 'kill': hiss(900, 0.9, 0.7, 'bandpass'); tone(400, 60, 0.8, 0.35, 'sawtooth'); break;
    case 'cast': tone(castTone[e.el], castTone[e.el] * 2.2, 1.1, 0.13, 'sine'); break;
    case 'spot': case 'appear': tone(700, 700, 0.08, 0.2); tone(1050, 1050, 0.16, 0.2, 'square', 0.09); break;
    case 'ward': if (e.ram) { tone(300, 210, 0.4, 0.4, 'sine'); hiss(700, 0.2, 1); } else tone(900, 760, 0.07, 0.1, 'sine'); break;
    case 'block': tone(220, 140, 0.5, 0.5, 'sine'); tone(620, 590, 0.6, 0.16, 'sine'); hiss(500, 0.3, 1.4); break;
    case 'break': [880, 660, 495, 370].forEach((f, i) => tone(f, f * 0.7, 0.3, 0.2, 'triangle', i * 0.04)); hiss(3000, 0.5, 1.2, 'highpass'); break;
    case 'home': [330, 440, 554].forEach((f, i) => tone(f, f, 0.5, 0.16, 'triangle', i * 0.1)); hiss(300, 0.4, 0.6); break;
    case 'soakUp': tone(700, 240, 0.22, 0.35, 'sine'); tone(500, 180, 0.22, 0.3, 'sine', 0.12); break;
    case 'charge': if (e.stored) { tone(200, 1600, 0.5, 0.2, 'sine'); scuff(900, 1.5, 0.3, 0.45, 0.3); } else { for (let i = 0, t = 0; t < 1.1; i++, t += 0.04 + Math.random() * 0.05 + i * 0.006) scuff(2200 + Math.random() * 2600, 1.2, 0.002, 0.035, 0.9 * (1 - t / 1.4), t); tone(110, 60, 0.7, 0.16, 'sawtooth'); } break; // 集電塔：一口氣吸進去。沒有：劈啪漏電
    case 'bolt': hiss(3500, 0.5, 1.2, 'highpass'); hiss(160, 1.1, 1.5); break;
    case 'overheat': hiss(1200, 0.8, 1); tone(300, 60, 0.6, 0.4, 'sawtooth'); break;
    case 'noDash': tone(110, 80, 0.1, 0.2); break;
    case 'cloak': tone(1800, 2600, 0.35, 0.08, 'sine'); tone(2400, 1200, 0.5, 0.06, 'triangle', 0.12); break;
    case 'windGrab': tone(180, 520, 0.25, 0.35, 'triangle'); hiss(900, 0.4, 0.6, 'bandpass'); break;
    case 'windSlip': tone(480, 120, 0.35, 0.3, 'sawtooth'); break;
    case 'windOver': hiss(700, 0.7, 1.1, 'bandpass'); tone(660, 660, 0.12, 0.25, 'triangle'); tone(990, 990, 0.28, 0.25, 'triangle', 0.1); tone(440, 880, 0.4, 0.25, 'sine'); break;
    case 'pickup': [262, 330, 392].forEach((f, i) => tone(f, f, 0.16, 0.16, 'triangle', i * 0.08)); break;
    case 'gateOpen': case 'win': [392, 523, 659, 784].forEach((f, i) => tone(f, f, 0.4, 0.22, 'triangle', i * 0.15)); break;
    case 'bossHit': tone(260, 130, 0.12, 0.25, 'sawtooth'); break;
    case 'bossDown': tone(220, 40, 2.6, 0.7, 'sawtooth'); hiss(260, 2.4, 1.6); [196, 247, 294, 392].forEach((f, i) => tone(f, f, 1.2, 0.2, 'triangle', 0.8 + i * 0.22)); break;
    case 'duel': tone(73, 70, 2.6, 0.7, 'triangle'); break;
    case 'decoy': tone(1200, 400, 0.3, 0.18, 'sine'); tone(1500, 500, 0.3, 0.12, 'sine', 0.05); break;
    case 'decoyPop': tone(900, 200, 0.25, 0.2, 'triangle'); break;
    case 'steam': hiss(2200, 1.6, 1.3, 'highpass'); hiss(600, 1.2, 0.7, 'bandpass'); break;
    case 'store': tone(300 + e.n * 160, 300 + e.n * 160, 0.18, 0.25, 'triangle', 0.1); break;
    case 'cannon': tone(80, 26, 0.9, 1, 'triangle'); hiss(420, 0.7, 2); tone(900, 200, 0.3, 0.3, 'sawtooth'); break;
    case 'catchMark': tone(180, 720, 0.3, 0.35, 'sine'); hiss(500, 0.3, 0.8); break;
    case 'jump': hiss(500, 0.25, 0.7, 'bandpass'); tone(160, 420, 0.25, 0.25, 'triangle'); break;
    case 'rattle': cargo(e.n); break;
    case 'install': hiss(2600, 0.07, 0.6, 'bandpass'); tone(190, 120, 0.12, 0.4, 'square'); hiss(2600, 0.07, 0.6, 'bandpass'); [523, 784].forEach((f, i) => tone(f, f, 0.2, 0.2, 'triangle', 0.15 + i * 0.09)); break;
    // 偷藍圖箱：越拆越大聲
    case 'knock': { const v = 0.12 + e.loud * 0.55, f = 420 + Math.random() * 160; tone(f, f * 0.7, 0.1, v, 'square'); tone(f * 2.7, f * 2.4, 0.16, v * 0.35, 'sine'); hiss(1800, 0.05, v * 1.6, 'bandpass'); break; }
    case 'workStop': tone(260, 170, 0.12, 0.2, 'triangle'); break;
    case 'stolen': hiss(900, 0.2, 1.1, 'bandpass'); tone(150, 70, 0.3, 0.6, 'square'); [392, 523, 784].forEach((f, i) => tone(f, f, 0.3, 0.22, 'triangle', 0.12 + i * 0.08)); break;
    case 'regain': tone(150, 80, 0.2, 0.5, 'square'); [392, 523].forEach((f, i) => tone(f, f, 0.2, 0.2, 'triangle', 0.1 + i * 0.08)); break;
    case 'lit': hiss(2400, 0.06, 0.5, 'bandpass'); tone(180, 180, 0.5, 0.22, 'sawtooth', 0.04); tone(1400, 1400, 0.12, 0.14, 'sine', 0.05); tone(1400, 1400, 0.12, 0.14, 'sine', 0.24); break; // 燈開關喀一聲，接著警報短鳴
    case 'bell': for (let i = 0; i < 7; i++) for (const [k, v] of [[1, 0.4], [2.02, 0.2], [2.76, 0.16], [5.4, 0.06]] as const) tone(392 * k, 390 * k, 1.5 / Math.sqrt(k), v, 'sine', i * 0.72); break; // 鐘樓
    case 'rouse': scuff(170, 1, 0.008, 0.22, 1.1); scuff(620, 0.9, 0.01, 0.12, 0.35); scuff(420, 1.2, 0.08, 0.4, 0.16, 0.12); break; // 門被撞開，接著跑出來的衣料聲
    case 'pulse': tone(1180, 1180, 0.12, 0.2, 'sine'); tone(1180, 760, 0.35, 0.16, 'sine', 0.14); tone(66, 48, 0.4, 0.5, 'sine'); break;
    case 'cooled': [880, 659, 440].forEach((f, i) => tone(f, f * 0.98, 0.3, 0.18, 'sine', i * 0.12)); break;
    case 'partDrop': tone(140, 60, 0.3, 0.6, 'square'); hiss(700, 0.25, 0.9, 'bandpass'); break;
    case 'fitted': hiss(2600, 0.07, 0.6, 'bandpass'); tone(190, 120, 0.12, 0.4, 'square'); [262, 392, 523, 659, 784].forEach((f, i) => { tone(f, f, 0.8, 0.22, 'triangle', 0.2 + i * 0.12); tone(f / 2, f / 2, 0.8, 0.12, 'sawtooth', 0.2 + i * 0.12); }); break;
    case 'raidOmen': for (const [i, f] of [147, 147, 196].entries()) { tone(f, f * 0.98, i === 2 ? 1.6 : 0.6, 0.5, 'sawtooth', i * 0.7); tone(f / 2, f / 2, i === 2 ? 1.6 : 0.6, 0.5, 'triangle', i * 0.7); } break; // 遠處的號角
    case 'raidNext': tone(147, 144, 0.9, 0.4, 'sawtooth'); tone(73, 72, 0.9, 0.4, 'triangle'); break;
    case 'raidGroup': for (let i = 0; i < 4; i++) tone(i % 2 ? 70 : 92, 40, 0.28, 0.8, 'sine', i * 0.2); break;
    case 'raidGrab': tone(320, 220, 0.12, 0.3, 'square'); tone(320, 220, 0.12, 0.3, 'square', 0.18); break;
    case 'raidLoot': tone(520, 520, 0.12, 0.3, 'square'); tone(390, 390, 0.12, 0.3, 'square', 0.14); tone(520, 520, 0.12, 0.3, 'square', 0.28); break;
    case 'raidGone': tone(330, 120, 0.8, 0.35, 'sawtooth'); break;
    case 'raidSaved': [440, 554, 659].forEach((f, i) => tone(f, f, 0.25, 0.24, 'triangle', i * 0.08)); break;
    case 'raidEnd': if (e.outcome === 'fell') tone(147, 60, 1.6, 0.5, 'sawtooth'); else { [262, 330, 392, 523, 659].forEach((f, i) => { tone(f, f, 0.9, 0.24, 'triangle', i * 0.13); tone(f / 2, f / 2, 0.9, 0.14, 'sawtooth', i * 0.13); }); hiss(300, 1.2, 1.4); } break;
    case 'omen': tone(98, 92, 3.2, 0.5, 'sine'); tone(147, 139, 3, 0.25, 'sine', 0.3); for (let i = 0; i < 9; i++) setTimeout(() => hiss(1500 + i * 90, 0.09, 0.5, 'bandpass'), i * 85); break;
    case 'hunterCome': tone(65, 60, 3, 0.8, 'triangle'); tone(196, 185, 2.4, 0.3, 'sine', 0.05); hiss(200, 1.6, 1.2); break;
    case 'hunterSpot': tone(110, 104, 1.1, 0.45, 'sawtooth'); tone(156, 147, 1.1, 0.35, 'sawtooth', 0.04); tone(233, 220, 0.9, 0.25, 'sawtooth', 0.08); break;
    case 'hunterLost': tone(220, 150, 0.9, 0.25, 'sine'); break;
    case 'hunterStun': tone(880, 110, 0.7, 0.4, 'triangle'); hiss(700, 0.7, 1.2, 'bandpass'); break;
    case 'escape': [330, 415, 494].forEach((f, i) => tone(f, f, 0.7, 0.2, 'triangle', i * 0.18)); break;
    case 'blast': hiss(170, 0.9, 1.8); tone(90, 32, 0.6, 0.7, 'triangle'); break;
    case 'topple': hiss(420, 0.9, 1); tone(130, 40, 0.5, 0.35, 'triangle', 0.25); break;
    case 'die': hiss(180, 1.4, 2); tone(200, 30, 1.2, 0.5, 'sawtooth'); break;
  }
}
