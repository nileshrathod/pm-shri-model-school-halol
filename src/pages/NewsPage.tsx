import React, { useMemo, useState } from 'react';
import { FileText, Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Link } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { getCardClassName } from '../lib/cardClass';
import { NEWS_CATEGORY_LABELS } from '../data/translations';
import type { NewsCategory } from '../types/site';

const CATEGORY_KEYS = Object.keys(NEWS_CATEGORY_LABELS) as NewsCategory[];

export const NewsPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<'all' | NewsCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const publishedNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...siteData.news]
      .filter((item) => item.published)
      .filter((item) => selectedCategory === 'all' || item.category === selectedCategory)
      .filter((item) => {
        if (!q) {
          return true;
        }
        return (
          item.title.en.toLowerCase().includes(q) ||
          item.title.gu.toLowerCase().includes(q) ||
          item.summary.en.toLowerCase().includes(q) ||
          item.summary.gu.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date));
  }, [siteData.news, selectedCategory, searchQuery]);

  const publishedAnnouncements = useMemo(() => {
    return [...siteData.announcements]
      .filter((a) => a.published)
      .filter((a) => selectedCategory === 'all' || a.category === selectedCategory)
      .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date));
  }, [siteData.announcements, selectedCategory]);

  const visibleNews = publishedNews.slice(0, visibleCount);
  const cardCls = getCardClassName(siteData.theme.cardStyle);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SectionHeading
        title={ui.latestNews}
        subtitle={t(siteData.schoolInfo.schoolName)}
      />

      {/* Search & Category Filter Bar (Divya Bhaskar-inspired clean editorial bar) */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(6);
            }}
            placeholder={ui.searchPlaceholder}
            aria-label={ui.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-[var(--btn-radius)] text-stone-900 dark:text-slate-100 focus:outline-2 focus:outline-[var(--brand-primary)]"
          />
        </div>

        <div
          role="tablist"
          aria-label="News categories"
          className="flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setVisibleCount(6);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[var(--brand-primary)] text-white'
                : 'bg-[var(--site-surface)] border border-[var(--site-border)] text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            {ui.allCategories}
          </button>
          {CATEGORY_KEYS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(6);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                selectedCategory === cat
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'bg-[var(--site-surface)] border border-[var(--site-border)] text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
              }`}
            >
              {t(NEWS_CATEGORY_LABELS[cat])}
            </button>
          ))}
        </div>
      </div>

      {/* Main Broadsheet Grid: News Articles + Notices Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {visibleNews.length === 0 ? (
            <div className={`p-8 text-center space-y-2 ${cardCls}`}>
              <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
                {ui.noResultsTitle}
              </h3>
              <p className="text-sm text-stone-600 dark:text-slate-400">{ui.noResultsBody}</p>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                {visibleNews.map((article, idx) => (
                  <article
                    key={article.id}
                    className={`overflow-hidden grid grid-cols-1 sm:grid-cols-12 ${cardCls}`}
                  >
                    <Link
                      to={`/news/${article.slug}`}
                      className="sm:col-span-5 aspect-[4/3] sm:aspect-auto block overflow-hidden"
                    >
                      <SafeImage
                        src={article.image}
                        alt={t(article.title)}
                        fallbackTitle={t(article.title)}
                        lazy={idx > 1}
                        className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                      />
                    </Link>
                    <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-3">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                          <span className="font-semibold text-[var(--brand-primary)]">
                            {t(NEWS_CATEGORY_LABELS[article.category])}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">{article.date}</span>
                          {article.featured && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[var(--brand-accent)] font-medium">
                                {ui.featured}
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="font-editorial text-xl font-semibold text-stone-900 dark:text-slate-100 leading-snug">
                          <Link to={`/news/${article.slug}`} className="hover:underline">
                            {t(article.title)}
                          </Link>
                        </h3>
                        <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                          {t(article.summary)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <Link
                          to={`/news/${article.slug}`}
                          className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
                        >
                          {ui.readMore}
                        </Link>
                        <span className="text-xs text-stone-500 dark:text-slate-400">
                          {t(article.author)}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {visibleCount < publishedNews.length && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="site-btn-primary px-6 py-2.5 text-sm font-medium"
                  >
                    {ui.loadMore}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Notices & Announcements Column */}
        <aside className="lg:col-span-4 space-y-4">
          <div className={`p-5 sm:p-6 ${cardCls}`}>
            <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-slate-100 pb-3 mb-4 border-b border-[var(--site-border)]">
              {ui.latestAnnouncements}
            </h2>
            {publishedAnnouncements.length === 0 ? (
              <p className="text-sm text-stone-500 dark:text-slate-400">{ui.noResultsTitle}</p>
            ) : (
              <div className="divide-y divide-[var(--site-border)]">
                {publishedAnnouncements.map((notice) => (
                  <div key={notice.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                      <span className="font-mono-tabular">{notice.date}</span>
                      {notice.urgent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[var(--brand-accent)]">
                            {ui.urgent}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-stone-900 dark:text-slate-100 font-sans">
                      {t(notice.title)}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                      {t(notice.content)}
                    </p>
                    {notice.attachmentUrl && (
                      <a
                        href={notice.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--brand-primary)] hover:underline pt-1"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{ui.viewPdf}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
