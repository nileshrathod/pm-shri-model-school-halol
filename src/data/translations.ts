import type {
  AchievementCategory,
  AdminSectionId,
  AdminThemePreset,
  DocumentCategory,
  EventCategory,
  GalleryCategory,
  Language,
  LocalizedText,
  NewsCategory,
  VideoCategory,
} from '../types/site';

export const NEWS_CATEGORY_LABELS: Record<NewsCategory, LocalizedText> = {
  'school-news': { en: 'School News', gu: 'શાળાના સમાચાર' },
  'academic-activities': { en: 'Academic Activities', gu: 'શૈક્ષણિક પ્રવૃત્તિઓ' },
  'exams-results': { en: 'Exams & Results', gu: 'પરીક્ષા અને પરિણામ' },
  admissions: { en: 'Admissions', gu: 'પ્રવેશ સૂચનાઓ' },
  sports: { en: 'Sports', gu: 'રમતગમત' },
  'cultural-events': { en: 'Cultural Events', gu: 'સાંસ્કૃતિક કાર્યક્રમો' },
  'student-achievements': { en: 'Student Achievements', gu: 'વિદ્યાર્થી સિદ્ધિઓ' },
  'government-circulars': { en: 'Government Circulars', gu: 'સરકારી પરિપત્રો' },
  'general-notices': { en: 'General Notices', gu: 'સાંમાન્ય સૂચનાઓ' },
};

// Ensure natural Gujarati spelling for general notices
NEWS_CATEGORY_LABELS['general-notices'] = {
  en: 'General Notices',
  gu: 'સામાન્ય સૂચનાઓ',
};

export const EVENT_CATEGORY_LABELS: Record<EventCategory, LocalizedText> = {
  'school-function': { en: 'School Functions', gu: 'શાળા સમારંભો' },
  examination: { en: 'Examinations', gu: 'પરીક્ષાઓ' },
  ptm: { en: 'Parent-Teacher Meetings', gu: 'વાલી-શિક્ષક બેઠક' },
  competition: { en: 'Competitions', gu: 'સ્પર્ધાઓ' },
  celebration: { en: 'Celebrations', gu: 'ઉજવણી' },
  'educational-activity': { en: 'Educational Activities', gu: 'શૈક્ષણિક પ્રવૃત્તિઓ' },
  holiday: { en: 'Holidays', gu: 'રજાઓ' },
};

export const VIDEO_CATEGORY_LABELS: Record<VideoCategory, LocalizedText> = {
  'campus-life': { en: 'Campus Life', gu: 'શાળા પરિસર' },
  academic: { en: 'Academics & Labs', gu: 'શૈક્ષણિક અને પ્રયોગશાળા' },
  cultural: { en: 'Cultural Programs', gu: 'સાંસ્કૃતિક કાર્યક્રમો' },
  sports: { en: 'Sports', gu: 'રમતગમત' },
  celebrations: { en: 'Celebrations', gu: 'ઉજવણી' },
  'pm-shri': { en: 'PM SHRI Initiatives', gu: 'પીએમ શ્રી પહેલ' },
};

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategory, LocalizedText> = {
  campus: { en: 'School Campus', gu: 'શાળા પરિસર' },
  classroom: { en: 'Classroom Activities', gu: 'વર્ગખંડ પ્રવૃત્તિઓ' },
  cultural: { en: 'Cultural Programs', gu: 'સાંસ્કૃતિક કાર્યક્રમો' },
  sports: { en: 'Sports', gu: 'રમતગમત' },
  science: { en: 'Science Exhibitions', gu: 'વિજ્ઞાન પ્રદર્શન' },
  achievements: { en: 'Student Achievements', gu: 'વિદ્યાર્થી સિદ્ધિઓ' },
  celebrations: { en: 'Celebrations', gu: 'ઉજવણી' },
  tours: { en: 'Educational Tours', gu: 'શૈક્ષણિક પ્રવાસ' },
};

export const ACHIEVEMENT_CATEGORY_LABELS: Record<AchievementCategory, LocalizedText> = {
  academic: { en: 'Academic Accomplishments', gu: 'શૈક્ષણિક સિદ્ધિઓ' },
  sports: { en: 'Sports Achievements', gu: 'રમતગમત સિદ્ધિઓ' },
  competition: { en: 'Competition Results', gu: 'સ્પર્ધા પરિણામો' },
  award: { en: 'Awards & Honors', gu: 'પુરસ્કાર અને સન્માન' },
  alumni: { en: 'Alumni Stories', gu: 'પૂર્વ વિદ્યાર્થી ગાથા' },
  milestone: { en: 'School Milestones', gu: 'શાળાના સીમાચિહ્નો' },
};

export const DOCUMENT_CATEGORY_LABELS: Record<DocumentCategory, LocalizedText> = {
  'admission-forms': { en: 'Admission Forms', gu: 'પ્રવેશ ફોર્મ' },
  'school-circulars': { en: 'School Circulars', gu: 'શાળા પરિપત્રો' },
  'examination-notices': { en: 'Examination Notices', gu: 'પરીક્ષા સૂચનાઓ' },
  'academic-calendars': { en: 'Academic Calendars', gu: 'શૈક્ષણિક કેલેન્ડર' },
  'results-reports': { en: 'Results and Reports', gu: 'પરિણામ અને અહેવાલો' },
  'government-circulars': { en: 'Government Circulars', gu: 'સરકારી પરિપત્રો' },
  other: { en: 'Other School Documents', gu: 'અન્ય શાળા દસ્તાવેજો' },
};

export const THEME_PRESET_LABELS: Record<
  AdminThemePreset,
  { label: LocalizedText; description: LocalizedText }
> = {
  light: {
    label: { en: 'Light', gu: 'લાઇટ (સ્વચ્છ પ્રકાશ)' },
    description: {
      en: 'Crisp white reading canvas with deep navy institutional ink.',
      gu: 'સ્પષ્ટ સફેદ પૃષ્ઠભૂમિ અને ઊંડા નેવી અક્ષરો.',
    },
  },
  dark: {
    label: { en: 'Dark', gu: 'ડાર્ક (રાત્રિ થીમ)' },
    description: {
      en: 'Deep slate background engineered for comfortable low-light reading.',
      gu: 'ઓછા પ્રકાશમાં આરામદાયક વાંચન માટે ઘેરી સ્લેટ થીમ.',
    },
  },
  'warm-cream': {
    label: { en: 'Warm Cream', gu: 'વોર્મ ક્રીમ' },
    description: {
      en: 'Archival warm paper tone with heritage sandstone accents.',
      gu: 'સૌમ્ય ક્રીમ કાગળ અને પરંપરાગત સેન્ડસ્ટોન રંગ.',
    },
  },
  elegant: {
    label: { en: 'Elegant', gu: 'એલિગન્ટ' },
    description: {
      en: 'Refined editorial charcoal and muted bronze accents.',
      gu: 'સુઘડ ચારકોલ અને કાંસ્ય રંગની સંતુલિત ડિઝાઇન.',
    },
  },
  'modern-minimal': {
    label: { en: 'Modern Minimal', gu: 'મોડર્ન મિનિમલ' },
    description: {
      en: 'Pure gallery white with crisp slate borders and clean focus.',
      gu: 'સરળ, આધુનિક અને સ્પષ્ટ શૈક્ષણિક લેઆઉટ.',
    },
  },
  'school-classic': {
    label: { en: 'School Classic', gu: 'સ્કૂલ ક્લાસિક' },
    description: {
      en: 'Dignified royal indigo and saffron-gold institutional identity.',
      gu: 'શાળાની ગરિમાને અનુરૂપ રોયલ ઇન્ડિગો અને કેસરી-સોનેરી રંગ.',
    },
  },
};

export const ADMIN_SECTION_LABELS: Record<AdminSectionId, LocalizedText> = {
  overview: { en: 'Dashboard Overview', gu: 'ડેશબોર્ડ ઝાંખી' },
  theme: { en: 'Theme Settings', gu: 'થીમ સેટિંગ્સ' },
  homepage: { en: 'Homepage Settings', gu: 'હોમપેજ સેટિંગ્સ' },
  'school-info': { en: 'School Information', gu: 'શાળાની માહિતી' },
  news: { en: 'News & Articles', gu: 'સમાચાર અને લેખો' },
  announcements: { en: 'Announcements & Notices', gu: 'જાહેરાતો અને સૂચનાઓ' },
  events: { en: 'Events Calendar', gu: 'કાર્યક્રમ કેલેન્ડર' },
  videos: { en: 'YouTube Video Management', gu: 'યુટ્યુબ વિડિયો સંચાલન' },
  gallery: { en: 'Gallery & Albums', gu: 'ફોટો ગેલેરી અને આલ્બમ' },
  achievements: { en: 'Achievements & Alumni', gu: 'સિદ્ધિઓ અને પૂર્વ વિદ્યાર્થી' },
  navigation: { en: 'Menu & Navigation', gu: 'મેનુ અને નેવિગેશન' },
  documents: { en: 'PDF & Documents', gu: 'PDF અને દસ્તાવેજો' },
  social: { en: 'Social Media Links', gu: 'સોશિયલ મીડિયા લિંક્સ' },
  contact: { en: 'Contact Information', gu: 'સંપર્ક માહિતી' },
  'import-export': { en: 'Import & Export', gu: 'ઇમ્પોર્ટ અને એક્સપોર્ટ' },
  preview: { en: 'Preview Website', gu: 'વેબસાઇટ પૂર્વાવલોકન' },
  help: { en: 'Setup & Help', gu: 'સેટઅપ અને માર્ગદર્શન' },
};

export interface UiDictionary {
  skipToContent: string;
  languageName: string;
  switchLanguageLabel: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  allCategories: string;
  searchPlaceholder: string;
  loadMore: string;
  readMore: string;
  backToList: string;
  featured: string;
  urgent: string;
  published: string;
  draft: string;
  upcoming: string;
  past: string;
  all: string;
  viewPdf: string;
  downloadPdf: string;
  pdfPlaceholderNote: string;
  watchOnYoutube: string;
  viewAllVideos: string;
  officialChannel: string;
  exploreSchool: string;
  watchVideos: string;
  latestAnnouncements: string;
  academicHighlights: string;
  featuredAchievements: string;
  latestNews: string;
  upcomingEvents: string;
  featuredGallery: string;
  youtubeShowcase: string;
  quickLinks: string;
  verifiedReferences: string;
  adminPortalLink: string;
  staticNoticeTitle: string;
  staticNoticeBody: string;
  localDraftNotice: string;
  calendarView: string;
  listView: string;
  noResultsTitle: string;
  noResultsBody: string;
  udiseLabel: string;
  establishedLabel: string;
  classesLabel: string;
  mediumLabel: string;
  visionHeading: string;
  missionHeading: string;
  principalHeading: string;
  pmShriHeading: string;
  leadershipHeading: string;
  academicsHeading: string;
  admissionsHeading: string;
  infrastructureHeading: string;
  activitiesHeading: string;
  albumsHeading: string;
  photosHeading: string;
  contactHeading: string;
  officeHoursLabel: string;
  addressLabel: string;
  phoneLabel: string;
  emailLabel: string;
  openMapLink: string;
  saveChanges: string;
  resetDefaults: string;
  previewSite: string;
  exportJson: string;
  importJson: string;
  addNew: string;
  edit: string;
  delete: string;
  cancel: string;
  confirmDelete: string;
  publish: string;
  unpublish: string;
  close: string;
  pageNotFoundTitle: string;
  pageNotFoundBody: string;
  goHome: string;
}

export const UI_STRINGS: Record<Language, UiDictionary> = {
  en: {
    skipToContent: 'Skip to main content',
    languageName: 'English',
    switchLanguageLabel: 'ગુજરાતી',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    allCategories: 'All Categories',
    searchPlaceholder: 'Search titles, summaries, or notices...',
    loadMore: 'Load More',
    readMore: 'Read Full Article',
    backToList: 'Back to All News',
    featured: 'Featured',
    urgent: 'Priority Notice',
    published: 'Published',
    draft: 'Draft',
    upcoming: 'Upcoming',
    past: 'Past',
    all: 'All',
    viewPdf: 'View PDF',
    downloadPdf: 'Download PDF',
    pdfPlaceholderNote: 'PDF file awaiting upload in repository (public/documents/).',
    watchOnYoutube: 'Watch on YouTube',
    viewAllVideos: 'View All Videos',
    officialChannel: 'Official YouTube Channel',
    exploreSchool: 'Explore Our School',
    watchVideos: 'Watch School Videos',
    latestAnnouncements: 'Latest Announcements & Notices',
    academicHighlights: 'Academic Programs & Streams',
    featuredAchievements: 'Achievements & School Milestones',
    latestNews: 'School News & Dispatch',
    upcomingEvents: 'Upcoming Events & Schedule',
    featuredGallery: 'Campus Photo Gallery',
    youtubeShowcase: 'School Video Showcase',
    quickLinks: 'Quick Navigation',
    verifiedReferences: 'Official & Public References',
    adminPortalLink: 'Admin Panel',
    staticNoticeTitle: 'Static Website Architecture',
    staticNoticeBody:
      'This website runs directly on GitHub Pages with no database. Verified official links are active; placeholder fields can be updated in the Admin Panel and published via JSON export.',
    localDraftNotice:
      'Local browser draft active: changes made in Admin are stored only on this browser until exported and deployed to GitHub Pages.',
    calendarView: 'Calendar View',
    listView: 'List View',
    noResultsTitle: 'No matching entries found',
    noResultsBody: 'Try clearing your search query or selecting another category.',
    udiseLabel: 'UDISE Code',
    establishedLabel: 'Established',
    classesLabel: 'Classes',
    mediumLabel: 'Medium',
    visionHeading: 'Vision',
    missionHeading: 'Mission',
    principalHeading: "Principal's Office",
    pmShriHeading: 'PM SHRI Initiative & NEP 2020',
    leadershipHeading: 'School Leadership & Governance',
    academicsHeading: 'Academic Structure (Classes 6–12)',
    admissionsHeading: 'Admissions Information',
    infrastructureHeading: 'Infrastructure & Learning Facilities',
    activitiesHeading: 'Co-Curricular & Student Activities',
    albumsHeading: 'Photo Albums',
    photosHeading: 'Photographs',
    contactHeading: 'School Location & Contact Directory',
    officeHoursLabel: 'School & Office Hours',
    addressLabel: 'Campus Address',
    phoneLabel: 'Telephone',
    emailLabel: 'Official Email',
    openMapLink: 'Open School Location Reference',
    saveChanges: 'Save Local Draft',
    resetDefaults: 'Reset to Published Site Data',
    previewSite: 'Preview Public Website',
    exportJson: 'Download publishedContent.json',
    importJson: 'Import Content JSON',
    addNew: 'Add New Entry',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    confirmDelete: 'Confirm Delete',
    publish: 'Publish',
    unpublish: 'Unpublish',
    close: 'Close',
    pageNotFoundTitle: 'Page Not Found',
    pageNotFoundBody: 'The requested section could not be located on this site.',
    goHome: 'Return to Homepage',
  },
  gu: {
    skipToContent: 'મુખ્ય સામગ્રી પર જાઓ',
    languageName: 'ગુજરાતી',
    switchLanguageLabel: 'English',
    themeSystem: 'સિસ્ટમ',
    themeLight: 'લાઇટ',
    themeDark: 'ડાર્ક',
    allCategories: 'બધી શ્રેણીઓ',
    searchPlaceholder: 'શીર્ષક, વિગત અથવા સૂચના શોધો...',
    loadMore: 'વધુ જુઓ',
    readMore: 'સંપૂર્ણ સમાચાર વાંચો',
    backToList: 'બધા સમાચાર પર પાછા જાઓ',
    featured: 'વિશેષ',
    urgent: 'મહત્વપૂર્ણ સૂચના',
    published: 'પ્રકાશિત',
    draft: 'ડ્રાફ્ટ',
    upcoming: 'આગામી',
    past: 'પૂર્ણ થયેલ',
    all: 'બધા',
    viewPdf: 'PDF જુઓ',
    downloadPdf: 'PDF ડાઉનલોડ કરો',
    pdfPlaceholderNote: 'આ PDF ફાઇલ હજી રિપોઝિટરી (public/documents/) માં ઉમેરવાની બાકી છે.',
    watchOnYoutube: 'YouTube પર જુઓ',
    viewAllVideos: 'બધા વિડિયો જુઓ',
    officialChannel: 'સત્તાવાર YouTube ચેનલ',
    exploreSchool: 'શાળા પરિચય જુઓ',
    watchVideos: 'શાળાના વિડિયો જુઓ',
    latestAnnouncements: 'તાજેતરની જાહેરાતો અને સૂચનાઓ',
    academicHighlights: 'શૈક્ષણિક વિભાગો અને અભ્યાસક્રમ',
    featuredAchievements: 'સિદ્ધિઓ અને શાળાના સીમાચિહ્નો',
    latestNews: 'શાળા સમાચાર અને અહેવાલો',
    upcomingEvents: 'આગામી કાર્યક્રમો અને સમયપત્રક',
    featuredGallery: 'શાળા ફોટો ગેલેરી',
    youtubeShowcase: 'શાળા વિડિયો વિભાગ',
    quickLinks: 'ઝડપી લિંક્સ',
    verifiedReferences: 'સત્તાવાર અને જાહેર સંદર્ભો',
    adminPortalLink: 'એડમિન પેનલ',
    staticNoticeTitle: 'સ્ટેટિક વેબસાઇટ માળખું',
    staticNoticeBody:
      'આ વેબસાઇટ કોઈ પણ ડેટાબેઝ વગર GitHub Pages પર ચાલે છે. ચકાસાયેલ લિંક્સ સક્રિય છે; બાકીની વિગતો એડમિન પેનલમાં સુધારી JSON એક્સપોર્ટ દ્વારા પ્રકાશિત કરી શકાય છે.',
    localDraftNotice:
      'લોકલ બ્રાઉઝર ડ્રાફ્ટ સક્રિય છે: એડમિનમાં કરેલા ફેરફારો JSON એક્સપોર્ટ કરીને GitHub Pages પર અપડેટ ન થાય ત્યાં સુધી ફક્ત આ બ્રાઉઝરમાં જ દેખાશે.',
    calendarView: 'કેલેન્ડર દૃશ્ય',
    listView: 'યાદી દૃશ્ય',
    noResultsTitle: 'કોઈ પરિણામ મળ્યું નથી',
    noResultsBody: 'કૃપા કરીને અન્ય શબ્દોથી શોધો અથવા બીજી શ્રેણી પસંદ કરો.',
    udiseLabel: 'UDISE કોડ',
    establishedLabel: 'સ્થાપના વર્ષ',
    classesLabel: 'ધોરણ',
    mediumLabel: 'માધ્યમ',
    visionHeading: 'દ્રષ્ટિ (Vision)',
    missionHeading: 'ધ્યેય (Mission)',
    principalHeading: 'આચાર્યશ્રીનું કાર્યાલય',
    pmShriHeading: 'પીએમ શ્રી પહેલ અને NEP 2020',
    leadershipHeading: 'શાળા નેતૃત્વ અને સંચાલન',
    academicsHeading: 'શૈક્ષણિક માળખું (ધોરણ ૬ થી ૧૨)',
    admissionsHeading: 'પ્રવેશ અંગેની માહિતી',
    infrastructureHeading: 'ભૌતિક સુવિધાઓ અને પ્રયોગશાળાઓ',
    activitiesHeading: 'સહ-અભ્યાસિક અને વિદ્યાર્થી પ્રવૃત્તિઓ',
    albumsHeading: 'ફોટો આલ્બમ',
    photosHeading: 'તસવીરો',
    contactHeading: 'શાળાનું સરનામું અને સંપર્ક વિગતો',
    officeHoursLabel: 'શાળા અને કાર્યાલય સમય',
    addressLabel: 'શાળાનું સરનામું',
    phoneLabel: 'ટેલિફોન નંબર',
    emailLabel: 'સત્તાવાર ઈમેઈલ',
    openMapLink: 'નકશા અને સ્થાન સંદર્ભ ખોલો',
    saveChanges: 'લોકલ ડ્રાફ્ટ સાચવો',
    resetDefaults: 'પ્રકાશિત ડેટા પર પાછા જાઓ',
    previewSite: 'વેબસાઇટ પૂર્વાવલોકન જુઓ',
    exportJson: 'publishedContent.json ડાઉનલોડ કરો',
    importJson: 'JSON ફાઇલ ઇમ્પોર્ટ કરો',
    addNew: 'નવી એન્ટ્રી ઉમેરો',
    edit: 'સુધારો',
    delete: 'કાઢી નાખો',
    cancel: 'રદ કરો',
    confirmDelete: 'કાઢી નાખવાની ખાતરી કરો',
    publish: 'પ્રકાશિત કરો',
    unpublish: 'અપ્રકાશિત કરો',
    close: 'બંધ કરો',
    pageNotFoundTitle: 'પૃષ્ઠ મળ્યું નથી',
    pageNotFoundBody: 'તમે શોધી રહેલ વિભાગ આ વેબસાઇટ પર ઉપલબ્ધ નથી.',
    goHome: 'મુખ્ય પૃષ્ઠ પર જાઓ',
  },
};

export function pickText(text: LocalizedText, lang: Language): string {
  return lang === 'gu' ? text.gu || text.en : text.en || text.gu;
}
