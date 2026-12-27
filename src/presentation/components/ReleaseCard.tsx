import { Download, ExternalLink } from 'lucide-react';
import type { ReleaseDto } from '@/application/dto/ReleaseDto';
import { useI18n } from '../providers/I18nProvider';
import { ReleaseNotes } from './ReleaseNotes';

export function ReleaseCard({ release, isLatest }: { release: ReleaseDto; isLatest?: boolean }) {
  const { t, date, bytes } = useI18n();
  const R = t.releases;
  const headingId = `release-${release.id}`;
  return (
    <article className="release-card" aria-labelledby={headingId}>
      <header>
        <div>
          <h3 id={headingId}><span dir="ltr">{release.version}</span> <span className="release-card__title">{release.title}</span></h3>
          <p className="muted small">{date(release.publishedAt)}</p>
        </div>
        <div className="badges">
          {isLatest && <span className="badge badge--soft">{R.latest}</span>}
          <span className={`badge ${release.isPrerelease ? 'badge--warn' : 'badge--soft'}`}>
            {release.isPrerelease ? R.preBadge : R.stableBadge}
          </span>
        </div>
      </header>

      <p className="small">
        <strong>{R.systems}: </strong>
        {release.platforms.length
          ? release.platforms.map((p) => (p === 'windows-x64' ? R.windows : R.macos)).join(', ')
          : '—'}
      </p>

      <details className="notes-details">
        <summary>{R.notes}</summary>
        <ReleaseNotes markdown={release.notes} empty={R.noNotes} />
      </details>

      <div>
        <p className="small"><strong>{R.files}</strong></p>
        {release.assets.length === 0 ? (
          <p className="muted small">{R.noFiles}</p>
        ) : (
          <ul className="asset-list" role="list">
            {release.assets.map((a) => (
              <li key={a.name}>
                <a href={a.downloadUrl} rel="noopener">
                  <Download size={16} aria-hidden="true" /> <span dir="ltr" className="break">{a.name}</span>
                </a>
                <bdi dir="ltr" className="muted small">{bytes(a.sizeBytes)}</bdi>
              </li>
            ))}
          </ul>
        )}
      </div>
      <a className="link-quiet small" href={release.pageUrl} rel="noopener">
        {t.common.viewOnGithub} <ExternalLink size={13} aria-hidden="true" />
      </a>
    </article>
  );
}
