import React, { useMemo, useState } from 'react';
import { Award } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { getCardClassName } from '../lib/cardClass';
import { ACHIEVEMENT_CATEGORY_LABELS } from '../data/translations';
import type { AchievementCategory } from '../types/site';

const CATEGORY_KEYS = Object.keys(ACHIEVEMENT_CATEGORY_LABELS) as AchievementCategory[];

export const AchievementsPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<'all' | AchievementCategory>('all');

  const items = useMemo(() => {
    return [...siteData.achievements]
      .filter((a) => a.published)
      .filter((a) => selectedCategory === 'all' || a.category === selectedCategory)
      .sort((a, b) => a.order - b.order);
  }, [siteData.achievements, selectedCategory]);

  const cardCls = getCardClassName(siteData.theme.cardStyle);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SectionHeading
        title={ui.featuredAchievements}
        subtitle={t(siteData.schoolInfo.schoolName)}
      />

      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-[var(--brand-primary)] text-white'
              : 'bg-[var(--site-surface)] border border-[var(--site-border)] text-stone-700 dark:text-slate-300'
          }`}
        >
          {ui.allCategories}
        </button>
        {CATEGORY_KEYS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-[var(--brand-primary)] text-white'
                : 'bg-[var(--site-surface)] border border-[var(--site-border)] text-stone-700 dark:text-slate-300'
            }`}
          >
            {t(ACHIEVEMENT_CATEGORY_LABELS[cat])}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className={`p-8 text-center ${cardCls}`}>
          <p className="text-sm text-stone-600 dark:text-slate-400">{ui.noResultsTitle}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article key={item.id} className={`overflow-hidden flex flex-col ${cardCls}`}>
              {item.image ? (
                <div className="aspect-[4/3] overflow-hidden border-b border-[var(--site-border)]">
                  <SafeImage
                    src={item.image}
                    alt={t(item.title)}
                    fallbackTitle={t(item.title)}
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-stone-100 dark:bg-slate-800 flex items-center justify-center border-b border-[var(--site-border)]">
                  <Award className="w-10 h-10 text-[var(--brand-accent)]" aria-hidden="true" />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                    <span className="font-semibold text-[var(--brand-primary)]">
                      {t(ACHIEVEMENT_CATEGORY_LABELS[item.category])}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.date}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-stone-900 dark:text-slate-100">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                    {t(item.description)}
                  </p>
                </div>
                <p className="pt-3 border-t border-[var(--site-border)] text-xs font-medium text-stone-700 dark:text-slate-300">
                  {t(item.honoree)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
