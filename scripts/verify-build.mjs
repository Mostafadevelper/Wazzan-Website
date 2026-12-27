/** Sanity checks on dist/ for GitHub Pages. Run after `npm run build`. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadEnv } from 'vite';

const root = process.cwd();
const dist = join(root, 'dist');
const env = loadEnv('production', root, '');
const base = env.VITE_BASE_PATH || '/Wazzan-Website/';
const siteUrl = (env.VITE_SITE_URL || 'https://mostafadevelper.github.io/Wazzan-Website/').replace(/\/?$/, '/');
const routes = ['', 'features', 'screenshots', 'download', 'releases', 'docs', 'support', 'about', 'privacy', 'terms'];
const legalDraft = /LEGAL_DRAFT\s*=\s*true/.test(readFileSync(join(root, 'src/shared/constants/legal.ts'), 'utf8'));
const noindexRoutes = legalDraft ? ['privacy', 'terms'] : []; // drafts are noindex and not in the sitemap
const errors = [];
const titles = new Set();
const check = (cond, msg) => { if (!cond) errors.push(msg); };

for (const r of routes) {
  const file = join(dist, r, 'index.html');
  if (!existsSync(file)) { errors.push(`missing ${r || '.'}/index.html`); continue; }
  const html = readFileSync(file, 'utf8');
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
  const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
  const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
  check(title.length > 10 && title.length <= 70, `${r}: title length ${title.length}`);
  check(!titles.has(title), `${r}: duplicate title`);
  titles.add(title);
  check(description.length >= 50 && description.length <= 160, `${r}: description length ${description.length}`);
  if (noindexRoutes.includes(r)) check(html.includes('name="robots" content="noindex"') && !canonical, `${r}: draft legal page must be noindex without canonical`);
  else check(canonical === (r ? `${siteUrl}${r}/` : siteUrl), `${r}: canonical ${canonical}`);
  check((html.match(/<h1[ >]/g) ?? []).length === 1, `${r}: expected exactly one <h1>`);
  check(html.includes('<main'), `${r}: no <main>`);
  check(!/localhost/.test(html), `${r}: contains localhost`);
  for (const m of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    if (!m[1].startsWith(base) && m[1] !== base.replace(/\/$/, '') && !m[1].startsWith('//')) errors.push(`${r}: URL outside base path: ${m[1]}`);
  }
}
check(readFileSync(join(dist, '404.html'), 'utf8').includes('name="robots" content="noindex"'), '404.html must be noindex');
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
check((sitemap.match(/<loc>/g) ?? []).length === routes.length - noindexRoutes.length, 'sitemap route count');
for (const r of noindexRoutes) check(!sitemap.includes(`/${r}/`), `sitemap must not list draft page ${r}`);
check(readFileSync(join(dist, 'robots.txt'), 'utf8').includes(`${siteUrl}sitemap.xml`), 'robots.txt sitemap line');
for (const f of ['brand/favicon.png', 'brand/apple-touch-icon.png', 'brand/og-image.jpg', 'screenshots/dashboard-en.png']) check(existsSync(join(dist, f)), `missing ${f}`);
check(!readdirSync(root).includes('dist-ssr'), 'dist-ssr should be removed');

if (errors.length) { console.error('Build verification FAILED:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Build verification passed (${routes.length} pages, base ${base}).`);
