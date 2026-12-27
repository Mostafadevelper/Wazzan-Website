import { NOT_FOUND_META, PRERENDER_ROUTES, pageMeta, render } from '@/entry-server';

describe('build-time prerendering', () => {
  it('covers every main page', () => {
    expect(PRERENDER_ROUTES).toEqual(['/', '/features', '/screenshots', '/download', '/releases', '/docs', '/support', '/about', '/privacy', '/terms']);
  });

  it.each(PRERENDER_ROUTES)('renders %s to static HTML with one h1, main landmark and correct base path', (route) => {
    const html = render(route, '/Wazzan-Website/');
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toContain('<main');
    expect(html).toMatch(/href="\/Wazzan-Website\/(features|download)"/);
    expect(html).not.toMatch(/href="\/(features|download)"/);
    expect(html).not.toContain('undefined');
  });

  it('renders the English default regardless of any browser storage', () => {
    expect(render('/', '/Wazzan-Website/')).toContain('Every weighing recorded');
  });

  it('gives each page a unique title and a description of a sensible length', () => {
    const metas = PRERENDER_ROUTES.map(pageMeta);
    expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length);
    for (const m of [...metas, NOT_FOUND_META]) expect(m.title.length).toBeLessThanOrEqual(70);
    for (const m of metas) {
      expect(m.description.length).toBeGreaterThanOrEqual(50);
      expect(m.description.length).toBeLessThanOrEqual(160);
    }
  });

  it('supports a custom domain (base path "/")', () => {
    const html = render('/features', '/');
    expect(html).toMatch(/href="\/download"/);
  });

  it('prerenders the not-found page for unknown routes', () => {
    expect(render('/__not-found__', '/Wazzan-Website/')).toContain('Page not found');
  });
});
