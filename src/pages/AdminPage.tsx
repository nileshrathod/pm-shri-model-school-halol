import React, { useEffect, useState } from 'react';
import {
  Award,
  Bell,
  Calendar,
  Compass,
  Download,
  Eye,
  FileText,
  HelpCircle,
  Home,
  Image,
  Info,
  LayoutDashboard,
  Menu,
  Newspaper,
  Palette,
  Phone,
  Share2,
  X,
  Youtube,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ADMIN_SECTION_LABELS } from '../data/translations';
import { Link, useRouter } from '../lib/router';
import { AdminThemeEditor } from '../components/admin/AdminThemeEditor';
import {
  AdminContactEditor,
  AdminHomepageEditor,
  AdminNavigationEditor,
  AdminSchoolInfoEditor,
  AdminSocialEditor,
} from '../components/admin/AdminSiteConfig';
import {
  AdminAchievementsManager,
  AdminAnnouncementsManager,
  AdminDocumentsManager,
  AdminEventsManager,
  AdminGalleryManager,
  AdminNewsManager,
  AdminVideosManager,
} from '../components/admin/AdminContentManagers';
import {
  AdminHelpSection,
  AdminImportExport,
  AdminOverview,
  AdminPreviewSection,
} from '../components/admin/AdminPublishTools';
import type { AdminSectionId } from '../types/site';

interface AdminPageProps {
  initialSection?: string;
}

const VALID_SECTIONS: AdminSectionId[] = [
  'overview',
  'theme',
  'homepage',
  'school-info',
  'news',
  'announcements',
  'events',
  'videos',
  'gallery',
  'achievements',
  'navigation',
  'documents',
  'social',
  'contact',
  'import-export',
  'preview',
  'help',
];

const SECTION_ICONS: Record<AdminSectionId, React.ReactNode> = {
  overview: <LayoutDashboard className="w-4 h-4 shrink-0" />,
  theme: <Palette className="w-4 h-4 shrink-0" />,
  homepage: <Home className="w-4 h-4 shrink-0" />,
  'school-info': <Info className="w-4 h-4 shrink-0" />,
  news: <Newspaper className="w-4 h-4 shrink-0" />,
  announcements: <Bell className="w-4 h-4 shrink-0" />,
  events: <Calendar className="w-4 h-4 shrink-0" />,
  videos: <Youtube className="w-4 h-4 shrink-0" />,
  gallery: <Image className="w-4 h-4 shrink-0" />,
  achievements: <Award className="w-4 h-4 shrink-0" />,
  navigation: <Compass className="w-4 h-4 shrink-0" />,
  documents: <FileText className="w-4 h-4 shrink-0" />,
  social: <Share2 className="w-4 h-4 shrink-0" />,
  contact: <Phone className="w-4 h-4 shrink-0" />,
  'import-export': <Download className="w-4 h-4 shrink-0" />,
  preview: <Eye className="w-4 h-4 shrink-0" />,
  help: <HelpCircle className="w-4 h-4 shrink-0" />,
};

export const AdminPage: React.FC<AdminPageProps> = ({ initialSection }) => {
  const { lang, t, ui } = useSite();
  const { navigate } = useRouter();
  const normalizedInitial: AdminSectionId = VALID_SECTIONS.includes(
    initialSection as AdminSectionId
  )
    ? (initialSection as AdminSectionId)
    : 'overview';

  const [activeSection, setActiveSection] = useState<AdminSectionId>(normalizedInitial);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setActiveSection(normalizedInitial);
  }, [normalizedInitial]);

  const selectSection = (sec: AdminSectionId) => {
    setActiveSection(sec);
    setMobileMenuOpen(false);
    navigate(`/admin/${sec}`);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <AdminOverview onSelectSection={selectSection} />;
      case 'theme':
        return <AdminThemeEditor />;
      case 'homepage':
        return <AdminHomepageEditor />;
      case 'school-info':
        return <AdminSchoolInfoEditor />;
      case 'news':
        return <AdminNewsManager />;
      case 'announcements':
        return <AdminAnnouncementsManager />;
      case 'events':
        return <AdminEventsManager />;
      case 'videos':
        return <AdminVideosManager />;
      case 'gallery':
        return <AdminGalleryManager />;
      case 'achievements':
        return <AdminAchievementsManager />;
      case 'navigation':
        return <AdminNavigationEditor />;
      case 'documents':
        return <AdminDocumentsManager />;
      case 'social':
        return <AdminSocialEditor />;
      case 'contact':
        return <AdminContactEditor />;
      case 'import-export':
        return <AdminImportExport />;
      case 'preview':
        return <AdminPreviewSection />;
      case 'help':
        return <AdminHelpSection />;
      default:
        return <AdminOverview onSelectSection={selectSection} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Top Admin Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[var(--site-border)]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-[var(--site-border)] rounded-md bg-[var(--site-surface)]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{t(ADMIN_SECTION_LABELS[activeSection])}</span>
          </button>
          <div>
            <p className="text-xs text-stone-500 dark:text-slate-400">
              {ui.adminPortalLink} / {t(ADMIN_SECTION_LABELS[activeSection])}
            </p>
            <h1 className="font-editorial text-xl sm:text-2xl font-bold text-stone-900 dark:text-slate-100">
              {lang === 'gu'
                ? 'શાળા સામગ્રી સંચાલન પેનલ'
                : 'School Content Management Studio'}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => selectSection('import-export')}
            className="px-3.5 py-2 text-xs font-semibold border border-[var(--site-border)] rounded-md bg-[var(--site-surface)] hover:bg-stone-100 dark:hover:bg-slate-800"
          >
            {lang === 'gu' ? 'JSON એક્સપોર્ટ' : 'Export JSON'}
          </button>
          <Link
            to="/"
            className="site-btn-primary px-3.5 py-2 text-xs font-semibold"
          >
            {ui.goHome}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation (17 working sections) */}
        <aside
          className={`lg:col-span-3 ${
            mobileMenuOpen ? 'block' : 'hidden lg:block'
          } border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] p-2 space-y-0.5`}
        >
          {VALID_SECTIONS.map((sec) => {
            const active = activeSection === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => selectSection(sec)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left text-xs sm:text-sm font-medium rounded-md transition-colors ${
                  active
                    ? 'bg-[var(--brand-primary)] text-white'
                    : 'text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
                }`}
              >
                {SECTION_ICONS[sec]}
                <span className="truncate">{t(ADMIN_SECTION_LABELS[sec])}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Workspace */}
        <section className="lg:col-span-9 min-w-0">{renderSection()}</section>
      </div>
    </div>
  );
};
