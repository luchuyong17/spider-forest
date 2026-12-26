/** 所有可以調手感的數字都在這裡。第三十一版起，車、衝刺、小巫師、大巫師的移動速度都是最早的 1.2 倍（第二十六到三十版是 1.3 倍）；法術和子彈沒變。
 * 長度單位是公尺，時間單位是秒，角度單位是弧度。 */
export const config = {
  car: {
    hp: 100, radius: 1.7,                 // radius 比輪距小一點，穿過樹縫時腿會讓開
    speed: 12.6, reverse: 7.2, crouchSpeed: 5.4, boostSpeed: 18, accel: 2.6, brake: 5,
    turn: 2.3, steer: 7,                  // turn：每秒最多轉幾弧度；steer：方向盤反應快慢
    spin: 1.8,                            // 原地旋轉，每秒最多轉幾弧度
    slope: 0.75,                          // 坡度對車速的影響，上坡慢、下坡快
    dashSpeed: 37.2, dashTime: 0.28, dashCooldown: 0.34, dashCharges: 3, dashRefill: 3, // 推進器：最多存幾格，幾秒補回一格。和機槍的能量完全分開
  },
  /** arc：機槍和蓄能砲只能射車頭左右各幾弧度，Math.PI / 3 就是前方共 120 度。改成 Math.PI 等於不限制。重力網不受限 */
  gun: { arc: Math.PI / 3, damage: 4, rate: 7, speed: 60, range: 38, energy: 3.5,  overloadTime: 5, overloadMult: 2.2 },
  /** 聲音傳多遠。巡邏的魔法師聽到就會過來查看。drive：車速每 1 公尺傳幾公尺，低於 quiet 就沒聲音，要比壓低開下坡的速度（crouchSpeed 的 1.25 倍）大，壓低開車才會安靜 */
  noise: { gun: 24, dash: 17, drive: 0.958, quiet: 6.85 },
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
  /** keep：放開後，進度保留幾秒，這段時間內再按住就接著算。改成 0 就回到第三十一版，一放開就從頭來。
   *  抓龍捲風：進到 reach 公尺內就會被網子抓住，再按住 hold 秒就打散，期間不受傷，車速剩 drive 成。有強化裝甲只要 armorHold 秒，還會順風加速 boostTime 秒 */
  wind: { reach: 7, pin: 5, hold: 1.2, drive: 0.3, armorHold: 0.6, boostTime: 5, keep: 1 },
  stealth: {
    sight: 27, halfAngle: 1.0, near: 5,   // near：這麼近一定會被察覺
    crouch: 0.5, fern: 0.15,              // 壓低車身、躲在蕨叢裡時，視距剩多少
    loseAfter: 4, searchTime: 11,       // 看不到你幾秒後從追擊變成搜索；搜索幾秒後放棄
    ambushRange: 18, ambushDamage: 25, backstab: 70, // 這個距離內、對方沒發現你才算偷襲；從背後打更痛
    back: Math.PI * 0.75,                 // 離他正前方超過幾弧度才算背後。0.75 乘 180 度 = 135 度，也就是正後方左右各 45 度，共 90 度。改小就放寬（第三十二版以前是 1.8，共約 154 度）
    backStun: 1.8, ambushStun: 0.6,       // 背後偷襲暈幾秒；正面、側面偷襲只嚇一跳，暈幾秒（以前也是 1.8）。暈著時打倒他很安靜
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
  /** 固定巡邏的看守：走多快、走到每個點停幾秒張望 */
  guard: { walk: 2.6, pause: 2.2 },
  /** 偷東西。reach：停在多近拆得到；time：總共要拆幾秒，可以分好幾次；quiet、noise：剛開始和最大聲時傳多遠，still：連續拆幾秒以內都只有 quiet 那麼小聲，grow：再過幾秒後最大聲，calm：停手後每秒降回幾秒；stir：每秒增加的動靜，從安靜到最大聲。
   *  look：看守多近看得到東西不見了，grace：得手後至少幾秒才會被發現，notice：沒人看到的話，最晚幾秒後也會敲鐘；search：敲鐘後看守找幾秒；
   *  hot：箱子上的封印亮幾秒，這段時間大巫師追得到，again：掉了再撿回來時只亮這麼久，pulse：每幾秒洩漏一次位置，hum：那一下看守聽得到多遠；weight：箱子掛在車上，和帶著幾份材料一樣吵 */
  heist: { reach: 5, lock: 34, time: 7, quiet: 5, noise: 26, still: 3.2, grow: 3, calm: 0.8, stir: [2, 9], look: 17, grace: 0.5, notice: 1, search: 22, hot: 28, again: 14, pulse: 4, hum: 16, weight: 5 },
  /** 鐘響後從房子裡跑出來的人。count：一共幾個，again：撿回箱子時再出來幾個，most：場上同時最多幾個；first：鐘響後幾秒開第一扇門，gap：每隔幾秒一批，batch：一批幾個；
   *  near：門離車這麼近就不開，far：太遠的也不開；run：跑多快，車子全速是 12.6；search：找幾秒；gone：封印熄了以後，離你這麼遠的人就回家 */
  rouse: { count: 10, again: 5, most: 10, first: 0.4, gap: 0.8, batch: 2, near: 12, far: 60, run: 7.2, search: 12, gone: 40 },
  /** 高塔上的聚光燈。height：燈有多高，越高影子越短；radius：光圈多大；speed：掃得多快；need：照到幾秒才算看到你；hold：看到後在那裡盯幾秒；follow：盯著時跟得多快，比車慢才甩得掉；
   *  calls：每次叫幾個看守來找；gap：隔幾秒來一個；search：他們找幾秒 */
  lamp: { height: 13, radius: 4.6, speed: 8, need: 0.6, hold: 3, follow: 6, calls: 3, gap: 2.5, search: 14 },
  /** 領地：停在裡面 dock 秒就會卸下材料、修好車 */
  home: { dock: 0.5 },
  /** 領地遇襲。loud：帶著材料停進領地時，動靜超過這個數字就會引來一隊人；omen：預兆幾秒；far：從多遠的地方進來；
   *  waves：一局最多幾波就寫幾行，越後面越強。groups：分幾組、每組誰是打手（fight）、誰只管搬（loot）、誰是帶護盾的隊長（chief）；hp、chief：小隊員和隊長的血；every：是不是五種元素都會出現；
   *  rest：上一波之後至少要再出門帶幾趟材料回來，下一波才會來；trip：離開領地多遠才算出過門；gap：前一組來了幾秒後叫下一組，或前一組只剩一個人就叫；warn：下一組到之前幾秒通知；
   *  march、haul、flee：進攻、扛著材料、空手離開的速度；grab：搬一次要幾秒；share、most：一次搬走存量的幾成、最多幾份；cap：整波加起來最多搬走幾成；fall：車被打壞時再損失存量的幾成；
   *  sight：多近才會注意到你；give：看不到你幾秒後改去搬材料 */
  raid: {
    on: false as boolean, // 這一章先不要領地遇襲（2026-12-25）。改成 true 就整套打開，提示、標題說明和「試守」捷徑也會一起回來
    loud: 50, omen: 12, far: 38, gap: 16, warn: 4, rest: 2, trip: 30,
    waves: [
      { hp: 40, chief: 90, every: false, groups: [['fight', 'fight', 'loot'], ['fight', 'fight', 'loot'], ['chief', 'loot']] },
      { hp: 50, chief: 110, every: true, groups: [['fight', 'fight', 'loot'], ['chief', 'fight', 'loot'], ['chief', 'fight', 'loot', 'loot']] },
      { hp: 50, chief: 120, every: true, groups: [['chief', 'fight', 'loot', 'loot'], ['chief', 'fight', 'fight', 'loot'], ['chief', 'chief', 'fight', 'loot', 'loot']] },
    ] as { hp: number; chief: number; every: boolean; groups: ('fight' | 'loot' | 'chief')[][] }[],
    march: 4.8, haul: 3.84, flee: 6, grab: 6, share: 0.25, most: 3, cap: 0.5, fall: 0.3, sight: 30, give: 0.9,
  },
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
    walk: 6.6, run: 8.64,                 // 搜索、追殺的速度。車子全速是 12.6，直線逃得掉
    sight: 30, halfAngle: 0.95, near: 8, spot: 4.5, // 視距、視角、這麼近一定察覺；開著迷彩時要多近才看得到
    ears: 2,                              // 聽力是小魔法師的幾倍
    patience: 24, hunch: 0.3,             // 找幾秒找不到就離開；每次有多少機率剛好走向你
    keep: 9, rest: 3, fuse: 1.25, blast: 4.2, blastDamage: 20, wreck: 12, shoveRange: 5, shoveDamage: 18,
    gunPower: 4.5, reflectPower: 70, perfectPower: 100, stun: 3, immune: 6, // 每種攻擊累積多少，滿 100 暫停 stun 秒，之後 immune 秒內打不動
    // 他要來時，正在跟你打的小魔法師繼續打（打得倒）；其他的不出手，改成幫他指出你的位置。這幾樣可以分開關掉：
    fight: true,                          // 交戰中的繼續打。關掉就全部停手退開
    point: true,                          // 退到旁邊、舉起法杖用光束照著車。關掉就只站著看你
    lit: 0.1,                             // 每一個正照著車的小魔法師，讓大巫師看得遠幾成，用加的：三個就是 +0.3。改成 0 就關掉
    ward: true,                           // 罩上防護罩，任何攻擊都打不動。關掉就照常會受傷
    wake: true,                           // 他暈住時，頭上有一圈倒數
    aside: 17, lane: 0.9,                 // 退到離車多遠；和「車到大巫師」這條線至少差多少角度，免得擋在中間
    grace: 25,                            // 甩掉他之後，這段時間動靜累積得比較慢
  },
  /** interrupt：唱咒時吃到這麼多傷害才會被打斷。機槍要連中 10 發，約 1.4 秒，所以唱得快的火球和水球壓不住；射回的火球、衝撞和偷襲一下就會打斷。mercy：車體低於這個數字時，打倒的魔法師會掉一個修理包 */
  mage: { hp: 100, walk: 1.8, run: 4.32, keepMin: 11, keepMax: 19, interrupt: 40, stun: 1.5, mercy: 35 },
  /** 小魔法師的追擊。run：你跑遠或躲起來時的追趕速度，車子全速是 12.6；cast：追到多近才停下來施法；cut：抄你前方時估幾秒後的位置；flank：同伴往兩側散開幾公尺包抄；guess：看不到你之後，照你最後的方向再猜幾秒；miss：猜的位置會偏多少，是當時距離的幾成，越遠跟丟猜得越不準；sight：追擊時最遠看得到幾公尺，你壓低時減半；fooled：被白霧或殘影騙到時，幾秒就跟丟；search：搜索時的速度；roam：在最後看到你的地方附近找多大範圍；leash：離自己的崗位多遠就放棄；back：走回崗位的速度 */
  chase: { run: 9.36, cast: 27, cut: 1.1, flank: 9, guess: 1, miss: 0.5, sight: 56, fooled: 1.2, search: 4.32, roam: 14, leash: 62, back: 4.08 },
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
