import { LegalDocumentView } from '../components/LegalDocumentView';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function TermsPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.terms.title, t.pages.terms.description);
  return <LegalDocumentView doc={t.legal.terms} />;
}
