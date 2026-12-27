import { GetDownloadOverview } from '@/application/use-cases/GetDownloadOverview';
import { GetReleaseHistory } from '@/application/use-cases/GetReleaseHistory';
import { GitHubReleaseRepository } from '@/infrastructure/github/GitHubReleaseRepository';

// Opt-in: LIVE=1 npx vitest run tests/live  (needs internet; uses the public cli/cli repo as a contract check)
it.skipIf(!process.env.LIVE)('live: reads real releases and real asset URLs', async () => {
  const repo = new GitHubReleaseRepository({ repo: 'cli/cli', fetchFn: fetch });
  const overview = await new GetDownloadOverview(repo).execute();
  console.log(JSON.stringify(overview.platforms.map((p) => ({ p: p.platform, v: p.version, a: p.asset?.name, size: p.asset?.sizeBytes, url: p.asset?.downloadUrl, date: p.publishedAt })), null, 1));
  const history = await new GetReleaseHistory(repo).execute();
  console.log('stable', history.stable.length, 'pre', history.prereleases.length);
  for (const p of overview.platforms) {
    if (!p.asset) continue;
    const head = await fetch(p.asset.downloadUrl, { method: 'HEAD', redirect: 'follow' });
    console.log(p.platform, 'HEAD', head.status);
    expect(head.ok).toBe(true);
  }
  const missing = await new GetDownloadOverview(new GitHubReleaseRepository({ repo: 'Mostafadevelper/Wazzan-Releases', fetchFn: fetch })).execute();
  console.log('Wazzan-Releases ->', missing.status);
}, 60000);
