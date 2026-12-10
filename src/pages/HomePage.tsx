import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderKanban, Mail, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMPACT_METRICS } from '../data/profile';
import { HeroSection } from '../components/HeroSection';

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    document.title =
      lang === 'zh'
        ? '程政仁 Ren Cheng｜科技業 PM × 數據商業策略作品集'
        : 'Ren Cheng｜Tech PM × Data-Driven Business Strategy Portfolio';
  }, [lang]);

  const portalCards = [
    {
      to: '/about',
      badge: '01 · ABOUT',
      Icon: User,
      title: {
        zh: '關於我與個人檔案',
        en: 'About & Profile Dossier',
      },
      desc: {
        zh: '認識我的跨領域背景（中山企管碩 × 電子系作業系統前 10%）、台灣高雄像素地圖、工作經歷與完整證照紀錄。',
        en: 'Explore my MBA + EE background, Kaohsiung pixel map, work history, research direction, and certifications.',
      },
      cta: { zh: '前往關於我', en: 'Open About' },
    },
    {
      to: '/projects',
      badge: '02 · PROJECTS (6)',
      Icon: FolderKanban,
      title: {
        zh: '精選 6 件作品與實戰個案',
        en: '6 Completed Case Studies',
      },
      desc: {
        zh: '包含 CM512 第三名（81 萬筆交易互動模擬器）、星鍊 AIoT 商務拓展、Labubu 消費研究與門市成長實戰。',
        en: 'Includes 3rd-Place CM512 interactive simulator (810K+ rows), STARLINK AIoT GTM, Labubu research, and 3C growth ops.',
      },
      cta: { zh: '瀏覽作品集', en: 'View Projects' },
    },
    {
      to: '/contact',
      badge: '03 · CONTACT',
      Icon: Mail,
      title: {
        zh: '聯絡合作與面試邀約',
        en: 'Contact & Collaborations',
      },
      desc: {
        zh: '公開頁採隱私保護設計，可透過 Email、LinkedIn、Linktree 或站內留言表單快速聯繫。',
        en: 'Privacy-first direct channels via Email, LinkedIn, Linktree, or the built-in contact form.',
      },
      cta: { zh: '聯絡我', en: 'Get in Touch' },
    },
  ];

  return (
    <main>
      <HeroSection />

      {/* Concise Quick Highlights & Page Portal */}
      <section className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 sm:py-20">
        {/* 4 Key Headline Metrics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {IMPACT_METRICS.slice(0, 4).map((metric) => (
            <Link
              key={metric.id}
              to={metric.projectSlug ? `/projects/${metric.projectSlug}` : '/about'}
              className="pixel-card pixel-card-hover group flex flex-col justify-between p-4 sm:p-5"
            >
              <div>
                <div className="font-mono-num text-xl font-bold text-[#1E3445] sm:text-2xl">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-xs font-semibold text-[#2245C5]">
                  {t(metric.label)}
                </div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#5A5755] group-hover:text-[#1E3445]">
                <span>{lang === 'zh' ? '查看詳情' : 'Inspect'}</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        {/* 3 Multi-Page Portal Cards */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-pixel-ui text-[11px] font-bold tracking-wider text-[#2245C5]">
                {lang === 'zh' ? 'NAVIGATE PAGES' : 'NAVIGATE PAGES'}
              </span>
              <h2 className="display-headline mt-1">
                {lang === 'zh' ? (
                  <>
                    分頁快速導覽，
                    <span className="display-headline-muted">
                      依你的需求深入查看履歷、作品或聯繫。
                    </span>
                  </>
                ) : (
                  <>
                    Explore by page,{' '}
                    <span className="display-headline-muted">
                      jump straight to profile, case studies, or contact.
                    </span>
                  </>
                )}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {portalCards.map((card) => {
              const Icon = card.Icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="pixel-card pixel-card-hover group flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-pixel-ui rounded border border-[#1E3445] bg-[#EBF9FF] px-2 py-0.5 text-[10px] font-bold text-[#1E3445]">
                        {card.badge}
                      </span>
                      <Icon className="h-4 w-4 text-[#2245C5]" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#1E3445] group-hover:text-[#2245C5]">
                      {t(card.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5A5755] sm:text-sm">
                      {t(card.desc)}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 border-t border-black/10 pt-3.5 text-xs font-bold text-[#2245C5]">
                    <span>{t(card.cta)}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
