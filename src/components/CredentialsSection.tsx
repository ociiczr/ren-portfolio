import React from 'react';
import { Award, BadgeCheck, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CREDENTIALS, SKILL_GROUPS, UI_COPY } from '../data/profile';

const CATEGORY_STYLE = {
  honor: {
    zh: '競賽榮譽',
    en: 'Honor',
    Icon: Award,
  },
  certification: {
    zh: '專業證照',
    en: 'Certification',
    Icon: BadgeCheck,
  },
  language: {
    zh: '語言檢定',
    en: 'Language',
    Icon: Languages,
  },
} as const;

export const CredentialsSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="credentials"
      className="scroll-mt-24 mx-auto max-w-[1100px] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
          {t(UI_COPY.sections.credentialsEyebrow)}
        </p>
        <h2 className="display-headline mt-2">
          {lang === 'zh' ? (
            <>
              核心能力矩陣，
              <span className="display-headline-muted">
                證照、語言檢定與競賽獲獎紀錄。
              </span>
            </>
          ) : (
            <>
              Core capabilities,{' '}
              <span className="display-headline-muted">
                certifications, language & honors ledger.
              </span>
            </>
          )}
        </h2>
      </div>

      {/* 3-Column Core Skills */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.id} className="cofounder-card p-6">
            <h3 className="text-base font-semibold text-[#202020]">
              {t(group.title)}
            </h3>
            <p className="mt-1 text-xs text-[#5A5755]">{t(group.subtitle)}</p>

            <div className="mt-4 space-y-3.5 border-t border-black/[0.07] pt-4">
              {group.items.map((item) => (
                <div key={item.name}>
                  <div className="text-xs font-semibold text-[#202020]">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-[#5A5755]">
                    {t(item.note)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Restrained Certifications & Honors Ledger */}
      <div className="cofounder-card mt-6 overflow-hidden">
        <div className="border-b border-black/[0.07] bg-[#F5F5F2]/60 px-6 py-4">
          <h3 className="text-sm font-semibold text-[#202020] sm:text-base">
            {lang === 'zh'
              ? '專業證照、語言能力與競賽獲獎紀錄'
              : 'Certifications, Language Proficiency & Competition Honors'}
          </h3>
        </div>

        <div className="divide-y divide-black/[0.06]">
          {CREDENTIALS.map((cred) => {
            const cat = CATEGORY_STYLE[cred.category];
            const Icon = cat.Icon;
            return (
              <div
                key={cred.id}
                className="flex flex-col justify-between gap-2 px-6 py-4 transition-colors hover:bg-white sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="cofounder-recessed mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-0.5 text-[11px] font-semibold text-[#202020]">
                    <Icon className="h-3 w-3 text-[#1A6FD1]" />
                    {cat[lang]}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#202020]">
                      {t(cred.title)}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5A5755]">
                      {t(cred.issuer)} · {t(cred.credentialNote)}
                    </p>
                  </div>
                </div>

                <span className="font-mono-num cofounder-recessed shrink-0 self-start rounded-md px-2.5 py-1 text-xs font-medium text-[#5A5755] sm:self-center">
                  {cred.date}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
