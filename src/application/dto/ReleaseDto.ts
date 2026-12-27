import type { AssetKind } from '@/domain/entities/Release';
import type { PlatformId } from '@/domain/value-objects/Platform';

export interface AssetDto {
  name: string;
  sizeBytes: number;
  downloadUrl: string;
  kind: AssetKind;
  platform: PlatformId | null;
}

export interface ReleaseDto {
  id: number;
  version: string;
  title: string;
  notes: string;
  publishedAt: string | null;
  pageUrl: string;
  isPrerelease: boolean;
  /** Platforms that have a downloadable asset in this release. */
  platforms: PlatformId[];
  /** Downloadable assets and their checksums. Other files are omitted. */
  assets: AssetDto[];
}

export interface PlatformDownloadDto {
  platform: PlatformId;
  available: boolean;
  version?: string;
  title?: string;
  publishedAt?: string | null;
  notes?: string;
  releasePageUrl?: string;
  asset?: AssetDto;
  checksum?: AssetDto;
  alternatives?: AssetDto[];
}

export interface DownloadOverviewDto {
  /** "coming-soon" until a stable release with at least one supported asset exists. */
  status: 'available' | 'coming-soon';
  platforms: PlatformDownloadDto[];
}

export interface ReleaseHistoryDto {
  stable: ReleaseDto[];
  prereleases: ReleaseDto[];
}
