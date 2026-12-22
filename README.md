# Sage & Oak｜森綠 · 橡木之居 — 靜態網站（R2 樓底 2,500 修正版）

由一張 2D 平面圖（`平面方案.dwg`）重建的室內概念提案：三房 · 雙衛 · 約 60.5 m² 室內淨面積（圖面估算）。`site/` 是完整、無 build step 的靜態網站，可直接發佈到 GitHub Pages project path（例如 `https://sailingkay.github.io/flat-plan-3d/`）；所有 URL 均為相對路徑，無外部 CDN、無追蹤、無 server API。

> **R2 · 2026-12-22 · 樓底 2,500 修正版（待現場雷射覆尺）**：恒順園 9D 專案主檔（2026-12-13 業主＋BD 圖則）確認實際樓底為 **2,500 mm**（8.2 呎），R1 沿用的 2.70 m 假設已廢除。R2 把衣櫃間房牆、趟門、上下格床、冷氣 FCU、AP／排氣扇與 E21 地台電位全部下調或修正；平面、傢俬腳印與 60.5 m² 面積不變。**R2 屬桌面修訂，未經現場雷射覆尺 4 點、天花樑底及承辦商確認前，不可落單或開工。**
>
> R1（2026-12-21）室內設計修訂仍然有效：次臥二拆去舊玻璃隔斷，改為衣櫃間房牆（客廳面胡桃木格柵背牆／睡房面五扇橡木格柵櫃門）、+220 mm 榻榻米地台（5 塊榻榻米、低 futon、升高書檯）與停靠走廊的實木橡木趟門；次臥一改為自然橡木上下格床（護欄、南側六級木梯）。
>
> 概念視覺化，並非施工圖、報價或銷售依據。原始 DWG 保持不變；牆高、物料、燈光、機電點位均為設計假設。
>
> **05 原圖則（2026-12-22 新增）**：依用戶明確指示「放上github page, 05 原圖則」，把 `output/08_原圖則/` 的第三方原件參考存檔加入成為第五個頂層頁面 `originals.html`（導覽列 01–05）。此為來源存檔，**不是 R3 設計**，也不代表 R2 曾被修改。

## R2 數字一覽

| 項目 | R2 修正值 | 備註 |
|---|---|---|
| 樓底 | **2,500 mm** | 依專案主檔；待現場雷射覆尺 4 點、樑底確認 |
| 衣櫃間房牆 | 主體最高 **2,455 mm**（頂線 z2,405–2,455；線帽 2,670–2,705 已下調） | 離天花約 45 mm shadow gap／填縫收口；橡木櫃門頂 2,385；不是結構牆 |
| 趟門 | 葉扇高 **2,316 mm**（z32–2,348）；古銅路軌 **z2,365–2,410** | 打開時停泊走廊牆（x≈3.604–3.650、y≈5.40–6.34 m）；走廊局部淨闊約 828 mm；固定屏板頂 2,500、上門楣底 2,370 |
| 次臥一上下格床 | 下層床架 z0.060–0.205、薄褥頂 **+395 mm**；上層承托板 z1.240–1.320、薄褥頂 **+1,520 mm**；護欄頂 **+1,760 mm**；六級木梯 z0.220–1.240 | 上層褥面至天花約 **980 mm**；下層褥面至上層床板底約 **845 mm**；外框約 1,962 W × 1,085 D mm；床品實際厚度須覆核 |
| 冷氣 FCU-01～04 | 全部降至 **z2,060–2,360**（FCU-01 2,060–2,360、FCU-02 2,060–2,350、FCU-03 2,060–2,345、FCU-04 2,060–2,330） | 頂部離天花約 140–170 mm；FCU-03 裝於次臥一**南牆高位，距床南緣約 1.36 m，不在床頭／護欄正上方**；FCU-04 向北越過床位，避開枕頭、床頭、衣櫃線帽 |
| 天花設備 | AP-01／AP-02、EF-01／EF-02 機身底部 **z2,440 mm** | 全部 67 個 MEP 點位 z ≤ 2,450 mm |
| 次臥二地台電位 | **E21 絕對 540 mm**（地台面 +320／榻榻米面 +308，較 R1 +70 mm）；E22／E23 920；S08 1,420；D06 520 | 地台 +220 mm 不變；E21 在書檯側板，不在床褥後 |
| 面積／模型 | 約 60.5 m²；GLB 7,569,028 bytes（≈7.6 MB）、2,064 節點／網格、70 材質 | 圖層 64 / 48 / 1,574 / 378 = 2,064；碰撞沿用 62 點室內多邊形＋28 個腳印 |

### 未計入基準的待決事項（R2 Review）
- **趟門聲學升級**（建議選項）：重型靜音緩衝路軌、門邊防撞隔音毛條、自動升降門底封條、Z 型消音回風百葉，參考 +HKD 2,000–4,500；基本方案維持門底 ≥20 mm 回風隙，任何縮窄方案必須保留有效回風。
- **供電容量**：R1 的 63A 單相只屬概念；1990 年舊樓原裝總掣可能 40／50／60A，須註冊電工實測入屋總掣、主線、電錶及向管理處確認。**D3 4.0 mm² 屬保守設計而非錯誤**；如改 2.5 mm² 須就連續負載、敷設散熱、壓降及隔離掣端子容量書面覆核。室外機 ODU-01 4HP 實際尺寸／重量、原裝冷氣台承重、可達性與法團／MWCS 要求須核實；「客廳獨立 1 拖 1＋房間 1 拖 2/3」單點故障替代方案未寫入 R2 模型。
- **廚房排風**：首選 Ø200 mm 油煙管；如原裝孔只 Ø150 mm，改用製造商容許 Ø150 喉的高靜壓變頻抽油煙機（供應商書面確認 ≥600 m³/h、靜壓、噪音），不可擅自擴外牆孔。
- **工人房**：R1／R2 新設計師平面為 3 房 2 衛，沒有獨立工人房；舊方案「預留工人房位」已被 2026-12-17 新平面取代。如需預留暗藏冷氣去水、電位及開關，須於封板前指示（參考 +HKD 2,500–4,500，未計基準）。
- 完整內容見 `assets/downloads/Sage-and-Oak_R2_review_sheet_A3.pdf`（及 PNG）與 `Sage-and-Oak_MEP_notes_R2.md`；`Sage-and-Oak_MEP_notes_R1.md` 保留為歷史版本。

## 頁面

| 檔案 | 內容 |
|---|---|
| `index.html` | 品牌首頁：深森綠 hero、設計敘事、**R2 樓底修正**八格數字摘要＋三張 R2 局部渲染卡（衣櫃牆 2,455／趟門 2,316／上下格床 +395・+1,520・+1,760）、待決事項註記、材質色板、R2 三視圖＋海報畫廊、九空間平面索引（SVG，衣櫃牆／趟門示意）、流程、五類師傅圖則預覽、免責聲明、原生 `<dialog>` 燈箱。 |
| `3d.html` | 互動 3D：three.js r187 + GLTFLoader + OrbitControls；拖曳旋轉、滾輪／雙指縮放、右鍵平移；7 個預設視角＋9 個熱點；4 組圖層（牆體與外窗 64／門扇 48／傢俬・廚衛・軟裝 1,574／地板與基座 378）；牆體透明度、自動旋轉；67 個 R2 MEP 點位按 6 類疊加（`?mep=1` 或 `?mep=power,switch,data,water,hvac,airflow`）。 |
| `vr.html` | 第一身導覽 + WebXR-ready：眼睛高度 1.55 m、無屋頂 GLB、62 點室內多邊形＋28 個障礙（R2 高度修正不改變步行平面）、拖曳環視、WASD／方向鍵、Shift、Q／E、1–9 傳送、R 回玄關、九個金色光圈、即時房間名與指南針；觸控拖曳＋螢幕搖桿。 |
| `drawings.html` | R2 師傅圖則庫：5 類工程、6 張 A3 PDF＋6 張 PNG 預覽；**R2 樓底 2,500 修正及 Review 回應** A3 檢討表 callout／燈箱；E-02 11 開關面板、Z1–Z11、S08 定案（1,420 mm）；E21 540、FCU 2,060–2,360、AP／排氣扇 2,440、D06 520；A-01 修正 FCU-03 位置描述；V-01 TG-03、Ø200／Ø150 替代、聲學升級；合併 6 頁 PDF、67 點 MEP JSON、R2 機電協調說明下載。 |
| `originals.html` | **05 原圖則 · 原始參考存檔**：5 張第三方圖像卡（中原放盤圖／樓層分佈＋面積表／粉紅原裝圖則；BD FLAT-D 標尺寸工作副本／Blocks II–III 標準層全圖）＋全座 PDF 兩頁預覽；原生 `<dialog>` 原件燈箱（原件下載／另開新視窗）；醒目的「原圖 ≠ R2 設計圖 ≠ 施工圖」使用限制；來源、SHA-256 清單、`<details>` 完整雜湊、原件參考包 ZIP、來源說明、索引總覽；與 R2 圖則／Review／首頁 R2 互相對照。 |
| `404.html` | 自訂找不到頁面。 |
| `favicon.svg`、`site.webmanifest` | 圖示及 PWA manifest（無 service worker）。 |

## 本機預覽

```powershell
cd flat-plan-project\site
python -m http.server 8788
# 開啟 http://127.0.0.1:8788/index.html
```
ES modules、importmap、fetch 與 GLB 需要 HTTP；直接 `file://` 只會看到錯誤提示。GitHub Pages 把 `site/` 內容放在發佈根即可；全部連結相對路徑；WebXR 需 HTTPS（GitHub Pages 已符合）。

## 目錄

```
site/
├─ index.html · 3d.html · vr.html · drawings.html · 404.html
├─ favicon.svg · site.webmanifest · README.md
└─ assets/
   ├─ css/      site.css（含 R2 數字摘要、R2 Review callout）、viewer.css、originals.css（05 原圖則＋首頁 provenance teaser）、fonts.css
   ├─ js/       site.js（含原件燈箱 `#orig-dialog`）、viewer.js、vr.js、spatial-data.js
   ├─ vendor/   three.js r187 + GLTFLoader／OrbitControls／RoomEnvironment／utils（全部本機）
   ├─ fonts/    Bodoni Moda、Noto Serif TC、Noto Sans TC 的 WOFF2 子集（OFL）
   ├─ img/      R2 hero／俯視／南向／海報／整理圖、detail 裁切、r2-bunk／r2-tatami／r2-door、r2-review、grain；`originals/` 為 05 原圖則的優化 WebP 縮圖／燈箱預覽（orig-01…orig-05、orig-index、orig-pdf-p1/p2 及 -lg）
   ├─ drawings/ R2 6 張 PDF + 6 張 PNG + 合併 6 頁 PDF（原始檔名）
   ├─ originals/ 05 原圖則存檔：5 張第三方原件＋原 PDF＋`PDF頁面預覽/` 2 張渲染 PNG＋索引總覽 JPG＋`SHA256SUMS_原圖則.txt`＋存檔版來源說明 md（全部與 `output/08_原圖則/` 逐 byte 相同，見下）
   ├─ data/     mep.json（R2：67 點，6 類，全部 z ≤ 2,450 mm）
   └─ downloads/ R2 A4 海報 PDF/JPG、A3 整理圖 PDF、R2 MEP JSON、R2 機電協調說明、R2 檢討表 A3 PDF/PNG、R1 說明（歷史）；05 原圖則：`Sage-and-Oak_05_原圖則_參考包.zip`（6 原件＋網站版說明＋SHA256SUMS）、`Sage-and-Oak_05_原圖則_來源及使用說明.md`（網站版，含發佈附註）
```

## 資料與座標
- 模型：`assets/model/flat-plan.glb`（R2：7.6 MB，2,064 個 glTF mesh 節點、70 種材質、無貼圖／相機／燈光；無屋頂；最高點 2.500 m）。1 unit = 1 m；平面 x → three.x、平面 y → three.z = −y、高度 → three.y；樓面 y≈0；眼睛高度 1.55 m。
- 圖層（依頂層節點名稱）：`牆體_ / 窗_` 64、`門_` 48、`地台_ / 地坪_ / 基座_` 378、其餘傢俬／廚衛／軟裝／衣櫃間房牆・趟門・上下格床 1,574（含 15 個書頁子節點）＝ 2,064。
- 碰撞：`spatial-data.js` 由 `work/blender/blender_geom.json` 的 `interior` 62 點多邊形＋28 個腳印產生，玩家半徑 0.18 m。R1 起：衣櫃間房牆 `[0.14,7.65,3.50,8.27]`、上下格床連木梯 `[0.78,4.78,2.76,6.08]`、停靠趟門 `[3.604,5.40,3.65,6.34]`；R2 高度修正不改腳印，沿用不變；地台為 +220 mm 抬升非障礙。
- MEP：`mep.json` 為 `R2 · 2026-12-22 · 樓底2,500修正版（暫定；待現場雷射覆尺）`，67 點：power 32、switch 11、data 9、water 3、hvac 6、airflow 6；z 為主層 FFL0 起的絕對高度（mm）。3D 疊加映射為 `x/1000, z/1000, −y/1000`，預設全關。

## WebXR 與限制
- `vr.html`：`renderer.xr.enabled = true`、`immersive-vr` session、`local-floor`；控制器射線指向地板金色光圈按 select／trigger 傳送；搖桿左右 ±30° 快速轉身、前後步行（碰撞）；無頭顯時顯示「未偵測到 VR 頭顯：已啟用第一身模式」。
- **WebXR 未經實體頭顯測試** — 只驗證降級路徑、接口、第一身模式；控制器按鍵、搖桿軸向、站立身高可能需按裝置微調。
- R2 仍屬概念／桌面修訂：樓底 2,500 mm 待現場雷射覆尺；衣櫃間房牆屬訂造傢俬非結構牆；趟門非防火門；上下格床承重／防翻倒／床品厚度須按製造商及訂造圖核算；全部機電點位只供協調。
- 效能：headless SwiftShader 約 1–2 fps；R2 GLB 約 2,800+ draw calls，桌面獨顯預期流暢，低階手機可能較吃力（pixelRatio ≤ 2）；無 Draco。
- `output/01_FreeCAD` 整理圖沿用為原 DWG 重建底圖（R2 只修正高度，平面不變）；R2 房間改動以 3D、三張 R2 渲染、海報及 R2 圖則為準。
- 海報、圖則、合併本、MEP JSON、R2 說明與 R2 檢討表為 root 交付檔複本；原檔更新時需重新覆蓋 `site/assets/`（並重跑 `work/web/build_assets.py` 等）。

## 已驗證（本機 headless Chrome + SwiftShader；R2 重跑）
- `test_3d.cjs`：R2 GLB 載入、2,064 節點分類 64/48/1,574/378、拖曳／滾輪／預設／熱點／圖層／牆體透明度／自動旋轉、6 類 MEP（32/11/9/3/6/6＝67、`R2 · 67 點`）、`?mep=`；無 R0／舊高度文案。
- `test_vr.cjs`：第一身載入、9 傳送點 free 及房間對應、R2 沿用腳印碰撞（衣櫃牆／床／木梯／趟門葉 blocked；走廊、次臥二門口、房內、地台、主臥門口 walkable）、W、E、拖曳、撞牆、1–9、R、說明、XR 降級。
- `test_pages.cjs`：首頁 R2 區（3 張 R2 渲染、R2 樓底 2,500 修正版、2,455／+395／2,316 等）、圖則庫 R2（11 開關、S08、E21 540、FCU 2,060–2,360、AP 2,440、Ø150、FCU-03 1.36 m、review callout、無舊值／R0／HOLD）、12 個 PDF/PNG、review sheet PDF、404、手機選單、reveal、圖片、零錯誤。
- `test_mobile_apps.cjs`：390×844 觸控；3D 單欄與 2,064 圖層；VR 觸控環視、搖桿步行、傳送、HUD 不溢出。
- 截圖在 `work/web/shots/`；結果 JSON／log 在 `work/web/`。

## 重新產生輔助資產（開發者）
`work/web/`：`build_assets.py`（R2 WebP 含 r2-bunk／r2-tatami／r2-door／r2-review／下載複本）、`build_plan_svg.py`＋`inject_plan.py`、`walkability.py`＋`make_spatial.py`、`rename_r1_to_r2.py`＋`apply_r2_copy.py`（＋part2，R2 文案更新已執行）、`fetch_fonts.py`、`harness.cjs`、`test_3d.cjs`／`test_vr.cjs`／`test_pages.cjs`／`test_mobile_apps.cjs`、`shoot_r2.cjs`、`smoke_final.cjs`；**05 原圖則**：`build_originals.py`（逐 byte 複本＋SHA-256 核對＋WebP 縮圖／燈箱＋網站版說明＋ZIP）、`apply_originals.py`（全站導覽 05／頁腳／首頁 teaser／404／manifest）、`test_originals.cjs`、`shoot_r2.cjs`（index 截圖）。

## 05 原圖則（Original Plans Archive · 2026-12-22 新增）

- **定位**：第三方原件參考存檔（provenance / reference archive）；**不是 R2 設計圖、不是施工圖、不是 R3**。原裝是兩房（2 房 2 廁）；R2 源於 2026-12-17 設計師新三房平面 `平面方案.dwg`。R2 樓底 2,500 mm 依專案主檔紀錄，不能靠肉眼從營銷／工作 JPG 驗證。
- **六個原件（全部逐 byte 保留；與 `output/08_原圖則/` 及用戶 Downloads 原件 SHA-256 一致）**：
  | # | 原件 | 格式／尺寸／bytes | SHA-256（前 12…後 8） |
  |---|---|---|---|
  | 01 | `恒順園9座.png` | PNG RGBA 334×729 · 186,710 | `3722ec7f88bd…e031ea2` |
  | 02 | `恒順園9座.jpg` | JPEG RGB 954×1098 · 134,897 | `83a57e959872…647df0c8` |
  | 03 | `原裝圖則_中原_高清.jpg` | JPEG RGB 2048×2048 · 232,024 | `201d21c964c2…b619a7aad` |
  | 04 | `BD圖則_FLAT-D_標尺寸_20261213.jpg` | JPEG RGB 1297×1041 · 280,388 | `d7eeb1a0680c…c5165cd3f0c` |
  | 05 | `BD圖則_BlocksII-III_標準層.jpg` | JPEG RGB 2304×1728 · 596,327 | `3f4cdae9f741…f7e21fa1` |
  | 06 | `屯門-恆順園-全部期數-9座.pdf` | PDF 2 頁 · 2,312,088 | `c9d81830b2d6…fd2b2f02` |
  原件合共 **3,742,434 bytes（約 3.74 MB）**；5 圖像 1,430,346 bytes＋PDF 2,312,088 bytes。
- **衍生檔案（非原件，已標明）**：`PDF頁面預覽/…頁1_預覽.png`（2000×1940）、`…頁2_預覽.png`（2000×1222）— 由原 PDF 以 PDFium 2× 渲染；`00_原圖則_索引總覽.jpg`（2400×2180，977,566 bytes）。網站以優化 WebP 顯示（`assets/img/originals/`），原件 PNG/JPG 可供下載／另開。
- **核對**：`site/assets/originals/` 已複製 11 個存檔檔案（6 原件＋索引＋2 預覽＋存檔版說明＋SHA256SUMS），全部與 `output/08_原圖則/` byte-identical；`SHA256SUMS_原圖則.txt` 10 項逐一核對通過。原始下載檔及 `output/` 沒有被改動。
- **來源說明兩版本**：`assets/originals/來源及使用說明_05_原圖則.md` 為 2026-12-22 整理時的快照（原文保留，內文「沒有公開上載」指當時狀態）；`assets/downloads/Sage-and-Oak_05_原圖則_來源及使用說明.md` 為網站版：逐字保留原文，只把「沒有公開上載」一段按用戶其後指示更新為「已隨網站於 GitHub Pages 展示，僅作個人項目來源紀錄」，並加發佈附註。ZIP 內的說明為網站版；ZIP 的 SHA256SUMS 對應存檔版，故網站版 md 與存檔版雜湊不同屬預期。
- **版權與使用限制**：原件含水印／聲明及 BD 資料，版權屬中原地產／屋宇署等原權利人；按業主指示公開展示，**不可當作公有領域、另行轉載或作商業用途**；只供個人項目來源參考。原圖不可作量度、訂造、施工、驗收、法律或按揭用途；BD FLAT-D 是帶註記工作副本、非屋宇署核證副本；法定用途請向屋宇署 BRAVO 申請正式副本。原件水印、註解、掃描斜度／模糊全部保留。
- **下載**：`assets/downloads/Sage-and-Oak_05_原圖則_參考包.zip`（六個原件＋網站版來源說明＋SHA256SUMS；1,867,812 bytes）；亦可於 `originals.html` 逐張下載原件、原 PDF、預覽 PNG、索引 JPG、SHA256SUMS。
- **首頁**：`index.html` 新增 `.originals-teaser`（「05 原圖則 · 原始參考存檔 — 由原圖開始，保留來源。」）連到 `originals.html`；全站頂部導覽（index／3d／vr／drawings／originals／404）與頁腳（index／3d／drawings／originals）已加入 **05 原圖則**；`vr.html` 無頁腳故只更新頂部導覽；404 文案更新為五個地方。

## 05 原圖則驗證（最終一輪）

- **`test_originals.cjs`：26/26 PASS** — 存檔檔存在；桌面 title／單一 h1／landmarks／fonts self-hosted／零外部請求；頂部導覽 5 項、目前頁 `05 原圖則`、頁腳連結；5 圖像卡＋2 PDF 預覽卡＋10 個原件燈箱觸發；notice 必讀字句（原圖 ≠ R2…／兩房／非核證副本／水印／不可量度／BRAVO）；`<details>` 含 ≥10 個 64 位 SHA-256；全部圖片載入、reveals 14/14；頁內引用 23 個 asset URLs 全部 200；原件卡燈箱（原 PNG、標題、下載／另開連結）、Escape 關閉；PDF 卡燈箱（優化 lg WebP、原 PNG 連結）；關閉按鈕；零 console/network 錯誤。首頁導覽 5 項（wide）＋footer＋teaser 載入；3d／vr／drawings／404 導覽 5 項、無橫向溢出；3d 與 vr smoke：R2 GLB ready；手機 390×844：原圖則單欄、無溢出、選單 popover 5 項、全頁圖片載入、reveals 14/14、零錯誤。
- **`test_pages.cjs`：39/39 PASS**（手機選單斷言更新為 5 連結含 05 原圖則；R2 其他不變）。
- **`test_mobile_apps.cjs`：14/14 PASS**（R2 3D 圖層與單欄、VR 觸控環視／搖桿步行／傳送）。
- 3D／VR 完整 R2 測試（28/28、25/25）在 nav 變更前已通過；nav 變更後 `test_originals` 已做 3D／VR GLB ready＋零錯誤 smoke，頁面無其他改動。
- **總站體積**：加入 05 原圖則後 **34.78 MB**（161 files；R2 為 23.02 MB；原圖則存檔原件＋索引＋PDF 預覽＋ZIP 約 11.8 MB，屬離線存檔本質，超出最初 R2 的 <25 MB 理想值；瀏覽原圖則頁只載入約 1.24 MB 優化 WebP 以內，原件只在放大／下載時讀取）。
- **截圖**：`work/web/shots/originals-desktop.png`、`originals-full-desktop.jpg`、`originals-dialog.png`、`mobile-originals.png`、`mobile-originals-menu.png`、`mobile-originals-full.jpg`、`index-hero-desktop.png`（已刷新，顯示 05 導覽）、`index-originals-teaser.png`。
