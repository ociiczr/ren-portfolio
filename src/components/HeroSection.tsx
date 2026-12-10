import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, UI_COPY } from '../data/profile';
import { assetUrl } from '../utils/assetPath';

interface FloatingSkill {
  id: string;
  label: string;
  anim: string;
  duration: string;
  delay: string;
  icon: React.ReactNode;
}

const FLOATING_SKILLS: FloatingSkill[] = [
  {
    id: 'python',
    label: 'Python',
    anim: 'skill-float-a',
    duration: '3.8s',
    delay: '0s',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 3c-3 0-4.5 1.3-4.5 3.5V9h5v1.2H6.2C4.3 10.2 3 11.7 3 14.3S4.3 18.5 6.2 18.5H8v-2.2c0-1.9 1.3-3.3 3.3-3.3h4.2c1.7 0 3-1.2 3-2.9V6.5C18.5 4.3 16.5 3 12 3Z" />
        <circle cx="9.8" cy="6.2" r="0.9" fill="currentColor" stroke="none" />
        <path d="M16 14v2.5c0 2.2-1.6 3.5-4.5 3.5s-4-1.3-4-3.5" />
      </svg>
    ),
  },
  {
    id: 'analytics',
    label: 'R / Data',
    anim: 'skill-float-b',
    duration: '4.5s',
    delay: '0.4s',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M4 19h16" />
        <path d="M7 16v-4" />
        <path d="M12 16V8" />
        <path d="M17 16V5" />
      </svg>
    ),
  },
  {
    id: 'design',
    label: 'Illustrator / UI',
    anim: 'skill-float-c',
    duration: '5.1s',
    delay: '0.9s',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.6 7.6" />
      </svg>
    ),
  },
  {
    id: 'systems',
    label: 'C / OS',
    anim: 'skill-float-a',
    duration: '4.2s',
    delay: '1.3s',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
      </svg>
    ),
  },
  {
    id: 'aiot',
    label: 'AIoT / PM',
    anim: 'skill-float-b',
    duration: '5.4s',
    delay: '0.6s',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
        <path d="M5 18l.8 1.7L7.5 20l-1.7.8L5 22l-.8-1.2L2.5 20l1.7-.3L5 18z" />
      </svg>
    ),
  },
];

const PIXEL_PARTICLES = [
  { left: '8%', top: '76%', size: 6, dur: '11s', del: '0s', color: 'rgba(255,253,240,0.75)' },
  { left: '16%', top: '64%', size: 4, dur: '14s', del: '1.5s', color: 'rgba(255,255,255,0.65)' },
  { left: '24%', top: '82%', size: 6, dur: '12.5s', del: '3.2s', color: 'rgba(232,250,235,0.7)' },
  { left: '34%', top: '72%', size: 5, dur: '15s', del: '0.8s', color: 'rgba(255,253,235,0.75)' },
  { left: '43%', top: '84%', size: 4, dur: '10.5s', del: '4.1s', color: 'rgba(255,255,255,0.65)' },
  { left: '54%', top: '70%', size: 6, dur: '13.5s', del: '2.2s', color: 'rgba(255,252,224,0.8)' },
  { left: '63%', top: '79%', size: 5, dur: '16s', del: '1.1s', color: 'rgba(220,252,231,0.72)' },
  { left: '72%', top: '65%', size: 6, dur: '12s', del: '5s', color: 'rgba(255,255,255,0.72)' },
  { left: '81%', top: '74%', size: 4, dur: '14.5s', del: '2.7s', color: 'rgba(254,249,195,0.78)' },
  { left: '90%', top: '68%', size: 6, dur: '13s', del: '0.4s', color: 'rgba(255,255,255,0.68)' },
  { left: '29%', top: '48%', size: 4, dur: '17s', del: '3.6s', color: 'rgba(255,255,255,0.55)' },
  { left: '68%', top: '44%', size: 5, dur: '15.5s', del: '6.2s', color: 'rgba(254,249,195,0.6)' },
];

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="overview"
      className="relative flex min-h-[76vh] items-center overflow-hidden bg-[#1D6EC9] pt-24 pb-20 sm:min-h-[82vh] sm:pt-28 sm:pb-24"
    >
      <img
        src={assetUrl('/images/hero-pixel-bg.png')}
        alt=""
        aria-hidden="true"
        className="pixelated pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Readability Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(110deg, rgba(10, 22, 46, 0.72) 0%, rgba(12, 32, 64, 0.45) 52%, rgba(12, 32, 64, 0.14) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A1A36]/35 to-transparent"
      />

      {/* Drifting Pixel Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PIXEL_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            data-pixel-particle
            className="pixelated absolute block"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              animation: `pixel-drift ${p.dur} linear ${p.del} infinite`,
            }}
          />
        ))}
      </div>

      {/* Modern Minimalist Foreground UI */}
      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-[#1E3445]/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            <span className="h-2 w-2 bg-[#6EE7B7]" />
            <span>{t(PROFILE.availability)}</span>
          </div>

          <h1 className="mt-5 text-[2.05rem] leading-[1.15] font-semibold tracking-[-0.025em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.3)] sm:text-[2.95rem] lg:text-[3.35rem]">
            {t(PROFILE.headline)}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/92 drop-shadow-[0_1px_6px_rgba(0,0,0,0.22)] sm:text-[1.05rem]">
            {t(PROFILE.subheadline)}
          </p>

          {/* Primary White Button + Glassmorphism Secondary Button */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to="/projects"
              className="btn-cofounder-light inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold"
            >
              <span>{t(UI_COPY.hero.ctaProjects)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/about"
              className="btn-cofounder-glass inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
            >
              <User className="h-4 w-4" />
              <span>{lang === 'zh' ? '認識我與台灣地圖' : 'About & Pixel Map'}</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-cofounder-glass inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-medium text-white/95"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#86EFAC]" />
                  <span>{t(UI_COPY.hero.copied)}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          {/* 5 Floating Circular Skill Icons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <span className="font-pixel-ui mr-1 text-[11px] font-bold tracking-wide text-white/85">
              {lang === 'zh' ? 'SKILLS:' : 'SKILLS:'}
            </span>
            {FLOATING_SKILLS.map((skill) => (
              <div
                key={skill.id}
                data-float-skill
                title={skill.label}
                className="group relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1E3445] bg-white/92 text-[#1E3445] shadow-[2px_2px_0px_#1E3445] backdrop-blur-md"
                style={{
                  animation: `${skill.anim} ${skill.duration} ease-in-out ${skill.delay} infinite`,
                }}
              >
                {skill.icon}
                <span className="font-pixel-ui pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 rounded border border-[#1E3445] bg-white px-2 py-0.5 text-[10px] font-bold whitespace-nowrap text-[#1E3445] opacity-0 transition-opacity group-hover:opacity-100">
                  {skill.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pixel-Dither Edge Transition */}
      <div
        aria-hidden="true"
        className="pixelated pointer-events-none absolute inset-x-0 bottom-0 h-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #F5F5F2 0 10px, transparent 10px 20px), repeating-linear-gradient(90deg, transparent 0 5px, rgba(245,245,242,0.55) 5px 15px, #F5F5F2 15px 25px)',
          backgroundSize: '20px 10px, 25px 10px',
          backgroundPosition: 'bottom left, top left',
          backgroundRepeat: 'repeat-x',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[#F5F5F2]"
      />
    </section>
  );
};
