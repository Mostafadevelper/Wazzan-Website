import type { PlatformId } from '../value-objects/Platform';

/** What an asset is for. Only installers and archives are offered as downloads. */
export type AssetKind = 'installer' | 'archive' | 'checksum' | 'other';

export interface ReleaseAsset {
  readonly name: string;
  readonly sizeBytes: number;
  /** Browser-accessible URL taken from the release feed, never constructed by hand. */
  readonly downloadUrl: string;
  readonly kind: AssetKind;
  /** null when the asset does not belong to a supported platform. */
  readonly platform: PlatformId | null;
}

export interface Release {
  readonly id: number;
  readonly tag: string;
  /** Tag without the leading "v". */
  readonly version: string;
  readonly title: string;
  readonly notes: string;
  /** ISO 8601, or null when GitHub has no publication date. */
  readonly publishedAt: string | null;
  /** Flag set on GitHub. */
  readonly isPrerelease: boolean;
  readonly pageUrl: string;
  readonly assets: readonly ReleaseAsset[];
}

export const isDownloadable = (asset: ReleaseAsset): boolean =>
  asset.platform !== null && (asset.kind === 'installer' || asset.kind === 'archive');
