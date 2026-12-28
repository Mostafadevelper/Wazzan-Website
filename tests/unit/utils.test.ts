import { loadConfig, DEFAULT_RELEASES_REPO } from '@/config/appConfig';
import { formatBytes, formatDate } from '@/shared/utils/format';
import { parseReleaseNotes } from '@/shared/utils/releaseNotes';

describe('formatBytes', () => {
  it('formats sizes', () => {
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(52_428_800)).toBe('50.0 MB');
    expect(formatBytes(1536)).toBe('1.5 KB');
  });
  it('shows a dash for unknown sizes', () => {
    expect(formatBytes(0)).toBe('—');
    expect(formatBytes(NaN)).toBe('—');
  });
});

describe('formatDate', () => {
  it('formats ISO dates in UTC', () => {
    expect(formatDate('2026-03-01T23:30:00Z', 'en')).toBe('March 1, 2026');
  });
  it('handles missing or invalid dates', () => {
    expect(formatDate(null)).toBe('—');
    expect(formatDate('nope')).toBe('—');
  });
});

describe('parseReleaseNotes', () => {
  it('builds headings, paragraphs and lists as plain text', () => {
    expect(parseReleaseNotes('## New\n- **Fast** [link](http://x)\n- Second\n\nDone.')).toEqual([
      { type: 'heading', text: 'New' },
      { type: 'list', items: ['Fast link', 'Second'] },
      { type: 'paragraph', text: 'Done.' },
    ]);
  });
  it('never produces HTML', () => {
    const blocks = parseReleaseNotes('<script>alert(1)</script>');
    expect(blocks).toEqual([{ type: 'paragraph', text: '<script>alert(1)</script>' }]);
  });
  it('returns nothing for empty notes', () => {
    expect(parseReleaseNotes('  \n ')).toEqual([]);
  });
});

describe('loadConfig', () => {
  it('uses the configured releases repository', () => {
    expect(loadConfig({ VITE_RELEASES_REPO: 'acme/Releases' }).releasesRepo).toBe('acme/Releases');
  });
  it('falls back to the default for missing or malformed values', () => {
    expect(DEFAULT_RELEASES_REPO).toBe('Mostafadevelper/Wazzan-Website');
    expect(loadConfig({}).releasesRepo).toBe(DEFAULT_RELEASES_REPO);
    expect(loadConfig({ VITE_RELEASES_REPO: 'not a repo' }).releasesRepo).toBe(DEFAULT_RELEASES_REPO);
    expect(loadConfig({ VITE_RELEASES_REPO: '../evil/x/y' }).releasesRepo).toBe(DEFAULT_RELEASES_REPO);
  });
  it('accepts only valid contact details', () => {
    const c = loadConfig({ VITE_SUPPORT_EMAIL: 'bad', VITE_SUPPORT_WEBSITE: 'http://insecure.example' });
    expect(c.supportEmail).toBe('');
    expect(c.supportWebsite).toBe('');
    expect(loadConfig({ VITE_SUPPORT_EMAIL: 'help@example.com' }).supportEmail).toBe('help@example.com');
  });
});
