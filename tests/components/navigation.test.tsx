import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ACCENTS } from '@/domain/value-objects/Preferences';
import { LOCKED_ACCENT, LOCKED_APPEARANCE, themeControlsEnabled } from '@/shared/constants/theme';
import { AccentPicker } from '@/presentation/components/AccentPicker';
import { AppearancePicker } from '@/presentation/components/AppearancePicker';
import { AccentProvider } from '@/presentation/providers/AccentProvider';
import { AppearanceProvider } from '@/presentation/providers/AppearanceProvider';
import { mockColorScheme } from '../helpers/matchMedia';
import { renderApp } from '../helpers/renderApp';

const EN = ['Home', 'Features', 'Screenshots', 'Releases', 'Documentation', 'Support', 'About'];
const AR = ['الرئيسية', 'المزايا', 'لقطات الشاشة', 'الإصدارات', 'التوثيق', 'الدعم', 'عن وزّان'];
const navLinks = () => within(screen.getByRole('navigation', { name: /Main navigation|التنقل الرئيسي/ })).getAllByRole('link');

describe('Navbar: Home first, existing links preserved', () => {
  it('English: Home is the first item, before Features, and all existing links remain in order', () => {
    renderApp('/features');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    const items = within(within(nav).getAllByRole('list')[0]).getAllByRole('link');
    expect(items.map((a) => a.textContent)).toEqual(EN);
    expect(items[0]).toHaveAttribute('href', '/');
    expect(items.map((a) => a.getAttribute('href'))).toEqual(['/', '/features', '/screenshots', '/releases', '/docs', '/support', '/about']);
    // Download stays as the call-to-action button
    expect(within(nav).getByRole('link', { name: 'Download' })).toHaveAttribute('href', '/download');
    expect(navLinks().length).toBe(EN.length + 1);
  });

  it('Arabic: الرئيسية is the first item, before المزايا, with the same links and RTL direction', () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/features');
    const nav = screen.getByRole('navigation', { name: 'التنقل الرئيسي' });
    const items = within(within(nav).getAllByRole('list')[0]).getAllByRole('link');
    expect(items.map((a) => a.textContent)).toEqual(AR);
    expect(items.map((a) => a.getAttribute('href'))).toEqual(['/', '/features', '/screenshots', '/releases', '/docs', '/support', '/about']);
    expect(within(nav).getByRole('link', { name: 'التنزيل' })).toHaveAttribute('href', '/download');
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('Home navigates to the website homepage from any page', async () => {
    renderApp('/about');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    await userEvent.click(within(nav).getByRole('link', { name: 'Home' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Every weighing recorded');
    expect(document.title).toContain('Truck weighbridge management software');
  });

  it('Arabic Home navigates to the Arabic homepage', async () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/about');
    await userEvent.click(within(screen.getByRole('navigation', { name: 'التنقل الرئيسي' })).getByRole('link', { name: 'الرئيسية' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('كل عملية وزن');
  });

  it.each([['/', 'Home'], ['/features', 'Features'], ['/screenshots', 'Screenshots'], ['/releases', 'Releases'], ['/docs', 'Documentation'], ['/support', 'Support'], ['/about', 'About']])(
    'English: %s marks only "%s" as the current page',
    (route, name) => {
      renderApp(route);
      const nav = screen.getByRole('navigation', { name: 'Main navigation' });
      const current = within(nav).getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'page');
      expect(current.map((a) => a.textContent)).toEqual([name]);
      expect(current[0]).toHaveClass('is-active');
    },
  );

  it.each([['/', 'الرئيسية'], ['/features', 'المزايا'], ['/support', 'الدعم'], ['/about', 'عن وزّان']])('Arabic: %s marks only "%s" as the current page', (route, name) => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp(route);
    const nav = screen.getByRole('navigation', { name: 'التنقل الرئيسي' });
    const current = within(nav).getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'page');
    expect(current.map((a) => a.textContent)).toEqual([name]);
  });

  it('Home is not marked active on other pages (it does not match every route)', () => {
    renderApp('/screenshots');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
    expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveClass('is-active');
  });

  it('the Download page marks no list item as active (Download is the button)', () => {
    renderApp('/download');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(within(nav).getAllByRole('list')[0]).queryAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'page')).toEqual([]);
  });

  it('keeps the logo, the language switcher and the Download button', () => {
    renderApp('/');
    const header = (document.querySelector('.site-header') as HTMLElement);
    expect(within(header).getByRole('img', { name: 'Wazzan' })).toBeInTheDocument();
    expect(within(header).getByRole('button', { name: 'العربية (switch to Arabic)' })).toBeInTheDocument();
    expect(within(header).getByRole('link', { name: 'Download' })).toHaveClass('btn--primary');
  });
});

describe('Navbar: theme controls are hidden, the theme system is intact', () => {
  afterEach(() => {
    // @ts-expect-error restore jsdom default (no matchMedia)
    delete window.matchMedia;
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.accent;
  });

  it('has no light/dark toggle and no accent colour selector', () => {
    renderApp('/');
    const header = (document.querySelector('.site-header') as HTMLElement);
    expect(themeControlsEnabled()).toBe(false);
    expect(within(header).queryByRole('group', { name: 'Appearance' })).not.toBeInTheDocument();
    expect(within(header).queryByRole('group', { name: 'Accent color' })).not.toBeInTheDocument();
    for (const name of ['Light', 'Dark', 'System', 'Violet', 'Blue', 'Emerald', 'Orange', 'Rose']) {
      expect(within(header).queryByRole('button', { name })).not.toBeInTheDocument();
    }
    expect(header.querySelector('.swatch, .accent-picker, .appearance-picker')).toBeNull();
  });

  it('the Arabic navbar has no theme controls either', () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/');
    const header = (document.querySelector('.site-header') as HTMLElement);
    expect(within(header).queryByRole('group', { name: 'المظهر' })).not.toBeInTheDocument();
    expect(within(header).queryByRole('group', { name: 'لون التمييز' })).not.toBeInTheDocument();
    expect(header.querySelector('.swatch, .accent-picker, .appearance-picker')).toBeNull();
  });

  it('the controls are not moved anywhere else on the page', () => {
    for (const route of ['/', '/features', '/support', '/about', '/download']) {
      const { unmount } = renderApp(route);
      expect(document.querySelector('.swatch, .accent-picker, .appearance-picker'), route).toBeNull();
      unmount();
    }
  });

  it('always uses the Wazzan violet in Light appearance, ignoring saved choices and the operating system', () => {
    mockColorScheme(true); // the OS asks for dark
    localStorage.setItem('wazzan.accent', 'blue');
    localStorage.setItem('wazzan.appearance', 'dark');
    renderApp('/');
    expect(LOCKED_ACCENT).toBe('violet');
    expect(LOCKED_APPEARANCE).toBe('light');
    expect(document.documentElement.dataset.accent).toBe('violet');
    expect(document.documentElement.dataset.theme).toBe('light');
    // the saved values are ignored, not deleted, so they work again if the controls come back
    expect(localStorage.getItem('wazzan.accent')).toBe('blue');
    expect(localStorage.getItem('wazzan.appearance')).toBe('dark');
  });

  it.each(ACCENTS.filter((a) => a !== 'violet'))('a previously saved "%s" accent does not change the colour', (accent) => {
    localStorage.setItem('wazzan.accent', accent);
    renderApp('/');
    expect(document.documentElement.dataset.accent).toBe('violet');
  });

  describe('when the controls are switched back on (VITE_THEME_CONTROLS_ENABLED=true)', () => {
    beforeEach(() => vi.stubEnv('VITE_THEME_CONTROLS_ENABLED', 'true'));
    afterEach(() => vi.unstubAllEnvs());

    it('the navbar shows both controls again and honours saved preferences', () => {
      mockColorScheme(false);
      localStorage.setItem('wazzan.accent', 'rose');
      localStorage.setItem('wazzan.appearance', 'dark');
      renderApp('/');
      const header = (document.querySelector('.site-header') as HTMLElement);
      expect(themeControlsEnabled()).toBe(true);
      expect(within(header).getByRole('group', { name: 'Appearance' })).toBeInTheDocument();
      expect(within(header).getByRole('group', { name: 'Accent color' })).toBeInTheDocument();
      expect(document.documentElement.dataset.accent).toBe('rose');
      expect(document.documentElement.dataset.theme).toBe('dark');
    });

    it('the theme components, providers and all five accents still exist', () => {
      expect(typeof AccentPicker).toBe('function');
      expect(typeof AppearancePicker).toBe('function');
      expect(typeof AccentProvider).toBe('function');
      expect(typeof AppearanceProvider).toBe('function');
      expect(ACCENTS).toEqual(['violet', 'blue', 'emerald', 'orange', 'rose']);
    });
  });
});

describe('Navbar: styles', () => {
  const css = readFileSync(join(process.cwd(), 'src/presentation/styles/components.css'), 'utf8');
  const tokens = readFileSync(join(process.cwd(), 'src/presentation/styles/tokens.css'), 'utf8');
  const clean = (sel: string) => sel.replace(/\/\*[\s\S]*?\*\//g, '').trim();
  const rules = (selector: RegExp) => Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g)).filter((m) => selector.test(clean(m[1]))).map((m) => ({ selector: clean(m[1]), body: m[2] }));

  it('the selected navigation item is distinguished by purple text colour only', () => {
    const active = rules(/\.site-nav a\.is-active/);
    expect(active).toHaveLength(1);
    expect(active[0].body.replace(/\s+/g, ' ').trim()).toBe('color: var(--on-light);');
  });

  it('no navigation link rule draws an underline, bar, border or indicator', () => {
    const linkRules = rules(/\.site-nav a|\.site-nav li|\.site-nav ul/);
    expect(linkRules.length).toBeGreaterThan(2);
    for (const r of linkRules) {
      expect(r.body, r.selector).not.toMatch(/underline|overline|border-bottom|border-block-end|inset/);
      expect(r.selector, r.selector).not.toMatch(/::after|::before/);
    }
    expect(css).not.toMatch(/\.site-nav[^{]*::(after|before)/);
    expect(css).not.toMatch(/\.is-active[^{]*::(after|before)/);
    expect(rules(/\.site-nav a:not\(\.btn\)$/)[0].body).toMatch(/text-decoration:\s*none/);
    expect(rules(/\.site-nav a:not\(\.btn\)$/)[0].body).toMatch(/border:\s*0/);
  });

  it('hover has a subtle tint and no underline; keyboard focus uses the global focus ring', () => {
    const hover = rules(/\.site-nav a:not\(\.btn\):hover/)[0].body;
    expect(hover).toContain('background: var(--primary-soft)');
    expect(hover).not.toMatch(/underline|border|box-shadow/);
    const base = readFileSync(join(process.cwd(), 'src/presentation/styles/base.css'), 'utf8');
    expect(base).toMatch(/:focus-visible\s*\{\s*outline:\s*3px solid var\(--focus\)/);
  });

  it('the default theme is the official Wazzan violet #5B21B6', () => {
    const rootAccent = tokens.slice(0, tokens.indexOf("[data-accent='blue']"));
    expect(rootAccent).toMatch(/--a-primary:\s*#5b21b6/);
    expect(rootAccent).toMatch(/--a-hover:\s*#4c1d95/);
  });

  it('the accent token system for the five themes is still in place (for restoring the controls)', () => {
    for (const a of ACCENTS) expect(tokens).toContain(a === 'violet' ? "[data-accent='violet']" : `[data-accent='${a}']`);
    expect(css).toContain(".swatch[data-swatch='rose']");
  });

  it('availability and latest badges are purple, not green', () => {
    const platform = readFileSync(join(process.cwd(), 'src/presentation/components/PlatformCard.tsx'), 'utf8');
    const release = readFileSync(join(process.cwd(), 'src/presentation/components/ReleaseCard.tsx'), 'utf8');
    expect(platform).not.toContain('badge--ok');
    expect(release).not.toContain('badge--ok');
  });
});

