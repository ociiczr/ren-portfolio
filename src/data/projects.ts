import { ProjectCaseStudy, ProjectDomain } from '../types/portfolio';
import { assetUrl } from '../utils/assetPath';

export const PROJECT_DOMAIN_FILTERS: {
  id: 'all' | ProjectDomain;
  label: { zh: string; en: string };
}[] = [
  { id: 'all', label: { zh: '全部作品', en: 'All Works' } },
  { id: 'data', label: { zh: '數據分析', en: 'Data Analytics' } },
  { id: 'strategy', label: { zh: '商業策略', en: 'Business Strategy' } },
  { id: 'product', label: { zh: '產品企劃', en: 'Product & PM' } },
  { id: 'marketing', label: { zh: '數位行銷', en: 'Growth & Marketing' } },
  { id: 'design', label: { zh: '設計／視覺', en: 'Visual Design' } },
  { id: 'tech', label: { zh: '軟體／系統', en: 'Tech & Systems' } },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'cm512-retail-analytics',
    order: 1,
    icon: '🏆',
    type: { zh: '競賽／獲獎', en: 'Competition Award' },
    domains: ['data', 'strategy', 'product'],
    title: {
      zh: '智慧商業分析期中資料競賽（第三名）：《超市促銷應該怎麼搭？》',
      en: '3rd Place · NSYSU Smart Business Analytics: High-Margin Supermarket Bundling',
    },
    shortTitle: {
      zh: '《超市促銷應該怎麼搭？》資料競賽第三名',
      en: 'Supermarket Promotion & Break-Even Analytics (3rd Place)',
    },
    role: {
      zh: '第五組核心成員（資料探索、分群策略規劃與發表）',
      en: 'Core Member, Team 5 (EDA, Segmentation Strategy & Pitch)',
    },
    period: { zh: '2026/11', en: 'Nov 2026' },
    organization: {
      zh: '國立中山大學管理學院（CM512）',
      en: 'NSYSU College of Management (CM512)',
    },
    oneLiner: {
      zh: '分析 81 萬筆零售交易明細，以 Lift × 毛利率四象限篩出 25 組跨月穩健高獲利組合，並以折扣損益平衡模擬推翻全面降價迷思，獲中山大學 CM512 期中競賽第三名。',
      en: 'Analyzed 810K+ retail line items to isolate 25 multi-month high-margin pairs via Lift × Margin segmentation and built a break-even discount simulator proving why blanket price cuts fail (3rd Place).',
    },
    kpis: [
      {
        value: '810K+',
        label: { zh: '原始交易明細分析規模', en: 'Raw Transaction Lines' },
        tone: 'cobalt',
      },
      {
        value: '25 / 264',
        label: { zh: '跨 4 月全正毛利優選組合', en: 'Durable High-Margin Pairs' },
        tone: 'emerald',
      },
      {
        value: '1 / 142',
        label: { zh: '5% 折扣下唯一可打平組合', en: 'Viable Pairs at 5% Off' },
        tone: 'rose',
      },
      {
        value: '3rd Place',
        label: { zh: '中山管理學院競賽第三名', en: 'NSYSU Competition Award' },
        tone: 'amber',
      },
    ],
    tools: ['Python', 'R', 'Association Rules (Lift)', 'Break-Even Modeling', 'Data Storytelling'],
    visualKind: 'cm512',
    situationTask: {
      context: {
        zh: '2026 學年度第 1 學期「智慧商業分析實務（CM512）」期中資料分析競賽（獲獎金），使用真實大規模超市交易資料，要求團隊執行「資料探索 → 整體結構 → 分群比較 → 策略落地」，產出兼具深度商業洞察、圖表說服力與財務可行性的促銷決策方案。',
        en: 'For the NSYSU Fall 2026 CM512 Smart Business Analytics midterm competition (prize-awarded), teams processed a real large-scale supermarket dataset end-to-end—moving from exploratory diagnostics to segmentation and financially validated merchandising strategies.',
      },
      painPoints: [
        {
          zh: '超市促銷常陷入「賣得多就該推」與「靠打折衝業績」兩大盲區，卻忽略商品實際毛利結構。',
          en: 'Retailers often promote top-selling items or run broad discounts assuming higher volume equals higher profit.',
        },
        {
          zh: '熱銷前 10 名單品竟有 6 項為負毛利（第 1 名毛利率 −53.1%），盲目促銷反而放大虧損、浪費貨架與行銷預算。',
          en: '6 of the top 10 most-purchased SKUs carried negative gross margins (#1 at −53.1%), turning volume promos into margin leakage.',
        },
      ],
      objectives: [
        {
          zh: '從海量明細中建立顧客與商品交易表，破解「高營收 ≠ 高毛利」迷思。',
          en: 'Reshape transaction records to separate revenue drivers from actual gross-profit generators.',
        },
        {
          zh: '運用 Lift 與毛利率雙維度篩出跨月穩健候選組合，並以損益平衡數學檢驗折扣門檻。',
          en: 'Screen multi-month durable pairs via Lift × Margin quadrants and test discount viability mathematically.',
        },
      ],
    },
    actionSteps: [
      {
        title: {
          zh: '1. 資料清洗與結構重塑（81 萬筆 → 3 張核心表）',
          en: '1. Data Wrangling & Schema Modeling (810K+ → 3 Core Tables)',
        },
        detail: {
          zh: '清洗 81 萬筆原始交易明細、轉換日期／年齡／地區並剔除離群值；以「同一顧客同一天」定義單筆交易，建立 11.9 萬筆交易表、3.2 萬名顧客表與 2.4 萬種商品表。',
          en: 'Cleaned 810K+ transaction lines, standardized dates, age brackets, and regions, removed outliers, and aggregated by customer-day into 119K basket orders, 32K customers, and 24K SKUs.',
        },
      },
      {
        title: {
          zh: '2. 反直覺獲利診斷（破除熱銷陷阱）',
          en: '2. Counter-Intuitive Profit Diagnostics',
        },
        detail: {
          zh: '拆解 4,933 組共同購買組合的頻率與毛利，發現營收前 20 名組合有 7 組負毛利，且營收第 1 名（83,554 元）卻虧損 −10,145 元。',
          en: 'Cross-examined 4,933 co-purchased pairs, uncovering 7 loss-making bundles in the Top 20 by revenue—including the #1 revenue pair (NT$83,554) losing NT$10,145.',
        },
      },
      {
        title: {
          zh: '3. Lift × 毛利率四象限與 4 個月跨期穩定性檢驗',
          en: '3. Lift × Margin 2×2 Matrix & 4-Month Stability Audit',
        },
        detail: {
          zh: '針對前 100 名商品且共購 ≥ 50 次之 264 組組合，以 Lift 前 25% 與毛利率 ≥ 10% 分群，篩出 25 組「強關聯 × 高毛利」候選，並驗證其在 2000/11–2001/02 四個月 25/25 皆維持正毛利。',
          en: 'Segmented 264 high-frequency pairs (Top 100 SKUs, ≥50 co-buys) by Top-25% Lift and ≥10% margin, isolating 25 priority bundles that remained 25/25 margin-positive across 4 months.',
        },
      },
      {
        title: {
          zh: '4. 折扣損益平衡模擬與年齡分眾測試藍圖',
          en: '4. Break-Even Discount Simulation & A/B Store Pilot',
        },
        detail: {
          zh: '針對 142 組正毛利組合模擬 5%／10%／15% 折扣（設 30% 銷量成長上限），證實 10%/15% 下 0 組打平、5% 也僅 1 組達標；最後提出不降價陳列、負毛利替代推薦、年齡分眾與門市對照組實驗設計。',
          en: 'Simulated 5%/10%/15% discounts on 142 positive pairs under a 30% volume ceiling—proving 0/142 survive at 10–15% and only 1/142 at 5%—leading to a non-price display, substitute recommendation, and A/B store pilot.',
        },
      },
    ],
    resultHighlights: [
      {
        zh: '榮獲國立中山大學管理學院 CM512「智慧商業分析實務」期中資料分析競賽第三名（獲獎金）。',
        en: 'Awarded 3rd Place (with cash prize) in NSYSU College of Management CM512 Smart Business Analytics Competition.',
      },
      {
        zh: '從 264 組高頻組合精準篩出 25 組跨 4 個月 100% 穩健獲利候選，並辨識 41 組「強關聯低毛利」需改採高毛利替代品與供應商議價。',
        en: 'Isolated 25 durable high-margin priority pairs (25/25 positive across 4 months) and flagged 41 high-lift low-margin pairs for substitution & vendor renegotiation.',
      },
      {
        zh: '揭示年齡分眾獲利落差：44 歲以下最常買同廠商正毛利組合（+9,825 元），45–54 與 65+ 歲高頻組合卻累積虧損 −14,258 元。',
        en: 'Uncovered stark cohort divergence: under-44 shoppers favored profitable same-vendor bundles (+NT$9,825), while 45–54 & 65+ top pairs lost −NT$14,258.',
      },
      {
        zh: '以嚴謹財務公式證明 10%／15% 折扣平均毛利跌至 −181.4 / −403 元，確立「優先不降價」與「A/B 實驗衡量淨增量毛利」的產品化策略。',
        en: 'Demonstrated mathematically that 10%/15% cuts drop average margin to −NT$181.4 / −NT$403, anchoring a non-discount A/B incrementality rollout.',
      },
    ],
    resumeBullets: [
      {
        zh: '參與中山大學「智慧商業分析實務」期中競賽榮獲第三名；主導分析 81 萬筆零售交易明細（11.9 萬筆交易／3.2 萬顧客），以 Lift 與毛利率四象限篩出 25 組跨月穩健高獲利組合，並以 5%–15% 折扣損益平衡模擬證明「僅 1/142 組適合打折」，提出分眾推薦與對照組測試方案。',
        en: 'Won 3rd Place in NSYSU Smart Business Analytics Competition; analyzed 810K+ retail lines (119K baskets / 32K customers), isolated 25 durable high-margin pairs via Lift × Margin segmentation, and built a break-even discount model showing only 1/142 pairs survived 5% off—driving a non-discount A/B pilot.',
      },
    ],
    reflection: {
      takeaways: [
        {
          zh: '建立「獲利與增量思維（ROI & Incrementality）」：真正有價值的分析不是算平均數，而是敢用硬數據挑戰「熱銷就該推」的直覺迷思。',
          en: 'ROI & Incrementality Mindset: Impactful analytics challenges intuition—using hard unit economics to shift focus from gross revenue to net incremental margin.',
        },
        {
          zh: '完成從 81 萬筆髒資料到門市 A/B 對照實驗的 End-to-End 決策閉環，並將技術指標（Lift、損益平衡成長率）翻譯為貨架陳列與 APP 推播策略。',
          en: 'End-to-End Decision Loop: Connected dirty transaction wrangling and break-even math directly to shelf placement, APP targeting, and controlled store A/B testing.',
        },
      ],
      nextOptimization: {
        zh: '在實際零售場景中導入 4 週門市對照測試，追蹤實驗組相對於對照組的「連帶購買率提升」與「扣除陳列成本後的淨增量毛利」。',
        en: 'Execute a 4-week controlled store rollout measuring attach-rate lift and net incremental gross profit after merchandising cost.',
      },
    },
    links: [
      {
        label: { zh: '查看 37 頁完整 Canva 簡報', en: 'View 37-Slide Canva Deck' },
        url: 'https://canva.link/1ju6ottrajqim0s',
        kind: 'slides',
      },
      {
        label: { zh: '觀看期中口頭報告影片', en: 'Watch Oral Presentation Video' },
        url: 'https://drive.google.com/file/d/1lYBgD4P9uqZSK68uYxW-MC1jj4JmZnG8/view?usp=drivesdk',
        kind: 'video',
      },
    ],
    gallery: [
      {
        src: assetUrl('/images/cm512-certificate.jpg'),
        alt: {
          zh: '國立中山大學管理學院智慧商業分析實務期中競賽第三名獎狀',
          en: 'NSYSU College of Management CM512 Midterm Competition 3rd Place Certificate',
        },
        caption: {
          zh: '期中資料分析競賽第三名獎狀（國立中山大學管理學院｜2026/11/13）',
          en: '3rd Place Award Certificate (NSYSU College of Management · Nov 13, 2026)',
        },
        aspect: 'portrait',
      },
      {
        src: assetUrl('/images/cm512-team-award.jpg'),
        alt: {
          zh: 'CM512 第五組期中競賽第三名頒獎合照',
          en: 'CM512 Team 5 3rd Place Award Ceremony Group Photo',
        },
        caption: {
          zh: 'CM512 第五組頒獎合照（與授課教師卓雍然教授合影）',
          en: 'Team 5 Award Ceremony with Instructor Prof. Yung-Jan Cho',
        },
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'starlink-aiot-b2b',
    order: 2,
    icon: '🚀',
    type: { zh: '實習成果', en: 'Advisory & B2B' },
    domains: ['strategy', 'product', 'marketing'],
    title: {
      zh: 'AIoT 數位轉型說明會策劃與大型展會 B2B 商務拓展（星鍊實業 STARLINK）',
      en: 'AIoT Transformation Seminar & B2B Expo GTM (STARLINK Industrial)',
    },
    shortTitle: {
      zh: 'AIoT 說明會策劃與大型展會 B2B 拓客',
      en: 'AIoT Seminar & B2B Expo GTM (STARLINK)',
    },
    role: {
      zh: '特助／專案顧問（活動主責與展會代表）',
      en: 'Executive Assistant & Project Consultant',
    },
    period: { zh: '2024/08 – 2025/03', en: 'Aug 2024 – Mar 2025' },
    organization: {
      zh: '星鍊實業有限公司（STARLINK）',
      en: 'STARLINK Industrial Co., Ltd.',
    },
    oneLiner: {
      zh: '主責籌辦 AIoT 數位轉型說明會獲波新聞、南部最大聲、宇傳媒、e創傳媒等 4 家媒體報導，並代表參展台北國際自動化工業大展與連鎖加盟展拓展 B2B 客戶。',
      en: 'Spearheaded an AIoT digital transformation seminar featured by 4 media outlets and represented STARLINK at Taipei Automation & Franchise Expos for B2B enterprise outreach.',
    },
    kpis: [
      {
        value: '4 Outlets',
        label: { zh: '主流與地方媒體報導曝光', en: 'Media Press Features' },
        tone: 'cobalt',
      },
      {
        value: '2 Expos',
        label: { zh: '台北自動化展 × 連鎖加盟展', en: 'National B2B Expos' },
        tone: 'emerald',
      },
      {
        value: '5 Lines',
        label: { zh: '電子發票／雲主機／AI 整合方案', en: 'Tech Solutions Pitched' },
        tone: 'amber',
      },
    ],
    tools: ['AIoT Tech Translation', 'B2B GTM', 'Cross-Functional PM', 'Event Operations'],
    visualKind: 'starlink',
    situationTask: {
      context: {
        zh: '任職星鍊實業（業務涵蓋電子發票客製、雲端服務、HRM／ERP／CRM／AI 顧問）期間，公司需要對中小企業主推廣雲端與 AIoT 轉型方案，並在大型產業展會建立 B2B 商務開發管線。',
        en: 'At STARLINK (spanning custom e-invoicing, cloud infrastructure, HRM/ERP/CRM, and AI consulting), the team needed to convert complex technical architectures into clear SME transformation value and generate B2B leads at national trade shows.',
      },
      painPoints: [
        {
          zh: '中小企業主面對 5G、雲主機、資料庫與 AI 廣告技術名詞時，常因理解門檻高而難以評估投資效益。',
          en: 'SME decision-makers struggled to evaluate ROI when confronted with dense 5G, cloud, database, and AI jargon.',
        },
        {
          zh: '說明會籌備與展會現場需要同時串聯工程團隊、視覺文宣與前端商務提案。',
          en: 'Executing seminars and national expos required tight coordination across engineering, marketing collateral, and live sales.',
        },
      ],
      objectives: [
        {
          zh: '獨立統籌「AIoT 數位轉型說明會」，將工程語言轉譯為企業可感知的降本增效價值。',
          en: 'Lead end-to-end execution of the AIoT Digital Transformation Seminar and translate engineering specs into business ROI.',
        },
        {
          zh: '代表公司進駐兩大全國級展會，運用自製視覺型錄進行陌生開發與需求診斷。',
          en: 'Represent the company at two flagship national expos using self-designed collateral for cold B2B discovery.',
        },
      ],
    },
    actionSteps: [
      {
        title: {
          zh: '1. 工程技術轉譯與商業價值對齊',
          en: '1. Engineering-to-Business Value Translation',
        },
        detail: {
          zh: '與工程團隊反覆對齊 5G、雲端主機、監控、資料庫與 DonNet AI 廣告架構，轉譯為「省時間、降錯帳、精準獲客」等企業決策語言，置入說明會簡報與推廣文宣。',
          en: 'Aligned closely with engineers on 5G, cloud servers, monitoring, databases, and DonNet AI ads, reframing specs into cost savings, error reduction, and targeted acquisition.',
        },
      },
      {
        title: {
          zh: '2. 端到端說明會專案管理',
          en: '2. End-to-End Seminar Execution',
        },
        detail: {
          zh: '獨立負責 2024 年 8 月說明會之場地規劃、議程流程設計、講者銜接與跨部門協調，確保現場體驗流暢。',
          en: 'Owned venue coordination, agenda pacing, speaker alignment, and cross-team logistics for the August 2024 seminar.',
        },
      },
      {
        title: {
          zh: '3. 全國大型展會陌生開發與即時提案',
          en: '3. Cold B2B Discovery at National Expos',
        },
        detail: {
          zh: '進駐「2024 台北國際自動化工業大展」與「連鎖加盟大展」，持自製三折頁型錄與方案 DM 主動向不同產業決策者發起需求訪談並調整溝通策略。',
          en: 'Staffed booths at Taipei International Industrial Automation Expo and Franchise Expo, pitching executives from diverse industries and adapting value props live.',
        },
      },
    ],
    resultHighlights: [
      {
        zh: '2024/08「AIoT／雲端數位化說明會」順利落地，獲波新聞、e創傳媒（《豐軒科技舉辦雲端數位化說明會 引領中小企業邁向未來》）、南部最大聲（兩則）與宇傳媒共 4 家媒體報導。',
        en: 'Delivered the Aug 2024 AIoT/Cloud seminar, earning press coverage across 4 outlets: Bo News, eChuang Media, Southern Voice (2 articles), and Yu Media.',
      },
      {
        zh: '打通「後台技術對齊與活動策劃 → 視覺文宣製作 → 前端展會商務開發」的完整 B2B Go-To-Market 閉環。',
        en: 'Executed a complete B2B GTM loop from technical alignment and event PM to collateral design and live trade-show prospecting.',
      },
    ],
    resumeBullets: [
      {
        zh: '主責籌辦「AIoT 數位轉型說明會」，擔任工程師與企業主間的溝通橋樑，獨立完成技術轉譯、流程設計與跨部門協調，活動獲波新聞、南部最大聲、宇傳媒等 4 家媒體報導。',
        en: 'Led the AIoT Digital Transformation Seminar at STARLINK, translating engineering capabilities into executive value props across departments—securing coverage in 4 media outlets.',
      },
      {
        zh: '代表公司參展「2024 台北國際自動化工業大展」與「連鎖加盟大展」，運用自製視覺化型錄向企業決策者推廣 AIoT／雲端方案，強化 B2B 陌生開發與需求洞察能力。',
        en: 'Represented STARLINK at Taipei Automation & Franchise Expos with self-designed visual catalogs, conducting cold B2B discovery with SME decision-makers.',
      },
    ],
    reflection: {
      takeaways: [
        {
          zh: '深刻體會科技業 PM 的核心護城河：既聽得懂工程師的系統限制，也說得出決策者在意的商業效益。',
          en: 'Core Tech PM Edge: Fluency in both engineering constraints and executive ROI closes the gap between product capability and market adoption.',
        },
      ],
      nextOptimization: {
        zh: '若重新規劃展會與說明會，會在現場導入分產品線 UTM QR Code 數位名單蒐集與 CRM 分級追蹤，量化每個渠道的 MQL 轉換與成交率。',
        en: 'Add product-specific UTM QR lead capture forms integrated with CRM stage tracking to quantify seminar vs. expo MQL conversion rates.',
      },
    },
    links: [],
    gallery: [
      {
        src: assetUrl('/images/starlink-automation-expo.jpg'),
        alt: {
          zh: '2024 台北國際自動化工業大展智慧製造展區現場紀錄',
          en: 'On-site view at 2024 Taipei International Industrial Automation Expo',
        },
        caption: {
          zh: '2024 台北國際自動化工業大展（Smart Factory 智慧製造展區實地參展紀錄）',
          en: '2024 Taipei International Industrial Automation Expo — Smart Factory floor',
        },
        aspect: 'portrait',
      },
    ],
  },
  {
    slug: 'labubu-consumer-psychology',
    order: 3,
    icon: '📊',
    type: { zh: '研究／報告', en: 'Quantitative Research' },
    domains: ['data', 'strategy', 'marketing'],
    title: {
      zh: '研究計畫書：《盲盒熱潮下的消費心理：以 Labubu 潮玩為例》',
      en: 'Research Proposal: Consumer Psychology & Social Hype Behind Labubu Blind Boxes',
    },
    shortTitle: {
      zh: '《盲盒熱潮下的消費心理：Labubu》研究計畫',
      en: 'Labubu Blind-Box Consumer Psychology Study',
    },
    role: { zh: '獨立研究者', en: 'Independent Researcher' },
    period: { zh: '2025/09', en: 'Sep 2025' },
    organization: {
      zh: '碩士研究計畫書（五章節完整架構）',
      en: 'Graduate Research Proposal (5-Chapter Framework)',
    },
    oneLiner: {
      zh: '剖析 Labubu 營收 30.4 億人民幣與二手溢價逾 60% 現象，整合品牌社群理論建立 6 項假說與 SPSS／EFA／Hayes PROCESS（5,000 次 Bootstrap）量化研究架構。',
      en: 'Examined Pop Mart’s RMB 3.04B Labubu phenomenon (+60% resale premium) through Brand Community Theory, formulating 6 hypotheses and an EFA/regression/5,000-Bootstrap mediation design.',
    },
    kpis: [
      {
        value: 'RMB 3.04B',
        label: { zh: 'The Monsters 系列年營收剖析', en: 'The Monsters Annual Rev' },
        tone: 'cobalt',
      },
      {
        value: '60%+',
        label: { zh: '熱門款二手市場平均溢價', en: 'Secondary Market Premium' },
        tone: 'amber',
      },
      {
        value: '6 Hypotheses',
        label: { zh: 'H1–H6 理論模型與中介假說', en: 'Mediation Model Hypotheses' },
        tone: 'emerald',
      },
      {
        value: '5,000×',
        label: { zh: 'Bootstrap 抽樣中介檢定設計', en: 'Bootstrap Mediation Resamples' },
        tone: 'neutral',
      },
    ],
    tools: ['SPSS', 'EFA / CFA', 'Hayes PROCESS (Model 4)', 'Survey Design', 'Market Research'],
    visualKind: 'labubu',
    situationTask: {
      context: {
        zh: 'Pop Mart 旗下 IP「Labubu」結合盲盒隨機機制、限量稀缺與名人擴散（2024 年 4 月起 BLACKPINK Lisa 展示引發全球熱潮），推動 Pop Mart 2024 年營收達 130.4 億元人民幣，其中《The Monsters》系列貢獻 30.4 億元（佔比 23.3%）、熱門款二手平均溢價逾 60%，並帶動 2025 Q1 營收同比暴增 165%–170%。',
        en: 'Powered by blind-box uncertainty, limited drops, and celebrity amplification (notably BLACKPINK Lisa since Apr 2024), Pop Mart reached RMB 13.04B revenue in 2024—with The Monsters contributing RMB 3.04B (23.3%), 60%+ resale markups, and 165%–170% YoY growth in Q1 2025.',
      },
      painPoints: [
        {
          zh: '既有盲盒文獻多偏重單純的「不確定性驚喜」，缺乏將品牌象徵意義、名人乘數效應與社群炒作納入同一實證模型的系統拆解。',
          en: 'Prior blind-box literature focused on basic uncertainty utility, leaving celebrity multipliers, social hype, and brand community rituals under-modeled.',
        },
      ],
      objectives: [
        {
          zh: '建立涵蓋「社會影響、稀缺性感知、FOMO、新奇尋求、品牌效應 → 購買意圖 → 實際購買行為」之完整量化研究架構。',
          en: 'Construct a testable quantitative model linking 5 psychological & social drivers via purchase intention to actual buying behavior.',
        },
      ],
    },
    actionSteps: [
      {
        title: {
          zh: '1. 整合文獻與品牌社群理論（引用 15 篇學術文獻 + 12 筆產業來源）',
          en: '1. Literature Synthesis & Brand Community Integration (15 Papers + 12 Industry Sources)',
        },
        detail: {
          zh: '整合從眾效應、稀缺性理論、FOMO、新奇尋求與 Muniz & O’Guinn (2001) 品牌社群理論，拆解粉絲「共同認同感（以娃識人）」、「共享儀式（#Labubu開箱 破千萬瀏覽）」與「道德責任（Dcard／FB 互助整理補貨表防黃牛）」。',
          en: 'Synthesized conformity, scarcity, FOMO, novelty-seeking, and Muniz & O’Guinn (2001) Brand Community markers: shared identity, unboxing rituals, and anti-scalper community norms.',
        },
      },
      {
        title: {
          zh: '2. 嚴謹抽樣與國際驗證量表設計',
          en: '2. Rigorous Sampling & Validated Scale Adaptation',
        },
        detail: {
          zh: '鎖定 18–35 歲（主力 20–29 歲）潮玩消費者，規劃 300+ 份有效樣本與 30–50 人前測（Cronbach’s α ≥ 0.7），採用 Mainolfi (2020)、Wu et al. (2012)、Abel et al. (2016) 等國際驗證量表。',
          en: 'Targeted ages 18–35 (core 20–29) with a 300+ sample plan and 30–50 respondent pilot (α ≥ 0.7), adapting validated scales from Mainolfi (2020), Wu et al. (2012), and Abel et al. (2016).',
        },
      },
      {
        title: {
          zh: '3. 多變量統計與 Hayes PROCESS 中介檢定規劃',
          en: '3. Multivariate Statistics & Mediation Testing Plan',
        },
        detail: {
          zh: '規劃以 SPSS 執行 EFA（KMO > 0.60、CR ≥ 0.70、AVE ≥ 0.50、Fornell-Larcker 區別效度）、多元／羅吉斯迴歸（H1–H5），並以 Hayes PROCESS Macro (Model 4) 執行 5,000 次 Bootstrap 中介檢定（H6）。',
          en: 'Specified SPSS EFA (KMO > 0.60, CR ≥ 0.70, AVE ≥ 0.50, Fornell-Larcker), linear/logistic regression (H1–H5), and Hayes PROCESS Model 4 with 5,000 Bootstrap resamples (H6).',
        },
      },
    ],
    resultHighlights: [
      {
        zh: '完成結構嚴謹之五章節研究計畫書（含研究限制辨識：抽樣外部效度、共同方法變異與單一 IP 推論限制）。',
        en: 'Delivered a complete 5-chapter research proposal including explicit methodological limitations (sampling bias, CMV, and single-IP scope).',
      },
      {
        zh: '展現將爆紅商業時事轉化為可驗證心理變項與產品成長洞察的能力。',
        en: 'Demonstrated ability to translate fast-moving consumer hype into rigorous behavioral variables and testable growth levers.',
      },
    ],
    resumeBullets: [
      {
        zh: '獨立撰寫《盲盒熱潮下的消費心理：以 Labubu 潮玩為例》研究計畫書，剖析 Pop Mart 營收 30.4 億人民幣與二手溢價逾 60% 之炒作現象，整合品牌社群理論建立 6 項假說與 SPSS／EFA／Hayes PROCESS（5,000 次 Bootstrap）量化檢定架構。',
        en: 'Authored a 5-chapter quantitative proposal on the Labubu craze (RMB 3.04B series revenue, 60%+ resale markup), integrating Brand Community Theory into 6 hypotheses tested via SPSS EFA, regression, and 5,000-sample Bootstrap mediation.',
      },
    ],
    reflection: {
      takeaways: [
        {
          zh: '學會將看似感性的「潮玩炒作」拆解為可測量的用戶心理路徑（稀缺感知、FOMO、社群歸屬），這套方法可直接應用於產品設計中的用戶留存與限量機制評估。',
          en: 'Deconstructing emotional hype into measurable behavioral drivers translates directly to evaluating product scarcity mechanics, community loops, and ethical retention.',
        },
      ],
      nextOptimization: {
        zh: '未來執行實證收樣時，納入「情緒療癒價值（Emotional Value）」與「二手轉售套利動機」作為調節變項，更精準區分玩家型與投機型用戶。',
        en: 'Add emotional comfort value and resale arbitrage intent as moderators during empirical data collection to segment collectors vs. speculators.',
      },
    },
    links: [],
    gallery: [],
  },
  {
    slug: 'saltedfish-3c-ops-growth',
    order: 4,
    icon: '💻',
    type: { zh: '實習成果', en: 'Ops & Growth' },
    domains: ['marketing', 'data', 'strategy'],
    title: {
      zh: '鹹魚本舖 3C 門市全流程營運、社群行銷成長與英文銷售實戰',
      en: 'SaltedFish 3C: End-to-End Store Ops, Social Growth & English Sales',
    },
    shortTitle: {
      zh: '3C 門市全流程營運、社群成長與英文銷售',
      en: '3C Store Ops, Meta Growth & English Sales',
    },
    role: {
      zh: '門市營運與行銷負責人（工讀）',
      en: 'Store Operations & Marketing Lead (Part-Time)',
    },
    period: { zh: '2023/06 – 2023/12', en: 'Jun 2023 – Dec 2023' },
    organization: {
      zh: '鹹魚本舖 3C（SALTEDFISH 3C）',
      en: 'SaltedFish 3C (PC Retail & Repair)',
    },
    oneLiner: {
      zh: '承接門市診修至出貨全流程並以英文成交外籍客戶；經營 FB 粉專短影音與廣告，推升短期觸及 1,639（↑100%）、單篇商務 DM 貼文瀏覽 1,977 次。',
      en: 'Owned store PC diagnostics-to-fulfillment and closed international buyers in English; grew @saltedfish3c Meta reach to 1,639 (+100%) and drove 1,977 views on a single DM post.',
    },
    kpis: [
      {
        value: '1,639 (↑100%)',
        label: { zh: '短期內容觸及人數成長', en: 'Short-Term Reach Growth' },
        tone: 'emerald',
      },
      {
        value: '1,977 Views',
        label: { zh: '單篇自製商務 DM 瀏覽次數', en: 'Single DM Post Views' },
        tone: 'cobalt',
      },
      {
        value: '↑91.8%',
        label: { zh: '3 秒以上影片觀看次數增幅', en: '3-Sec Video Views Lift' },
        tone: 'amber',
      },
      {
        value: 'EN Closing',
        label: { zh: '外籍客戶全英文規格洽談面交', en: 'International Buyer Deals' },
        tone: 'neutral',
      },
    ],
    tools: ['Meta Business Suite', 'Short Video Editing', 'Adobe Illustrator', 'Hardware Cross-Testing'],
    visualKind: 'saltedfish',
    situationTask: {
      context: {
        zh: '大二暑假進入在地電腦零售與維修門市（鹹魚本舖 3C），因老闆常外出接工程案，門市面臨現場人力吃緊與自然來客數偏低的雙重挑戰。',
        en: 'Joining a local PC retail and repair shop during sophomore summer while the owner frequently worked off-site projects left the storefront lean on staffing and foot traffic.',
      },
      painPoints: [
        {
          zh: '二手翻新與不開機故障牽涉電源、記憶體、GPU、CPU、主板或線材等多重變因，需系統性快速排錯以控管維修工時與成本。',
          en: 'Refurbishment and no-POST failures involve interacting components (PSU, RAM, GPU, CPU, motherboard), requiring disciplined root-cause isolation.',
        },
        {
          zh: '缺乏穩定線上導流管道，且偶有外籍顧客詢問需跨語言技術溝通。',
          en: 'Lacked an active online acquisition funnel and needed English communication for international students and expat buyers.',
        },
      ],
      objectives: [
        {
          zh: '承接診斷、組裝、進銷存到出貨的門市日常運作，確保服務品質與交付效率。',
          en: 'Stabilize daily operations from hardware diagnostics and custom builds to inventory and delivery.',
        },
        {
          zh: '自主建立粉專內容矩陣並以 Meta 數據追蹤放大門市曝光與詢問轉換。',
          en: 'Build a social content engine tracked via Meta Business Suite to drive inquiries and walk-in conversions.',
        },
      ],
    },
    actionSteps: [
      {
        title: {
          zh: '1. 系統化硬體故障交叉測試（Root-Cause Diagnostics）',
          en: '1. Systematic Hardware Cross-Testing',
        },
        detail: {
          zh: '先詢問客戶使用情境與異常徵兆，再逐一對記憶體、電源、顯卡、CPU、主板與線材執行隔離交叉測試，快速定位故障零件。',
          en: 'Interviewed buyers on failure symptoms, then ran controlled component-swap isolation across RAM, PSU, GPU, CPU, motherboard, and cabling.',
        },
      },
      {
        title: {
          zh: '2. 短影音、軟體教學與 Illustrator 促銷圖文',
          en: '2. Reels, Software Tutorials & Meta Analytics Loop',
        },
        detail: {
          zh: '經營 Facebook 粉專（@saltedfish3c）與 Google 商家，製作開箱評測、軟體教學（Photoshop 2024 新功能、Windows、AutoCAD、模擬器多開、客製主機）與促銷 DM，並用 Meta Business Suite 優化投放。',
          en: 'Produced unboxing reels, tutorials (Photoshop 2024, Windows, AutoCAD, multi-instance emulators, custom builds), and Illustrator promos tracked in Meta Business Suite.',
        },
      },
      {
        title: {
          zh: '3. 外籍買家全英文線上洽談與實體面交',
          en: '3. Bilingual Spec Negotiation & In-Person Closing',
        },
        detail: {
          zh: '主動承接外籍顧客訊息，用英文溝通硬體規格與保固細節並反覆筆記修正英文表達，最終於實體面交以英文完成講解與成交。',
          en: 'Handled international inquiries in English—refining technical phrasing in notes—and completed live in-person hardware walkthroughs and handoffs.',
        },
      },
    ],
    resultHighlights: [
      {
        zh: 'Meta Business Suite 短期內容總覽：觸及人數 1,639 人（↑100%）、觀看 3 秒以上 94 次（↑91.8%）、觀看 1 分鐘以上 5 次（↑66.7%）、總觀看時間 32 分 27 秒、內容互動 22 次（↑100%）。',
        en: 'Meta Business Suite snapshot: 1,639 reach (+100%), 94 three-second views (+91.8%), 5 one-minute views (+66.7%), 32m 27s watch time, and 22 interactions (+100%).',
      },
      {
        zh: '2023/12/07 單篇自製商務 DM 貼文創下 1,977 次瀏覽、1,076 人觸及（自然觸及 150／廣告 925）與 13 次連結點擊。',
        en: 'Single self-designed B2C business-PC DM post (Dec 7, 2023) generated 1,977 views, 1,076 reach (150 organic / 925 paid), and 13 link clicks.',
      },
    ],
    resumeBullets: [
      {
        zh: '獨立承接 3C 門市硬體診修（交叉測試排錯）、組裝、進銷存與出貨全流程，並主動以英文完成外籍客戶線上規格洽談與實體面交。',
        en: 'Owned full-cycle PC retail & repair operations (systematic cross-testing, custom builds, inventory, fulfillment) and closed international buyers in English.',
      },
      {
        zh: '自主經營 FB 粉專與 Google 商家，產製短影音、軟體教學與自製 DM 並透過 Meta Business Suite 優化投放，短期內推升觸及人數達 1,639（↑100%）、單篇貼文瀏覽達 1,977 次。',
        en: 'Grew @saltedfish3c social & Google Business presence via reels, tutorials, and Illustrator DMs—lifting reach to 1,639 (+100%) and 1,977 views on a single promo post.',
      },
    ],
    reflection: {
      takeaways: [
        {
          zh: '在資源受限的第一線門市「從做中學」，把硬體排錯的「問題定義 → 假設驗證」邏輯直接遷移到社群數據與廣告優化上。',
          en: 'Translated hardware root-cause debugging ("define symptom → isolate variable → verify") directly into digital content and ad iteration.',
        },
      ],
      nextOptimization: {
        zh: '建立標準化維修檢測 SOP 表與客戶回購提醒名單，並將短影音同步分發至 Instagram Reels 與 TikTok 放大自然觸及。',
        en: 'Standardize a diagnostic checklist SOP and CRM repurchase reminders while cross-posting reels to IG and TikTok.',
      },
    },
    links: [],
    gallery: [],
  },
  {
    slug: 'b2b-visual-collateral',
    order: 5,
    icon: '🎨',
    type: { zh: '設計／創作', en: 'Visual & Product Comms' },
    domains: ['design', 'marketing', 'product'],
    title: {
      zh: 'B2B 科技方案與門市視覺溝通企劃（AIoT 產品型錄與 DM 作品集）',
      en: 'B2B Tech Solutions & Retail Visual Communication (AIoT Catalogs & DMs)',
    },
    shortTitle: {
      zh: 'AIoT 三折頁型錄與分級定價 DM 企劃',
      en: 'AIoT Product Catalogs & Tiered Pricing DMs',
    },
    role: {
      zh: '獨立視覺設計與文宣企劃',
      en: 'Lead Visual Designer & Collateral Strategist',
    },
    period: { zh: '2023/06 – 2025/03', en: 'Jun 2023 – Mar 2025' },
    organization: {
      zh: '星鍊實業 STARLINK × 鹹魚本舖 3C',
      en: 'STARLINK Industrial × SaltedFish 3C',
    },
    oneLiner: {
      zh: '獨立操刀星鍊 AIoT 三折頁型錄、三款 B2B 方案 DM 與門市 Illustrator 分級價位 DM，強化兩大全國展會品牌信任並帶動單篇 DM 貼文達 1,977 次瀏覽。',
      en: 'Designed STARLINK’s AIoT trifold catalog, three B2B solution DMs, and tiered PC retail flyers in Illustrator—supporting two national expos and driving 1,977 social post views.',
    },
    kpis: [
      {
        value: '7s Billing',
        label: { zh: '提煉星鏈電子發票核心賣點', en: 'e-Invoice Speed Value Prop' },
        tone: 'cobalt',
      },
      {
        value: '3-Tier DM',
        label: { zh: 'B2C 分級定價錨點（5.8K–48.6K）', en: 'Tiered Pricing Anchor' },
        tone: 'emerald',
      },
      {
        value: '1,977 Views',
        label: { zh: '門市商務 DM 單篇曝光成果', en: 'Retail DM Post Views' },
        tone: 'amber',
      },
    ],
    tools: ['Adobe Illustrator', 'Product Positioning', 'Pricing Packaging', 'UI/UX'],
    visualKind: 'collateral',
    situationTask: {
      context: {
        zh: '橫跨 B2C 電腦門市與 B2B AIoT 科技公司兩個場域，分別需要用視覺文宣解決「線上詢問轉單」與「B2B 企業決策者初次接觸的專業信任（月暈效應）」兩類商業問題。',
        en: 'Across both B2C PC retail and B2B AIoT consulting, visual collateral had to solve two distinct conversion bottlenecks: driving online retail inquiries and establishing instant executive trust ("halo effect") at national trade shows.',
      },
      painPoints: [
        {
          zh: 'B2B 方案涵蓋電子發票、雲主機、Ada／DonNet AI 廣告、多元支付與智能販賣機，資訊龐雜容易讓客戶失焦。',
          en: 'B2B offerings spanned e-invoices, cloud hosts, AI ads, payments, and smart vending—risking cognitive overload in a quick booth conversation.',
        },
        {
          zh: 'B2C 門市面對不同預算的辦公與電競客群，需在單張版面內建立清晰的規格與價格錨點。',
          en: 'Retail shoppers ranged from budget office buyers to gamers, requiring clear tiered anchors inside one scannable flyer.',
        },
      ],
      objectives: [
        {
          zh: '將產品規格翻譯為「痛點對比表」與「可選擇的分級定價方案」，用資訊設計縮短客戶理解時間。',
          en: 'Convert raw technical specs into scannable comparison tables and tiered pricing packages to accelerate buyer comprehension.',
        },
      ],
    },
    actionSteps: [
      {
        title: {
          zh: '1. 星鍊實業 B2B 科技方案三折頁型錄',
          en: '1. STARLINK B2B Trifold Product Catalog',
        },
        detail: {
          zh: '將電子發票提煉為「7 秒開立、雲端保存、月結不限張數」，雲主機主打「5G 高速、1TB 存儲、即時辦公」，並為 Ada／DonNet AI 廣告設計「SEO 對比 AI 廣告」比較表與 SaaS 智能後台介紹。',
          en: 'Distilled e-Invoicing ("7-sec issue, cloud archive, unlimited monthly"), Cloud Host ("5G speed, 1TB, mobile office"), and an "SEO vs. AI Ads" comparison table alongside SaaS/payment modules.',
        },
      },
      {
        title: {
          zh: '2. 三款 B2B 獨立方案推廣 DM',
          en: '2. Three Targeted B2B Solution Flyers',
        },
        detail: {
          zh: '分別設計電子發票 DM（免建置／免維護／降錯誤）、雲主機 DM（平板即高配電腦、僅重 400g、60% OFF）與 AI 廣告 DM（原價 50,000／限時 40,000 元／月、年付 95 折方案）。',
          en: 'Crafted individual flyers for e-Invoicing (zero setup/maintenance), Cloud Host (tablet-as-workstation, 400g, 60% off), and Ada AI Ads (NT$40K/mo promo tier vs. NT$50K list + 5% annual discount).',
        },
      },
      {
        title: {
          zh: '3. 鹹魚本舖 3C 分級價位促銷 DM（Illustrator）',
          en: '3. Tiered B2C Pricing Flyers in Adobe Illustrator',
        },
        detail: {
          zh: '設計「商務辦公首選」三階方案（5,800／13,999／48,600 元含規格與保固對照）與「電競時代」主機方案（22,600／24,900 元結合 PUBG／APEX／COD 遊戲視覺）。',
          en: 'Designed "Business Office Picks" (3 price tiers: NT$5,800 / 13,999 / 48,600 with warranty specs) and "Esports Era" gaming rigs (NT$22,600 / 24,900).',
        },
      },
    ],
    resultHighlights: [
      {
        zh: 'B2B 三折頁型錄與 DM 實際應用於「2024 台北國際自動化工業大展」與「連鎖加盟大展」現場陌生開發提案。',
        en: 'Deployed across two national trade expos (Taipei Automation & Franchise Expos) as primary B2B pitch collateral.',
      },
      {
        zh: '「商務辦公首選」Illustrator DM 貼文於粉專創下 1,977 次瀏覽、1,076 人觸及與 13 次連結點擊。',
        en: '"Business Office Picks" Illustrator DM achieved 1,977 views, 1,076 reach, and 13 link clicks on Facebook.',
      },
    ],
    resumeBullets: [
      {
        zh: '獨立操刀星鍊實業 AIoT 三折頁產品型錄與三款 B2B 方案 DM（電子發票／雲主機／AI 廣告），將技術規格轉化為商業對比表與定價賣點，支援台北自動化展與連鎖加盟展陌生開發。',
        en: 'Designed STARLINK’s AIoT trifold catalog and three B2B solution flyers, reframing technical specs into comparison matrices and pricing tiers for two national trade expos.',
      },
      {
        zh: '自學 Adobe Illustrator 製作 B2C 電腦門市分級促銷 DM，單篇貼文創造 1,977 次瀏覽與 1,076 人觸及。',
        en: 'Self-taught Adobe Illustrator to craft tiered B2C PC promo flyers, driving 1,977 views and 1,076 reach on a single social post.',
      },
    ],
    reflection: {
      takeaways: [
        {
          zh: '設計不是單純美化版面，而是「產品資訊架構與定價心理」的落地——透過比較表與三階價格錨點，大幅降低客戶的比較成本。',
          en: 'Effective commercial design is information architecture and pricing psychology—turning complex specs into scannable choice sets.',
        },
      ],
      nextOptimization: {
        zh: '為不同產品線與展會版本的印刷 DM 加上獨立 UTM QR Code，精準追蹤各版本文宣的線上詢問轉換率。',
        en: 'Embed campaign-specific UTM QR codes per printed flyer to attribute lead conversion across product lines and expos.',
      },
    },
    links: [
      {
        label: { zh: '瀏覽 Linktree 平面設計作品集', en: 'Explore Linktree Design Portfolio' },
        url: 'https://linktr.ee/chengchengren',
        kind: 'portfolio',
      },
    ],
    gallery: [],
  },
  {
    slug: 'nkust-operating-systems',
    order: 6,
    icon: '⚙️',
    type: { zh: '專案開發', en: 'Technical Foundation' },
    domains: ['tech', 'data'],
    title: {
      zh: '跨院技術實績：電子系「作業系統概論」（C 語言與排程演算法）',
      en: 'Cross-College Technical Proof: EE Operating Systems (C & CPU Scheduling)',
    },
    shortTitle: {
      zh: '電子系「作業系統概論」C 語言與排程全班前 10%',
      en: 'EE Operating Systems: Top 10% (C & CPU Scheduling)',
    },
    role: {
      zh: '跨院選修生（商管跨足工程基礎）',
      en: 'Cross-College Business Student in EE Core Course',
    },
    period: { zh: '2024/02 – 2024/06', en: 'Feb 2024 – Jun 2024' },
    organization: {
      zh: '國立高雄科技大學 電子工程系（跨院選修）',
      en: 'NKUST Dept. of Electronic Engineering',
    },
    oneLiner: {
      zh: '以商管背景主動跨院選修電子工程系「作業系統概論」，實作 C 語言與 CPU 排程演算法獲 80 分，名列電子系全班前 10%（前 5／55 人）。',
      en: 'Cross-registered as a business major in Electronic Engineering’s Operating Systems course—implementing C & CPU scheduling algorithms to score 80 and rank Top 10% (Top 5 of 55).',
    },
    kpis: [
      {
        value: 'Top 5 / 55',
        label: { zh: '電子系全班排名前 10%（9.09%）', en: 'EE Class Rank (Top 10%)' },
        tone: 'cobalt',
      },
      {
        value: '80 pts',
        label: { zh: '全班僅 5 人達 80 分以上', en: 'Only 5/55 Scored ≥80' },
        tone: 'emerald',
      },
      {
        value: '88.4–92.6',
        label: { zh: '同期商管主修學期均分表現', en: 'Concurrent Business GPA Avg' },
        tone: 'amber',
      },
    ],
    tools: ['C Language', 'CPU Scheduling', 'Process & Memory Concepts', 'Cross-Domain Learning'],
    visualKind: 'os-systems',
    situationTask: {
      context: {
        zh: '112 學年度第 2 學期，就讀高科大商管學院期間，基於對系統運作的興趣，觀察到科技業 PM 常因缺乏工程基礎而與研發產生溝通斷層，因而主動跨院選修電子系「作業系統概論」。',
        en: 'During Spring 2024 as an NKUST business undergrad, recognizing that Tech PMs need real engineering literacy to collaborate effectively with developers, I cross-registered in Electronic Engineering’s core Operating Systems course.',
      },
      painPoints: [
        {
          zh: '缺乏工科先修背景，必須與 50 多位電子系本科生同堂修課並以相同標準計分。',
          en: 'Competed directly on the same grading curve alongside 50+ Electronic Engineering majors without prior CS prerequisites.',
        },
      ],
      objectives: [
        {
          zh: '紮實掌握 C 語言邏輯、行程管理與 CPU 排程演算法，同時維持商管本科學業高分表現。',
          en: 'Master C fundamentals, process management, and CPU scheduling while maintaining top grades in core business coursework.',
        },
      ],
    },
    actionSteps: [
      {
        title: {
          zh: '1. 系統性建立 C 語言與 OS 資源管理基礎',
          en: '1. C Programming & OS Resource Foundations',
        },
        detail: {
          zh: '從零補齊 C 語言程式語法與指標邏輯，理解作業系統如何進行行程排程、記憶體配置與系統資源管理。',
          en: 'Built C fluency from scratch and studied how kernels manage process lifecycles, memory allocation, and hardware contention.',
        },
      },
      {
        title: {
          zh: '2. 獨立演練 P1–P5 CPU 排程甘特圖與等待／週轉時間分析',
          en: '2. CPU Scheduling Gantt Charts & Turnaround Math',
        },
        detail: {
          zh: '完整推導與繪製 P1–P5 多行程排程甘特圖，驗證不同排程演算法下的平均等待時間與週轉時間差異。',
          en: 'Constructed P1–P5 scheduling Gantt timelines and computed average waiting and turnaround latencies across scheduling policies.',
        },
      },
      {
        title: {
          zh: '3. 雙軌兼顧商管主修與技術選修',
          en: '3. High-Performance Dual-Track Load',
        },
        detail: {
          zh: '同期間修習行銷管理、財務管理、作業管理、消費者行為與商用英文等核心商管課程，學年平均維持 88.38–92.56 分。',
          en: 'Balanced marketing, financial management, operations, and consumer behavior simultaneously, maintaining 88.38–92.56 semester averages.',
        },
      },
    ],
    resultHighlights: [
      {
        zh: '於電子系全班 55 位學生中取得 80 分（全班 ≥80 分僅 5 人：90+ 分 3 人、80–89 分 2 人），名列前 10%（前 5／55，約 9.09%）。',
        en: 'Scored 80 in a class of 55 EE majors—where only 5 students reached ≥80 (3 above 90, 2 in 80–89)—placing Top 10% (Top 5/55, 9.09%).',
      },
      {
        zh: '此技術底層理解直接支撐後續在星鍊實業（STARLINK）與工程師對齊雲端、資料庫與 AIoT 系統架構的實務協作。',
        en: 'Directly accelerated engineering collaboration on cloud, database, and AIoT architecture during my subsequent STARLINK advisory role.',
      },
    ],
    resumeBullets: [
      {
        zh: '以商管背景主動跨院選修電子系「作業系統概論」，學習 C 語言與 CPU 排程演算法，最終以 80 分名列電子系全班前 10%（前 5／55 人），奠定與工程團隊協作之技術底層認知。',
        en: 'Cross-registered as a business major in EE Operating Systems (C & CPU scheduling), placing Top 10% (Top 5 of 55, score 80) to build technical credibility for engineering collaboration.',
      },
    ],
    reflection: {
      takeaways: [
        {
          zh: '證明自己面對陌生且硬核的技術領域能快速抓取底層邏輯，也是我後續銜接 Python、R 與商業分析建模的起點。',
          en: 'Proved ability to master unfamiliar systems logic rapidly—forming the bedrock for my current Python, R, and analytics work in grad school.',
        },
      ],
      nextOptimization: {
        zh: '持續將底層邏輯延伸到 Python 資料管線與商業分析模型實作，並累積公開程式碼專案。',
        en: 'Continue translating systems thinking into Python/R analytics pipelines and public technical case repositories.',
      },
    },
    links: [],
    gallery: [],
  },
];

export const getProjectBySlug = (slug: string): ProjectCaseStudy | undefined =>
  PROJECTS.find((p) => p.slug === slug);
