import { isDownloadable, type Release, type ReleaseAsset } from '@/domain/entities/Release';
import { isStableRelease } from '@/domain/services/releaseSelection';
import type { PlatformId } from '@/domain/value-objects/Platform';
import type { AssetDto, ReleaseDto } from '../dto/ReleaseDto';

export const toAssetDto = (a: ReleaseAsset): AssetDto => ({
  name: a.name,
  sizeBytes: a.sizeBytes,
  downloadUrl: a.downloadUrl,
  kind: a.kind,
  platform: a.platform,
});

export function toReleaseDto(r: Release): ReleaseDto {
  const shown = r.assets.filter((a) => isDownloadable(a) || (a.kind === 'checksum' && a.platform !== null));
  const platforms = [...new Set(r.assets.filter(isDownloadable).map((a) => a.platform as PlatformId))];
  return {
    id: r.id,
    version: r.version,
    title: r.title,
    notes: r.notes,
    publishedAt: r.publishedAt,
    pageUrl: r.pageUrl,
    isPrerelease: !isStableRelease(r),
    platforms,
    assets: shown.map(toAssetDto),
  };
}
