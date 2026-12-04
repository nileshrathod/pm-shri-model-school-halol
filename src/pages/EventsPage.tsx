import React, { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, FileText, List, MapPin } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { getCardClassName } from '../lib/cardClass';
import { EVENT_CATEGORY_LABELS } from '../data/translations';
import { resolveMediaUrl } from '../lib/assets';
import type { EventCategory } from '../types/site';

const CATEGORY_KEYS = Object.keys(EVENT_CATEGORY_LABELS) as EventCategory[];

export const EventsPage: React.FC = () => {
  const { lang, t, ui, siteData } = useSite();
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [timeFilter, setTimeFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | EventCategory>('all');
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const todayStr = new Date().toISOString().slice(0, 10);

  const filteredEvents = useMemo(() => {
    return [...siteData.events]
      .filter((e) => e.published)
      .filter((e) => categoryFilter === 'all' || e.category === categoryFilter)
      .filter((e) => {
        if (timeFilter === 'upcoming') {
          return e.date >= todayStr;
        }
        if (timeFilter === 'past') {
          return e.date < todayStr;
        }
        return true;
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [siteData.events, categoryFilter, timeFilter, todayStr]);

  const cardCls = getCardClassName(siteData.theme.cardStyle);

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = calendarMonth.toLocaleDateString(lang === 'gu' ? 'gu-IN' : 'en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const eventsByDate = useMemo(() => {
    const map: Record<string, typeof filteredEvents> = {};
    siteData.events
      .filter((e) => e.published)
      .filter((e) => categoryFilter === 'all' || e.category === categoryFilter)
      .forEach((evt) => {
        if (!map[evt.date]) {
          map[evt.date] = [];
        }
        map[evt.date].push(evt);
      });
    return map;
  }, [siteData.events, categoryFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <SectionHeading title={ui.upcomingEvents} subtitle={t(siteData.schoolInfo.schoolName)} />

      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'upcoming', 'past'] as const).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeFilter(tf)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors ${
                timeFilter === tf
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'bg-[var(--site-surface)] border border-[var(--site-border)] text-stone-700 dark:text-slate-300'
              }`}
            >
              {tf === 'all' ? ui.all : tf === 'upcoming' ? ui.upcoming : ui.past}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border ${
              viewMode === 'list'
                ? 'bg-[var(--brand-primary)] text-white border-transparent'
                : 'bg-[var(--site-surface)] border-[var(--site-border)] text-stone-700 dark:text-slate-300'
            }`}
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ui.listView}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('calendar')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border ${
              viewMode === 'calendar'
                ? 'bg-[var(--brand-primary)] text-white border-transparent'
                : 'bg-[var(--site-surface)] border-[var(--site-border)] text-stone-700 dark:text-slate-300'
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ui.calendarView}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setCategoryFilter('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
            categoryFilter === 'all'
              ? 'bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900'
              : 'bg-[var(--site-surface)] border border-[var(--site-border)] text-stone-700 dark:text-slate-300'
          }`}
        >
          {ui.allCategories}
        </button>
        {CATEGORY_KEYS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              categoryFilter === cat
                ? 'bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900'
                : 'bg-[var(--site-surface)] border border-[var(--site-border)] text-stone-700 dark:text-slate-300'
            }`}
          >
            {t(EVENT_CATEGORY_LABELS[cat])}
          </button>
        ))}
      </div>

      {viewMode === 'list' ? (
        filteredEvents.length === 0 ? (
          <div className={`p-8 text-center space-y-2 ${cardCls}`}>
            <h3 className="text-lg font-semibold font-sans">{ui.noResultsTitle}</h3>
            <p className="text-sm text-stone-600 dark:text-slate-400">{ui.noResultsBody}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt) => {
              const attachmentHref = resolveMediaUrl(evt.attachmentUrl);
              return (
                <article key={evt.id} className={`overflow-hidden flex flex-col ${cardCls}`}>
                  {evt.image && (
                    <div className="aspect-[16/10] overflow-hidden border-b border-[var(--site-border)]">
                      <SafeImage
                        src={evt.image}
                        alt={t(evt.title)}
                        fallbackTitle={t(evt.title)}
                      />
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
                        <span>{t(EVENT_CATEGORY_LABELS[evt.category])}</span>
                        <span className="font-mono-tabular font-semibold text-[var(--brand-primary)]">
                          {evt.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
                        {t(evt.title)}
                      </h3>
                      <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                        {t(evt.description)}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[var(--site-border)] space-y-2 text-xs text-stone-500 dark:text-slate-400">
                      {evt.time && <p>{evt.time}</p>}
                      <p className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t(evt.location)}</span>
                      </p>
                      {attachmentHref && (
                        <div>
                          <a
                            href={attachmentHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--brand-primary)] font-medium hover:underline"
                          >
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{ui.viewPdf}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        <div className={`p-4 sm:p-6 space-y-4 ${cardCls}`}>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
              aria-label="Previous month"
              className="p-2 border border-[var(--site-border)] rounded-md hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <h3 className="font-editorial text-lg sm:text-xl font-semibold text-stone-900 dark:text-slate-100">
              {monthLabel}
            </h3>
            <button
              type="button"
              onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
              aria-label="Next month"
              className="p-2 border border-[var(--site-border)] rounded-md hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[600px] grid grid-cols-7 border-t border-l border-[var(--site-border)]">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div
                  key={d}
                  className="p-2 text-xs font-semibold text-stone-500 dark:text-slate-400 border-r border-b border-[var(--site-border)] bg-stone-50 dark:bg-slate-900/60 text-center"
                >
                  {d}
                </div>
              ))}
              {Array.from({ length: firstWeekday }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="min-h-[96px] p-2 border-r border-b border-[var(--site-border)] bg-stone-50/40 dark:bg-slate-950/30"
                />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const dayEvents = eventsByDate[dateKey] ?? [];
                return (
                  <div
                    key={dateKey}
                    className={`min-h-[96px] p-2 border-r border-b border-[var(--site-border)] ${
                      dateKey === todayStr ? 'bg-blue-50/50 dark:bg-blue-950/30' : ''
                    }`}
                  >
                    <p className="text-xs font-mono-tabular font-semibold text-stone-700 dark:text-slate-300 mb-1">
                      {dayNum}
                    </p>
                    <div className="space-y-1">
                      {dayEvents.map((ev) => (
                        <div
                          key={ev.id}
                          className="text-[11px] leading-tight p-1 rounded bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] font-medium"
                          title={`${t(ev.title)} (${ev.time})`}
                        >
                          {t(ev.title)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
