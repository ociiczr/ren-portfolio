import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  GraduationCap,
  MapPin,
  Palette,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, UI_COPY } from '../data/profile';
import { assetUrl } from '../utils/assetPath';
import { PixelWorldMap } from '../components/PixelWorldMap';
import { ExperienceSection } from '../components/ExperienceSection';
import { CredentialsSection } from '../components/CredentialsSection';

type AboutTab = 'all' | 'experience' | 'credentials';

export const AboutPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<AboutTab>('all');

  useEffect(() => {
    document.title =
      lang === 'zh'
        ? '關於我｜程政仁 Ren Cheng'
        : 'About Me｜Ren Cheng Portfolio';
  }, [lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const quickSpecs = [
    {
      label: { zh: '目標發展', en: 'Target Role' },
      value: { zh: '科技業 PM / 數據策略', en: 'Tech PM & Data Strategy' },
    },
    {
      label: { zh: '目前學歷', en: 'Current Degree' },
      value: { zh: '國立中山大學 企管碩一', en: 'NSYSU MBA (Year 1)' },
    },
    {
      label: { zh: '跨域技術', en: 'Systems Rank' },
      value: { zh: '電子系 OS 全班前 10%', en: 'EE Operating Sys Top 10%' },
    },
    {
      label: { zh: '語言能力', en: 'English' },
      value: { zh: 'TOEIC 740 藍色證書', en: 'TOEIC 740 (Blue Cert)' },
    },
    {
      label: { zh: '近期獎項', en: 'Recent Award' },
      value: { zh: 'CM512 資料競賽第三名', en: '3rd Place CM512 Analytics' },
    },
    {
      label: { zh: '核心工具', en: 'Core Stack' },
      value: { zh: 'Python · R · Illustrator · GA', en: 'Python · R · Illustrator · GA' },
    },
  ];

  return (
    <main className="mx-auto max-w-[1100px] px-4 pt-24 pb-24 sm:px-6 sm:pt-28">
      {/* Top Character Dossier Card */}
      <section className="pixel-card p-6 sm:p-9">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: New Headshot & Direct Links */}
          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-md border-2 border-[#1E3445] bg-[#EBF9FF] p-2 shadow-[3px_3px_0px_#1E3445]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded border border-[#1E3445]/20 bg-white">
                <img
                  src={assetUrl('/images/ren-portrait.jpg')}
                  alt={lang === 'zh' ? '程政仁個人大頭照' : 'Portrait of Ren Cheng'}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1 pb-0.5">
                <div>
                  <p className="font-serif-brand text-base font-semibold text-[#1E3445]">
                    {PROFILE.nameZh} · {PROFILE.nameEn}
                  </p>
                  <p className="text-[11px] font-medium text-[#5A5755]">
                    {t(UI_COPY.hero.portraitCaption)}
                  </p>
                </div>
                <span className="font-pixel-ui rounded border border-[#1E3445] bg-white px-2 py-0.5 text-[10px] font-bold text-[#2245C5]">
                  LV.MBA
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-[#5A5755]">
              <div className="cofounder-recessed flex items-center gap-2 rounded-md px-3 py-2 font-medium text-[#1E3445]">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#2245C5]" />
                <span>
                  {lang === 'zh'
                    ? '國立中山大學 企業管理碩士班'
                    : 'National Sun Yat-sen Univ. MBA'}
                </span>
              </div>
              <div className="cofounder-recessed flex items-center gap-2 rounded-md px-3 py-2 font-medium text-[#1E3445]">
                <MapPin className="h-4 w-4 shrink-0 text-[#F24E1E]" />
                <span>{t(PROFILE.location)}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn pixel-btn-light inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn pixel-btn-light inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
              >
                <Palette className="h-3.5 w-3.5 text-[#2245C5]" />
                <span>Linktree</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="pixel-btn pixel-btn-light inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2E7D52]" />
                    <span className="text-[#2E7D52]">{t(UI_COPY.hero.copied)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </aside>

          {/* Right: Complete Profile Specs & Bio */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel-ui rounded border border-[#1E3445] bg-[#EBF9FF] px-2.5 py-1 text-[11px] font-bold text-[#1E3445]">
                PROFILE DOSSIER · {PROFILE.fullNameEn}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-[#1E3445]/25 bg-[#F5F5F2] px-2.5 py-1 text-[11px] font-semibold text-[#2E7D52]">
                <Sparkles className="h-3 w-3" />
                {t(PROFILE.availability)}
              </span>
            </div>

            <h1 className="display-headline mt-4">
              {lang === 'zh' ? (
                <>
                  商管策略 × 科技底層理解，
                  <span className="display-headline-muted">
                    站在工程師與決策者之間把方案落地。
                  </span>
                </>
              ) : (
                <>
                  Business Strategy × Systems Literacy,{' '}
                  <span className="display-headline-muted">
                    translating complexity between engineers and stakeholders.
                  </span>
                </>
              )}
            </h1>

            {/* Character Spec Matrix */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
              {quickSpecs.map((spec) => (
                <div
                  key={spec.label.en}
                  className="cofounder-recessed rounded-md px-3.5 py-2.5"
                >
                  <div className="font-pixel-ui text-[10px] font-bold text-[#5A5755]">
                    {t(spec.label)}
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-[#1E3445]">
                    {t(spec.value)}
                  </div>
                </div>
              ))}
            </div>

            {/* Full 2-Paragraph Narrative Bio */}
            <div className="mt-6 space-y-4 border-t-2 border-[#1E3445]/10 pt-5 text-[15px] leading-[1.8] text-[#5A5755]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{t(paragraph)}</p>
              ))}
            </div>

            {/* Positioning Banner */}
            <div className="mt-6 flex items-start gap-3 rounded-md border-2 border-[#1E3445] bg-[#EBF9FF] p-4">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#2245C5]" />
              <div className="text-xs leading-relaxed text-[#1E3445]">
                <span className="font-bold">
                  {lang === 'zh' ? '為什麼是「商管 × 工程 × 視覺」？' : 'Why Business × Tech × Visuals? '}
                </span>
                {lang === 'zh'
                  ? '從 3C 門市硬體排錯與外籍英文銷售、跨院電子系作業系統前 10%、星鍊 AIoT 說明會與全國展會 B2B 拓客，到中山大學 81 萬筆零售資料競賽第三名——我習慣用工程邏輯拆解問題，並用商業與視覺語言讓團隊對齊目標。'
                  : 'From hardware diagnostics and English retail sales to Top 10% in EE Operating Systems, STARLINK AIoT B2B launches, and 3rd Place in 810K-row retail analytics—I break down technical constraints and align teams around measurable ROI.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pixel World Map Section (Taiwan Marked!) */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="font-pixel-ui text-[11px] font-bold tracking-wider text-[#F24E1E]">
              PIXEL WORLD MAP · TAIWAN
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#1E3445] sm:text-2xl">
              {lang === 'zh' ? '所在地與合作時區（台灣・高雄）' : 'Location & Time Zone (Kaohsiung, Taiwan)'}
            </h2>
          </div>
        </div>
        <PixelWorldMap />
      </section>

      {/* Clean Tab Switcher for Experience & Credentials */}
      <div className="mt-12 flex flex-wrap items-center gap-2 border-b-2 border-[#1E3445]/12 pb-4">
        {[
          { id: 'all' as const, label: { zh: '完整履歷檔案', en: 'Full Dossier' } },
          { id: 'experience' as const, label: { zh: '學經歷與研究方向', en: 'Experience & Research' } },
          { id: 'credentials' as const, label: { zh: '核心技能與證照榮譽', en: 'Skills & Credentials' } },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pixel-btn px-4 py-2 text-xs font-bold ${
                active ? 'pixel-btn-primary' : 'pixel-btn-light'
              }`}
            >
              {t(tab.label)}
            </button>
          );
        })}
      </div>

      {(activeTab === 'all' || activeTab === 'experience') && (
        <div className="-mx-4 sm:-mx-6">
          <ExperienceSection />
        </div>
      )}

      {(activeTab === 'all' || activeTab === 'credentials') && (
        <div className="-mx-4 sm:-mx-6">
          <CredentialsSection />
        </div>
      )}
    </main>
  );
};
