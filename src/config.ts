/** 所有可以調手感的數字都在這裡。長度單位是公尺，時間單位是秒，角度單位是弧度。 */
export const config = {
  car: {
    hp: 100, radius: 1.7,                 // radius 比輪距小一點，穿過樹縫時腿會讓開
    speed: 10.5, reverse: 6, crouchSpeed: 4.5, boostSpeed: 15, accel: 2.6, brake: 5,
    turn: 2.3, steer: 7,                  // turn：每秒最多轉幾弧度；steer：方向盤反應快慢
    slope: 0.75,                          // 坡度對車速的影響，上坡慢、下坡快
    dashSpeed: 31, dashTime: 0.28, dashCooldown: 0.34, dashCharges: 3, dashRefill: 3, // 推進器：最多存幾格，幾秒補回一格。和機槍的能量完全分開
  },
  /** arc：機槍和蓄能砲只能射車頭左右各幾弧度，Math.PI / 3 就是前方共 120 度。改成 Math.PI 等於不限制。重力網不受限 */
  gun: { arc: Math.PI / 3, damage: 4, rate: 7, speed: 60, range: 38, energy: 3.5,  overloadTime: 5, overloadMult: 2.2 },
  /** 聲音傳多遠。巡邏的魔法師聽到就會過來查看。drive：車速每 1 公尺傳幾公尺，低於 quiet 就沒聲音 */
  noise: { gun: 24, dash: 17, drive: 1.15, quiet: 5 },
  /** 自己恢復只到 trickleCap（裝了蓄電組是 batteryCap），夠應急；想補滿要靠接招。hide：停下或壓低、而且沒有魔法師看得到你時，每秒恢復多少。cell：撿到電池補多少。lightning：有集電塔時接閃電改成補這麼多 */
  energy: { max: 100, trickle: 3, trickleCap: 40, batteryTrickle: 7, batteryCap: 65, delay: 1.2, lightning: 90, cell: 25, hide: 17, hideBattery: 26, hideDelay: 0.6 },
  /** 重力網：五種魔法都用它反制，但一次只能處理一招。開著會慢慢變熱，抓著火球熱得更快，過熱就爆 */
  net: {
    range: 7, halfAngle: 1.0,
    drive: 0.5,                           // 開著網子時車速剩幾成，0 就是完全停住。衝刺不受影響，被圍攻時靠它脫身
    busy: 0.9,                            // 接完一招後，要多久才能接下一招
    timing: 0.45,                         // 打碎滾石：石頭進到範圍前，最早可以提前幾秒按
    heatOpen: 9, heatFire: 21, cool: 26, overheatTime: 3,
    orbitRadius: 5, spin: 3.7,          // 火球每秒轉幾弧度，越大越難抓時機
    gold: 0.55,                           // 軌道上金色那段有多寬（往兩邊各幾弧度）
    assist: 0.35, homing: 2.4,            // 準星附近多少弧度內會自動鎖定；飛行中每秒能修正幾弧度
    damage: 45, perTurn: 25, maxTurns: 2, perfectMult: 1.5, throwSpeed: 30,
  },
  /** 接招的回報：每種魔法反制成功補多少能量，還會讓下一次衝撞充能 time 秒。充能衝撞扣 damage 血、暈 stun 秒，自己不受損，動靜是 stir。連續接招會重新計時，不會疊加 */
  counter: {
    energy: { fire: 30, water: 30, stone: 35, wind: 40, bolt: 50 },
    time: 12, damage: 80, stun: 1.6, stir: 6,
  },
  stone: { heat: 32, early: 0.6 },        // 沒有碎石鎚時打碎石頭增加的網熱；按太早時還會受到幾成傷害
  hammer: { active: 0.3, shards: 7, shardDamage: 14 },
  /** 抓龍捲風：進到 reach 公尺內就會被網子抓住，再按住 hold 秒就打散，期間不受傷，車速剩 drive 成。有強化裝甲只要 armorHold 秒，還會順風加速 boostTime 秒 */
  wind: { reach: 7, pin: 5, hold: 1.2, drive: 0.3, armorHold: 0.6, boostTime: 5 },
  stealth: {
    sight: 27, halfAngle: 1.0, near: 5,   // near：這麼近一定會被察覺
    crouch: 0.5, fern: 0.15,              // 壓低車身、躲在蕨叢裡時，視距剩多少
    loseAfter: 4, searchTime: 11,       // 看不到你幾秒後從追擊變成搜索；搜索幾秒後放棄
    ambushRange: 18, ambushDamage: 25, backstab: 70, back: 1.8, ambushStun: 1.8, // 這個距離內、對方沒發現你才算偷襲；從背後打更痛
    alarm: 16,                            // 一個發現你，多近的同伴會一起警覺
    scan: 30,                             // 壓低時能感應到多遠的魔法師
  },
  /** 偽裝：壓低停住 time 秒後，鏡面數位迷彩讓車隱身在環境裡，視距再剩 sight 倍，搜索中的魔法師要走到 spot 公尺內才認得出來。整個不要的話把 sight 改成 1、spot 改成 99 */
  disguise: { time: 1.2, sight: 0.4, spot: 6 },
  /** 三種塗裝沒開迷彩時的隱蔽效果，1 是沒差，越小越難發現 */
  paint: [0.8, 1, 0.9],
  /** 車子的可視範圍。around：四周；lamp：車燈照的準星方向；crouch：壓低關燈時 */
  vision: { around: 19, lamp: 34, halfAngle: 0.5, crouch: 13 },
  /** 動靜：每件事讓動靜增加多少，滿 100 大巫師就來。偷襲成功不算被發現，趁對方還暈著打倒只算 quietKill */
  stir: {
    shot: 1, dash: 3, spotted: 9, kill: 7, quietKill: 2, loot: 6,
    delay: 3, calm: 1.35, calmHidden: 3.4,   // 安靜幾秒後開始下降；每秒降多少；停住開迷彩時每秒降多少
  },
  /** 衝撞：只有衝刺才撞得傷魔法師，一次衝刺最多撞一個。一般開過去只會把人推開 */
  ram: {
    reach: 2.5,                           // 車子中心離魔法師幾公尺算撞到
    damage: 40, stun: 0.8, push: 17,      // 扣多少血、暈幾秒、撞飛的力道
    self: 8, stir: 30,                    // 車體扣多少、多增加多少動靜
    keep: 0.12, bossSelf: 14, bossReach: 3.4, // 撞到後車速剩幾成；撞大巫師自己扣多少、多近算撞到
  },
  /** 帶在身上、還沒送回領地的材料會哐啷響，也讓迷彩比較容易露餡。每一份都算，最多算到 max 份。整套不要的話把 max 改成 0 */
  carry: {
    max: 10,
    rattle: 0.2,                          // 開超過 noise.quiet 的速度時，每一份每秒增加多少動靜。壓低慢慢開不會響
    noise: 0.06, dash: 0.12,              // 每一份讓行駛聲傳遠幾成、衝刺的動靜多幾成
    gap: 0.75, dense: 0.4,                // 響聲的間隔：gap 除以（1 加上份數乘 dense），帶越多越密
    spot: 0.3, sight: 0.02,               // 每一份讓迷彩被認出來的距離多幾公尺、讓迷彩的視距倍率多多少
  },
  /** 領地：停在裡面 dock 秒就會卸下材料、修好車 */
  home: { dock: 0.5 },
  /** 中級魔法師的護盾：只擋普通衝撞，機槍照樣打得傷。充能衝撞、射回的火球和重砲會打破它。打破後暈 stun 秒。衝撞撞破的那一下不扣血，火球和重砲剩 through 成傷害。hp：帶護盾的人有多少血 */
  shield: { hp: 130, stun: 2.4, through: 0.75, stir: 10, rest: 0.8, drop: 2 }, // stir：撞在護盾上的動靜；rest：中級的施法間隔是初級的幾倍；drop：掉幾份材料
  /** 行進迷彩：壓低慢慢開時迷彩照樣展開，但移動中比較容易被認出來，距離是停住時的 spot 倍 */
  veil: { spot: 1.6 },
  /** 殘影誘餌：假車留多久、多久能再放一次、他要走到多近才發現是假的 */
  decoy: { time: 7, wait: 14, touch: 4 },
  /** 蒸氣鍋爐：白霧半徑、維持幾秒；在霧裡，要近到 near 公尺內才看得到你 */
  steam: { radius: 10, time: 9, near: 3.5 },
  /** 蓄能砲：接滿幾招才能射、傷害、砲彈大小和速度 */
  cannon: { full: 3, damage: 130, radius: 1.3, speed: 42 },
  /** 雙重網接住紅圈：紅圈中心離車多近接得到、增加多少網熱 */
  twin: { reach: 6, heat: 25 },
  /** 靜音推進：衝刺的動靜和聲音剩幾成 */
  silent: { stir: 0.1, noise: 0.3 },
  /** 跳躍腿：跳到障礙物上方時，衝刺最多延長幾秒，直到落在空地上；跳多高 */
  jump: { extra: 0.4, high: 4.2 },
  /** 決戰。做了破咒核心後，大巫師暫停時才會受傷。hp：他的血；gate：離石門多近他就現身；omen：決戰的預兆比較短；stun：有核心時暫停比較久；half：血剩一半時出招間隔剩幾成；guard：決戰時找你多久才放棄 */
  boss: { hp: 460, gate: 17, omen: 4, stun: 4, half: 0.7, guard: 60 },
  hunter: {
    omen: 9, enter: 46,                   // 預兆幾秒後到場；從多遠的地方出現
    walk: 5.5, run: 7.2,                  // 搜索、追殺的速度。車子全速是 10.5，直線逃得掉
    sight: 30, halfAngle: 0.95, near: 8, spot: 4.5, // 視距、視角、這麼近一定察覺；開著迷彩時要多近才看得到
    ears: 2,                              // 聽力是小魔法師的幾倍
    patience: 24, hunch: 0.3,             // 找幾秒找不到就離開；每次有多少機率剛好走向你
    keep: 9, rest: 3, fuse: 1.25, blast: 4.2, blastDamage: 20, wreck: 12, shoveRange: 5, shoveDamage: 18,
    gunPower: 4.5, reflectPower: 70, perfectPower: 100, stun: 3, immune: 6, // 每種攻擊累積多少，滿 100 暫停 stun 秒，之後 immune 秒內打不動
    grace: 25,                            // 甩掉他之後，這段時間動靜累積得比較慢
  },
  /** interrupt：唱咒時吃到這麼多傷害才會被打斷。機槍要連中 10 發，約 1.4 秒，所以唱得快的火球和水球壓不住；射回的火球、衝撞和偷襲一下就會打斷。mercy：車體低於這個數字時，打倒的魔法師會掉一個修理包 */
  mage: { hp: 100, walk: 1.5, run: 3.6, keepMin: 11, keepMax: 19, interrupt: 40, stun: 1.5, mercy: 35 },
  /** 小魔法師的追擊。run：你跑遠或躲起來時的追趕速度，車子全速是 10.5；cast：追到多近才停下來施法；cut：抄你前方時估幾秒後的位置；flank：同伴往兩側散開幾公尺包抄；guess：看不到你之後，照你最後的方向再猜幾秒；miss：猜的位置會偏多少，是當時距離的幾成，越遠跟丟猜得越不準；sight：追擊時最遠看得到幾公尺，你壓低時減半；fooled：被白霧或殘影騙到時，幾秒就跟丟；search：搜索時的速度；roam：在最後看到你的地方附近找多大範圍；leash：離自己的崗位多遠就放棄；back：走回崗位的速度 */
  chase: { run: 7.8, cast: 27, cut: 1.1, flank: 9, guess: 1, miss: 0.5, sight: 56, fooled: 1.2, search: 3.6, roam: 14, leash: 62, back: 3.4 },
  spells: {
    fire:  { windup: 1.2, rest: 2.2, speed: 13, radius: 0.6, damage: 18 },
    water: { windup: 1.1, rest: 2.0, speed: 12, radius: 0.7, damage: 9 },
    stone: { windup: 1.5, rest: 2.8, speed: 11, radius: 1.25, damage: 28 },
    wind:  { windup: 1.7, rest: 5.0, speed: 5.5, radius: 2.4, damage: 13 },   // 每秒傷害
    bolt:  { windup: 1.6, rest: 2.6, speed: 0, radius: 1.5, damage: 22 },     // 瞬發，最後 0.35 秒鎖定方向
  },
};
export type Element = keyof typeof config.spells;
export const elementInfo: Record<Element, { sign: string; name: string; color: number; tip: string }> = {
  fire:  { sign: '火', name: '火球', color: 0xff3a1c, tip: '按住右鍵接住，繞到金色那段時放開' },
  water: { sign: '水', name: '水球', color: 0x2f8dff, tip: '按住右鍵吸走' },
  stone: { sign: '石', name: '滾石', color: 0xe0a02c, tip: '等圈圈縮到石頭上，變金色再按右鍵' },
  wind:  { sign: '風', name: '龍捲風', color: 0x35d67a, tip: '靠近時按住右鍵抓住，撐到打散' },
  bolt:  { sign: '雷', name: '閃電', color: 0xb46bff, tip: '面向它按住右鍵接下' },
};
