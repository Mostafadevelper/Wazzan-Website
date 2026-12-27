import type { ReleaseRepository } from '@/domain/repositories/ReleaseRepository';
import { splitReleases } from '@/domain/services/releaseSelection';
import type { ReleaseHistoryDto } from '../dto/ReleaseDto';
import { toReleaseDto } from './mappers';

/** All published releases, newest first, with stable releases separated from pre-releases. */
export class GetReleaseHistory {
  constructor(private readonly releases: ReleaseRepository) {}

  async execute(): Promise<ReleaseHistoryDto> {
    const { stable, prereleases } = splitReleases(await this.releases.listPublished());
    return { stable: stable.map(toReleaseDto), prereleases: prereleases.map(toReleaseDto) };
  }
}
