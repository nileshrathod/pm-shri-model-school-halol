/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { HashRouterProvider, Link, useRouter } from './lib/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { EventsPage } from './pages/EventsPage';
import { VideosPage } from './pages/VideosPage';
import { GalleryPage } from './pages/GalleryPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { ErrorBoundary } from './components/ErrorBoundary';

const AppRoutes: React.FC = () => {
  const { path } = useRouter();
  const { ui } = useSite();

  const renderPage = () => {
    if (path === '/' || path === '') {
      return <HomePage />;
    }
    if (path === '/about') {
      return <AboutPage />;
    }
    if (path === '/academics') {
      return <AcademicsPage />;
    }
    if (path === '/news') {
      return <NewsPage />;
    }
    if (path.startsWith('/news/')) {
      const slug = path.slice('/news/'.length);
      return <NewsDetailPage slug={slug} />;
    }
    if (path === '/events') {
      return <EventsPage />;
    }
    if (path === '/videos') {
      return <VideosPage />;
    }
    if (path === '/gallery') {
      return <GalleryPage />;
    }
    if (path === '/achievements') {
      return <AchievementsPage />;
    }
    if (path === '/documents') {
      return <DocumentsPage />;
    }
    if (path === '/contact') {
      return <ContactPage />;
    }
    if (path === '/admin') {
      return <AdminPage />;
    }
    if (path.startsWith('/admin/')) {
      const sec = path.slice('/admin/'.length);
      return <AdminPage initialSection={sec} />;
    }

    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-editorial text-3xl font-bold text-stone-900 dark:text-slate-100">
          {ui.pageNotFoundTitle}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300">
          {ui.pageNotFoundBody}
        </p>
        <Link
          to="/"
          className="site-btn-primary inline-flex items-center px-5 py-2.5 text-sm font-semibold"
        >
          {ui.goHome}
        </Link>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--site-bg)] text-[var(--site-text)]">
      <Header />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <SiteProvider>
        <HashRouterProvider>
          <AppRoutes />
        </HashRouterProvider>
      </SiteProvider>
    </ErrorBoundary>
  );
}
