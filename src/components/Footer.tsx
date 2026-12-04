import React from 'react';
import { ExternalLink, Instagram, Youtube } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Link } from '../lib/router';

export const Footer: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const footerStyle = siteData.theme.footerStyle;

  const isDarkFooter = footerStyle === 'dark-slate';
  const containerClass = isDarkFooter
    ? 'bg-slate-950 text-slate-200 border-t border-slate-800'
    : footerStyle === 'minimal'
    ? 'bg-[var(--site-surface)] text-stone-700 dark:text-slate-300 border-t border-[var(--site-border)]'
    : 'bg-stone-100 dark:bg-slate-950 text-stone-800 dark:text-slate-200 border-t border-[var(--site-border)]';

  const headingClass = isDarkFooter
    ? 'text-white'
    : 'text-stone-900 dark:text-slate-100';

  const mutedClass = isDarkFooter
    ? 'text-slate-400'
    : 'text-stone-600 dark:text-slate-400';

  const enabledLinks = [...siteData.navigation]
    .filter((item) => item.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <footer className={containerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-current/10">
          {/* School Identity */}
          <div className="md:col-span-5 space-y-3">
            <h2 className={`font-editorial text-xl font-semibold ${headingClass}`}>
              {t(siteData.schoolInfo.schoolName)}
            </h2>
            <p className={`text-sm leading-relaxed ${mutedClass}`}>
              {t(siteData.schoolInfo.tagline)}
            </p>
            <p className={`text-xs font-mono-tabular ${mutedClass}`}>
              {ui.udiseLabel}: {siteData.schoolInfo.udiseCode} · {ui.establishedLabel}:{' '}
              {siteData.schoolInfo.establishedYear} · {t(siteData.schoolInfo.classesTaught)}
            </p>
            <p className={`text-sm ${mutedClass}`}>{t(siteData.contact.address)}</p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className={`text-sm font-semibold ${headingClass}`}>{ui.quickLinks}</h3>
            <ul className="space-y-2 text-sm">
              {enabledLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className={`hover:underline ${mutedClass} hover:text-current`}
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/academics" className={`hover:underline ${mutedClass} hover:text-current`}>
                  {ui.academicsHeading}
                </Link>
              </li>
              <li>
                <Link to="/achievements" className={`hover:underline ${mutedClass} hover:text-current`}>
                  {ui.featuredAchievements}
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified External & Social Links */}
          <div className="md:col-span-4 space-y-3">
            <h3 className={`text-sm font-semibold ${headingClass}`}>{ui.verifiedReferences}</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteData.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 hover:underline ${mutedClass}`}
                >
                  <Youtube className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>YouTube · @modelschool2089</span>
                </a>
              </li>
              <li>
                <a
                  href={siteData.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 hover:underline ${mutedClass}`}
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Instagram · @modelschool_official25</span>
                </a>
              </li>
              <li>
                <a
                  href={siteData.social.googleReference}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 hover:underline ${mutedClass}`}
                >
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Google School Reference</span>
                </a>
              </li>
              <li>
                <a
                  href={siteData.social.schoolDirectory}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 hover:underline ${mutedClass}`}
                >
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>School Directory (schools.org.in)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Copyright & Admin Link */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className={mutedClass}>
            <p>
              © {new Date().getFullYear()} {siteData.schoolInfo.schoolName.en} ·{' '}
              {siteData.schoolInfo.schoolName.gu}
            </p>
            <p className="mt-1 opacity-90">{ui.staticNoticeBody}</p>
          </div>
          <Link
            to="/admin"
            className={`px-3.5 py-2 border rounded-[var(--btn-radius)] font-medium whitespace-nowrap shrink-0 transition-colors ${
              isDarkFooter
                ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'border-[var(--site-border)] text-stone-800 dark:text-slate-100 hover:bg-stone-200/60 dark:hover:bg-slate-800'
            }`}
          >
            {ui.adminPortalLink}
          </Link>
        </div>
      </div>
    </footer>
  );
};
