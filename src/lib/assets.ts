import heroCampusImg from '../assets/images/hero_school_campus_1796410700972.jpg';
import classroomSmartImg from '../assets/images/classroom_smart_learning_1796410700122.jpg';
import scienceLabImg from '../assets/images/science_lab_stem_1796410700892.jpg';
import libraryHallImg from '../assets/images/library_reading_hall_1796410700703.jpg';
import sportsGroundImg from '../assets/images/sports_playground_campus_1796410701311.jpg';

export type BundledAssetKey =
  | 'asset:campus-hero'
  | 'asset:classroom-smart'
  | 'asset:science-lab'
  | 'asset:library-hall'
  | 'asset:sports-ground';

export const BUNDLED_ASSETS: Record<BundledAssetKey, string> = {
  'asset:campus-hero': heroCampusImg,
  'asset:classroom-smart': classroomSmartImg,
  'asset:science-lab': scienceLabImg,
  'asset:library-hall': libraryHallImg,
  'asset:sports-ground': sportsGroundImg,
};

export const BUNDLED_ASSET_LABELS: Array<{ key: BundledAssetKey; labelEn: string; labelGu: string }> = [
  { key: 'asset:campus-hero', labelEn: 'School Campus Exterior', labelGu: 'શાળા કેમ્પસ મુખ્ય દૃશ્ય' },
  { key: 'asset:classroom-smart', labelEn: 'Smart Classroom', labelGu: 'સ્માર્ટ વર્ગખંડ' },
  { key: 'asset:science-lab', labelEn: 'Science & STEM Laboratory', labelGu: 'વિજ્ઞાન અને STEM પ્રયોગશાળા' },
  { key: 'asset:library-hall', labelEn: 'School Library Hall', labelGu: 'શાળા પુસ્તકાલય ખંડ' },
  { key: 'asset:sports-ground', labelEn: 'Sports & Assembly Ground', labelGu: 'રમતગમત અને પ્રાર્થના મેદાન' },
];

export function resolveMediaUrl(rawUrl: string | undefined | null): string {
  if (!rawUrl) {
    return '';
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }
  if (trimmed in BUNDLED_ASSETS) {
    return BUNDLED_ASSETS[trimmed as BundledAssetKey];
  }
  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
  ) {
    return trimmed;
  }
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
