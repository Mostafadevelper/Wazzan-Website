/**
 * Writes the owner-review copies of the Privacy Policy and Terms & Conditions to docs/legal/.
 * The website content in src/presentation/i18n/legal.*.ts stays the single source of truth.
 * Run with: npm run export:legal   (Node 22.18+ runs the .ts imports natively)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { legalEn } from '../src/presentation/i18n/legal.en.ts';
import { legalAr } from '../src/presentation/i18n/legal.ar.ts';
import { legalSources } from '../src/presentation/i18n/legalSources.ts';

const OUT = new URL('../docs/legal/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const labels = {
  en: { review: 'OWNER REVIEW NEEDED', sources: 'Verified from', draft: 'DRAFT FOR OWNER REVIEW. Not approved, not in force, not legal advice.', contents: 'Review checklist' },
  ar: { review: 'يحتاج مراجعة المالك', sources: 'مصدر التحقق', draft: 'مسودة للمراجعة من المالك. غير معتمدة وغير سارية وليست استشارة قانونية.', contents: 'قائمة المراجعة' },
};

function render(lang, content, key) {
  const L = labels[lang];
  const doc = content[key];
  const out = [`# ${doc.title}`, '', `> ${L.draft}`, '', doc.lead, ''];
  const checklist = [];
  doc.sections.forEach((s, i) => {
    out.push(`## ${i + 1}. ${s.title}`, '');
    s.paragraphs.forEach((p) => out.push(p, ''));
    (s.items ?? []).forEach((item) => out.push(`- ${item}`));
    if (s.items?.length) out.push('');
    (s.closing ?? []).forEach((p) => out.push(p, ''));
    if (s.showContact) out.push(lang === 'ar' ? '_(تظهر هنا خيارات التواصل مع الدعم.)_' : '_(Support contact options appear here.)_', '');
    if (s.review?.length) {
      out.push(`**${L.review}**`, '');
      s.review.forEach((r) => { out.push(`- [ ] ${r}`); checklist.push(`${i + 1}. ${s.title}: ${r}`); });
      out.push('');
    }
    const src = lang === 'en' ? legalSources[key]?.[s.id] : undefined;
    if (src?.length) out.push(`_${L.sources}: ${src.join('; ')}_`, '');
  });
  out.push('---', '', `### ${L.contents} (${checklist.length})`, '', ...checklist.map((c) => `- [ ] ${c}`), '');
  return out.join('\n');
}

for (const lang of ['en', 'ar']) {
  const content = lang === 'en' ? legalEn : legalAr;
  writeFileSync(new URL(`PRIVACY_POLICY_DRAFT.${lang}.md`, OUT), render(lang, content, 'privacy'));
  writeFileSync(new URL(`TERMS_AND_CONDITIONS_DRAFT.${lang}.md`, OUT), render(lang, content, 'terms'));
}
console.log('Wrote docs/legal/*.md');
