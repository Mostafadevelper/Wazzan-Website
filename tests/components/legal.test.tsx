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
      expect(ar[i].closing?.length, `${doc}/${en[i].id} closing paragraphs`).toBe(en[i].closing?.length);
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
      'acceptance', 'licence', 'single-computer', 'licence-reissue', 'reissue-technical', 'ip', 'responsibilities', 'backups', 'updates', 'major-upgrades', 'support', 'limits', 'liability', 'termination', 'changes', 'law',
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
    for (const id of ['acceptance', 'licence', 'licence-reissue', 'reissue-technical', 'ip', 'liability', 'termination', 'law', 'updates', 'major-upgrades']) {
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

type Section = (typeof legalEn)['terms']['sections'][number];
const termsOf = (c: typeof legalEn) => {
  const byId = (id: string) => c.terms.sections.find((s) => s.id === id) as Section;
  return {
    licence: byId('licence'),
    single: byId('single-computer'),
    reissue: byId('licence-reissue'),
    technical: byId('reissue-technical'),
    updates: byId('updates'),
    major: byId('major-upgrades'),
  };
};
const bindingText = (s: Section) => [...s.paragraphs, ...(s.items ?? []), ...(s.closing ?? [])].join(' ');

describe('approved licensing policy: lifetime licence, free updates, major upgrades', () => {
  const en = termsOf(legalEn);
  const ar = termsOf(legalAr);

  it('English: perpetual use of the purchased major version on one authorised computer', () => {
    expect(bindingText(en.licence)).toContain(
      'A Lifetime Licence grants the customer perpetual use of the purchased major version of Wazzan on one authorised computer.',
    );
    expect(bindingText(en.licence)).toContain('a licence bought for version 1.x lets you use version 1.x on that computer without a time limit');
  });

  it('English: separates the usage right from free updates and from major upgrades', () => {
    expect(bindingText(en.licence)).toContain('It is separate from free updates and from major version upgrades');
  });

  it('English: lists exactly the approved free updates and the 1.x example', () => {
    expect(en.updates.paragraphs.join(' ')).toContain('at no additional cost');
    expect(en.updates.items).toEqual([
      'Bug fixes.',
      'Security updates.',
      'Performance improvements.',
      'Minor features and enhancements.',
      'Other updates within the licensed major version.',
    ]);
    expect(en.updates.closing?.[0]).toBe('For example, a customer licensed for version 1.x receives the eligible 1.x updates for free.');
  });

  it('English: major upgrades may be paid, but are not automatic and not necessarily paid', () => {
    const t = bindingText(en.major);
    expect(t).toContain('may require a separate purchase or an upgrade fee');
    expect(t).toContain('from version 1.x to version 2.0');
    expect(t).toContain('This is not automatic, and not every major upgrade is necessarily paid.');
    expect(t).toContain('announced in advance, before you buy it');
    expect(t).toContain('Existing customers are not charged automatically.');
    expect(t).toContain('Choosing not to upgrade does not end that right.');
  });

  it('Arabic carries the same policy', () => {
    expect(bindingText(ar.licence)).toContain('حق الاستخدام الدائم للإصدار الرئيسي الذي اشتراه من وزّان على جهاز واحد مصرّح له');
    expect(bindingText(ar.licence)).toContain('1.x');
    expect(bindingText(ar.licence)).toContain('منفصل عن التحديثات المجانية وعن ترقيات الإصدارات الرئيسية');
    expect(ar.updates.paragraphs.join(' ')).toContain('دون أي تكلفة إضافية');
    expect(ar.updates.items).toHaveLength(5);
    expect(ar.updates.closing?.[0]).toContain('1.x');
    const t = bindingText(ar.major);
    expect(t).toContain('شراءً منفصلًا أو رسم ترقية');
    expect(t).toContain('1.x');
    expect(t).toContain('2.0');
    expect(t).toContain('وليست كل ترقية رئيسية بمقابل بالضرورة');
    expect(t).toContain('قبل أن يشتريها');
    expect(t).toContain('ولا يُحاسَب العملاء الحاليون تلقائيًا');
  });

  it('does not invent prices, refunds, warranties or extra obligations in the binding text', () => {
    // The liability section only says that no warranty or liability terms are stated; it is covered by its own test.
    const binding = [legalEn, legalAr].flatMap((c) =>
      c.terms.sections.filter((s) => s.id !== 'liability').flatMap((s) => [...s.paragraphs, ...(s.items ?? []), ...(s.closing ?? [])]),
    );
    const text = binding.join('\n').toLowerCase();
    for (const banned of ['refund', 'money-back', 'warrant', 'guarantee', 'discount', 'free upgrade', 'lifetime updates', 'all future', 'every update', 'will be charged', 'must pay', 'upgrades are free', 'upgrade is free']) {
      expect(text, banned).not.toContain(banned);
    }
    // "استرداد" alone also means recovery (recovery key/code), so look for the refund phrases.
    for (const banned of ['استرداد المبلغ', 'استرداد الأموال', 'رد المبلغ', 'ضمان', 'خصم', 'جميع الإصدارات المستقبلية']) {
      expect(text, banned).not.toContain(banned);
    }
    expect(text).not.toMatch(/[$€£]|\busd\b|\begp\b|\d+\s?%/);
  });

  it('leaves the machine binding statements as they were', () => {
    expect(en.single.items).toHaveLength(5);
    expect(ar.single.items).toHaveLength(5);
    expect(en.single.items?.[0]).toBe('A licence is bound to one computer through its machine code (also called the Machine ID).');
    expect(en.single.items?.[3]).toContain('the licence no longer matches, so a new licence file is needed from your supplier');
  });

  it('flags for owner review that the software does not itself enforce a major-version limit', () => {
    expect(en.major.review?.join(' ')).toContain('the current licence file records no product version');
    expect(ar.major.review?.length).toBe(en.major.review?.length);
  });

  it('stays a draft: banner, noindex and no sitemap entry', () => {
    expect(LEGAL_DRAFT).toBe(true);
    expect(NOINDEX_ROUTES).toContain('/terms');
  });
});

describe('final licence reissue policy', () => {
  const en = termsOf(legalEn);
  const ar = termsOf(legalAr);

  it('English: a Lifetime Licence is valid for one computer', () => {
    expect(en.single.paragraphs[0]).toContain('A Lifetime Licence is valid for one computer.');
    expect(en.single.items?.[0]).toContain('bound to one computer through its machine code (also called the Machine ID)');
  });

  it('English: free reissue after a support review in exactly the three agreed cases', () => {
    expect(en.reissue.paragraphs[0]).toBe('After a support review, your supplier reissues a Lifetime Licence free of charge in these cases:');
    expect(en.reissue.items).toEqual([
      'The original computer is damaged, replaced or unusable.',
      'Windows is reinstalled and the Machine ID (machine code) changes.',
      'The motherboard is replaced and the Machine ID (machine code) changes.',
    ]);
  });

  it('English: support must review ownership and the replacement request', () => {
    expect(en.reissue.closing?.[0]).toBe('The support team must review the ownership of the licence and the replacement request before a licence is reissued.');
  });

  it('Arabic: the same policy', () => {
    expect(ar.single.paragraphs[0]).toContain('الترخيص الدائم صالح لجهاز واحد');
    expect(ar.reissue.paragraphs[0]).toContain('بعد مراجعة فريق الدعم');
    expect(ar.reissue.paragraphs[0]).toContain('مجانًا');
    expect(ar.reissue.items).toHaveLength(3);
    expect(ar.reissue.items?.[0]).toContain('تلف الجهاز الأصلي أو استبداله أو عدم صلاحيته');
    expect(ar.reissue.items?.[1]).toContain('إعادة تثبيت ويندوز');
    expect(ar.reissue.items?.[1]).toContain('تغيّر معرّف الجهاز');
    expect(ar.reissue.items?.[2]).toContain('استبدال اللوحة الأم');
    expect(ar.reissue.items?.[2]).toContain('تغيّر معرّف الجهاز');
    expect(ar.reissue.closing?.[0]).toContain('ملكية الترخيص وطلب الاستبدال');
  });

  it('keeps policy and technical capability in separate, labelled sections', () => {
    expect(en.reissue.id).not.toBe(en.technical.id);
    expect(bindingText(en.technical)).toContain('The reissue policy above is commercial.');
    expect(bindingText(ar.technical)).toContain('سياسة إعادة الإصدار أعلاه سياسة تجارية');
    const labels = (items?: string[]) => (items ?? []).map((i) => i.split(':')[0]);
    expect(labels(en.technical.items)).toEqual(['Supported', 'Not supported', 'Not supported', 'Contractual, not technical', 'Not defined']);
    expect(labels(ar.technical.items)).toEqual(['مدعوم', 'غير مدعوم', 'غير مدعوم', 'التزام تعاقدي لا تقني', 'غير محدد']);
  });

  it('English: says the old licence may keep working and is not technically disabled', () => {
    const t = (en.technical.items ?? []).join(' ');
    expect(t).toContain('the current offline licensing system has no remote deactivation');
    expect(t).toContain('The old licence is not disabled technically');
    expect(t).toContain('the old licence file may keep working on the original computer');
  });

  it('Arabic: says the old licence may keep working and is not technically disabled', () => {
    const t = (ar.technical.items ?? []).join(' ');
    expect(t).toContain('إلغاء التفعيل عن بُعد');
    expect(t).toContain('لا يُعطَّل الترخيص القديم تقنيًا');
    expect(t).toContain('قد يظل ملف الترخيص القديم يعمل على الجهاز الأصلي');
  });

  it('never claims, anywhere in the binding text, that the old licence is disabled, revoked or deactivated by the software', () => {
    const all = [legalEn, legalAr].flatMap((c) =>
      c.terms.sections.flatMap((sec) => [...sec.paragraphs, ...(sec.items ?? []), ...(sec.closing ?? [])]),
    );
    const claims = all.filter((line) =>
      /(old|earlier|original)[^.]{0,60}\b(licen[cs]e)\b[^.]{0,60}\b(is|will be|gets|becomes)\s+(automatically\s+)?(disabled|deactivated|revoked|invalidated|blocked)/i.test(line),
    );
    expect(claims).toEqual([]);
    expect(all.join(' ')).not.toMatch(/will be (disabled|deactivated|revoked)/i);
    expect(all.join(' ')).not.toMatch(/سيُعطَّل|سيتم تعطيل|يُلغى تلقائيًا/);
  });

  it('keeps the earlier-approved wording out of the binding text and lists it for owner review', () => {
    const binding = bindingText(en.reissue).toLowerCase() + bindingText(en.technical).toLowerCase();
    expect(binding).not.toContain('must be deactivated');
    expect(binding).not.toContain('at a time');
    expect(binding).not.toContain('suspicious');
    expect(binding).not.toContain('arbitrary');
    const review = (en.reissue.review ?? []).join(' ');
    expect(review).toContain('Wording approved earlier that is not part of the final policy is not in the binding text');
    expect(review).toContain('intentionally excluded, because the software cannot deactivate a licence');
    expect(review).toContain('only one computer at a time');
    expect(ar.reissue.review?.length).toBe(en.reissue.review?.length);
    expect(ar.technical.review?.length).toBe(en.technical.review?.length);
  });

  it('does not invent procedures, deadlines or fees', () => {
    const text = (bindingText(en.reissue) + bindingText(en.technical)).toLowerCase();
    for (const banned of ['within 24', 'within 48', 'hours', ' days', 'portal', 'self-service', 'automatic', 'fee of', 'refund', 'form']) {
      expect(text, banned).not.toContain(banned);
    }
    expect(en.reissue.review?.join(' ')).toContain('No procedure is invented here');
    expect(en.reissue.review?.join(' ')).toContain('No response time is promised');
  });

  it('does not change the existing licensing technical statements', () => {
    expect(en.single.items).toHaveLength(5);
    expect(en.single.items?.[3]).toContain('the licence no longer matches, so a new licence file is needed from your supplier');
    expect(en.single.items?.[4]).toContain('Your supplier records one licence per machine code');
    expect(ar.single.items).toHaveLength(5);
    expect(en.single.closing?.[0]).toContain('Free licence reissue');
  });

  it('keeps the documents as drafts', () => {
    expect(LEGAL_DRAFT).toBe(true);
    expect(NOINDEX_ROUTES).toContain('/terms');
  });

  it('is shown on the Terms page in English (LTR)', () => {
    renderApp('/terms');
    expect(screen.getByRole('heading', { level: 2, name: /Free licence reissue/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Licence reissue: what the software does today/ })).toBeInTheDocument();
    expect(screen.getByText('The original computer is damaged, replaced or unusable.')).toBeInTheDocument();
    expect(screen.getByText(/the old licence file may keep working on the original computer/)).toBeInTheDocument();
    const toc = screen.getByRole('navigation', { name: 'Contents' });
    expect(within(toc).getByRole('link', { name: 'Free licence reissue' })).toHaveAttribute('href', '#licence-reissue');
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('is shown on the Terms page in Arabic (RTL)', () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/terms');
    expect(screen.getByRole('heading', { level: 2, name: /إعادة إصدار الترخيص مجانًا/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /إعادة إصدار الترخيص: ما يفعله البرنامج اليوم/ })).toBeInTheDocument();
    expect(screen.getByText(/لا يُعطَّل الترخيص القديم تقنيًا/)).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('rtl');
  });
});

describe('announced-in-advance upgrade pricing', () => {
  it('says upgrade price and conditions are announced in advance (EN and AR)', () => {
    expect(bindingText(termsOf(legalEn).major)).toContain('announced in advance, before you buy it');
    expect(bindingText(termsOf(legalAr).major)).toContain('مسبقًا');
  });
});

describe('Terms page shows the licensing policy', () => {
  it('renders the free-updates and major-upgrade clauses in English (LTR)', () => {
    renderApp('/terms');
    expect(screen.getByRole('heading', { level: 2, name: /Free updates/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Major version upgrades/ })).toBeInTheDocument();
    const list = screen.getByText('Security updates.').closest('ul') as HTMLElement;
    expect(within(list).getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByText('For example, a customer licensed for version 1.x receives the eligible 1.x updates for free.')).toBeInTheDocument();
    expect(screen.getByText(/not every major upgrade is necessarily paid/)).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('renders the same clauses in Arabic (RTL)', () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/terms');
    expect(screen.getByRole('heading', { level: 2, name: /التحديثات المجانية/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /ترقيات الإصدارات الرئيسية/ })).toBeInTheDocument();
    expect(screen.getByText(/وليست كل ترقية رئيسية بمقابل بالضرورة/)).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('table of contents lists the new clause', () => {
    renderApp('/terms');
    const toc = screen.getByRole('navigation', { name: 'Contents' });
    expect(within(toc).getByRole('link', { name: 'Major version upgrades' })).toHaveAttribute('href', '#major-upgrades');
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

describe('Terms page: the contractual obligation to stop using the previous licence', () => {
  it('English: shown in the free-reissue clause, next to the technical limitation', () => {
    renderApp('/terms');
    const reissue = document.getElementById('licence-reissue') as HTMLElement;
    expect(within(reissue).getByText(/the customer is contractually required to stop using the previous licence and to stop using Wazzan on the original computer under that licence/)).toBeInTheDocument();
    expect(within(reissue).getByText(/This is a contractual obligation\. The software does not enforce it/)).toBeInTheDocument();
    const technical = document.getElementById('reissue-technical') as HTMLElement;
    expect(within(technical).getByText(/Contractual, not technical:/)).toBeInTheDocument();
    expect(within(technical).getByText(/the old licence file may keep working on the original computer/)).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('Arabic: the same, in RTL', () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/terms');
    const reissue = document.getElementById('licence-reissue') as HTMLElement;
    expect(within(reissue).getByText(/يلتزم العميل تعاقديًا بالتوقف عن استخدام الترخيص السابق/)).toBeInTheDocument();
    expect(within(reissue).getByText(/هذا التزام تعاقدي، ولا يفرضه البرنامج تقنيًا/)).toBeInTheDocument();
    const technical = document.getElementById('reissue-technical') as HTMLElement;
    expect(within(technical).getByText(/التزام تعاقدي لا تقني:/)).toBeInTheDocument();
    expect(within(technical).getByText(/قد يظل ملف الترخيص القديم يعمل على الجهاز الأصلي/)).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('rtl');
  });
});
