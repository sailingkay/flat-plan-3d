# Sage & Oak｜森綠 · 橡木之居 — 靜態網站（R4 · 2026-12-22 · 主廁電動清洗坐廁 provision）

由一張 2D 平面圖（`平面方案.dwg`）重建的室內概念提案：三房 · 雙衛 · 約 60.5 m² 室內淨面積（圖面估算）。`site/` 是完整、無 build step 的靜態網站，可直接發佈到 GitHub Pages project path；所有 URL 均為相對路徑，無外部 CDN、無追蹤、無 server API。

> **R4 · 2026-12-22 · 主廁電動清洗坐廁（暖座／溫水清洗／暖風，provision only）**：業主指示主廁改電動清洗坐廁。R4 在 R3 基礎上只新增主廁 **電動清洗座蓋**（保留原有壁掛陶瓷座廁／水箱輪廓；暖座圈、後置主機、掀開上蓋、不銹鋼清洗桿、暖風出口、側控面板只屬代表性幾何，**不是任何品牌型號施工圖**）。新增專用 **E32 防水13A插座（主衛東牆、坐廁南側、z1,100 暫定、IPX4 或更高按型號）＋ D4 獨立16A RCBO、2.5 mm² 銅線**；在用回路 15→16、20位DB備用5→4。新增 **BW-01 食水支路**：只接食水，經角閥／濾網／防回流／加強軟管。全屋 **69 個 MEP 點、GLB 2,074 網格、室內圖層1,584**。R4 仍待選定型號、實測座蓋尺寸／鉸鏈孔距／電源線／水壓及持牌電工／水喉確認；未計入原 R1 基準的暫估增項約 HKD6,000–17,500+（設備＋水電），詳見 B-01 及網站下載 R4 notes。
>
> **歷史**：R0（2026-12-21）初次概念協調 → R1（2026-12-21）次臥二拆玻璃隔斷／衣櫃間房牆＋+220 mm 榻榻米地台＋趟門、次臥一上下格床 → R2（2026-12-22）樓底由 2.70 m 假設更正為 2,500 mm（衣櫃 2,455、下層褥面 395、上層 1,520、FCU 2,060–2,360、EF 2,440 等，R2 檢討表／R2 說明保留於 downloads 作歷史） → R3（2026-12-22）天花分層＋人體工學＋收口精修 → **R4（2026-12-22 深夜；12-23 00:37 HKT 完成上線）主廁電動清洗坐廁 provision，為現行版本**。
>
> 概念視覺化，並非施工圖、報價或銷售依據。原始 DWG 保持不變；牆高、物料、燈光、機電點位均為設計假設。**R4 主廁清洗座蓋屬 provision only；R3 基線屬桌面精修。全部待現場雷射覆尺、型號確認、天花分層、樑底及持牌承辦商核實，未確認不可落單、訂造、鑽孔、封牆或開工。**

## R3 基線 × R4 現行數字一覽（mm，主層完成地面 FFL0 起計之絕對高度；R4 沿用 R3 樓底／天花／床位／衣櫃／書檯／趟門，只改主衛座廁及新增 E32／D4／BW-01）

| 項目 | R3 現行值 | 備註 |
|---|---|---|
| 結構樓底／完成天花 | 結構板底 **2,500**（假設）；**浴室鋁假天花完成面 z2,250（暫定）** | 離板底約 250 mm 藏管層。Ø150 保溫排氣管外徑約 170–180 mm＋吊碼、鋁龍骨、轉彎約 230–250 mm，屬緊湊；風機／管件／檢修口要求更高時天花再低或改管。**EF-01／EF-02 由 R2 的 2,440 改為 z2,250（完成面）** |
| AP-01／AP-02 | **2,440**（機身底部；離板底約 60 mm） | **只限無全假天花／燈槽／跌級／管槽**的客飯廳／走廊位置，薄身明裝貼結構板底；若做假天花／窗簾盒／冷氣槽，須移出、明裝於完成面以下或改用有檢修口的嵌入式型號，**不可封死於夾層** |
| FCU-01～04 | **z2,030–2,330**（FCU-01 2,030–2,330；FCU-02 2,030–2,320；FCU-03 2,030–2,315；FCU-04 2,030–2,300） | 由 R2 再下調 30 mm；機頂至 2,500 假設平板底幾何淨距約 **170／180／185／200 mm**，**不是通風保證**。逐機實測上方樑底／窗簾盒／跌級／冷媒管槽，並滿足所選型號手冊的回風、拆洗濾網及維修淨空；不足則降機、移位或改局部天花。FCU-03 沿用 R2 南牆高位、距上下格床南緣約 **1.36 m**，不在床頭／護欄正上方，本輪只再下調 30 mm，不是新移；FCU-04 避開枕頭、床頭、新衣櫃線帽 |
| 次臥一超矮橡木上下格床 | 下層床架 **z0.035–0.160**（踢腳 z0.004–0.042、抽屜面 z0.050–0.138、黃銅拉鈕中心 z0.094）；薄褥 z0.160–0.350 → 下層褥面名義 **+350 mm**；上層承托板 z1.240–1.320；上層薄褥 100 mm（z1.320–1.420）→ 名義 **+1,420 mm**；護欄頂 **+1,760 mm**；木梯六級 z0.220–1.240、側軌頂 1,760 | **床褥上限 ≤120 mm → 上層褥面 ≤+1,440 mm；不可用厚彈簧床褥**。有效護欄名義 **340 mm**、最大 120 mm 褥時 **≥320 mm**。下層褥面至上層板底淨空 **890 mm**（R2 845）；名義上層褥面至 2,500 結構樓底淨空 **1,080 mm**。實際床品厚度訂購前覆核；承重／防翻倒由製造商或訂造圖核算 |
| 次臥二衣櫃間房牆 | 櫃身 z0.025–2.370、胡桃木線帽 z2.350–2.400、櫃身／線帽頂 **2,400 mm**；五扇橡木櫃門頂 **2.330**；客廳格柵頂 **2.330**、睡房格柵頂 **2.313**；另設 **現場裁切胡桃木頂封板 50–100 mm**（`衣櫃間房牆_現場裁切頂封板_50至100mm`，名義延伸 z2.398–2.500） | 按現場多點雷射**最矮天花**裁切、填縫收口。**如最矮點 <2,450 mm（櫃身 2,400＋最少 50）即 HOLD 衣櫃設計**；不可硬切櫃體或削天花。衣櫃牆屬訂造傢俬非結構牆 |
| 次臥二書檯／地台電位 | 書檯面絕對 **962 mm**（離地台板 +742／榻榻米面 +730，落入標準 720–750；R2 為 993，全組降至 31 mm）；地台 +220 mm 不變；**E21 540**（地台板 +320／榻榻米 +308，低於檯面 422）；E22／E23 920、D06 520（低於檯面 442）、S08 1,420 不變 | E21 在書檯／地台側板開孔，非玻璃、非床褥後 |
| 次臥二趟門 | 葉扇高 **2,316 mm**（z0.032–2.348）；古銅路軌 **z2.365–2.410**；固定屏板頂 2,500、上門楣底 2,370；停泊走廊牆（x≈3.604–3.650、y≈5.40–6.34 m），走廊局部淨闊約 **828 mm** | R3 取消凸出長黃銅桿及四粒外露拉手座，改**內嵌暗古銅凹槽拉手**（`趟門_次臥二_內嵌暗拉手_古銅倒角框`＋`_陰影凹槽`）：拉手連格柵只凸約 **4 mm**、相對葉面約 **13 mm**（R2 長桿凸出 36 mm），減少勾衫／撞到對面牆 S11／E24。S08 仍為**明裝**面板固定於橡木固定屏板（非嵌入屏板）；試裝確認開門行程不遮擋 S08。**基本方案**門底 ≥20 mm 回風隙或回風百葉（TG-03）；**可選聲學升級**（重型靜音緩衝路軌＋門邊毛條＋自動升降門底封條＋Z 型消音回風百葉，門底可收至 5–8 mm）屬**建議一次過加選，+HKD 2,000–4,500，未計入基準** |
| MEP | 69 點：電制 33（含E32）、開關 11、網口／AP 9、水機／食水 4（含BW-01）、冷氣 6、通風 6；全部 z ≤ 2,450 mm；`ceiling_design_assumptions` 另列天花分層假設 | R4 六頁圖則（REV R4，E-01含E32、E-02含D4）、合併 PDF、JSON69點、R4 機電協調說明、B-01主廁安裝協調圖；R3 notes/review保留歷史 |
| 模型／面積 | GLB **7,716,428 bytes**（≈7.72 MB）、**2,074** 網格節點、70 材質、raw maxY 2.500；圖層 **64／48／1,584／378＝2,074** | 面積約 60.5 m² 不變；碰撞沿用不變腳印（62 點室內多邊形＋28 障礙） |

### 未決／HOLD／可選（未計入基準；R3 修正屬零或中性成本，R4 座蓋及水電為暫估新增，未改原 R1 Excel）
- **R4 主廁電動清洗坐廁：** provision only；座蓋型號／外廓／鉸鏈兼容、淨空、電源線、E32 IP、D4線路、水壓／濾網／防回流待選型及現場覆尺。暫估新增約 HKD6,000–17,500+（設備＋D4/E32＋食水支線安裝）；未包括拆牆／重造洗手台／瓷磚修補；一體式智能坐廁另案。
- **趟門聲學升級**：建議一次過加選，+約 HKD 2,000–4,500，未計基準；任何縮窄門底縫方案必須保留有效回風。
- **供電 63A 暫定／HOLD**：須註冊電工實測總掣、主線、電錶及向管理處確認；7.2 kW 電磁爐＋3.0 kW 水機＋冷氣輸入可能超載。D3 4.0 mm² 屬保守設計（非錯誤）；改 2.5 mm² 須就連續負載、散熱、壓降及端子容量書面覆核。
- **ODU-01 4HP 平台／承重／拓樸**：尺寸、重量、鏽蝕、膨脹螺絲、可達性、排水及法團／富城／MWCS 審批未核；未批不可買機、訂支架、搭棚或開工。「客廳獨立 1 拖 1＋房間 1 拖 2/3」單點故障替代方案未計基準、未寫入模型。
- **廚房排風孔**：Ø200 首選；如現場只 Ø150，改用製造商容許 Ø150 喉的高靜壓變頻抽油煙機（供應商書面確認 ≥600 m³/h、靜壓、噪音），不擅自擴孔。
- **WM-01 換芯淨空**：≥W450×D200×H450 必須是扣除星盆底、U 型隔氣、去水橫支、冷水三通及層板後的**實際 NET 淨空**；訂購前以選定機型／濾芯抽換方向放樣，不足即 **HOLD 訂購**。
- **工人房**：R1／R2／R3 新平面為 3 房 2 衛、無獨立工人房；如要預留暗藏冷氣去水、電位、開關（+HKD 2,500–4,500，未計基準），封板前書面決定。
- 完整內容：`assets/downloads/Sage-and-Oak_R3_review_sheet_A3.pdf`（+PNG）、`Sage-and-Oak_MEP_notes_R3.md`；`R2_review_sheet_A3.pdf`／`MEP_notes_R2.md`／`MEP_notes_R1.md` 保留為歷史版本。

## 頁面
| 檔案 | 內容 |
|---|---|
| `index.html` | **首頁（2026-12-23 清理為 evergreen 設計敘事）**：hero 只保留「由一張 2D 平面圖開始…」generic 設計引言（已移除R4升級/HOLD release-note 段落）；narrative 只講空間、材質與生活（已移除R1/R2/R3/R4沿革）；gallery 三視圖、海報、平面索引 SVG、流程、師傅圖則預覽、05原圖則teaser、免責、CTA。**已移除 `.r4-section`（#r4 owner-upgrade）、`.r3-section`（#r3天花分層）、`#r4-dialog` 及相關圖片引用**；版本沿革/下載集中於 `releases.html`，首頁只保留「06 更新紀錄」link、current R4 stamp及必要B-01/poster下載。 |
| `3d.html` | three.js r187 互動 3D：R4 GLB 7.72 MB／2,074 網格／70 材質；圖層 64／48／1,584／378；69 個 R4 MEP 點位疊加（`?mep=`）；R3 精修 label、rail 說明與房間卡（客廳 2,400＋50–100 封板、次臥一 +350／890／+1,420／≤120／340／1,080、次臥二 2,400＋裁切封板／962／540／520／內嵌暗古銅凹槽拉手）。 |
| `vr.html` | 第一身導覽＋WebXR-ready；R4 GLB、相同步行碰撞（衣櫃牆／趟門／上下格床／木梯 footprints 不變）；R3 welcome／note 更新（結構 2,500 為假設、浴室假天花 2,250 暫定、FCU 再降 30、床褥上限 ≤120 等）。 |
| `drawings.html` | R4 師傅圖則庫：6 A3 PDF＋6 PNG＋合併 6 頁 PDF；**R3 精修 callout**（`#r3-review`，天花分層／人體工學／收口，下載 R3 檢討表 PDF＋PNG 燈箱）；E-01 電位、E-02 11 開關 Z1–Z11、S08 明裝定案 1,420、E21 540、D06 520；N-01 AP 2,440 條件式明裝；W-01 WM-01 換芯 NET 淨空／HOLD；A-01 FCU 2,030–2,330、FCU-03 南牆 1.36 m 沿用 R2 只降 30、逐機樑底淨空、ODU HOLD；V-01 EF 2,250、TG-03、聲學升級、Ø200／Ø150、WM 淨空；下載 R3 MEP JSON、R3 說明、R3 檢討表 PDF；R2 歷史連結保留。 |
| `originals.html` | **05 原圖則 · 原始參考存檔**（2026-12-22 新增，第五個頂層頁；不屬現行 R4 設計、原件不變）：5 張第三方圖像卡＋全座 PDF 兩頁預覽＋原件燈箱；醒目 notice 已更新為 **「原圖 ≠ R3 設計圖 ≠ 施工圖」**、原裝兩房 vs 現行 R4（沿用設計師新三房平面）；現行 links 指向 R4 B-01／R4 notes／`drawings.html#r4-review`／`releases.html#r4`。 |
| `releases.html` | **06 更新紀錄 · Release Notes & Revision Ledger**（2026-12-23 新增，第六個頂層選單；全站 header 6 項、footer 6 目的地）：hero現行R4＋「每一次修訂，都留下理由。」；設計修訂由新到舊 **R4 → R3 → R2 → R1 → R0**（日期、tags、改動、metrics、HOLD、下載）；網站熱修 **R3.1燈箱／R3.2 COMPLETE SET**；版本紀律。 |
| `releases.css` | 06 更新紀錄頁專用樣式（深森綠＋金 hero、暖象牙紙 ledger、R4 terracotta accent、R3 teal、patch cards、6-width responsive）。 |
| `404.html` | 自訂找不到頁面（導覽 6 項）；`favicon.svg`、`site.webmanifest`（R4 描述）。 |
| `assets/css/originals.css` | 05 原圖則頁與首頁 provenance teaser 樣式。 |

## 目錄（摘要）
```
site/  index.html·3d.html·vr.html·drawings.html·originals.html·releases.html·404.html·README.md
 assets/css/   site.css（含 R4 owner-upgrade／R3 天花分層帶／facts／note）、originals.css、releases.css、viewer.css、fonts.css
 assets/js/    site.js（燈箱：drawing-dialog、orig-dialog）、viewer.js、vr.js、spatial-data.js
 assets/img/   R4 hero／top／south／poster／poster-lg／detail-*／r4-bidet／r4-bidet-lg／r4-b01／r3-bunk／r3-tatami／r3-door／r3-review／grain；originals/ 為 05 原圖則優化 WebP
 assets/drawings/ R3 6 PDF＋6 PNG＋合併 6 頁 PDF（與 output/04_裝修師傅圖 逐 byte 相同）
 assets/data/  mep.json（R4 69 點＋ceiling_design_assumptions）
 assets/originals/ 05 原圖則 11 個存檔檔（byte-identical to output/08_原圖則；未受 R3 影響）
 assets/downloads/ R4 poster A4 PDF/JPG、R4 B-01 PDF/PNG、R4 MEP JSON、R4 notes、R3 歷史 notes/review、R2 歷史 notes/review、R1 notes、05 參考包 ZIP、05 來源說明（網站版）、keyplan PDF
 assets/fonts/ 子集 WOFF2（90 files，約 4.95 MB；self-hosted OFL）
```

## 資料與座標
- GLB：7,716,428 bytes、2,074 mesh nodes、70 materials、無貼圖／相機／燈光、無屋頂、raw maxY 2.500 m；1 unit=1 m；平面 x→three.x、y→three.z=−y、高度→three.y；眼高 1.55 m。圖層依頂層節點：牆體與外窗 64／門扇與門框 48／傢俬・廚衛・軟裝 1,584／地板與基座 378＝2,074。R3 新增 `衣櫃間房牆_現場裁切頂封板_50至100mm`、`趟門_次臥二_內嵌暗拉手_古銅倒角框`、`_陰影凹槽`。
- 碰撞：`spatial-data.js` 由 `work/blender/blender_geom.json` interior 62 點＋28 障礙生成，玩家半徑 0.18 m；R3 未改腳印，沿用衣櫃牆 `[0.14,7.65,3.50,8.27]`、上下格床連木梯 `[0.78,4.78,2.76,6.08]`、停靠趟門 `[3.604,5.40,3.65,6.34]`；+220 mm 地台為抬升非障礙。
- MEP：`mep.json` revision `R4 · 2026-12-22 · 主廁電動清洗坐廁（待型號／現場覆尺）…`，69 點分 6 類，全部 z ≤ 2,450 mm；EF-01/02 z2,250、FCU 中心 z 2,210/2,205/2,202.5/2,195（對應機身 z2,030–2,330/2,320/2,315/2,300）、AP 2,440、E21 540；`ceiling_design_assumptions` 含結構樓底 2,500、浴室假天花 2,250、藏管 250、AP 明裝條件、FCU 逐機樑底覆核、消防檢修。

## 05 原圖則（2026-12-22 新增；R3 期間未改原件）
- 六個第三方原件（5 圖像＋1 PDF 2 頁）逐 byte 保留：原件合共 **3,742,434 bytes（約 3.74 MB）**；`site/assets/originals/` 11 檔與 `output/08_原圖則/` byte-identical、`SHA256SUMS_原圖則.txt` 10 項核對通過。原件、索引、PDF 預覽、說明均未因 R3 改動；只更新網站上「現行 R3」措辭及 cross-link。
- 版權／使用限制：原圖 ≠ R3 設計圖 ≠ 施工圖；只供個人項目來源參考；不可當公有領域、另行轉載或作商業用途；原件含水印／聲明，未移除、未改圖。原裝兩房 vs R3 三房新平面；BD FLAT-D 非核證副本。存檔版說明為 2026-12-22 快照；網站版說明加發佈附註（按用戶「放上github page, 05 原圖則」指示）。
- 下載：`Sage-and-Oak_05_原圖則_參考包.zip`（1,867,812 bytes：6 原件＋網站版說明＋SHA256SUMS）；索引 JPG、預覽 PNG、SHA256SUMS 原樣可於 `assets/originals/` 取得。

## 已驗證（R4 最終一輪，headless Chrome + SwiftShader）
- **`test_pages.cjs`：51/51 PASS（2026-12-23 首頁清理後重跑）** — 首頁 evergreen 斷言：`#r4`／`#r3`／`.r4-section`／`.r3-section`／`#r4-dialog`／`.r4-card`／`.r3-facts` 全部不存在；hero／narrative 無 R1–R4沿革／E32／D4／BW-01／owner-upgrade字樣；release-note-only r3-bunk／r3-tatami／r3-door／r4-bidet／r4-b01 圖片不再被首頁引用；hero/top/south/poster/detail/orig-index正常載入；保留 core facts 60.5 m²／2,074／69 MEP；gallery lightbox、COMPLETE SET 6 actions、drawings B-01、手機六項選單等原本全部檢查繼續通過。
- **`test_3d.cjs`：32/32 PASS（最終單獨重跑）** — R4 GLB 2,074節點分層64/48/**1,584**/378；R4 badge／2,074／69個協調點位；主衛房卡電動清洗座蓋＋E32／D4／BW-01；R3上下格床／衣櫃／檯962文案保留；MEP chips power33／switch11／data9／water4／hvac6／airflow6＝69、`R4 · 69 點`；MEP overlay／top view；軟件測試 script 兩個舊期望（R4 version字串／法式用詞）已修正，R4功能無回歸。
- **`test_vr_r4.cjs`（R4 port）：25/25 PASS** — 傳送、碰撞、WASD、E、拖曳、撞牆、1–9、R、XR降級；R4 GLB ready；並行高負載時曾見焦點時序 flake，單獨跑全過。
- **`test_originals.cjs`：R4版保留原檔／燈箱／PDF／手機檢查；並行跑曾出現一次 lazy orig-index 900ms未趕上，單獨重跑結果見 `work/web/test_originals_r4_final.log`。`test_mobile_apps.cjs`：3D／VR R4；並行時 WebGL driver warning曾被誤計，單獨重跑見 `test_mobile_r4_final.log`。
- **檔案核對：** R4 drawings 13檔與 `output/04_裝修師傅圖`、R4 MEP JSON／notes／B-01、R4 poster PDF/JPG與 `output/03_PhotoCraft` 一致；R4 GLB 7,716,428 bytes／maxY2.5；05原圖則 archive 11檔未變。
- **截圖：** `work/web/shots/` R4 最新：`index-hero-desktop.png`、`index-r4.png`、`3d-bed2.png`、`vr-mbath.png`、`drawings-full-desktop.jpg`、`drawings-bundle-1179.png`、`live_drawings_bundle_1179.png`、`live_r3_top_dialog.png`、`mobile-*.png` 等。歷史 R3.1 燈箱／R3.2 COMPLETE SET修正仍包含在站內。

## 限制
- **R4 主廁電動清洗座廁 provision only：** 型號、座蓋外廓、座圈／鉸鏈兼容、座蓋至洗手台／淋浴屏淨空、電源線長、E32 IP等級、D4線路、水壓／濾網／防回流及安裝均由業主選型、現場覆尺、持牌電工／水喉匠及製造商確認；未確認不可訂貨、鑽孔、封牆或施工。暫估新增 HKD6,000–17,500+ 未計入原R1基準，非報價；一體式智能坐廁屬另案。
- **R3 基線仍在：** 結構樓底2,500假設、浴室假天花2,250暫定、FCU上方實際樑底、衣櫃最矮天花、AP明裝條件、WM-01 NET淨空、供電63A、ODU平台／拓樸全部待現場覆尺及承辦商確認；無結構／防水／消防／通風／法規保證，不是施工圖或訂單。
- **WebXR 未經實體頭顯測試**（只驗證降級狀態、接口、第一身模式）；headless SwiftShader 約 1–2 fps；GLB 約 2,800+ draw calls，低階手機可能較吃力。
- `output/01_FreeCAD` 之整理圖底圖沿用原 DWG；R3 只精修高度與收口，平面不變。05 原圖則頁 notices 所述原圖與現行 R4 無關，原件不因版本更新。
- 截圖／log 位於 `work/web/shots/`、`work/web/test_*_run.log`、`vr_r3_final.log`、`shoot_r3.log`；輔助腳本：`work/web/build_assets.py`（R3 WebP／海報／review）、`apply_r3_copy.py`＋`apply_r3_copy_viewer.py`、`apply_r3_drawings.py`、`rename_r2_to_r3.py`、`update_r3_tests.py`、`patch_r3_*.py`、`shoot_r3.cjs`、`test_originals.cjs`、`build_originals.py` 等。

## 06 更新紀錄（2026-12-23）
- **第六個頂層 menu：** `01首頁`／`02互動 3D`／`03VR導覽`／`04師傅圖則`／`05原圖則`／`06更新紀錄`；所有舊頁 header、有 footer 的頁面及 404 均已加入，`site.js` 自動量度：≥1024px 顯示六項 inline，860px以下自動收成 popover；手機 popover 六項全部在 viewport 內。
- **`releases.html`：** 內容由 root 撰寫，資料源自 `output/10_R3精修`、`11_R4`、R2/R3/R4 docs及網站 commit 歷史；不是新設計版本，現行仍 R4。
- **`test_releases.cjs`：25/25 PASS** — 靜態檔、single h1/main、六項header current、footer6、ledger R4→R0順序、2 patch cards、R4/R3/R2/R1/R0內容、7下載200、anchor valid、reveal、6 widths no overflow/no collapsed desktop、mobile popover六項＋關閉、R4 entry/button fit390、七頁導航全部六項。全部截圖 `work/web/shots/releases-*.png`／`mobile-releases*.png`。
- **舊測試更新：** `test_originals.cjs` 五→六項，**27/27 PASS**；`test_pages.cjs` 手機 menu六項，見 `work/web/test_pages_releases_nav.log`。


## 首頁清理（2026-12-23 晚上）
- 按業主指示「在『01 首頁』移除」：把 release-note 類內容由首頁完全移走，版本沿革集中於06：
  - hero `.hero__desc` 還原為 generic 設計引言，不再講 R4 升級、E32／D4／BW-01或HOLD。
  - narrative 重新寫成空間與材質故事，不再逐版講 R1／R2／R3／R4。
  - 刪除整個 **R4 owner-upgrade section（#r4）**：主衛 render＋3卡＋預算 strip＋B-01 CTA。
  - 刪除整個 **R3 精修 section（#r3）**：天花三格帶＋三張R3 render卡＋12 facts＋HOLD note。
  - 刪除 `#r4-dialog` 及其圖片引用；gallery／poster／top／south／originals teaser／平面索引／流程／免責全部保留。
  - gallery/still-band/pipeline/drawings preview文案改為 evergreen，只描述設計與交付，不再列版本修訂；頁腳仍保留06 link，current version stamp `R4`同必要下載保留。
- 06更新紀錄仍完整保留所有被移走內容（R4升級、R3天花／床位、R2樓底、R1、R0及web patches）；`drawings.html`／`originals.html`／`releases.html` 原指 `index.html#r4` 的連結改指 `releases.html#r4`，無dead anchors。
- 新增／更新 regression：`test_pages.cjs` 首頁 evergreen 檢查；`test_releases.cjs` 25/25（含R4→R1下載及anchor）；`test_originals.cjs` 27/27。首頁不再有R4/R3 release-note內容，但設計版本仍R4、3D／VR／documents不變。
