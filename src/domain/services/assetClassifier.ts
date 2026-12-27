import type { AssetKind } from '../entities/Release';
import type { PlatformId } from '../value-objects/Platform';

export interface AssetClassification {
  readonly platform: PlatformId | null;
  readonly kind: AssetKind;
}

const CHECKSUM_EXT = ['sha256', 'sha512', 'sha1', 'md5', 'sig', 'asc', 'sum'];
const INSTALLER_EXT = ['exe', 'msi', 'dmg', 'pkg'];
const ARCHIVE_EXT = ['zip', '7z', 'gz', 'tgz'];

const WINDOWS_TOKENS = ['win', 'win64', 'windows'];
/** Architectures Wazzan does not ship. Their presence always rejects a Windows asset. */
const OTHER_ARCH_TOKENS = ['386', 'i386', 'i686', 'ia32', 'win32', 'x32', 'arm', 'armv7', 'armhf', 'aarch32'];
const MAC_TOKENS = ['osx', 'macos', 'macosx', 'mac', 'darwin'];

function tokenize(name: string): string[] {
  return name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

function extensionOf(name: string): string {
  const i = name.lastIndexOf('.');
  return i < 0 ? '' : name.slice(i + 1).toLowerCase();
}

function kindOf(ext: string): AssetKind {
  if (CHECKSUM_EXT.includes(ext)) return 'checksum';
  if (INSTALLER_EXT.includes(ext)) return 'installer';
  if (ARCHIVE_EXT.includes(ext)) return 'archive';
  return 'other';
}

/**
 * Classifies a release asset by the tokens in its file name (split on any
 * non-alphanumeric character) and its extension.
 *
 * Rules, deliberately conservative so that a wrong build is never offered:
 * - Windows: a `win`/`win64`/`windows` token, or a `.exe`/`.msi` file. Wazzan ships
 *   64-bit Windows only, so an installer with no architecture token is accepted as x64,
 *   but any explicit arm64, x86, 386, i686 or ia32 token rejects it.
 * - macOS: an `osx`/`macos`/`darwin`/`mac` token, or a `.dmg`/`.pkg` file. The name must
 *   also carry an arm64/aarch64/apple-silicon token. Intel and unlabelled builds are not offered.
 * - Checksums keep the platform of the file they describe (`X.zip.sha256`).
 */
export function classifyAsset(fileName: string): AssetClassification {
  const lower = fileName.toLowerCase();
  const ext = extensionOf(lower);
  const kind = kindOf(ext);
  const tokens = tokenize(lower);
  const has = (...t: string[]) => t.some((x) => tokens.includes(x));

  const isArm64 = has('arm64', 'aarch64') || (has('apple') && has('silicon'));
  const isX64 = has('x64', 'amd64', 'win64') || /x86[_-]64/.test(lower);

  const mentionsMac = has(...MAC_TOKENS) || ext === 'dmg' || ext === 'pkg';
  const mentionsWindows = has(...WINDOWS_TOKENS) || ext === 'exe' || ext === 'msi';

  if (kind === 'other') return { platform: null, kind };

  if (mentionsMac && !mentionsWindows) {
    return { platform: isArm64 ? 'macos-arm64' : null, kind };
  }

  if (mentionsWindows && !mentionsMac) {
    const explicitOtherArch = isArm64 || has(...OTHER_ARCH_TOKENS) || (has('x86') && !isX64);
    if (explicitOtherArch) return { platform: null, kind };
    const installerWithoutArch = kind === 'installer' && !isX64;
    return { platform: isX64 || installerWithoutArch ? 'windows-x64' : null, kind };
  }

  return { platform: null, kind };
}
