import {
  BilingualText,
  CredentialItem,
  EducationItem,
  ExperienceItem,
  MetricCard,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE = {
  nameZh: '程政仁',
  nameEn: 'Ren Cheng',
  fullNameEn: 'CHENG CHENG-REN',
  badge: {
    zh: '科技業 PM × 數據驅動商業策略',
    en: 'Tech Product Management × Data-Driven Strategy',
  },
  headline: {
    zh: '在商業策略、系統底層與視覺溝通之間，把複雜問題拆解成可落地的解法。',
    en: 'Bridging business strategy, systems literacy, and visual communication to ship measurable solutions.',
  },
  subheadline: {
    zh: '國立中山大學企管碩士生｜曾任科技公司特助推動 AIoT 商務落地（4 家媒體報導）、跨院修習電子系作業系統名列前 10%、並獲 CM512 期中資料分析競賽第三名（81 萬筆零售交易）。',
    en: 'NSYSU MBA Candidate · Former Tech Executive Assistant driving AIoT B2B adoption (4 media features) · Top 10% in cross-college CS/EE Operating Systems · 3rd Place in CM512 Retail Analytics (810K+ records).',
  },
  aboutParagraphs: [
    {
      zh: '你好，我是程政仁（Ren），目前就讀於國立中山大學企業管理學系碩士班一年級。大學從國際企業系（班排 4/40，前 10%）轉系至企業管理系並連續三學期獲全班第三名；因為對科技軟硬體底層運作抱有高度好奇，我主動跨院選修電子系「作業系統概論」，以 C 語言與 CPU 排程演算法拿下 80 分（電子系全班前 10%，前 5/55 人）。',
      en: 'Hi, I’m Ren Cheng, a first-year MBA student at National Sun Yat-sen University (NSYSU). During undergrad at NKUST, I ranked Top 10% (4/40) in International Business before transferring to Business Administration, earning three consecutive Top-3 semester honors. Driven by curiosity about how software and hardware actually work, I cross-registered in Electronic Engineering’s Operating Systems course—implementing C and CPU scheduling algorithms to rank Top 10% (Top 5 of 55).',
    },
    {
      zh: '實務上，我習慣在第一線把技術轉譯成商業成果：曾在電腦零售維修門市獨立完成硬體交叉診斷、英文外籍客戶洽談與短影音成長（短期觸及 1,639 ↑100%）；隨後擔任星鍊實業（STARLINK）特助／專案顧問，主導 AIoT 數位轉型說明會與台北自動化展、連鎖加盟展之 B2B 產品型錄與陌生開發。目前正深化 Python、R 與商業分析建模，朝科技業 PM 與數位策略角色邁進。',
      en: 'In practice, I turn technical complexity into business clarity: at a 3C retail and repair shop, I handled end-to-end hardware diagnostics, English sales with international buyers, and Meta social growth (1,639 reach, +100%). Later, as Executive Assistant & Project Consultant at STARLINK, I led AIoT digital transformation seminars (4 press features) and B2B outreach at Taipei Automation & Franchise Expos. I am now advancing my Python, R, and data modeling toolkit for Tech PM and strategy roles.',
    },
  ] as BilingualText[],
  location: {
    zh: '台灣・高雄',
    en: 'Kaohsiung, Taiwan',
  },
  email: 'a123asd.sd@gmail.com',
  linkedinUrl:
    'https://www.linkedin.com/in/%E6%94%BF%E4%BB%81-%E7%A8%8B-84864b274/',
  linktreeUrl: 'https://linktr.ee/chengchengren',
  availability: {
    zh: '開放科技業 PM / 商業分析實習與專案合作',
    en: 'Open to Tech PM / Business Analytics Internships & Collaborations',
  },
};

export const IMPACT_METRICS: MetricCard[] = [
  {
    id: 'cm512',
    value: '3rd / 810K+',
    label: {
      zh: '中山大學 CM512 資料分析競賽第三名',
      en: '3rd Place · NSYSU CM512 Analytics',
    },
    detail: {
      zh: '剖析 81 萬筆零售交易，以 Lift × 毛利率篩出 25 組穩健獲利組合，推翻全面降價迷思',
      en: 'Analyzed 810K+ retail lines; isolated 25 durable pairs & disproved blanket discounting',
    },
    accent: 'amber',
    projectSlug: 'cm512-retail-analytics',
  },
  {
    id: 'os-top10',
    value: 'Top 10%',
    label: {
      zh: '跨院電子系「作業系統概論」前 5/55',
      en: 'Top 5 / 55 in EE Operating Systems',
    },
    detail: {
      zh: '商管背景跨修工程核心課（C 語言與 CPU 排程），80 分位列電子系全班前 10%',
      en: 'Cross-college engineering course (C & CPU scheduling); scored 80 as a business major',
    },
    accent: 'cobalt',
    projectSlug: 'nkust-operating-systems',
  },
  {
    id: 'starlink-media',
    value: '4 Media',
    label: {
      zh: '主責 AIoT 數位轉型說明會獲多家報導',
      en: 'Press Features for AIoT B2B Seminar',
    },
    detail: {
      zh: '擔任工程師與企業主橋樑，獲波新聞、南部最大聲、宇傳媒、e創傳媒報導並征戰兩大展會',
      en: 'Bridged engineers & executives; featured by 4 outlets plus Taipei Automation & Franchise Expos',
    },
    accent: 'cobalt',
    projectSlug: 'starlink-aiot-b2b',
  },
  {
    id: 'saltedfish-growth',
    value: '+100% / 1,977',
    label: {
      zh: '3C 門市社群觸及翻倍與單篇 DM 瀏覽',
      en: 'Doubled Social Reach & Single-DM Views',
    },
    detail: {
      zh: '自製 Illustrator 型錄與短影音，短期推升觸及 1,639（↑100%）、單篇貼文 1,977 瀏覽',
      en: 'Illustrator DMs & short reels drove 1,639 reach (+100%) and 1,977 single-post views',
    },
    accent: 'emerald',
    projectSlug: 'saltedfish-3c-ops-growth',
  },
  {
    id: 'academic-rank',
    value: '3× Top 3',
    label: {
      zh: '連續三學期全班第三｜國企班排 4/40',
      en: '3× Semester Top 3 · IB Rank 4/40',
    },
    detail: {
      zh: '高科大國企系前 10%（4/40）、企管系前 18.37%（9/49），現就讀中山大學企管碩士班',
      en: 'Top 10% in IB (4/40) and Top 18.4% in BA (9/49) at NKUST; now NSYSU MBA',
    },
    accent: 'neutral',
  },
  {
    id: 'certs-toeic',
    value: 'TOEIC 740',
    label: {
      zh: '藍色證書 × ERP 規劃師 × GA 認證',
      en: 'Blue Cert × ERP Planner × Google GA',
    },
    detail: {
      zh: '具外籍買家全英文規格洽談與面交實戰，並持有 ERP、GA 與新媒體行銷銀質認證',
      en: 'Real-world English B2C closing plus ERP Planner, Google Analytics & New Media certs',
    },
    accent: 'emerald',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tashuo-ta',
    role: { zh: '經濟學助教（Teaching Assistant）', en: 'Economics Teaching Assistant' },
    organization: { zh: '大碩研究所補習班', en: 'TaShuo Graduate Prep Institute' },
    period: { zh: '2026/03 – 至今', en: 'Mar 2026 – Present' },
    location: { zh: '高雄', en: 'Kaohsiung' },
    highlights: [
      {
        zh: '輔導研究所考生的個體／總體經濟學解題與推導邏輯，協助學員釐清數理與商業模型觀念。',
        en: 'Mentor graduate-exam candidates on micro/macroeconomic reasoning, mathematical intuition, and problem structuring.',
      },
      {
        zh: '具備系統化拆解艱澀概念並轉化為清晰解說的教學與研究所 TA 能力。',
        en: 'Translate abstract economic models into structured, step-by-step explanations suitable for graduate-level TA work.',
      },
    ],
    tags: ['Economics', 'Mentoring', 'Structured Thinking'],
  },
  {
    id: 'starlink',
    role: {
      zh: '特助／專案顧問（Executive Assistant & Consultant）',
      en: 'Executive Assistant & Project Consultant',
    },
    organization: {
      zh: '星鍊實業有限公司（STARLINK）',
      en: 'STARLINK Industrial Co., Ltd.',
    },
    period: { zh: '2024/08 – 2025/03', en: 'Aug 2024 – Mar 2025' },
    location: { zh: '台灣', en: 'Taiwan' },
    highlights: [
      {
        zh: '主責籌辦「AIoT 數位轉型說明會」，擔任工程師與客戶間的技術轉譯橋樑，獨立協調場地、議程與跨部門執行，獲波新聞、南部最大聲、宇傳媒、e創傳媒報導。',
        en: 'Spearheaded the AIoT Digital Transformation Seminar—translating engineering specs into executive ROI and running end-to-end logistics; covered by 4 media outlets.',
      },
      {
        zh: '代表公司進駐「2024 台北國際自動化工業大展」與「連鎖加盟大展」，獨立設計三折頁型錄與 B2B 方案 DM（電子發票／雲主機／DonNet AI 廣告）並進行陌生開發。',
        en: 'Represented the firm at Taipei Automation & Franchise Expos with self-designed B2B trifold catalogs and solution DMs (e-Invoice, Cloud Host, DonNet AI Ads).',
      },
    ],
    tags: ['AIoT', 'B2B GTM', 'Cross-Functional PM', 'PR & Expos'],
  },
  {
    id: 'saltedfish',
    role: {
      zh: '門市營運與行銷負責人（工讀）',
      en: 'Store Operations & Growth Marketing Specialist',
    },
    organization: {
      zh: '鹹魚本舖 3C（電腦零售與維修門市）',
      en: 'SaltedFish 3C (PC Retail & Repair)',
    },
    period: { zh: '2023/06 – 2023/12', en: 'Jun 2023 – Dec 2023' },
    location: { zh: '高雄', en: 'Kaohsiung' },
    highlights: [
      {
        zh: '獨立承接硬體組裝、二手翻新、交叉測試故障診斷、進銷存到出貨全流程，並以英文完成外籍客戶線上洽談與實體面交。',
        en: 'Owned end-to-end store operations—custom PC builds, systematic cross-testing diagnostics, inventory, and English closing with international buyers.',
      },
      {
        zh: '自主經營 FB 粉專（@saltedfish3c）與 Google 商家，產製短影音、軟體教學與 Illustrator 促銷 DM，以 Meta Business Suite 推升短期觸及 1,639（↑100%）、單篇貼文瀏覽 1,977 次。',
        en: 'Ran @saltedfish3c Facebook & Google Business channels with short reels, tutorials, and Illustrator DMs—driving 1,639 reach (+100%) and 1,977 views on a single DM post.',
      },
    ],
    tags: ['Hardware Ops', 'Meta Analytics', 'Illustrator', 'English Sales'],
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    id: 'nsysu-mba',
    degree: {
      zh: '企業管理學系 碩士班（MBA）',
      en: 'Master of Business Administration (MBA)',
    },
    school: {
      zh: '國立中山大學（NSYSU）',
      en: 'National Sun Yat-sen University (NSYSU)',
    },
    period: { zh: '2026 – 至今', en: '2026 – Present' },
    highlights: [
      {
        zh: '「智慧商業分析實務（CM512）」期中資料分析競賽第三名（2026/11，獲獎金）。',
        en: '3rd Place in Smart Business Analytics (CM512) Midterm Data Competition (Nov 2026, cash prize).',
      },
      {
        zh: '持續深化 Python、R 與數據驅動商業決策建模，聚焦科技業 PM 與策略研究。',
        en: 'Deepening Python, R, and empirical business modeling toward Tech PM and strategy roles.',
      },
    ],
  },
  {
    id: 'nkust-bba',
    degree: {
      zh: '企業管理系 學士（原國際企業系轉系）',
      en: 'B.B.A. in Business Administration (Transferred from Int’l Business)',
    },
    school: {
      zh: '國立高雄科技大學（NKUST）',
      en: 'National Kaohsiung University of Science and Technology (NKUST)',
    },
    period: { zh: '2022 – 2026', en: '2022 – 2026' },
    highlights: [
      {
        zh: '連續三學期（111-1、111-2、112-1）獲學業成績優異全班第三名；國企系歷年班排 4/40（前 10%）、企管系歷年班排 9/49（前 18.37%）。',
        en: '3× consecutive Top-3 semester academic awards; IB cohort rank 4/40 (Top 10%) and BA cohort rank 9/49 (Top 18.37%).',
      },
      {
        zh: '跨院選修電子工程系「作業系統概論」（C 語言與排程演算法），以 80 分名列電子系全班前 10%（前 5 / 55 人）。',
        en: 'Cross-registered in Electronic Engineering’s Operating Systems (C & scheduling algorithms), scoring 80 (Top 5/55, Top 10%).',
      },
    ],
  },
];

export const RESEARCH_INTERESTS = {
  title: {
    zh: '研究興趣與碩士論文方向',
    en: 'Research Interests & Thesis Direction',
  },
  themes: {
    zh: ['AI 數位科技創業', '雙元創新策略', '企業綠色創新', '消費者行為與社群炒作機制'],
    en: [
      'AI Digital Entrepreneurship',
      'Ambidextrous Innovation Strategy',
      'Corporate Green Innovation',
      'Consumer Behavior & Social Hype',
    ],
  },
  studies: [
    {
      zh: '大學畢業專題《華碩產品的永續購買意圖》（獨立完成文獻整理、問卷設計與量化統計）',
      en: 'Undergraduate Thesis: "Sustainable Purchase Intention for ASUS Products" (literature synthesis, survey design & quantitative analysis)',
    },
    {
      zh: '研究所研究計畫書《盲盒熱潮下的消費心理：以 Labubu 潮玩為例探討炒作趨勢對購買行為之影響》',
      en: 'Graduate Proposal: "Consumer Psychology in Blind-Box Craze: Social Hype & Purchase Behavior in Labubu Designer Toys"',
    },
  ],
  thesisDirection: {
    zh: '碩士論文計畫結合過往推動 AIoT 專案的實務經驗，探討「傳統企業轉型與導入新興科技的雙元策略」或「AIoT 科技整合的商業模式」。',
    en: 'My master’s thesis aims to integrate hands-on AIoT advisory experience to study ambidextrous transformation strategies for traditional enterprises or AIoT integration business models.',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-tech',
    title: { zh: '程式與數據分析', en: 'Data, Code & Systems' },
    subtitle: {
      zh: '兼顧商管量化建模與工程底層邏輯',
      en: 'Quantitative modeling backed by systems literacy',
    },
    items: [
      {
        name: 'Python / R',
        note: {
          zh: '持續修習與商業資料競賽實戰（81 萬筆交易分析）',
          en: 'Active coursework & competition analytics (810K+ retail records)',
        },
      },
      {
        name: 'C / Operating Systems',
        note: {
          zh: '電子系跨院修習前 10%（CPU 排程與資源管理）',
          en: 'Top 10% in EE OS course (CPU scheduling & memory concepts)',
        },
      },
      {
        name: 'SPSS / EFA / PROCESS',
        note: {
          zh: '問卷設計、探索性因素分析、回歸與 5,000 次 Bootstrap 中介檢定',
          en: 'Survey design, EFA, regression & 5,000-sample Bootstrap mediation',
        },
      },
    ],
  },
  {
    id: 'strategy-biz',
    title: { zh: '商管與產品策略', en: 'Business & Product Strategy' },
    subtitle: {
      zh: '從商業診斷到 B2B 商務推進的結構化方法',
      en: 'Structured diagnosis from pricing models to B2B GTM',
    },
    items: [
      {
        name: 'Product & GTM Strategy',
        note: {
          zh: '技術價值轉譯、競品比較架構、B2B 展會陌開與 A/B 實驗設計',
          en: 'Tech-to-value translation, competitive framing, B2B GTM & A/B pilots',
        },
      },
      {
        name: 'ERP & Enterprise Ops',
        note: {
          zh: 'ERP 規劃師認證（GP014381490）、企業流程與進銷存實務',
          en: 'Certified ERP Planner; workflow & retail inventory operations',
        },
      },
      {
        name: 'Economics & Unit Margin',
        note: {
          zh: '研究所經濟學 TA、折扣損益平衡模型與毛利增量評估',
          en: 'Graduate Economics TA; break-even pricing & incremental margin math',
        },
      },
    ],
  },
  {
    id: 'design-growth',
    title: { zh: '產品設計與數位成長', en: 'Visual Design & Growth' },
    subtitle: {
      zh: '能直接產出溝通素材與追蹤成效的執行力',
      en: 'Hands-on visual execution paired with analytics',
    },
    items: [
      {
        name: 'Adobe Illustrator / UI/UX',
        note: {
          zh: '獨立製作 B2B 三折頁型錄、B2C 分級 DM 與資訊視覺化簡報',
          en: 'B2B trifold catalogs, B2C pricing DMs & executive pitch decks',
        },
      },
      {
        name: 'Google Analytics / Meta Suite',
        note: {
          zh: 'Google GA 認證與 Meta 數據追蹤優化（短期觸及 ↑100%）',
          en: 'Google Analytics certified; Meta Business Suite funnel tracking',
        },
      },
      {
        name: 'Short-Form Video & Copy',
        note: {
          zh: '短影音剪輯、軟體教學製作與跨語系英文商務溝通',
          en: 'Short-form video editing, software tutorials & bilingual client comms',
        },
      },
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'cm512-honor',
    category: 'honor',
    title: {
      zh: '中山大學「智慧商業分析實務（CM512）」期中資料競賽 第三名',
      en: '3rd Place · NSYSU Smart Business Analytics (CM512) Midterm Competition',
    },
    issuer: { zh: '國立中山大學管理學院', en: 'NSYSU College of Management' },
    date: '2026/11',
    credentialNote: {
      zh: '81 萬筆零售交易關聯與損益平衡分析（獲獎金）',
      en: '810K+ retail records basket & break-even analysis (cash prize)',
    },
  },
  {
    id: 'ga-cert',
    category: 'certification',
    title: {
      zh: 'Google Analytics Certification',
      en: 'Google Analytics Certification',
    },
    issuer: { zh: 'Google', en: 'Google' },
    date: '2025/09',
    credentialNote: { zh: '官方認證通過（Pass）', en: 'Official Certification Pass' },
  },
  {
    id: 'toeic',
    category: 'language',
    title: {
      zh: 'TOEIC 740 分（藍色證書）',
      en: 'TOEIC 740 (Blue Certificate)',
    },
    issuer: { zh: 'ETS', en: 'ETS' },
    date: '2025/08',
    credentialNote: {
      zh: 'Listening 410 / Reading 330｜具外籍客戶實務溝通經驗',
      en: 'L410 / R330 · Proven English client negotiation experience',
    },
  },
  {
    id: 'erp-planner',
    category: 'certification',
    title: {
      zh: 'ERP 規劃師（Planner of ERP）',
      en: 'Planner of ERP Certification',
    },
    issuer: {
      zh: '中華企業資源規劃學會',
      en: 'Chinese Enterprise Resource Planning Society (CERPS)',
    },
    date: '2025/06',
    credentialNote: {
      zh: '證號 GP014381490',
      en: 'Certificate ID: GP014381490',
    },
  },
  {
    id: 'new-media',
    category: 'certification',
    title: {
      zh: '新媒體行銷管理師認證（銀質證書）',
      en: 'New Media Marketing Manager (Silver Level)',
    },
    issuer: {
      zh: '高雄市政府青年局',
      en: 'Youth Bureau, Kaohsiung City Government',
    },
    date: '2025/01',
    credentialNote: {
      zh: '銀質認證（Silver Level）',
      en: 'Silver Level Certification',
    },
  },
  {
    id: 'google-dm',
    category: 'certification',
    title: {
      zh: 'Google 數位行銷基礎認證（Fundamentals of Digital Marketing）',
      en: 'Google Fundamentals of Digital Marketing',
    },
    issuer: { zh: 'Google 數位學程', en: 'Google Digital Garage' },
    date: '2023/04',
    credentialNote: {
      zh: '40 小時完訓與認證通過',
      en: '40-hour curriculum & exam passed',
    },
  },
  {
    id: 'stock-king',
    category: 'honor',
    title: {
      zh: '2021 全國高中職股王爭霸賽 參賽證明',
      en: '2021 National High School Stock Trading Competition',
    },
    issuer: {
      zh: '大葉大學財金系',
      en: 'Da-Yeh University Dept. of Finance',
    },
    date: '2021/03',
    credentialNote: {
      zh: '1,900 隊中第 251 名（前 13.2%）',
      en: 'Ranked 251 / 1,900 teams (Top 13.2%)',
    },
  },
];

export const UI_COPY = {
  nav: {
    overview: { zh: '總覽', en: 'Overview' },
    projects: { zh: '精選作品', en: 'Case Studies' },
    experience: { zh: '學經歷', en: 'Experience' },
    credentials: { zh: '技能與證照', en: 'Credentials' },
    contact: { zh: '聯絡我', en: 'Contact' },
  },
  hero: {
    ctaProjects: { zh: '探索 6 個作品實績', en: 'Explore 6 Case Studies' },
    ctaContact: { zh: '聯絡 / 交流合作', en: 'Get in Touch' },
    copyEmail: { zh: '複製 Email', en: 'Copy Email' },
    copied: { zh: '已複製！', en: 'Copied!' },
    portraitCaption: {
      zh: '國立中山大學企管碩士班｜高雄',
      en: 'NSYSU MBA Candidate · Kaohsiung',
    },
  },
  sections: {
    impactEyebrow: { zh: 'HIGHLIGHTS & METRICS', en: 'HIGHLIGHTS & METRICS' },
    impactTitle: {
      zh: '跨領域實戰的量化證明',
      en: 'Measurable Cross-Disciplinary Proof',
    },
    projectsEyebrow: { zh: 'SELECTED CASE STUDIES', en: 'SELECTED CASE STUDIES' },
    projectsTitle: {
      zh: '精選作品集（6 件已完成專案）',
      en: 'Portfolio Case Studies (6 Completed Works)',
    },
    projectsSubtitle: {
      zh: '每一件作品皆採 STAR 結構完整記錄情境、行動、量化成果與 PM 反思；點進即可查看深度分析與互動圖表。',
      en: 'Each case study follows a rigorous STAR structure covering context, execution, quantified outcomes, and product reflections.',
    },
    experienceEyebrow: { zh: 'EXPERIENCE & EDUCATION', en: 'EXPERIENCE & EDUCATION' },
    experienceTitle: {
      zh: '實務歷練與學術背景',
      en: 'Experience & Academic Trajectory',
    },
    credentialsEyebrow: { zh: 'SKILLS & CREDENTIALS', en: 'SKILLS & CREDENTIALS' },
    credentialsTitle: {
      zh: '核心能力矩陣、證照與榮譽',
      en: 'Core Capabilities, Certifications & Honors',
    },
    contactEyebrow: { zh: 'CONNECT', en: 'CONNECT' },
    contactTitle: {
      zh: '歡迎面試邀約、專案合作或技術商業交流',
      en: 'Open to Interviews, Product Roles & Collaborations',
    },
    contactSubtitle: {
      zh: '為保護個人隱私，公開頁面僅提供 Email 與專業社群連結；亦可透過右側表單直接留下訊息。',
      en: 'For privacy, only email and professional links are listed publicly. Feel free to send a direct message via the form.',
    },
  },
};
