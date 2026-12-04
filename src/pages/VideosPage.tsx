import React, { useMemo, useState } from 'react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { getCardClassName } from '../lib/cardClass';
import { parseYouTubeUrl } from '../lib/youtube';
import { VIDEO_CATEGORY_LABELS } from '../data/translations';
import type { VideoCategory } from '../types/site';

const CATEGORY_KEYS = Object.keys(VIDEO_CATEGORY_LABELS) as VideoCategory[];

export const VideosPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<'all' | VideoCategory>('all');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const publishedVideos = useMemo(() => {
    return [...siteData.videos]
      .filter((v) => v.published)
      .filter((v) => selectedCategory === 'all' || v.category === selectedCategory)
      .sort((a, b) => a.order - b.order);
  }, [siteData.videos, selectedCategory]);

  const activeVideo = useMemo(() => {
    if (activeVideoId) {
      return publishedVideos.find((v) => v.id === activeVideoId) ?? publishedVideos[0];
    }
    return publishedVideos.find((v) => v.featured) ?? publishedVideos[0];
  }, [publishedVideos, activeVideoId]);

  const parsedActive = activeVideo
    ? parseYouTubeUrl(activeVideo.videoId || activeVideo.youtubeUrl)
    : null;

  const cardCls = getCardClassName(siteData.theme.cardStyle);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex-1">
          <SectionHeading
            title={ui.youtubeShowcase}
            subtitle={t(siteData.schoolInfo.schoolName)}
          />
        </div>
        <a
          href={siteData.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-[var(--site-border)] rounded-[var(--btn-radius)] bg-[var(--site-surface)] text-stone-900 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 mb-8"
        >
          <Youtube className="w-4 h-4 text-red-600" aria-hidden="true" />
          <span>{ui.officialChannel}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Category Filter */}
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
            {t(VIDEO_CATEGORY_LABELS[cat])}
          </button>
        ))}
      </div>

      {/* Featured Player */}
      {activeVideo && (
        <div className={`p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${cardCls}`}>
          <div className="lg:col-span-7">
            {parsedActive?.valid ? (
              <div className="aspect-video rounded-lg overflow-hidden border border-[var(--site-border)] bg-black">
                <iframe
                  src={parsedActive.embedUrl}
                  title={t(activeVideo.title)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="aspect-video rounded-lg border border-[var(--site-border)] bg-stone-100 dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <Youtube className="w-12 h-12 text-red-600" aria-hidden="true" />
                <p className="text-sm text-stone-600 dark:text-slate-300 max-w-md">
                  {t(activeVideo.description)}
                </p>
                <a
                  href={siteData.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>{ui.officialChannel}</span>
                </a>
              </div>
            )}
          </div>
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs text-stone-500 dark:text-slate-400">
              {t(VIDEO_CATEGORY_LABELS[activeVideo.category])} ·{' '}
              <span className="font-mono-tabular">{activeVideo.date}</span>
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
              {t(activeVideo.title)}
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
              {t(activeVideo.description)}
            </p>
            <div className="pt-2">
              <a
                href={parsedActive?.valid ? parsedActive.watchUrl : siteData.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
              >
                <span>{ui.watchOnYoutube}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Video Grid */}
      {publishedVideos.length === 0 ? (
        <div className={`p-8 text-center ${cardCls}`}>
          <p className="text-sm text-stone-600 dark:text-slate-400">{ui.noResultsTitle}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedVideos.map((vid) => {
            const parsed = parseYouTubeUrl(vid.videoId || vid.youtubeUrl);
            return (
              <article key={vid.id} className={`overflow-hidden flex flex-col ${cardCls}`}>
                <button
                  type="button"
                  onClick={() => setActiveVideoId(vid.id)}
                  className="relative aspect-video bg-stone-100 dark:bg-slate-900 overflow-hidden group text-left"
                >
                  {parsed.valid ? (
                    <img
                      src={parsed.thumbnailUrl}
                      alt={t(vid.title)}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                      <Youtube className="w-10 h-10 text-red-600 mb-2" aria-hidden="true" />
                      <span className="text-xs text-stone-500 dark:text-slate-400">
                        @modelschool2089
                      </span>
                    </div>
                  )}
                  <span className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                    <span className="w-12 h-12 rounded-full bg-white/95 text-stone-900 flex items-center justify-center shadow">
                      <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      {t(VIDEO_CATEGORY_LABELS[vid.category])} ·{' '}
                      <span className="font-mono-tabular">{vid.date}</span>
                    </p>
                    <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100 font-sans">
                      {t(vid.title)}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-slate-300 line-clamp-2">
                      {t(vid.description)}
                    </p>
                  </div>
                  <a
                    href={parsed.valid ? parsed.watchUrl : siteData.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
                  >
                    <span>{ui.watchOnYoutube}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
