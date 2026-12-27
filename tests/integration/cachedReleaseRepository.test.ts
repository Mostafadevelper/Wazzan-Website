import type { Clock } from '@/application/interfaces/Clock';
import type { KeyValueStore } from '@/application/interfaces/KeyValueStore';
import { ReleaseSourceError, type ReleaseRepository } from '@/domain/repositories/ReleaseRepository';
import { CachedReleaseRepository } from '@/infrastructure/repositories/CachedReleaseRepository';
import { StoredPreferences } from '@/infrastructure/services/StoredPreferences';
import { asset, release } from '../helpers/builders';

class MemoryStore implements KeyValueStore {
  data = new Map<string, string>();
  get = (k: string) => this.data.get(k) ?? null;
  set = (k: string, v: string) => void this.data.set(k, v);
  remove = (k: string) => void this.data.delete(k);
}

function setup(ttl = 1000) {
  const store = new MemoryStore();
  let now = 1_000_000;
  const clock: Clock = { now: () => now };
  const inner = { listPublished: vi.fn<ReleaseRepository['listPublished']>(async () => [release('1.0.0', [asset('Wazzan-1.0.0-win-x64.zip')])]) };
  const repo = new CachedReleaseRepository(inner, store, clock, 'test', ttl);
  return { store, inner, repo, advance: (ms: number) => (now += ms) };
}

describe('CachedReleaseRepository', () => {
  it('serves a fresh cache without calling GitHub again', async () => {
    const { repo, inner, advance } = setup();
    await repo.listPublished();
    advance(500);
    const second = await repo.listPublished();
    expect(inner.listPublished).toHaveBeenCalledTimes(1);
    expect(second[0].version).toBe('1.0.0');
  });

  it('refreshes after the time-to-live', async () => {
    const { repo, inner, advance } = setup();
    await repo.listPublished();
    advance(1001);
    await repo.listPublished();
    expect(inner.listPublished).toHaveBeenCalledTimes(2);
  });

  it('shares one request between concurrent callers', async () => {
    const { repo, inner } = setup();
    await Promise.all([repo.listPublished(), repo.listPublished(), repo.listPublished()]);
    expect(inner.listPublished).toHaveBeenCalledTimes(1);
  });

  it('serves the last good copy when GitHub fails or rate-limits', async () => {
    const { repo, inner, advance } = setup();
    await repo.listPublished();
    advance(5000);
    inner.listPublished.mockRejectedValueOnce(new ReleaseSourceError('rate-limited', 'limit'));
    expect((await repo.listPublished())[0].version).toBe('1.0.0');
  });

  it('throws when GitHub fails and nothing is cached, and recovers on the next call', async () => {
    const { repo, inner } = setup();
    inner.listPublished.mockRejectedValueOnce(new ReleaseSourceError('network', 'down'));
    await expect(repo.listPublished()).rejects.toMatchObject({ kind: 'network' });
    expect(await repo.listPublished()).toHaveLength(1);
  });

  it('ignores corrupted cache content', async () => {
    const { repo, inner, store } = setup();
    store.set('wazzan.releases.v1.test', '{broken');
    await repo.listPublished();
    expect(inner.listPublished).toHaveBeenCalledTimes(1);
  });

  it('caches an empty list too, so a missing release does not cause repeated calls', async () => {
    const { repo, inner } = setup();
    inner.listPublished.mockResolvedValue([]);
    await repo.listPublished();
    await repo.listPublished();
    expect(inner.listPublished).toHaveBeenCalledTimes(1);
  });
});

describe('StoredPreferences', () => {
  it('round-trips valid values and rejects invalid ones', () => {
    const store = new MemoryStore();
    const prefs = new StoredPreferences(store);
    expect(prefs.getLanguage()).toBeNull();
    prefs.setLanguage('ar');
    prefs.setAccent('rose');
    expect(prefs.getLanguage()).toBe('ar');
    expect(prefs.getAccent()).toBe('rose');
    store.set('wazzan.language', 'fr');
    store.set('wazzan.accent', 'gold');
    expect(prefs.getLanguage()).toBeNull();
    expect(prefs.getAccent()).toBeNull();
  });
});
