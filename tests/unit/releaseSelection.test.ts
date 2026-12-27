import {
  compareVersions,
  hasPrereleaseSuffix,
  isStableRelease,
  selectLatestForPlatform,
  sortNewestFirst,
  splitReleases,
  versionFromTag,
} from '@/domain/services/releaseSelection';
import { asset, release } from '../helpers/builders';

describe('versions', () => {
  it('strips the v prefix', () => {
    expect(versionFromTag('v1.2.3')).toBe('1.2.3');
    expect(versionFromTag('1.2.3')).toBe('1.2.3');
  });

  it('orders semantic versions including pre-release suffixes', () => {
    const ordered = ['1.0.0-beta.1', '1.0.0-rc.1', '1.0.0-rc.2', '1.0.0', '1.0.1', '1.10.0', '2.0.0'];
    for (let i = 1; i < ordered.length; i++) {
      expect(compareVersions(ordered[i], ordered[i - 1])).toBeGreaterThan(0);
    }
    expect(compareVersions('1.0.0', '1.0.0')).toBe(0);
  });

  it('detects pre-release suffixes', () => {
    expect(hasPrereleaseSuffix('1.0.0-rc.2')).toBe(true);
    expect(hasPrereleaseSuffix('1.0.0-staging.1')).toBe(true);
    expect(hasPrereleaseSuffix('1.0.0')).toBe(false);
  });
});

describe('stability', () => {
  it('treats a flagged pre-release as not stable', () => {
    expect(isStableRelease(release('1.0.0', [], { isPrerelease: true }))).toBe(false);
  });

  it('never treats a release candidate as stable, even when it is not flagged on GitHub', () => {
    expect(isStableRelease(release('1.0.0-rc.2', [], { isPrerelease: false }))).toBe(false);
  });

  it('splits and sorts newest first', () => {
    const { stable, prereleases } = splitReleases([
      release('1.0.0'),
      release('1.1.0-rc.1', [], { isPrerelease: true }),
      release('1.2.0'),
    ]);
    expect(stable.map((r) => r.version)).toEqual(['1.2.0', '1.0.0']);
    expect(prereleases.map((r) => r.version)).toEqual(['1.1.0-rc.1']);
  });

  it('breaks version ties by publication date', () => {
    const a = release('1.0.0', [], { publishedAt: '2026-01-01T00:00:00Z' });
    const b = release('1.0.0', [], { publishedAt: '2026-02-01T00:00:00Z' });
    expect(sortNewestFirst([a, b])[0]).toBe(b);
  });
});

describe('selectLatestForPlatform', () => {
  it('returns null when nothing is published', () => {
    expect(selectLatestForPlatform([], 'windows-x64')).toBeNull();
  });

  it('ignores pre-releases even when they are newer', () => {
    const stable = release('1.0.0', [asset('Wazzan-1.0.0-win-x64.zip')]);
    const rc = release('1.1.0-rc.1', [asset('Wazzan-1.1.0-rc.1-win-x64.zip')], { isPrerelease: true });
    expect(selectLatestForPlatform([rc, stable], 'windows-x64')?.release.version).toBe('1.0.0');
  });

  it('skips a newer stable release that lacks the platform and uses the previous one', () => {
    const v1 = release('1.0.0', [asset('Wazzan-1.0.0-osx-arm64.zip')]);
    const v2 = release('1.1.0', [asset('Wazzan-1.1.0-win-x64.zip')]);
    expect(selectLatestForPlatform([v1, v2], 'macos-arm64')?.release.version).toBe('1.0.0');
    expect(selectLatestForPlatform([v1, v2], 'windows-x64')?.release.version).toBe('1.1.0');
  });

  it('prefers an installer over an archive and finds the matching checksum', () => {
    const r = release('1.0.0', [
      asset('Wazzan-1.0.0-win-x64.zip'),
      asset('Wazzan-Setup-1.0.0-win-x64.exe'),
      asset('Wazzan-Setup-1.0.0-win-x64.exe.sha256', 80),
    ]);
    const sel = selectLatestForPlatform([r], 'windows-x64');
    expect(sel?.asset.name).toBe('Wazzan-Setup-1.0.0-win-x64.exe');
    expect(sel?.checksum?.name).toBe('Wazzan-Setup-1.0.0-win-x64.exe.sha256');
    expect(sel?.alternatives.map((a) => a.name)).toEqual(['Wazzan-1.0.0-win-x64.zip']);
  });

  it('does not select a checksum or unsupported build as a download', () => {
    const r = release('1.0.0', [asset('Wazzan-1.0.0-osx-x64.zip'), asset('Wazzan-1.0.0-win-x64.zip.sha256', 80)]);
    expect(selectLatestForPlatform([r], 'macos-arm64')).toBeNull();
    expect(selectLatestForPlatform([r], 'windows-x64')).toBeNull();
  });
});
