import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { SectionHeader } from '../components/SectionHeader';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function ScreenshotsPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.screenshots.title, t.pages.screenshots.description);
  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={t.screenshots.eyebrow} title={t.screenshots.title} lead={t.screenshots.lead} />
        <ScreenshotGallery />
      </div>
    </section>
  );
}
