import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Link } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { NEWS_CATEGORY_LABELS } from '../data/translations';
import { resolveMediaUrl } from '../lib/assets';

interface NewsDetailPageProps {
  slug: string;
}

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ slug }) => {
  const { t, ui, siteData } = useSite();
  let decodedSlug = slug;
  try {
    decodedSlug = decodeURIComponent(slug);
  } catch {
    decodedSlug = slug;
  }
  const article = siteData.news.find((n) => n.slug === decodedSlug && n.published);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {ui.pageNotFoundTitle}
        </h1>
        <p className="text-sm text-stone-600 dark:text-slate-400">{ui.pageNotFoundBody}</p>
        <Link
          to="/news"
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{ui.backToList}</span>
        </Link>
      </div>
    );
  }

  const paragraphs = t(article.content)
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean);

  const attachmentHref = resolveMediaUrl(article.attachmentUrl);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <Link
        to="/news"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--brand-primary)] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{ui.backToList}</span>
      </Link>

      <header className="space-y-4 border-b border-[var(--site-border)] pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
          <span className="font-semibold text-[var(--brand-primary)]">
            {t(NEWS_CATEGORY_LABELS[article.category])}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{t(article.author)}</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-stone-900 dark:text-slate-100 leading-tight">
          {t(article.title)}
        </h1>

        <p className="text-base sm:text-lg text-stone-600 dark:text-slate-300 leading-relaxed">
          {t(article.summary)}
        </p>
      </header>

      {article.image && (
        <figure className="space-y-2">
          <div className="aspect-[16/9] rounded-[var(--card-radius)] overflow-hidden border border-[var(--site-border)]">
            <SafeImage
              src={article.image}
              alt={t(article.title)}
              fallbackTitle={t(article.title)}
              lazy={false}
            />
          </div>
          <figcaption className="text-xs text-stone-500 dark:text-slate-400 italic">
            {t(article.title)}
          </figcaption>
        </figure>
      )}

      <div className="space-y-5 text-base sm:text-lg text-stone-800 dark:text-slate-200 leading-relaxed max-w-prose">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {attachmentHref && (
        <div className="pt-4 border-t border-[var(--site-border)]">
          <a
            href={attachmentHref}
            target="_blank"
            rel="noopener noreferrer"
            className="site-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>{ui.viewPdf}</span>
          </a>
        </div>
      )}
    </article>
  );
};
