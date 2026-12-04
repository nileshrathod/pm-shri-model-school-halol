import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { getCardClassName } from '../lib/cardClass';
import { GALLERY_CATEGORY_LABELS } from '../data/translations';
import type { GalleryCategory } from '../types/site';

const CATEGORY_KEYS = Object.keys(GALLERY_CATEGORY_LABELS) as GalleryCategory[];

export const GalleryPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const albums = useMemo(
    () => [...siteData.galleryAlbums].sort((a, b) => a.order - b.order),
    [siteData.galleryAlbums]
  );

  const photos = useMemo(() => {
    return [...siteData.galleryPhotos]
      .filter((p) => selectedAlbumId === 'all' || p.albumId === selectedAlbumId)
      .filter((p) => selectedCategory === 'all' || p.category === selectedCategory)
      .sort((a, b) => a.order - b.order);
  }, [siteData.galleryPhotos, selectedAlbumId, selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % Math.max(photos.length, 1)
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % Math.max(photos.length, 1)
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, photos.length]);

  const cardCls = getCardClassName(siteData.theme.cardStyle);
  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SectionHeading title={ui.featuredGallery} subtitle={t(siteData.schoolInfo.schoolName)} />

      {/* Albums Strip */}
      {albums.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-stone-900 dark:text-slate-100 font-sans">
            {ui.albumsHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {albums.map((album) => {
              const count = siteData.galleryPhotos.filter((p) => p.albumId === album.id).length;
              const isSelected = selectedAlbumId === album.id;
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => setSelectedAlbumId(isSelected ? 'all' : album.id)}
                  className={`text-left overflow-hidden flex items-stretch transition-all ${cardCls} ${
                    isSelected ? 'ring-2 ring-[var(--brand-primary)]' : ''
                  }`}
                >
                  <div className="w-28 sm:w-32 shrink-0 bg-stone-100 dark:bg-slate-800">
                    <SafeImage
                      src={album.coverImage}
                      alt={t(album.title)}
                      fallbackTitle={t(album.title)}
                    />
                  </div>
                  <div className="p-4 flex-1 space-y-1">
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      {t(GALLERY_CATEGORY_LABELS[album.category])} ·{' '}
                      <span className="font-mono-tabular">{count}</span>
                    </p>
                    <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100 font-sans">
                      {t(album.title)}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-slate-300 line-clamp-2">
                      {t(album.description)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Category Filters */}
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedAlbumId('all');
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              selectedCategory === 'all' && selectedAlbumId === 'all'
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
              {t(GALLERY_CATEGORY_LABELS[cat])}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        {photos.length === 0 ? (
          <div className={`p-8 text-center ${cardCls}`}>
            <p className="text-sm text-stone-600 dark:text-slate-400">{ui.noResultsTitle}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`group text-left overflow-hidden flex flex-col ${cardCls}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--site-border)]">
                  <SafeImage
                    src={photo.imageUrl}
                    alt={t(photo.alt)}
                    fallbackTitle={t(photo.title)}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {t(GALLERY_CATEGORY_LABELS[photo.category])}
                  </p>
                  <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100 font-sans">
                    {t(photo.title)}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 line-clamp-2">
                    {t(photo.caption)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div className="max-w-4xl w-full bg-[var(--site-surface)] rounded-lg overflow-hidden border border-[var(--site-border)]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--site-border)]">
              <p className="text-sm font-semibold text-stone-900 dark:text-slate-100 truncate">
                {t(activePhoto.title)}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={ui.close}
                className="p-2 rounded-md hover:bg-stone-100 dark:hover:bg-slate-800 text-stone-700 dark:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative bg-black max-h-[70vh] aspect-[16/10] flex items-center justify-center">
              <SafeImage
                src={activePhoto.imageUrl}
                alt={t(activePhoto.alt)}
                fallbackTitle={t(activePhoto.title)}
                lazy={false}
                className="max-h-[70vh] w-full object-contain"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + photos.length) % photos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-4 text-sm text-stone-600 dark:text-slate-300">
              {t(activePhoto.caption)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
