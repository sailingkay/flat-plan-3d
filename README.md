# Sage & Oak｜森綠 · 橡木之居 — 靜態網站

由一張 2D 平面圖（`平面方案.dwg`）重建的室內概念提案：三房 · 雙衛 · 約 60.2 m² 室內淨面積（圖面估算）。這個資料夾 `site/` 是完整、無 build step 的靜態網站，可直接發佈到 GitHub Pages project path（例如 `https://sailingkay.github.io/flat-plan-3d/`）；所有 URL 均為相對路徑，無外部 CDN、無追蹤、無 server API。

> 概念視覺化，並非施工圖、報價或銷售依據。原始 DWG 保持不變；牆高、物料、燈光、機電點位均為設計假設。

## 頁面

| 檔案 | 內容 |
|---|---|
| `index.html` | 品牌首頁：設計敘事、材質色板、三張渲染＋海報畫廊、九空間平面索引、DWG→FreeCAD→Blender→PhotoCraft→Three.js 流程、五類師傅圖則預覽、免責聲明、原生 `<dialog>` 燈箱。 |
| `3d.html` | 互動 3D：three.js r187 + GLTFLoader + OrbitControls。拖曳旋轉、滾輪／雙指縮放、右鍵平移；7 個預設視角（鳥瞰／俯視／客廳／餐廳／廚房／主臥／玄關）＋ 9 個熱點飛往九個空間；4 組圖層開關；牆體透明度滑桿；自動旋轉；66 個 MEP 概念點位按 6 類疊加（`?mep=1` 或 `?mep=power,switch,data,water,hvac,airflow`）。鍵盤：聚焦畫布後方向鍵環繞、`+`/`-` 縮放、`0` 回鳥瞰。 |
| `vr.html` | 第一身導覽 + WebXR-ready：眼睛高度 1.55 m、無屋頂 GLB、步行碰撞（70 點室內多邊形＋27 個傢俬／設備障礙，沿牆滑動）、拖曳環視、`WASD`／方向鍵步行、`Shift` 快走、`Q`/`E` 轉向、`1`–`9` 傳送、`R` 回玄關、九個地板金色光圈、即時房間名與指南針。觸控：拖曳環視＋左下角螢幕搖桿。VR 頭顯：見下。 |
| `drawings.html` | 師傅圖則庫：5 類工程（E 電制 2 張、N 上網 1 張、W 水機 1 張、A 冷氣 1 張、V 風道 1 張），共 6 張 A3 向量 PDF + 6 張 PNG 預覽，支援類別篩選、原生 `<dialog>` 放大預覽、逐張下載、合併 6 頁 PDF 及 MEP JSON 下載。 |
| `404.html` | 自訂找不到頁面，提供首頁／3D／圖則入口。 |
| `favicon.svg`、`site.webmanifest` | 網站圖示及 PWA manifest（無 service worker）。 |

## 本機預覽

ES modules、importmap、fetch 與 GLB 需要 HTTP（直接 `file://` 開啟只會看到 `<noscript>` 以外的空殼及錯誤提示）。

```powershell
# 任何靜態伺服器都可以，例如：
cd flat-plan-project\site
python -m http.server 8788
# 開啟 http://127.0.0.1:8788/index.html
```

或使用專案現有 Node：`C:\Users\saili\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe` 跑任何靜態檔案伺服器，將根目錄指向 `site/`。

### GitHub Pages

把 `site/` 的**內容**放在發佈分支根目錄（或 Pages 設定的 source folder）。全部連結（`assets/…`、`3d.html`、`vr.html`、`drawings.html`、`favicon.svg`、`site.webmanifest`）皆為相對路徑，無需改 base path。WebXR 需要安全上下文；GitHub Pages 的 HTTPS 已符合。

## 目錄

```
site/
├─ index.html · 3d.html · vr.html · drawings.html · 404.html
├─ favicon.svg · site.webmanifest · README.md
└─ assets/
   ├─ css/      site.css（設計系統／首頁／圖則庫）、viewer.css（3D／VR）、fonts.css
   ├─ js/       site.js（導覽、reveal、dialogs、平面索引、圖則篩選）
   │            viewer.js（互動 3D）、vr.js（第一身／WebXR）、spatial-data.js（步行碰撞資料）
   ├─ vendor/   three.module.js + three.core.js + addons（GLTFLoader、OrbitControls、RoomEnvironment、BufferGeometryUtils、SkeletonUtils）— r187，全部本機
   ├─ fonts/    Bodoni Moda、Noto Serif TC、Noto Sans TC 的 WOFF2 子集（OFL）
   ├─ img/      優化後 WebP 渲染／海報／整理圖、grain.png
   ├─ drawings/ 6 張師傅圖則 PDF + 6 張 PNG + 合併 6 頁 PDF（原始檔名）
   ├─ data/     mep.json（66 個概念機電點位，6 類）
   └─ downloads/ A4 海報 PDF/JPG、A3 整理圖 PDF、MEP 點位 JSON
```

## 資料與座標

- 模型：`assets/model/flat-plan.glb`（6.8 MB，1,836 個 glTF mesh 節點／2,638 個 primitive、68 種材質、無貼圖／相機／燈光；無屋頂）。1 unit = 1 m。
- 座標：平面 x（東）→ three.x；平面 y（北）→ three.z = −y；高度 → three.y。地板完成面 y ≈ 0；牆高 2.70 m；眼睛高度 1.55 m。
- 圖層分類（依頂層節點名稱）：`牆體_ / 窗_ / 隔斷_`（76 個頂層物件）、`門_`（48）、`地台_ / 地坪_ / 基座_`（390）、其餘傢俬／廚衛／軟裝（1,322）。相加 = 1,836。
- 步行碰撞：`spatial-data.js` 由 `work/blender/blender_geom.json` 的 `interior` 70 點多邊形 + 27 個大型傢俬／設備腳印（座標米）產生；玩家半徑 0.18 m；椅子、凳、矮几不列入碰撞。
- MEP：`mep.json` 為 `R0 · 2026-12-21 · 概念協調版`，66 點：power 32、switch 10、data 9、water 3、hvac 6、airflow 6。3D 疊加把它映射到 `x/1000, z/1000, −y/1000`，以 `depthTest:false` 的發光 sprite 顯示；預設全關。`?mep=…` 會自動切到俯視。疊加只作協調展示，不取代師傅圖則。

## WebXR（VR 頭顯）

- `vr.html` 使用 `renderer.xr.enabled = true`、`navigator.xr.isSessionSupported('immersive-vr')`、`requestSession('immersive-vr', { optionalFeatures: ['local-floor','bounded-floor','hand-tracking'] })`，reference space 為 `local-floor`；頭部追蹤、立體渲染由 three.js WebXRManager 及頭顯 runtime 負責。
- 控制器：`renderer.xr.getController(0/1)` 加可見射線；指向地板金色光圈（每個傳送點有圓環＋大命中圓柱）按 select／trigger 傳送玩家 rig（保留頭顯朝向、套用該點建議面向）。
- 搖桿（有 gamepad 的 XR input source）：水平推動快速轉身 ±30°（有 latch，避免連續轉）；垂直推動以碰撞步行前後。
- 無頭顯／不支援 WebXR 時：狀態膠囊顯示「未偵測到 VR 頭顯：已啟用第一身模式」，不顯示「進入 VR」按鈕；桌面與觸控第一身模式完整運作。
- **限制**：本機沒有實體 XR 頭顯，WebXR 分支只完成程式碼、接口與降級路徑檢查，未經硬件實測；控制器按鍵映射、不同頭顯的搖桿軸向與站立身高可能需按裝置微調。`select` 事件使用標準 XR 控制器；不支援手部追蹤手勢。

## 設計與字體

- 色票：深森綠 `#061410`／`#174235`、象牙 `#F6ECD6`、暖金 `#D9B978`、橡木 `#C9A16D`、鼠尾草 `#4C6856`、赤陶 `#B76146`；不對襯編輯式排版、金色細線、圓角渲染卡片、grain 疊層。
- 字體全部自託管 OFL 子集（無外部請求）：Bodoni Moda（拉丁展示）、Noto Serif TC（中文標題）、Noto Sans TC（內文／介面）。未重新分發任何商業字體（Bodoni MT 只作系統後備）。中文子集按實際站內文字抽取；日後新增文案的新字會回退到系統字體，可重跑 `work/web/fetch_fonts.py` 重新產生。
- 尊重 `prefers-reduced-motion`：停用自動旋轉、相機補間、淡入淡出（即時切換）、粒子脈動與 hero 進場動態。

## 已驗證（本機 headless Chrome + SwiftShader）

- 首頁／圖則庫／404：載入無 404、無 console 錯誤、無 run-time exception；字體、圖片、SVG、dialog 均可運作。
- `3d.html`：GLB 載入；拖曳旋轉、滾輪縮放、7 預設、9 熱點、4 圖層、牆體透明度、自動旋轉、MEP 6 類切換及 `?mep=` 啟動；鍵盤。
- `vr.html`：第一身模式載入、W 前進、Q/E 轉向、拖曳環視、撞牆停止、九個傳送點逐一驗證、R 回玄關、說明對話框、XR 降級狀態。
- 觸控／流動版面：見 `work/web/shots/` 的 mobile 截圖及 `work/web/test_*.json`。

## 重新產生輔助資產（開發者）

工作檔在 `flat-plan-project/work/web/`（不屬於網站）：`build_assets.py`（WebP／下載複本／grain）、`build_plan_svg.py`（首頁 inline SVG 平面）、`make_spatial.py`（步行碰撞資料）、`fetch_fonts.py`（OFL 字體子集）、`harness.cjs` + `test_3d.cjs` / `test_vr.cjs` / 截圖腳本。成品檔（renders、PDF、`delivery`）均由專案其他部分產生；本網站只讀取複本。

## 已知限制

- 這是從 2D 圖則重建的**概念**模型：沒有真實結構、機電、消防或外牆資料；傢俬尺度、材質、燈光與機電點位是設計假設。面積 60.2 m² 是牆內自由空間的圖面估算，不是官方實用／銷售面積。
- 3D 模型是無屋頂展示版（為了看到室內與光線）；這不是建築圖的屋頂缺失。
- 效能：本機 SwiftShader 軟件渲染只有約 1–2 fps，故 headless 測試以低幀率進行；GLB 約 2,650 draw calls，桌面獨顯預期流暢，低階手機可能較吃力（已限制 pixelRatio ≤ 2）。3D 頁無 Draco 壓縮。
- WebXR 未經實體頭顯測試（見上）；iOS Safari 不支援 immersive-vr。
- 海報 A4 PDF/JPG 與 A3 整理圖 PDF 為原專案交付檔的複本；若原檔更新，需同步覆蓋 `site/assets/downloads/`。
- 師傅圖則 PDF/PNG、合併本及 MEP JSON 為 root 交付檔的複本（`output/04_裝修師傅圖/`、`work/mep/mep.json`）；本網站不重新生成。
