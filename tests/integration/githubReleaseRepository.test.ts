import { ReleaseSourceError } from '@/domain/repositories/ReleaseRepository';
import { GitHubReleaseRepository } from '@/infrastructure/github/GitHubReleaseRepository';
import { mapRelease } from '@/infrastructure/github/GitHubReleaseMapper';
import { GetDownloadOverview } from '@/application/use-cases/GetDownloadOverview';
import { REPO, ghAsset, ghRelease, jsonResponse } from '../helpers/builders';

const repoWith = (fetchFn: typeof fetch) => new GitHubReleaseRepository({ repo: REPO, fetchFn });
const respond = (res: Response) => vi.fn<typeof fetch>(async () => res);

describe('GitHubReleaseRepository', () => {
  it('requests the releases of the configured repository', async () => {
    const fetchFn = respond(jsonResponse([]));
    await repoWith(fetchFn).listPublished();
    expect(fetchFn.mock.calls[0][0]).toBe(`https://api.github.com/repos/${REPO}/releases?per_page=100`);
  });

  it('sends no credentials', async () => {
    const fetchFn = respond(jsonResponse([]));
    await repoWith(fetchFn).listPublished();
    const headers = (fetchFn.mock.calls[0][1] as RequestInit).headers as Record<string, string>;
    expect(Object.keys(headers).map((h) => h.toLowerCase())).not.toContain('authorization');
  });

  it('maps releases, assets, sizes and classification', async () => {
    const payload = [
      ghRelease('v1.0.0', [ghAsset('Wazzan-1.0.0-win-x64.zip', 4096), ghAsset('Wazzan-1.0.0-osx-arm64.zip', 8192)]),
    ];
    const [release] = await repoWith(respond(jsonResponse(payload))).listPublished();
    expect(release.version).toBe('1.0.0');
    expect(release.assets).toMatchObject([
      { name: 'Wazzan-1.0.0-win-x64.zip', sizeBytes: 4096, platform: 'windows-x64', kind: 'archive' },
      { name: 'Wazzan-1.0.0-osx-arm64.zip', sizeBytes: 8192, platform: 'macos-arm64', kind: 'archive' },
    ]);
  });

  it('returns an empty list for an empty release list', async () => {
    expect(await repoWith(respond(jsonResponse([]))).listPublished()).toEqual([]);
  });

  it('treats a missing repository (404) as nothing published yet', async () => {
    expect(await repoWith(respond(jsonResponse({ message: 'Not Found' }, { status: 404 }))).listPublished()).toEqual([]);
  });

  it('drops draft releases', async () => {
    const payload = [ghRelease('v1.0.0', [], { draft: true }), ghRelease('v0.9.0')];
    const list = await repoWith(respond(jsonResponse(payload))).listPublished();
    expect(list.map((r) => r.version)).toEqual(['0.9.0']);
  });

  it('reports a rate limit with its reset time', async () => {
    const res = jsonResponse({ message: 'rate limit' }, { status: 403, headers: { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1800000000' } });
    await expect(repoWith(respond(res)).listPublished()).rejects.toMatchObject({ kind: 'rate-limited', retryAt: 1_800_000_000_000 });
  });

  it('reports HTTP 429 as a rate limit', async () => {
    await expect(repoWith(respond(jsonResponse({}, { status: 429 }))).listPublished()).rejects.toMatchObject({ kind: 'rate-limited' });
  });

  it('does not mistake an ordinary 403 for a rate limit', async () => {
    await expect(repoWith(respond(jsonResponse({}, { status: 403 }))).listPublished()).rejects.toMatchObject({ kind: 'unavailable' });
  });

  it('reports server errors, network failures and malformed bodies', async () => {
    await expect(repoWith(respond(jsonResponse({}, { status: 500 }))).listPublished()).rejects.toMatchObject({ kind: 'unavailable' });
    await expect(repoWith(vi.fn(async () => { throw new TypeError('offline'); })).listPublished()).rejects.toMatchObject({ kind: 'network' });
    await expect(repoWith(respond(new Response('<html>', { status: 200 }))).listPublished()).rejects.toMatchObject({ kind: 'invalid-response' });
    await expect(repoWith(respond(jsonResponse({ not: 'a list' }))).listPublished()).rejects.toBeInstanceOf(ReleaseSourceError);
  });

  it('drives the download overview end to end, with correct download links', async () => {
    const payload = [
      ghRelease('v1.0.0', [ghAsset('Wazzan-Setup-1.0.0-win-x64.exe', 100, REPO, 'v1.0.0'), ghAsset('Wazzan-1.0.0-osx-arm64.zip', 200, REPO, 'v1.0.0')]),
      ghRelease('v1.1.0-rc.1', [ghAsset('Wazzan-1.1.0-rc.1-win-x64.zip', 300, REPO, 'v1.1.0-rc.1')], { prerelease: true }),
    ];
    const overview = await new GetDownloadOverview(repoWith(respond(jsonResponse(payload)))).execute();
    expect(overview.status).toBe('available');
    expect(overview.platforms[0].asset?.downloadUrl).toBe(`https://github.com/${REPO}/releases/download/v1.0.0/Wazzan-Setup-1.0.0-win-x64.exe`);
    expect(overview.platforms[1].asset?.downloadUrl).toBe(`https://github.com/${REPO}/releases/download/v1.0.0/Wazzan-1.0.0-osx-arm64.zip`);
  });
});

describe('mapRelease safety', () => {
  it('drops assets whose URL is outside the releases repository', () => {
    const r = mapRelease(
      ghRelease('v1.0.0', [
        ghAsset('Wazzan-1.0.0-win-x64.zip'),
        { name: 'Wazzan-evil-win-x64.zip', size: 1, state: 'uploaded', browser_download_url: 'https://evil.example/Wazzan-evil-win-x64.zip' },
        ghAsset('Wazzan-other-win-x64.zip', 1, 'someone/else'),
        { name: 'http.zip', size: 1, browser_download_url: `http://github.com/${REPO}/releases/download/v1/http.zip` },
      ]),
      REPO,
    );
    expect(r?.assets.map((a) => a.name)).toEqual(['Wazzan-1.0.0-win-x64.zip']);
  });

  it('skips assets that are not fully uploaded and malformed entries', () => {
    const r = mapRelease(
      ghRelease('v1.0.0', [{ ...ghAsset('a-win-x64.zip'), state: 'open' }, null, { name: 5 }]),
      REPO,
    );
    expect(r?.assets).toEqual([]);
    expect(mapRelease({ id: 'x', tag_name: 'v1' }, REPO)).toBeNull();
    expect(mapRelease(ghRelease('v1.0.0', [], { draft: true }), REPO)).toBeNull();
  });

  it('falls back to a safe page URL and default title', () => {
    const r = mapRelease(ghRelease('v1.0.0', [], { html_url: 'javascript:alert(1)', name: null }), REPO);
    expect(r?.pageUrl).toBe(`https://github.com/${REPO}/releases/tag/v1.0.0`);
    expect(r?.title).toBe('Wazzan 1.0.0');
  });
});
