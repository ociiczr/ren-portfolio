import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';

const NAV_ROUTES = [
  { to: '/', label: { zh: '首頁', en: 'Home' } },
  { to: '/about', label: { zh: '關於我', en: 'About' } },
  { to: '/projects', label: { zh: '作品集', en: 'Projects' } },
  { to: '/contact', label: { zh: '聯絡我', en: 'Contact' } },
] as const;

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const isOverHero = isHome && scrollY < 380;

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/projects') {
      return (
        location.pathname === '/projects' ||
        location.pathname.startsWith('/projects/')
      );
    }
    return location.pathname === to;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 ${
        isHome ? 'transition-colors duration-150' : ''
      } ${
        isOverHero
          ? 'border-b border-transparent bg-transparent py-3.5'
          : 'border-b-2 border-[#1E3445]/15 bg-[#F5F5F2]/94 py-2.5 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          to="/"
          className={`flex items-baseline gap-2.5 text-left transition-colors ${
            isOverHero ? 'text-white drop-shadow-xs' : 'text-[#1E3445]'
          }`}
        >
          <span className="font-serif-brand text-[1.35rem] font-semibold tracking-tight">
            Ren Cheng
          </span>
          <span
            className={`font-pixel-ui hidden rounded px-1.5 py-0.5 text-[10px] font-bold sm:inline-block ${
              isOverHero
                ? 'border border-white/35 bg-white/15 text-white'
                : 'border border-[#1E3445]/25 bg-[#EBF9FF] text-[#1E3445]'
            }`}
          >
            {lang === 'zh' ? '程政仁' : 'PM · DATA'}
          </span>
        </Link>

        {/* Center Multi-Page Route Navigation */}
        <nav
          aria-label="Primary"
          className={`hidden items-center gap-1 rounded-lg px-1.5 py-1 transition-all md:flex ${
            isOverHero
              ? 'border border-white/30 bg-[#1E3445]/35 backdrop-blur-md'
              : 'border-2 border-[#1E3445] bg-white shadow-[2px_2px_0px_#1E3445]'
          }`}
        >
          {NAV_ROUTES.map((item) => {
            const active = isRouteActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-md px-3.5 py-1 text-[13px] font-semibold transition-colors ${
                  active
                    ? isOverHero
                      ? 'bg-white text-[#1E3445]'
                      : 'bg-[#1E3445] text-white'
                    : isOverHero
                      ? 'text-white/90 hover:bg-white/18 hover:text-white'
                      : 'text-[#5A5755] hover:bg-[#EBF9FF] hover:text-[#1E3445]'
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={lang === 'zh' ? '語言切換' : 'Language switcher'}
            className={`inline-flex items-center rounded-lg p-0.5 transition-all ${
              isOverHero
                ? 'border border-white/30 bg-[#1E3445]/40 backdrop-blur-md'
                : 'border-2 border-[#1E3445] bg-white shadow-[2px_2px_0px_#1E3445]'
            }`}
          >
            <button
              type="button"
              onClick={() => setLang('zh')}
              aria-pressed={lang === 'zh'}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                lang === 'zh'
                  ? isOverHero
                    ? 'bg-white text-[#1E3445]'
                    : 'bg-[#1E3445] text-white'
                  : isOverHero
                    ? 'text-white/85 hover:text-white'
                    : 'text-[#5A5755] hover:text-[#1E3445]'
              }`}
            >
              繁中
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                lang === 'en'
                  ? isOverHero
                    ? 'bg-white text-[#1E3445]'
                    : 'bg-[#1E3445] text-white'
                  : isOverHero
                    ? 'text-white/85 hover:text-white'
                    : 'text-[#5A5755] hover:text-[#1E3445]'
              }`}
            >
              EN
            </button>
          </div>

          <Link
            to="/projects"
            className={`hidden px-4 py-1.5 text-[12px] font-bold sm:inline-flex ${
              isOverHero
                ? 'btn-cofounder-light rounded-lg'
                : 'pixel-btn pixel-btn-primary'
            }`}
          >
            {lang === 'zh' ? '看 6 件作品' : '6 Works'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={lang === 'zh' ? '開啟導覽選單' : 'Toggle navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:hidden ${
              isOverHero
                ? 'border border-white/35 bg-[#1E3445]/45 text-white backdrop-blur-md'
                : 'border-2 border-[#1E3445] bg-white text-[#1E3445] shadow-[2px_2px_0px_#1E3445]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pixel-card mx-4 mt-2 bg-white p-3 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ROUTES.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-md px-3.5 py-2.5 text-sm font-semibold ${
                    active
                      ? 'bg-[#1E3445] text-white'
                      : 'text-[#1E3445] hover:bg-[#EBF9FF]'
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
            <div className="mt-1 border-t border-black/10 pt-2 text-[11px] text-[#5A5755]">
              {PROFILE.email}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
