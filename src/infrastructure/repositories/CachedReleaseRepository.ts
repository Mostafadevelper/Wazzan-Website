import type { Clock } from '@/application/interfaces/Clock';
import type { KeyValueStore } from '@/application/interfaces/KeyValueStore';
import type { Release } from '@/domain/entities/Release';
import type { ReleaseRepository } from '@/domain/repositories/ReleaseRepository';

interface CacheEntry {
  fetchedAt: number;
  releases: Release[];
}

const CACHE_VERSION = 1;

/**
 * Decorator that limits GitHub API calls:
 *  - serves a fresh cached copy without any request (default 15 minutes),
 *  - shares one in-flight request between callers (Download and Releases pages),
 *  - falls back to the last good copy when GitHub fails or rate-limits.
 */
export class CachedReleaseRepository implements ReleaseRepository {
  private inFlight: Promise<Release[]> | null = null;
  private readonly key: string;

  constructor(
    private readonly inner: ReleaseRepository,
    private readonly store: KeyValueStore,
    private readonly clock: Clock,
    cacheKeySuffix: string,
    private readonly ttlMs = 15 * 60 * 1000,
  ) {
    this.key = `wazzan.releases.v${CACHE_VERSION}.${cacheKeySuffix}`;
  }

  async listPublished(): Promise<Release[]> {
    const cached = this.read();
    if (cached && this.clock.now() - cached.fetchedAt < this.ttlMs) return cached.releases;

    this.inFlight ??= this.refresh(cached).finally(() => {
      this.inFlight = null;
    });
    return this.inFlight;
  }

  private async refresh(stale: CacheEntry | null): Promise<Release[]> {
    try {
      const releases = await this.inner.listPublished();
      this.write({ fetchedAt: this.clock.now(), releases });
      return releases;
    } catch (error) {
      if (stale) return stale.releases;
      throw error;
    }
  }

  private read(): CacheEntry | null {
    try {
      const raw = this.store.get(this.key);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as CacheEntry;
      return typeof parsed.fetchedAt === 'number' && Array.isArray(parsed.releases) ? parsed : null;
    } catch {
      return null;
    }
  }

  private write(entry: CacheEntry): void {
    try {
      this.store.set(this.key, JSON.stringify(entry));
    } catch {
      /* storage full or unavailable: caching is optional */
    }
  }
}
