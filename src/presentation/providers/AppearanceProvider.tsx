import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_APPEARANCE, type Appearance } from '@/domain/value-objects/Preferences';
import { LOCKED_APPEARANCE, themeControlsEnabled } from '@/shared/constants/theme';
import { useServices } from './ServicesProvider';

type ResolvedTheme = 'light' | 'dark';

interface AppearanceValue {
  appearance: Appearance;
  /** What is actually shown: "system" resolves to the operating-system setting. */
  resolved: ResolvedTheme;
  setAppearance: (appearance: Appearance) => void;
}

const AppearanceContext = createContext<AppearanceValue | null>(null);
const DARK_QUERY = '(prefers-color-scheme: dark)';

const systemPrefersDark = (): boolean => typeof window !== 'undefined' && !!window.matchMedia?.(DARK_QUERY).matches;

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const { preferences } = useServices();
  const [appearance, setAppearanceState] = useState<Appearance>(() => (themeControlsEnabled() ? preferences.getAppearance() ?? DEFAULT_APPEARANCE : LOCKED_APPEARANCE));
  const [systemDark, setSystemDark] = useState<boolean>(systemPrefersDark);

  useEffect(() => {
    const query = window.matchMedia?.(DARK_QUERY);
    if (!query) return;
    const onChange = () => setSystemDark(query.matches);
    onChange();
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);

  const resolved: ResolvedTheme = appearance === 'system' ? (systemDark ? 'dark' : 'light') : appearance;

  useEffect(() => {
    document.documentElement.dataset.theme = resolved;
  }, [resolved]);

  const setAppearance = useCallback(
    (next: Appearance) => {
      setAppearanceState(next);
      preferences.setAppearance(next);
    },
    [preferences],
  );

  const value = useMemo(() => ({ appearance, resolved, setAppearance }), [appearance, resolved, setAppearance]);
  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance(): AppearanceValue {
  const value = useContext(AppearanceContext);
  if (!value) throw new Error('useAppearance must be used inside <AppearanceProvider>.');
  return value;
}
