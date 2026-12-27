import { Building2, Globe, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';
import { SectionHeader } from '../components/SectionHeader';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';
import { useServices } from '../providers/ServicesProvider';

export function SupportPage() {
  const { t, fill } = useI18n();
  const { config } = useServices();
  usePageMeta(t.pages.support.title, t.pages.support.description);
  const S = t.support;
  const hasContact = Boolean(config.supportEmail || config.supportPhone || config.supportWebsite);

  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={S.eyebrow} title={S.title} lead={S.lead} />
        <div className="support-grid">
          <article className="panel">
            <h2>{S.contactTitle}</h2>
            {hasContact ? (
              <ul className="contact-list" role="list">
                {config.supportEmail && <li><Mail size={18} aria-hidden="true" /><span>{S.email}</span><a href={`mailto:${config.supportEmail}`} dir="ltr">{config.supportEmail}</a></li>}
                {config.supportPhone && <li><Phone size={18} aria-hidden="true" /><span>{S.phone}</span><a href={`tel:${config.supportPhone.replace(/[^\d+]/g, '')}`} dir="ltr">{config.supportPhone}</a></li>}
                {config.supportWebsite && <li><Globe size={18} aria-hidden="true" /><span>{S.website}</span><a href={config.supportWebsite} rel="noopener" dir="ltr">{config.supportWebsite}</a></li>}
              </ul>
            ) : (
              <p className="muted">{S.notPublished}</p>
            )}
          </article>
          {config.companyName && (
            <article className="panel">
              <h2><Building2 size={18} aria-hidden="true" /> {S.companyTitle}</h2>
              <p>{fill(S.companyBody, { company: config.companyName })}</p>
            </article>
          )}
          <article className="panel">
            <h2>{S.beforeTitle}</h2>
            <ul className="bullets">{S.before.map((b) => <li key={b}>{b}</li>)}</ul>
          </article>
          <article className="panel">
            <h2>{S.linksTitle}</h2>
            <ul className="bullets">
              <li><Link to={ROUTES.docs}>{t.nav.docs}</Link></li>
              <li><Link to={ROUTES.releases}>{t.nav.releases}</Link></li>
              <li><Link to={ROUTES.download}>{t.nav.download}</Link></li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
