import { useI18n } from '../providers/I18nProvider';
import { useServices } from '../providers/ServicesProvider';
import { ExternalLink } from './ExternalLink';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Floating WhatsApp button, placed at the inline-end corner (bottom-right in English, bottom-left in Arabic). */
export function WhatsAppFloatingButton() {
  const { t } = useI18n();
  const { config } = useServices();
  if (!config.whatsapp) return null;
  return (
    <aside aria-label={t.contact.whatsapp.title}>
      <ExternalLink
        className="whatsapp-fab"
        href={config.whatsapp.url}
        aria-label={`${t.contact.whatsapp.label} (${t.common.opensInNewTab})`}
        title={t.contact.whatsapp.floating}
      >
        <WhatsAppIcon size={30} color="#fff" />
      </ExternalLink>
    </aside>
  );
}
