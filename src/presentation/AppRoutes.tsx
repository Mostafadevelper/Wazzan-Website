import { Route, Routes } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { Services } from '@/config/container';
import { SiteLayout } from './layouts/SiteLayout';
import { AboutPage } from './pages/AboutPage';
import { DocsPage } from './pages/DocsPage';
import { DownloadPage } from './pages/DownloadPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { ScreenshotsPage } from './pages/ScreenshotsPage';
import { SupportPage } from './pages/SupportPage';
import { TermsPage } from './pages/TermsPage';
import { AccentProvider } from './providers/AccentProvider';
import { AppearanceProvider } from './providers/AppearanceProvider';
import { I18nProvider } from './providers/I18nProvider';
import { ServicesProvider } from './providers/ServicesProvider';

export function AppProviders({ services, children }: { services: Services; children: ReactNode }) {
  return (
    <ServicesProvider services={services}>
      <I18nProvider>
        <AccentProvider>
          <AppearanceProvider>{children}</AppearanceProvider>
        </AccentProvider>
      </I18nProvider>
    </ServicesProvider>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="screenshots" element={<ScreenshotsPage />} />
        <Route path="download" element={<DownloadPage />} />
        <Route path="releases" element={<ReleasesPage />} />
        <Route path="docs" element={<DocsPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
