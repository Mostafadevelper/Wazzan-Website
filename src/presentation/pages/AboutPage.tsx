import { Lock, Scale, WifiOff, type LucideIcon } from 'lucide-react';
import { ContactCard } from '../components/ContactCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SectionHeader } from '../components/SectionHeader';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';
import { useServices } from '../providers/ServicesProvider';

const ICONS: LucideIcon[] = [Scale, WifiOff, Lock];

export function AboutPage() {
  const { t, fill } = useI18n();
  const { config } = useServices();
  usePageMeta(t.pages.about.title, t.pages.about.description);
  const A = t.about;
  return (
    <section className="section page-top">
      <div className="container">
        <SectionHeader as="h1" eyebrow={A.eyebrow} title={A.title} lead={A.lead} />
        <div className="about-grid">
          {A.values.map((v, i) => {
            const Icon = ICONS[i] ?? Scale;
            return (
              <article key={v.title} className="feature-card">
                <span className="feature-card__icon" aria-hidden="true"><Icon size={22} /></span>
                <h2 className="h3">{v.title}</h2>
                <p>{v.body}</p>
              </article>
            );
          })}
        </div>
        <div className="panel panel--wide">
          <h2>{A.forTitle}</h2>
          <p>{A.forBody}</p>
          {config.companyName && <p className="muted">{fill(A.companyBody, { company: config.companyName })}</p>}
        </div>
        {config.whatsapp && (
          <section className="contact-section" aria-labelledby="about-contact-title">
            <h2 id="about-contact-title">{t.contact.aboutTitle}</h2>
            <div className="contact-cards">
              <ContactCard
                tone="whatsapp"
                icon={<WhatsAppIcon size={30} />}
                title={t.contact.whatsapp.title}
                body={t.contact.aboutBody}
                cta={t.contact.whatsapp.cta}
                href={config.whatsapp.url}
                external
              />
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
