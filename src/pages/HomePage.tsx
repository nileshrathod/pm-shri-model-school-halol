import React from 'react';
import { ArrowRight, Calendar, ExternalLink, FileText, MapPin, Play, Youtube } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Link } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { getCardClassName } from '../lib/cardClass';
import {
  ACHIEVEMENT_CATEGORY_LABELS,
  EVENT_CATEGORY_LABELS,
  GALLERY_CATEGORY_LABELS,
  NEWS_CATEGORY_LABELS,
  VIDEO_CATEGORY_LABELS,
} from '../data/translations';
import { parseYouTubeUrl } from '../lib/youtube';

export const HomePage: React.FC = () => {
  const { lang, t, ui, siteData } = useSite();
  const { homepage, schoolInfo, theme } = siteData;

  const publishedNews = [...siteData.news]
    .filter((n) => n.published)
    .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date));

  const leadNews = publishedNews.find((n) => n.featured) ?? publishedNews[0];
  const secondaryNews = publishedNews.filter((n) => n.id !== leadNews?.id).slice(0, 3);

  const publishedAnnouncements = [...siteData.announcements]
    .filter((a) => a.published)
    .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date))
    .slice(0, 4);

  const publishedEvents = [...siteData.events]
    .filter((e) => e.published)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  const publishedAchievements = [...siteData.achievements]
    .filter((a) => a.published)
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);

  const featuredPhotos = [...siteData.galleryPhotos]
    .sort((a, b) => a.order - b.order)
    .filter((p) => p.featured)
    .slice(0, 4);

  const publishedVideos = [...siteData.videos]
    .filter((v) => v.published)
    .sort((a, b) => a.order - b.order);
  const featuredVideo = publishedVideos.find((v) => v.featured) ?? publishedVideos[0];
  const featuredParsedVideo = featuredVideo
    ? parseYouTubeUrl(featuredVideo.videoId || featuredVideo.youtubeUrl)
    : null;

  const cardCls = getCardClassName(theme.cardStyle);

  return (
    <div>
      {/* 1. Institutional Hero Section */}
      <section className="border-b border-[var(--site-border)] bg-[var(--site-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-mono-tabular tracking-wide text-stone-600 dark:text-slate-400">
                {t(homepage.heroKicker)}
              </p>

              <div className="space-y-2">
                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-slate-50 leading-tight">
                  {t(homepage.heroTitle)}
                </h1>
                <p className="text-sm sm:text-base font-medium text-[var(--brand-accent)]">
                  {lang === 'en' ? schoolInfo.schoolName.gu : schoolInfo.schoolName.en}
                </p>
              </div>

              <p className="text-base sm:text-lg text-stone-600 dark:text-slate-300 max-w-xl leading-relaxed">
                {t(homepage.heroSubtitle)}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/about"
                  className="site-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                >
                  <span>{t(homepage.primaryCtaLabel)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/videos"
                  className="site-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-[var(--site-border)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{t(homepage.secondaryCtaLabel)}</span>
                </Link>
              </div>
            </div>

            {/* Hero Photograph Column */}
            <div className="lg:col-span-6">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-[var(--card-radius)] overflow-hidden border border-[var(--site-border)] bg-stone-100 dark:bg-slate-800">
                <SafeImage
                  src={homepage.heroImage}
                  alt={t(schoolInfo.schoolName)}
                  fallbackTitle={t(schoolInfo.schoolName)}
                  lazy={false}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 sm:p-5">
                  <p className="text-xs sm:text-sm text-white/95 font-medium">
                    {t(schoolInfo.locationSummary)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Institutional Strip (Full Width below Hero Split) */}
          <dl className="mt-10 pt-6 border-t border-[var(--site-border)] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.udiseLabel}</dt>
              <dd className="mt-1 text-base sm:text-lg font-semibold font-mono-tabular text-stone-900 dark:text-slate-100">
                {schoolInfo.udiseCode}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.establishedLabel}</dt>
              <dd className="mt-1 text-base sm:text-lg font-semibold font-mono-tabular text-stone-900 dark:text-slate-100">
                {schoolInfo.establishedYear}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.classesLabel}</dt>
              <dd className="mt-1 text-base sm:text-lg font-semibold text-stone-900 dark:text-slate-100">
                {t(schoolInfo.classesTaught)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-slate-400">{ui.mediumLabel}</dt>
              <dd className="mt-1 text-base sm:text-lg font-semibold text-stone-900 dark:text-slate-100">
                {t(schoolInfo.mediumOfInstruction)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Latest Announcements & Notices */}
      {homepage.showAnnouncements && publishedAnnouncements.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeading
            title={ui.latestAnnouncements}
            actionLabel={ui.readMore}
            actionTo="/news"
          />
          <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-[var(--card-radius)] bg-[var(--site-surface)]">
            {publishedAnnouncements.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                    <span className="font-mono-tabular">{item.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(NEWS_CATEGORY_LABELS[item.category])}</span>
                    {item.urgent && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[var(--brand-accent)]">
                          {ui.urgent}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100 font-sans">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                    {t(item.content)}
                  </p>
                </div>
                {item.attachmentUrl && (
                  <a
                    href={item.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[var(--site-border)] rounded-[var(--btn-radius)] text-[var(--brand-primary)] hover:bg-stone-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{ui.viewPdf}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. About & PM SHRI Institutional Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium tracking-wide text-[var(--brand-primary)]">
              {ui.pmShriHeading}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-slate-100">
              {t(homepage.aboutSectionHeading)}
            </h2>
            <p className="text-base text-stone-700 dark:text-slate-300 leading-relaxed">
              {t(schoolInfo.aboutIntro)}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
              >
                <span>{ui.exploreSchool}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700 dark:text-slate-200 hover:underline"
              >
                <span>{ui.academicsHeading}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={`lg:col-span-5 p-6 sm:p-8 ${cardCls}`}>
            <blockquote className="font-editorial italic text-lg sm:text-xl text-stone-800 dark:text-slate-200 leading-relaxed">
              “{t(homepage.featuredQuote)}”
            </blockquote>
            <div className="mt-5 pt-4 border-t border-[var(--site-border)] text-xs text-stone-500 dark:text-slate-400 space-y-1">
              <p className="font-semibold text-stone-800 dark:text-slate-200">
                {t(schoolInfo.principalName)}
              </p>
              <p>{t(schoolInfo.principalDesignation)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Academic Highlights */}
      {homepage.showAcademics && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeading
            title={ui.academicHighlights}
            actionLabel={ui.academicsHeading}
            actionTo="/academics"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {schoolInfo.academicStreams.map((stream) => (
              <div key={stream.id} className={`p-6 flex flex-col justify-between ${cardCls}`}>
                <div>
                  <p className="text-xs font-medium text-[var(--brand-accent)] mb-2">
                    {t(stream.grades)}
                  </p>
                  <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 mb-2 font-sans">
                    {t(stream.title)}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                    {t(stream.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Divya Bhaskar-inspired Latest News Section (3-tier salience) */}
      {homepage.showNews && publishedNews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeading
            title={ui.latestNews}
            actionLabel={ui.backToList}
            actionTo="/news"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {leadNews && (
              <article className={`lg:col-span-7 overflow-hidden flex flex-col ${cardCls}`}>
                <Link to={`/news/${leadNews.slug}`} className="block aspect-[16/9] overflow-hidden">
                  <SafeImage
                    src={leadNews.image}
                    alt={t(leadNews.title)}
                    fallbackTitle={t(leadNews.title)}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                      <span className="font-medium text-[var(--brand-primary)]">
                        {t(NEWS_CATEGORY_LABELS[leadNews.category])}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{leadNews.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(leadNews.author)}</span>
                    </div>
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-stone-900 dark:text-slate-100 leading-snug">
                      <Link to={`/news/${leadNews.slug}`} className="hover:underline">
                        {t(leadNews.title)}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
                      {t(leadNews.summary)}
                    </p>
                  </div>
                  <Link
                    to={`/news/${leadNews.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
                  >
                    <span>{ui.readMore}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )}

            <div className="lg:col-span-5 divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-[var(--card-radius)] bg-[var(--site-surface)]">
              {secondaryNews.map((item) => (
                <article key={item.id} className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                    <span className="font-medium text-[var(--brand-accent)]">
                      {t(NEWS_CATEGORY_LABELS[item.category])}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.date}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans leading-snug">
                    <Link to={`/news/${item.slug}`} className="hover:underline">
                      {t(item.title)}
                    </Link>
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-300 line-clamp-2">
                    {t(item.summary)}
                  </p>
                </article>
              ))}
              {secondaryNews.length === 0 && (
                <div className="p-6 text-sm text-stone-500 dark:text-slate-400">
                  {t(schoolInfo.aboutIntro)}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 6. Featured Achievements */}
      {homepage.showAchievements && publishedAchievements.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeading
            title={ui.featuredAchievements}
            actionLabel={ui.readMore}
            actionTo="/achievements"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publishedAchievements.map((ach) => (
              <article key={ach.id} className={`overflow-hidden flex flex-col ${cardCls}`}>
                <div className="aspect-[4/3] overflow-hidden border-b border-[var(--site-border)]">
                  <SafeImage
                    src={ach.image}
                    alt={t(ach.title)}
                    fallbackTitle={t(ach.title)}
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                    <span>{t(ACHIEVEMENT_CATEGORY_LABELS[ach.category])}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{ach.date.slice(0, 4)}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
                    {t(ach.title)}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                    {t(ach.description)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 7. Upcoming Events */}
      {homepage.showEvents && publishedEvents.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeading
            title={ui.upcomingEvents}
            actionLabel={ui.calendarView}
            actionTo="/events"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publishedEvents.map((evt) => (
              <article key={evt.id} className={`p-5 space-y-3 ${cardCls}`}>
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
                <div className="pt-2 border-t border-[var(--site-border)] text-xs text-stone-500 dark:text-slate-400 space-y-1">
                  {evt.time && (
                    <p className="inline-flex items-center gap-1.5 mr-3">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{evt.time}</span>
                    </p>
                  )}
                  <p className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t(evt.location)}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 8. Featured Gallery */}
      {homepage.showGallery && featuredPhotos.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeading
            title={ui.featuredGallery}
            actionLabel={ui.photosHeading}
            actionTo="/gallery"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredPhotos.map((photo) => (
              <Link
                key={photo.id}
                to="/gallery"
                className={`group overflow-hidden block ${cardCls}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={photo.imageUrl}
                    alt={t(photo.alt)}
                    fallbackTitle={t(photo.title)}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {t(GALLERY_CATEGORY_LABELS[photo.category])}
                  </p>
                  <p className="text-sm font-semibold text-stone-900 dark:text-slate-100 mt-0.5 truncate">
                    {t(photo.title)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 9. YouTube Video Showcase */}
      {homepage.showVideos && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-16">
          <SectionHeading
            title={ui.youtubeShowcase}
            actionLabel={ui.viewAllVideos}
            actionTo="/videos"
          />
          <div className={`p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${cardCls}`}>
            <div className="lg:col-span-7">
              {featuredParsedVideo?.valid ? (
                <div className="aspect-video w-full rounded-lg overflow-hidden border border-[var(--site-border)] bg-black">
                  <iframe
                    src={featuredParsedVideo.embedUrl}
                    title={featuredVideo ? t(featuredVideo.title) : 'School Video'}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <div className="aspect-video w-full rounded-lg border border-[var(--site-border)] bg-stone-100 dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <Youtube className="w-12 h-12 text-red-600" aria-hidden="true" />
                  <div className="max-w-md space-y-1.5">
                    <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
                      {featuredVideo ? t(featuredVideo.title) : ui.officialChannel}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-slate-300">
                      {featuredVideo ? t(featuredVideo.description) : ''}
                    </p>
                  </div>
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
            <div className="lg:col-span-5 space-y-4">
              {featuredVideo && (
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {t(VIDEO_CATEGORY_LABELS[featuredVideo.category])} ·{' '}
                  <span className="font-mono-tabular">{featuredVideo.date}</span>
                </p>
              )}
              <h3 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
                {featuredVideo ? t(featuredVideo.title) : ui.officialChannel}
              </h3>
              <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
                {featuredVideo ? t(featuredVideo.description) : ''}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/videos"
                  className="site-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium"
                >
                  <span>{ui.viewAllVideos}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteData.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[var(--site-border)] rounded-[var(--btn-radius)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800"
                >
                  <Youtube className="w-4 h-4 text-red-600" aria-hidden="true" />
                  <span>@modelschool2089</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
