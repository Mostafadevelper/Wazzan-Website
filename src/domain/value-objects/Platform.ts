/** Platforms Wazzan officially ships for. Anything else is never offered for download. */
export type PlatformId = 'windows-x64' | 'macos-arm64';

export const SUPPORTED_PLATFORMS: readonly PlatformId[] = ['windows-x64', 'macos-arm64'];
