import type { Release, ReleaseAsset } from '@/domain/entities/Release';
import { classifyAsset } from '@/domain/services/assetClassifier';
import { versionFromTag } from '@/domain/services/releaseSelection';
import type { GitHubAssetJson, GitHubReleaseJson } from './GitHubReleaseTypes';

const isString = (v: unknown): v is string => typeof v === 'string' && v.length > 0;

/**
 * Maps one GitHub release to the domain model. Returns null for drafts and malformed entries.
 * An asset is kept only if its URL is an https GitHub download URL inside the configured repository,
 * so the site can never link to a file outside the official releases repository.
 */
export function mapRelease(json: GitHubReleaseJson, repo: string): Release | null {
  if (json.draft === true) return null;
  if (typeof json.id !== 'number' || !isString(json.tag_name)) return null;

  const downloadPrefix = `https://github.com/${repo}/releases/download/`.toLowerCase();
  const rawAssets = Array.isArray(json.assets) ? (json.assets as GitHubAssetJson[]) : [];

  const assets: ReleaseAsset[] = [];
  for (const a of rawAssets) {
    if (!a || !isString(a.name) || !isString(a.browser_download_url)) continue;
    if (a.state !== undefined && a.state !== 'uploaded') continue;
    if (!a.browser_download_url.toLowerCase().startsWith(downloadPrefix)) continue;
    const size = typeof a.size === 'number' && a.size >= 0 ? a.size : 0;
    const { platform, kind } = classifyAsset(a.name);
    assets.push({ name: a.name, sizeBytes: size, downloadUrl: a.browser_download_url, kind, platform });
  }

  const version = versionFromTag(json.tag_name);
  return {
    id: json.id,
    tag: json.tag_name,
    version,
    title: isString(json.name) ? json.name : `Wazzan ${version}`,
    notes: typeof json.body === 'string' ? json.body : '',
    publishedAt: isString(json.published_at) ? json.published_at : null,
    isPrerelease: json.prerelease === true,
    pageUrl: isString(json.html_url) && json.html_url.startsWith('https://github.com/') ? json.html_url : `https://github.com/${repo}/releases/tag/${encodeURIComponent(json.tag_name)}`,
    assets,
  };
}
