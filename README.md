# Sage & Oak｜森綠 · 橡木之居 — 靜態網站（R1 設計修訂版）

由一張 2D 平面圖（`平面方案.dwg`）重建的室內概念提案：三房 · 雙衛 · 約 60.5 m² 室內淨面積（圖面估算）。這個資料夾 `site/` 是完整、無 build step 的靜態網站，可直接發佈到 GitHub Pages project path（例如 `https://sailingkay.github.io/flat-plan-3d/`）；所有 URL 均為相對路徑，無外部 CDN、無追蹤、無 server API。

> **R1 · 2026-12-21 設計修訂**：次臥二拆除舊玻璃隔斷，改為到頂訂造衣櫃間房牆（客廳面胡桃木格柵背牆／睡房面五扇橡木格柵櫃門）、+220 mm 榻榻米地台（5 塊榻榻米、低 futon、升高書檯）與停靠走廊的實木橡木趟門；次臥一改為自然橡木上下格床（護欄、南側木梯）。模型、渲染、海報、師傅圖則、MEP 點位與第一身碰撞均已同步；面積由 60.2 更新為約 60.5 m²。
>
> 概念視覺化，並非施工圖、報價或銷售依據。原始 DWG 保持不變；牆高、物料、燈光、機電點位均為設計假設。

## 頁面

| 檔案 | 內容 |
|---|---|
| `index.html` | 品牌首頁：深森綠編輯式 hero、設計敘事、**R1 設計修訂**三卡（衣櫃間房牆＋榻榻米地台／橡木趟門／上下格床）、材質色板、R1 三視圖＋海報畫廊、九空間平面索引（SVG，含 R1 衣櫃牆／趟門示意）、DWG→FreeCAD→Blender→PhotoCraft→Three.js 流程、五類師傅圖則預覽、免責聲明、原生 `<dialog>` 燈箱。 |
| `3d.html` | 互動 3D：three.js r187 + GLTFLoader + OrbitControls。拖曳旋轉、滾輪／雙指縮放、右鍵平移；7 個預設視角（鳥瞰／俯視／客廳／餐廳／廚房／主臥／玄關）＋ 9 個熱點飛往九個空間；4 組圖層開關（牆體與外窗 64／門扇 48／傢俬・廚衛・軟裝 1,574／地板與基座 378）；牆體透明度滑桿；自動旋轉；67 個 R1 MEP 概念點位按 6 類疊加（`?mep=1` 或 `?mep=power,switch,data,water,hvac,airflow`）。鍵盤：聚焦畫布後方向鍵環繞、`+`/`-` 縮放、`0` 回鳥瞰。 |
| `vr.html` | 第一身導覽 + WebXR-ready：眼睛高度 1.55 m、無屋頂 GLB、R1 步行碰撞（62 點室內多邊形＋28 個傢俬／設備障礙，沿牆滑動）、拖曳環視、`WASD`／方向鍵步行、`Shift` 快走、`Q`/`E` 轉向、`1`–`9` 傳送、`R` 回玄關、九個地板金色光圈、即時房間名與指南針。觸控：拖曳環視＋左下角螢幕搖桿。VR 頭顯：見下。 |
| `drawings.html` | R1 師傅圖則庫：5 類工程、6 張 A3 向量 PDF + 6 張 PNG 預覽；E-02 更新為 **11 個開關面板、Z1–Z11**（S08 已定案，趟門內側橡木屏板，絕對高度 1,420 mm）；N-01 D06 地台書檯點絕對高度 520 mm；V-01 **TG-03 已按新趟門定案**（門底 ≥20 mm 回風隙／回風百葉）；另有合併 6 頁 PDF、67 點 MEP JSON、R1 機電協調說明下載。 |
| `404.html` | 自訂找不到頁面，提供首頁／3D／圖則入口。 |
| `favicon.svg`、`site.webmanifest` | 網站圖示及 PWA manifest（無 service worker）。 |

## 本機預覽

ES modules、importmap、fetch 與 GLB 需要 HTTP（直接 `file://` 開啟只會看到錯誤提示）。

```powershell
cd flat-plan-project\site
python -m http.server 8788
# 開啟 http://127.0.0.1:8788/index.html
```

或任何靜態伺服器（例如以專案現有 Node 執行 `work\web\harness.cjs` 的靜態 server 邏輯），將根目錄指向 `site/`。

### GitHub Pages

把 `site/` 的**內容**放在發佈分支根目錄（或 Pages 設定的 source folder）。全部連結（`assets/…`、`3d.html`、`vr.html`、`drawings.html`、`favicon.svg`、`site.webmanifest`）皆為相對路徑，無需改 base path。WebXR 需要安全上下文；GitHub Pages 的 HTTPS 已符合。

## 目錄

```
site/
├─ index.html · 3d.html · vr.html · drawings.html · 404.html
├─ favicon.svg · site.webmanifest · README.md
└─ assets/
   ├─ css/      site.css（設計系統／首頁／R1 修訂區／圖則庫）、viewer.css（3D／VR）、fonts.css
   ├─ js/       site.js（導覽、reveal、dialogs、平面索引、圖則篩選）
   │            viewer.js（互動 3D）、vr.js（第一身／WebXR）、spatial-data.js（R1 步行碰撞資料）
   ├─ vendor/   three.module.js + three.core.js + addons（GLTFLoader、OrbitControls、RoomEnvironment、BufferGeometryUtils、SkeletonUtils）— r187，全部本機
   ├─ fonts/    Bodoni Moda、Noto Serif TC、Noto Sans TC 的 WOFF2 子集（OFL）
   ├─ img/      優化後 WebP：R1 hero／俯視／南向／海報／整理圖、detail 裁切、r1-bunk／r1-tatami／r1-door、grain.png
   ├─ drawings/ R1 6 張 PDF + 6 張 PNG + 合併 6 頁 PDF（原始檔名）
   ├─ data/     mep.json（R1：67 個概念機電點位，6 類）
   └─ downloads/ R1 A4 海報 PDF/JPG、A3 整理圖 PDF、R1 MEP 點位 JSON、Sage-and-Oak_MEP_notes_R1.md
```

## 資料與座標

- 模型：`assets/model/flat-plan.glb`（R1：7.6 MB，2,064 個 glTF mesh 節點／2,842 個 primitive、70 種材質、無貼圖／相機／燈光；無屋頂）。1 unit = 1 m。
- 座標：平面 x（東）→ three.x；平面 y（北）→ three.z = −y；高度 → three.y。地板完成面 y ≈ 0；牆高 2.70 m；眼睛高度 1.55 m。
- 圖層分類（依頂層節點名稱；R1 已無 `隔斷_` 玻璃物件）：`牆體_ / 窗_`（64 個物件）、`門_`（48）、`地台_ / 地坪_ / 基座_`（378）、其餘傢俬／廚衛／軟裝／R1 訂造衣櫃牆・趟門・上下格床（1,574，含 15 個書頁子節點）。相加 = 2,064。
- 步行碰撞：`spatial-data.js` 由 `work/blender/blender_geom.json` 的 `interior` 62 點多邊形 + 28 個大型傢俬／設備腳印（座標米）產生，玩家半徑 0.18 m。R1 更新：衣櫃間房牆 `[0.14, 7.65, 3.50, 8.27]` 取代舊矮櫃；上下格床連木梯 `[0.78, 4.78, 2.76, 6.08]`；停靠走廊的趟門扇 `[3.604, 5.40, 3.65, 6.34]`。走廊在趟門旁仍有約 0.83 m 物理淨闊（碰撞中心通道約 0.45 m）。+220 mm 榻榻米地台是抬升，不是障礙；睡房門／趟門開口可通行；椅子、凳、蒲團不列入碰撞。
- MEP：`mep.json` 為 `R1 · 2026-12-21 · 設計修訂版`，67 點：power 32、switch 11、data 9、water 3、hvac 6、airflow 6。新增 S08（Z11 次臥二主燈／地台燈槽，絕對高度 1,420 mm）。3D 疊加把它映射到 `x/1000, z/1000, −y/1000`（z 以主層完成地面 FFL0 計的絕對高度），以 `depthTest:false` 的發光 sprite 顯示；預設全關。`?mep=…` 會自動切到俯視。疊加只作協調展示，不取代師傅圖則。

## R1 設計修訂摘要

| 位置 | R0 | R1 |
|---|---|---|
| 次臥二間房 | 長虹玻璃隔斷＋古銅框（已全部移除） | 到頂訂造衣櫃間房牆 x≈0.14–3.50、y≈7.68–8.235、H≈2.705 m；客廳面胡桃木格柵背牆（梳化背後），睡房面五扇橡木格柵櫃門；不是結構牆 |
| 次臥二地台 | 舊矮櫃／窗邊櫃 | 橡木承托地台 +220 mm、5 塊榻榻米（燈心草蓆面）；低 futon 床、升高書檯與椅子、地台抽屜；地台屬抬升而非障礙 |
| 次臥二房門 | 舊玻璃磚端部／未定門位 | 新造單扇實木橡木趟門，外露古銅上懸路軌＋黃銅拉手；打開時停靠走廊牆 x≈3.604–3.65、y≈5.40–6.34；S08 嵌入趟門內側橡木固定屏板（z=1,420）；TG-03 回風底隙定案 |
| 次臥一 | 1.2 m 單人床 | 自然橡木上下格床（外框約 1,962 W × 1,085 D mm；上層床板底 ~1,470、護欄頂 ~2,035、上層褥面 ~1,785、下層褥面 ~485；木梯南側）；書桌、衣櫃、FCU-03 位置不變 |
| 面積 | 約 60.2 m² | 約 60.5 m²（更新後牆內自由空間，圖面估算） |
| 模型／MEP | 1,836 網格、68 材質；66 點、開關 10、S08 待定 | 2,064 網格、70 材質；67 點、開關 11、S08 已定案；地台電位 E21 z470、E22／E23 z920、S08 z1420、D06 z520 |

## WebXR（VR 頭顯）

- `vr.html` 使用 `renderer.xr.enabled = true`、`navigator.xr.isSessionSupported('immersive-vr')`、`requestSession('immersive-vr', { optionalFeatures: ['local-floor','bounded-floor','hand-tracking'] })`，reference space 為 `local-floor`；頭部追蹤、立體渲染由 three.js WebXRManager 及頭顯 runtime 負責。
- 控制器：`renderer.xr.getController(0/1)` 加可見射線；指向地板金色光圈按 select／trigger 傳送玩家 rig（保留頭顯朝向、套用該點建議面向）。
- 搖桿（有 gamepad 的 XR input source）：水平推動快速轉身 ±30°（有 latch）；垂直推動以 R1 碰撞步行前後。
- 無頭顯／不支援 WebXR 時：狀態膠囊顯示「未偵測到 VR 頭顯：已啟用第一身模式」，不顯示「進入 VR」按鈕；桌面與觸控第一身模式完整運作。
- **限制**：本機沒有實體 XR 頭顯，WebXR 分支只完成程式碼、接口與降級路徑檢查，未經硬件實測；控制器按鍵映射、不同頭顯的搖桿軸向與站立身高可能需按裝置微調。`select` 事件使用標準 XR 控制器；不支援手部追蹤手勢。

## 設計與字體

- 色票：深森綠 `#061410`／`#174235`、象牙 `#F6ECD6`、暖金 `#D9B978`、橡木 `#C9A16D`、鼠尾草 `#4C6856`、赤陶 `#B76146`；不對襯編輯式排版、金色細線、圓角渲染卡片、grain 疊層。
- 字體全部自託管 OFL 子集（無外部請求）：Bodoni Moda（拉丁展示）、Noto Serif TC（中文標題）、Noto Sans TC（內文／介面）。未重新分發任何商業字體（Bodoni MT 只作系統後備）。中文子集按實際站內文字抽取；日後新增文案的新字會回退到系統字體，可重跑 `work/web/fetch_fonts.py` 重新產生。
- 尊重 `prefers-reduced-motion`：停用自動旋轉、相機補間、淡入淡出（即時切換）、光圈脈動與 hero 進場動態。

## 已驗證（本機 headless Chrome + SwiftShader；R1 重跑）

- `test_3d.cjs`：R1 GLB 載入、2,064 節點分類 64/48/1,574/378、拖曳／滾輪／7 預設／熱點／圖層／牆體透明度／自動旋轉、6 類 MEP（電制 32、開關 11、網口 9、水機 3、冷氣 6、通風 6；合共 67）、`?mep=` 啟動；無 R0 文案殘留。
- `test_vr.cjs`：第一身載入、9 個傳送點全部 free 且對應正確房間、R1 碰撞（衣櫃牆、上下格床、木梯、停靠趟門 blocked；趟門旁走廊、次臥二門口、房內地台、主臥門口 walkable；地台非障礙）、W 步行、Q/E、拖曳、撞牆停止、1–9、R、說明對話框、XR 降級狀態。
- `test_pages.cjs`：首頁／R1 區域／三個 R1 渲染／圖則庫（R1 文案、篩選、12 個 PDF/PNG、合併本、預覽 dialog）／404／手機選單；無 stale 60.2、1,836、長虹、R0；無舊 HOLD 字句。
- `test_mobile_apps.cjs`：390×844 觸控；3D 單欄、圖層 2,064；VR 觸控環視、虛擬搖桿步行、傳送、HUD 不溢出。
- 截圖在 `work/web/shots/`；結果 JSON／log 在 `work/web/`。

## 重新產生輔助資產（開發者）

工作檔在 `flat-plan-project/work/web/`（不屬於網站）：`build_assets.py`（WebP 含 R1 三張局部渲染／下載複本／grain）、`build_plan_svg.py`（首頁 inline SVG 平面，含 R1 衣櫃牆／趟門示意）、`walkability.py` + `make_spatial.py`（R1 碰撞資料）、`apply_r1_copy.py`（R1 文案更新腳本，已執行）、`fetch_fonts.py`（OFL 字體子集）、`harness.cjs` + `test_3d.cjs` / `test_vr.cjs` / `test_pages.cjs` / `test_mobile_apps.cjs` / `smoke_final.cjs`。成品檔（渲染、PDF、交付說明）由專案其他部分產生；本網站只讀取複本。

## 已知限制

- 這是從 2D 圖則重建的**概念**模型：沒有真實結構、機電、消防或外牆資料；傢俬尺度、材質、燈光與機電點位是設計假設。面積 60.5 m² 是牆內自由空間的圖面估算，不是官方實用／銷售面積。
- R1 的衣櫃間房牆屬訂造傢俬而非結構牆；趟門並非防火門；上下格床的承重、防翻倒與固定須由製造商／訂造圖核算；室外機位置未經現場核實；全部機電點位只供協調。
- 3D 模型是無屋頂展示版（為了看到室內與光線），不是建築圖的屋頂缺失。
- 效能：本機 SwiftShader 軟件渲染只有約 1–2 fps，故 headless 測試以低幀率進行；GLB 約 2,800 draw calls，桌面獨顯預期流暢，低階手機可能較吃力（已限制 pixelRatio ≤ 2）。無 Draco 壓縮。
- WebXR 未經實體頭顯測試（見上）；iOS Safari 不支援 immersive-vr。
- 海報 A4 PDF/JPG、師傅圖則 PDF/PNG、合併本、MEP JSON 與機電協調說明為 root 交付檔的複本（`output/02_Blender`、`03_PhotoCraft`、`04_裝修師傅圖`、`work/mep/mep.json`）；若原檔更新，需重新覆蓋 `site/assets/` 對應檔案（並重跑 `build_assets.py`／`apply_r1_copy.py` 的相應部分）。`output/01_FreeCAD` 的整理圖未變，首頁沿用為原 DWG 重建底圖；R1 的房間改動以 3D 模型、三張 R1 渲染、海報與 R1 師傅圖則為準。
