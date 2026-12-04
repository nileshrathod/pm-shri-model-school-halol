export type Language = 'en' | 'gu';

export type VisitorThemeMode = 'system' | 'light' | 'dark';

export type AdminThemePreset =
  | 'light'
  | 'dark'
  | 'warm-cream'
  | 'elegant'
  | 'modern-minimal'
  | 'school-classic';

export type HeaderStyle = 'solid' | 'translucent' | 'bordered';
export type FooterStyle = 'classic' | 'dark-slate' | 'minimal';
export type ButtonStyle = 'rounded' | 'sharp' | 'soft';
export type CardStyle = 'bordered' | 'elevated' | 'flat';

export interface LocalizedText {
  en: string;
  gu: string;
}

export interface ThemeSettings {
  preset: AdminThemePreset;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  headerStyle: HeaderStyle;
  footerStyle: FooterStyle;
  buttonStyle: ButtonStyle;
  cardStyle: CardStyle;
  surfaceBorderColor: string;
}

export interface AcademicStream {
  id: string;
  title: LocalizedText;
  grades: LocalizedText;
  description: LocalizedText;
}

export interface FacilityItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface SchoolInfo {
  schoolName: LocalizedText;
  tagline: LocalizedText;
  udiseCode: string;
  establishedYear: string;
  category: LocalizedText;
  classesTaught: LocalizedText;
  mediumOfInstruction: LocalizedText;
  locationSummary: LocalizedText;
  logoText: string;
  logoImage: string;
  aboutIntro: LocalizedText;
  vision: LocalizedText;
  mission: LocalizedText;
  pmShriOverview: LocalizedText;
  principalName: LocalizedText;
  principalDesignation: LocalizedText;
  principalMessage: LocalizedText;
  leadershipNote: LocalizedText;
  academicsOverview: LocalizedText;
  admissionsOverview: LocalizedText;
  admissionsChecklist: LocalizedText[];
  infrastructureOverview: LocalizedText;
  studentActivitiesOverview: LocalizedText;
  academicStreams: AcademicStream[];
  facilities: FacilityItem[];
}

export interface HomepageSettings {
  heroKicker: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage: string;
  primaryCtaLabel: LocalizedText;
  secondaryCtaLabel: LocalizedText;
  aboutSectionHeading: LocalizedText;
  featuredQuote: LocalizedText;
  showAnnouncements: boolean;
  showAcademics: boolean;
  showAchievements: boolean;
  showNews: boolean;
  showEvents: boolean;
  showGallery: boolean;
  showVideos: boolean;
}

export type NewsCategory =
  | 'school-news'
  | 'academic-activities'
  | 'exams-results'
  | 'admissions'
  | 'sports'
  | 'cultural-events'
  | 'student-achievements'
  | 'government-circulars'
  | 'general-notices';

export interface NewsItem {
  id: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText;
  category: NewsCategory;
  date: string;
  image: string;
  attachmentUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  author: LocalizedText;
}

export interface AnnouncementItem {
  id: string;
  title: LocalizedText;
  content: LocalizedText;
  category: NewsCategory;
  date: string;
  attachmentUrl: string;
  urgent: boolean;
  published: boolean;
  order: number;
}

export type EventCategory =
  | 'school-function'
  | 'examination'
  | 'ptm'
  | 'competition'
  | 'celebration'
  | 'educational-activity'
  | 'holiday';

export interface EventItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: EventCategory;
  date: string;
  time: string;
  location: LocalizedText;
  image: string;
  attachmentUrl: string;
  published: boolean;
}

export type VideoCategory =
  | 'campus-life'
  | 'academic'
  | 'cultural'
  | 'sports'
  | 'celebrations'
  | 'pm-shri';

export interface VideoItem {
  id: string;
  youtubeUrl: string;
  videoId: string;
  title: LocalizedText;
  description: LocalizedText;
  category: VideoCategory;
  date: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export type GalleryCategory =
  | 'campus'
  | 'classroom'
  | 'cultural'
  | 'sports'
  | 'science'
  | 'achievements'
  | 'celebrations'
  | 'tours';

export interface GalleryAlbum {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: GalleryCategory;
  coverImage: string;
  order: number;
}

export interface GalleryPhoto {
  id: string;
  albumId: string;
  title: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
  category: GalleryCategory;
  imageUrl: string;
  featured: boolean;
  order: number;
}

export type AchievementCategory =
  | 'academic'
  | 'sports'
  | 'competition'
  | 'award'
  | 'alumni'
  | 'milestone';

export interface AchievementItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: AchievementCategory;
  date: string;
  honoree: LocalizedText;
  image: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export type DocumentCategory =
  | 'admission-forms'
  | 'school-circulars'
  | 'examination-notices'
  | 'academic-calendars'
  | 'results-reports'
  | 'government-circulars'
  | 'other';

export interface DocumentItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: DocumentCategory;
  date: string;
  fileUrl: string;
  fileName: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface NavSubItem {
  id: string;
  label: LocalizedText;
  path: string;
  enabled: boolean;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
  path: string;
  enabled: boolean;
  order: number;
  children?: NavSubItem[];
}

export interface SocialLinks {
  instagram: string;
  youtube: string;
  googleReference: string;
  schoolDirectory: string;
}

export interface ContactInfo {
  address: LocalizedText;
  phone: string;
  email: string;
  officeHours: LocalizedText;
  mapLink: string;
  visitNote: LocalizedText;
}

export interface SiteData {
  schemaVersion: number;
  lastUpdated: string;
  schoolInfo: SchoolInfo;
  theme: ThemeSettings;
  homepage: HomepageSettings;
  navigation: NavItem[];
  news: NewsItem[];
  announcements: AnnouncementItem[];
  events: EventItem[];
  videos: VideoItem[];
  galleryAlbums: GalleryAlbum[];
  galleryPhotos: GalleryPhoto[];
  achievements: AchievementItem[];
  documents: DocumentItem[];
  social: SocialLinks;
  contact: ContactInfo;
}

export type AdminSectionId =
  | 'overview'
  | 'theme'
  | 'homepage'
  | 'school-info'
  | 'news'
  | 'announcements'
  | 'events'
  | 'videos'
  | 'gallery'
  | 'achievements'
  | 'navigation'
  | 'documents'
  | 'social'
  | 'contact'
  | 'import-export'
  | 'preview'
  | 'help';
