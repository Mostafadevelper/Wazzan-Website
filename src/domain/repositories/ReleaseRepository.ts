import type { Release } from '../entities/Release';

export type ReleaseSourceErrorKind = 'rate-limited' | 'network' | 'unavailable' | 'invalid-response';

export class ReleaseSourceError extends Error {
  constructor(
    readonly kind: ReleaseSourceErrorKind,
    message: string,
    /** Epoch milliseconds at which a rate limit resets, when known. */
    readonly retryAt?: number,
  ) {
    super(message);
    this.name = 'ReleaseSourceError';
  }
}

/** Source of published releases. Drafts are never returned. */
export interface ReleaseRepository {
  listPublished(): Promise<Release[]>;
}
