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

/** Header navigation, in reading order. Home comes first. Download is the call-to-action button, not a list item. */
export const HEADER_NAV = ['home', 'features', 'screenshots', 'releases', 'docs', 'support', 'about'] as const;

/** Legal pages, linked from the footer rather than the main navigation. */
export const LEGAL_ORDER = ['privacy', 'terms'] as const;
