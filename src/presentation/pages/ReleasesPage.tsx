import { TriangleAlert } from 'lucide-react';
import { ErrorState, LoadingState } from '../components/StateViews';
import { ReleaseCard } from '../components/ReleaseCard';
import { SectionHeader } from '../components/SectionHeader';
import { useReleaseHistory } from '../hooks/useReleases';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function ReleasesPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.releases.title, t.pages.releases.description);
  const { state, reload } = useReleaseHistory();

  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={t.releases.eyebrow} title={t.releases.title} lead={t.releases.lead} />
        {state.status === 'loading' && <LoadingState />}
        {state.status === 'error' && <ErrorState error={state.error} onRetry={reload} />}
        {state.status === 'success' && (
          <>
            <h2 className="subhead">{t.releases.stableTitle}</h2>
            {state.data.stable.length === 0 ? (
              <p className="empty">{t.releases.stableEmpty}</p>
            ) : (
              <div className="stack">
                {state.data.stable.map((r, i) => <ReleaseCard key={r.id} release={r} isLatest={i === 0} />)}
              </div>
            )}

            <h2 className="subhead">{t.releases.preTitle}</h2>
            <p className="callout callout--warn"><TriangleAlert size={18} aria-hidden="true" /> {t.releases.preWarning}</p>
            {state.data.prereleases.length === 0 ? (
              <p className="empty">{t.releases.preEmpty}</p>
            ) : (
              <div className="stack">
                {state.data.prereleases.map((r) => <ReleaseCard key={r.id} release={r} />)}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
