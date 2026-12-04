import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getPublishedSiteData } from '../data/defaultContent';
import { pickText, UI_STRINGS, type UiDictionary } from '../data/translations';
import { validateSiteData } from '../lib/validation';
import type {
  Language,
  LocalizedText,
  SiteData,
  ThemeSettings,
  VisitorThemeMode,
} from '../types/site';

const LANG_STORAGE_KEY = 'ms_halol_lang';
const VISITOR_THEME_KEY = 'ms_halol_visitor_theme';
const SITE_DATA_STORAGE_KEY = 'ms_halol_site_data_v1';

interface SiteContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: LocalizedText) => string;
  ui: UiDictionary;
  visitorTheme: VisitorThemeMode;
  setVisitorTheme: (mode: VisitorThemeMode) => void;
  resolvedDark: boolean;
  siteData: SiteData;
  hasLocalDraft: boolean;
  updateSiteData: (updater: (prev: SiteData) => SiteData) => void;
  replaceSiteData: (next: SiteData) => void;
  resetToPublished: () => void;
  applyThemeTokens: (theme: ThemeSettings, isDark: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function loadInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'gu' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function loadInitialVisitorTheme(): VisitorThemeMode {
  try {
    const stored = localStorage.getItem(VISITOR_THEME_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'system';
}

function loadInitialSiteData(): { data: SiteData; hasDraft: boolean } {
  const published = getPublishedSiteData();
  try {
    const raw = localStorage.getItem(SITE_DATA_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      const validated = validateSiteData(parsed);
      if (validated.valid) {
        return { data: validated.data, hasDraft: true };
      }
    }
  } catch {
    // Fall back to published JSON
  }
  return { data: published, hasDraft: false };
}

function getSystemDarkPreference(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getButtonRadius(style: ThemeSettings['buttonStyle']): string {
  switch (style) {
    case 'sharp':
      return '4px';
    case 'soft':
      return '12px';
    case 'rounded':
    default:
      return '8px';
  }
}

function getCardRadius(style: ThemeSettings['cardStyle']): string {
  switch (style) {
    case 'flat':
      return '6px';
    case 'elevated':
      return '12px';
    case 'bordered':
    default:
      return '10px';
  }
}

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadInitialSiteData(), []);
  const [lang, setLangState] = useState<Language>(() => loadInitialLanguage());
  const [visitorTheme, setVisitorThemeState] = useState<VisitorThemeMode>(() =>
    loadInitialVisitorTheme()
  );
  const [systemDark, setSystemDark] = useState<boolean>(() => getSystemDarkPreference());
  const [siteData, setSiteData] = useState<SiteData>(initial.data);
  const [hasLocalDraft, setHasLocalDraft] = useState<boolean>(initial.hasDraft);

  useEffect(() => {
    if (!window.matchMedia) {
      return;
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const resolvedDark = useMemo(() => {
    if (visitorTheme === 'dark') {
      return true;
    }
    if (visitorTheme === 'light') {
      return false;
    }
    if (siteData.theme.preset === 'dark') {
      return true;
    }
    return systemDark;
  }, [visitorTheme, siteData.theme.preset, systemDark]);

  const applyThemeTokens = useCallback((theme: ThemeSettings, isDark: boolean) => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.style.setProperty('--brand-primary', isDark ? '#60A5FA' : theme.primaryColor);
    root.style.setProperty('--brand-secondary', isDark ? '#1E293B' : theme.secondaryColor);
    root.style.setProperty('--brand-accent', isDark ? '#F59E0B' : theme.accentColor);
    root.style.setProperty(
      '--site-bg',
      isDark ? (theme.preset === 'dark' ? theme.backgroundColor : '#0B1120') : theme.backgroundColor
    );
    root.style.setProperty('--site-surface', isDark ? '#111827' : '#FFFFFF');
    root.style.setProperty(
      '--site-text',
      isDark ? '#F1F5F9' : theme.textColor
    );
    root.style.setProperty(
      '--site-border',
      isDark ? '#1E293B' : theme.surfaceBorderColor
    );
    root.style.setProperty('--btn-radius', getButtonRadius(theme.buttonStyle));
    root.style.setProperty('--card-radius', getCardRadius(theme.cardStyle));
  }, []);

  useEffect(() => {
    applyThemeTokens(siteData.theme, resolvedDark);
  }, [siteData.theme, resolvedDark, applyThemeTokens]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage error
    }
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'gu' : 'en'));
  }, []);

  const setVisitorTheme = useCallback((mode: VisitorThemeMode) => {
    setVisitorThemeState(mode);
    try {
      localStorage.setItem(VISITOR_THEME_KEY, mode);
    } catch {
      // Ignore storage error
    }
  }, []);

  const persistDraft = useCallback((nextData: SiteData) => {
    try {
      localStorage.setItem(SITE_DATA_STORAGE_KEY, JSON.stringify(nextData));
      setHasLocalDraft(true);
    } catch {
      // Storage quota exceeded (e.g. very large base64 file); state still updates in memory
    }
  }, []);

  const updateSiteData = useCallback(
    (updater: (prev: SiteData) => SiteData) => {
      setSiteData((prev) => {
        const updated = {
          ...updater(prev),
          lastUpdated: new Date().toISOString().slice(0, 10),
        };
        persistDraft(updated);
        return updated;
      });
    },
    [persistDraft]
  );

  const replaceSiteData = useCallback(
    (next: SiteData) => {
      setSiteData(next);
      persistDraft(next);
    },
    [persistDraft]
  );

  const resetToPublished = useCallback(() => {
    const published = getPublishedSiteData();
    try {
      localStorage.removeItem(SITE_DATA_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setSiteData(published);
    setHasLocalDraft(false);
  }, []);

  const t = useCallback((text: LocalizedText) => pickText(text, lang), [lang]);

  const value: SiteContextValue = {
    lang,
    setLang,
    toggleLang,
    t,
    ui: UI_STRINGS[lang],
    visitorTheme,
    setVisitorTheme,
    resolvedDark,
    siteData,
    hasLocalDraft,
    updateSiteData,
    replaceSiteData,
    resetToPublished,
    applyThemeTokens,
  };

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
};

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
