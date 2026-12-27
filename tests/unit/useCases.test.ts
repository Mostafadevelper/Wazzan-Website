import { GetDownloadOverview } from '@/application/use-cases/GetDownloadOverview';
import { GetReleaseHistory } from '@/application/use-cases/GetReleaseHistory';
import { ReleaseSourceError, type ReleaseRepository } from '@/domain/repositories/ReleaseRepository';
import type { Release } from '@/domain/entities/Release';
import { asset, release } from '../helpers/builders';

const repoOf = (releases: Release[]): ReleaseRepository => ({ listPublished: async () => releases });

describe('GetDownloadOverview', () => {
  it('reports coming-soon when no release exists', async () => {
    const result = await new GetDownloadOverview(repoOf([])).execute();
    expect(result.status).toBe('coming-soon');
    expect(result.platforms.map((p) => [p.platform, p.available])).toEqual([
      ['windows-x64', false],
      ['macos-arm64', false],
    ]);
  });

  it('reports coming-soon when only release candidates exist', async () => {
    const rc = release('1.0.0-rc.2', [asset('Wazzan-1.0.0-rc.2-win-x64.zip')], { isPrerelease: true });
    expect((await new GetDownloadOverview(repoOf([rc])).execute()).status).toBe('coming-soon');
  });

  it('reports coming-soon for a stable release without supported assets', async () => {
    const r = release('1.0.0', [asset('Wazzan-1.0.0-linux-x64.tar.gz')]);
    expect((await new GetDownloadOverview(repoOf([r])).execute()).status).toBe('coming-soon');
  });

  it('shows only the platforms that have assets', async () => {
    const r = release('1.0.0', [asset('Wazzan-Setup-1.0.0-win-x64.exe', 5000)]);
    const result = await new GetDownloadOverview(repoOf([r])).execute();
    expect(result.status).toBe('available');
    const [win, mac] = result.platforms;
    expect(win).toMatchObject({ platform: 'windows-x64', available: true, version: '1.0.0' });
    expect(win.asset?.downloadUrl).toBe(r.assets[0].downloadUrl);
    expect(win.asset?.sizeBytes).toBe(5000);
    expect(mac).toEqual({ platform: 'macos-arm64', available: false });
  });

  it('propagates repository errors', async () => {
    const failing: ReleaseRepository = {
      listPublished: async () => {
        throw new ReleaseSourceError('network', 'down');
      },
    };
    await expect(new GetDownloadOverview(failing).execute()).rejects.toMatchObject({ kind: 'network' });
  });
});

describe('GetReleaseHistory', () => {
  it('separates stable releases from pre-releases and keeps platform info', async () => {
    const history = await new GetReleaseHistory(
      repoOf([
        release('1.0.0', [asset('Wazzan-1.0.0-win-x64.zip'), asset('Wazzan-1.0.0-osx-arm64.zip'), asset('notes.json')]),
        release('1.1.0-rc.1', [asset('Wazzan-1.1.0-rc.1-win-x64.zip')], { isPrerelease: true }),
      ]),
    ).execute();
    expect(history.stable.map((r) => r.version)).toEqual(['1.0.0']);
    expect(history.prereleases.map((r) => r.version)).toEqual(['1.1.0-rc.1']);
    expect(history.stable[0].platforms).toEqual(['windows-x64', 'macos-arm64']);
    expect(history.stable[0].assets.map((a) => a.name)).not.toContain('notes.json');
    expect(history.prereleases[0].isPrerelease).toBe(true);
  });

  it('returns empty lists for no releases', async () => {
    expect(await new GetReleaseHistory(repoOf([])).execute()).toEqual({ stable: [], prereleases: [] });
  });
});
