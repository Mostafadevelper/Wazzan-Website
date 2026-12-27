import type { Release } from '@/domain/entities/Release';
import { ReleaseSourceError, type ReleaseRepository } from '@/domain/repositories/ReleaseRepository';
import { mapRelease } from './GitHubReleaseMapper';
import type { GitHubReleaseJson } from './GitHubReleaseTypes';

export interface GitHubReleaseRepositoryOptions {
  /** "owner/name" of the public releases repository. */
  repo: string;
  apiBaseUrl?: string;
  fetchFn?: typeof fetch;
}

/** Reads public releases from the GitHub REST API. No credentials are ever sent. */
export class GitHubReleaseRepository implements ReleaseRepository {
  private readonly repo: string;
  private readonly apiBaseUrl: string;
  private readonly fetchFn: typeof fetch;

  constructor(options: GitHubReleaseRepositoryOptions) {
    this.repo = options.repo;
    this.apiBaseUrl = options.apiBaseUrl ?? 'https://api.github.com';
    this.fetchFn = options.fetchFn ?? ((...args) => fetch(...args));
  }

  async listPublished(): Promise<Release[]> {
    const url = `${this.apiBaseUrl}/repos/${this.repo}/releases?per_page=100`;
    let response: Response;
    try {
      response = await this.fetchFn(url, { headers: { Accept: 'application/vnd.github+json' } });
    } catch {
      throw new ReleaseSourceError('network', 'Could not reach GitHub.');
    }

    // A repository that does not exist yet (or has no public releases) means: nothing published.
    if (response.status === 404) return [];

    if (response.status === 429 || (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0')) {
      const reset = Number(response.headers.get('x-ratelimit-reset'));
      throw new ReleaseSourceError('rate-limited', 'GitHub rate limit reached.', reset > 0 ? reset * 1000 : undefined);
    }
    if (!response.ok) {
      throw new ReleaseSourceError('unavailable', `GitHub answered with status ${response.status}.`);
    }

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new ReleaseSourceError('invalid-response', 'GitHub returned an unreadable response.');
    }
    if (!Array.isArray(body)) throw new ReleaseSourceError('invalid-response', 'Unexpected release list format.');

    return (body as GitHubReleaseJson[])
      .map((json) => mapRelease(json, this.repo))
      .filter((r): r is Release => r !== null);
  }
}
