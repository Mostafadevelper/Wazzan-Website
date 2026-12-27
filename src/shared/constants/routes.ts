export const ROUTES = {
  home: '/',
  features: '/features',
  screenshots: '/screenshots',
  download: '/download',
  releases: '/releases',
  docs: '/docs',
  support: '/support',
  about: '/about',
  privacy: '/privacy',
  terms: '/terms',
} as const;

export type NavKey = 'features' | 'screenshots' | 'download' | 'releases' | 'docs' | 'support' | 'about';
export const NAV_ORDER: readonly NavKey[] = ['features', 'screenshots', 'download', 'releases', 'docs', 'support', 'about'];

/** Legal pages, linked from the footer rather than the main navigation. */
export const LEGAL_ORDER = ['privacy', 'terms'] as const;
