import type { Clock } from '@/application/interfaces/Clock';
import type { PreferenceStore } from '@/application/interfaces/PreferenceStore';
import { GetDownloadOverview } from '@/application/use-cases/GetDownloadOverview';
import { GetReleaseHistory } from '@/application/use-cases/GetReleaseHistory';
import type { ReleaseRepository } from '@/domain/repositories/ReleaseRepository';
import { GitHubReleaseRepository } from '@/infrastructure/github/GitHubReleaseRepository';
import { CachedReleaseRepository } from '@/infrastructure/repositories/CachedReleaseRepository';
import { BrowserKeyValueStore } from '@/infrastructure/services/BrowserKeyValueStore';
import { StoredPreferences } from '@/infrastructure/services/StoredPreferences';
import type { AppConfig } from './appConfig';

/** Everything the UI is allowed to depend on. Only abstractions and use cases are exposed. */
export interface Services {
  config: AppConfig;
  getDownloadOverview: Pick<GetDownloadOverview, 'execute'>;
  getReleaseHistory: Pick<GetReleaseHistory, 'execute'>;
  preferences: PreferenceStore;
}

/** Composition root: the only place where concrete implementations are chosen. */
export function createServices(config: AppConfig, overrides: { releases?: ReleaseRepository; preferences?: PreferenceStore } = {}): Services {
  const clock: Clock = { now: () => Date.now() };
  const local = new BrowserKeyValueStore(() => (typeof window === 'undefined' ? undefined : window.localStorage));

  const releases =
    overrides.releases ??
    new CachedReleaseRepository(
      new GitHubReleaseRepository({ repo: config.releasesRepo, apiBaseUrl: config.githubApiBaseUrl }),
      local,
      clock,
      config.releasesRepo.toLowerCase(),
      config.releaseCacheTtlMs,
    );

  return {
    config,
    getDownloadOverview: new GetDownloadOverview(releases),
    getReleaseHistory: new GetReleaseHistory(releases),
    preferences: overrides.preferences ?? new StoredPreferences(local),
  };
}
