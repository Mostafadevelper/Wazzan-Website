import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';
import { assetUrl } from '@/shared/utils/assetUrl';
import { ErrorState, LoadingState } from '../components/StateViews';
import { PlatformCard } from '../components/PlatformCard';
import { SectionHeader } from '../components/SectionHeader';
import { useDownloadOverview } from '../hooks/useReleases';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function DownloadPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.download.title, t.pages.download.description);
  const { state, reload } = useDownloadOverview();

  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={t.download.eyebrow} title={t.download.title} lead={t.download.lead} />

        {state.status === 'loading' && <LoadingState />}
        {state.status === 'error' && <ErrorState error={state.error} onRetry={reload} />}

        {state.status === 'success' && (
          <>
            {state.data.status === 'coming-soon' && (
              <div className="coming-soon" role="status">
                <img src={assetUrl('brand/Wazzan-Truck-Weighbridge.png')} alt="" width={1000} height={514} loading="lazy" />
                <div>
                  <span className="badge badge--soft"><Clock size={14} aria-hidden="true" /> {t.download.unavailable}</span>
                  <h2>{t.download.comingSoonTitle}</h2>
                  <p>{t.download.comingSoonBody}</p>
                  <p className="muted small">{t.download.comingSoonNote}</p>
                </div>
              </div>
            )}
            <div className="platform-grid">
              {state.data.platforms.map((p) => <PlatformCard key={p.platform} item={p} />)}
            </div>
            <p className="center">
              <Link to={ROUTES.releases} className="link-quiet">{t.common.viewAllReleases}</Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
