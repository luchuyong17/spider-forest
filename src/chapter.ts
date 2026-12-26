/** 章節：每章一份設定，寫明用哪張地圖、車子帶著哪些升級進來。規則（sim.ts）和車子不用知道現在是第幾章，要做新的一章就在這裡加一份。
 *  地圖裡有 prize（可以偷的東西），偷東西的規則 heist.ts 才會打開。 */
import { tree, type Upgrade } from './tree';
import { makeVillage } from './village';
import { makeWorld, type World } from './world';

export interface Chapter { id: 'forest' | 'village'; name: string; place: string; map: (seed: number) => World; /** 開局就裝好的升級 */ gear: Upgrade[]; /** 打倒魔法師會不會掉材料、領地有沒有工作台 */ trade: boolean; /** 小魔法師的聚光燈會不會讓大巫師看得更遠 */ lamps: boolean; /** 這一章能偷到哪個升級的藍圖 */ loot: Upgrade | null }
export const forest: Chapter = { id: 'forest', name: '第一章', place: '森林', map: makeWorld, gear: [], trade: true, lamps: true, loot: null };
/** 第二章試玩：車子帶著四條分支的前兩級，第三級要偷藍圖才有 */
export const village: Chapter = { id: 'village', name: '第二章', place: '村莊', map: makeVillage, gear: tree.flatMap(b => b.nodes.slice(0, 2).map(n => n.id)), trade: false, lamps: false, loot: 'jump' };
