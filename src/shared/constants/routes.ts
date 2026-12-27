export const ROUTES = {
  home: '/',
  features: '/features',
  screenshots: '/screenshots',
  download: '/download',
  releases: '/releases',
  docs: '/docs',
  support: '/support',
  about: '/about',
} as const;

export type NavKey = Exclude<keyof typeof ROUTES, 'home'>;
export const NAV_ORDER: readonly NavKey[] = ['features', 'screenshots', 'download', 'releases', 'docs', 'support', 'about'];
