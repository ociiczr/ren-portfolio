import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-black/[0.08] bg-[#F5F5F2]">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-5 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            {/* Subtle pixel-heart nod matching Cofounder footer detail */}
            <svg
              width="12"
              height="12"
              viewBox="0 0 11 10"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M1 1H4V2H5V3H6V2H7V1H10V2H11V5H10V6H9V7H8V8H7V9H6V10H5V9H4V8H3V7H2V6H1V5H0V2H1V1Z"
                fill="#549F4B"
              />
            </svg>
            <p className="font-serif-brand text-base font-semibold text-[#202020]">
              {PROFILE.nameZh} ({PROFILE.nameEn}) · {t(PROFILE.location)}
            </p>
          </div>
          <p className="text-xs text-[#5A5755]">
            {lang === 'zh'
              ? '資料整理自個人 Notion 作品集與實務專案紀錄｜僅展示公開專業資訊'
              : 'Curated from personal Notion portfolio & verified project outcomes · Public contact details only'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#5A5755]">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1A6FD1]"
          >
            <Mail className="h-3.5 w-3.5" />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#1A6FD1]"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.linktreeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#1A6FD1]"
          >
            Linktree
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
