import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useI18n } from '../providers/I18nProvider';
import { ExternalLink } from './ExternalLink';

interface Props {
  icon: ReactNode;
  title: string;
  body: string;
  /** Text shown on the card, for example the number or address. */
  value?: string;
  /** Call to action text on link cards. */
  cta?: string;
  href?: string;
  external?: boolean;
  tone?: 'default' | 'whatsapp';
}

/** A professional contact card. The whole card is the link when `href` is given. */
export function ContactCard({ icon, title, body, value, cta, href, external, tone = 'default' }: Props) {
  const { t } = useI18n();
  const content = (
    <>
      <span className={`contact-card__icon ${tone === 'whatsapp' ? 'contact-card__icon--whatsapp' : ''}`} aria-hidden="true">{icon}</span>
      <span className="contact-card__text">
        <strong>{title}</strong>
        <span>{body}</span>
        {value && <bdi dir="ltr" className="contact-card__value">{value}</bdi>}
      </span>
      {cta && (
        <span className="contact-card__cta">
          {cta} <ArrowUpRight size={15} className="flip" aria-hidden="true" />
        </span>
      )}
      {external && <span className="sr-only"> ({t.common.opensInNewTab})</span>}
    </>
  );
  const className = `contact-card ${tone === 'whatsapp' ? 'contact-card--whatsapp' : ''}`;
  if (!href) return <div className={className}>{content}</div>;
  return external ? (
    <ExternalLink className={className} href={href}>{content}</ExternalLink>
  ) : (
    <a className={className} href={href}>{content}</a>
  );
}
