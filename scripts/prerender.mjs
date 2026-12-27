/**
 * Build-time prerendering for GitHub Pages.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle). For every route it writes
 * dist/<route>/index.html containing the rendered English page and its own title, description,
 * canonical URL and Open Graph tags. GitHub Pages serves these files directly, so crawlers (and
 * visitors without JavaScript) get real content. dist/404.html is the fallback for unknown URLs.
 * It also writes sitemap.xml and robots.txt from VITE_SITE_URL.
 *
 * The browser still mounts the app with createRoot (no hydration), so stored preferences such as
 * Arabic or Dark mode never cause a hydration mismatch.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const root = resolve(process.cwd());
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const env = loadEnv('production', root, '');
const base = env.VITE_BASE_PATH || '/Wazzan-Website/';
const siteUrl = (env.VITE_SITE_URL || 'https://mostafadevelper.github.io/Wazzan-Website/').replace(/\/?$/, '/');

const { render, pageMeta, NOT_FOUND_META, PRERENDER_ROUTES, NOINDEX_ROUTES } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const urlFor = (route) => (route === '/' ? siteUrl : `${siteUrl}${route.slice(1)}/`);

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Template is missing ${label}`);
  return html.replace(pattern, () => replacement);
}

function buildPage({ route, meta, noindex = false, jsonLd }) {
  const url = urlFor(route);
  let html = template;
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(route, base, env)}</div>`, '#root');
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`, '<title>');
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(meta.description)}" />`, 'description');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(meta.title)}" />`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(meta.description)}" />`, 'og:description');
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(meta.title)}" />`, 'twitter:title');
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(meta.description)}" />`, 'twitter:description');
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${esc(url)}" />`, 'og:url');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${esc(url)}" />`, 'canonical');
  if (jsonLd) html = replaceOnce(html, /<\/head>/, `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`, '</head>');
  return html;
}

function write(relativePath, content) {
  const target = join(dist, relativePath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

for (const route of PRERENDER_ROUTES) {
  const meta = pageMeta(route);
  const jsonLd =
    route === '/'
      ? {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Wazzan',
          applicationCategory: 'BusinessApplication',
          description: meta.description,
          url: siteUrl,
          image: `${siteUrl}brand/og-image.jpg`,
        }
      : undefined;
  write(route === '/' ? 'index.html' : `${route.slice(1)}/index.html`, buildPage({ route, meta, jsonLd, noindex: NOINDEX_ROUTES.includes(route) }));
}

// GitHub Pages serves 404.html (with status 404) for unknown URLs; the client router then shows "page not found".
write('404.html', buildPage({ route: '/__not-found__', meta: NOT_FOUND_META, noindex: true }));

write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PRERENDER_ROUTES.filter((r) => !NOINDEX_ROUTES.includes(r)).map((r) => `  <url><loc>${urlFor(r)}</loc></url>`).join('\n')}\n</urlset>\n`,
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${PRERENDER_ROUTES.length} pages + 404.html for ${siteUrl} (base ${base}).`);
