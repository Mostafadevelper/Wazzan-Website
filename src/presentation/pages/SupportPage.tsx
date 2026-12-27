import { Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';
import { SectionHeader } from '../components/SectionHeader';
import { SupportContactOptions } from '../components/SupportContactOptions';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';
import { useServices } from '../providers/ServicesProvider';

export function SupportPage() {
  const { t, fill, language } = useI18n();
  const { config } = useServices();
  usePageMeta(t.pages.support.title, t.pages.support.description);
  const S = t.support;
  const hasContact = Boolean(
    config.whatsapp || config.supportEmail || config.supportPhone || config.supportWebsite || (language === 'ar' ? config.supportHoursAr : config.supportHours),
  );

  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={S.eyebrow} title={S.title} lead={S.lead} />

        <section className="contact-section" aria-labelledby="contact-support-title">
          <h2 id="contact-support-title">{S.contactTitle}</h2>
          <p className="muted">{S.contactLead}</p>
          {hasContact ? <SupportContactOptions /> : <p className="empty">{S.notPublished}</p>}
        </section>

        <div className="support-grid">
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
              <li><Link to={ROUTES.privacy}>{t.footer.privacy}</Link></li>
              <li><Link to={ROUTES.terms}>{t.footer.terms}</Link></li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
