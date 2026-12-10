import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Calculator,
  CheckCircle2,
  Grid2x2,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CM512_AGE_COHORTS,
  CM512_DISCOUNT_SCENARIOS,
  CM512_FUNNEL,
  CM512_PARADOX,
  CM512_QUADRANTS,
  QuadrantItem,
} from '../data/cm512Data';

type AnalyticsTab = 'quadrant' | 'breakeven' | 'paradox' | 'cohorts';

const QUADRANT_STYLE: Record<
  QuadrantItem['tone'],
  {
    bg: string;
    border: string;
    badge: string;
    activeRing: string;
  }
> = {
  emerald: {
    bg: 'bg-[#2E7D52]/[0.05] hover:bg-[#2E7D52]/[0.09]',
    border: 'border-[#2E7D52]/25',
    badge: 'bg-[#2E7D52] text-white',
    activeRing: 'ring-2 ring-[#2E7D52] border-[#2E7D52]',
  },
  rose: {
    bg: 'bg-[#B33A4A]/[0.05] hover:bg-[#B33A4A]/[0.09]',
    border: 'border-[#B33A4A]/25',
    badge: 'bg-[#B33A4A] text-white',
    activeRing: 'ring-2 ring-[#B33A4A] border-[#B33A4A]',
  },
  cobalt: {
    bg: 'bg-[#1A6FD1]/[0.05] hover:bg-[#1A6FD1]/[0.09]',
    border: 'border-[#1A6FD1]/25',
    badge: 'bg-[#1A6FD1] text-white',
    activeRing: 'ring-2 ring-[#1A6FD1] border-[#1A6FD1]',
  },
  neutral: {
    bg: 'bg-[#F0F0EC] hover:bg-[#E7E7E2]',
    border: 'border-black/12',
    badge: 'bg-[#5A5755] text-white',
    activeRing: 'ring-2 ring-[#202020] border-[#202020]',
  },
};

export const CM512Analytics: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('quadrant');
  const [selectedQuadrantId, setSelectedQuadrantId] =
    useState<QuadrantItem['id']>('star');
  const [selectedDiscountIdx, setSelectedDiscountIdx] = useState<number>(0);

  const [marginPct, setMarginPct] = useState<number>(21.8);
  const [discountPct, setDiscountPct] = useState<number>(5.0);

  const selectedQuadrant = useMemo(
    () =>
      CM512_QUADRANTS.find((q) => q.id === selectedQuadrantId) ??
      CM512_QUADRANTS[0],
    [selectedQuadrantId],
  );

  const simResult = useMemo(() => {
    const m = marginPct / 100;
    const d = discountPct / 100;
    const postMarginRate = (m - d) / (1 - d);

    if (d >= m) {
      return {
        feasible: false,
        impossible: true,
        requiredGrowthPct: null as number | null,
        postMarginRatePct: postMarginRate * 100,
      };
    }

    const g = (d / (m - d)) * 100;
    return {
      feasible: g <= 30,
      impossible: false,
      requiredGrowthPct: g,
      postMarginRatePct: postMarginRate * 100,
    };
  }, [marginPct, discountPct]);

  const tabs: {
    id: AnalyticsTab;
    label: { zh: string; en: string };
    Icon: React.FC<{ className?: string }>;
  }[] = [
    {
      id: 'quadrant',
      label: { zh: 'Lift × 毛利率四象限', en: 'Lift × Margin Matrix' },
      Icon: Grid2x2,
    },
    {
      id: 'breakeven',
      label: { zh: '折扣損益平衡模擬器', en: 'Break-Even Simulator' },
      Icon: Calculator,
    },
    {
      id: 'paradox',
      label: { zh: '熱銷 vs. 毛利悖論', en: 'Revenue vs. Margin Paradox' },
      Icon: BarChart3,
    },
    {
      id: 'cohorts',
      label: { zh: '年齡分眾與實驗設計', en: 'Age Cohorts & A/B Plan' },
      Icon: Users,
    },
  ];

  const matrixGridOrder: QuadrantItem['id'][] = [
    'opportunity',
    'star',
    'deprioritize',
    'trap',
  ];

  return (
    <div className="cofounder-card overflow-hidden">
      {/* Header + 810K Funnel Strip */}
      <div className="border-b border-black/[0.07] bg-[#F5F5F2]/70 p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
              {lang === 'zh'
                ? 'INTERACTIVE DATA LAB · 81 萬筆零售交易實證'
                : 'INTERACTIVE DATA LAB · 810K+ RETAIL TRANSACTIONS'}
            </span>
            <h2 className="mt-1 text-lg font-semibold text-[#202020] sm:text-xl">
              {lang === 'zh'
                ? 'CM512 商業洞察互動儀表板'
                : 'CM512 Interactive Decision Intelligence Suite'}
            </h2>
          </div>
          <span className="cofounder-recessed rounded-full px-3 py-1 text-xs font-medium text-[#5A5755]">
            {lang === 'zh'
              ? '資料期間：2000/11 – 2001/02（4 個月跨期驗證）'
              : 'Window: Nov 2000 – Feb 2001 (4-Month Audit)'}
          </span>
        </div>

        {/* Data Funnel */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {CM512_FUNNEL.map((step, idx) => (
            <div
              key={step.id}
              className="rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 shadow-2xs"
            >
              <span className="font-mono-num text-[10px] font-semibold text-[#5A5755]">
                STEP 0{idx + 1}
              </span>
              <div className="font-mono-num mt-0.5 text-base font-bold text-[#202020] sm:text-lg">
                {step.value}
              </div>
              <div className="text-xs font-semibold text-[#1A6FD1]">
                {t(step.label)}
              </div>
              <div className="mt-0.5 text-[11px] leading-snug text-[#5A5755]">
                {t(step.sublabel)}
              </div>
            </div>
          ))}
        </div>

        {/* Module Switch Tabs */}
        <div
          role="tablist"
          aria-label="CM512 Analytics Modules"
          className="mt-5 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const Icon = tab.Icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#202020] bg-[#202020] text-white'
                    : 'border-black/[0.09] bg-white text-[#5A5755] hover:border-black/20 hover:text-[#202020]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t(tab.label)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Body */}
      <div className="p-6 sm:p-7">
        {/* TAB 1: 2x2 QUADRANT EXPLORER */}
        {activeTab === 'quadrant' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 text-xs text-[#5A5755]">
                {lang === 'zh'
                  ? '點擊任一象限查看商品組合診斷與 PM 策略（共 264 組高頻組合）'
                  : 'Click any quadrant to inspect diagnostics & PM action (n = 264 high-frequency pairs)'}
              </div>

              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-3 text-center text-[11px] font-semibold text-[#5A5755]">
                  <div>
                    {lang === 'zh' ? '← 弱關聯（Lift 後 75%）' : '← Weak Lift (Bottom 75%)'}
                  </div>
                  <div className="text-[#1A6FD1]">
                    {lang === 'zh' ? '強關聯（Lift 前 25%）→' : 'Strong Lift (Top 25%) →'}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {matrixGridOrder.map((qId) => {
                    const q = CM512_QUADRANTS.find((item) => item.id === qId)!;
                    const style = QUADRANT_STYLE[q.tone];
                    const isSelected = q.id === selectedQuadrant.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setSelectedQuadrantId(q.id)}
                        className={`rounded-2xl border p-4 text-left transition-all ${style.bg} ${style.border} ${
                          isSelected ? style.activeRing : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono-num rounded-md px-2 py-0.5 text-xs font-bold ${style.badge}`}
                          >
                            {q.count} {lang === 'zh' ? '組' : 'pairs'}
                          </span>
                          <span className="font-mono-num text-xs font-semibold text-[#5A5755]">
                            {q.sharePercent}%
                          </span>
                        </div>
                        <div className="mt-2.5 text-sm font-semibold text-[#202020]">
                          {t(q.title)}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-[#5A5755]">
                          {t(q.axes)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="cofounder-recessed flex flex-col justify-between rounded-2xl p-5 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-semibold text-[#1A6FD1]">
                    {t(selectedQuadrant.axes)}
                  </span>
                  <span className="font-mono-num rounded-md bg-white px-2 py-0.5 text-xs font-bold text-[#202020] ring-1 ring-black/[0.06]">
                    {selectedQuadrant.count} / 264 ({selectedQuadrant.sharePercent}%)
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-semibold text-[#202020]">
                  {t(selectedQuadrant.title)}
                </h3>

                <div className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-black/[0.05]">
                    <div className="text-[11px] font-bold tracking-wider text-[#5A5755] uppercase">
                      {lang === 'zh' ? '數據診斷' : 'Diagnostic Finding'}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#202020]">
                      {t(selectedQuadrant.diagnosis)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-black/[0.05]">
                    <div className="text-[11px] font-bold tracking-wider text-[#1A6FD1] uppercase">
                      {lang === 'zh' ? 'PM 策略建議' : 'PM Action Playbook'}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#202020]">
                      {t(selectedQuadrant.pmAction)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-black/[0.07] pt-3 text-xs font-semibold text-[#5A5755]">
                {t(selectedQuadrant.stabilityNote)}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BREAK-EVEN DISCOUNT SIMULATOR */}
        {activeTab === 'breakeven' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="text-sm font-semibold text-[#202020]">
                {lang === 'zh'
                  ? '實測結果：142 組正毛利組合在三種折扣情境下之表現'
                  : 'Empirical Audit: 142 Positive-Margin Pairs Across Discount Tiers'}
              </h3>
              <p className="mt-1 text-xs text-[#5A5755]">
                {lang === 'zh'
                  ? '條件：共購 ≥ 50 次且原始毛利 > 0（n=142），設定可達成銷量成長上限為 +30%。'
                  : 'Scope: Co-buys ≥ 50 & positive baseline profit (n=142), capped at a +30% realistic volume lift ceiling.'}
              </p>

              <div className="mt-4 space-y-2.5">
                {CM512_DISCOUNT_SCENARIOS.map((sc, idx) => {
                  const selected = selectedDiscountIdx === idx;
                  const isPositive = sc.avgGrossProfit > 0;
                  return (
                    <button
                      key={sc.ratePercent}
                      type="button"
                      onClick={() => {
                        setSelectedDiscountIdx(idx);
                        setDiscountPct(sc.ratePercent);
                      }}
                      className={`w-full rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? 'border-[#1A6FD1] bg-[#1A6FD1]/[0.05] ring-1 ring-[#1A6FD1]'
                          : 'border-black/[0.08] bg-white hover:border-black/20'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-num rounded-lg bg-[#202020] px-2.5 py-1 text-xs font-bold text-white">
                            -{sc.ratePercent}%
                          </span>
                          <span className="text-sm font-semibold text-[#202020]">
                            {t(sc.verdict)}
                          </span>
                        </div>

                        <span
                          className={`font-mono-num text-xs font-bold ${
                            isPositive ? 'text-[#2E7D52]' : 'text-[#B33A4A]'
                          }`}
                        >
                          {lang === 'zh' ? '平均毛利 ' : 'Avg Profit '}
                          {isPositive ? '+' : '−'}
                          {Math.abs(sc.avgGrossProfit).toFixed(1)}{' '}
                          {lang === 'zh' ? '元' : 'TWD'}
                        </span>
                      </div>

                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F0F0EC]">
                        <div
                          className={`h-full rounded-full ${
                            isPositive ? 'bg-[#2E7D52]' : 'bg-[#B33A4A]'
                          }`}
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(4, (Math.abs(sc.avgGrossProfit) / 420) * 100),
                            )}%`,
                          }}
                        />
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-[#5A5755]">
                        {t(sc.strategy)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="cofounder-recessed rounded-2xl p-5 lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#202020]">
                  {lang === 'zh'
                    ? '互動公式推演：損益平衡所需銷量成長率 g*'
                    : 'Interactive Break-Even Calculator (g*)'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setMarginPct(21.8);
                    setDiscountPct(5.0);
                  }}
                  className="rounded-full border border-black/12 bg-white px-3 py-1 text-[11px] font-semibold text-[#202020] hover:border-[#1A6FD1]"
                >
                  {lang === 'zh' ? '套用唯一達標案例' : 'Load Sole Passing Pair'}
                </button>
              </div>

              <div className="font-mono-num mt-2 rounded-xl bg-white px-3 py-2 text-xs text-[#5A5755] ring-1 ring-black/[0.06]">
                g* = d / (m − d) &nbsp;|&nbsp;{' '}
                {lang === 'zh'
                  ? '門檻：g* ≤ 30% 才具促銷可行性'
                  : 'Threshold: g* ≤ 30% feasible'}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="slider-margin" className="text-[#202020]">
                      {lang === 'zh' ? '原始毛利率 (m)' : 'Baseline Gross Margin (m)'}
                    </label>
                    <span className="font-mono-num text-[#1A6FD1]">
                      {marginPct.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="slider-margin"
                    type="range"
                    min={5}
                    max={45}
                    step={0.1}
                    value={marginPct}
                    onChange={(e) => setMarginPct(parseFloat(e.target.value))}
                    className="mt-1.5 w-full accent-[#1A6FD1]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="slider-discount" className="text-[#202020]">
                      {lang === 'zh' ? '促銷折扣率 (d)' : 'Promo Discount Rate (d)'}
                    </label>
                    <span className="font-mono-num text-[#B33A4A]">
                      {discountPct.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="slider-discount"
                    type="range"
                    min={1}
                    max={25}
                    step={0.5}
                    value={discountPct}
                    onChange={(e) => setDiscountPct(parseFloat(e.target.value))}
                    className="mt-1.5 w-full accent-[#B33A4A]"
                  />
                </div>
              </div>

              <div
                className={`mt-5 rounded-2xl border p-4 ${
                  simResult.impossible || !simResult.feasible
                    ? 'border-[#B33A4A]/30 bg-[#B33A4A]/[0.07]'
                    : 'border-[#2E7D52]/30 bg-[#2E7D52]/[0.07]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-[#5A5755] uppercase">
                      {lang === 'zh'
                        ? '維持原毛利所需銷量成長'
                        : 'Required Volume Lift'}
                    </div>
                    <div
                      className={`font-mono-num mt-1 text-2xl font-extrabold ${
                        simResult.impossible || !simResult.feasible
                          ? 'text-[#B33A4A]'
                          : 'text-[#2E7D52]'
                      }`}
                    >
                      {simResult.impossible
                        ? lang === 'zh'
                          ? '無法打平（負毛利）'
                          : 'Impossible (Margin ≤ 0)'
                        : `+${simResult.requiredGrowthPct?.toFixed(1)}%`}
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                      simResult.impossible || !simResult.feasible
                        ? 'bg-[#B33A4A] text-white'
                        : 'bg-[#2E7D52] text-white'
                    }`}
                  >
                    {simResult.impossible || !simResult.feasible ? (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {lang === 'zh' ? '超過 30% 上限' : 'Fails ≤30% Cap'}
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {lang === 'zh' ? '符合測試門檻' : 'Viable Pilot'}
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#5A5755]">
                  {simResult.impossible
                    ? lang === 'zh'
                      ? `折扣 ${discountPct.toFixed(1)}% 已大於或等於原始毛利率 ${marginPct.toFixed(1)}%，每多賣一組都在擴大虧損。`
                      : `Discount (${discountPct.toFixed(1)}%) meets or exceeds baseline margin (${marginPct.toFixed(1)}%), making every extra sale unprofitable.`
                    : lang === 'zh'
                      ? `折後新毛利率為 ${simResult.postMarginRatePct.toFixed(1)}%；須達成 +${simResult.requiredGrowthPct?.toFixed(1)}% 銷量成長才能打平（對照 30% 實務上限）。`
                      : `Post-promo margin drops to ${simResult.postMarginRatePct.toFixed(1)}%; volume must surge +${simResult.requiredGrowthPct?.toFixed(1)}% vs. the 30% operational cap.`}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REVENUE VS MARGIN PARADOX */}
        {activeTab === 'paradox' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#B33A4A]/25 bg-[#B33A4A]/[0.05] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#B33A4A]">
                    {t(CM512_PARADOX.topRevenueBundle.label)}
                  </span>
                  <TrendingDown className="h-4 w-4 text-[#B33A4A]" />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white p-3 ring-1 ring-black/[0.05]">
                    <div className="text-[11px] text-[#5A5755]">
                      {lang === 'zh' ? '總營收' : 'Total Revenue'}
                    </div>
                    <div className="font-mono-num text-lg font-bold text-[#202020]">
                      NT$ {CM512_PARADOX.topRevenueBundle.revenue.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-3 ring-1 ring-[#B33A4A]/30">
                    <div className="text-[11px] text-[#5A5755]">
                      {lang === 'zh' ? '實際毛利' : 'Gross Profit'}
                    </div>
                    <div className="font-mono-num text-lg font-bold text-[#B33A4A]">
                      −NT${' '}
                      {Math.abs(
                        CM512_PARADOX.topRevenueBundle.grossProfit,
                      ).toLocaleString()}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#5A5755]">
                  {t(CM512_PARADOX.topRevenueBundle.note)}
                </p>
              </div>

              <div className="rounded-2xl border border-[#2E7D52]/25 bg-[#2E7D52]/[0.05] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2E7D52]">
                    {t(CM512_PARADOX.topMarginBundle.label)}
                  </span>
                  <TrendingUp className="h-4 w-4 text-[#2E7D52]" />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white p-3 ring-1 ring-black/[0.05]">
                    <div className="text-[11px] text-[#5A5755]">
                      {lang === 'zh' ? '總營收' : 'Total Revenue'}
                    </div>
                    <div className="font-mono-num text-lg font-bold text-[#202020]">
                      NT$ {CM512_PARADOX.topMarginBundle.revenue.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-3 ring-1 ring-[#2E7D52]/30">
                    <div className="text-[11px] text-[#5A5755]">
                      {lang === 'zh' ? '實際毛利' : 'Gross Profit'}
                    </div>
                    <div className="font-mono-num text-lg font-bold text-[#2E7D52]">
                      +NT$ {CM512_PARADOX.topMarginBundle.grossProfit.toLocaleString()}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#5A5755]">
                  {t(CM512_PARADOX.topMarginBundle.note)}
                </p>
              </div>
            </div>

            <div className="cofounder-recessed rounded-2xl p-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-num rounded-md bg-[#B33A4A] px-2.5 py-1 text-xs font-bold text-white">
                  6 / 10 Top SKUs Negative
                </span>
                <span className="font-mono-num rounded-md bg-[#202020] px-2.5 py-1 text-xs font-bold text-white">
                  7 / 20 Top Revenue Pairs Negative
                </span>
                <span className="font-mono-num rounded-md bg-[#1A6FD1]/12 px-2.5 py-1 text-xs font-bold text-[#1A6FD1]">
                  #1 SKU Margin: −53.1%
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5A5755]">
                {t(CM512_PARADOX.singleSkuFinding)}
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: AGE COHORTS & A/B TEST */}
        {activeTab === 'cohorts' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {CM512_AGE_COHORTS.map((c) => {
                const pos = c.cumulativeProfit > 0;
                return (
                  <div
                    key={c.id}
                    className={`rounded-2xl border p-5 ${
                      pos
                        ? 'border-[#2E7D52]/25 bg-[#2E7D52]/[0.05]'
                        : 'border-[#B33A4A]/25 bg-[#B33A4A]/[0.05]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-semibold text-[#202020]">
                          {t(c.cohort)}
                        </div>
                        <div className="mt-0.5 text-xs font-medium text-[#5A5755]">
                          {t(c.pattern)}
                        </div>
                      </div>
                      <span
                        className={`font-mono-num rounded-lg px-2.5 py-1 text-sm font-bold ${
                          pos
                            ? 'bg-[#2E7D52] text-white'
                            : 'bg-[#B33A4A] text-white'
                        }`}
                      >
                        {pos ? '+' : '−'}NT${' '}
                        {Math.abs(c.cumulativeProfit).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#5A5755]">
                      {t(c.recommendation)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="cofounder-recessed rounded-2xl p-5">
              <div className="text-xs font-bold tracking-wider text-[#1A6FD1] uppercase">
                {lang === 'zh'
                  ? 'A/B 對照實驗落地機制（4 步驟閉環）'
                  : 'Controlled Store A/B Rollout Blueprint'}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-4">
                {[
                  {
                    step: '01',
                    zh: '挑選測試組合：從 25 組強關聯高毛利候選中選品',
                    en: 'Select pairs from the 25 priority high-margin pool',
                  },
                  {
                    step: '02',
                    zh: '門市對照設計：相鄰陳列＋會員推播（設對照門市）',
                    en: 'Pilot stores (adjacent display + APP) vs. control group',
                  },
                  {
                    step: '03',
                    zh: '追蹤 4 大指標：連帶購買率、增量毛利、銷量與客群反應',
                    en: 'Track attach rate, incremental margin, volume & response',
                  },
                  {
                    step: '04',
                    zh: '擴張閘門：淨增量毛利為正且穩定後再全面推行',
                    en: 'Scale storewide only when net incremental profit holds',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl bg-white p-3.5 ring-1 ring-black/[0.06]"
                  >
                    <span className="font-mono-num text-xs font-bold text-[#1A6FD1]">
                      PHASE {item.step}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#202020]">
                      {lang === 'zh' ? item.zh : item.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
