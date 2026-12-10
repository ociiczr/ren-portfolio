# 更新日誌（CHANGELOG）

本文件完整記錄 `ren-portfolio` 從初版建置到目前多頁像素互動架構的每一次重大改動與檔案異動位置，方便接續開發或交接給新對話快速掌握前後脈絡。

---

## [v0.3.2] — 台灣地圖足跡切換與局部放大 × 小夥伴座標記憶

### 變更摘要
- **`src/components/PixelWorldMap.tsx`**：
  - 新增「高雄（`KHH`）↔ 台北（`TPE`）」雙城市足跡切換，對應呈現中山／高科大求學與台北國際自動化展／連鎖加盟展 B2B 實戰脈絡，並於地圖上以虛線連接兩地標記節點。
  - 新增「放大台灣 / 全圖視角（`Zoom Taiwan` / `World View`）」切換鈕，可由全球視角平滑切換至東亞與台灣局部放大視角（`viewBox="86 24 34 22"`），並於放大模式顯示 `KHH` / `TPE` 城市代碼。
- **`src/components/PixelCompanion.tsx`**：
  - 透過 `localStorage`（key: `ren_companion_pos`）持久化保存小夥伴的拖動座標，重整頁面或切換分頁後自動讀取並夾限於當前視窗可視範圍內；點擊右下角復位鈕（`RotateCcw`）時同步清除記憶回到預設角落。

---

## [v0.3.1] — GitHub 打包與程式碼清理

### 變更摘要
- **Git 版本控制準備**：新增 `.gitignore`，排除 `node_modules/`、`dist/`、`tsconfig.tsbuildinfo`、`.vite/`、`.DS_Store` 與 `.env*` 等不應進版控的檔案。
- **清除未使用的舊版遺留元件**：移除 `v0.3.0` 多分頁重構後已不再被任何頁面引用的單頁舊元件：
  - 刪除 `src/components/AboutSection.tsx`
  - 刪除 `src/components/ImpactBento.tsx`
- **完整技術與交接文件**：
  - 新增本檔 `CHANGELOG.md`，逐版列出各元件與資料模組修改明細。
  - 升級 `README.md`，補齊路由表、目錄架構、素材清冊、隱私紅線與下一輪優化路線圖（Backlog）。

---

## [v0.3.0] — Figma Pixel Art UI Kit × 多分頁架構 × 個人檔案完善 × 可拖動點擊限定小夥伴

### 1. 視覺系統與像素字體（Figma Pixel Art UI Kit）
- **`index.html`**：載入 `Silkscreen`、`DotGothic16` 等 Google Fonts 像素字體（保留 `Plus Jakarta Sans`、`Newsreader`、`JetBrains Mono` 與 `Noto Sans TC`）。
- **`src/index.css`**：
  - 導入 Figma `Pixel Art UI Kit (Community)`（Node `1:2` / `23:111`）核心樣式：
    - `--pixel-ink: #1e3445` 2px 實線邊框與 `3px 3px 0px #1e3445` 硬陰影。
    - 新增 `.pixel-card`、`.pixel-card-soft`、`.pixel-card-hover` 與 `.pixel-btn`（含 `:active` `translate(3px, 3px)` 按壓回彈手感）。
    - 新增 `.font-pixel-ui` 與 `.font-pixel-dialogue`（結合 `Silkscreen` + `DotGothic16` 確保英數與繁體中文對話皆具像素感）。

### 2. 多分頁架構重構與導覽體驗修復
- **`src/App.tsx`**：將原本過長的單頁滾動結構重構為 5 個獨立頁面路由（外加 `ScrollToTop`）：
  - `/` → `src/pages/HomePage.tsx`（精簡首頁：Pixel Hero + 4 張核心指標卡 + 3 張前往關於我 / 作品集 / 聯絡我的傳送門）
  - `/about` → `src/pages/AboutPage.tsx`
  - `/projects` → `src/pages/ProjectsPage.tsx`
  - `/projects/:slug` → `src/pages/ProjectDetailPage.tsx`
  - `/contact` → `src/pages/ContactPage.tsx`
- **`src/pages/ProjectDetailPage.tsx` & `src/context/LanguageContext.tsx`**：
  - 將「返回作品集」連結改為精準導向 `/projects`。
  - 將 `document.title` 更新責任從全域 `LanguageContext` 移至各個頁面元件自身，解決直接開啟專案頁時標題被覆蓋的競態問題。
- **`src/components/Navbar.tsx`**：
  - 改版為 4 個頁面路由導覽（首頁 / 關於我 / 作品集 / 聯絡我）搭配繁中 / EN 切換鈕與手機版抽屜選單。
  - QA 修復：僅在首頁 (`/`）保留透明轉實心背景過渡效果；進入子頁面時即刻呈現深墨文字與白底膠囊邊框，消除 0.3 秒白字淡出殘影。
- **`src/components/ContactSection.tsx`**：
  - QA 修復：增加表單區域底部留白（`pb-36`）並以 `sm:flex-row-reverse` 將主要送出按鈕配置於左側，避免右下角固定位置的像素小夥伴遮擋送出動作。

### 3. 完善「關於我」頁面與台灣像素世界地圖
- **新個人形象照 (`public/images/ren-portrait.jpg`)**：匯入 `796×1024` 正式西裝紅黑挑染形象照取代原有占位/舊圖。
- **`src/pages/AboutPage.tsx`**：
  - 整合形象照卡片、LinkedIn / Linktree / Email 一鍵複製按鈕。
  - 建立 6 格個人規格矩陣（目標發展、目前學歷、跨域技術、TOEIC 740、CM512 第三名、核心工具）。
  - 保留完整雙段自傳與「商管 × 工程 × 視覺」定位橫幅，並提供「完整履歷檔案 / 學經歷與研究方向 / 核心技能與證照榮譽」三態分頁切換，串接 `ExperienceSection.tsx` 與 `CredentialsSection.tsx`。
- **`src/data/worldMapData.ts` & `src/components/PixelWorldMap.tsx`**：
  - 自 Figma `Square Pixel World Map`（Node `1:2794`）抽取精確 2,789 格世界地圖方塊路徑，合併為高效 SVG `<path>`。
  - 精準高亮台灣座標（`gx = 103, gy = 37`），搭配高雄座標（`22.6273° N, 120.3014° E`）、即時 `Asia/Taipei (UTC+8)` 時鐘、脈衝雷達環與可收合的台灣定位卡片。

### 4. 像素小夥伴互動升級
- **`src/components/PixelCompanion.tsx`**：
  - **移除 Hover 觸發**：拿掉滑鼠移入即跳躍或換台詞的誤觸行為，改為**僅在點擊（click）時**才會跳躍並輪播 12 句不重複中英雙語隨機台詞（內容涵蓋作品亮點、紅黑挑染彩蛋、拖動提示、跨院 OS 前 10% 等）。
  - **支援全域拖動**：以 Pointer Events 實作（移動超過 `6px` 判定為拖動），拖動過程切換向右／向左跑步動畫與飛行台詞，放開後顯示降落台詞；視窗縮放時自動夾限於可視範圍內，並於角落提供復位按鈕（`RotateCcw`）。
  - **智慧氣泡與像素對話字體**：靠近頂部或左側邊界時對話框自動翻轉位置防裁切，文字全面採用 `.font-pixel-dialogue` 像素字體；依據目前路由（首頁 / 關於我 / 作品集 / 個案詳情 / 聯絡我）切換對應動作與台詞。

---

## [v0.2.0] — `cofounder.co` 色彩收斂 × 溫馨像素 Hero × 像素小夥伴初版

### 變更摘要
- **設計系統收斂 (`src/index.css`)**：參考 `cofounder.co` 收斂至暖雪花石膏背景（`#F5F5F2`）、立體卡面（`#FBFBF8`）、凹陷區塊（`#F0F0EC`）、雙色大標題（主標深炭灰 + 副標柔灰），並保留翡翠綠 `#2E7D52` 與玫瑰紅 `#B33A4A` 僅供 CM512 數據分析圖表使用。
- **Hero 區塊重製 (`src/components/HeroSection.tsx`, `public/images/hero-pixel-bg.png`)**：
  - 使用程序化 CoreGraphics 腳本繪製 16-bit 溫馨像素草原風景圖（`1280×720`）。
  - 加入暗色可讀性漸層遮罩、現代無襯線白色標題、純白主 CTA 按鈕 + 毛玻璃（Glassmorphism）副 CTA 按鈕。
  - 加入 5 個不同漂浮週期的圓形專業技能圖示（`Python`、`R / Data`、`Illustrator / UI`、`C / OS`、`AIoT / PM`）、12 顆緩慢飄動像素微粒，以及底部像素階梯過渡邊緣。
- **角色精靈圖重組與小夥伴初版 (`public/images/player-sprite.png`, `src/components/PixelCompanion.tsx`)**：
  - 將原不均勻精靈圖重新排版對齊為零溢色的 `1200×1000` 透明底格線圖（6 欄 × 5 列、每格 `200×200` 腳底基準線對齊），實作 Idle、向右跑、向左跑、Talk、Wave 五組影格動畫與滾動物理慣性追蹤，並於手機版支援縮小收納切換。
- **作品卡片重構 (`src/components/ProjectsSection.tsx`)**：將 CM512 設為滿版旗艦卡片（含得獎合照），其餘 5 件作品採雙欄視覺預覽卡片與微互動懸停效果。

---

## [v0.1.0] — Notion 資料驅動初版作品集建置

### 變更摘要
- **技術骨架**：建立 Vite 7 + React 19 + TypeScript + Tailwind CSS v4 + React Router v7 專案結構，並預先配置 `netlify.toml` 與 `public/_redirects`。
- **Notion 內容結構化**：彙整個人 Notion 主頁與作品集資料庫，嚴格僅收錄 **6 件已完成專案**（排除範本與撰寫中碩論草稿），拆分為強型別雙語資料檔：
  - `src/types/portfolio.ts`
  - `src/data/profile.ts`（個人簡介、6 項量化影響力指標、3 段工作經歷、2 項學歷、研究興趣與論文方向、3 組技能矩陣、7 項證照與榮譽）
  - `src/data/projects.ts`（`cm512-retail-analytics`、`starlink-aiot-b2b`、`labubu-consumer-psychology`、`saltedfish-3c-ops-growth`、`b2b-visual-collateral`、`nkust-operating-systems`）
  - `src/data/cm512Data.ts`（81 萬+筆零售交易分析數據）
- **雙語架構與互動視覺化**：
  - `src/context/LanguageContext.tsx`：全站 `繁中` / `EN` 切換與 `localStorage` 持久化。
  - `src/components/CM512Analytics.tsx`：4 大分頁互動模組（Lift × Margin 2×2 象限探索器、損益平衡折扣模擬器 `g* = d / (m - d)`、營收與毛利悖論、年齡層分群與 A/B 實驗規劃）。
  - `src/components/ProjectVisualCover.tsx`、`src/components/Lightbox.tsx`、`src/components/Footer.tsx`。
- **真實影像素材**：匯入 `public/images/cm512-certificate.jpg`、`public/images/cm512-team-award.jpg`、`public/images/starlink-automation-expo.jpg`。
