import publishedJson from './publishedContent.json';
import { validateSiteData } from '../lib/validation';
import type { AdminThemePreset, SiteData, ThemeSettings } from '../types/site';

export const THEME_PRESETS: Record<AdminThemePreset, ThemeSettings> = {
  light: {
    preset: 'light',
    primaryColor: '#1D4ED8',
    secondaryColor: '#0F172A',
    accentColor: '#B45309',
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
    headerStyle: 'solid',
    footerStyle: 'classic',
    buttonStyle: 'rounded',
    cardStyle: 'bordered',
    surfaceBorderColor: '#E2E8F0',
  },
  dark: {
    preset: 'dark',
    primaryColor: '#3B82F6',
    secondaryColor: '#1E293B',
    accentColor: '#F59E0B',
    backgroundColor: '#0B1120',
    textColor: '#F1F5F9',
    headerStyle: 'solid',
    footerStyle: 'dark-slate',
    buttonStyle: 'rounded',
    cardStyle: 'bordered',
    surfaceBorderColor: '#1E293B',
  },
  'warm-cream': {
    preset: 'warm-cream',
    primaryColor: '#7C2D12',
    secondaryColor: '#292524',
    accentColor: '#B45309',
    backgroundColor: '#FBF8F3',
    textColor: '#1C1917',
    headerStyle: 'translucent',
    footerStyle: 'classic',
    buttonStyle: 'soft',
    cardStyle: 'bordered',
    surfaceBorderColor: '#E7E0D6',
  },
  elegant: {
    preset: 'elegant',
    primaryColor: '#1E293B',
    secondaryColor: '#334155',
    accentColor: '#92400E',
    backgroundColor: '#F8FAFC',
    textColor: '#0F172A',
    headerStyle: 'bordered',
    footerStyle: 'dark-slate',
    buttonStyle: 'sharp',
    cardStyle: 'flat',
    surfaceBorderColor: '#CBD5E1',
  },
  'modern-minimal': {
    preset: 'modern-minimal',
    primaryColor: '#0F172A',
    secondaryColor: '#475569',
    accentColor: '#0369A1',
    backgroundColor: '#FFFFFF',
    textColor: '#111827',
    headerStyle: 'translucent',
    footerStyle: 'minimal',
    buttonStyle: 'sharp',
    cardStyle: 'bordered',
    surfaceBorderColor: '#E5E7EB',
  },
  'school-classic': {
    preset: 'school-classic',
    primaryColor: '#1E3A8A',
    secondaryColor: '#0F172A',
    accentColor: '#B45309',
    backgroundColor: '#FAF9F6',
    textColor: '#1C1917',
    headerStyle: 'solid',
    footerStyle: 'dark-slate',
    buttonStyle: 'rounded',
    cardStyle: 'bordered',
    surfaceBorderColor: '#E5E0D8',
  },
};

function cloneSiteData(data: SiteData): SiteData {
  if (typeof structuredClone === 'function') {
    return structuredClone(data);
  }
  return JSON.parse(JSON.stringify(data)) as SiteData;
}

export function getPublishedSiteData(): SiteData {
  const checked = validateSiteData(publishedJson);
  if (checked.valid) {
    return cloneSiteData(checked.data);
  }
  throw new Error(`Invalid publishedContent.json: ${checked.errors.join('; ')}`);
}
