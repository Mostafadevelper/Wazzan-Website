/** Subset of the GitHub REST "list releases" response that Wazzan reads. */
export interface GitHubAssetJson {
  id?: number;
  name?: unknown;
  size?: unknown;
  browser_download_url?: unknown;
  state?: unknown;
}

export interface GitHubReleaseJson {
  id?: unknown;
  tag_name?: unknown;
  name?: unknown;
  body?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  published_at?: unknown;
  html_url?: unknown;
  assets?: unknown;
}
