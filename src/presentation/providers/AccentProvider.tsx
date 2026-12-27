import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_ACCENT, type AccentId } from '@/domain/value-objects/Preferences';
import { LOCKED_ACCENT, themeControlsEnabled } from '@/shared/constants/theme';
import { useServices } from './ServicesProvider';

interface AccentValue {
  accent: AccentId;
  setAccent: (accent: AccentId) => void;
}

const AccentContext = createContext<AccentValue | null>(null);

export function AccentProvider({ children }: { children: ReactNode }) {
  const { preferences } = useServices();
  const [accent, setAccentState] = useState<AccentId>(() => (themeControlsEnabled() ? preferences.getAccent() ?? DEFAULT_ACCENT : LOCKED_ACCENT));

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  const setAccent = useCallback(
    (next: AccentId) => {
      setAccentState(next);
      preferences.setAccent(next);
    },
    [preferences],
  );

  const value = useMemo(() => ({ accent, setAccent }), [accent, setAccent]);
  return <AccentContext.Provider value={value}>{children}</AccentContext.Provider>;
}

export function useAccent(): AccentValue {
  const value = useContext(AccentContext);
  if (!value) throw new Error('useAccent must be used inside <AccentProvider>.');
  return value;
}
