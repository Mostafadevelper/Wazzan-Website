import { legalAr } from '@/presentation/i18n/legal.ar';
import { legalEn } from '@/presentation/i18n/legal.en';
import type { LegalContent, LegalSection } from '@/presentation/i18n/legalTypes';

/** Cross-clause and cross-language consistency of the licensing terms (binding text only, not owner-review notes). */
const sec = (c: LegalContent, id: string): LegalSection => c.terms.sections.find((s) => s.id === id)!;
const lines = (s: LegalSection) => [...s.paragraphs, ...(s.items ?? []), ...(s.closing ?? [])];
const allLines = (c: LegalContent) => c.terms.sections.flatMap(lines);
const LICENSING = ['licence', 'single-computer', 'licence-reissue', 'reissue-technical', 'updates', 'major-upgrades'];

describe('licensing terms: consistency inside each language', () => {
  it.each([['en', legalEn], ['ar', legalAr]] as const)('%s: one-computer rule appears in the licence and single-computer clauses', (_l, c) => {
    const one = _l === 'en' ? /one (authorised )?computer/i : /جهاز واحد/;
    expect(lines(sec(c, 'licence')).join(' ')).toMatch(one);
    expect(lines(sec(c, 'single-computer')).join(' ')).toMatch(one);
  });

  it('English: no clause requires technical deactivation; every mention says it is not supported', () => {
    const withDeactivation = allLines(legalEn).filter((l) => /deactivat/i.test(l));
    expect(withDeactivation.length).toBeGreaterThan(0);
    for (const l of withDeactivation) expect(l, l).toMatch(/no remote deactivation|not disabled technically/);
    expect(allLines(legalEn).join(' ')).not.toMatch(/must be deactivated|shall be deactivated|will be deactivated/i);
  });

  it('Arabic: no clause requires technical deactivation; every mention says it is not supported', () => {
    const withDeactivation = allLines(legalAr).filter((l) => l.includes('إلغاء التفعيل') || l.includes('إلغاء تفعيل'));
    expect(withDeactivation.length).toBeGreaterThan(0);
    for (const l of withDeactivation) expect(l, l).toMatch(/لا يدعم|لا يُعطَّل/);
    expect(allLines(legalAr).join(' ')).not.toMatch(/يجب إلغاء تفعيل|سيُلغى تفعيل|سيتم إلغاء تفعيل/);
  });

  it('the old licence is described the same way everywhere: it may keep working, the software cannot tell', () => {
    const en = lines(sec(legalEn, 'reissue-technical')).join(' ');
    const ar = lines(sec(legalAr, 'reissue-technical')).join(' ');
    expect(en).toMatch(/may keep working on the original computer/);
    expect(en).toMatch(/cannot tell whether the original computer is still in use/);
    expect(ar).toMatch(/قد يظل ملف الترخيص القديم يعمل على الجهاز الأصلي/);
    expect(ar).toMatch(/لا يستطيع البرنامج معرفة هل ما زال الجهاز الأصلي قيد الاستخدام/);
    // and the termination clause agrees: no remote switch-off
    expect(lines(sec(legalEn, 'termination')).join(' ')).toContain('cannot be switched off remotely');
    expect(lines(sec(legalAr, 'termination')).join(' ')).toContain('لا يمكن إيقاف ترخيص عن بُعد');
  });

  it('a changed machine code never reads as an unconditional supplier obligation, and points to the support review', () => {
    for (const c of [legalEn, legalAr]) {
      const single = lines(sec(c, 'single-computer')).join(' ');
      expect(single).not.toMatch(/supplier must issue|ويجب أن يصدر المورد/);
    }
    expect(sec(legalEn, 'single-computer').items?.[3]).toContain('see “Free licence reissue” below');
    expect(sec(legalAr, 'single-computer').items?.[3]).toContain('إعادة إصدار الترخيص مجانًا');
  });

  it('every step that issues a new licence is tied to a support review or approval', () => {
    const en = lines(sec(legalEn, 'licence-reissue')).concat(lines(sec(legalEn, 'reissue-technical'))).join(' ');
    const ar = lines(sec(legalAr, 'licence-reissue')).concat(lines(sec(legalAr, 'reissue-technical'))).join(' ');
    expect(en).toContain('After a support review');
    expect(en).toContain('must review the ownership of the licence and the replacement request');
    expect(en).toContain('Once a request is approved');
    expect(en).toContain('The support team reviews each request');
    expect(ar).toContain('بعد مراجعة فريق الدعم');
    expect(ar).toContain('ملكية الترخيص وطلب الاستبدال');
    expect(ar).toContain('بعد الموافقة على الطلب');
    expect(ar).toContain('ويراجع فريق الدعم كل طلب');
  });

  it('the free reissue cases are the same three, and match the technical clause', () => {
    const cases = (c: LegalContent) => sec(c, 'licence-reissue').items ?? [];
    expect(cases(legalEn)).toHaveLength(3);
    expect(cases(legalAr)).toHaveLength(3);
    // Windows reinstall and motherboard are named in the single-computer clause, the reissue cases and the technical clause.
    for (const id of ['single-computer', 'licence-reissue', 'reissue-technical']) {
      const t = lines(sec(legalEn, id)).join(' ');
      expect(t, id).toMatch(/Windows/);
      expect(t, id).toMatch(/main board|motherboard/);
      const a = lines(sec(legalAr, id)).join(' ');
      expect(a, id).toMatch(/ويندوز/);
      expect(a, id).toMatch(/اللوحة الأم/);
    }
  });

  it('"Machine ID" is always explained as the machine code', () => {
    for (const l of allLines(legalEn).filter((x) => x.includes('Machine ID'))) expect(l).toMatch(/machine code/i);
    for (const l of allLines(legalAr).filter((x) => x.includes('معرّف الجهاز'))) expect(l).toContain('رمز الجهاز');
  });

  it('free reissue is free for Lifetime Licences and no clause attaches a fee to it', () => {
    expect(lines(sec(legalEn, 'licence-reissue')).join(' ')).toContain('free of charge');
    expect(lines(sec(legalAr, 'licence-reissue')).join(' ')).toContain('مجانًا');
    expect(lines(sec(legalEn, 'licence-reissue')).join(' ')).not.toMatch(/\bfee\b|charge of|charged/i);
  });

  it('commercial wording that was left out of the final policy is not in the binding text of any licensing clause', () => {
    const en = LICENSING.flatMap((id) => lines(sec(legalEn, id))).join(' ').toLowerCase();
    expect(en).not.toContain('at a time');
    expect(en).not.toContain('arbitrary');
    expect(en).not.toContain('suspicious');
    expect(en).not.toContain('abusive');
    const ar = LICENSING.flatMap((id) => lines(sec(legalAr, id))).join(' ');
    expect(ar).not.toContain('في الوقت نفسه');
    expect(ar).not.toContain('تعسفية');
    expect(ar).not.toContain('المشبوهة');
  });

  it('upgrade and update clauses agree with the licence clause about the "major version"', () => {
    expect(lines(sec(legalEn, 'licence')).join(' ')).toMatch(/purchased major version/);
    expect(lines(sec(legalEn, 'updates')).join(' ')).toMatch(/major version you purchased/);
    expect(lines(sec(legalEn, 'major-upgrades')).join(' ')).toMatch(/major version you purchased/);
    for (const id of ['licence', 'updates', 'major-upgrades']) expect(lines(sec(legalAr, id)).join(' '), id).toContain('إصدار الرئيسي الذي');
  });
});

describe('licensing terms: English and Arabic are structurally equivalent', () => {
  it.each(LICENSING)('%s: same number of paragraphs, items, closing lines and review notes', (id) => {
    const en = sec(legalEn, id);
    const ar = sec(legalAr, id);
    expect(ar.paragraphs).toHaveLength(en.paragraphs.length);
    expect(ar.items?.length).toBe(en.items?.length);
    expect(ar.closing?.length).toBe(en.closing?.length);
    expect(ar.review?.length).toBe(en.review?.length);
  });

  it('the licence-related clauses appear in the same order', () => {
    expect(legalAr.terms.sections.map((s) => s.id)).toEqual(legalEn.terms.sections.map((s) => s.id));
  });

  it('every number, version and format token in the English licensing text appears in the Arabic text', () => {
    for (const id of LICENSING) {
      const en = lines(sec(legalEn, id)).join(' ');
      const ar = lines(sec(legalAr, id)).join(' ');
      const tokens = en.match(/\b\d+(\.\d+)?(\.x)?\b/g) ?? [];
      for (const tok of new Set(tokens)) expect(ar, `${id}: ${tok}`).toContain(tok);
    }
  });

  it('the five free-update types and three reissue cases line up one to one', () => {
    expect(sec(legalAr, 'updates').items).toHaveLength(5);
    expect(sec(legalAr, 'licence-reissue').items).toHaveLength(3);
    expect(sec(legalAr, 'reissue-technical').items?.map((i) => i.split(':')[0])).toEqual(['مدعوم', 'غير مدعوم', 'غير مدعوم', 'التزام تعاقدي لا تقني', 'غير محدد']);
  });
});

describe('contractual obligation to stop using the previous licence', () => {
  const EN_RULE =
    'When a replacement licence is issued, the customer is contractually required to stop using the previous licence and to stop using Wazzan on the original computer under that licence.';
  const reissue = (c: LegalContent) => sec(c, 'licence-reissue');
  const technical = (c: LegalContent) => sec(c, 'reissue-technical');

  it('English: stated in the free-reissue clause, as a contractual requirement', () => {
    expect(reissue(legalEn).closing).toContain(EN_RULE);
    expect(reissue(legalEn).closing).toContain('This is a contractual obligation. The software does not enforce it: see “Licence reissue: what the software does today” in the next clause.');
  });

  it('Arabic: the same rule and the same distinction', () => {
    const closing = reissue(legalAr).closing ?? [];
    expect(closing.join(' ')).toContain('يلتزم العميل تعاقديًا بالتوقف عن استخدام الترخيص السابق');
    expect(closing.join(' ')).toContain('بالتوقف عن استخدام وزّان على الجهاز الأصلي بموجب ذلك الترخيص');
    expect(closing.join(' ')).toContain('هذا التزام تعاقدي، ولا يفرضه البرنامج تقنيًا');
    expect(closing).toHaveLength(reissue(legalEn).closing!.length);
  });

  it('English: the technical clause separates the contract from technical enforcement', () => {
    const item = (technical(legalEn).items ?? []).find((i) => i.startsWith('Contractual, not technical'))!;
    expect(item).toContain('rests on the contract');
    expect(item).toContain('The software does not check or enforce it');
    expect(item).toContain('cannot remotely revoke or disable the old licence');
    expect(item).toContain('Wazzan has no remote deactivation');
  });

  it('Arabic: the technical clause separates the contract from technical enforcement', () => {
    const item = (technical(legalAr).items ?? []).find((i) => i.startsWith('التزام تعاقدي لا تقني'))!;
    expect(item).toContain('إلى العقد');
    expect(item).toContain('ولا يتحقق البرنامج منه ولا يفرضه');
    expect(item).toContain('لا يدعم وزّان إلغاء التفعيل أو الإلغاء أو التعطيل عن بُعد للترخيص القديم');
  });

  it('English: still says the old licence may technically keep working, and never says it is disabled', () => {
    const t = lines(technical(legalEn)).join(' ');
    expect(t).toContain('The old licence is not disabled technically');
    expect(t).toContain('may keep working on the original computer');
    // The rule and the limitation sit side by side, so a reader cannot take the contract for a technical block.
    const everything = allLines(legalEn).join(' ');
    expect(everything).not.toMatch(/(software|Wazzan) (will|can|does) (automatically )?(disable|deactivate|revoke|block|lock)[^.]*\b(old|previous|earlier) licen[cs]e/i);
  });

  it('Arabic: still says the old licence may technically keep working, and never says it is disabled', () => {
    const t = lines(technical(legalAr)).join(' ');
    expect(t).toContain('لا يُعطَّل الترخيص القديم تقنيًا');
    expect(t).toContain('قد يظل ملف الترخيص القديم يعمل على الجهاز الأصلي');
    expect(allLines(legalAr).join(' ')).not.toMatch(/سيُعطَّل|سيتم تعطيل|يعطّل البرنامج الترخيص|يلغي البرنامج الترخيص|يُلغى تلقائيًا/);
  });

  it('every sentence that mentions disabling, revoking or deactivating is negated (EN and AR)', () => {
    const en = allLines(legalEn).flatMap((l) => l.split(/(?<=[.:])\s+/)).filter((s) => /\b(revoke|disable|deactivat)/i.test(s));
    expect(en.length).toBeGreaterThan(0);
    for (const s of en) expect(s, s).toMatch(/\b(no|not|cannot)\b/i);
    const ar = allLines(legalAr).flatMap((l) => l.split(/(?<=[.:])\s+/)).filter((s) => /(إلغاء التفعيل|إلغاء تفعيل|تعطيل|يُعطَّل|إيقاف ترخيص)/.test(s));
    expect(ar.length).toBeGreaterThan(0);
    for (const s of ar) expect(s, s).toMatch(/لا |غير |دون /);
  });

  it('the obligation is contractual wording, not a promise of a remedy, deadline or penalty', () => {
    const text = (reissue(legalEn).closing ?? []).concat(technical(legalEn).items ?? []).join(' ').toLowerCase();
    for (const banned of ['penalt', 'terminate', 'within ', 'days', 'will be charged', 'liable', 'fine ', 'damages']) expect(text, banned).not.toContain(banned);
    const note = (reissue(legalEn).review ?? []).join(' ');
    expect(note).toContain('None is stated or invented here, and the software cannot check it');
    expect(reissue(legalAr).review).toHaveLength(reissue(legalEn).review!.length);
  });

  it('the three approved free-reissue cases and the support review are unchanged', () => {
    expect(reissue(legalEn).paragraphs[0]).toBe('After a support review, your supplier reissues a Lifetime Licence free of charge in these cases:');
    expect(reissue(legalEn).items).toEqual([
      'The original computer is damaged, replaced or unusable.',
      'Windows is reinstalled and the Machine ID (machine code) changes.',
      'The motherboard is replaced and the Machine ID (machine code) changes.',
    ]);
    expect(reissue(legalEn).closing?.[0]).toBe('The support team must review the ownership of the licence and the replacement request before a licence is reissued.');
    expect(reissue(legalAr).items).toEqual([
      'تلف الجهاز الأصلي أو استبداله أو عدم صلاحيته للاستخدام.',
      'إعادة تثبيت ويندوز مع تغيّر معرّف الجهاز (رمز الجهاز).',
      'استبدال اللوحة الأم مع تغيّر معرّف الجهاز (رمز الجهاز).',
    ]);
    expect(reissue(legalAr).closing?.[0]).toBe('يجب أن يراجع فريق الدعم ملكية الترخيص وطلب الاستبدال قبل إعادة إصدار الترخيص.');
  });

  it('the rule does not contradict the one-computer restriction or the "deactivation is not supported" statements', () => {
    // one computer: the licence clause and the new rule talk about the same single computer
    expect(lines(sec(legalEn, 'single-computer')).join(' ')).toContain('valid for one computer');
    expect(EN_RULE).toContain('original computer');
    // no clause requires deactivation (it is not technically possible)
    expect(allLines(legalEn).join(' ')).not.toMatch(/must be deactivated|shall be deactivated/i);
    expect(allLines(legalAr).join(' ')).not.toMatch(/يجب إلغاء تفعيل/);
  });
});
