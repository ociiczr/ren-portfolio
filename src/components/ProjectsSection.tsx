import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_DOMAIN_FILTERS, PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/profile';
import { ProjectCaseStudy, ProjectDomain } from '../types/portfolio';
import { assetUrl } from '../utils/assetPath';

const CardVisualPreview: React.FC<{
  project: ProjectCaseStudy;
  lang: 'zh' | 'en';
}> = ({ project, lang }) => {
  if (project.slug === 'starlink-aiot-b2b') {
    return (
      <div className="cofounder-recessed relative h-48 overflow-hidden rounded-[14px] sm:h-52">
        <img
          src={assetUrl('/images/starlink-automation-expo.jpg')}
          alt={
            lang === 'zh'
              ? '2024 台北國際自動化工業大展現場'
              : '2024 Taipei Industrial Automation Expo'
          }
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1D1D1F]/70 via-[#1D1D1F]/20 to-transparent px-4 py-3">
          <span className="font-mono-num inline-flex items-center rounded-full border border-white/25 bg-white/18 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
            {lang === 'zh'
              ? '4 家媒體報導 · 2 大全國展會'
              : '4 Media Features · 2 National Expos'}
          </span>
        </div>
      </div>
    );
  }

  if (project.slug === 'labubu-consumer-psychology') {
    return (
      <div className="cofounder-recessed flex h-48 flex-col justify-between overflow-hidden rounded-[14px] p-4 sm:h-52">
        <div className="flex items-center justify-between text-[11px] font-medium text-[#5A5755]">
          <span className="font-mono-num uppercase">SEM Mediation · H1–H6</span>
          <span className="font-mono-num rounded-md bg-white px-2 py-0.5 text-[#202020] shadow-2xs">
            5,000× Bootstrap
          </span>
        </div>
        <div className="grid grid-cols-3 items-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
          <div className="space-y-1.5">
            <div className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-semibold text-[#202020] ring-1 ring-black/[0.06]">
              {lang === 'zh' ? '稀缺感知 / FOMO' : 'Scarcity / FOMO'}
            </div>
            <div className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-semibold text-[#202020] ring-1 ring-black/[0.06]">
              {lang === 'zh' ? '品牌社群效應' : 'Brand Community'}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl bg-white p-2.5 text-center ring-1 ring-[#1A6FD1]/25">
            <span className="font-mono-num text-[10px] font-semibold text-[#1A6FD1]">
              H6
            </span>
            <span className="text-[11px] font-bold text-[#202020]">
              {lang === 'zh' ? '購買意圖' : 'Intention'}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#202020] p-2.5 text-center text-white">
            <span className="font-mono-num text-[11px] font-bold">
              RMB 3.04B
            </span>
            <span className="text-[10px] text-white/75">
              {lang === 'zh' ? '溢價 60%+' : '60%+ Resale'}
            </span>
          </div>
        </div>
        <div className="font-mono-num text-[10px] text-[#5A5755]">
          SPSS · EFA (KMO &gt; 0.60) · Hayes PROCESS Model 4
        </div>
      </div>
    );
  }

  if (project.slug === 'saltedfish-3c-ops-growth') {
    const bars = [26, 42, 55, 74, 100];
    return (
      <div className="cofounder-recessed flex h-48 flex-col justify-between overflow-hidden rounded-[14px] p-4 sm:h-52">
        <div className="flex items-center justify-between text-[11px] text-[#5A5755]">
          <span className="font-mono-num uppercase">Meta Business Suite</span>
          <span className="font-mono-num rounded-md bg-white px-2 py-0.5 font-semibold text-[#1A6FD1] shadow-2xs">
            Reach ↑100%
          </span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="font-mono-num text-2xl font-bold text-[#202020]">
              1,977
            </div>
            <div className="text-[11px] text-[#5A5755]">
              {lang === 'zh' ? '單篇自製 DM 瀏覽次數' : 'Single DM Post Views'}
            </div>
          </div>
          <div className="flex h-20 items-end gap-1.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`w-4 rounded-t-md ${
                  i === bars.length - 1 ? 'bg-[#1A6FD1]' : 'bg-[#202020]/20'
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="font-mono-num text-[10px] text-[#5A5755]">
          1,639 Reach · 94 3s-Views (↑91.8%) · English B2C Closing
        </div>
      </div>
    );
  }

  if (project.slug === 'b2b-visual-collateral') {
    return (
      <div className="cofounder-recessed flex h-48 flex-col justify-between overflow-hidden rounded-[14px] p-4 sm:h-52">
        <div className="flex items-center justify-between text-[11px] text-[#5A5755]">
          <span className="font-mono-num uppercase">Adobe Illustrator · Packaging</span>
          <span className="font-mono-num rounded-md bg-white px-2 py-0.5 font-semibold text-[#202020] shadow-2xs">
            B2B + B2C
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          {[
            { tag: '7 sec', title: { zh: '電子發票', en: 'e-Invoice' } },
            { tag: '400g', title: { zh: '雲端主機', en: 'Cloud Host' } },
            { tag: '3-Tier', title: { zh: '分級 DM', en: 'Tiered DM' } },
          ].map((item) => (
            <div
              key={item.tag}
              className="rounded-xl bg-white p-3 shadow-2xs ring-1 ring-black/[0.06]"
            >
              <div className="font-mono-num text-xs font-bold text-[#1A6FD1]">
                {item.tag}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-[#202020]">
                {item.title[lang]}
              </div>
            </div>
          ))}
        </div>
        <div className="font-mono-num text-[10px] text-[#5A5755]">
          Trifold Catalog · Ada AI Ads Matrix · 5.8K / 14K / 48.6K Tiers
        </div>
      </div>
    );
  }

  // nkust-operating-systems
  const gantt = [
    { id: 'P1', w: 22, bg: '#1A6FD1' },
    { id: 'P2', w: 18, bg: '#3B3B3F' },
    { id: 'P3', w: 25, bg: '#5A5755' },
    { id: 'P4', w: 15, bg: '#8C8984' },
    { id: 'P5', w: 20, bg: '#202020' },
  ];
  return (
    <div className="cofounder-recessed flex h-48 flex-col justify-between overflow-hidden rounded-[14px] p-4 sm:h-52">
      <div className="flex items-center justify-between text-[11px] text-[#5A5755]">
        <span className="font-mono-num uppercase">EE Core · C & CPU Scheduling</span>
        <span className="font-mono-num rounded-md bg-white px-2 py-0.5 font-semibold text-[#1A6FD1] shadow-2xs">
          Top 5 / 55
        </span>
      </div>
      <div className="space-y-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
        <div className="flex h-8 w-full overflow-hidden rounded-lg bg-white ring-1 ring-black/[0.08]">
          {gantt.map((g) => (
            <div
              key={g.id}
              style={{ width: `${g.w}%`, backgroundColor: g.bg }}
              className="font-mono-num flex items-center justify-center text-[11px] font-semibold text-white"
            >
              {g.id}
            </div>
          ))}
        </div>
        <div className="font-mono-num flex justify-between text-[10px] text-[#5A5755]">
          <span>t = 0</span>
          <span>10</span>
          <span>20</span>
        </div>
      </div>
      <div className="font-mono-num text-[10px] text-[#5A5755]">
        Score 80 (Top 10% in EE) · Concurrent Business Avg 88.4–92.6
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectDomain>('all');

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: PROJECTS.length };
    for (const f of PROJECT_DOMAIN_FILTERS) {
      if (f.id !== 'all') {
        map[f.id] = PROJECTS.filter((p) =>
          p.domains.includes(f.id as ProjectDomain),
        ).length;
      }
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.domains.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 mx-auto max-w-[1100px] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="max-w-2xl">
        <p className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
          {t(UI_COPY.sections.projectsEyebrow)}
        </p>
        <h2 className="display-headline mt-2">
          {lang === 'zh' ? (
            <>
              精選作品集，
              <span className="display-headline-muted">
                6 件已完成實戰個案（含互動數據實驗室）。
              </span>
            </>
          ) : (
            <>
              Selected case studies,{' '}
              <span className="display-headline-muted">
                6 completed works with interactive proof.
              </span>
            </>
          )}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5A5755] sm:text-base">
          {t(UI_COPY.sections.projectsSubtitle)}
        </p>
      </div>

      {/* Restrained Cofounder Filter Pills */}
      <div
        role="tablist"
        aria-label={lang === 'zh' ? '依領域篩選作品' : 'Filter projects by domain'}
        className="mt-8 flex flex-wrap gap-2"
      >
        {PROJECT_DOMAIN_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`pixel-btn inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold ${
                isActive ? 'pixel-btn-primary' : 'pixel-btn-light'
              }`}
            >
              <span>{t(filter.label)}</span>
              <span
                className={`font-mono-num rounded-full px-1.5 py-0.2 text-[10px] ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-[#EFEFEA] text-[#5A5755]'
                }`}
              >
                {counts[filter.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Flagship Card + Visual Bento Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => {
          const isFeaturedFlagship =
            activeFilter === 'all' &&
            index === 0 &&
            project.slug === 'cm512-retail-analytics';

          if (isFeaturedFlagship) {
            return (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="cofounder-card cofounder-card-hover group grid grid-cols-1 gap-6 p-6 sm:p-8 lg:col-span-2 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num text-[11px] font-semibold tracking-wider text-[#5A5755] uppercase">
                        {t(project.type)} · {t(project.period)}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#1A6FD1]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1A6FD1]">
                        <BarChart3 className="h-3 w-3" />
                        {lang === 'zh'
                          ? '互動數據實驗室'
                          : 'Interactive Data Lab'}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl leading-snug font-semibold tracking-tight text-[#202020] transition-colors group-hover:text-[#1A6FD1] sm:text-2xl">
                      {t(project.title)}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#5A5755]">
                      {t(project.organization)} · {t(project.role)}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#5A5755]">
                      {t(project.oneLiner)}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {project.kpis.slice(0, 2).map((kpi, kIdx) => (
                        <div
                          key={kIdx}
                          className="cofounder-recessed rounded-xl px-3.5 py-2.5"
                        >
                          <div className="font-mono-num text-base font-bold text-[#202020]">
                            {kpi.value}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#5A5755]">
                            {t(kpi.label)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
                    <span className="font-mono-num text-[11px] text-[#5A5755]">
                      {project.tools.slice(0, 3).join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A6FD1]">
                      {lang === 'zh' ? '查看個案研究' : 'View Case Study'}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                {/* Flagship Real Photo Showcase */}
                <div className="lg:col-span-6">
                  <div className="cofounder-recessed relative aspect-[16/10] overflow-hidden rounded-[14px]">
                    <img
                      src={assetUrl('/images/cm512-team-award.jpg')}
                      alt={
                        lang === 'zh'
                          ? 'CM512 第五組期中競賽第三名頒獎合照'
                          : 'CM512 Team 5 3rd Place Award Ceremony'
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#1D1D1F]/72 via-[#1D1D1F]/22 to-transparent px-4 py-3 text-white">
                      <span className="text-xs font-semibold">
                        🏆 {lang === 'zh' ? '第三名實證照片與獎狀' : '3rd Place Award & Photos'}
                      </span>
                      <span className="font-mono-num text-[11px] text-white/85">
                        1/142 Break-Even Audit
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="cofounder-card cofounder-card-hover group flex flex-col justify-between p-5 sm:p-6"
            >
              <div>
                <CardVisualPreview project={project} lang={lang} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[11px] font-semibold tracking-wider text-[#5A5755] uppercase">
                    {t(project.type)} · {t(project.period)}
                  </span>
                  {project.slug === 'cm512-retail-analytics' && (
                    <span className="rounded-full bg-[#1A6FD1]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1A6FD1]">
                      {lang === 'zh' ? '互動儀表板' : 'Data Lab'}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg leading-snug font-semibold tracking-tight text-[#202020] transition-colors group-hover:text-[#1A6FD1]">
                  {t(project.title)}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5A5755]">
                  {t(project.oneLiner)}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {project.kpis.slice(0, 2).map((kpi, kIdx) => (
                    <div
                      key={kIdx}
                      className="cofounder-recessed rounded-xl px-3 py-2"
                    >
                      <div className="font-mono-num text-sm font-bold text-[#202020]">
                        {kpi.value}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-[#5A5755]">
                        {t(kpi.label)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-3.5">
                <span className="font-mono-num truncate text-[11px] text-[#5A5755]">
                  {project.tools.slice(0, 3).join(' · ')}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#1A6FD1]">
                  {lang === 'zh' ? '查看詳情' : 'Explore'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
