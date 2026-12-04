import React from 'react';
import { Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { getCardClassName } from '../lib/cardClass';
import { Link } from '../lib/router';

export const AcademicsPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const { schoolInfo, theme } = siteData;
  const cardCls = getCardClassName(theme.cardStyle);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Academics Overview & Streams */}
      <section>
        <SectionHeading
          title={ui.academicsHeading}
          subtitle={t(schoolInfo.academicsOverview)}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {schoolInfo.academicStreams.map((stream) => (
            <div key={stream.id} className={`p-6 space-y-2.5 ${cardCls}`}>
              <p className="text-xs font-medium text-[var(--brand-accent)]">
                {t(stream.grades)}
              </p>
              <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
                {t(stream.title)}
              </h3>
              <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                {t(stream.description)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Admissions */}
      <section>
        <SectionHeading
          title={ui.admissionsHeading}
          subtitle={t(schoolInfo.admissionsOverview)}
          actionLabel={ui.viewPdf}
          actionTo="/documents"
        />
        <div className={`p-6 sm:p-8 ${cardCls}`}>
          <ul className="space-y-3">
            {schoolInfo.admissionsChecklist.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-stone-700 dark:text-slate-300">
                <Check className="w-4 h-4 mt-1 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-5 border-t border-[var(--site-border)] flex flex-wrap gap-3">
            <Link
              to="/documents"
              className="site-btn-primary inline-flex items-center px-4 py-2.5 text-sm font-medium"
            >
              {ui.viewPdf}
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-4 py-2.5 text-sm font-medium border border-[var(--site-border)] rounded-[var(--btn-radius)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              {ui.contactHeading}
            </Link>
          </div>
        </div>
      </section>

      {/* Infrastructure & Facilities */}
      <section>
        <SectionHeading
          title={ui.infrastructureHeading}
          subtitle={t(schoolInfo.infrastructureOverview)}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schoolInfo.facilities.map((fac) => (
            <div key={fac.id} className={`overflow-hidden flex flex-col ${cardCls}`}>
              <div className="aspect-[16/10] overflow-hidden border-b border-[var(--site-border)]">
                <SafeImage
                  src={fac.image}
                  alt={t(fac.title)}
                  fallbackTitle={t(fac.title)}
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
                  {t(fac.title)}
                </h3>
                <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                  {t(fac.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Activities */}
      <section>
        <SectionHeading title={ui.activitiesHeading} />
        <div className={`p-6 sm:p-8 ${cardCls}`}>
          <p className="text-base text-stone-700 dark:text-slate-300 leading-relaxed max-w-4xl">
            {t(schoolInfo.studentActivitiesOverview)}
          </p>
        </div>
      </section>
    </div>
  );
};
