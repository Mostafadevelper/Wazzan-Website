/** WhatsApp "click to chat" contact. The number is kept as international digits, without +, spaces or leading zeros. */
export interface WhatsAppContact {
  /** International digits, e.g. "201015550404". */
  readonly number: string;
  /** Text shown to people, e.g. "01015550404". */
  readonly display: string;
  /** Direct chat link, e.g. "https://wa.me/201015550404". */
  readonly url: string;
}

/**
 * Accepts an international number written as "201015550404", "+20 101 555 0404" or "00201015550404".
 * Local numbers that start with a single 0 are rejected on purpose: without the country code the link would
 * open a chat with the wrong person. Returns null when the value is not usable.
 */
export function normalizeWhatsAppNumber(input: string | undefined | null): string | null {
  if (!input) return null;
  const compact = input.trim().replace(/[\s().-]/g, '');
  if (!/^(\+|00)?[1-9]\d{7,14}$/.test(compact)) return null;
  return compact.replace(/^(\+|00)/, '');
}

export const whatsAppUrl = (digits: string): string => `https://wa.me/${digits}`;

export function createWhatsAppContact(number: string | undefined | null, display?: string | null): WhatsAppContact | null {
  const digits = normalizeWhatsAppNumber(number);
  if (!digits) return null;
  return { number: digits, display: display?.trim() || `+${digits}`, url: whatsAppUrl(digits) };
}
