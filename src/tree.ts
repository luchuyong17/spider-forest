/** 材料和科技樹。每打倒一個魔法師，會掉他那種元素的材料；帶回領地才能換成升級。每條分支的第三級和破咒核心都要古符石，只有往深處走才拿得到。
 *  這裡只有資料。能力本身的效果寫在 sim.ts，數值在 config.ts。 */
import { elementInfo, type Element } from './config';

export type Upgrade = 'radar' | 'veil' | 'decoy' | 'hammer' | 'boiler' | 'twin' | 'battery' | 'coil' | 'cannon' | 'armor' | 'silent' | 'jump' | 'core';
/** 五種元素材料，加上只有深處的中級魔法師才會掉的古符石 */
export type Material = Element | 'rune';
export type Cost = Partial<Record<Material, number>>;
/** brief：左上角清單的短說明。text：科技樹裡的完整說明 */
export interface Node { id: Upgrade; name: string; brief: string; text: string; cost: Cost }

export const elements: Element[] = ['fire', 'water', 'stone', 'wind', 'bolt'];
export const materials: Material[] = [...elements, 'rune'];
export const materialName: Record<Material, string> = { fire: '火晶', water: '凝水珠', stone: '岩核', wind: '風羽', bolt: '雷線圈', rune: '古符石' };
/** 介面上的顏色和一個字的標記 */
export const matColor = (m: Material) => m === 'rune' ? 0xf3e3b0 : elementInfo[m].color;
export const matSign = (m: Material) => m === 'rune' ? '符' : elementInfo[m].sign;

/** 四條分支，每條由左到右一級一級解鎖 */
export const tree: { name: string; note: string; nodes: Node[] }[] = [
  { name: '隱蔽', note: '躲得更久、更主動', nodes: [
    { id: 'radar', name: '偵測雷達', brief: '小地圖標出所有魔法師', text: '小地圖標出全部的魔法師，躲在暗處的也看得到。遠的在邊緣有小點，先看清楚再決定繞或打', cost: { bolt: 1 } },
    { id: 'veil', name: '行進迷彩', brief: '壓低慢慢開，迷彩不會關', text: '壓低慢慢開，迷彩也不會關，可以隱形繞到背後', cost: { water: 2 } },
    { id: 'decoy', name: '殘影誘餌', brief: '被追時衝刺會留下假車', text: '被追的時候衝刺，原地會留下一台殘影假車，大巫師和魔法師都先去打它', cost: { water: 1, fire: 1, rune: 1 } },
  ] },
  { name: '接招', note: '把魔法變成你的武器', nodes: [
    { id: 'hammer', name: '碎石鎚', brief: '打碎滾石會反擊', text: '用右鍵打碎滾石時，碎片會射向準星，網子也不會變熱', cost: { stone: 1 } },
    { id: 'boiler', name: '蒸氣鍋爐', brief: '接到水球，放開右鍵噴霧', text: '接住水球煮成蒸氣，放開右鍵噴出一大片白霧，巫師看不到你，連大巫師也會跟丟', cost: { water: 1, fire: 1 } },
    { id: 'twin', name: '雙重網', brief: '一次接兩招', text: '一次接兩招，連大巫師的紅圈也接得住', cost: { stone: 1, wind: 1, rune: 1 } },
  ] },
  { name: '火力', note: '更快打倒，但比較吵', nodes: [
    { id: 'battery', name: '蓄電組', brief: '能量自己恢復更多', text: '能量自己恢復得更快，也能恢復到更高', cost: { fire: 1 } },
    { id: 'coil', name: '集電塔', brief: '接閃電能量補滿', text: '用右鍵接下閃電時不受傷，能量幾乎補滿，機槍短暫超載', cost: { bolt: 2 } },
    { id: 'cannon', name: '蓄能砲', brief: '接滿三招，左鍵射重砲', text: '每接一招存一格，存滿三格，下一次按左鍵就是一發重砲。打得破護盾，一發就讓大巫師停住', cost: { fire: 1, bolt: 1, rune: 1 } },
  ] },
  { name: '機動', note: '逃得掉，也繞得過去', nodes: [
    { id: 'armor', name: '強化裝甲', brief: '龍捲風一半時間打散', text: '右鍵抓住龍捲風後，一半時間就能打散，還有一陣順風加速', cost: { wind: 1 } },
    { id: 'silent', name: '靜音推進', brief: '衝刺幾乎沒有動靜', text: '衝刺幾乎不增加動靜，靠近時也敢用', cost: { wind: 1, water: 1 } },
    { id: 'jump', name: '跳躍腿', brief: '衝刺能跳過大石和樹', text: '衝刺時能跳過大石、老樹和斷牆，直線甩開追兵', cost: { wind: 1, stone: 1, rune: 1 } },
  ] },
];
/** 破咒核心：任兩條分支做到底才能做。有了它，大巫師暫停時才傷得了他 */
export const core: Node = { id: 'core', name: '破咒核心', brief: '大巫師暫停時打得傷他', text: '沒有它，大巫師打不死。做好之後開到石門前，他會親自守門。先打到他停住，再趁他停住時打，才會扣血', cost: { fire: 1, water: 1, stone: 1, wind: 1, bolt: 1, rune: 1 } };
export const CORE_BRANCHES = 2;
export const nodes = [...tree.flatMap(b => b.nodes), core];
export const node = (id: Upgrade) => nodes.find(n => n.id === id)!;
/** 同一條分支的前一級，第一級沒有 */
export const before = (id: Upgrade) => { const b = tree.find(b => b.nodes.some(n => n.id === id))?.nodes ?? [], i = b.findIndex(n => n.id === id); return i > 0 ? b[i - 1] : null; };
export const none = (): Record<Material, number> => ({ fire: 0, water: 0, stone: 0, wind: 0, bolt: 0, rune: 0 });
