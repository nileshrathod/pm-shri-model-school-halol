import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Monitor,
  RotateCcw,
  Smartphone,
  Tablet,
  Upload,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { Link } from '../../lib/router';
import { validateSiteData } from '../../lib/validation';
import type { AdminSectionId, SiteData } from '../../types/site';

interface AdminOverviewProps {
  onSelectSection: (section: AdminSectionId) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onSelectSection }) => {
  const { lang, siteData, hasLocalDraft } = useSite();

  const stats: Array<{
    label: string;
    total: number;
    published?: number;
    section: AdminSectionId;
  }> = [
    {
      label: lang === 'gu' ? 'સમાચાર અને લેખો' : 'News & Articles',
      total: siteData.news.length,
      published: siteData.news.filter((n) => n.published).length,
      section: 'news',
    },
    {
      label: lang === 'gu' ? 'જાહેરાતો અને સૂચનાઓ' : 'Announcements',
      total: siteData.announcements.length,
      published: siteData.announcements.filter((a) => a.published).length,
      section: 'announcements',
    },
    {
      label: lang === 'gu' ? 'કાર્યક્રમો' : 'Events Calendar',
      total: siteData.events.length,
      published: siteData.events.filter((e) => e.published).length,
      section: 'events',
    },
    {
      label: lang === 'gu' ? 'YouTube વિડિયો' : 'YouTube Videos',
      total: siteData.videos.length,
      published: siteData.videos.filter((v) => v.published).length,
      section: 'videos',
    },
    {
      label: lang === 'gu' ? 'ફોટો ગેલેરી' : 'Gallery Photos',
      total: siteData.galleryPhotos.length,
      section: 'gallery',
    },
    {
      label: lang === 'gu' ? 'સિદ્ધિઓ' : 'Achievements',
      total: siteData.achievements.length,
      published: siteData.achievements.filter((a) => a.published).length,
      section: 'achievements',
    },
    {
      label: lang === 'gu' ? 'PDF દસ્તાવેજો' : 'PDF Documents',
      total: siteData.documents.length,
      published: siteData.documents.filter((d) => d.published).length,
      section: 'documents',
    },
    {
      label: lang === 'gu' ? 'મેનુ લિંક્સ' : 'Navigation Links',
      total: siteData.navigation.length,
      published: siteData.navigation.filter((n) => n.enabled).length,
      section: 'navigation',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'એડમિન ડેશબોર્ડ ઝાંખી' : 'Admin Dashboard Overview'}
        </h2>
        <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">
          {lang === 'gu'
            ? 'તમામ આંકડા હાલના લોકલ સાઇટ ડેટા પરથી ગણવામાં આવ્યા છે.'
            : 'All counts below reflect the active website content loaded in this browser.'}
        </p>
      </div>

      {/* Draft vs Live Status Banner */}
      <div
        className={`p-4 sm:p-5 rounded-lg border space-y-2 ${
          hasLocalDraft
            ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-100'
            : 'bg-[var(--site-surface)] border-[var(--site-border)] text-stone-800 dark:text-slate-200'
        }`}
      >
        <p className="text-sm font-semibold">
          {hasLocalDraft
            ? lang === 'gu'
              ? 'સ્થિતિ: લોકલ બ્રાઉઝર ડ્રાફ્ટ સક્રિય (હજી GitHub Pages પર પ્રકાશિત નથી)'
              : 'Status: Local Browser Draft Active (Not Yet Published to GitHub Pages)'
            : lang === 'gu'
            ? 'સ્થિતિ: પ્રકાશિત GitHub રિપોઝિટરી સામગ્રી સાથે સમન્વયિત'
            : 'Status: Synced with Published Repository Content'}
        </p>
        <p className="text-xs leading-relaxed opacity-90">
          {lang === 'gu'
            ? 'આ સ્ટેટિક વેબસાઇટ છે અને તેમાં કોઈ ડેટાબેઝ નથી. અહીં કરેલા ફેરફારો ફક્ત આ બ્રાઉઝરમાં સાચવાય છે. બધા મુલાકાતીઓ માટે લાઇવ કરવા Import & Export માંથી publishedContent.json ડાઉનલોડ કરી GitHub પર અપડેટ કરો.'
            : 'This static website uses no database. Edits made here are saved only in this browser. To publish updates to all visitors, export publishedContent.json, update src/data/publishedContent.json in GitHub, and redeploy via GitHub Actions.'}
        </p>
        <div className="pt-1 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectSection('import-export')}
            className="site-btn-primary px-3.5 py-2 text-xs font-semibold"
          >
            {lang === 'gu' ? 'ઇમ્પોર્ટ અને એક્સપોર્ટ ખોલો' : 'Go to Import & Export'}
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('help')}
            className="px-3.5 py-2 text-xs font-medium border border-current/25 rounded-md"
          >
            {lang === 'gu' ? 'પ્રકાશન માર્ગદર્શન' : 'Publishing Guide'}
          </button>
        </div>
      </div>

      {/* Real Content Counts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <button
            key={stat.section}
            type="button"
            onClick={() => onSelectSection(stat.section)}
            className="text-left p-4 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] hover:border-[var(--brand-primary)] transition-colors space-y-1.5"
          >
            <p className="text-xs text-stone-500 dark:text-slate-400">{stat.label}</p>
            <p className="text-2xl font-bold font-mono-tabular text-stone-900 dark:text-slate-100">
              {stat.total}
            </p>
            {typeof stat.published === 'number' && (
              <p className="text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                {lang === 'gu' ? 'પ્રકાશિત' : 'Published'}: {stat.published} / {stat.total}
              </p>
            )}
          </button>
        ))}
      </div>

      {/* Quick Links */}
      <div className="p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'સક્રિય થીમ' : 'Active Theme Preset'}:{' '}
            <span className="text-[var(--brand-primary)]">{siteData.theme.preset}</span>
          </p>
          <p className="text-xs text-stone-500 dark:text-slate-400 font-mono-tabular mt-0.5">
            Last updated: {siteData.lastUpdated}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectSection('theme')}
            className="px-3.5 py-2 text-xs font-medium border border-[var(--site-border)] rounded-md"
          >
            {lang === 'gu' ? 'થીમ બદલો' : 'Customize Theme'}
          </button>
          <Link
            to="/"
            className="site-btn-primary px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <span>{lang === 'gu' ? 'વેબસાઇટ જુઓ' : 'View Public Website'}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export const AdminImportExport: React.FC = () => {
  const { lang, ui, siteData, replaceSiteData, resetToPublished } = useSite();
  const [pasteInput, setPasteInput] = useState('');
  const [pendingImport, setPendingImport] = useState<SiteData | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownloadJson = () => {
    const jsonString = JSON.stringify(siteData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'publishedContent.json';
    anchor.click();
    URL.revokeObjectURL(url);
    setStatusMessage(
      lang === 'gu'
        ? 'publishedContent.json ડાઉનલોડ થઈ ગયું છે!'
        : 'Downloaded publishedContent.json! Replace src/data/publishedContent.json in your GitHub repo and push to main.'
    );
  };

  const validateAndStageJson = (rawText: string) => {
    setValidationErrors([]);
    setStatusMessage('');
    setPendingImport(null);
    try {
      const parsed: unknown = JSON.parse(rawText);
      const checked = validateSiteData(parsed);
      if (!checked.valid) {
        setValidationErrors(checked.errors);
        return;
      }
      setPendingImport(checked.data);
    } catch (err) {
      setValidationErrors([
        err instanceof Error ? `Invalid JSON syntax: ${err.message}` : 'Invalid JSON file.',
      ]);
    }
  };

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        validateAndStageJson(reader.result);
      }
    };
    reader.readAsText(file);
  };

  // Detect any inline data: uploads so admin knows which assets need to be placed in public/
  const inlineAssets: Array<{ label: string; dataUrl: string; suggestedName: string }> = [];
  if (siteData.homepage.heroImage.startsWith('data:')) {
    inlineAssets.push({
      label: 'Homepage Hero Image',
      dataUrl: siteData.homepage.heroImage,
      suggestedName: 'hero-campus.jpg',
    });
  }
  siteData.galleryPhotos.forEach((p, idx) => {
    if (p.imageUrl.startsWith('data:')) {
      inlineAssets.push({
        label: `Gallery Photo: ${p.title.en || idx + 1}`,
        dataUrl: p.imageUrl,
        suggestedName: `gallery-${idx + 1}.jpg`,
      });
    }
  });
  siteData.documents.forEach((d) => {
    if (d.fileUrl.startsWith('data:')) {
      inlineAssets.push({
        label: `PDF Document: ${d.title.en || d.fileName}`,
        dataUrl: d.fileUrl,
        suggestedName: d.fileName || 'document.pdf',
      });
    }
  });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'સામગ્રી ઇમ્પોર્ટ અને એક્સપોર્ટ' : 'Content Import & Export'}
        </h2>
        <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">
          {lang === 'gu'
            ? 'તમામ શાળા માહિતી, થીમ, સમાચાર, કાર્યક્રમો, ગેલેરી, સિદ્ધિઓ અને દસ્તાવેજ મેટાડેટાનું બેકઅપ લો અથવા પુનઃસ્થાપિત કરો.'
            : 'Export valid bilingual JSON backups to publish to GitHub Pages, or import and validate an existing JSON configuration.'}
        </p>
      </div>

      {/* Export Box */}
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4">
        <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
          1. {ui.exportJson}
        </h3>
        <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
          {lang === 'gu'
            ? 'તમારા બધા ફેરફારોને src/data/publishedContent.json તરીકે ડાઉનલોડ કરો અને GitHub રિપોઝિટરીમાં મૂકો.'
            : 'Downloads the complete SiteData JSON (school info, theme, homepage, navigation, news, announcements, events, videos, gallery, achievements, documents, social, and contact).'}
        </p>
        <button
          type="button"
          onClick={handleDownloadJson}
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>{ui.exportJson}</span>
        </button>

        {inlineAssets.length > 0 && (
          <div className="mt-4 pt-4 border-t border-[var(--site-border)] space-y-2">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
              {lang === 'gu'
                ? 'નીચેની સ્થાનિક અપલોડ કરેલી ફાઇલો GitHub ના public/uploads/ અથવા public/documents/ માં મૂકવી જરૂરી છે:'
                : 'Locally uploaded media detected in browser draft (place these files in public/uploads/ or public/documents/ in GitHub for permanent public access):'}
            </p>
            <div className="space-y-2">
              {inlineAssets.map((asset, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 p-2.5 border border-[var(--site-border)] rounded text-xs"
                >
                  <span>{asset.label}</span>
                  <a
                    href={asset.dataUrl}
                    download={asset.suggestedName}
                    className="font-semibold text-[var(--brand-primary)] hover:underline inline-flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download {asset.suggestedName}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Import Box */}
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4">
        <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
          2. {ui.importJson}
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md cursor-pointer">
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'gu' ? 'JSON ફાઇલ પસંદ કરો' : 'Choose JSON File'}</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileImport}
              className="sr-only"
            />
          </label>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold">
            {lang === 'gu' ? 'અથવા JSON અહીં પેસ્ટ કરો:' : 'Or paste JSON content directly:'}
          </label>
          <textarea
            rows={4}
            value={pasteInput}
            onChange={(e) => setPasteInput(e.target.value)}
            placeholder='{"schemaVersion": 1, ...}'
            className="w-full p-3 text-xs font-mono-tabular bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md"
          />
          <button
            type="button"
            onClick={() => validateAndStageJson(pasteInput)}
            disabled={!pasteInput.trim()}
            className="px-4 py-2 text-xs font-semibold border border-[var(--site-border)] rounded-md disabled:opacity-40"
          >
            {lang === 'gu' ? 'JSON ચકાસો' : 'Validate Pasted JSON'}
          </button>
        </div>

        {validationErrors.length > 0 && (
          <div className="p-4 rounded-md bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-900 dark:text-red-200 space-y-1">
            <p className="font-semibold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              <span>Validation Failed</span>
            </p>
            <ul className="list-disc pl-5 space-y-0.5">
              {validationErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {pendingImport && (
          <div className="p-4 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-3">
            <p className="text-xs font-semibold text-amber-950 dark:text-amber-100 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>
                {lang === 'gu'
                  ? 'JSON માન્ય છે! શું તમે હાલની સામગ્રીને આ નવી ફાઇલથી બદલવા માંગો છો?'
                  : 'Valid SiteData JSON! Confirm overwriting your current local site configuration?'}
              </span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  replaceSiteData(pendingImport);
                  setPendingImport(null);
                  setPasteInput('');
                  setStatusMessage(
                    lang === 'gu' ? 'JSON સફળતાપૂર્વક ઇમ્પોર્ટ થયું!' : 'Imported JSON applied to local site configuration.'
                  );
                }}
                className="site-btn-primary px-4 py-2 text-xs font-semibold"
              >
                {lang === 'gu' ? 'હા, ઓવરરાઇટ કરો' : 'Confirm Overwrite'}
              </button>
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                className="px-4 py-2 text-xs border border-[var(--site-border)] rounded-md"
              >
                {ui.cancel}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Reset Box */}
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-3">
        <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
          3. {ui.resetDefaults}
        </h3>
        <p className="text-sm text-stone-600 dark:text-slate-300">
          {lang === 'gu'
            ? 'બ્રાઉઝરના તમામ સ્થાનિક ફેરફારો રદ કરીને રિપોઝિટરીના પ્રકાશિત ડેટા પર પાછા જાઓ.'
            : 'Discard local browser draft edits and restore the published repository content.'}
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-600 border border-red-300 dark:border-red-800 rounded-md"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ui.resetDefaults}</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetToPublished();
                setConfirmReset(false);
                setStatusMessage(
                  lang === 'gu' ? 'પ્રકાશિત ડેટા પુનઃસ્થાપિત થયો.' : 'Restored published repository data.'
                );
              }}
              className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded-md"
            >
              {lang === 'gu' ? 'હા, રીસેટ કરો' : 'Confirm Reset'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 text-xs border border-[var(--site-border)] rounded-md"
            >
              {ui.cancel}
            </button>
          </div>
        )}
      </div>

      {statusMessage && (
        <p className="p-3.5 text-xs sm:text-sm rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200">
          {statusMessage}
        </p>
      )}
    </div>
  );
};

export const AdminPreviewSection: React.FC = () => {
  const { lang } = useSite();
  const [route, setRoute] = useState('/');
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const routes = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/academics', label: 'Academics' },
    { path: '/news', label: 'News' },
    { path: '/events', label: 'Events' },
    { path: '/videos', label: 'Videos' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/achievements', label: 'Achievements' },
    { path: '/documents', label: 'Documents' },
    { path: '/contact', label: 'Contact' },
  ];

  const widthClass =
    viewport === 'mobile'
      ? 'max-w-[390px]'
      : viewport === 'tablet'
      ? 'max-w-[768px]'
      : 'w-full';

  const iframeSrc = `${window.location.pathname}${window.location.search}#${route}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'વેબસાઇટ પૂર્વાવલોકન' : 'Live Website Preview'}
          </h2>
          <p className="text-xs text-stone-600 dark:text-slate-300">
            {lang === 'gu'
              ? 'મોબાઇલ, ટેબ્લેટ અને ડેસ્કટોપ સ્ક્રીન પર તમારા ફેરફારો તપાસો.'
              : 'Inspect your active configuration across Desktop, Tablet (768px), and Mobile (390px) frames.'}
          </p>
        </div>
        <Link
          to={route}
          className="site-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
        >
          <span>{lang === 'gu' ? 'પૂર્ણ સ્ક્રીનમાં ખોલો' : 'Open Full View'}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)]">
        <div className="flex flex-wrap gap-1.5">
          {routes.map((r) => (
            <button
              key={r.path}
              type="button"
              onClick={() => setRoute(r.path)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded ${
                route === r.path
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'border border-[var(--site-border)]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            aria-label="Desktop preview"
            className={`p-2 rounded border ${
              viewport === 'desktop'
                ? 'bg-[var(--brand-primary)] text-white border-transparent'
                : 'border-[var(--site-border)]'
            }`}
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('tablet')}
            aria-label="Tablet preview"
            className={`p-2 rounded border ${
              viewport === 'tablet'
                ? 'bg-[var(--brand-primary)] text-white border-transparent'
                : 'border-[var(--site-border)]'
            }`}
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            aria-label="Mobile preview"
            className={`p-2 rounded border ${
              viewport === 'mobile'
                ? 'bg-[var(--brand-primary)] text-white border-transparent'
                : 'border-[var(--site-border)]'
            }`}
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex justify-center bg-stone-200/70 dark:bg-slate-900 p-4 rounded-lg border border-[var(--site-border)]">
        <iframe
          key={`${route}-${viewport}`}
          src={iframeSrc}
          title="Website responsive preview"
          className={`${widthClass} h-[620px] bg-white dark:bg-slate-950 rounded-md border border-[var(--site-border)] shadow`}
        />
      </div>
    </div>
  );
};

export const AdminHelpSection: React.FC = () => {
  const { lang } = useSite();

  return (
    <div className="space-y-6 max-w-4xl">
      <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
        {lang === 'gu'
          ? 'સેટઅપ, GitHub Pages પ્રકાશન અને મદદ'
          : 'Setup, GitHub Pages Publishing & Help'}
      </h2>

      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-3">
        <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu'
            ? '૧. લોકલ બ્રાઉઝર ફેરફારો vs લાઇવ વેબસાઇટ'
            : '1. Local Browser Drafts vs. Live GitHub Pages Website'}
        </h3>
        <p className="text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
          {lang === 'gu'
            ? 'આ વેબસાઇટ કોઈ ડેટાબેઝ વગર GitHub Pages પર ચાલે છે. એડમિન પેનલમાં કરેલા ફેરફારો માત્ર તમારા આ બ્રાઉઝરની localStorage માં અસ્થાયી રૂપે સાચવાય છે—તે આપમેળે અન્ય ફોન કે કમ્પ્યુટર પર દેખાતા નથી.'
            : 'Because this website runs as a 100% static site on GitHub Pages without a database or backend server, changes saved in this Admin Panel are stored only in your current browser (localStorage) for drafting and previewing. They do not automatically sync to other visitors or devices.'}
        </p>
      </div>

      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-3">
        <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu'
            ? '૨. ફેરફારોને બધા માટે લાઇવ (Publish) કેવી રીતે કરવા?'
            : '2. How to Publish Updates to All Visitors'}
        </h3>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
          <li>
            {lang === 'gu'
              ? 'Import & Export વિભાગમાંથી publishedContent.json ફાઇલ ડાઉનલોડ કરો.'
              : 'Go to Import & Export and click "Download publishedContent.json".'}
          </li>
          <li>
            {lang === 'gu'
              ? 'તમારા નવા ફોટોગ્રાફ્સ રિપોઝિટરીના public/uploads/ માં અને PDF દસ્તાવેજો public/documents/ માં મૂકો.'
              : 'Place any new photos inside public/uploads/ and any new PDFs inside public/documents/ in your GitHub repository (matching the relative paths entered in Admin, e.g. documents/notice.pdf).'}
          </li>
          <li>
            {lang === 'gu'
              ? 'રિપોઝિટરીની src/data/publishedContent.json ફાઇલને ડાઉનલોડ કરેલી ફાઇલથી બદલો.'
              : 'Replace src/data/publishedContent.json in your GitHub repository with the downloaded file.'}
          </li>
          <li>
            {lang === 'gu'
              ? 'main બ્રાન્ચમાં Commit અને Push કરો. GitHub Actions આપમેળે TypeScript ચેક કરીને નવી સાઇટ લાઇવ કરશે.'
              : 'Commit and push to the main branch. The included .github/workflows/deploy.yml workflow automatically runs npm run typecheck, builds dist/, and deploys to GitHub Pages.'}
          </li>
        </ol>
      </div>

      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-3">
        <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu'
            ? '૩. GitHub Pages શરૂ કરવાના મેન્યુઅલ પગલાં'
            : '3. Manual GitHub Repository Setup Checklist'}
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
          <li>Open your repository on GitHub and go to Settings → Pages.</li>
          <li>Under Build and deployment → Source, choose GitHub Actions.</li>
          <li>Push to main (or run the workflow manually from the Actions tab).</li>
          <li>
            Custom domain (optional): add your domain under Settings → Pages → Custom domain. Because vite.config.ts uses relative base (./), both repository subpath URLs and custom domains work seamlessly.
          </li>
        </ul>
      </div>
    </div>
  );
};
