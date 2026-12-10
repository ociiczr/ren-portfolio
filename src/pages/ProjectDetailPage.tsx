import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Lightbulb,
  Share2,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { CM512Analytics } from '../components/CM512Analytics';
import { ProjectVisualCover } from '../components/ProjectVisualCover';
import { Lightbox } from '../components/Lightbox';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const [copiedBulletIdx, setCopiedBulletIdx] = useState<number | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${t(project.shortTitle)}｜${
        lang === 'zh' ? '程政仁作品集' : 'Ren Cheng Portfolio'
      }`;
    }
  }, [project, lang, t]);

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-32 pb-24 text-center sm:px-6">
        <div className="cofounder-card p-10">
          <h1 className="text-2xl font-bold text-[#202020]">
            {lang === 'zh' ? '找不到此作品頁面' : 'Case Study Not Found'}
          </h1>
          <p className="mt-2 text-sm text-[#5A5755]">
            {lang === 'zh'
              ? '該專案連結可能已移動或不存在，請返回作品集總覽。'
              : 'This project route does not exist. Return to the portfolio overview.'}
          </p>
          <Link
            to="/"
            className="btn-cofounder-dark mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === 'zh' ? '返回作品集首頁' : 'Back to Portfolio'}
          </Link>
        </div>
      </main>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  const handleCopyBullet = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBulletIdx(idx);
      setTimeout(() => setCopiedBulletIdx(null), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <main className="mx-auto max-w-[1000px] px-4 pt-24 pb-24 sm:px-6 sm:pt-28">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          className="pixel-btn pixel-btn-light inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {lang === 'zh' ? '返回所有作品' : 'Back to All Works'}
        </Link>

        <button
          type="button"
          onClick={handleShareUrl}
          className="cofounder-card cofounder-card-hover inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#5A5755] hover:text-[#202020]"
        >
          {copiedUrl ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#2E7D52]" />
              <span className="text-[#2E7D52]">
                {lang === 'zh' ? '已複製專案網址' : 'Link Copied'}
              </span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '分享專案連結' : 'Copy Case URL'}</span>
            </>
          )}
        </button>
      </div>

      {/* Case Study Header */}
      <header className="cofounder-card mt-6 p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="cofounder-recessed font-mono-num inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold text-[#202020]">
            Case 0{project.order} · {t(project.type)}
          </span>
          <span className="font-mono-num text-xs font-medium text-[#5A5755]">
            {t(project.period)}
          </span>
          <span className="text-xs text-[#5A5755]">·</span>
          <span className="text-xs font-semibold text-[#1A6FD1]">
            {t(project.organization)}
          </span>
        </div>

        <h1 className="mt-4 text-2xl leading-[1.2] font-semibold tracking-[-0.02em] text-[#202020] sm:text-4xl">
          {t(project.title)}
        </h1>
        <p className="mt-2.5 text-sm font-semibold text-[#5A5755]">
          {lang === 'zh' ? '擔任角色：' : 'Role: '}
          {t(project.role)}
        </p>
        <p className="mt-4 text-base leading-relaxed text-[#5A5755]">
          {t(project.oneLiner)}
        </p>

        {/* Restrained Recessed KPI Strip */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.kpis.map((kpi, idx) => (
            <div
              key={idx}
              className="cofounder-recessed rounded-2xl px-4 py-3.5"
            >
              <div className="font-mono-num text-lg font-bold text-[#202020] sm:text-xl">
                {kpi.value}
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#5A5755]">
                {t(kpi.label)}
              </div>
            </div>
          ))}
        </div>

        {/* Tools & External Links */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.07] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="cofounder-recessed rounded-md px-2.5 py-1 text-xs font-medium text-[#5A5755]"
              >
                {tool}
              </span>
            ))}
          </div>

          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-2.5">
              {project.links.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cofounder-dark inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{t(lnk.label)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Interactive Visualization or Conceptual Diagram */}
      <section className="mt-8">
        {project.visualKind === 'cm512' ? (
          <CM512Analytics />
        ) : (
          <ProjectVisualCover kind={project.visualKind} />
        )}
      </section>

      {/* STAR Editorial Narrative Sections */}
      <div className="mt-8 space-y-8">
        {/* 1. Situation & Task */}
        <section className="cofounder-card p-6 sm:p-9">
          <span className="cofounder-recessed font-mono-num inline-flex rounded-full px-3 py-1 text-[11px] font-semibold text-[#5A5755]">
            Chapter I · Situation & Task
          </span>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#202020] sm:text-2xl">
            {lang === 'zh' ? '專案背景與核心目標' : 'Context, Pain Points & Goals'}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.8] text-[#5A5755]">
            {t(project.situationTask.context)}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="cofounder-recessed rounded-2xl p-5">
              <h3 className="text-xs font-bold tracking-wider text-[#202020] uppercase">
                {lang === 'zh' ? '核心痛點' : 'Key Pain Points'}
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#5A5755]">
                {project.situationTask.painPoints.map((pt, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5A5755]" />
                    <span>{t(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cofounder-recessed rounded-2xl p-5">
              <h3 className="text-xs font-bold tracking-wider text-[#1A6FD1] uppercase">
                {lang === 'zh' ? '專案目標' : 'Objectives'}
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#5A5755]">
                {project.situationTask.objectives.map((obj, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A6FD1]" />
                    <span>{t(obj)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 2. Action */}
        <section className="cofounder-card p-6 sm:p-9">
          <span className="cofounder-recessed font-mono-num inline-flex rounded-full px-3 py-1 text-[11px] font-semibold text-[#5A5755]">
            Chapter II · Action
          </span>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#202020] sm:text-2xl">
            {lang === 'zh' ? '執行策略與關鍵行動' : 'Execution & Key Actions'}
          </h2>

          <div className="mt-6 space-y-4">
            {project.actionSteps.map((step, i) => (
              <div
                key={i}
                className="cofounder-recessed rounded-2xl p-5"
              >
                <h3 className="text-sm font-semibold text-[#202020] sm:text-base">
                  {t(step.title)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A5755]">
                  {t(step.detail)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Result + Resume Bullets */}
        <section className="cofounder-card p-6 sm:p-9">
          <span className="cofounder-recessed font-mono-num inline-flex rounded-full px-3 py-1 text-[11px] font-semibold text-[#5A5755]">
            Chapter III · Result & Impact
          </span>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#202020] sm:text-2xl">
            {lang === 'zh' ? '量化成果與實戰影響力' : 'Quantified Outcomes'}
          </h2>

          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#202020]">
            {project.resultHighlights.map((res, i) => (
              <li
                key={i}
                className="cofounder-recessed flex items-start gap-3 rounded-2xl px-4 py-3.5"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1A6FD1]" />
                <span>{t(res)}</span>
              </li>
            ))}
          </ul>

          {/* Resume Bullet Copy Card */}
          <div className="mt-6 rounded-2xl border border-[#1A6FD1]/20 bg-[#1A6FD1]/[0.05] p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#1A6FD1] uppercase">
              <FileText className="h-4 w-4" />
              <span>
                {lang === 'zh'
                  ? '履歷精煉條列（一鍵複製）'
                  : 'Resume-Ready Bullet Point'}
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {project.resumeBullets.map((bullet, idx) => {
                const text = t(bullet);
                const isCopied = copiedBulletIdx === idx;
                return (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-3 rounded-xl bg-white p-4 shadow-2xs ring-1 ring-black/[0.06] sm:flex-row sm:items-center"
                  >
                    <p className="text-xs leading-relaxed font-medium text-[#202020] sm:text-sm">
                      {text}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopyBullet(text, idx)}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-black/12 bg-[#F5F5F2] px-3.5 py-1.5 text-xs font-semibold text-[#202020] transition-colors hover:border-[#1A6FD1] hover:text-[#1A6FD1]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2E7D52]" />
                          <span className="text-[#2E7D52]">
                            {lang === 'zh' ? '已複製' : 'Copied'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{lang === 'zh' ? '複製' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Reflection */}
        <section className="cofounder-card p-6 sm:p-9">
          <div className="flex items-center gap-2">
            <span className="cofounder-recessed font-mono-num inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#5A5755]">
              <Lightbulb className="h-3.5 w-3.5 text-[#1A6FD1]" />
              Chapter IV · Reflection & Product Thinking
            </span>
          </div>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#202020] sm:text-2xl">
            {lang === 'zh' ? 'PM 思維收穫與優化方向' : 'Key Takeaways & Iteration'}
          </h2>

          <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#5A5755]">
            {project.reflection.takeaways.map((tk, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A6FD1]" />
                <span>{t(tk)}</span>
              </li>
            ))}
          </ul>

          <div className="cofounder-recessed mt-5 rounded-2xl p-4 text-sm leading-relaxed text-[#5A5755]">
            <span className="font-semibold text-[#202020]">
              {lang === 'zh' ? '若重做一次的迭代優化：' : 'Next Iteration: '}
            </span>
            {t(project.reflection.nextOptimization)}
          </div>
        </section>

        {/* 5. Verified Gallery (if present) */}
        {project.gallery.length > 0 && (
          <section className="cofounder-card p-6 sm:p-9">
            <span className="cofounder-recessed font-mono-num inline-flex rounded-full px-3 py-1 text-[11px] font-semibold text-[#5A5755]">
              Appendix · Verified Evidence Gallery
            </span>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#202020] sm:text-2xl">
              {lang === 'zh'
                ? '實證照片與附件（點擊可放大檢視）'
                : 'Verified Photos & Artifacts (Click to Zoom)'}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {project.gallery.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() =>
                    setLightboxImg({
                      src: item.src,
                      alt: t(item.alt),
                      caption: t(item.caption),
                    })
                  }
                  className="cofounder-card cofounder-card-hover group overflow-hidden text-left"
                >
                  <div className="cofounder-recessed relative flex h-72 items-center justify-center overflow-hidden p-3">
                    <img
                      src={item.src}
                      alt={t(item.alt)}
                      className="max-h-full w-auto rounded-xl object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <span className="btn-cofounder-dark absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold">
                      <ZoomIn className="h-3 w-3" />
                      {lang === 'zh' ? '放大' : 'Zoom'}
                    </span>
                  </div>
                  <div className="px-4 py-3 text-xs font-semibold text-[#202020]">
                    {t(item.caption)}
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Prev / Next Case Study Navigation */}
      <nav
        aria-label="Case study pagination"
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.slug}`}
            className="cofounder-card cofounder-card-hover flex items-center gap-3 p-5"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#5A5755]" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-[#5A5755]">
                {lang === 'zh' ? '上一件作品' : 'Previous Case'}
              </div>
              <div className="truncate text-sm font-semibold text-[#202020]">
                {t(prevProject.shortTitle)}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="cofounder-card cofounder-card-hover flex items-center justify-between gap-3 p-5 text-right sm:col-start-2"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold text-[#5A5755]">
                {lang === 'zh' ? '下一件作品' : 'Next Case'}
              </div>
              <div className="truncate text-sm font-semibold text-[#202020]">
                {t(nextProject.shortTitle)}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#5A5755]" />
          </Link>
        )}
      </nav>

      {lightboxImg && (
        <Lightbox
          src={lightboxImg.src}
          alt={lightboxImg.alt}
          caption={lightboxImg.caption}
          onClose={() => setLightboxImg(null)}
        />
      )}
    </main>
  );
};
