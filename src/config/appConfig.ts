export interface AppConfig {
  /** "owner/name" of the public releases repository. */
  releasesRepo: string;
  githubApiBaseUrl: string;
  releaseCacheTtlMs: number;
  companyName: string;
  supportEmail: string;
  supportPhone: string;
  supportWebsite: string;
}

export const DEFAULT_RELEASES_REPO = 'Mostafadevelper/Wazzan-Releases';
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

type Env = Record<string, string | undefined>;

const clean = (v: string | undefined): string => (v ?? '').trim();

/** Builds validated configuration from Vite environment variables. */
export function loadConfig(env: Env): AppConfig {
  const repo = clean(env.VITE_RELEASES_REPO);
  const website = clean(env.VITE_SUPPORT_WEBSITE);
  return {
    releasesRepo: REPO_PATTERN.test(repo) ? repo : DEFAULT_RELEASES_REPO,
    githubApiBaseUrl: 'https://api.github.com',
    releaseCacheTtlMs: 15 * 60 * 1000,
    /** Empty by default. When empty, no company name is shown anywhere. */
    companyName: clean(env.VITE_COMPANY_NAME),
    supportEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(env.VITE_SUPPORT_EMAIL)) ? clean(env.VITE_SUPPORT_EMAIL) : '',
    supportPhone: clean(env.VITE_SUPPORT_PHONE),
    supportWebsite: /^https:\/\//.test(website) ? website : '',
  };
}
