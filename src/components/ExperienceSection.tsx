import React from 'react';
import { BookOpen, Briefcase, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  EDUCATIONS,
  EXPERIENCES,
  RESEARCH_INTERESTS,
  UI_COPY,
} from '../data/profile';

export const ExperienceSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="experience"
      className="scroll-mt-24 mx-auto max-w-[1100px] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
          {t(UI_COPY.sections.experienceEyebrow)}
        </p>
        <h2 className="display-headline mt-2">
          {lang === 'zh' ? (
            <>
              實務歷練與學術訓練，
              <span className="display-headline-muted">
                在真實商業與技術場景中累積判斷力。
              </span>
            </>
          ) : (
            <>
              Experience & academic trajectory,{' '}
              <span className="display-headline-muted">
                shaped across tech advisory and frontline ops.
              </span>
            </>
          )}
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Work Experience Column */}
        <div className="cofounder-card p-6 sm:p-7 lg:col-span-7">
          <div className="flex items-center gap-3 border-b border-black/[0.07] pb-4">
            <span className="cofounder-recessed flex h-9 w-9 items-center justify-center rounded-xl text-[#202020]">
              <Briefcase className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-[#202020]">
                {lang === 'zh' ? '工作與實務經歷' : 'Work & Practical Experience'}
              </h3>
              <p className="text-xs text-[#5A5755]">
                {lang === 'zh'
                  ? '跨足科技顧問、門市營運成長與研究所助教'
                  : 'Tech advisory, storefront growth ops & graduate teaching'}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-7">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={exp.id}
                className={`relative pl-5 ${
                  idx !== EXPERIENCES.length - 1
                    ? 'border-l border-black/[0.09] pb-2'
                    : 'border-l border-transparent'
                }`}
              >
                <span className="absolute top-1.5 -left-[4.5px] h-2 w-2 rounded-full bg-[#1A6FD1]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#202020] sm:text-base">
                    {t(exp.organization)}
                  </h4>
                  <span className="font-mono-num text-xs font-medium text-[#5A5755]">
                    {t(exp.period)}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-[#1A6FD1]">
                  {t(exp.role)} · {t(exp.location)}
                </p>

                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#5A5755]">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#5A5755]/60" />
                      <span>{t(h)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="cofounder-recessed rounded-md px-2 py-0.5 text-[11px] font-medium text-[#5A5755]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Research Column */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Education Card */}
          <div className="cofounder-card p-6 sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/[0.07] pb-4">
              <span className="cofounder-recessed flex h-9 w-9 items-center justify-center rounded-xl text-[#202020]">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#202020]">
                  {lang === 'zh' ? '學歷背景' : 'Education'}
                </h3>
                <p className="text-xs text-[#5A5755]">
                  {lang === 'zh'
                    ? '商管訓練 × 跨院工程選修'
                    : 'Business core × cross-college engineering'}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-5">
              {EDUCATIONS.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#202020]">
                      {t(edu.school)}
                    </h4>
                    <span className="font-mono-num text-xs font-medium text-[#5A5755]">
                      {t(edu.period)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[#1A6FD1]">
                    {t(edu.degree)}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#5A5755]">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5A5755]/60" />
                        <span>{t(h)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Research Interests Card */}
          <div className="cofounder-card p-6 sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/[0.07] pb-4">
              <span className="cofounder-recessed flex h-9 w-9 items-center justify-center rounded-xl text-[#202020]">
                <BookOpen className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold text-[#202020]">
                {t(RESEARCH_INTERESTS.title)}
              </h3>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {RESEARCH_INTERESTS.themes[lang].map((theme) => (
                <span
                  key={theme}
                  className="cofounder-recessed rounded-full px-3 py-1 text-xs font-medium text-[#202020]"
                >
                  {theme}
                </span>
              ))}
            </div>

            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#5A5755]">
              {RESEARCH_INTERESTS.studies.map((study, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#1A6FD1]" />
                  <span>{t(study)}</span>
                </li>
              ))}
            </ul>

            <div className="cofounder-recessed mt-4 rounded-xl p-3.5 text-xs leading-relaxed text-[#5A5755]">
              <span className="font-semibold text-[#202020]">
                {lang === 'zh' ? '碩士論文方向：' : 'Thesis Focus: '}
              </span>
              {t(RESEARCH_INTERESTS.thesisDirection)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
