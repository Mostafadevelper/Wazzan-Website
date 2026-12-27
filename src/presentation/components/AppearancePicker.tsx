import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react';
import { APPEARANCES, type Appearance } from '@/domain/value-objects/Preferences';
import { useAppearance } from '../providers/AppearanceProvider';
import { useI18n } from '../providers/I18nProvider';

const ICONS: Record<Appearance, LucideIcon> = { light: Sun, dark: Moon, system: Monitor };

export function AppearancePicker() {
  const { appearance, setAppearance } = useAppearance();
  const { t } = useI18n();
  return (
    <div className="appearance-picker" role="group" aria-label={t.nav.appearance}>
      {APPEARANCES.map((id) => {
        const Icon = ICONS[id];
        return (
          <button key={id} type="button" aria-pressed={appearance === id} aria-label={t.nav.appearanceNames[id]} title={t.nav.appearanceNames[id]} onClick={() => setAppearance(id)}>
            <Icon size={16} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
