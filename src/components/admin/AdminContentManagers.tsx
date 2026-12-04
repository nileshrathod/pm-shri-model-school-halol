import React, { useState } from 'react';
import { ArrowDown, ArrowUp, ExternalLink, Eye, FileText, Plus, Save, Upload, Youtube } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { Link } from '../../lib/router';
import { parseYouTubeUrl } from '../../lib/youtube';
import { resolveMediaUrl } from '../../lib/assets';
import { SafeImage } from '../SafeImage';
import {
  ACHIEVEMENT_CATEGORY_LABELS,
  DOCUMENT_CATEGORY_LABELS,
  EVENT_CATEGORY_LABELS,
  GALLERY_CATEGORY_LABELS,
  NEWS_CATEGORY_LABELS,
  VIDEO_CATEGORY_LABELS,
} from '../../data/translations';
import { BilingualInput, ConfirmDeleteButton, ImagePickerField } from './AdminHelpers';
import type {
  AchievementCategory,
  AchievementItem,
  AnnouncementItem,
  DocumentCategory,
  DocumentItem,
  EventCategory,
  EventItem,
  GalleryAlbum,
  GalleryCategory,
  GalleryPhoto,
  NewsCategory,
  NewsItem,
  VideoCategory,
  VideoItem,
} from '../../types/site';

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `entry-${Date.now()}`
  );
}

const inputCls =
  'w-full px-3 py-2 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100';

// ==========================================
// 1. News & Articles Manager
// ==========================================
export const AdminNewsManager: React.FC = () => {
  const { lang, t, ui, siteData, updateSiteData } = useSite();
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [search, setSearch] = useState('');

  const items = [...siteData.news]
    .filter((n) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return n.title.en.toLowerCase().includes(q) || n.title.gu.toLowerCase().includes(q);
    })
    .sort((a, b) => a.order - b.order);

  const startNew = () => {
    setEditing({
      id: `news-${Date.now()}`,
      slug: `school-news-${Date.now()}`,
      title: { en: '', gu: '' },
      summary: { en: '', gu: '' },
      content: { en: '', gu: '' },
      category: 'school-news',
      date: new Date().toISOString().slice(0, 10),
      image: 'asset:campus-hero',
      attachmentUrl: '',
      featured: false,
      published: false,
      order: siteData.news.length + 1,
      author: { en: 'School Editorial Desk', gu: 'શાળા સમાચાર વિભાગ' },
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const finalized: NewsItem = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.title.en),
    };
    updateSiteData((prev) => {
      const exists = prev.news.some((n) => n.id === finalized.id);
      const next = exists
        ? prev.news.map((n) => (n.id === finalized.id ? finalized : n))
        : [...prev.news, finalized];
      return { ...prev, news: next };
    });
    setEditing(null);
  };

  const moveItem = (id: string, delta: -1 | 1) => {
    const ordered = [...siteData.news].sort((a, b) => a.order - b.order);
    const idx = ordered.findIndex((i) => i.id === id);
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= ordered.length) return;
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(target, 0, moved);
    updateSiteData((prev) => ({
      ...prev,
      news: ordered.map((item, i) => ({ ...item, order: i + 1 })),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'સમાચાર અને લેખોનું સંચાલન' : 'News & Articles Management'}
        </h2>
        <button
          type="button"
          onClick={startNew}
          className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{ui.addNew}</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={handleSave}
          className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-5"
        >
          <BilingualInput
            label={lang === 'gu' ? 'સમાચાર શીર્ષક' : 'Article Title'}
            value={editing.title}
            onChange={(title) => setEditing({ ...editing, title })}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as NewsCategory })
                }
                className={inputCls}
              >
                {(Object.keys(NEWS_CATEGORY_LABELS) as NewsCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {t(NEWS_CATEGORY_LABELS[cat])}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">URL Slug</label>
              <input
                type="text"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <BilingualInput
            label={lang === 'gu' ? 'ટૂંકો સારાંશ' : 'Short Summary'}
            value={editing.summary}
            onChange={(summary) => setEditing({ ...editing, summary })}
            multiline
            rows={2}
          />
          <BilingualInput
            label={lang === 'gu' ? 'સંપૂર્ણ વિગત' : 'Full Article Content'}
            value={editing.content}
            onChange={(content) => setEditing({ ...editing, content })}
            multiline
            rows={5}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'લેખક / વિભાગ' : 'Author / Department'}
            value={editing.author}
            onChange={(author) => setEditing({ ...editing, author })}
          />
          <ImagePickerField
            label={lang === 'gu' ? 'લેખનો ફોટો (વૈકલ્પિક)' : 'Article Image (Optional)'}
            value={editing.image}
            onChange={(image) => setEditing({ ...editing, image })}
            lang={lang}
          />
          <div>
            <label className="block text-xs font-semibold mb-1">
              {lang === 'gu' ? 'PDF જોડાણ પાથ (વૈકલ્પિક)' : 'Optional PDF Attachment Path'}
            </label>
            <input
              type="text"
              value={editing.attachmentUrl}
              onChange={(e) => setEditing({ ...editing, attachmentUrl: e.target.value })}
              placeholder="documents/circular.pdf"
              className={inputCls}
            />
          </div>
          <div className="flex flex-wrap gap-6">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>{ui.published}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span>{ui.featured}</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="site-btn-primary inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{ui.saveChanges}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      ) : (
        <>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className={`${inputCls} max-w-sm`}
          />
          <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                    <span className="font-mono-tabular">{item.date}</span>
                    <span>·</span>
                    <span>{t(NEWS_CATEGORY_LABELS[item.category])}</span>
                    <span>·</span>
                    <span className={item.published ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}>
                      {item.published ? ui.published : ui.draft}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                    {t(item.title)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveItem(item.id, -1)}
                    disabled={idx === 0}
                    className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(item.id, 1)}
                    disabled={idx === items.length - 1}
                    className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteData((prev) => ({
                        ...prev,
                        news: prev.news.map((n) =>
                          n.id === item.id ? { ...n, published: !n.published } : n
                        ),
                      }))
                    }
                    className="px-2.5 py-1.5 text-xs border border-[var(--site-border)] rounded-md"
                  >
                    {item.published ? ui.unpublish : ui.publish}
                  </button>
                  {item.published && (
                    <Link
                      to={`/news/${item.slug}`}
                      className="px-2.5 py-1.5 text-xs border border-[var(--site-border)] rounded-md inline-flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                  >
                    {ui.edit}
                  </button>
                  <ConfirmDeleteButton
                    labelDelete={ui.delete}
                    labelConfirm={ui.confirmDelete}
                    labelCancel={ui.cancel}
                    onConfirm={() =>
                      updateSiteData((prev) => ({
                        ...prev,
                        news: prev.news.filter((n) => n.id !== item.id),
                      }))
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ==========================================
// 2. Announcements & Notices Manager
// ==========================================
export const AdminAnnouncementsManager: React.FC = () => {
  const { lang, t, ui, siteData, updateSiteData } = useSite();
  const [editing, setEditing] = useState<AnnouncementItem | null>(null);

  const items = [...siteData.announcements].sort((a, b) => a.order - b.order);

  const startNew = () => {
    setEditing({
      id: `ann-${Date.now()}`,
      title: { en: '', gu: '' },
      content: { en: '', gu: '' },
      category: 'general-notices',
      date: new Date().toISOString().slice(0, 10),
      attachmentUrl: '',
      urgent: false,
      published: true,
      order: siteData.announcements.length + 1,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateSiteData((prev) => {
      const exists = prev.announcements.some((a) => a.id === editing.id);
      const next = exists
        ? prev.announcements.map((a) => (a.id === editing.id ? editing : a))
        : [...prev.announcements, editing];
      return { ...prev, announcements: next };
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'જાહેરાતો અને સૂચનાઓ' : 'Announcements & Notices'}
        </h2>
        <button
          type="button"
          onClick={startNew}
          className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{ui.addNew}</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={handleSave}
          className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
        >
          <BilingualInput
            label={lang === 'gu' ? 'સૂચના શીર્ષક' : 'Notice Title'}
            value={editing.title}
            onChange={(title) => setEditing({ ...editing, title })}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'સૂચના વિગત' : 'Notice Content'}
            value={editing.content}
            onChange={(content) => setEditing({ ...editing, content })}
            multiline
            rows={3}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as NewsCategory })
                }
                className={inputCls}
              >
                {(Object.keys(NEWS_CATEGORY_LABELS) as NewsCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {t(NEWS_CATEGORY_LABELS[cat])}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">PDF Path (Optional)</label>
              <input
                type="text"
                value={editing.attachmentUrl}
                onChange={(e) => setEditing({ ...editing, attachmentUrl: e.target.value })}
                placeholder="documents/notice.pdf"
                className={inputCls}
              />
            </div>
          </div>
          <div className="flex gap-6">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>{ui.published}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.urgent}
                onChange={(e) => setEditing({ ...editing, urgent: e.target.checked })}
              />
              <span>{ui.urgent}</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="site-btn-primary px-5 py-2 text-sm font-semibold">
              {ui.saveChanges}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      ) : (
        <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-stone-500">
                  <span className="font-mono-tabular">{item.date}</span> ·{' '}
                  {t(NEWS_CATEGORY_LABELS[item.category])} ·{' '}
                  <span className={item.published ? 'text-emerald-600' : 'text-amber-600'}>
                    {item.published ? ui.published : ui.draft}
                  </span>
                </p>
                <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                  {t(item.title)}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      announcements: prev.announcements.map((a) =>
                        a.id === item.id ? { ...a, published: !a.published } : a
                      ),
                    }))
                  }
                  className="px-2.5 py-1.5 text-xs border border-[var(--site-border)] rounded-md"
                >
                  {item.published ? ui.unpublish : ui.publish}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                >
                  {ui.edit}
                </button>
                <ConfirmDeleteButton
                  labelDelete={ui.delete}
                  labelConfirm={ui.confirmDelete}
                  labelCancel={ui.cancel}
                  onConfirm={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      announcements: prev.announcements.filter((a) => a.id !== item.id),
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ==========================================
// 3. Events Calendar Manager
// ==========================================
export const AdminEventsManager: React.FC = () => {
  const { lang, t, ui, siteData, updateSiteData } = useSite();
  const [editing, setEditing] = useState<EventItem | null>(null);

  const items = [...siteData.events].sort((a, b) => a.date.localeCompare(b.date));

  const startNew = () => {
    setEditing({
      id: `evt-${Date.now()}`,
      title: { en: '', gu: '' },
      description: { en: '', gu: '' },
      category: 'school-function',
      date: new Date().toISOString().slice(0, 10),
      time: '09:00 AM',
      location: { en: 'School Campus, Halol', gu: 'શાળા પરિસર, હાલોલ' },
      image: 'asset:campus-hero',
      attachmentUrl: '',
      published: true,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateSiteData((prev) => {
      const exists = prev.events.some((ev) => ev.id === editing.id);
      const next = exists
        ? prev.events.map((ev) => (ev.id === editing.id ? editing : ev))
        : [...prev.events, editing];
      return { ...prev, events: next };
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'કાર્યક્રમ કેલેન્ડર સંચાલન' : 'Events Calendar Management'}
        </h2>
        <button
          type="button"
          onClick={startNew}
          className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{ui.addNew}</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={handleSave}
          className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
        >
          <BilingualInput
            label={lang === 'gu' ? 'કાર્યક્રમ શીર્ષક' : 'Event Title'}
            value={editing.title}
            onChange={(title) => setEditing({ ...editing, title })}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'વર્ણન' : 'Event Description'}
            value={editing.description}
            onChange={(description) => setEditing({ ...editing, description })}
            multiline
            rows={3}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as EventCategory })
                }
                className={inputCls}
              >
                {(Object.keys(EVENT_CATEGORY_LABELS) as EventCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {t(EVENT_CATEGORY_LABELS[cat])}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Time (Optional)</label>
              <input
                type="text"
                value={editing.time}
                onChange={(e) => setEditing({ ...editing, time: e.target.value })}
                placeholder="09:00 AM – 01:00 PM"
                className={inputCls}
              />
            </div>
          </div>
          <BilingualInput
            label={lang === 'gu' ? 'સ્થળ' : 'Location'}
            value={editing.location}
            onChange={(location) => setEditing({ ...editing, location })}
          />
          <ImagePickerField
            label={lang === 'gu' ? 'કાર્યક્રમ ફોટો' : 'Event Image (Optional)'}
            value={editing.image}
            onChange={(image) => setEditing({ ...editing, image })}
            lang={lang}
          />
          <div>
            <label className="block text-xs font-semibold mb-1">PDF Attachment Path</label>
            <input
              type="text"
              value={editing.attachmentUrl}
              onChange={(e) => setEditing({ ...editing, attachmentUrl: e.target.value })}
              placeholder="documents/event-schedule.pdf"
              className={inputCls}
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={editing.published}
              onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
            />
            <span>{ui.published}</span>
          </label>
          <div className="flex gap-3">
            <button type="submit" className="site-btn-primary px-5 py-2 text-sm font-semibold">
              {ui.saveChanges}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      ) : (
        <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
          {items.map((evt) => (
            <div
              key={evt.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-stone-500">
                  <span className="font-mono-tabular">{evt.date}</span> ·{' '}
                  {t(EVENT_CATEGORY_LABELS[evt.category])} ·{' '}
                  <span className={evt.published ? 'text-emerald-600' : 'text-amber-600'}>
                    {evt.published ? ui.published : ui.draft}
                  </span>
                </p>
                <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                  {t(evt.title)}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      events: prev.events.map((ev) =>
                        ev.id === evt.id ? { ...ev, published: !ev.published } : ev
                      ),
                    }))
                  }
                  className="px-2.5 py-1.5 text-xs border border-[var(--site-border)] rounded-md"
                >
                  {evt.published ? ui.unpublish : ui.publish}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(evt)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                >
                  {ui.edit}
                </button>
                <ConfirmDeleteButton
                  labelDelete={ui.delete}
                  labelConfirm={ui.confirmDelete}
                  labelCancel={ui.cancel}
                  onConfirm={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      events: prev.events.filter((ev) => ev.id !== evt.id),
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ==========================================
// 4. YouTube Video Management
// ==========================================
export const AdminVideosManager: React.FC = () => {
  const { lang, t, ui, siteData, updateSiteData } = useSite();
  const [editing, setEditing] = useState<VideoItem | null>(null);
  const [urlError, setUrlError] = useState('');

  const items = [...siteData.videos].sort((a, b) => a.order - b.order);

  const startNew = () => {
    setUrlError('');
    setEditing({
      id: `vid-${Date.now()}`,
      youtubeUrl: '',
      videoId: '',
      title: { en: '', gu: '' },
      description: { en: '', gu: '' },
      category: 'campus-life',
      date: new Date().toISOString().slice(0, 10),
      featured: false,
      published: true,
      order: siteData.videos.length + 1,
    });
  };

  const handleUrlChange = (youtubeUrl: string) => {
    if (!editing) return;
    const parsed = parseYouTubeUrl(youtubeUrl);
    setUrlError(
      youtubeUrl.trim() && !parsed.valid && !youtubeUrl.includes('@modelschool2089')
        ? lang === 'gu'
          ? 'માન્ય YouTube વિડિયો URL દાખલ કરો (watch, youtu.be, shorts અથવા embed).'
          : 'Please enter a valid YouTube video URL (watch?v=, youtu.be/, shorts/, or embed/).'
        : ''
    );
    setEditing({
      ...editing,
      youtubeUrl,
      videoId: parsed.valid ? parsed.videoId : '',
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const parsed = parseYouTubeUrl(editing.youtubeUrl);
    const finalized: VideoItem = {
      ...editing,
      videoId: parsed.valid ? parsed.videoId : editing.videoId,
    };
    updateSiteData((prev) => {
      const exists = prev.videos.some((v) => v.id === finalized.id);
      const next = exists
        ? prev.videos.map((v) => (v.id === finalized.id ? finalized : v))
        : [...prev.videos, finalized];
      return { ...prev, videos: next };
    });
    setEditing(null);
  };

  const moveItem = (id: string, delta: -1 | 1) => {
    const ordered = [...siteData.videos].sort((a, b) => a.order - b.order);
    const idx = ordered.findIndex((i) => i.id === id);
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= ordered.length) return;
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(target, 0, moved);
    updateSiteData((prev) => ({
      ...prev,
      videos: ordered.map((item, i) => ({ ...item, order: i + 1 })),
    }));
  };

  const parsedEditing = editing ? parseYouTubeUrl(editing.youtubeUrl || editing.videoId) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'YouTube વિડિયો સંચાલન' : 'YouTube Video Management'}
          </h2>
          <p className="text-xs text-stone-600 dark:text-slate-300 mt-1">
            {lang === 'gu'
              ? 'YouTube API કી વગર @modelschool2089 ના કોઈ પણ વિડિયો URL ઉમેરો.'
              : 'Paste watch, youtu.be, Shorts, or embed URLs from @modelschool2089. No YouTube API key required.'}
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{ui.addNew}</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={handleSave}
          className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold mb-1">
              YouTube Video URL (watch, youtu.be, shorts, or embed)
            </label>
            <input
              type="text"
              value={editing.youtubeUrl}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className={inputCls}
            />
            {urlError && <p className="text-xs text-red-600 mt-1">{urlError}</p>}
            {parsedEditing?.valid && (
              <div className="mt-3 flex items-center gap-3 p-3 border border-[var(--site-border)] rounded-md">
                <img
                  src={parsedEditing.thumbnailUrl}
                  alt="YouTube thumbnail preview"
                  className="w-32 aspect-video object-cover rounded"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs space-y-1">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                    Valid YouTube Video ID: {parsedEditing.videoId}
                  </p>
                  <p className="text-stone-500">Thumbnail & Embed URL generated automatically.</p>
                </div>
              </div>
            )}
          </div>
          <BilingualInput
            label={lang === 'gu' ? 'વિડિયો શીર્ષક' : 'Video Title'}
            value={editing.title}
            onChange={(title) => setEditing({ ...editing, title })}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'વિડિયો વર્ણન' : 'Description'}
            value={editing.description}
            onChange={(description) => setEditing({ ...editing, description })}
            multiline
            rows={3}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as VideoCategory })
                }
                className={inputCls}
              >
                {(Object.keys(VIDEO_CATEGORY_LABELS) as VideoCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {t(VIDEO_CATEGORY_LABELS[cat])}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Publication Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
          <div className="flex gap-6">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>{ui.published}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span>{ui.featured}</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="site-btn-primary px-5 py-2 text-sm font-semibold">
              {ui.saveChanges}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      ) : (
        <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
          {items.map((vid, idx) => {
            const parsed = parseYouTubeUrl(vid.videoId || vid.youtubeUrl);
            return (
              <div
                key={vid.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  {parsed.valid ? (
                    <img
                      src={parsed.thumbnailUrl}
                      alt={t(vid.title)}
                      className="w-20 aspect-video object-cover rounded border border-[var(--site-border)]"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-20 aspect-video rounded border border-[var(--site-border)] flex items-center justify-center bg-stone-100 dark:bg-slate-800">
                      <Youtube className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-stone-500">
                      {t(VIDEO_CATEGORY_LABELS[vid.category])} ·{' '}
                      <span className="font-mono-tabular">{vid.date}</span>
                    </p>
                    <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                      {t(vid.title)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveItem(vid.id, -1)}
                    disabled={idx === 0}
                    className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(vid.id, 1)}
                    disabled={idx === items.length - 1}
                    className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteData((prev) => ({
                        ...prev,
                        videos: prev.videos.map((v) =>
                          v.id === vid.id ? { ...v, published: !v.published } : v
                        ),
                      }))
                    }
                    className="px-2.5 py-1.5 text-xs border border-[var(--site-border)] rounded-md"
                  >
                    {vid.published ? ui.unpublish : ui.publish}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(vid)}
                    className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                  >
                    {ui.edit}
                  </button>
                  <ConfirmDeleteButton
                    labelDelete={ui.delete}
                    labelConfirm={ui.confirmDelete}
                    labelCancel={ui.cancel}
                    onConfirm={() =>
                      updateSiteData((prev) => ({
                        ...prev,
                        videos: prev.videos.filter((v) => v.id !== vid.id),
                      }))
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ==========================================
// 5. Gallery & Albums Manager
// ==========================================
export const AdminGalleryManager: React.FC = () => {
  const { lang, t, ui, siteData, updateSiteData } = useSite();
  const [tab, setTab] = useState<'photos' | 'albums'>('photos');
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [editingAlbum, setEditingAlbum] = useState<GalleryAlbum | null>(null);

  const photos = [...siteData.galleryPhotos].sort((a, b) => a.order - b.order);
  const albums = [...siteData.galleryAlbums].sort((a, b) => a.order - b.order);

  const movePhoto = (id: string, delta: -1 | 1) => {
    const ordered = [...siteData.galleryPhotos].sort((a, b) => a.order - b.order);
    const idx = ordered.findIndex((i) => i.id === id);
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= ordered.length) return;
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(target, 0, moved);
    updateSiteData((prev) => ({
      ...prev,
      galleryPhotos: ordered.map((item, i) => ({ ...item, order: i + 1 })),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'ફોટો ગેલેરી અને આલ્બમ' : 'Gallery & Album Management'}
          </h2>
          <p className="text-xs text-stone-600 dark:text-slate-300 mt-1">
            {lang === 'gu'
              ? 'ફક્ત શાળા દ્વારા અધિકૃત ફોટોગ્રાફ્સ જ ઉમેરો. બ્રાઉઝરમાં અપલોડ કરેલા ફોટા કાયમી કરવા public/uploads/ માં ઉમેરીને ડિપ્લોય કરો.'
              : 'Publish only authorized school photographs. Device-selected images preview locally until the image file is placed in public/uploads/ and deployed.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs border border-[var(--site-border)] rounded-md"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ui.previewSite}</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              if (tab === 'photos') {
                setEditingPhoto({
                  id: `photo-${Date.now()}`,
                  albumId: albums[0]?.id || 'album-campus',
                  title: { en: '', gu: '' },
                  caption: { en: '', gu: '' },
                  alt: { en: '', gu: '' },
                  category: 'campus',
                  imageUrl: 'asset:campus-hero',
                  featured: false,
                  order: photos.length + 1,
                });
              } else {
                setEditingAlbum({
                  id: `album-${Date.now()}`,
                  title: { en: '', gu: '' },
                  description: { en: '', gu: '' },
                  category: 'campus',
                  coverImage: 'asset:campus-hero',
                  order: albums.length + 1,
                });
              }
            }}
            className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{ui.addNew}</span>
          </button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            setTab('photos');
            setEditingAlbum(null);
          }}
          className={`px-4 py-2 text-xs font-semibold rounded-md ${
            tab === 'photos'
              ? 'bg-[var(--brand-primary)] text-white'
              : 'bg-[var(--site-surface)] border border-[var(--site-border)]'
          }`}
        >
          {ui.photosHeading} ({photos.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('albums');
            setEditingPhoto(null);
          }}
          className={`px-4 py-2 text-xs font-semibold rounded-md ${
            tab === 'albums'
              ? 'bg-[var(--brand-primary)] text-white'
              : 'bg-[var(--site-surface)] border border-[var(--site-border)]'
          }`}
        >
          {ui.albumsHeading} ({albums.length})
        </button>
      </div>

      {tab === 'photos' && editingPhoto && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateSiteData((prev) => {
              const exists = prev.galleryPhotos.some((p) => p.id === editingPhoto.id);
              const next = exists
                ? prev.galleryPhotos.map((p) => (p.id === editingPhoto.id ? editingPhoto : p))
                : [...prev.galleryPhotos, editingPhoto];
              return { ...prev, galleryPhotos: next };
            });
            setEditingPhoto(null);
          }}
          className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
        >
          <ImagePickerField
            label={lang === 'gu' ? 'ફોટો પસંદ કરો / બદલો' : 'Select / Replace Photograph'}
            value={editingPhoto.imageUrl}
            onChange={(imageUrl) => setEditingPhoto({ ...editingPhoto, imageUrl })}
            lang={lang}
          />
          <BilingualInput
            label={lang === 'gu' ? 'ફોટો શીર્ષક' : 'Photo Title'}
            value={editingPhoto.title}
            onChange={(title) => setEditingPhoto({ ...editingPhoto, title })}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'કેપ્શન' : 'Caption'}
            value={editingPhoto.caption}
            onChange={(caption) => setEditingPhoto({ ...editingPhoto, caption })}
            multiline
            rows={2}
          />
          <BilingualInput
            label={lang === 'gu' ? 'વૈકલ્પિક લખાણ (Alt Text)' : 'Alternative Text (Accessibility)'}
            value={editingPhoto.alt}
            onChange={(alt) => setEditingPhoto({ ...editingPhoto, alt })}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Album</label>
              <select
                value={editingPhoto.albumId}
                onChange={(e) => setEditingPhoto({ ...editingPhoto, albumId: e.target.value })}
                className={inputCls}
              >
                {albums.map((alb) => (
                  <option key={alb.id} value={alb.id}>
                    {t(alb.title)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editingPhoto.category}
                onChange={(e) =>
                  setEditingPhoto({ ...editingPhoto, category: e.target.value as GalleryCategory })
                }
                className={inputCls}
              >
                {(Object.keys(GALLERY_CATEGORY_LABELS) as GalleryCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {t(GALLERY_CATEGORY_LABELS[cat])}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={editingPhoto.featured}
              onChange={(e) => setEditingPhoto({ ...editingPhoto, featured: e.target.checked })}
            />
            <span>{ui.featured}</span>
          </label>
          <div className="flex gap-3">
            <button type="submit" className="site-btn-primary px-5 py-2 text-sm font-semibold">
              {ui.saveChanges}
            </button>
            <button
              type="button"
              onClick={() => setEditingPhoto(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      )}

      {tab === 'photos' && !editingPhoto && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              className="border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] border-b border-[var(--site-border)]">
                <SafeImage src={photo.imageUrl} alt={t(photo.alt)} fallbackTitle={t(photo.title)} />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-xs text-stone-500">
                    {t(GALLERY_CATEGORY_LABELS[photo.category])}
                    {photo.featured ? ` · ${ui.featured}` : ''}
                  </p>
                  <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                    {t(photo.title)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => movePhoto(photo.id, -1)}
                    disabled={idx === 0}
                    className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePhoto(photo.id, 1)}
                    disabled={idx === photos.length - 1}
                    className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingPhoto(photo)}
                    className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                  >
                    {ui.edit}
                  </button>
                  <ConfirmDeleteButton
                    labelDelete={ui.delete}
                    labelConfirm={ui.confirmDelete}
                    labelCancel={ui.cancel}
                    onConfirm={() =>
                      updateSiteData((prev) => ({
                        ...prev,
                        galleryPhotos: prev.galleryPhotos.filter((p) => p.id !== photo.id),
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'albums' && editingAlbum && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateSiteData((prev) => {
              const exists = prev.galleryAlbums.some((a) => a.id === editingAlbum.id);
              const next = exists
                ? prev.galleryAlbums.map((a) => (a.id === editingAlbum.id ? editingAlbum : a))
                : [...prev.galleryAlbums, editingAlbum];
              return { ...prev, galleryAlbums: next };
            });
            setEditingAlbum(null);
          }}
          className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
        >
          <BilingualInput
            label={lang === 'gu' ? 'આલ્બમ શીર્ષક' : 'Album Title'}
            value={editingAlbum.title}
            onChange={(title) => setEditingAlbum({ ...editingAlbum, title })}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'વર્ણન' : 'Album Description'}
            value={editingAlbum.description}
            onChange={(description) => setEditingAlbum({ ...editingAlbum, description })}
            multiline
            rows={2}
          />
          <div>
            <label className="block text-xs font-semibold mb-1">Category</label>
            <select
              value={editingAlbum.category}
              onChange={(e) =>
                setEditingAlbum({ ...editingAlbum, category: e.target.value as GalleryCategory })
              }
              className={inputCls}
            >
              {(Object.keys(GALLERY_CATEGORY_LABELS) as GalleryCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {t(GALLERY_CATEGORY_LABELS[cat])}
                </option>
              ))}
            </select>
          </div>
          <ImagePickerField
            label={lang === 'gu' ? 'કવર ફોટો' : 'Cover Image'}
            value={editingAlbum.coverImage}
            onChange={(coverImage) => setEditingAlbum({ ...editingAlbum, coverImage })}
            lang={lang}
          />
          <div className="flex gap-3">
            <button type="submit" className="site-btn-primary px-5 py-2 text-sm font-semibold">
              {ui.saveChanges}
            </button>
            <button
              type="button"
              onClick={() => setEditingAlbum(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      )}

      {tab === 'albums' && !editingAlbum && (
        <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
          {albums.map((alb) => (
            <div key={alb.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-stone-500">{t(GALLERY_CATEGORY_LABELS[alb.category])}</p>
                <p className="text-sm font-semibold">{t(alb.title)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingAlbum(alb)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                >
                  {ui.edit}
                </button>
                <ConfirmDeleteButton
                  labelDelete={ui.delete}
                  labelConfirm={ui.confirmDelete}
                  labelCancel={ui.cancel}
                  onConfirm={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      galleryAlbums: prev.galleryAlbums.filter((a) => a.id !== alb.id),
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ==========================================
// 6. Achievements & Alumni Manager
// ==========================================
export const AdminAchievementsManager: React.FC = () => {
  const { lang, t, ui, siteData, updateSiteData } = useSite();
  const [editing, setEditing] = useState<AchievementItem | null>(null);

  const items = [...siteData.achievements].sort((a, b) => a.order - b.order);

  const startNew = () => {
    setEditing({
      id: `ach-${Date.now()}`,
      title: { en: '', gu: '' },
      description: { en: '', gu: '' },
      category: 'academic',
      date: new Date().toISOString().slice(0, 10),
      honoree: { en: '', gu: '' },
      image: '',
      featured: false,
      published: true,
      order: items.length + 1,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'સિદ્ધિઓ અને પૂર્વ વિદ્યાર્થી સંચાલન' : 'Achievements & Alumni'}
        </h2>
        <button
          type="button"
          onClick={startNew}
          className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{ui.addNew}</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateSiteData((prev) => {
              const exists = prev.achievements.some((a) => a.id === editing.id);
              const next = exists
                ? prev.achievements.map((a) => (a.id === editing.id ? editing : a))
                : [...prev.achievements, editing];
              return { ...prev, achievements: next };
            });
            setEditing(null);
          }}
          className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
        >
          <BilingualInput
            label={lang === 'gu' ? 'સિદ્ધિ શીર્ષક' : 'Achievement Title'}
            value={editing.title}
            onChange={(title) => setEditing({ ...editing, title })}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'વિગત' : 'Description'}
            value={editing.description}
            onChange={(description) => setEditing({ ...editing, description })}
            multiline
            rows={3}
          />
          <BilingualInput
            label={lang === 'gu' ? 'સન્માનિત / બેચ' : 'Honoree / Batch / Institution'}
            value={editing.honoree}
            onChange={(honoree) => setEditing({ ...editing, honoree })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as AchievementCategory })
                }
                className={inputCls}
              >
                {(Object.keys(ACHIEVEMENT_CATEGORY_LABELS) as AchievementCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {t(ACHIEVEMENT_CATEGORY_LABELS[cat])}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
          <ImagePickerField
            label={lang === 'gu' ? 'ફોટો (વૈકલ્પિક)' : 'Optional Photograph'}
            value={editing.image}
            onChange={(image) => setEditing({ ...editing, image })}
            lang={lang}
          />
          <div className="flex gap-6">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>{ui.published}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span>{ui.featured}</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="site-btn-primary px-5 py-2 text-sm font-semibold">
              {ui.saveChanges}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      ) : (
        <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-stone-500">
                  {t(ACHIEVEMENT_CATEGORY_LABELS[item.category])} ·{' '}
                  <span className="font-mono-tabular">{item.date}</span> ·{' '}
                  <span className={item.published ? 'text-emerald-600' : 'text-amber-600'}>
                    {item.published ? ui.published : ui.draft}
                  </span>
                </p>
                <p className="text-sm font-semibold">{t(item.title)}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      achievements: prev.achievements.map((a) =>
                        a.id === item.id ? { ...a, published: !a.published } : a
                      ),
                    }))
                  }
                  className="px-2.5 py-1.5 text-xs border border-[var(--site-border)] rounded-md"
                >
                  {item.published ? ui.unpublish : ui.publish}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                >
                  {ui.edit}
                </button>
                <ConfirmDeleteButton
                  labelDelete={ui.delete}
                  labelConfirm={ui.confirmDelete}
                  labelCancel={ui.cancel}
                  onConfirm={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      achievements: prev.achievements.filter((a) => a.id !== item.id),
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ==========================================
// 7. PDF & Document Manager
// ==========================================
export const AdminDocumentsManager: React.FC = () => {
  const { lang, t, ui, siteData, updateSiteData } = useSite();
  const [editing, setEditing] = useState<DocumentItem | null>(null);
  const [pdfNotice, setPdfNotice] = useState('');

  const items = [...siteData.documents].sort((a, b) => a.order - b.order);

  const startNew = () => {
    setPdfNotice('');
    setEditing({
      id: `doc-${Date.now()}`,
      title: { en: '', gu: '' },
      description: { en: '', gu: '' },
      category: 'school-circulars',
      date: new Date().toISOString().slice(0, 10),
      fileUrl: '',
      fileName: 'school-document.pdf',
      featured: false,
      published: true,
      order: items.length + 1,
    });
  };

  const handlePdfSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!editing) return;
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setPdfNotice(lang === 'gu' ? 'કૃપા કરીને માત્ર PDF ફાઇલ પસંદ કરો.' : 'Please choose a valid .pdf file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditing({
          ...editing,
          fileUrl: reader.result,
          fileName: file.name,
        });
        setPdfNotice(
          lang === 'gu'
            ? `"${file.name}" બ્રાઉઝર પ્રિવ્યુ માટે લોડ થઈ છે. કાયમી GitHub પ્રકાશન માટે આ ફાઇલ public/documents/${file.name} માં મૂકો.`
            : `"${file.name}" loaded for browser preview. For permanent GitHub Pages hosting, copy ${file.name} to public/documents/ and set path to documents/${file.name} before exporting.`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const moveItem = (id: string, delta: -1 | 1) => {
    const ordered = [...siteData.documents].sort((a, b) => a.order - b.order);
    const idx = ordered.findIndex((i) => i.id === id);
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= ordered.length) return;
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(target, 0, moved);
    updateSiteData((prev) => ({
      ...prev,
      documents: ordered.map((item, i) => ({ ...item, order: i + 1 })),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'PDF અને દસ્તાવેજ સંચાલન' : 'PDF & Document Management'}
          </h2>
          <p className="text-xs text-stone-600 dark:text-slate-300 mt-1">
            {lang === 'gu'
              ? 'દસ્તાવેજો ઉમેરો, બદલો, ક્રમમાં ગોઠવો. કાયમી પ્રકાશન માટે PDF ફાઇલ રિપોઝિટરીના public/documents/ માં મૂકો.'
              : 'Add, replace, categorize, and reorder school PDFs. Place actual PDF files in public/documents/ in GitHub for permanent public links.'}
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{ui.addNew}</span>
        </button>
      </div>

      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateSiteData((prev) => {
              const exists = prev.documents.some((d) => d.id === editing.id);
              const next = exists
                ? prev.documents.map((d) => (d.id === editing.id ? editing : d))
                : [...prev.documents, editing];
              return { ...prev, documents: next };
            });
            setEditing(null);
          }}
          className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
        >
          <BilingualInput
            label={lang === 'gu' ? 'દસ્તાવેજ શીર્ષક' : 'Document Title'}
            value={editing.title}
            onChange={(title) => setEditing({ ...editing, title })}
            required
          />
          <BilingualInput
            label={lang === 'gu' ? 'વર્ણન' : 'Description'}
            value={editing.description}
            onChange={(description) => setEditing({ ...editing, description })}
            multiline
            rows={2}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as DocumentCategory })
                }
                className={inputCls}
              >
                {(Object.keys(DOCUMENT_CATEGORY_LABELS) as DocumentCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {t(DOCUMENT_CATEGORY_LABELS[cat])}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div className="p-4 border border-[var(--site-border)] rounded-md space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[var(--brand-primary)] text-white rounded-md cursor-pointer">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'gu' ? 'PDF પસંદ કરો' : 'Select Local PDF'}</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handlePdfSelect}
                  className="sr-only"
                />
              </label>
              {editing.fileUrl && (
                <a
                  href={resolveMediaUrl(editing.fileUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{ui.viewPdf}</span>
                </a>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {lang === 'gu'
                  ? 'રિપોઝિટરી PDF પાથ (દા.ત. documents/admission-form.pdf)'
                  : 'Repository PDF Path (e.g. documents/admission-form.pdf)'}
              </label>
              <input
                type="text"
                value={editing.fileUrl.startsWith('data:') ? `[Local Preview: ${editing.fileName}]` : editing.fileUrl}
                onChange={(e) => setEditing({ ...editing, fileUrl: e.target.value })}
                placeholder="documents/circular-2026.pdf"
                className={inputCls}
              />
            </div>
            {pdfNotice && <p className="text-xs text-amber-700 dark:text-amber-300">{pdfNotice}</p>}
          </div>

          <div className="flex gap-6">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>{ui.published}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span>{ui.featured}</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="site-btn-primary px-5 py-2 text-sm font-semibold">
              {ui.saveChanges}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-sm border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        </form>
      ) : (
        <div className="divide-y divide-[var(--site-border)] border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
          {items.map((doc, idx) => (
            <div
              key={doc.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-stone-500">
                  {t(DOCUMENT_CATEGORY_LABELS[doc.category])} ·{' '}
                  <span className="font-mono-tabular">{doc.date}</span> ·{' '}
                  <span className={doc.fileUrl ? 'text-emerald-600' : 'text-amber-600'}>
                    {doc.fileUrl ? doc.fileName : 'Placeholder'}
                  </span>
                </p>
                <p className="text-sm font-semibold inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                  <span>{t(doc.title)}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => moveItem(doc.id, -1)}
                  disabled={idx === 0}
                  className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                  aria-label="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(doc.id, 1)}
                  disabled={idx === items.length - 1}
                  className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                  aria-label="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(doc)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md"
                >
                  {ui.edit}
                </button>
                <ConfirmDeleteButton
                  labelDelete={ui.delete}
                  labelConfirm={ui.confirmDelete}
                  labelCancel={ui.cancel}
                  onConfirm={() =>
                    updateSiteData((prev) => ({
                      ...prev,
                      documents: prev.documents.filter((d) => d.id !== doc.id),
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
