import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { loadConfig } from '@/config/appConfig';
import { createServices } from '@/config/container';
import { AppProviders, AppRoutes } from '@/presentation/AppRoutes';
import { en } from '@/presentation/i18n/en';
import { LEGAL_DRAFT } from '@/shared/constants/legal';
import { ROUTES } from '@/shared/constants/routes';

/** Routes written to static HTML at build time (English, the default language). */
export const PRERENDER_ROUTES = Object.values(ROUTES) as string[];

export interface PageMeta {
  title: string;
  description: string;
}

const META_BY_ROUTE: Record<string, PageMeta> = {
  [ROUTES.home]: en.pages.home,
  [ROUTES.features]: en.pages.features,
  [ROUTES.screenshots]: en.pages.screenshots,
  [ROUTES.download]: en.pages.download,
  [ROUTES.releases]: en.pages.releases,
  [ROUTES.docs]: en.pages.docs,
  [ROUTES.support]: en.pages.support,
  [ROUTES.about]: en.pages.about,
  [ROUTES.privacy]: en.pages.privacy,
  [ROUTES.terms]: en.pages.terms,
};

/** Routes kept out of search results and the sitemap: the legal pages while they are drafts. */
export const NOINDEX_ROUTES: string[] = LEGAL_DRAFT ? [ROUTES.privacy, ROUTES.terms] : [];

export const NOT_FOUND_META: PageMeta = en.pages.notFound;

export function pageMeta(route: string): PageMeta {
  return META_BY_ROUTE[route] ?? NOT_FOUND_META;
}

/**
 * Renders a page to an HTML string. Data that depends on the browser (release information,
 * stored language, appearance) is applied by the client after it starts.
 */
export function render(route: string, basePath: string, env: Record<string, string | undefined> = {}): string {
  const services = createServices(loadConfig(env));
  const basename = basePath.replace(/\/$/, '');
  return renderToString(
    <AppProviders services={services}>
      <StaticRouter location={`${basename}${route}`} basename={basename || undefined}>
        <AppRoutes />
      </StaticRouter>
    </AppProviders>,
  );
}
