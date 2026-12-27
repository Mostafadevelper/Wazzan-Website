import { LegalDocumentView } from '../components/LegalDocumentView';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function PrivacyPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.privacy.title, t.pages.privacy.description);
  return <LegalDocumentView doc={t.legal.privacy} />;
}
