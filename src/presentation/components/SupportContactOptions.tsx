import { Clock, Globe, Mail, Phone } from 'lucide-react';
import { useI18n } from '../providers/I18nProvider';
import { useServices } from '../providers/ServicesProvider';
import { ContactCard } from './ContactCard';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * All configured support channels as cards. Channels that are not configured are not rendered at all:
 * there are no empty fields or placeholders. Renders nothing when no channel is configured.
 */
export function SupportContactOptions({ showWhatsAppNumber = true }: { showWhatsAppNumber?: boolean }) {
  const { t, language } = useI18n();
  const { config } = useServices();
  const wa = config.whatsapp;
  const hours = language === 'ar' ? config.supportHoursAr : config.supportHours;

  const cards = [
    wa && (
      <ContactCard
        key="whatsapp"
        tone="whatsapp"
        icon={<WhatsAppIcon size={30} />}
        title={t.contact.whatsapp.title}
        body={t.contact.whatsapp.body}
        value={showWhatsAppNumber ? wa.display : undefined}
        cta={t.contact.whatsapp.cta}
        href={wa.url}
        external
      />
    ),
    config.supportEmail && (
      <ContactCard key="email" icon={<Mail size={22} />} title={t.support.email} body={t.contact.emailBody} value={config.supportEmail} href={`mailto:${config.supportEmail}`} />
    ),
    config.supportPhone && (
      <ContactCard key="phone" icon={<Phone size={22} />} title={t.support.phone} body={t.contact.phoneBody} value={config.supportPhone} href={`tel:${config.supportPhone.replace(/[^\d+]/g, '')}`} />
    ),
    config.supportWebsite && (
      <ContactCard key="website" icon={<Globe size={22} />} title={t.support.website} body={t.contact.websiteBody} value={config.supportWebsite.replace(/^https:\/\//, '')} href={config.supportWebsite} external />
    ),
    hours && <ContactCard key="hours" icon={<Clock size={22} />} title={t.support.hoursTitle} body={hours} />,
  ].filter(Boolean);

  if (cards.length === 0) return null;
  return <div className="contact-cards">{cards}</div>;
}
