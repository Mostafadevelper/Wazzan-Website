import { Check } from 'lucide-react';
import { ACCENTS } from '@/domain/value-objects/Preferences';
import { useAccent } from '../providers/AccentProvider';
import { useI18n } from '../providers/I18nProvider';

export function AccentPicker() {
  const { accent, setAccent } = useAccent();
  const { t } = useI18n();
  return (
    <div className="accent-picker" role="group" aria-label={t.nav.accent}>
      {ACCENTS.map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={accent === id}
          aria-label={t.nav.accentNames[id]}
          title={t.nav.accentNames[id]}
          className="swatch"
          data-swatch={id}
          onClick={() => setAccent(id)}
        >
          {accent === id && <Check size={12} strokeWidth={3} aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}
