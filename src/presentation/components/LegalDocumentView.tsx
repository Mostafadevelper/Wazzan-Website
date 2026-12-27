import { TriangleAlert } from 'lucide-react';
import { LEGAL_DRAFT, LEGAL_DRAFT_VERSION } from '@/shared/constants/legal';
import type { LegalDocument } from '../i18n/legalTypes';
import { useI18n } from '../providers/I18nProvider';
import { SectionHeader } from './SectionHeader';
import { SupportContactOptions } from './SupportContactOptions';

/** Renders a legal document. While LEGAL_DRAFT is true it shows the draft banner and the owner-review notes. */
export function LegalDocumentView({ doc }: { doc: LegalDocument }) {
  const { t, fill } = useI18n();
  const L = t.legal;
  return (
    <section className="section page-top">
      <div className="container legal">
        <SectionHeader as="h1" title={doc.title} lead={doc.lead} />
        {LEGAL_DRAFT && (
          <div className="callout callout--warn" role="note">
            <TriangleAlert size={18} aria-hidden="true" />
            <p>
              <strong>{fill(L.draftVersion, { version: LEGAL_DRAFT_VERSION })}.</strong> {L.draftBanner}
            </p>
          </div>
        )}
        <div className="legal__layout">
          <nav className="legal__toc" aria-label={L.contents}>
            <h2>{L.contents}</h2>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="legal__body">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="legal__section" aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`}><span aria-hidden="true">{i + 1}.</span> {s.title}</h2>
                {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                {s.items && <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>}
                {s.closing?.map((p) => <p key={p}>{p}</p>)}
                {s.showContact && <SupportContactOptions showWhatsAppNumber={false} />}
                {LEGAL_DRAFT && s.review && s.review.length > 0 && (
                  <div className="review-note">
                    <span className="badge badge--warn">{L.reviewBadge}</span>
                    <p>{L.reviewIntro}</p>
                    <ul>{s.review.map((r) => <li key={r}>{r}</li>)}</ul>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
