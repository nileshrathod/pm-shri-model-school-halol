import React, { useMemo, useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { getCardClassName } from '../lib/cardClass';
import { DOCUMENT_CATEGORY_LABELS } from '../data/translations';
import { resolveMediaUrl } from '../lib/assets';
import type { DocumentCategory, DocumentItem } from '../types/site';

const CATEGORY_KEYS = Object.keys(DOCUMENT_CATEGORY_LABELS) as DocumentCategory[];

export const DocumentsPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<'all' | DocumentCategory>('all');
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  const docs = useMemo(() => {
    return [...siteData.documents]
      .filter((d) => d.published)
      .filter((d) => selectedCategory === 'all' || d.category === selectedCategory)
      .sort((a, b) => a.order - b.order);
  }, [siteData.documents, selectedCategory]);

  const cardCls = getCardClassName(siteData.theme.cardStyle);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SectionHeading
        title={t({ en: 'School Documents & Circulars (PDF)', gu: 'શાળા દસ્તાવેજો અને પરિપત્રો (PDF)' })}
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
            {t(DOCUMENT_CATEGORY_LABELS[cat])}
          </button>
        ))}
      </div>

      {docs.length === 0 ? (
        <div className={`p-8 text-center ${cardCls}`}>
          <p className="text-sm text-stone-600 dark:text-slate-400">{ui.noResultsTitle}</p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-[var(--card-radius)] bg-[var(--site-surface)]">
          {docs.map((doc) => {
            const resolvedUrl = resolveMediaUrl(doc.fileUrl);
            const hasFile = Boolean(resolvedUrl);

            return (
              <div
                key={doc.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                    <span className="font-semibold text-[var(--brand-primary)]">
                      {t(DOCUMENT_CATEGORY_LABELS[doc.category])}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{doc.date}</span>
                    {doc.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--brand-accent)] font-medium">
                          {ui.featured}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
                    <span>{t(doc.title)}</span>
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                    {t(doc.description)}
                  </p>
                  {!hasFile && (
                    <p className="text-xs text-amber-700 dark:text-amber-300 pt-1">
                      {ui.pdfPlaceholderNote}
                    </p>
                  )}
                </div>

                {hasFile && (
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(doc)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[var(--site-border)] rounded-[var(--btn-radius)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{ui.viewPdf}</span>
                    </button>
                    <a
                      href={resolvedUrl}
                      download={doc.fileName || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{ui.downloadPdf}</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* PDF Preview Modal */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(previewDoc.title)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div className="max-w-5xl w-full h-[85vh] bg-[var(--site-surface)] rounded-lg border border-[var(--site-border)] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--site-border)]">
              <p className="text-sm font-semibold text-stone-900 dark:text-slate-100 truncate">
                {t(previewDoc.title)}
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={resolveMediaUrl(previewDoc.fileUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[var(--brand-primary)] hover:underline px-2 py-1"
                >
                  {ui.downloadPdf}
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label={ui.close}
                  className="p-1.5 rounded hover:bg-stone-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <iframe
              src={resolveMediaUrl(previewDoc.fileUrl)}
              title={t(previewDoc.title)}
              className="flex-1 w-full bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};
