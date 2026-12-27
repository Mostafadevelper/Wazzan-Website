import type { ReleaseRepository } from '@/domain/repositories/ReleaseRepository';
import { selectLatestForPlatform } from '@/domain/services/releaseSelection';
import { SUPPORTED_PLATFORMS } from '@/domain/value-objects/Platform';
import type { DownloadOverviewDto, PlatformDownloadDto } from '../dto/ReleaseDto';
import { toAssetDto } from './mappers';

/** Latest stable download per supported platform. Release candidates are never offered. */
export class GetDownloadOverview {
  constructor(private readonly releases: ReleaseRepository) {}

  async execute(): Promise<DownloadOverviewDto> {
    const all = await this.releases.listPublished();
    const platforms: PlatformDownloadDto[] = SUPPORTED_PLATFORMS.map((platform) => {
      const selection = selectLatestForPlatform(all, platform);
      if (!selection) return { platform, available: false };
      const { release, asset, checksum, alternatives } = selection;
      return {
        platform,
        available: true,
        version: release.version,
        title: release.title,
        publishedAt: release.publishedAt,
        notes: release.notes,
        releasePageUrl: release.pageUrl,
        asset: toAssetDto(asset),
        checksum: checksum ? toAssetDto(checksum) : undefined,
        alternatives: alternatives.map(toAssetDto),
      };
    });
    return { status: platforms.some((p) => p.available) ? 'available' : 'coming-soon', platforms };
  }
}
