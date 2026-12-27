import type { LanguageCode } from '@/domain/value-objects/Preferences';

/** Genuine captures from the Wazzan application. Text lives in the i18n dictionaries under the same id. */
export interface ScreenshotAsset {
  id: 'dashboard-en' | 'dashboard-ar' | 'login-en' | 'login-ar';
  file: string;
  width: number;
  height: number;
  language: LanguageCode;
}

export const SCREENSHOTS: readonly ScreenshotAsset[] = [
  { id: 'dashboard-en', file: 'screenshots/dashboard-en.png', width: 1440, height: 900, language: 'en' },
  { id: 'dashboard-ar', file: 'screenshots/dashboard-ar.png', width: 1440, height: 900, language: 'ar' },
  { id: 'login-en', file: 'screenshots/login-en.jpg', width: 1440, height: 900, language: 'en' },
  { id: 'login-ar', file: 'screenshots/login-ar.jpg', width: 1440, height: 900, language: 'ar' },
];
