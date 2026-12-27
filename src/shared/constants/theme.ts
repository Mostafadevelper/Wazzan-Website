import { DEFAULT_ACCENT, type AccentId, type Appearance } from '@/domain/value-objects/Preferences';

/**
 * Theme controls (light / dark / system and the five accent colors) are built and tested but currently hidden.
 *
 * While VITE_THEME_CONTROLS_ENABLED is not "true":
 *  - the navbar shows neither the appearance toggle nor the accent selector,
 *  - the whole site uses the official Wazzan violet (#5B21B6) in the Light appearance,
 *  - saved visitor preferences (including older ones from earlier visits) are ignored, not deleted.
 *
 * To bring the controls back, set VITE_THEME_CONTROLS_ENABLED=true and rebuild. Nothing else needs to change:
 * the providers, tokens, pickers and preference storage are all still in place.
 */
export const themeControlsEnabled = (): boolean => import.meta.env.VITE_THEME_CONTROLS_ENABLED === 'true';

/** Values used while the controls are hidden. */
export const LOCKED_ACCENT: AccentId = DEFAULT_ACCENT; // violet, #5B21B6
export const LOCKED_APPEARANCE: Appearance = 'light';
