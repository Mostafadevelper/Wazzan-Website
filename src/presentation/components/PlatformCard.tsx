import { Download, Laptop, Monitor } from 'lucide-react';
import type { PlatformDownloadDto } from '@/application/dto/ReleaseDto';
import { useI18n } from '../providers/I18nProvider';
import { ReleaseNotes } from './ReleaseNotes';

export function PlatformCard({ item }: { item: PlatformDownloadDto }) {
  const { t, date, bytes } = useI18n();
  const isWindows = item.platform === 'windows-x64';
  const text = isWindows ? t.download.windows : t.download.macos;
  const Icon = isWindows ? Monitor : Laptop;
  const L = t.download.labels;
  const titleId = `platform-${item.platform}`;

  return (
    <article className={`platform-card ${item.available ? '' : 'is-unavailable'}`} aria-labelledby={titleId}>
      <header>
        <span className="platform-card__icon" aria-hidden="true"><Icon size={26} /></span>
        <div>
          <h2 id={titleId} className="h3">{text.name}</h2>
          <p className="muted small">{text.architecture}</p>
        </div>
        <span className={`badge ${item.available ? 'badge--soft' : 'badge--muted'}`}>
          {item.available ? t.download.available : t.download.unavailable}
        </span>
      </header>

      <dl className="facts">
        {item.available && item.asset && (
          <>
            <div><dt>{L.version}</dt><dd dir="ltr">{item.version}</dd></div>
            <div><dt>{L.released}</dt><dd>{date(item.publishedAt ?? null)}</dd></div>
            <div><dt>{L.size}</dt><dd><bdi dir="ltr">{bytes(item.asset.sizeBytes)}</bdi></dd></div>
            <div><dt>{L.file}</dt><dd dir="ltr" className="break">{item.asset.name}</dd></div>
          </>
        )}
        <div><dt>{L.architecture}</dt><dd>{text.architecture}</dd></div>
        <div><dt>{L.requirements}</dt><dd>{text.requirements}</dd></div>
      </dl>

      {item.available && item.asset ? (
        <>
          <div className="platform-card__actions">
            <a className="btn btn--primary" href={item.asset.downloadUrl} rel="noopener">
              <Download size={18} aria-hidden="true" /> {text.button}
            </a>
            {item.checksum && (
              <a className="link-quiet" href={item.checksum.downloadUrl} rel="noopener">{L.checksum}</a>
            )}
          </div>
          {item.alternatives && item.alternatives.length > 0 && (
            <p className="small muted">
              {L.otherFiles}:{' '}
              {item.alternatives.map((a, i) => (
                <span key={a.name}>{i > 0 && ', '}<a href={a.downloadUrl} rel="noopener" dir="ltr">{a.name}</a></span>
              ))}
            </p>
          )}
          <details className="notes-details">
            <summary>{L.notes}</summary>
            <ReleaseNotes markdown={item.notes ?? ''} empty={t.download.noNotes} />
          </details>
        </>
      ) : (
        <p className="muted small">{t.download.notAvailableForPlatform}</p>
      )}
    </article>
  );
}
