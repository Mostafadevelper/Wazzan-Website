import { screen, within } from '@testing-library/react';
import { legalAr } from '@/presentation/i18n/legal.ar';
import { legalEn } from '@/presentation/i18n/legal.en';
import { LEGAL_DRAFT } from '@/shared/constants/legal';
import { NOINDEX_ROUTES } from '@/entry-server';
import { renderApp } from '../helpers/renderApp';

const DOCS = ['privacy', 'terms'] as const;

describe('legal content structure', () => {
  it.each(DOCS)('%s: Arabic mirrors the English structure exactly', (doc) => {
    const en = legalEn[doc].sections;
    const ar = legalAr[doc].sections;
    expect(ar.map((s) => s.id)).toEqual(en.map((s) => s.id));
    for (let i = 0; i < en.length; i++) {
      expect(ar[i].paragraphs.length, `${doc}/${en[i].id} paragraphs`).toBe(en[i].paragraphs.length);
      expect(ar[i].items?.length, `${doc}/${en[i].id} items`).toBe(en[i].items?.length);
      expect(ar[i].review?.length, `${doc}/${en[i].id} review notes`).toBe(en[i].review?.length);
      expect(ar[i].showContact, `${doc}/${en[i].id} contact`).toBe(en[i].showContact);
    }
  });

  it('privacy policy covers every required topic', () => {
    expect(legalEn.privacy.sections.map((s) => s.id)).toEqual([
      'scope', 'collected', 'local-storage', 'licence', 'backup', 'protection', 'third-parties', 'retention', 'rights', 'contact', 'changes',
    ]);
  });

  it('terms cover every required topic', () => {
    expect(legalEn.terms.sections.map((s) => s.id)).toEqual([
      'acceptance', 'licence', 'single-computer', 'ip', 'responsibilities', 'backups', 'updates', 'support', 'limits', 'liability', 'termination', 'changes', 'law',
    ]);
  });

  it('makes no unsupported legal or security claims', () => {
    const text = JSON.stringify([legalEn.privacy, legalEn.terms]).toLowerCase();
    for (const banned of ['gdpr compliant', 'compliant with', 'guarantee', '100%', 'military', 'unbreakable', 'fully secure', 'certified', 'iso 27001', 'we never', 'always secure']) {
      expect(text, banned).not.toContain(banned);
    }
  });

  it('flags every section that depends on unverified facts or legal decisions for owner review', () => {
    for (const id of ['scope', 'collected', 'licence', 'protection', 'retention', 'rights']) {
      expect(legalEn.privacy.sections.find((s) => s.id === id)?.review?.length, `privacy/${id}`).toBeGreaterThan(0);
    }
    for (const id of ['acceptance', 'licence', 'single-computer', 'ip', 'liability', 'termination', 'law']) {
      expect(legalEn.terms.sections.find((s) => s.id === id)?.review?.length, `terms/${id}`).toBeGreaterThan(0);
    }
  });

  it('does not invent warranty or liability wording', () => {
    const liability = legalEn.terms.sections.find((s) => s.id === 'liability')!;
    expect(liability.paragraphs.join(' ')).toMatch(/None are stated here yet/);
    expect(liability.review?.join(' ')).toMatch(/No text has been invented/);
  });

  it('keeps licence facts consistent with the application', () => {
    const t = JSON.stringify(legalEn.terms) + JSON.stringify(legalEn.privacy);
    expect(t).toMatch(/machine code/);
    expect(t).toMatch(/Wazzan has no online check/);
    expect(t).toMatch(/Activation does not need an internet connection/);
    expect(t).toMatch(/Trial/);
    expect(t).toMatch(/Lifetime/);
  });
});

describe.each(DOCS)('%s page', (doc) => {
  const route = `/${doc}`;
  const titleEn = doc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';
  const titleAr = doc === 'privacy' ? 'سياسة الخصوصية' : 'الشروط والأحكام';

  it('renders every section with a heading and a table of contents in English (LTR)', () => {
    renderApp(route);
    expect(screen.getByRole('heading', { level: 1, name: titleEn })).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('ltr');
    const toc = screen.getByRole('navigation', { name: 'Contents' });
    for (const s of legalEn[doc].sections) {
      expect(screen.getByRole('heading', { level: 2, name: new RegExp(s.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) })).toBeInTheDocument();
      expect(within(toc).getByRole('link', { name: s.title })).toHaveAttribute('href', `#${s.id}`);
    }
  });

  it('renders in Arabic with RTL', () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp(route);
    expect(screen.getByRole('heading', { level: 1, name: titleAr })).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThanOrEqual(legalAr[doc].sections.length);
    expect(document.title).toContain('وزّان');
  });

  it('shows the draft banner and owner-review notes while the documents are drafts', () => {
    expect(LEGAL_DRAFT).toBe(true);
    renderApp(route);
    expect(screen.getByRole('note')).toHaveTextContent('Draft for owner review');
    expect(screen.getAllByText('Owner review needed').length).toBeGreaterThan(5);
  });

  it('offers the support contact options, with WhatsApp but without the number', () => {
    renderApp(route);
    const link = screen.getAllByRole('link', { name: /WhatsApp/ }).find((a) => a.classList.contains('contact-card'))!;
    expect(link).toHaveAttribute('href', 'https://wa.me/201015550404');
    expect(link.textContent).not.toMatch(/\d{7}/);
  });
});

describe('draft legal pages and search engines', () => {
  it('are marked noindex while they are drafts', () => {
    expect(NOINDEX_ROUTES).toEqual(['/privacy', '/terms']);
  });
});
