# 魔法世界與機械堡壘：原型

**直接玩：** https://luchuyong17.github.io/spider-forest/ （電腦、手機都可以）

目的：確認「你是被獵的那個人」好不好玩：打倒小魔法師拿材料，帶回領地換升級，路上要控制動靜，打不贏的大巫師來了就躲或逃。村莊是第二章，還在試。

大巫師的流程在 `src/hunter.ts` 開頭有說明。之後要加劇情點，在觸發的地方呼叫 `sim.hunter.summon(x, z)` 就會走同一套流程。調難度改 `config.ts` 的 `stir`（每件事多吵）和 `hunter`（速度、視距、找多久）。

想拿掉鏡面迷彩的效果：把 `config.ts` 的 `disguise.sight` 改成 1、`disguise.spot` 改成 99。

接招的回報（補多少能量、充能衝撞）在 `config.ts` 的 `counter`；機槍多久才打得斷施法是 `mage.interrupt`。

衝撞的數值在 `config.ts` 的 `ram`：扣多少血、暈多久、車損、動靜。覺得太強就先調高 `stir`（動靜）或 `self`（車損）。

動靜的升降在 `config.ts` 的 `stir`；身上帶著的材料多吵、多容易露餡，在 `carry`；護盾在 `shield`，只擋普通衝撞，不擋機槍。

被大巫師盯上時（`hunter.hot`）領地不庇護，等他離開才恢復。領地附近打倒的魔法師不再回來，中段和深處會補。古符石（`rune`）只有深處的中級魔法師會掉。引路的燈籠用 `world.toGate()`。

小魔法師的追擊在 `chase`（速度、包抄、跟丟後怎麼猜、多遠放棄）。機槍的角度是 `gun.arc`，單邊幾弧度；測試時可用 `ARC=90 npm run check` 暫時改。

**領地遇襲在第二十八版先關掉**（這一章不要，之後可能放第二章）。`config.ts` 的 `raid.on` 改成 `true` 就整套打開，提示、標題說明和「試守」捷徑會一起回來（畫面上用 `data-raid` 標記）。

大巫師要來和在場時的小魔法師：`config.ts` 的 `hunter` 有四個開關，`fight` 是正在交戰的繼續打（`m.busy`，在 `hunter.summon()` 決定），`point` 是其他人退開、用白色聚光燈照車，`ward` 是防護罩（什麼攻擊都打不動），`wake` 是大巫師暈住時的倒數圈。規則在 `sim.ts` 的 `called`、`warded()`、`aside()`，畫面在 `view.ts` 的 `drawCalled()`。

改版時記得改 `main.ts` 的 `VERSION`，遊玩紀錄會用到。

領地遇襲在 `src/raid.ts`，數值在 `config.ts` 的 `raid`：多吵才會來（`loud`）、分幾組人（`groups`）、血量、搬材料的快慢、最多被搬走幾成（`cap`）。一局最多三波（`waves` 有幾行就是幾波），中間要隔 `rest` 趟搜刮。車在守家時被打壞才算守輸，最後做的升級會受損（`sim.harm()`、`sim.broken`），花 1 份普通材料修好。`raid.drill(n)` 是標題畫面「試守第 n 波」用的。

遊玩紀錄在 `src/log.ts`：把事件連同時間記成文字，存在瀏覽器裡，按「複製遊玩紀錄」取出。新增事件時，記得在那裡補一行。`npm run check raid` 會讓自動玩家用三種打法各守十次。

小地圖在 `src/radar.ts`：形狀分種類、顏色只表示元素；`goal()` 決定現在要不要指路、指哪裡（一次一個，平常不指）。沒有破咒核心時的提示文字集中在 `main.ts` 的 `need()` 和 `vain()`。

科技樹在 `src/tree.ts`：每個升級的名字、說明、要什麼材料。任兩條分支做到底才能做破咒核心（`core`）。能力本身的效果寫在 `sim.ts`，搜尋 `modules.has('名字')`；數值在 `config.ts` 的 veil、decoy、steam、cannon、twin、silent、jump。決戰的血量和節奏在 `boss`。

## 檔案
| 檔案 | 負責什麼 | 搬到 Godot 時 |
|---|---|---|
| `src/config.ts` | 所有數值。調手感先改這裡 | 照抄成 Resource |
| `src/world.ts` | 地圖：一個種子（標題畫面的森林編號）長出路線、遭遇點、掩體、魔法師和補給。領地固定在南邊；`draft` 排地圖，`flaws` 檢查能不能玩，不行就再排 | 照抄 |
| `src/tree.ts` | 材料和科技樹 | 照抄成 Resource |
| `src/sim.ts` | 遊戲規則，完全不碰畫面 | 翻成 GDScript。座標同樣是 -Z 朝前、Y 朝上 |
| `src/hunter.ts` | 大巫師的規則：動靜、預兆、搜索、追殺、離開 | 翻成 GDScript |
| `src/chapter.ts` | 每章一份設定：地圖、開局的升級、能偷什麼 | 改成資源檔 |
| `src/village.ts` `src/heist.ts` | 第二章的村莊地圖；偷藍圖的規則 | 翻成 GDScript |
| `src/town.ts` | 第二章的房子、藍圖箱、鐘樓 | 用 Godot 場景重做 |
| `src/raid.ts` | 領地遇襲的規則：預兆、分組進攻、搬材料、結果 | 翻成 GDScript |
| `src/car.ts`（含避震腿） `src/mage.ts` `src/textures.ts` | 用程式拼出的模型和像素貼圖 | 重做，或匯出成 glTF |
| `src/view.ts` | 場景、鏡頭、特效（Three.js） | 用 Godot 場景重做 |
| `src/light.ts` | 森林光影、可視範圍的陰影、分區霧色 | 用 Godot 的 shader 和霧重做，算法可照抄 |
| `src/style.ts` `src/realtex.ts` | 像素、寫實兩種風格的開關，以及寫實版的貼圖和石頭 | 風格選定後只需要搬其中一種 |
| `src/ao.ts` | 寫實版的角落陰影（環境光遮蔽） | Godot 內建 SSAO，不用搬 |
| `src/audio.ts` `src/main.ts` | 合成音效；鍵盤滑鼠與介面 | 重做 |
| `src/check.ts` | 不開畫面的自動測試，含一個會走完全程的自動玩家 | 當規則對照表 |

資料流：鍵盤滑鼠 → `Input` → `sim.step()` → 狀態和事件 → 畫面、聲音、介面各自反應。

## 順不順

- `view.ts` 的 `warm`：載入時把會出現的東西全部擺出來真的畫一格，著色器和模型先準備好，遊玩中才不會突然停住。**新增特效或敵人時，要加進 `warm` 的假場面**。
- `src/quality.ts`：自動畫質，用中位數判斷，會降也會升，降了沒用就還原。
- `src/meter.ts`：暫停畫面的「效能顯示」，列出每次停頓時程式在做什麼。
- 半透明又兩面可見的材質要加 `forceSinglePass: true`，不然每格都會產生大量記憶體垃圾。

## 手機

`src/touch.ts`：搖桿怎麼變成油門和方向盤（只有兩種：`wheel` 看車頭、可以原地旋轉，電腦預設；`steer` 看螢幕，手機預設。鍵盤用 `wheelKeys` 和 `keyStick`）、自動瞄準誰（`aim`）、文字換成手機說法（`phrase`），以及按鈕本身（`Pad`）。規則仍只吃同一種 `Input`，所以電腦和手機玩的是同一套規則。唯一多的欄位是 `lead`：手機充能衝撞時自動對準。直拿時 `main.ts` 的 `fit` 把整個畫面轉 90 度。手機畫質在 `style.lite`。

## 兩種畫面風格

像素版和寫實版共用同一套規則、地圖和光影，只有貼圖、模型和材質不同。遊戲中按 G 切換，進度不變。

## 在自己電腦跑
需要 Node.js。先 `npm install`，再 `npm run dev`（開發）、`npm run build`（建置）、`npm run check`（測規則，加上 rules、bots 或 patient 可以只跑其中一段）。

手機直拿：`main.ts` 的 `fit()` 決定用直式版面（tall）還是把橫式畫面轉 90 度（turned，玩家選「橫拿玩」）。直式的排版在 `public/index.html` 最後的 `.tall`；`frame3d()` 讓車待在上半部，操作區高度要和 CSS 的 `--z` 一致。

**畫面文字在第三十版精簡過**。教學只走 `main.ts` 的 `tip()`（每一則這輩子只出現一次，存在瀏覽器），接招的字在接成功過一次後只剩圖示（`known`），同一時間最多一則。
遊玩中「沒有破咒核心，打不死」只寫在大巫師的名牌下面（`#boss-safe`）。新增提示前先想：畫面、聲音、圖示是不是已經說了。

第三十一版：小巫師唱咒有讀條（`main.ts` 的 `.cast`），暈住時頭上有星星（`mage.ts` 的 `daze()`）；打開工作台會先 `unload()` 卸貨；移動速度是最早的 1.2 倍。

第三十二版：龍捲風掙脫後進度保留 `wind.keep` 秒，再抓就接著算；設成 0 就是原本的做法。

第三十三版：偷襲變弱。`stealth.back` 是背後的範圍（正後方共 90 度），`backStun`、`ambushStun` 是背後和其他方向的暈眩秒數。

第三十七版：操作簡化成看車頭、看螢幕兩種；擋到車的樹只有樹葉讓開，樹幹完全不隱藏。

第三十八版：大巫師在場時，每一個正用聚光燈照著車的小魔法師，讓他看得遠一成（`config.ts` 的 `hunter.lit`，`hunter.ts` 的 `lit`）。只有第一章，由 `chapter.ts` 的 `lamps` 決定。

## 第二章試玩「偷藍圖」

還在試，`docs/` 的網頁目前只有第一章。

和第一章共用同一份程式和 `public/index.html`，差別只在 `<body data-chapter>`。`npm run build` 時由 `src/pages.mjs` 自動產生 `public/village.html`，**不要手改 village.html**。

流程：溜進村莊，停在箱子旁就會拆，越拆越大聲，壓低就停手 → 得手後鐘響，封印亮著時藏不住 → 撐到封印熄掉、甩掉大巫師 → 回領地裝上跳躍腿。有人在打你時箱子會鎖住。數值在 `config.ts` 的 `heist`，自動玩家用 `npm run check heist`（約三分鐘）。

**第四十二版／村莊試玩第六版（2026-12-26）**：遊戲改名「魔法世界與機械堡壘」（網址、存檔鍵名、資料夾名不變）。沒有集電塔時接閃電，車身會漏電冒火花；有集電塔時電收進塔頂。工作台材料寫成「存量/需要」，不夠紅字。背材料的聲音大 30%。村莊的房子改用 5.2 公尺的方塊拼成 I、L、T、Z、O、U 六種形狀（`src/house.ts`，要加形狀就在 `SHAPES` 加一筆）；村莊分大小，小的一座塔，大的兩座塔、房子多八間、看守多兩個（`src/village.ts` 的 `sizeOf`）。

## 更新給朋友玩的網頁
`docs/` 裡是建置好的網頁，GitHub Pages 會把它放到上面的網址。改完遊戲後執行 `npm run pages` 重新產生，再把 `docs/` 一起上傳。不要直接改 `docs/` 裡的檔案。
