import { isDownloadable, type Release, type ReleaseAsset } from '../entities/Release';
import type { PlatformId } from '../value-objects/Platform';

/** "v1.2.3-rc.1" -> "1.2.3-rc.1" */
export const versionFromTag = (tag: string): string => tag.trim().replace(/^v(?=\d)/i, '');

interface ParsedVersion {
  core: number[];
  pre: string[];
}

function parseVersion(version: string): ParsedVersion | null {
  const m = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+.*)?$/.exec(version);
  if (!m) return null;
  return { core: [Number(m[1]), Number(m[2]), Number(m[3])], pre: m[4] ? m[4].split('.') : [] };
}

/** True when the version carries a pre-release suffix such as -rc.2, -beta.1 or -staging.3. */
export const hasPrereleaseSuffix = (version: string): boolean => {
  const p = parseVersion(version);
  return p ? p.pre.length > 0 : /-/.test(version);
};

/**
 * A release is stable only when GitHub does not flag it as a pre-release AND its version
 * has no pre-release suffix. The second check protects visitors from a release candidate
 * that was published without ticking "pre-release".
 */
export const isStableRelease = (r: Release): boolean => !r.isPrerelease && !hasPrereleaseSuffix(r.version);

/** Semantic-version comparison. Unparseable versions sort lowest. */
export function compareVersions(a: string, b: string): number {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  if (!pa || !pb) return pa ? 1 : pb ? -1 : 0;
  for (let i = 0; i < 3; i++) {
    if (pa.core[i] !== pb.core[i]) return pa.core[i] - pb.core[i];
  }
  if (!pa.pre.length || !pb.pre.length) return pb.pre.length - pa.pre.length; // no suffix ranks higher
  for (let i = 0; i < Math.max(pa.pre.length, pb.pre.length); i++) {
    const x = pa.pre[i];
    const y = pb.pre[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    const nx = /^\d+$/.test(x);
    const ny = /^\d+$/.test(y);
    if (nx && ny && Number(x) !== Number(y)) return Number(x) - Number(y);
    if (nx !== ny) return nx ? -1 : 1;
    if (!nx && x !== y) return x < y ? -1 : 1;
  }
  return 0;
}

/** Newest first: by version, then by publication date. */
export function sortNewestFirst(releases: readonly Release[]): Release[] {
  return [...releases].sort((a, b) => {
    const byVersion = compareVersions(b.version, a.version);
    if (byVersion !== 0) return byVersion;
    return (Date.parse(b.publishedAt ?? '') || 0) - (Date.parse(a.publishedAt ?? '') || 0);
  });
}

export interface SplitReleases {
  readonly stable: Release[];
  readonly prereleases: Release[];
}

export function splitReleases(releases: readonly Release[]): SplitReleases {
  const sorted = sortNewestFirst(releases);
  return {
    stable: sorted.filter(isStableRelease),
    prereleases: sorted.filter((r) => !isStableRelease(r)),
  };
}

const KIND_RANK: Record<string, number> = { installer: 0, archive: 1 };

export interface PlatformSelection {
  readonly release: Release;
  readonly asset: ReleaseAsset;
  /** Checksum file that describes `asset`, if the release has one. */
  readonly checksum: ReleaseAsset | null;
  /** Other downloadable assets for the same platform. */
  readonly alternatives: readonly ReleaseAsset[];
}

/** Newest stable release that has a downloadable asset for the platform. */
export function selectLatestForPlatform(releases: readonly Release[], platform: PlatformId): PlatformSelection | null {
  for (const release of splitReleases(releases).stable) {
    const candidates = release.assets
      .filter((a) => a.platform === platform && isDownloadable(a))
      .sort((a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind]);
    if (candidates.length === 0) continue;
    const [asset, ...alternatives] = candidates;
    const checksum =
      release.assets.find((a) => a.kind === 'checksum' && a.name.toLowerCase().startsWith(asset.name.toLowerCase())) ?? null;
    return { release, asset, checksum, alternatives };
  }
  return null;
}
