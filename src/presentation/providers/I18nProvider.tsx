import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_LANGUAGE, type LanguageCode } from '@/domain/value-objects/Preferences';
import { formatBytes, formatDate } from '@/shared/utils/format';
import { ar } from '../i18n/ar';
import { en, type Dictionary } from '../i18n/en';
import { useServices } from './ServicesProvider';

const DICTIONARIES: Record<LanguageCode, Dictionary> = { en, ar };

export interface I18nValue {
  language: LanguageCode;
  dir: 'ltr' | 'rtl';
  t: Dictionary;
  setLanguage: (language: LanguageCode) => void;
  toggleLanguage: () => void;
  /** Replaces {name} placeholders. */
  fill: (template: string, values: Record<string, string | number>) => string;
  date: (iso: string | null) => string;
  bytes: (n: number) => string;
  locale: string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const { preferences } = useServices();
  const [language, setLanguageState] = useState<LanguageCode>(() => preferences.getLanguage() ?? DEFAULT_LANGUAGE);
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const setLanguage = useCallback(
    (next: LanguageCode) => {
      setLanguageState(next);
      preferences.setLanguage(next);
    },
    [preferences],
  );

  const value = useMemo<I18nValue>(() => {
    const locale = language === 'ar' ? 'ar-u-nu-latn' : 'en';
    return {
      language,
      dir,
      t: DICTIONARIES[language],
      setLanguage,
      toggleLanguage: () => setLanguage(language === 'en' ? 'ar' : 'en'),
      fill: (template, values) => template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m)),
      date: (iso) => formatDate(iso, locale),
      bytes: (n) => formatBytes(n, locale),
      locale,
    };
  }, [language, dir, setLanguage]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>.');
  return value;
}
