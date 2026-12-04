import React, { useEffect, useState } from 'react';
import { Check, Eye, RotateCcw, Save } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { THEME_PRESETS } from '../../data/defaultContent';
import { THEME_PRESET_LABELS } from '../../data/translations';
import type {
  AdminThemePreset,
  ButtonStyle,
  CardStyle,
  FooterStyle,
  HeaderStyle,
  ThemeSettings,
} from '../../types/site';

const PRESET_KEYS: AdminThemePreset[] = [
  'light',
  'dark',
  'warm-cream',
  'elegant',
  'modern-minimal',
  'school-classic',
];

export const AdminThemeEditor: React.FC = () => {
  const { lang, t, siteData, updateSiteData, applyThemeTokens, resolvedDark } = useSite();
  const [draftTheme, setDraftTheme] = useState<ThemeSettings>(() => siteData.theme);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isPreviewing, setIsPreviewing] = useState(false);

  useEffect(() => {
    setDraftTheme(siteData.theme);
  }, [siteData.theme]);

  useEffect(() => {
    return () => {
      // Restore saved theme tokens if leaving without saving preview
      applyThemeTokens(siteData.theme, resolvedDark);
    };
  }, [siteData.theme, resolvedDark, applyThemeTokens]);

  const handleSelectPreset = (preset: AdminThemePreset) => {
    const next = { ...THEME_PRESETS[preset] };
    setDraftTheme(next);
    setStatusMessage('');
  };

  const handlePreviewTheme = () => {
    applyThemeTokens(draftTheme, draftTheme.preset === 'dark' ? true : resolvedDark);
    setIsPreviewing(true);
    setStatusMessage(
      lang === 'gu'
        ? 'અસ્થાયી પૂર્વાવલોકન લાગુ કર્યું છે. કાયમી રાખવા માટે "થીમ સાચવો" દબાવો.'
        : 'Live preview applied across the app. Click "Save Theme" to keep this local site configuration.'
    );
  };

  const handleSaveTheme = () => {
    updateSiteData((prev) => ({ ...prev, theme: draftTheme }));
    setIsPreviewing(false);
    setStatusMessage(
      lang === 'gu'
        ? 'થીમ લોકલ બ્રાઉઝરમાં સાચવવામાં આવી છે! બધા મુલાકાતીઓ માટે પ્રકાશિત કરવા Import & Export માંથી JSON ડાઉનલોડ કરો.'
        : 'Theme saved to public site configuration! Export publishedContent.json and redeploy to publish to all visitors.'
    );
  };

  const handleResetTheme = () => {
    const defaultClassic = { ...THEME_PRESETS['school-classic'] };
    setDraftTheme(defaultClassic);
    updateSiteData((prev) => ({ ...prev, theme: defaultClassic }));
    setIsPreviewing(false);
    setStatusMessage(
      lang === 'gu' ? 'ડિફોલ્ટ સ્કૂલ ક્લાસિક થીમ પર રીસેટ કર્યું.' : 'Reset to default School Classic theme.'
    );
  };

  const labelCls = 'block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1.5';
  const selectCls =
    'w-full px-3 py-2 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100';

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'વેબસાઇટ થીમ સેટિંગ્સ' : 'Website Theme Settings'}
        </h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-slate-300">
          {lang === 'gu'
            ? 'જાહેર વેબસાઇટ માટે ડિફોલ્ટ થીમ, રંગો, હેડર, ફૂટર, બટન અને કાર્ડ શૈલી પસંદ કરો. મુલાકાતીઓનો પોતાનો લાઇટ/ડાર્ક ટૉગલ સ્વતંત્ર રહે છે.'
            : 'Configure the default public website theme, palette, header, footer, button, and card styles. Visitor-selected light/dark preferences remain separate and override only light/dark polarity.'}
        </p>
      </div>

      {/* 1. 6 Theme Presets Visual Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-stone-800 dark:text-slate-200">
          {lang === 'gu' ? 'થીમ પ્રીસેટ્સ' : 'Theme Presets'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRESET_KEYS.map((presetKey) => {
            const preset = THEME_PRESETS[presetKey];
            const meta = THEME_PRESET_LABELS[presetKey];
            const active = draftTheme.preset === presetKey;

            return (
              <button
                key={presetKey}
                type="button"
                onClick={() => handleSelectPreset(presetKey)}
                className={`text-left p-4 rounded-lg border transition-all ${
                  active
                    ? 'border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/30 bg-[var(--site-surface)]'
                    : 'border-[var(--site-border)] bg-[var(--site-surface)] hover:border-stone-400'
                }`}
              >
                {/* Mini Visual Swatch Preview */}
                <div
                  className="h-16 rounded-md p-2.5 mb-3 border flex flex-col justify-between"
                  style={{
                    backgroundColor: preset.backgroundColor,
                    borderColor: preset.surfaceBorderColor,
                    color: preset.textColor,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold">Model School Halol</span>
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: preset.accentColor }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-12 rounded-sm"
                      style={{ backgroundColor: preset.primaryColor }}
                    />
                    <span
                      className="h-2.5 w-8 rounded-sm opacity-70"
                      style={{ backgroundColor: preset.secondaryColor }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                    {t(meta.label)}
                  </span>
                  {active && <Check className="w-4 h-4 text-[var(--brand-primary)]" />}
                </div>
                <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                  {t(meta.description)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Color Customization */}
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-5">
        <h3 className="text-sm font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'રંગ અને સરફેસ કસ્ટમાઇઝેશન' : 'Color & Surface Customization'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(
            [
              ['primaryColor', lang === 'gu' ? 'પ્રાથમિક રંગ (Primary)' : 'Primary Color'],
              ['secondaryColor', lang === 'gu' ? 'સેકન્ડરી રંગ (Secondary)' : 'Secondary Color'],
              ['accentColor', lang === 'gu' ? 'એક્સેન્ટ રંગ (Accent)' : 'Accent Color'],
              ['backgroundColor', lang === 'gu' ? 'પૃષ્ઠભૂમિ રંગ (Background)' : 'Background Color'],
              ['textColor', lang === 'gu' ? 'લખાણ રંગ (Text)' : 'Text Color'],
              ['surfaceBorderColor', lang === 'gu' ? 'બોર્ડર રંગ (Border)' : 'Border Color'],
            ] as const
          ).map(([field, label]) => (
            <div key={field} className="space-y-1">
              <label className={labelCls}>{label}</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={draftTheme[field]}
                  onChange={(e) =>
                    setDraftTheme((prev) => ({ ...prev, [field]: e.target.value }))
                  }
                  className="w-10 h-9 p-0.5 rounded border border-[var(--site-border)] cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={draftTheme[field]}
                  onChange={(e) =>
                    setDraftTheme((prev) => ({ ...prev, [field]: e.target.value }))
                  }
                  className="flex-1 px-2.5 py-2 text-xs font-mono-tabular bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Structural Appearance Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--site-border)]">
          <div>
            <label className={labelCls}>
              {lang === 'gu' ? 'હેડર શૈલી' : 'Header Appearance'}
            </label>
            <select
              value={draftTheme.headerStyle}
              onChange={(e) =>
                setDraftTheme((prev) => ({
                  ...prev,
                  headerStyle: e.target.value as HeaderStyle,
                }))
              }
              className={selectCls}
            >
              <option value="solid">Solid</option>
              <option value="translucent">Translucent</option>
              <option value="bordered">Accent Bordered</option>
            </select>
          </div>

          <div>
            <label className={labelCls}>
              {lang === 'gu' ? 'ફૂટર શૈલી' : 'Footer Appearance'}
            </label>
            <select
              value={draftTheme.footerStyle}
              onChange={(e) =>
                setDraftTheme((prev) => ({
                  ...prev,
                  footerStyle: e.target.value as FooterStyle,
                }))
              }
              className={selectCls}
            >
              <option value="dark-slate">Dark Slate</option>
              <option value="classic">Classic Warm</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>

          <div>
            <label className={labelCls}>
              {lang === 'gu' ? 'બટન શૈલી' : 'Button Style'}
            </label>
            <select
              value={draftTheme.buttonStyle}
              onChange={(e) =>
                setDraftTheme((prev) => ({
                  ...prev,
                  buttonStyle: e.target.value as ButtonStyle,
                }))
              }
              className={selectCls}
            >
              <option value="rounded">Rounded (8px)</option>
              <option value="sharp">Sharp (4px)</option>
              <option value="soft">Soft (12px)</option>
            </select>
          </div>

          <div>
            <label className={labelCls}>
              {lang === 'gu' ? 'કાર્ડ શૈલી' : 'Card Style'}
            </label>
            <select
              value={draftTheme.cardStyle}
              onChange={(e) =>
                setDraftTheme((prev) => ({
                  ...prev,
                  cardStyle: e.target.value as CardStyle,
                }))
              }
              className={selectCls}
            >
              <option value="bordered">Hairline Bordered</option>
              <option value="elevated">Elevated Shadow</option>
              <option value="flat">Flat Tonal</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Interactive Component Preview Box */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-stone-800 dark:text-slate-200">
          {lang === 'gu' ? 'લાઇવ કોમ્પોનન્ટ પૂર્વાવલોકન' : 'Component Style Preview'}
        </h3>
        <div
          className="p-6 border transition-colors"
          style={{
            backgroundColor: draftTheme.backgroundColor,
            color: draftTheme.textColor,
            borderColor: draftTheme.surfaceBorderColor,
            borderRadius:
              draftTheme.cardStyle === 'flat'
                ? '6px'
                : draftTheme.cardStyle === 'elevated'
                ? '12px'
                : '10px',
            boxShadow:
              draftTheme.cardStyle === 'elevated' ? '0 8px 24px rgba(0,0,0,0.08)' : 'none',
          }}
        >
          <p className="text-xs font-medium opacity-75 mb-1">
            {lang === 'gu' ? 'ઉદાહરણ કાર્ડ · શાળા સમાચાર' : 'Sample Card · School Dispatch'}
          </p>
          <h4 className="font-editorial text-xl font-semibold mb-2">
            {t(siteData.schoolInfo.schoolName)}
          </h4>
          <p className="text-sm opacity-85 mb-4 max-w-xl">
            {t(siteData.schoolInfo.vision)}
          </p>
          <div className="flex flex-wrap gap-3">
            <span
              className="px-4 py-2 text-xs font-semibold text-white inline-block"
              style={{
                backgroundColor: draftTheme.primaryColor,
                borderRadius:
                  draftTheme.buttonStyle === 'sharp'
                    ? '4px'
                    : draftTheme.buttonStyle === 'soft'
                    ? '12px'
                    : '8px',
              }}
            >
              {lang === 'gu' ? 'પ્રાથમિક બટન' : 'Primary Action'}
            </span>
            <span
              className="px-4 py-2 text-xs font-semibold border inline-block"
              style={{
                borderColor: draftTheme.surfaceBorderColor,
                color: draftTheme.accentColor,
                borderRadius:
                  draftTheme.buttonStyle === 'sharp'
                    ? '4px'
                    : draftTheme.buttonStyle === 'soft'
                    ? '12px'
                    : '8px',
              }}
            >
              {lang === 'gu' ? 'એક્સેન્ટ લિંક' : 'Accent Highlight'}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handlePreviewTheme}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[var(--site-border)] rounded-md bg-[var(--site-surface)] text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'થીમ પ્રિવ્યુ કરો' : 'Preview Theme'}</span>
        </button>

        <button
          type="button"
          onClick={handleSaveTheme}
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'થીમ સાચવો' : 'Save Theme'}</span>
        </button>

        <button
          type="button"
          onClick={handleResetTheme}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[var(--site-border)] rounded-md text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'ડિફોલ્ટ પર રીસેટ' : 'Reset to Default'}</span>
        </button>
      </div>

      {statusMessage && (
        <p className="p-3.5 text-xs sm:text-sm rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200">
          {statusMessage}
          {isPreviewing ? ' (Preview mode)' : ''}
        </p>
      )}
    </div>
  );
};
