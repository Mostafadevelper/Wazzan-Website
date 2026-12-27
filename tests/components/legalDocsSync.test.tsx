import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { screen } from '@testing-library/react';
import { renderApp } from '../helpers/renderApp';

/**
 * The Markdown review copies in docs/legal/ are generated from the same source as the website (npm run export:legal).
 * This test fails when either one is stale, so the owner always reviews exactly what the website shows.
 */
const norm = (s: string) => s.replace(/\s+/g, ' ').trim();
const DOCS = [
  ['privacy', 'PRIVACY_POLICY_DRAFT'],
  ['terms', 'TERMS_AND_CONDITIONS_DRAFT'],
] as const;

/** Lines of the Markdown that must appear on the website page, in reading order. */
function markdownContent(md: string): string[] {
  const body = md.split('\n---\n')[0]; // drop the generated review checklist
  const out: string[] = [];
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('>')) continue; // draft banner line, rendered separately
    if (line.startsWith('_')) continue; // sources and the contact placeholder (export only)
    if (/^\*\*[^*]+\*\*$/.test(line)) continue; // "OWNER REVIEW NEEDED" badge
    if (line.startsWith('# ')) { out.push(norm(line.slice(2))); continue; }
    if (line.startsWith('## ')) { out.push(norm(line.slice(3))); continue; }
    if (line.startsWith('- [ ] ')) { out.push(norm(line.slice(6))); continue; }
    if (line.startsWith('- ')) { out.push(norm(line.slice(2))); continue; }
    out.push(norm(line));
  }
  return out;
}

describe.each(['en', 'ar'] as const)('website legal text matches the Markdown drafts (%s)', (lang) => {
  describe.each(DOCS)('%s', (route, file) => {
    const md = readFileSync(join(process.cwd(), 'docs/legal', `${file}.${lang}.md`), 'utf8');

    it('every Markdown line appears on the website page', () => {
      localStorage.setItem('wazzan.language', lang);
      renderApp(`/${route}`);
      const page = norm(screen.getByRole('main').textContent ?? '');
      const missing = markdownContent(md).filter((line) => !page.includes(line));
      expect(missing).toEqual([]);
    });

    it('every paragraph and list item of the website page appears in the Markdown', () => {
      localStorage.setItem('wazzan.language', lang);
      renderApp(`/${route}`);
      const mdText = norm(md);
      const texts = Array.from(document.querySelectorAll('.legal__body p, .legal__body li, .legal__body h2'))
        // The review-note intro line and the contact cards are website-only furniture.
        .filter((el) => !el.closest('.contact-cards') && !(el.tagName === 'P' && el.parentElement?.classList.contains('review-note')))
        .map((el) => norm(el.textContent ?? ''));
      const missing = texts.filter((t) => t && !mdText.includes(t));
      expect(missing).toEqual([]);
    });
  });
});
