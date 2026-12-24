# 蜘蛛車森林：原型

**直接玩：** https://luchuyong17.github.io/spider-forest/ （電腦、手機都可以）

目的：確認「你是被獵的那個人」好不好玩：打倒小魔法師拿材料，帶回領地換升級，路上要控制動靜，打不贏的大巫師來了就躲或逃。村莊留到之後。

大巫師的流程在 `src/hunter.ts` 開頭有說明。之後要加劇情點，在觸發的地方呼叫 `sim.hunter.summon(x, z)` 就會走同一套流程。調難度改 `config.ts` 的 `stir`（每件事多吵）和 `hunter`（速度、視距、找多久）。

想拿掉鏡面迷彩的效果：把 `config.ts` 的 `disguise.sight` 改成 1、`disguise.spot` 改成 99。

接招的回報（補多少能量、充能衝撞）在 `config.ts` 的 `counter`；機槍多久才打得斷施法是 `mage.interrupt`。

衝撞的數值在 `config.ts` 的 `ram`：扣多少血、暈多久、車損、動靜。覺得太強就先調高 `stir`（動靜）或 `self`（車損）。

動靜的升降在 `config.ts` 的 `stir`；身上帶著的材料多吵、多容易露餡，在 `carry`；護盾在 `shield`，只擋普通衝撞，不擋機槍。

被大巫師盯上時（`hunter.hot`）領地不庇護，等他離開才恢復。領地附近打倒的魔法師不再回來，中段和深處會補。古符石（`rune`）只有深處的中級魔法師會掉。引路的燈籠用 `world.toGate()`。

小魔法師的追擊在 `chase`（速度、包抄、跟丟後怎麼猜、多遠放棄）。機槍的角度是 `gun.arc`，單邊幾弧度；測試時可用 `ARC=90 npm run check` 暫時改。

科技樹在 `src/tree.ts`：每個升級的名字、說明、要什麼材料。任兩條分支做到底才能做破咒核心（`core`）。能力本身的效果寫在 `sim.ts`，搜尋 `modules.has('名字')`；數值在 `config.ts` 的 veil、decoy、steam、cannon、twin、silent、jump。決戰的血量和節奏在 `boss`。

## 檔案
| 檔案 | 負責什麼 | 搬到 Godot 時 |
|---|---|---|
| `src/config.ts` | 所有數值。調手感先改這裡 | 照抄成 Resource |
| `src/world.ts` | 地圖：一個種子（標題畫面的森林編號）長出路線、遭遇點、掩體、魔法師和補給。領地固定在南邊；`draft` 排地圖，`flaws` 檢查能不能玩，不行就再排 | 照抄 |
| `src/tree.ts` | 材料和科技樹 | 照抄成 Resource |
| `src/sim.ts` | 遊戲規則，完全不碰畫面 | 翻成 GDScript。座標同樣是 -Z 朝前、Y 朝上 |
| `src/hunter.ts` | 大巫師的規則：動靜、預兆、搜索、追殺、離開 | 翻成 GDScript |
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

`src/touch.ts`：搖桿怎麼變成油門和方向盤（預設 `wheel` 以車頭為準；`steer` 以螢幕方向為準，鍵盤也共用）、自動瞄準誰（`aim`）、文字換成手機說法（`phrase`），以及按鈕本身（`Pad`）。規則仍只吃同一種 `Input`，所以電腦和手機玩的是同一套規則。唯一多的欄位是 `lead`：手機充能衝撞時自動對準。直拿時 `main.ts` 的 `fit` 把整個畫面轉 90 度。手機畫質在 `style.lite`。

## 兩種畫面風格

像素版和寫實版共用同一套規則、地圖和光影，只有貼圖、模型和材質不同。遊戲中按 G 切換，進度不變。

## 在自己電腦跑
需要 Node.js。先 `npm install`，再 `npm run dev`（開發）、`npm run build`（建置）、`npm run check`（測規則，加上 rules、bots 或 patient 可以只跑其中一段）。

## 更新給朋友玩的網頁
`docs/` 裡是建置好的網頁，GitHub Pages 會把它放到上面的網址。改完遊戲後執行 `npm run pages` 重新產生，再把 `docs/` 一起上傳。不要直接改 `docs/` 裡的檔案。
