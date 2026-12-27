import { BookOpen, Rocket, DownloadCloud, Scale, Truck, BarChart3, Settings, DatabaseBackup, LifeBuoy, ArrowRight, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DOC_ENTRIES } from '@/shared/constants/docs';
import { ROUTES } from '@/shared/constants/routes';
import { SectionHeader } from '../components/SectionHeader';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

const ICONS: Record<string, LucideIcon> = {
  'getting-started': Rocket,
  installation: DownloadCloud,
  weighing: Scale,
  vehicles: Truck,
  reports: BarChart3,
  settings: Settings,
  backup: DatabaseBackup,
  troubleshooting: LifeBuoy,
};

export function DocsPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.docs.title, t.pages.docs.description);

  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={t.docs.eyebrow} title={t.docs.title} lead={t.docs.lead} />
        <ul className="doc-grid" role="list">
          {t.docs.categories.map((c) => {
            const entry = DOC_ENTRIES.find((e) => e.id === c.id);
            const Icon = ICONS[c.id] ?? BookOpen;
            const published = entry?.status === 'published' && entry.href;
            return (
              <li key={c.id} className="doc-card">
                <span className="feature-card__icon" aria-hidden="true"><Icon size={22} /></span>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
                {published ? (
                  <a className="link-quiet" href={entry!.href} rel="noopener">{t.docs.read} <ArrowRight size={14} className="flip" aria-hidden="true" /></a>
                ) : (
                  <span className="badge badge--muted">{t.docs.inPreparation}</span>
                )}
              </li>
            );
          })}
        </ul>
        <p className="center muted">{t.docs.helpNote} <Link className="link-quiet" to={ROUTES.support}>{t.docs.helpLink}</Link></p>
      </div>
    </section>
  );
}
