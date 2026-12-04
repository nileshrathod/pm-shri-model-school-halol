import type {
  AchievementCategory,
  AdminThemePreset,
  ButtonStyle,
  CardStyle,
  DocumentCategory,
  EventCategory,
  FooterStyle,
  GalleryCategory,
  HeaderStyle,
  NewsCategory,
  SiteData,
  VideoCategory,
} from '../types/site';

export type ValidationResult =
  | { valid: true; data: SiteData }
  | { valid: false; errors: string[] };

const THEME_PRESETS: AdminThemePreset[] = [
  'light',
  'dark',
  'warm-cream',
  'elegant',
  'modern-minimal',
  'school-classic',
];
const HEADER_STYLES: HeaderStyle[] = ['solid', 'translucent', 'bordered'];
const FOOTER_STYLES: FooterStyle[] = ['classic', 'dark-slate', 'minimal'];
const BUTTON_STYLES: ButtonStyle[] = ['rounded', 'sharp', 'soft'];
const CARD_STYLES: CardStyle[] = ['bordered', 'elevated', 'flat'];

const NEWS_CATEGORIES: NewsCategory[] = [
  'school-news',
  'academic-activities',
  'exams-results',
  'admissions',
  'sports',
  'cultural-events',
  'student-achievements',
  'government-circulars',
  'general-notices',
];

const EVENT_CATEGORIES: EventCategory[] = [
  'school-function',
  'examination',
  'ptm',
  'competition',
  'celebration',
  'educational-activity',
  'holiday',
];

const VIDEO_CATEGORIES: VideoCategory[] = [
  'campus-life',
  'academic',
  'cultural',
  'sports',
  'celebrations',
  'pm-shri',
];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'campus',
  'classroom',
  'cultural',
  'sports',
  'science',
  'achievements',
  'celebrations',
  'tours',
];

const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'academic',
  'sports',
  'competition',
  'award',
  'alumni',
  'milestone',
];

const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  'admission-forms',
  'school-circulars',
  'examination-notices',
  'academic-calendars',
  'results-reports',
  'government-circulars',
  'other',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isLocalizedText(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.en === 'string' &&
    typeof value.gu === 'string'
  );
}

function isOneOf<T extends string>(value: unknown, allowed: readonly T[]): value is T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value);
}

export function validateSiteData(raw: unknown): ValidationResult {
  const errors: string[] = [];

  if (!isRecord(raw)) {
    return { valid: false, errors: ['Root JSON value must be an object.'] };
  }

  if (typeof raw.schemaVersion !== 'number') {
    errors.push('Missing or invalid numeric "schemaVersion".');
  }

  if (!isRecord(raw.schoolInfo)) {
    errors.push('Missing "schoolInfo" object.');
  } else {
    if (!isLocalizedText(raw.schoolInfo.schoolName)) {
      errors.push('"schoolInfo.schoolName" must contain "en" and "gu" strings.');
    }
    if (!isLocalizedText(raw.schoolInfo.vision)) {
      errors.push('"schoolInfo.vision" must contain "en" and "gu" strings.');
    }
    if (!isLocalizedText(raw.schoolInfo.mission)) {
      errors.push('"schoolInfo.mission" must contain "en" and "gu" strings.');
    }
    if (!Array.isArray(raw.schoolInfo.academicStreams)) {
      errors.push('"schoolInfo.academicStreams" must be an array.');
    }
    if (!Array.isArray(raw.schoolInfo.facilities)) {
      errors.push('"schoolInfo.facilities" must be an array.');
    }
  }

  if (!isRecord(raw.theme)) {
    errors.push('Missing "theme" configuration object.');
  } else {
    if (!isOneOf(raw.theme.preset, THEME_PRESETS)) {
      errors.push(`Invalid "theme.preset". Expected one of: ${THEME_PRESETS.join(', ')}.`);
    }
    if (!isOneOf(raw.theme.headerStyle, HEADER_STYLES)) {
      errors.push('Invalid "theme.headerStyle".');
    }
    if (!isOneOf(raw.theme.footerStyle, FOOTER_STYLES)) {
      errors.push('Invalid "theme.footerStyle".');
    }
    if (!isOneOf(raw.theme.buttonStyle, BUTTON_STYLES)) {
      errors.push('Invalid "theme.buttonStyle".');
    }
    if (!isOneOf(raw.theme.cardStyle, CARD_STYLES)) {
      errors.push('Invalid "theme.cardStyle".');
    }
    if (typeof raw.theme.primaryColor !== 'string' || typeof raw.theme.accentColor !== 'string') {
      errors.push('Theme colors must be valid strings.');
    }
  }

  if (!isRecord(raw.homepage)) {
    errors.push('Missing "homepage" object.');
  } else {
    if (!isLocalizedText(raw.homepage.heroTitle) || !isLocalizedText(raw.homepage.heroSubtitle)) {
      errors.push('"homepage.heroTitle" and "homepage.heroSubtitle" must be bilingual objects.');
    }
  }

  if (!Array.isArray(raw.navigation)) {
    errors.push('"navigation" must be an array.');
  } else {
    raw.navigation.forEach((item, index) => {
      if (!isRecord(item) || !isLocalizedText(item.label) || typeof item.path !== 'string') {
        errors.push(`Invalid navigation item at index ${index}.`);
      }
    });
  }

  if (!Array.isArray(raw.news)) {
    errors.push('"news" must be an array.');
  } else {
    raw.news.forEach((item, index) => {
      if (
        !isRecord(item) ||
        !isLocalizedText(item.title) ||
        !isLocalizedText(item.content) ||
        !isOneOf(item.category, NEWS_CATEGORIES)
      ) {
        errors.push(`Invalid news item at index ${index}.`);
      }
    });
  }

  if (!Array.isArray(raw.announcements)) {
    errors.push('"announcements" must be an array.');
  } else {
    raw.announcements.forEach((item, index) => {
      if (
        !isRecord(item) ||
        !isLocalizedText(item.title) ||
        !isOneOf(item.category, NEWS_CATEGORIES)
      ) {
        errors.push(`Invalid announcement at index ${index}.`);
      }
    });
  }

  if (!Array.isArray(raw.events)) {
    errors.push('"events" must be an array.');
  } else {
    raw.events.forEach((item, index) => {
      if (
        !isRecord(item) ||
        !isLocalizedText(item.title) ||
        !isOneOf(item.category, EVENT_CATEGORIES)
      ) {
        errors.push(`Invalid event at index ${index}.`);
      }
    });
  }

  if (!Array.isArray(raw.videos)) {
    errors.push('"videos" must be an array.');
  } else {
    raw.videos.forEach((item, index) => {
      if (
        !isRecord(item) ||
        !isLocalizedText(item.title) ||
        !isOneOf(item.category, VIDEO_CATEGORIES)
      ) {
        errors.push(`Invalid video entry at index ${index}.`);
      }
    });
  }

  if (!Array.isArray(raw.galleryAlbums) || !Array.isArray(raw.galleryPhotos)) {
    errors.push('"galleryAlbums" and "galleryPhotos" must be arrays.');
  } else {
    raw.galleryAlbums.forEach((album, index) => {
      if (
        !isRecord(album) ||
        !isLocalizedText(album.title) ||
        !isOneOf(album.category, GALLERY_CATEGORIES)
      ) {
        errors.push(`Invalid gallery album at index ${index}.`);
      }
    });
    raw.galleryPhotos.forEach((photo, index) => {
      if (
        !isRecord(photo) ||
        !isLocalizedText(photo.caption) ||
        !isOneOf(photo.category, GALLERY_CATEGORIES)
      ) {
        errors.push(`Invalid gallery photo at index ${index}.`);
      }
    });
  }

  if (!Array.isArray(raw.achievements)) {
    errors.push('"achievements" must be an array.');
  } else {
    raw.achievements.forEach((item, index) => {
      if (
        !isRecord(item) ||
        !isLocalizedText(item.title) ||
        !isOneOf(item.category, ACHIEVEMENT_CATEGORIES)
      ) {
        errors.push(`Invalid achievement at index ${index}.`);
      }
    });
  }

  if (!Array.isArray(raw.documents)) {
    errors.push('"documents" must be an array.');
  } else {
    raw.documents.forEach((item, index) => {
      if (
        !isRecord(item) ||
        !isLocalizedText(item.title) ||
        !isOneOf(item.category, DOCUMENT_CATEGORIES)
      ) {
        errors.push(`Invalid document at index ${index}.`);
      }
    });
  }

  if (!isRecord(raw.social) || typeof raw.social.youtube !== 'string' || typeof raw.social.instagram !== 'string') {
    errors.push('Missing or invalid "social" links object.');
  }

  if (!isRecord(raw.contact) || !isLocalizedText(raw.contact.address) || !isLocalizedText(raw.contact.officeHours)) {
    errors.push('Missing or invalid "contact" information object.');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, data: raw as unknown as SiteData };
}
