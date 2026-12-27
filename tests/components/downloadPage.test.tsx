import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReleaseSourceError } from '@/domain/repositories/ReleaseRepository';
import { asset, release } from '../helpers/builders';
import { renderApp } from '../helpers/renderApp';

describe('Download page', () => {
  it('shows a loading state while release information is retrieved', async () => {
    renderApp('/download', () => new Promise(() => {}));
    expect(await screen.findByRole('status')).toHaveTextContent('Loading release information');
  });

  it('shows Coming Soon and no download links when no release exists', async () => {
    renderApp('/download', []);
    expect(await screen.findByRole('heading', { name: 'Wazzan is coming soon' })).toBeInTheDocument();
    expect(screen.queryAllByRole('link', { name: /Download for/ })).toHaveLength(0);
    expect(screen.getAllByText('Not yet available').length).toBeGreaterThan(0);
  });

  it('shows Coming Soon when only a release candidate is published', async () => {
    renderApp('/download', [release('1.0.0-rc.2', [asset('Wazzan-1.0.0-rc.2-win-x64.zip')], { isPrerelease: true })]);
    expect(await screen.findByRole('heading', { name: 'Wazzan is coming soon' })).toBeInTheDocument();
    expect(screen.queryByText('Wazzan-1.0.0-rc.2-win-x64.zip')).not.toBeInTheDocument();
  });

  it('shows Coming Soon even when a release candidate is mislabelled as stable on GitHub', async () => {
    renderApp('/download', [release('1.0.0-rc.2', [asset('Wazzan-1.0.0-rc.2-win-x64.zip')], { isPrerelease: false })]);
    expect(await screen.findByRole('heading', { name: 'Wazzan is coming soon' })).toBeInTheDocument();
  });

  it('shows the exact download link, version, date and size for an available platform only', async () => {
    const win = asset('Wazzan-Setup-1.0.0-win-x64.exe', 52_428_800);
    renderApp('/download', [release('1.0.0', [win], { publishedAt: '2026-05-04T08:00:00Z' })]);

    const link = await screen.findByRole('link', { name: /Download for Windows/ });
    expect(link).toHaveAttribute('href', win.downloadUrl);

    const card = link.closest('article') as HTMLElement;
    expect(within(card).getByText('1.0.0')).toBeInTheDocument();
    expect(within(card).getByText('May 4, 2026')).toBeInTheDocument();
    expect(within(card).getByText('50.0 MB')).toBeInTheDocument();
    expect(within(card).getByText(/Windows 10 \(version 1607 or later\)/)).toBeInTheDocument();

    expect(screen.queryByRole('link', { name: /Download for macOS/ })).not.toBeInTheDocument();
    expect(screen.getByText('No stable build is published for this platform yet.')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Wazzan is coming soon' })).not.toBeInTheDocument();
  });

  it('offers both platforms when both have assets and ignores unsupported builds', async () => {
    const win = asset('Wazzan-1.0.0-win-x64.zip');
    const mac = asset('Wazzan-1.0.0-osx-arm64.zip');
    renderApp('/download', [release('1.0.0', [win, mac, asset('Wazzan-1.0.0-osx-x64.zip')])]);
    expect(await screen.findByRole('link', { name: /Download for Windows/ })).toHaveAttribute('href', win.downloadUrl);
    expect(screen.getByRole('link', { name: /Download for macOS/ })).toHaveAttribute('href', mac.downloadUrl);
    expect(screen.queryByText(/osx-x64/)).not.toBeInTheDocument();
  });

  it('renders release notes as text, never as HTML', async () => {
    renderApp('/download', [release('1.0.0', [asset('Wazzan-1.0.0-win-x64.zip')], { notes: '- Fixed <img src=x onerror=alert(1)>' })]);
    await screen.findByRole('link', { name: /Download for Windows/ });
    expect(document.querySelector('.notes img')).toBeNull();
    expect(document.querySelector('.notes')?.textContent).toContain('<img src=x onerror=alert(1)>');
  });

  it('shows a rate-limit message and recovers on retry', async () => {
    let fail = true;
    const { releases } = renderApp('/download', async () => {
      if (fail) throw new ReleaseSourceError('rate-limited', 'limit');
      return [release('1.0.0', [asset('Wazzan-1.0.0-win-x64.zip')])];
    });
    expect(await screen.findByRole('alert')).toHaveTextContent(/limiting requests/);
    fail = false;
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('link', { name: /Download for Windows/ })).toBeInTheDocument();
    expect(releases.calls).toBe(2);
  });

  it('shows a network error message', async () => {
    renderApp('/download', new ReleaseSourceError('network', 'down'));
    expect(await screen.findByRole('alert')).toHaveTextContent(/internet connection/);
  });

  it('shows the Arabic download interface', async () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/download', []);
    expect(await screen.findByRole('heading', { name: 'وزّان قادم قريبًا' })).toBeInTheDocument();
  });
});

describe('Releases page', () => {
  it('separates stable releases from pre-releases and marks the latest', async () => {
    renderApp('/releases', [
      release('1.0.0', [asset('Wazzan-1.0.0-win-x64.zip')]),
      release('1.1.0-rc.1', [asset('Wazzan-1.1.0-rc.1-win-x64.zip')], { isPrerelease: true }),
      release('1.1.0', [asset('Wazzan-1.1.0-win-x64.zip')]),
    ]);
    await screen.findByRole('heading', { name: 'Stable releases' });
    const stableHeading = screen.getByRole('heading', { name: 'Stable releases' });
    const preHeading = screen.getByRole('heading', { name: 'Pre-releases' });
    const stableCards = screen.getAllByRole('article').filter((a) => a.compareDocumentPosition(preHeading) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(stableCards).toHaveLength(2);
    expect(within(stableCards[0]).getByText('Latest')).toBeInTheDocument();
    expect(within(stableCards[0]).getByText('1.1.0')).toBeInTheDocument();
    expect(stableHeading.compareDocumentPosition(stableCards[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText(/Pre-releases are for testing/)).toBeInTheDocument();
    expect(screen.getByText('1.1.0-rc.1')).toBeInTheDocument();
  });

  it('shows empty states', async () => {
    renderApp('/releases', []);
    expect(await screen.findByText('No stable release has been published yet.')).toBeInTheDocument();
    expect(screen.getByText('No pre-releases are published.')).toBeInTheDocument();
  });

  it('shows an error state', async () => {
    renderApp('/releases', new ReleaseSourceError('unavailable', 'x'));
    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
  });
});
