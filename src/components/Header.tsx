import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Link, useRouter } from '../lib/router';
import { resolveMediaUrl } from '../lib/assets';
import type { VisitorThemeMode } from '../types/site';

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    ui,
    visitorTheme,
    setVisitorTheme,
    siteData,
    hasLocalDraft,
  } = useSite();
  const { path } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const enabledNav = [...siteData.navigation]
    .filter((item) => item.enabled)
    .sort((a, b) => a.order - b.order);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdownId(null);
  }, [path]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdownId(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const cycleVisitorTheme = () => {
    const order: VisitorThemeMode[] = ['system', 'light', 'dark'];
    const next = order[(order.indexOf(visitorTheme) + 1) % order.length];
    setVisitorTheme(next);
  };

  const themeIcon =
    visitorTheme === 'dark' ? (
      <Moon className="w-4 h-4" aria-hidden="true" />
    ) : visitorTheme === 'light' ? (
      <Sun className="w-4 h-4" aria-hidden="true" />
    ) : (
      <Monitor className="w-4 h-4" aria-hidden="true" />
    );

  const themeLabel =
    visitorTheme === 'dark'
      ? ui.themeDark
      : visitorTheme === 'light'
      ? ui.themeLight
      : ui.themeSystem;

  const headerStyleClass =
    siteData.theme.headerStyle === 'translucent'
      ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-[var(--site-border)]'
      : siteData.theme.headerStyle === 'bordered'
      ? 'bg-[var(--site-surface)] border-b-2 border-[var(--brand-primary)]'
      : 'bg-[var(--site-surface)] border-b border-[var(--site-border)]';

  const logoSrc = resolveMediaUrl(siteData.schoolInfo.logoImage);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--brand-primary)] focus:text-white focus:rounded-md"
      >
        {ui.skipToContent}
      </a>

      <header className={`sticky top-0 z-40 transition-colors duration-150 ${headerStyleClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line School Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={t(siteData.schoolInfo.schoolName)}
                className="w-8 h-8 rounded object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span
                className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: 'var(--brand-primary)' }}
                aria-hidden="true"
              >
                {siteData.schoolInfo.logoText || 'MSH'}
              </span>
            )}
            <span className="font-editorial font-bold text-base sm:text-lg tracking-tight text-stone-900 dark:text-slate-100 truncate max-w-[190px] sm:max-w-none">
              {t(siteData.schoolInfo.schoolName)}
            </span>
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {enabledNav.map((item) => {
              const enabledChildren = (item.children || []).filter((c) => c.enabled);
              const isActive =
                path === item.path ||
                (item.path !== '/' && path.startsWith(item.path)) ||
                enabledChildren.some((c) => path === c.path);

              if (enabledChildren.length > 0) {
                const isOpen = openDropdownId === item.id;
                return (
                  <div key={item.id} className="relative">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdownId(isOpen ? null : item.id)}
                      className={`inline-flex items-center gap-1 text-sm font-medium py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] ${
                        isActive
                          ? 'text-[var(--brand-primary)] underline underline-offset-8 decoration-2'
                          : 'text-stone-700 dark:text-slate-200 hover:text-[var(--brand-primary)]'
                      }`}
                    >
                      <span>{t(item.label)}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="absolute left-0 top-full mt-1.5 w-56 bg-[var(--site-surface)] border border-[var(--site-border)] rounded-lg shadow-lg py-1.5 z-50">
                        {enabledChildren.map((child) => (
                          <Link
                            key={child.id}
                            to={child.path}
                            onClick={() => setOpenDropdownId(null)}
                            className={`block px-4 py-2 text-sm transition-colors ${
                              path === child.path
                                ? 'bg-stone-100 dark:bg-slate-800 text-[var(--brand-primary)] font-semibold'
                                : 'text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            {t(child.label)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`text-sm font-medium py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] ${
                    isActive
                      ? 'text-[var(--brand-primary)] underline underline-offset-8 decoration-2'
                      : 'text-stone-700 dark:text-slate-200 hover:text-[var(--brand-primary)]'
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Compact Language & Theme Controls + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
              aria-label={`Switch language to ${ui.switchLanguageLabel}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium border border-[var(--site-border)] rounded-[var(--btn-radius)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{ui.switchLanguageLabel}</span>
            </button>

            <button
              type="button"
              onClick={cycleVisitorTheme}
              title={`Theme: ${themeLabel}`}
              aria-label={`Theme mode: ${themeLabel}. Click to switch.`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-medium border border-[var(--site-border)] rounded-[var(--btn-radius)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              {themeIcon}
              <span className="hidden sm:inline">{themeLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 border border-[var(--site-border)] rounded-[var(--btn-radius)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[var(--site-border)] bg-[var(--site-surface)] px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {enabledNav.map((item) => {
              const enabledChildren = (item.children || []).filter((c) => c.enabled);
              return (
                <div key={item.id} className="border-b border-[var(--site-border)] last:border-b-0 py-1.5">
                  <Link
                    to={item.path}
                    className={`block px-3 py-2.5 text-base font-medium rounded-md ${
                      path === item.path
                        ? 'text-[var(--brand-primary)] bg-stone-100 dark:bg-slate-800'
                        : 'text-stone-800 dark:text-slate-100'
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                  {enabledChildren.length > 0 && (
                    <div className="pl-4 mt-1 space-y-1">
                      {enabledChildren.map((child) => (
                        <Link
                          key={child.id}
                          to={child.path}
                          className={`block px-3 py-2 text-sm rounded-md ${
                            path === child.path
                              ? 'text-[var(--brand-primary)] font-semibold'
                              : 'text-stone-600 dark:text-slate-300'
                          }`}
                        >
                          {t(child.label)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-2 text-xs font-medium rounded-md border ${
                    lang === 'en'
                      ? 'bg-[var(--brand-primary)] text-white border-transparent'
                      : 'border-[var(--site-border)] text-stone-700 dark:text-slate-200'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('gu')}
                  className={`px-3 py-2 text-xs font-medium rounded-md border ${
                    lang === 'gu'
                      ? 'bg-[var(--brand-primary)] text-white border-transparent'
                      : 'border-[var(--site-border)] text-stone-700 dark:text-slate-200'
                  }`}
                >
                  ગુજરાતી
                </button>
              </div>
              <Link
                to="/admin"
                className="text-xs font-medium text-[var(--brand-primary)] underline px-2 py-2"
              >
                {ui.adminPortalLink}
              </Link>
            </div>
          </div>
        )}
      </header>

      {hasLocalDraft && !path.startsWith('/admin') && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800/70 px-4 py-2 text-xs text-amber-950 dark:text-amber-200">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <span>{ui.localDraftNotice}</span>
            <Link to="/admin/import-export" className="font-semibold underline whitespace-nowrap">
              {ui.adminPortalLink}
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
