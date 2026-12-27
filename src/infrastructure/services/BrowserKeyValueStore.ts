import type { KeyValueStore } from '@/application/interfaces/KeyValueStore';

/** Wraps a Web Storage object. Storage can be blocked (private mode), so every call is guarded. */
export class BrowserKeyValueStore implements KeyValueStore {
  constructor(private readonly storage: () => Storage | undefined) {}

  get(key: string): string | null {
    try {
      return this.storage()?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  set(key: string, value: string): void {
    try {
      this.storage()?.setItem(key, value);
    } catch {
      /* ignore */
    }
  }

  remove(key: string): void {
    try {
      this.storage()?.removeItem(key);
    } catch {
      /* ignore */
    }
  }
}
