import type { KeyValueStore } from '@/application/interfaces/KeyValueStore';
import type { PreferenceStore } from '@/application/interfaces/PreferenceStore';
import { isAccent, isAppearance, isLanguage, type AccentId, type Appearance, type LanguageCode } from '@/domain/value-objects/Preferences';

export const LANGUAGE_KEY = 'wazzan.language';
export const ACCENT_KEY = 'wazzan.accent';
export const APPEARANCE_KEY = 'wazzan.appearance';

export class StoredPreferences implements PreferenceStore {
  constructor(private readonly store: KeyValueStore) {}

  getLanguage(): LanguageCode | null {
    const v = this.store.get(LANGUAGE_KEY);
    return isLanguage(v) ? v : null;
  }
  setLanguage(language: LanguageCode): void {
    this.store.set(LANGUAGE_KEY, language);
  }
  getAccent(): AccentId | null {
    const v = this.store.get(ACCENT_KEY);
    return isAccent(v) ? v : null;
  }
  setAccent(accent: AccentId): void {
    this.store.set(ACCENT_KEY, accent);
  }
  getAppearance(): Appearance | null {
    const v = this.store.get(APPEARANCE_KEY);
    return isAppearance(v) ? v : null;
  }
  setAppearance(appearance: Appearance): void {
    this.store.set(APPEARANCE_KEY, appearance);
  }
}
