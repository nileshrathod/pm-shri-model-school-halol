import React from 'react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { getCardClassName } from '../lib/cardClass';
import { Link } from '../lib/router';

export const AboutPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const { schoolInfo, theme } = siteData;
  const cardCls = getCardClassName(theme.cardStyle);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Intro Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
            {ui.udiseLabel}: {schoolInfo.udiseCode} · {ui.establishedLabel}:{' '}
            {schoolInfo.establishedYear}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-stone-900 dark:text-slate-100">
            {t(schoolInfo.schoolName)}
          </h1>
          <p className="text-base sm:text-lg text-stone-700 dark:text-slate-300 leading-relaxed">
            {t(schoolInfo.aboutIntro)}
          </p>
          <div className="pt-2">
            <Link
              to="/academics"
              className="site-btn-primary inline-flex items-center px-5 py-2.5 text-sm font-medium"
            >
              {ui.academicsHeading}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="h-64 lg:h-full min-h-[240px] rounded-[var(--card-radius)] overflow-hidden border border-[var(--site-border)]">
            <SafeImage
              src={siteData.homepage.heroImage}
              alt={t(schoolInfo.schoolName)}
              fallbackTitle={t(schoolInfo.schoolName)}
            />
          </div>
        </div>
      </section>

      {/* Institutional Profile Definition Grid */}
      <section className={`p-6 sm:p-8 ${cardCls}`}>
        <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-slate-100 mb-5">
          {t(schoolInfo.category)}
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[var(--site-border)] pt-5">
          <div>
            <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.udiseLabel}</dt>
            <dd className="mt-1 font-mono-tabular font-semibold text-stone-900 dark:text-slate-100">
              {schoolInfo.udiseCode}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.establishedLabel}</dt>
            <dd className="mt-1 font-mono-tabular font-semibold text-stone-900 dark:text-slate-100">
              {schoolInfo.establishedYear}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.classesLabel}</dt>
            <dd className="mt-1 font-semibold text-stone-900 dark:text-slate-100">
              {t(schoolInfo.classesTaught)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.mediumLabel}</dt>
            <dd className="mt-1 font-semibold text-stone-900 dark:text-slate-100">
              {t(schoolInfo.mediumOfInstruction)}
            </dd>
          </div>
        </dl>
      </section>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 sm:p-8 space-y-3 ${cardCls}`}>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {ui.visionHeading}
          </h2>
          <p className="text-base text-stone-700 dark:text-slate-300 leading-relaxed">
            {t(schoolInfo.vision)}
          </p>
        </div>
        <div className={`p-6 sm:p-8 space-y-3 ${cardCls}`}>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {ui.missionHeading}
          </h2>
          <p className="text-base text-stone-700 dark:text-slate-300 leading-relaxed">
            {t(schoolInfo.mission)}
          </p>
        </div>
      </section>

      {/* PM SHRI Initiative */}
      <section>
        <SectionHeading title={ui.pmShriHeading} />
        <div className={`p-6 sm:p-8 ${cardCls}`}>
          <p className="text-base text-stone-700 dark:text-slate-300 leading-relaxed max-w-4xl">
            {t(schoolInfo.pmShriOverview)}
          </p>
        </div>
      </section>

      {/* School Leadership & Principal's Office */}
      <section>
        <SectionHeading title={ui.leadershipHeading} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-7 p-6 sm:p-8 space-y-3 ${cardCls}`}>
            <p className="text-xs font-medium text-[var(--brand-primary)]">
              {ui.principalHeading}
            </p>
            <h3 className="font-editorial text-xl font-semibold text-stone-900 dark:text-slate-100">
              {t(schoolInfo.principalName)}
            </h3>
            <p className="text-sm text-stone-500 dark:text-slate-400">
              {t(schoolInfo.principalDesignation)}
            </p>
            <p className="text-base text-stone-700 dark:text-slate-300 leading-relaxed pt-2">
              {t(schoolInfo.principalMessage)}
            </p>
          </div>
          <div className={`lg:col-span-5 p-6 sm:p-8 space-y-3 ${cardCls}`}>
            <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
              {ui.leadershipHeading}
            </h3>
            <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
              {t(schoolInfo.leadershipNote)}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
