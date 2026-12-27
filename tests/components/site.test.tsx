import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from '../helpers/renderApp';

describe('Language switching and RTL', () => {
  it('defaults to English, left-to-right', () => {
    renderApp('/');
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dir).toBe('ltr');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Every weighing recorded');
  });

  it('switches to Arabic with RTL, localizes navigation and persists the choice', async () => {
    renderApp('/');
    await userEvent.click(screen.getByRole('button', { name: 'العربية (switch to Arabic)' }));
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    const nav = screen.getByRole('navigation', { name: 'التنقل الرئيسي' });
    expect(within(nav).getByRole('link', { name: 'المزايا' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('كل عملية وزن');
    expect(localStorage.getItem('wazzan.language')).toBe('ar');
  });

  it('restores the saved language and can switch back', async () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/');
    expect(document.documentElement.dir).toBe('rtl');
    await userEvent.click(screen.getByRole('button', { name: 'English (التبديل إلى الإنجليزية)' }));
    expect(document.documentElement.dir).toBe('ltr');
    expect(localStorage.getItem('wazzan.language')).toBe('en');
  });

  it('ignores an invalid stored language', () => {
    localStorage.setItem('wazzan.language', 'fr');
    renderApp('/');
    expect(document.documentElement.lang).toBe('en');
  });

  it('shows the Arabic screenshot in the hero for Arabic visitors', async () => {
    renderApp('/');
    await userEvent.click(screen.getByRole('button', { name: 'العربية (switch to Arabic)' }));
    const hero = screen.getByRole('heading', { level: 1 }).closest('section') as HTMLElement;
    expect(hero.querySelector('.app-window img')?.getAttribute('src')).toContain('dashboard-ar.png');
  });
});

// The accent selector is hidden in the current navbar. These tests prove the five themes still work when it is switched back on.
describe('Accent themes, theme controls enabled', () => {
  beforeEach(() => vi.stubEnv('VITE_THEME_CONTROLS_ENABLED', 'true'));
  afterEach(() => vi.unstubAllEnvs());

  it('applies and persists each of the five accents', async () => {
    renderApp('/');
    expect(document.documentElement.dataset.accent).toBe('violet');
    for (const [label, id] of [['Blue', 'blue'], ['Emerald', 'emerald'], ['Orange', 'orange'], ['Rose', 'rose'], ['Violet', 'violet']]) {
      await userEvent.click(screen.getByRole('button', { name: label }));
      expect(screen.getByRole('button', { name: label })).toHaveAttribute('aria-pressed', 'true');
      expect(document.documentElement.dataset.accent).toBe(id);
      expect(localStorage.getItem('wazzan.accent')).toBe(id);
    }
  });
});

describe('Navigation and home page', () => {
  it('has a skip link, a main landmark and the primary navigation', () => {
    renderApp('/');
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('main')).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    for (const name of ['Home', 'Features', 'Screenshots', 'Download', 'Releases', 'Documentation', 'Support', 'About']) {
      expect(within(nav).getByRole('link', { name })).toBeInTheDocument();
    }
  });

  it('hero has Download and Explore features actions pointing at the right pages', () => {
    renderApp('/');
    const hero = screen.getByRole('heading', { level: 1 }).closest('section') as HTMLElement;
    expect(within(hero).getByRole('link', { name: 'Download' })).toHaveAttribute('href', '/download');
    expect(within(hero).getByRole('link', { name: 'Explore features' })).toHaveAttribute('href', '/features');
  });

  it('navigates between pages', async () => {
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    await userEvent.click(within(nav).getByRole('link', { name: 'Support' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Support' })).toBeInTheDocument();
    expect(document.title).toBe('Support | Wazzan');
  });

  it('opens and closes the mobile menu', async () => {
    renderApp('/');
    const button = screen.getByRole('button', { name: 'Open menu' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows a not-found page for unknown routes', () => {
    renderApp('/nope');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });
});

describe('Content accuracy', () => {
  it('does not advertise automatic weight capture or indicator integration', () => {
    renderApp('/features');
    const text = document.body.textContent ?? '';
    expect(text).not.toMatch(/YH-T9/i);
    expect(text).not.toMatch(/automatic (weight )?capture/i);
    expect(screen.getByText(/Live readings from a physical scale indicator are not available yet/)).toBeInTheDocument();
  });

  it('lists the verified features', () => {
    renderApp('/features');
    for (const name of ['Single-stage and two-stage weighing', 'Audit log', 'Roles and permissions', 'Encrypted backup and restore', 'Weighing tickets']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
    expect(screen.getByText(/Four default roles/)).toBeInTheDocument();
  });

  it('does not invent contact details when none are configured', () => {
    renderApp('/support', [], { VITE_SUPPORT_WHATSAPP: '' });
    expect(screen.getByText(/Contact details will be published here/)).toBeInTheDocument();
    expect(document.querySelector('a[href^="mailto:"], a[href^="tel:"], a[href*="wa.me"]')).toBeNull();
  });

  it('shows configured contact details', () => {
    renderApp('/support', [], { VITE_SUPPORT_EMAIL: 'help@example.com', VITE_SUPPORT_PHONE: '+1 555 0100' });
    expect(screen.getByRole('link', { name: /Email.*help@example\.com/s })).toHaveAttribute('href', 'mailto:help@example.com');
    expect(screen.getByRole('link', { name: /Phone.*\+1 555 0100/s })).toHaveAttribute('href', 'tel:+15550100');
  });

  it('shows documentation categories as in preparation', () => {
    renderApp('/docs');
    expect(screen.getAllByText('In preparation')).toHaveLength(8);
    expect(screen.getByRole('heading', { name: 'Troubleshooting' })).toBeInTheDocument();
  });
});

describe('Screenshot gallery and lightbox', () => {
  it('uses only the genuine screenshots with alt text', () => {
    renderApp('/screenshots');
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('.gallery img'));
    expect(imgs.map((i) => i.getAttribute('src')?.split('/').pop())).toEqual(['dashboard-en.png', 'dashboard-ar.png', 'login-en.jpg', 'login-ar.jpg']);
    imgs.forEach((i) => expect(i.alt.length).toBeGreaterThan(10));
  });

  it('opens, navigates with the keyboard and closes with Escape', async () => {
    renderApp('/screenshots');
    await userEvent.click(screen.getAllByRole('button', { name: /Enlarge screenshot/ })[0]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Image 1 of 4')).toBeInTheDocument();
    await userEvent.keyboard('{ArrowRight}');
    expect(within(dialog).getByText('Image 2 of 4')).toBeInTheDocument();
    await userEvent.keyboard('{ArrowLeft}');
    expect(within(dialog).getByText('Image 1 of 4')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
