/** Installs a controllable window.matchMedia for prefers-color-scheme tests. */
export function mockColorScheme(initialDark: boolean) {
  let dark = initialDark;
  const listeners = new Set<() => void>();
  window.matchMedia = ((query: string) => ({
    get matches() { return query.includes('dark') ? dark : false; },
    media: query,
    addEventListener: (_: string, cb: () => void) => listeners.add(cb),
    removeEventListener: (_: string, cb: () => void) => listeners.delete(cb),
    addListener: () => {}, removeListener: () => {}, onchange: null, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  return { setDark(v: boolean) { dark = v; listeners.forEach((cb) => cb()); } };
}
