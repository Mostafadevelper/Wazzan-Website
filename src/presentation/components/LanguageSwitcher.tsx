import { Globe } from 'lucide-react';
import { useI18n } from '../providers/I18nProvider';

export function LanguageSwitcher() {
  const { t, toggleLanguage, language } = useI18n();
  return (
    <button type="button" className="lang-switch" onClick={toggleLanguage} aria-label={t.nav.switchToLabel} lang={language === 'en' ? 'ar' : 'en'}>
      <Globe size={16} aria-hidden="true" />
      <span>{t.nav.switchTo}</span>
    </button>
  );
}
