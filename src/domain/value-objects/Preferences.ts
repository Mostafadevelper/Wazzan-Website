export type LanguageCode = 'en' | 'ar';
export const LANGUAGES: readonly LanguageCode[] = ['en', 'ar'];
export const DEFAULT_LANGUAGE: LanguageCode = 'en';

/** The five accent themes of the Wazzan desktop application. */
export type AccentId = 'violet' | 'blue' | 'emerald' | 'orange' | 'rose';
export const ACCENTS: readonly AccentId[] = ['violet', 'blue', 'emerald', 'orange', 'rose'];
export const DEFAULT_ACCENT: AccentId = 'violet';

/** Light, Dark, or follow the operating system (as in the Wazzan application). */
export type Appearance = 'light' | 'dark' | 'system';
export const APPEARANCES: readonly Appearance[] = ['light', 'dark', 'system'];
export const DEFAULT_APPEARANCE: Appearance = 'system';

export const isLanguage = (v: unknown): v is LanguageCode => LANGUAGES.includes(v as LanguageCode);
export const isAccent = (v: unknown): v is AccentId => ACCENTS.includes(v as AccentId);
export const isAppearance = (v: unknown): v is Appearance => APPEARANCES.includes(v as Appearance);
