import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectCaseStudy } from '../types/portfolio';

interface ProjectVisualCoverProps {
  kind: ProjectCaseStudy['visualKind'];
}

export const ProjectVisualCover: React.FC<ProjectVisualCoverProps> = ({
  kind,
}) => {
  const { lang } = useLanguage();

  if (kind === 'labubu') {
    const drivers = [
      { zh: '社會影響', en: 'Social Influence' },
      { zh: '稀缺性感知', en: 'Perceived Scarcity' },
      { zh: '錯失恐懼 (FOMO)', en: 'FOMO' },
      { zh: '新奇尋求', en: 'Novelty Seeking' },
      { zh: '品牌效應 (社群)', en: 'Brand Community' },
    ];
    return (
      <div className="cofounder-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
            {lang === 'zh'
              ? 'RESEARCH ARCHITECTURE · 假說模型與統計檢定架構'
              : 'RESEARCH ARCHITECTURE · H1–H6 MEDIATION MODEL'}
          </span>
          <span className="cofounder-recessed font-mono-num rounded-md px-2.5 py-1 text-xs font-semibold text-[#5A5755]">
            SPSS EFA · Hayes PROCESS (5,000× Bootstrap)
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-4 md:grid-cols-12">
          <div className="space-y-2 md:col-span-4">
            {drivers.map((d, i) => (
              <div
                key={d.en}
                className="cofounder-recessed flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-[#202020]"
              >
                <span>{lang === 'zh' ? d.zh : d.en}</span>
                <span className="font-mono-num text-[11px] text-[#1A6FD1]">
                  H{i + 1} →
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#1A6FD1]/25 bg-[#1A6FD1]/[0.06] p-5 text-center md:col-span-4">
            <span className="font-mono-num text-[11px] font-bold text-[#1A6FD1]">
              {lang === 'zh' ? '中介變項 (H6)' : 'MEDIATOR (H6)'}
            </span>
            <div className="mt-1 text-base font-bold text-[#202020]">
              {lang === 'zh' ? '購買意圖' : 'Purchase Intention'}
            </div>
            <div className="mt-2 text-xs text-[#5A5755]">
              {lang === 'zh'
                ? 'Target: 300+ 有效樣本（18–35 歲）'
                : 'Target: 300+ valid samples (Ages 18–35)'}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl bg-[#202020] p-5 text-center text-white md:col-span-4">
            <span className="font-mono-num text-[11px] font-bold text-[#96DEFF]">
              {lang === 'zh' ? '依變項 (OUTCOME)' : 'OUTCOME VARIABLE'}
            </span>
            <div className="mt-1 text-base font-bold">
              {lang === 'zh' ? '實際購買行為' : 'Actual Purchase Behavior'}
            </div>
            <div className="mt-2 text-xs text-white/75">
              {lang === 'zh'
                ? 'Pop Mart 營收 30.4 億 RMB / 溢價 60%+'
                : 'RMB 3.04B Series Rev · 60%+ Resale Markup'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'os-systems') {
    const gantt = [
      { id: 'P1', width: 22, color: '#1A6FD1' },
      { id: 'P2', width: 18, color: '#3B3B3F' },
      { id: 'P3', width: 25, color: '#5A5755' },
      { id: 'P4', width: 15, color: '#8C8984' },
      { id: 'P5', width: 20, color: '#202020' },
    ];
    return (
      <div className="cofounder-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
            {lang === 'zh'
              ? 'SYSTEMS LITERACY · CPU 排程演算法與班級分佈'
              : 'SYSTEMS LITERACY · CPU SCHEDULING & CLASS STANDING'}
          </span>
          <span className="font-mono-num rounded-md bg-[#1A6FD1]/10 px-2.5 py-1 text-xs font-bold text-[#1A6FD1]">
            80 pts · Top 5 / 55 (Top 10%)
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="cofounder-recessed rounded-2xl p-4">
            <div className="text-xs font-semibold text-[#202020]">
              {lang === 'zh'
                ? 'P1–P5 CPU 排程甘特圖實作示意（Timeline 0–20）'
                : 'P1–P5 CPU Scheduling Gantt Timeline (0–20 Units)'}
            </div>
            <div className="mt-4 flex h-9 w-full overflow-hidden rounded-lg bg-white ring-1 ring-black/[0.08]">
              {gantt.map((seg) => (
                <div
                  key={seg.id}
                  style={{ width: `${seg.width}%`, backgroundColor: seg.color }}
                  className="font-mono-num flex items-center justify-center text-xs font-bold text-white"
                >
                  {seg.id}
                </div>
              ))}
            </div>
            <div className="font-mono-num mt-1.5 flex justify-between text-[11px] text-[#5A5755]">
              <span>0</span>
              <span>5</span>
              <span>10</span>
              <span>15</span>
              <span>20</span>
            </div>
          </div>

          <div className="cofounder-recessed rounded-2xl p-4">
            <div className="text-xs font-semibold text-[#202020]">
              {lang === 'zh'
                ? '電子系 55 人成績分佈（80 分以上僅 5 人）'
                : 'EE Cohort Score Distribution (n = 55 Students)'}
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-black/[0.05]">
                <span>90+ {lang === 'zh' ? '分區間' : 'pts'}</span>
                <span className="font-mono-num font-bold text-[#5A5755]">
                  3 {lang === 'zh' ? '人' : 'students'}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#1A6FD1]/8 px-3 py-2 ring-1 ring-[#1A6FD1]/25">
                <span className="font-bold text-[#1A6FD1]">
                  80–89 {lang === 'zh' ? '分區間（程政仁：80 分）' : 'pts (Ren: 80 pts)'}
                </span>
                <span className="font-mono-num font-bold text-[#1A6FD1]">
                  2 {lang === 'zh' ? '人（前 10%）' : 'students (Top 10%)'}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-black/[0.05]">
                <span className="text-[#5A5755]">
                  &lt;80 {lang === 'zh' ? '分區間' : 'pts'}
                </span>
                <span className="font-mono-num text-[#5A5755]">
                  50 {lang === 'zh' ? '人' : 'students'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'saltedfish') {
    const metrics = [
      { label: { zh: '粉專短期觸及', en: 'Short-Term Reach' }, val: '1,639', lift: '↑ 100%', pct: 83 },
      { label: { zh: '單篇 DM 瀏覽數', en: 'Single DM Views' }, val: '1,977', lift: '1,076 Reach', pct: 100 },
      { label: { zh: '3 秒影片觀看', en: '3s Video Views' }, val: '94', lift: '↑ 91.8%', pct: 74 },
      { label: { zh: '1 分鐘深度觀看', en: '1m Deep Views' }, val: '5', lift: '↑ 66.7%', pct: 55 },
    ];
    return (
      <div className="cofounder-card p-6 sm:p-7">
        <span className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
          {lang === 'zh'
            ? 'META BUSINESS SUITE · 社群內容成長儀表板'
            : 'META BUSINESS SUITE · SOCIAL GROWTH METRICS'}
        </span>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {metrics.map((m) => (
            <div
              key={m.val + m.lift}
              className="cofounder-recessed rounded-2xl p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#5A5755]">
                  {m.label[lang]}
                </span>
                <span className="font-mono-num rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-[#1A6FD1]">
                  {m.lift}
                </span>
              </div>
              <div className="font-mono-num mt-1 text-xl font-bold text-[#202020]">
                {m.val}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                <div
                  className="h-full rounded-full bg-[#1A6FD1]"
                  style={{ width: `${m.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'starlink') {
    return (
      <div className="cofounder-card p-6 sm:p-7">
        <span className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
          {lang === 'zh'
            ? 'B2B VALUE BRIDGE · 從工程技術到企業決策價值'
            : 'B2B VALUE BRIDGE · ENGINEERING TO EXECUTIVE ROI'}
        </span>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            {
              tag: '01 · TECH ALIGNMENT',
              title: { zh: '工程架構對齊', en: 'Engineering Sync' },
              desc: {
                zh: '5G 傳輸、雲主機、監控、資料庫與 DonNet AI 廣告架構',
                en: '5G, Cloud Host, Monitoring, DB & DonNet AI Ads',
              },
            },
            {
              tag: '02 · PM TRANSLATION',
              title: { zh: '商業語言轉譯', en: 'PM Translation' },
              desc: {
                zh: '轉化為說明會簡報、7 秒電子發票賣點與 SEO 對比表',
                en: 'Reframed into 7s e-Invoice ROI & SEO vs. AI Ads matrix',
              },
            },
            {
              tag: '03 · GTM IMPACT',
              title: { zh: '媒體與展會拓客', en: 'Press & Expo GTM' },
              desc: {
                zh: '獲 4 家媒體報導，征戰台北自動化展與連鎖加盟大展',
                en: '4 press features + 2 national B2B trade shows',
              },
            },
          ].map((col) => (
            <div
              key={col.tag}
              className="cofounder-recessed rounded-2xl p-4"
            >
              <div className="font-mono-num text-[11px] font-bold text-[#1A6FD1]">
                {col.tag}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#202020]">
                {col.title[lang]}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5A5755]">
                {col.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // collateral
  return (
    <div className="cofounder-card p-6 sm:p-7">
      <span className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
        {lang === 'zh'
          ? 'PRODUCT PACKAGING · 文宣資訊架構與定價錨點'
          : 'PRODUCT PACKAGING · COLLATERAL & PRICING ARCHITECTURE'}
      </span>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            title: { zh: '星鏈電子發票', en: 'e-Invoice Solution' },
            metric: '7 sec',
            sub: { zh: '雲端保存・免建置維護', en: 'Cloud Archive · Zero Setup' },
          },
          {
            title: { zh: 'Ada AI 廣告方案', en: 'Ada AI Ads' },
            metric: 'NT$ 40K/mo',
            sub: { zh: '對比 SEO・年付再 95 折', en: 'Promo vs. 50K · 5% Annual Off' },
          },
          {
            title: { zh: 'B2C 商務辦公三階 DM', en: '3-Tier Retail PC DM' },
            metric: '5.8K / 14K / 48.6K',
            sub: { zh: '單篇貼文 1,977 次瀏覽', en: '1,977 Post Views on FB' },
          },
        ].map((card) => (
          <div
            key={card.metric}
            className="cofounder-recessed rounded-2xl p-4"
          >
            <div className="text-xs font-semibold text-[#5A5755]">
              {card.title[lang]}
            </div>
            <div className="font-mono-num mt-1 text-base font-bold text-[#202020]">
              {card.metric}
            </div>
            <div className="mt-1 text-xs text-[#5A5755]">{card.sub[lang]}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
