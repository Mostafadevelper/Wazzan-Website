import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { loadConfig } from '@/config/appConfig';
import { createServices } from '@/config/container';
import { AppProviders, AppRoutes } from '@/presentation/AppRoutes';
import '@/presentation/styles/index.css';

// Every page is prerendered to dist/<route>/index.html at build time, so real URLs (no #) work on GitHub Pages.
// The router base is the Vite base path (/Wazzan-Website/ or / for a custom domain).
const services = createServices(loadConfig(import.meta.env));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders services={services}>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  </StrictMode>,
);
