# Sage & Oak｜森綠 · 橡木之居 — 互動網站（v2 · Daylight Field Notes）

> 2026-12-23 重新設計：由深森綠＋金色豪華 brochure，改為明亮、安靜、手機優先的「日光家居誌」。**只改網站呈現；現行室內設計仍是 R4，模型／圖則／下載內容無改。**

## 設計方向
- **日光、木色、可讀：** Mist `#EEF2EA` / Paper `#FCFBF6` 淺底，Pine `#153F35` 深松綠字，Oak `#80522B` 木色 emphasis；Clay 只用 HOLD／注意。現有 R4 render 做主角，不再用滿天金線、全大寫英文小標、逐個元素 fade-up reveal。
- **字體：** Noto Serif TC 600 只用短標題；Noto Sans TC 400/500/700 做內文及 UI；Bodoni 只保留品牌字標。全部 self-hosted，無 Google Fonts／CDN／追蹤。
- **手機優先：** base CSS 由 320–430px 寫起，再擴展至 768／960／1024px。主要內文 17px、輔助≥13–14px、主要按鈕≥48px、bottom dock 每格≥55px 高。
- **對比：** ink/mist 10.98:1、muted/mist 5.55:1、muted/paper 6.07:1、oak/mist 5.86:1、on-dark/pine 10.63:1、HOLD clay/clay-soft 5.25:1。

## 全站導覽
- **≥1024px：** sticky `.topbar`，品牌在左、**七項** inline `.desk-nav` 在右（01首頁／02互動3D／03VR導覽／04師傅圖則／05原圖則／06更新紀錄／**07圖庫**）。
- **<1024px：** topbar 只保留品牌；底部固定 `.dock` **七格**，附 inline SVG icon 及短標籤：首頁／3D／VR／圖則／原圖／更新／**圖庫**。`aria-current="page"` 同時標示於 desk-nav、dock、footer。`env(safe-area-inset-bottom)` 及 body bottom padding 保留 iPhone home indicator 空間。390px每格約55×56px、320px約45×56px，全部≥44px tap target。
- 七個目的地：`index.html`、`3d.html`、`vr.html`、`drawings.html`、`originals.html`、`releases.html`、**`gallery.html`**。404 亦用同一套 header/dock/footer。

## 頁面
| 頁 | v2 重點 |
|---|---|
| **01 `index.html`** | curated lookbook：Opening（暖光引言、1句定位、主視覺、3房/2衛/60.5m²）→ 先看整體（俯視／南向／海報三個正確 lightbox）→ 設計重點4則短故事 → 五色材質色板 → 深松綠探索／下載 → 可展開設計假設。**390×844 高度 7,187 CSS px（約8.5屏），由 R4.2 的 14,317px 減半**；H1 34.12px（舊68.25px），首屏已見主 CTA 及主視覺，body 17px。首頁維持 evergreen：凡 R4 release-note／E32／D4／BW-01 詳細講解、R3 review section一律不在首頁，集中06及圖則頁。 |
| **02 `3d.html`** | 日光封面＋tap-to-load：未按 `#start-3d` 前只載入 poster／CSS／fonts／site.js，**不 fetch viewer.js、vendor 或 GLB**；按下才 dynamic import，顯示進度，成功後才進入 interactive canvas。手機 stage 約58.5svh、精簡房名熱點、7個視角 preset可橫掃、工具收在 `<details id="tools">`（≥1180px自動展開為 sticky rail）。保留 `window.__viewer`、九個熱點/房間、圖層、wall alpha、MEP `?mep=1`、room card copy；GLB/import失敗有原頁 error card＋retry，靜態 fallback links。 |
| **03 `vr.html`** | 新 `vr.css`（不再用 viewer.css）＋ `assets/js/v2_vr/entry.js` gate；封面先列三招觸控：拖曳環視／搖桿步行／房名傳送，主 CTA `開始第一身導覽`，首次載入約7.7MB按下才下載。按後直接載入，不再有舊長篇 welcome modal；`#vr-help` 保留操作說明、桌面鍵盤、WebXR 及 HOLD caveat。行走時 HUD 精簡、joystick／waypoints／工具不重疊、不遮 dock；保留 touch look／joystick／9 transmission／collision／WASD/QE/數字鍵/R、`window.__vr` 及 XR fallback。 |
| **04 `drawings.html`** | `drawings.css`：短 hero＋主要下載 CTA（合併6頁PDF、B-01 PDF、R4 notes）；師傅 register rail（桌面）；mobile filter tabs 可橫掃、48px、selected 不只靠顏色；每張 A3 sheet card有preview、purpose、key specs、visible hold/condition及fullwidth PDF/PNG下載；6 groups/6 cards保持。**Filter menu 共7項：** `全部圖則6`、**`CAD 原始整理底圖1`**、`E電制2`、`N上網網口1`、`W廚房水機1`、`A分體冷氣1`、`V對流風道1`；CAD項有獨立CAD badge／木色邊，按後只顯示CAD區並自動scroll到sticky header下（URL `#disc-cad`）；全部=六張圖＋CAD；E/N/W/A/V=只顯示該工程並隱藏CAD；`#disc-cad` fresh deep link有效。**`#cad-base` 原始 CAD 整理底圖**（2026-12-23加入）：FreeCAD/DWG→CAD原始整理版 A3大圖可點擊放大，附 PDF／R2010 DXF／原生 FCStd 三大下載卡及 optional PNG；hero軟連結＋桌面 register `CAD` row可跳轉；清楚標明係2026-12-21原始底圖、不含其後R4/R3修訂、不是最新施工圖。** R4 `#r4-review` spotlight含B-01、E32/D4/BW-01、R3沿用、HOLD/預算；詳細資料入 fold。COMPLETE SET 6 controls全留卡內。`#drawing-dialog` 正確 preview。 |
| **05 `originals.html`** | `originals.css`：日光 archive cover、短hero、amber「原圖 ≠ R4 設計圖 ≠ 施工圖」notice、archive docket、5張 large document cards＋2張PDF previews、provenance/manifest及可展開SHA／法務細節。原件／ZIP／PDF／索引圖等11檔全部 byte-identical；10個 preview trigger沿用；原圖是第三方參考，不是Sage & Oak設計。 |
| **06 `releases.html`** | `releases.css`：淺霧 hero＋R4 render；版本 jump chips可橫掃；**R4最新版預設展開**（4項改動、metrics、budget、HOLD、下載、commits）；**R3/R2/R1/R0為 native `<details class="fold rel-fold">` 預設收起**，summary有版本、完整標題、日期、狀態tag。`site.js` hash helper會自動打開目標 fold並scroll；`#r4 #r3 #r2 #r1 #r0 #patch-notes #r3-1 #r3-2`保留。R3.1/R3.2網站修正、版本紀律、全部7下載保持。 |
| **07 `gallery.html`** | **圖庫 · Sample Photos／Inspiration Archive（2026-12-25新增）**：13張戶主提供嘅空間參考樣片，4個分類（客飯廳4／睡房6／浴室2／廚房1），amber說明「樣片存檔，不是R4設計圖」。手機單欄、720px→2欄、1120px→3欄 masonry；卡片有category badge、可點擊放大、caption。Filter buttons 48px「全部13／客飯廳4／睡房6／浴室2／廚房1」，精確隱藏非選分類及更新status。Native `#gallery-dialog`：大圖WebP（長邊≤1800）、原圖尺寸/格式、箭頭按鈕、←/→鍵、左右swipe（垂直拖動唔觸發）、close後focus返原卡、Escape/backdrop、原圖下載（12 PNG＋1 WEBP原格式）。樣片原件與R4設計分開：原件放 `assets/gallery/originals`，另存work/Hermes；不是本項目render、施工或報價依據。 |
| **404 `404.html`** | 日光 plan icon＋404大字、返回首頁／3D／圖則大 links、七項dock（含圖庫）；`noindex`；GitHub Pages真實404。 |

## 檔案架構
```
site/
  index.html · 3d.html · vr.html · drawings.html · originals.html · releases.html · gallery.html · 404.html
  README.md · favicon.svg · site.webmanifest（背景/theme #eef2ea）
  assets/css/
    fonts.css（既有 self-hosted，106 woff2 未改）
    site.css（v2 tokens/reset/type/topbar/dock/buttons/chips/notes/fold/lightbox/footer）
    home.css · drawings.css · originals.css · releases.css · viewer.css · vr.css · gallery.css · error.css
  assets/js/
    site.js（dialogs/filters/details hash；無 reveal/nav measuring）、gallery.js（樣片filter＋native lightbox arrows/keyboard/swipe/focus return）
    viewer.js · vr.js（引擎核心保留，改gate/HUD hooks）
    v2_vr/entry.js（新 VR tap-to-load gate）、spatial-data.js（未改）
  assets/model/flat-plan.glb（未改）
  assets/data/mep.json、assets/downloads/（16）、assets/drawings/（13）、assets/originals/（11）、assets/vendor/（7）、assets/fonts/（106）全部未改。
  assets/cad/（4 new, byte-identical copies from Hermes 01_FreeCAD）：平面方案_整理圖_A3.pdf（155,060）、平面方案_整理版_R2010.dxf（278,347）、平面方案_可編輯平面圖.FCStd（824,016）、平面方案_整理圖_A3.png（397,637；3307×2338 preview）。
  assets/gallery/（2026-12-25 new）：originals/13（原件副本，合共19,458,658 bytes；12 PNG byte-identical＋1 WebP original）、thumbs/13（≤1000px long edge WebP，427,406 bytes）、large/13（≤1800px long edge WebP，1,281,688 bytes）。
```
- 舊 `site.css` 的 R1–R4 累積 overrides、`.r4-section`/`.r3-section` CSS 已由新基礎取代；頁面不再引用舊 header/menu/reveal classes。
- 無新增 framework、npm runtime、CDN、外部圖床、analytics、cookies。
- `window.__viewer`／`window.__vr` hooks保留；3D/VR新 gate 見上。`viewer.js`新增 `failed` getter/`retry()`、hotspots chips避免出界；`vr.js`改stage-sized renderer/aspect、in-place retry、無 welcome auto-modal；movement/collision/XR logic不變。

## 設計／內容紀律
- 設計版本仍 **R4**：主廁電動清洗座蓋 provision、E32/D4、BW-01、MEP69點、GLB2,074 nodes／7,716,428 bytes、GLB maxY2.5；所有PDF/notes/預算/原始Excel不變。
- GLB、MEP json、13 drawings、16 downloads、11 originals（archive ZIP `1,867,812 bytes` SHA前16 `ba6827f52a4c7f92`）、model、data、vendor、fonts逐檔SHA與R4.2 baseline一致。
- 06保留完整release facts（R4/R3/R2/R1/R0、R3.1/R3.2）；首頁保持evergreen。R4 HOLD：型號／尺寸／水電／預算待選型及現場覆尺；未確認不可訂貨、鑽孔、封牆或施工。
- 所有內容只描述設計概念／provision，不構成施工批准、報價或訂單。
- **CAD底圖版本：** `assets/cad/` 四檔逐byte同 Hermes `01_FreeCAD` 原件一致；係2026-12-21原始整理版，供列印、二維編輯及沿革對照；唔係最新R4機電／施工圖。下載不需改動任何原檔。
- **物業顯示名稱（2026-12-24更新）：** 全站 authored pages／metadata 統一用 **`香港 · 恒順園 9 座 中層 D室`**（首頁可見位置行、首頁／05原圖則meta、05 lead、04 R2沿革備註、manifest）；舊「9D」顯示字樣不再用於現行頁面。第三方原圖、05 archive、downloads內既有歷史存檔原文保持byte-identical，不重寫原件。

## 驗證（2026-12-23）
- **`work/web/test_v2.cjs` 整合驗收：64/64 PASS**（log `work/web/test_v2_run.log`，結果 `test_v2_results.json`）：
  - 七頁 mobile 390×844：body17px、font loaded、one h1/main、新topbar/footer、舊header/reveal absent、dock六項全部on-screen≥44、active label正確、desk-nav hidden、footer active正確、零doc overflow、零外部resource、主要tap targets≥44、零console/network errors。 
  - 首頁高度7187、H1 34.12、CTA y381 h52 above fold、hero y588<844；evergreen無E32/D4/BW-01/release block、無reveal；4個 lightbox正確 src/title/自然尺寸/Escape；assumption fold、poster PDF/JPG、B01 guide、06 links。
  - Drawings：hero CTA兩個abovefold h52、7 tabs（含CAD）/6 cards/5 groups、E filter只2張、dialog E-01 correct、全部local links包括CAD四檔HTTP200、R4 spotlight/6 bundle controls。
  - Originals：amber notice、5 image+2 PDF cards、10 preview triggers、ZIP link（raw href）、archive card→orig-dialog正確、fold/hash。
  - Releases：R4 default visible facts/HOLD、4 folds default closed dated titles；R3 click展開全部 facts；fresh `?fresh=1#r2`只open r2並落header下；7下載全部200。
  - 404日光版、六項dock、recovery links。
  - 3D：pre-tap無viewer/vendor/GLB fetch、__viewer undefined、poster1200；click `#start-3d`→`__viewer.ready`、overview、9 hotspots、7 view presets、canvas704×984、tools11 controls；成功後零exception。
  - VR：pre-tap無engine/GLB、__vr undefined、cover/touch cues3；click `#vr-start-btn`→`__vr.ready`、room foyer、9 waypoints、canvas780×1420、cover hidden、stage visible、help/joystick；零exception。
  - Desktop1440七頁：inline desk-nav六項、dock hidden、無overflow、body17、零外部資源。
- **Agent specialised QA evidence（frozen final files）**：
  - Releases `final_check.cjs` 4/4：320/360/390/430/768/1024/1280/1440無overflow、tap≥48、visible body≥13、all-fold-open390版本、deep links；screenshots `work/web/v2_releases/shots/`。
  - Drawings `quick.cjs` final quick 11/11：320–1440 layout、facts visible/folded、downloads/hooks；前一輪 full filters/dialog/hash；`v2_drawings/shots/`。
  - Originals audit.all pass＋Chrome widths1440/1024/768/390/320，原件SHA／wording／links；`v2_originals/check.log`、shots；root修正 `.orig-card__frame min-height` 避免lazy未載入時按鈕縮至32px。
  - Viewer：patched legacy desktop suite **32/32**（click gate後）；throttled／GLB blocked／module blocked／GLB retry／WebGL failure path、320/360/390/768/1024/1180、mobile `?mep=1`；`v2_viewer/states_run.log`、shots。
  - VR：clean rerun **mobile82/82 + desktop63/63 + loading/retry9/9**，390×844、844×390 landscape、1440×900、touch drag/joystick/9 teleports/help/error；`v2_vr/` logs、shots。備註：`window.__vr.meshes`回報2852個scene primitives；設計文件2,074是GLB node/object count，不可直接當同一量；headless SwiftShader重負載有時序flake，clean sequential run通過。
- **測試沿革：** `work/web/` 舊 `test_pages.cjs`、`test_releases.cjs`、`test_originals.cjs`、`test_3d.cjs`、`test_vr*.cjs` 針對 R4.2 舊 markup（例如 `.rel-entry`／`.site-header`／自動載入3D）；已由 `test_v2.cjs` 及各自 `v2_*` 專項測試取代作 v2 驗收，舊檔與舊 log 保留作歷史，不應對新站重跑並當成回歸。
- **2026-12-23 CAD 加入後／filter menu更新：** `work/web/test_v2_cad.cjs` **18/18 PASS**（四檔byte-identical、三下載卡名稱/href/大小、原文事實/版本提醒、390/768/1440版面、native lightbox開啟PNG3307×2338＋PDF action、四個URL200、原本cards/groups/bundle保持；7 tabs labels/order；按CAD只顯示CAD＋隱藏6 groups＋status＋`#disc-cad`＋auto-scroll至header下y84；全部回復6張＋CAD；E只2張＋CAD隱藏；fresh `#disc-cad` deep link）。Drawings手機高度約16,700px（多咗 CAD內容，仍無overflow）。全站 `test_v2.cjs` 更新7 tabs後再跑 **64/64 PASS**（`work/web/test_v2_after_cad_menu.log`）。

## 上線
- Repo: https://github.com/sailingkay/flat-plan-3d ｜Live: https://sailingkay.github.io/flat-plan-3d/
- v2 redesign commit: **`7ca3287faf5063e80d7c5e16e8ea746ddf4310b5`**（README／存檔紀錄更新另見其後 docs commit）；Pages build/live verification及Hermes存檔見交付紀錄。
- 舊 Hermes folders 11(R4)、12(06更新紀錄)、13(首頁清理)保留；v2新交付另存 `14_網站重設計_日光家居誌_手機優先`。

## v2.4｜07 圖庫 Sample Photos（2026-12-25）
- **新增第七個全站 menu「07 圖庫」**：所有 authored pages（index／3d／vr／drawings／originals／releases／gallery／404）desk-nav七項、手機 dock七格（短label `圖庫` + 相片疊層 inline SVG）、footer七links；gallery頁三處 `aria-current`。共用site.css dock改七等分及較窄側padding：390px每格約55×56px、320px約45×56px；實測320–1440無topbar/page overflow。
- **`gallery.html` / `gallery.css` / `gallery.js`**：明亮日光靈感畫廊；13張由戶主提供嘅樣片全部存入，4類別。Hero精簡：手機首屏已見filter bar及第一張相片開頭（first card top≈693 vs dock778）；之後masonry 1→2→3欄（720/1120 breakpoints）。卡片完整保留原比例不裁切，category pill、放大icon、標題與短description；sticky filter bar；不是R4 render／施工圖之amber聲明顯著。
- **樣片資料夾：**
  - `work/gallery/source_originals/` — 13個附件副本，原封不動（總18.56 MiB；來源hash全部核對）。`work/gallery/build_gallery.py`可重建；`gallery_manifest.json`有title/category/desc/format/hashes/dims。
  - `site/assets/gallery/originals/` 13原件（12 PNG opaque RGBA→原byte copies；06號原本其實係WebP bytes，以 `.webp` 正確extension存放）；可從燈箱下載。
  - `site/assets/gallery/thumbs/` 13個≤1000px長邊WebP（總427,406 bytes）；`large/` 13個≤1800px長邊WebP（總1,281,688 bytes）。網站顯示只用優化WebP，原件只在按下下載時取。
- **分類：** 全部13；客飯廳4（01電視特色牆、05客飯廳與房門洞、06鋼琴與卡座餐區、13鋼琴餐區俯瞰）；睡房6（02窗邊書桌睡房、03上下格床與書桌、04地台睡房與衣櫃、07睡房俯瞰收納編排、08上下格床房俯瞰、09平台睡房俯瞰）；浴室2（10長洗手台、11斜角）；廚房1（12狹長廚房俯瞰）。Caption／alt以實際contact sheet對相後撰寫。
- **Filter：** `.gallery-filter[data-filter]` buttons48px、aria-pressed、✓只selected；"全部"顯示13，各category只顯示符合card及更新status例如「顯示睡房：6 張樣片」；不重排DOM，lightbox索引仍對應全部13。 
- **Lightbox：** native `#gallery-dialog` `closedby=any`；點任何卡顯示 largeWebP、原圖px/format、tag、desc、`01 / 13` counter；上／下一張按鈕（48px）、←/→鍵盤、pointer swipe左右（dx≥46及橫向主導；垂直drag唔觸發）、wrap-around；關閉按鈕/Esc/backdrop；`close`事件明確將focus還原原本開啟卡（修好programmatic click時focus null）。下載原圖link格式／ext對應實際原件（12 PNG、06 WEBP）。原生dialog＋CSS backdrop blur、loading opacity。
- **測試：** 新 `work/web/test_v2_gallery.cjs` **18/18 PASS**（`test_v2_gallery_run.log`、`test_v2_gallery_results.json`）：13原件hash對來源、尺寸/檔案bytes、source one h1/cards/filters/no external、mobile390 layout/dock7/first photo visible/filter buttons、13 lazy thumbnails、全部5 filters counts/status、dialog開第一張1800×1343正確metadata/original link、next button02、鍵盤←wrap到13→wrap返01、swipe左／垂直忽略／swipe右wrap、close focus restore、第10張bath開/Esc關、42 local asset URLs200 bytes、zero errors、12 widths320–1440 responsive及1→2→3 columns。
- **全站 `work/web/test_v2.cjs`：70/70 PASS**（`test_v2_after_gallery.log`）— 八個HTML頁（含gallery）mobile390 dock7 active `圖庫`/body17/no overflow/zero errors、desktop1440 inline7 nav、原有3D/VR gate、drawings filters、original、releases等全部保持。 
- **交付：** Hermes新folder `18_網站_07圖庫_sample_photos`（完整站ZIP v2.4、手機/桌面截圖、filter/dialog截圖、原始13張sample photos副本、contact sheet、測試logs、SHA256）。舊資料夾保留。
