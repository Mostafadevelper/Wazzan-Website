import { Info } from 'lucide-react';
import { FeatureGrid } from '../components/FeatureGrid';
import { SectionHeader } from '../components/SectionHeader';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function FeaturesPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.features.title, t.pages.features.description);
  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={t.features.eyebrow} title={t.features.title} lead={t.features.lead} />
        <FeatureGrid headingLevel={2} />
        <p className="callout"><Info size={18} aria-hidden="true" /> {t.features.note}</p>
      </div>
    </section>
  );
}
