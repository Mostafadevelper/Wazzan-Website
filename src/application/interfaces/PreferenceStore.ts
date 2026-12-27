import type { AccentId, Appearance, LanguageCode } from '@/domain/value-objects/Preferences';

/** Visitor preferences that survive page reloads. */
export interface PreferenceStore {
  getLanguage(): LanguageCode | null;
  setLanguage(language: LanguageCode): void;
  getAccent(): AccentId | null;
  setAccent(accent: AccentId): void;
  getAppearance(): Appearance | null;
  setAppearance(appearance: Appearance): void;
}
