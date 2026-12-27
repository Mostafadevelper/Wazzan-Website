import { AlertTriangle, Loader2, RefreshCw } from 'lucide-react';
import { ReleaseSourceError } from '@/domain/repositories/ReleaseRepository';
import { useI18n } from '../providers/I18nProvider';

export function LoadingState() {
  const { t } = useI18n();
  return (
    <div className="state" role="status" aria-live="polite">
      <Loader2 className="spin" size={28} aria-hidden="true" />
      <p>{t.common.loading}</p>
      <div className="skeleton-row" aria-hidden="true"><span className="skeleton" /><span className="skeleton" /></div>
    </div>
  );
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const { t, fill, locale } = useI18n();
  const msg = t.download.errors;
  let text = msg.unavailable;
  if (error instanceof ReleaseSourceError) {
    if (error.kind === 'network') text = msg.network;
    else if (error.kind === 'rate-limited') {
      text = error.retryAt
        ? fill(msg.rateLimitedAt, { time: new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(new Date(error.retryAt)) })
        : msg.rateLimited;
    }
  }
  return (
    <div className="state state--error" role="alert">
      <AlertTriangle size={28} aria-hidden="true" />
      <h3>{msg.title}</h3>
      <p>{text}</p>
      <button type="button" className="btn btn--secondary" onClick={onRetry}>
        <RefreshCw size={16} aria-hidden="true" /> {t.common.retry}
      </button>
    </div>
  );
}
