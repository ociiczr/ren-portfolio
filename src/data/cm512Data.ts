import { BilingualText } from '../types/portfolio';

export interface FunnelStep {
  id: string;
  value: string;
  label: BilingualText;
  sublabel: BilingualText;
}

export interface QuadrantItem {
  id: 'star' | 'trap' | 'opportunity' | 'deprioritize';
  count: number;
  sharePercent: number;
  title: BilingualText;
  axes: BilingualText;
  diagnosis: BilingualText;
  pmAction: BilingualText;
  stabilityNote: BilingualText;
  tone: 'emerald' | 'rose' | 'cobalt' | 'neutral';
}

export interface DiscountScenario {
  ratePercent: number;
  passingCount: number;
  totalTested: number;
  avgGrossProfit: number;
  verdict: BilingualText;
  strategy: BilingualText;
}

export const CM512_FUNNEL: FunnelStep[] = [
  {
    id: 'raw',
    value: '810K+',
    label: { zh: '原始交易明細', en: 'Raw Transaction Lines' },
    sublabel: { zh: '清洗離群值與欄位轉換', en: 'Cleaned & standardized' },
  },
  {
    id: 'orders',
    value: '119K',
    label: { zh: '顧客日交易表', en: 'Daily Basket Orders' },
    sublabel: { zh: '同客同日定義單筆交易', en: 'Customer-day aggregation' },
  },
  {
    id: 'customers-skus',
    value: '32K / 24K',
    label: { zh: '顧客與商品主檔', en: 'Customers / SKUs' },
    sublabel: { zh: '涵蓋 4 個月跨期資料', en: '4-month observation window' },
  },
  {
    id: 'pool',
    value: '264',
    label: { zh: '高頻候選組合', en: 'High-Freq Pairs' },
    sublabel: { zh: 'Top 100 品項且共購 ≥ 50 次', en: 'Top 100 SKUs, co-buy ≥ 50' },
  },
  {
    id: 'winners',
    value: '25',
    label: { zh: '強關聯 × 高毛利', en: 'Priority Candidates' },
    sublabel: { zh: '4 個月 25/25 維持正毛利', en: '25/25 positive all 4 months' },
  },
];

export const CM512_PARADOX = {
  topRevenueBundle: {
    label: { zh: '營收第 1 名組合', en: 'Highest-Revenue Bundle' },
    revenue: 83554,
    grossProfit: -10145,
    note: {
      zh: '營收衝上 83,554 元，毛利卻倒虧 −10,145 元（營收前 20 名中共有 7 組為負毛利）',
      en: 'Generates NT$83,554 revenue yet loses NT$10,145 in gross margin (7 of top 20 revenue pairs are negative)',
    },
  },
  topMarginBundle: {
    label: { zh: '毛利第 1 名組合', en: 'Highest-Margin Bundle' },
    revenue: 59166,
    grossProfit: 9825,
    note: {
      zh: '營收 59,166 元雖低於前者，卻實賺 +9,825 元正毛利（多為同廠商系列商品搭配）',
      en: 'Lower NT$59,166 top-line revenue but delivers +NT$9,825 net gross profit (same-vendor pairing)',
    },
  },
  singleSkuFinding: {
    zh: '購買次數前 10 名熱銷單品中，有 6 項為負毛利（第 1 名毛利率 −53.1%）；前 20 名共購組合中 15 組屬同廠商搭配、最高共購達 700 次。',
    en: '6 of the top 10 most-purchased individual SKUs carry negative margins (#1 at −53.1%). Of the top 20 co-purchased pairs (max 700 co-buys), 15 share the same vendor prefix.',
  },
};

export const CM512_QUADRANTS: QuadrantItem[] = [
  {
    id: 'star',
    count: 25,
    sharePercent: 9.5,
    title: { zh: '強關聯 × 高毛利率', en: 'Strong Lift × High Margin' },
    axes: { zh: 'Lift 前 25%｜毛利率 ≥ 10%', en: 'Top 25% Lift · Margin ≥ 10%' },
    diagnosis: {
      zh: '25/25 組在 2000/11–2001/02 連續 4 個月皆維持共同購買與正毛利，2001/01 達購買高峰，是兼具自然需求與獲利底氣的核心組合。',
      en: 'All 25/25 pairs stayed co-purchased and margin-positive across all 4 months (peaking Jan 2001), proving durable organic demand and profitability.',
    },
    pmAction: {
      zh: '優先投入（不降價）：安排相鄰貨架陳列、結帳推薦與會員 APP 推播，先以小規模對照組測試驗證增量毛利再擴大。',
      en: 'Priority Merchandising (No Discount): Place on adjacent shelves and trigger APP bundle recommendations; validate net incremental margin via controlled store pilot.',
    },
    stabilityNote: {
      zh: '跨月驗證：25 / 25 四個月皆正毛利',
      en: '4-Month Stability: 25 / 25 Positive Margin',
    },
    tone: 'emerald',
  },
  {
    id: 'trap',
    count: 41,
    sharePercent: 15.5,
    title: { zh: '強關聯 × 低毛利率', en: 'Strong Lift × Low Margin' },
    axes: { zh: 'Lift 前 25%｜毛利率 < 10%', en: 'Top 25% Lift · Margin < 10%' },
    diagnosis: {
      zh: '顧客很常一起買，但單品或組合毛利偏薄甚至虧損；若貿然投遞折扣，越熱賣反而虧損越多。',
      en: 'Frequently bought together but razor-thin or negative margin. Running price discounts here accelerates gross-profit erosion.',
    },
    pmAction: {
      zh: '不宜打折：保留顧客剛需但改為引導「高毛利同用途替代品」搭配，並同步向供應商重談進貨成本。',
      en: 'Hold Discounts: Preserve shopper convenience while substituting higher-margin alternatives and renegotiating vendor COGS.',
    },
    stabilityNote: {
      zh: '風險警示：高頻≠高利，需建立毛利審查閘門',
      en: 'Risk Gate: High frequency masks margin leakage',
    },
    tone: 'rose',
  },
  {
    id: 'opportunity',
    count: 24,
    sharePercent: 9.1,
    title: { zh: '弱關聯 × 高毛利率', en: 'Weak Lift × High Margin' },
    axes: { zh: 'Lift 後 75%｜毛利率 ≥ 10%', en: 'Lower 75% Lift · Margin ≥ 10%' },
    diagnosis: {
      zh: '單組利潤結構健康，但目前尚未被顧客頻繁一起購買，屬於被低估的潛力貨架空間。',
      en: 'Healthy unit economics with untapped cross-sell potential; shoppers rarely pair them organically today.',
    },
    pmAction: {
      zh: '主題陳列測試：結合節慶、時事或生活情境（如聚會／演唱會主題端架）測試能否拉升連帶購買率。',
      en: 'Thematic Display Pilot: Test seasonal or event-based endcaps (e.g., weekend/concert themes) to lift attach rate without slashing price.',
    },
    stabilityNote: {
      zh: '策略定位：低成本增量探索池',
      en: 'Strategic Role: Low-risk incremental upside pool',
    },
    tone: 'cobalt',
  },
  {
    id: 'deprioritize',
    count: 174,
    sharePercent: 65.9,
    title: { zh: '弱關聯 × 低毛利率', en: 'Weak Lift × Low Margin' },
    axes: { zh: 'Lift 後 75%｜毛利率 < 10%', en: 'Lower 75% Lift · Margin < 10%' },
    diagnosis: {
      zh: '佔 264 組高頻候選中的 65.9%，既缺乏強關聯性又不具毛利貢獻，投入促銷資源的 ROI 最低。',
      en: 'Represents 65.9% of the 264-pair pool; lacks both strong lift and margin buffer, yielding the lowest promo ROI.',
    },
    pmAction: {
      zh: '不優先配置資源：暫不規劃雙品折扣或專屬文宣，改以檢視基礎庫存週轉與貨架坪效為主。',
      en: 'Deprioritize Promo Spend: Exclude from dedicated bundle campaigns; focus on routine inventory turnover and shelf productivity.',
    },
    stabilityNote: {
      zh: '資源紀律：避免將行銷預算稀釋於長尾低利組合',
      en: 'Resource Discipline: Avoid diluting budget on low-ROI pairs',
    },
    tone: 'neutral',
  },
];

export const CM512_DISCOUNT_SCENARIOS: DiscountScenario[] = [
  {
    ratePercent: 5,
    passingCount: 1,
    totalTested: 142,
    avgGrossProfit: 6.3,
    verdict: {
      zh: '僅 1 / 142 組達標（需銷量成長 29.7%）',
      en: 'Only 1 / 142 viable (requires +29.7% lift)',
    },
    strategy: {
      zh: '唯一達標組合原始毛利率 21.8%、原始毛利 1,104 元，且需逼近 30% 銷量上限才能打平。僅適合精選週末限量小規模試點。',
      en: 'The lone viable pair starts at 21.8% margin (NT$1,104 profit) and still needs +29.7% volume just to break even. Limit to tight weekend pilots.',
    },
  },
  {
    ratePercent: 10,
    passingCount: 0,
    totalTested: 142,
    avgGrossProfit: -181.4,
    verdict: {
      zh: '0 / 142 組可打平（平均毛利 −181.4 元）',
      en: '0 / 142 break even (avg −NT$181.4)',
    },
    strategy: {
      zh: '全部 142 組正毛利組合在 30% 銷量成長上限內皆無法維持原毛利，應全面暫緩 10% 等級直接降價。',
      en: 'None of the 142 positive-margin pairs break even within the 30% realistic volume ceiling. Suspend 10% across-the-board cuts.',
    },
  },
  {
    ratePercent: 15,
    passingCount: 0,
    totalTested: 142,
    avgGrossProfit: -403.0,
    verdict: {
      zh: '0 / 142 組可打平（平均毛利 −403.0 元）',
      en: '0 / 142 break even (avg −NT$403.0)',
    },
    strategy: {
      zh: '深度折扣使毛利斷崖式轉負，促銷成本遠超增量銷售帶來的貢獻，證明應改採「不降價的陳列與分眾推薦」。',
      en: 'Deep discounting causes severe margin collapse; promo cost far outweighs incremental sales, confirming non-price merchandising is superior.',
    },
  },
];

export const CM512_AGE_COHORTS = [
  {
    id: 'under44',
    cohort: { zh: '44 歲以下（5 個年齡組）', en: 'Under 44 (5 Age Brackets)' },
    pattern: { zh: '偏好「同廠商正毛利組合」', en: 'Prefer Same-Vendor Positive-Margin Pairs' },
    cumulativeProfit: 9825,
    recommendation: {
      zh: '以會員 APP 精準推播正毛利同廠商搭配，在不動用折扣的情況下放大連帶購買率。',
      en: 'Deploy targeted mobile APP bundle nudges on positive-margin vendor pairs to grow basket size without discounting.',
    },
  },
  {
    id: 'over45',
    cohort: { zh: '45–54 歲 & 65 歲以上（3 個年齡組）', en: 'Ages 45–54 & 65+ (3 Age Brackets)' },
    pattern: { zh: '高頻組合含「兩項負毛利商品」', en: 'Top Pairs Contain Two Loss-Making SKUs' },
    cumulativeProfit: -14258,
    recommendation: {
      zh: '在 4,933 組中毛利最低（−14,258 元），應導入同用途高毛利替代品推薦，避免持續推廣虧損組合。',
      en: 'Lowest cumulative margin among all 4,933 pairs (−NT$14,258); pivot merchandising to higher-margin functional substitutes.',
    },
  },
];
