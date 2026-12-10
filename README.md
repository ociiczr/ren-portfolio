# Ren Cheng (程政仁) — Personal Portfolio

> **科技業 PM × 數據商業策略作品集**  
> 結合國立中山大學企管碩士策略思維、跨院電子系作業系統（前 10%）技術理解力，以及 Python / R 數據實作與商業視覺溝通的雙語個人網站。

詳細改版紀錄與每個檔案的異動說明請見 [CHANGELOG.md](./CHANGELOG.md)。

---

## 網站特色（Features）

- **多分頁架構（Multi-Page Routes）**：拆分為首頁（`/`）、關於我（`/about`）、作品集（`/projects`）、STAR 個案詳情（`/projects/:slug`）與聯絡我（`/contact`），閱讀節奏俐落不冗長。
- **Pixel Art UI × 暖調極簡排版**：融合 `cofounder.co` 暖雪花石膏留白與 Figma `Pixel Art UI Kit` 2px 實線邊框、硬陰影與按壓手感，搭配程序化 16-bit 像素草原 Hero 背景與 `Silkscreen` / `DotGothic16` 像素字體。
- **可拖動像素小夥伴（`PixelCompanion`）**：右上／右下動態跟隨使用者頁面切換與滾動慣性，支援全視窗拖動與邊界智慧翻轉；僅於**點擊**時觸發跳躍與 12 句雙語台詞（無 hover 誤觸），手機版可自由縮小收納。
- **台灣高雄像素世界地圖（`PixelWorldMap`）**：採用 Figma 2,789 格方塊世界地圖資料高亮標記台灣（`22.6273° N, 120.3014° E`），顯示即時 `Asia/Taipei (UTC+8)` 時鐘與可開合定位卡。
- **CM512 數據競賽互動分析儀（`CM512Analytics`）**：將 81 萬+筆交易實戰濃縮為 4 個互動分頁（2×2 象限探索、損益平衡折扣公式 `g* = d / (m - d)` 模擬器、營收與毛利悖論、年齡層分群與 A/B 實驗）。
- **全站繁中 / EN 雙語切換**：即時切換介面與所有 STAR 個案內容，偏好自動保存於 `localStorage`。
- **隱私優先與 Netlify 部署就緒**：內建 `netlify.toml`、`public/_redirects`（SPA 路由支援）與 `Netlify Forms` 聯絡表單骨架。

---

## 頁面與技術架構

- **技術棧**：Vite 7 · React 19 · TypeScript · Tailwind CSS v4 (`@tailwindcss/vite`) · React Router v7 · Lucide React

### 路由結構
| 路徑 | 頁面元件 | 內容說明 |
| :--- | :--- | :--- |
| `/` | `src/pages/HomePage.tsx` | 溫馨像素 Hero（飄浮技能徽章 + 微粒）、4 項核心 KPI、3 大頁面入口卡片 |
| `/about` | `src/pages/AboutPage.tsx` | 正式個人形象照、6 格規格矩陣、雙段自傳、台灣高雄像素地圖、可切換學經歷／證照檢視 |
| `/projects` | `src/pages/ProjectsPage.tsx` | 6 件已完成實戰作品 Bento 展示（CM512 滿版旗艦卡 + 5 張視覺卡片） |
| `/projects/:slug` | `src/pages/ProjectDetailPage.tsx` | 完整 STAR 個案分析、一鍵複製履歷條列、相片燈箱、CM512 互動儀表板 |
| `/contact` | `src/pages/ContactPage.tsx` | 公開聯絡管道（Email / LinkedIn / Linktree）與 Netlify Forms 留言表單 |

### 目錄與素材清冊
```text
ren-portfolio/
├── index.html                        # 頁面模板、Google Fonts 像素/正文載入、Netlify 表單骨架
├── netlify.toml                      # Netlify build 與 SPA fallback 設定
├── public/
│   ├── _redirects                    # SPA /* -> /index.html 200
│   ├── favicon.svg
│   └── images/
│       ├── hero-pixel-bg.png         # 1280×720 16-bit 像素草原風景背景
│       ├── player-sprite.png         # 1200×1000（6×5 格、每格 200×200 對齊）角色精靈圖
│       ├── ren-portrait.jpg          # 796×1024 個人正式大頭照
│       ├── cm512-certificate.jpg     # CM512 第三名獎狀
│       ├── cm512-team-award.jpg      # CM512 團隊受獎合照
│       └── starlink-automation-expo.jpg # 星鍊 AIoT 台北自動化展現場照
└── src/
    ├── App.tsx                       # 路由定義與全局 Layout
    ├── index.css                     # 設計 Tokens、Pixel UI Kit 元件樣式與浮動動畫
    ├── context/LanguageContext.tsx   # zh / en 雙語 Context
    ├── types/portfolio.ts            # 作品、經歷與檔案型別定義
    ├── data/
    │   ├── profile.ts                # 個人簡介、KPI、學經歷、研究方向、技能與證照
    │   ├── projects.ts               # 6 件已完成專案完整 STAR 與中英資料
    │   ├── cm512Data.ts              # CM512 競賽驗證數據與模擬器資料集
    │   └── worldMapData.ts           # Figma 2,789 格方塊世界地圖 SVG 路徑與台灣座標
    ├── pages/                        # HomePage, AboutPage, ProjectsPage, ProjectDetailPage, ContactPage
    └── components/                   # Navbar, HeroSection, ProjectsSection, CM512Analytics,
                                      # PixelCompanion, PixelWorldMap, ExperienceSection,
                                      # CredentialsSection, ContactSection, ProjectVisualCover,
                                      # Lightbox, Footer
```

---

## 本機開發與建置指令

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 型別檢查與生產環境建置
npx tsc -b && npm run build

# 本機預覽建置結果
npm run preview
```

---

## 隱私保護紅線（Privacy Guardrails）

任何後續修改或公開部署前，**務必嚴守以下規則**：
- **嚴禁寫入或公開**：個人手機號碼／LINE ID、任何在學或歷屆學號、以及含身分證影本之申請書／證件 PDF 連結。
- **允許公開的聯絡方式**：
  - Email：`a123asd.sd@gmail.com`
  - LinkedIn：[政仁 程 LinkedIn](https://www.linkedin.com/in/%E6%94%BF%E4%BB%81-%E7%A8%8B-84864b274/)
  - Linktree：[linktr.ee/chengchengren](https://linktr.ee/chengchengren)
  - 公開所在地：`Kaohsiung, Taiwan`

---

## 下一輪優化路線圖（Backlog for Next Session）

若在新對話繼續開發，建議優先從以下項目挑選推進：

1. **獨立 `/resume` A4 列印履歷頁**：設計 `@media print` 樣式，支援瀏覽器一鍵另存為乾淨無雜訊的 A4 PDF 履歷，並與 `src/data/profile.ts` 共用單一資料來源。
2. **補齊作品真實影像與第 7 件碩論專案**：為「B2B 視覺輔助設計」與「3C 門市成長專案」補入真實簡報／門市成果圖；待華碩永續議題碩士論文進度明朗後，正式於 `src/data/projects.ts` 新增第 7 件案例。
3. **升級 Hero 16-bit 像素背景**：在生圖模型可用時，產製更精緻的日系溫馨像素校園／工作空間橫幅替換 `public/images/hero-pixel-bg.png`。
4. **程式拆分與載入效能最佳化**：透過 `React.lazy` 對 `/about`、`/projects/:slug` 與 `CM512Analytics` 進行路由級 Code Splitting，壓低目前約 `518 kB` 的單一主 JS Bundle。
5. **SEO / Open Graph 與 Netlify 正式上線**：補上 `og:image`（`1200×630`）、`og:title`、`og:description` 與 `twitter:card`，確保在 LinkedIn / LINE 貼連結時有完整預覽圖卡，並串接 Netlify 連續部署。
6. **互動細節微調**：讓 `PixelWorldMap` 支援點擊切換「台北 ↔ 高雄」求學與活動足跡或局部放大台灣島嶼，並讓 `PixelCompanion` 的拖動座標記憶在 `localStorage`。
