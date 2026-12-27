import type { Release, ReleaseAsset } from '@/domain/entities/Release';
import { classifyAsset } from '@/domain/services/assetClassifier';

export const REPO = 'Mostafadevelper/Wazzan-Releases';

export function asset(name: string, sizeBytes = 1024 * 1024, repo = REPO): ReleaseAsset {
  const { platform, kind } = classifyAsset(name);
  return { name, sizeBytes, kind, platform, downloadUrl: `https://github.com/${repo}/releases/download/v/${name}` };
}

let nextId = 1;
export function release(version: string, assets: ReleaseAsset[] = [], extra: Partial<Release> = {}): Release {
  return {
    id: nextId++,
    tag: `v${version}`,
    version,
    title: `Wazzan ${version}`,
    notes: '- Something changed',
    publishedAt: '2026-03-01T10:00:00Z',
    isPrerelease: false,
    pageUrl: `https://github.com/${REPO}/releases/tag/v${version}`,
    assets,
    ...extra,
  };
}

export function ghAsset(name: string, size = 2048, repo = REPO, tag = 'v1.0.0') {
  return { id: 1, name, size, state: 'uploaded', browser_download_url: `https://github.com/${repo}/releases/download/${tag}/${name}` };
}

export function ghRelease(tag: string, assets: unknown[] = [], extra: Record<string, unknown> = {}) {
  return {
    id: nextId++,
    tag_name: tag,
    name: `Wazzan ${tag}`,
    body: 'Notes',
    draft: false,
    prerelease: false,
    published_at: '2026-03-01T10:00:00Z',
    html_url: `https://github.com/${REPO}/releases/tag/${tag}`,
    assets,
    ...extra,
  };
}

export function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  return new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' }, ...init });
}
