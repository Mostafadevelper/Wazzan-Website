import { createWhatsAppContact, type WhatsAppContact } from '@/domain/value-objects/WhatsAppContact';

export interface AppConfig {
  /** "owner/name" of the public releases repository. */
  releasesRepo: string;
  githubApiBaseUrl: string;
  releaseCacheTtlMs: number;
  companyName: string;
  supportEmail: string;
  supportPhone: string;
  supportWebsite: string;
  /** null when not configured: no WhatsApp contact is shown anywhere. */
  whatsapp: WhatsAppContact | null;
  /** Free text such as "Sun-Thu, 9:00-17:00"; empty means not shown. */
  supportHours: string;
  supportHoursAr: string;
}

export const DEFAULT_RELEASES_REPO = 'Mostafadevelper/Wazzan-Releases';
/** Official Wazzan WhatsApp support (public). Set VITE_SUPPORT_WHATSAPP to another number, or to an empty value to hide it. */
export const DEFAULT_WHATSAPP_NUMBER = '201015550404';
export const DEFAULT_WHATSAPP_DISPLAY = '01015550404';
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

type Env = Record<string, string | undefined>;

const clean = (v: string | undefined): string => (v ?? '').trim();

/** Builds validated configuration from Vite environment variables. */
export function loadConfig(env: Env): AppConfig {
  const repo = clean(env.VITE_RELEASES_REPO);
  const website = clean(env.VITE_SUPPORT_WEBSITE);
  const whatsappSetting = env.VITE_SUPPORT_WHATSAPP;
  const usingDefaultWhatsapp = whatsappSetting === undefined;
  const whatsapp = createWhatsAppContact(
    usingDefaultWhatsapp ? DEFAULT_WHATSAPP_NUMBER : whatsappSetting,
    usingDefaultWhatsapp ? DEFAULT_WHATSAPP_DISPLAY : clean(env.VITE_SUPPORT_WHATSAPP_DISPLAY),
  );
  const hours = clean(env.VITE_SUPPORT_HOURS);
  return {
    releasesRepo: REPO_PATTERN.test(repo) ? repo : DEFAULT_RELEASES_REPO,
    githubApiBaseUrl: 'https://api.github.com',
    releaseCacheTtlMs: 15 * 60 * 1000,
    /** Empty by default. When empty, no company name is shown anywhere. */
    companyName: clean(env.VITE_COMPANY_NAME),
    supportEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(env.VITE_SUPPORT_EMAIL)) ? clean(env.VITE_SUPPORT_EMAIL) : '',
    supportPhone: clean(env.VITE_SUPPORT_PHONE),
    supportWebsite: /^https:\/\//.test(website) ? website : '',
    whatsapp,
    supportHours: hours,
    supportHoursAr: clean(env.VITE_SUPPORT_HOURS_AR) || hours,
  };
}
