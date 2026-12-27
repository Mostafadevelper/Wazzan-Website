import { classifyAsset } from '@/domain/services/assetClassifier';

describe('classifyAsset', () => {
  it.each([
    ['Wazzan-1.0.0-win-x64.zip', 'windows-x64', 'archive'],
    ['Wazzan-Setup-1.0.0-win-x64.exe', 'windows-x64', 'installer'],
    ['Wazzan-Setup.exe', 'windows-x64', 'installer'],
    ['Wazzan_1.0.0_windows_amd64.msi', 'windows-x64', 'installer'],
    ['Wazzan-1.0.0-x86_64-windows.zip', 'windows-x64', 'archive'],
    ['gh_2.108.0_windows_amd64.msi', 'windows-x64', 'installer'],
    ['gh_2.108.0_macOS_arm64.zip', 'macos-arm64', 'archive'],
    ['Wazzan-1.0.0-osx-arm64.zip', 'macos-arm64', 'archive'],
    ['Wazzan-1.0.0-macos-arm64.dmg', 'macos-arm64', 'installer'],
    ['Wazzan-1.0.0-darwin-aarch64.zip', 'macos-arm64', 'archive'],
    ['Wazzan-1.0.0-mac-apple-silicon.pkg', 'macos-arm64', 'installer'],
  ])('%s -> %s (%s)', (name, platform, kind) => {
    expect(classifyAsset(name)).toEqual({ platform, kind });
  });

  it.each([
    'Wazzan-1.0.0-osx-x64.zip',
    'Wazzan-1.0.0-macos-intel.dmg',
    'Wazzan-1.0.0.dmg',
    'Wazzan-1.0.0-win-arm64.zip',
    'Wazzan-1.0.0-win-x86.zip',
    'Wazzan-1.0.0-win32.exe',
    'gh_2.108.0_windows_386.msi',
    'Wazzan-1.0.0-windows-i386.exe',
    'Wazzan-1.0.0-windows-armv7.zip',
    'Wazzan-1.0.0-linux-x64.tar.gz',
    'Wazzan-1.0.0.zip',
    'Wazzan-1.0.0-win-x64.txt',
    'source.json',
  ])('does not offer %s', (name) => {
    expect(classifyAsset(name).platform).toBeNull();
  });

  it('keeps the platform of a checksum file but marks it as checksum', () => {
    expect(classifyAsset('Wazzan-1.0.0-win-x64.zip.sha256')).toEqual({ platform: 'windows-x64', kind: 'checksum' });
    expect(classifyAsset('Wazzan-1.0.0-osx-arm64.zip.sha256')).toEqual({ platform: 'macos-arm64', kind: 'checksum' });
  });

  it('is case-insensitive and does not confuse darwin with win', () => {
    expect(classifyAsset('WAZZAN-1.0.0-DARWIN-ARM64.ZIP').platform).toBe('macos-arm64');
  });
});
