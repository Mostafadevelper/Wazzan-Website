import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockColorScheme } from '../helpers/matchMedia';
import { renderApp } from '../helpers/renderApp';

// The appearance toggle is hidden in the current navbar. These tests prove the infrastructure still works when it is switched back on.
describe('Appearance (light / dark / system), theme controls enabled', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_THEME_CONTROLS_ENABLED', 'true');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    // @ts-expect-error restore jsdom default (no matchMedia)
    delete window.matchMedia;
    delete document.documentElement.dataset.theme;
  });

  it('follows the operating system by default', () => {
    mockColorScheme(true);
    renderApp('/');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', { name: 'System' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('is light when the system is light or unknown', () => {
    mockColorScheme(false);
    renderApp('/');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('lets the visitor force dark or light and remembers the choice', async () => {
    mockColorScheme(false);
    renderApp('/');
    await userEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('wazzan.appearance')).toBe('dark');
    await userEvent.click(screen.getByRole('button', { name: 'Light' }));
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('wazzan.appearance')).toBe('light');
  });

  it('restores a saved appearance, even against the system setting', () => {
    mockColorScheme(true);
    localStorage.setItem('wazzan.appearance', 'light');
    renderApp('/');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('ignores an invalid saved value', () => {
    mockColorScheme(true);
    localStorage.setItem('wazzan.appearance', 'sepia');
    renderApp('/');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('reacts to live system changes only while set to System', async () => {
    const media = mockColorScheme(false);
    renderApp('/');
    act(() => media.setDark(true));
    expect(document.documentElement.dataset.theme).toBe('dark');
    await userEvent.click(screen.getByRole('button', { name: 'Light' }));
    act(() => media.setDark(false));
    act(() => media.setDark(true));
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('localizes the appearance control in Arabic and keeps dark mode with RTL', async () => {
    mockColorScheme(false);
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/');
    await userEvent.click(screen.getByRole('button', { name: 'داكن' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByRole('group', { name: 'المظهر' })).toBeInTheDocument();
  });
});
