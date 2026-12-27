import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from '../helpers/renderApp';

const WA = 'https://wa.me/201015550404';
const whatsappLinks = () => Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"]'));

describe('WhatsApp contact', () => {
  it('opens the exact direct chat in a new tab with secure link attributes, everywhere it appears', () => {
    for (const route of ['/', '/support', '/about', '/privacy', '/terms']) {
      const { unmount } = renderApp(route);
      const links = whatsappLinks();
      expect(links.length, route).toBeGreaterThan(0);
      for (const a of links) {
        expect(a.getAttribute('href'), route).toBe(WA);
        expect(a.target).toBe('_blank');
        expect(a.rel.split(' ').sort()).toEqual(['noopener', 'noreferrer']);
        expect(a.getAttribute('aria-label') ?? a.textContent).toMatch(/WhatsApp/);
      }
      unmount();
    }
  });

  it('shows the official green WhatsApp icon, decorative and hidden from assistive technology', () => {
    renderApp('/support');
    const card = whatsappLinks().find((a) => a.classList.contains('contact-card')) as HTMLElement;
    const svg = card.querySelector('svg[data-icon="whatsapp"]') as SVGElement;
    expect(svg.getAttribute('fill')).toBe('#25D366');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.querySelector('path')?.getAttribute('d')).toMatch(/^M17\.472 14\.382/);
  });

  describe('Support page: Contact Support section', () => {
    it('has a labelled WhatsApp card that is itself the link, showing the number', () => {
      renderApp('/support');
      const section = screen.getByRole('region', { name: 'Contact Support' });
      const card = within(section).getByRole('link', { name: /WhatsApp.*Open WhatsApp.*opens in a new tab/s });
      expect(card).toHaveAttribute('href', WA);
      expect(card).toHaveTextContent('WhatsApp');
      expect(card).toHaveTextContent('Open WhatsApp');
      expect(card).toHaveTextContent('01015550404');
    });

    it('hides email, phone, website and hours when they are not configured, with no placeholders', () => {
      renderApp('/support');
      const section = screen.getByRole('region', { name: 'Contact Support' });
      expect(section.querySelectorAll('.contact-card')).toHaveLength(1);
      expect(within(section).queryByText('Email')).not.toBeInTheDocument();
      expect(within(section).queryByText('Phone')).not.toBeInTheDocument();
      expect(within(section).queryByText('Website')).not.toBeInTheDocument();
      expect(within(section).queryByText('Support hours')).not.toBeInTheDocument();
      expect(section.textContent).not.toMatch(/undefined|null|\{|N\/A|TBD|—/);
    });

    it('shows each optional field only when configured', () => {
      renderApp('/support', [], {
        VITE_SUPPORT_EMAIL: 'help@example.com',
        VITE_SUPPORT_WEBSITE: 'https://support.example.com',
        VITE_SUPPORT_HOURS: 'Sun-Thu, 9:00-17:00',
      });
      const section = screen.getByRole('region', { name: 'Contact Support' });
      expect(section.querySelectorAll('.contact-card')).toHaveLength(4);
      expect(within(section).getByRole('link', { name: /Email.*help@example\.com/s })).toHaveAttribute('href', 'mailto:help@example.com');
      const site = within(section).getByRole('link', { name: /Website.*support\.example\.com.*opens in a new tab/s });
      expect(site).toHaveAttribute('href', 'https://support.example.com');
      expect(site).toHaveAttribute('target', '_blank');
      expect(site.getAttribute('rel')).toContain('noopener');
      expect(within(section).getByText('Support hours')).toBeInTheDocument();
      expect(within(section).getByText('Sun-Thu, 9:00-17:00')).toBeInTheDocument();
      expect(within(section).queryByText('Phone')).not.toBeInTheDocument();
    });

    it('rejects an insecure support website and an invalid email', () => {
      renderApp('/support', [], { VITE_SUPPORT_WEBSITE: 'http://insecure.example', VITE_SUPPORT_EMAIL: 'nope' });
      const section = screen.getByRole('region', { name: 'Contact Support' });
      expect(section.querySelectorAll('.contact-card')).toHaveLength(1);
    });

    it('works with WhatsApp removed: other fields remain', () => {
      renderApp('/support', [], { VITE_SUPPORT_WHATSAPP: '', VITE_SUPPORT_EMAIL: 'help@example.com' });
      expect(whatsappLinks()).toHaveLength(0);
      expect(screen.getByRole('link', { name: /Email.*help@example\.com/s })).toBeInTheDocument();
    });

    it('uses the Arabic hours text and labels in Arabic', () => {
      localStorage.setItem('wazzan.language', 'ar');
      renderApp('/support', [], { VITE_SUPPORT_HOURS: 'Sun-Thu', VITE_SUPPORT_HOURS_AR: 'الأحد إلى الخميس' });
      const section = screen.getByRole('region', { name: 'تواصل مع الدعم' });
      expect(within(section).getByRole('link', { name: /واتساب.*افتح واتساب.*يفتح في تبويب جديد/s })).toHaveAttribute('href', WA);
      expect(within(section).getByText('الأحد إلى الخميس')).toBeInTheDocument();
      expect(document.documentElement.dir).toBe('rtl');
    });
  });

  describe('number display', () => {
    it('does not show the phone number as text outside the Support page', () => {
      for (const route of ['/', '/about', '/privacy', '/terms', '/features']) {
        const { unmount } = renderApp(route);
        expect(document.body.textContent, route).not.toContain('01015550404');
        expect(document.body.textContent, route).not.toContain('201015550404');
        unmount();
      }
    });
  });

  describe('floating button', () => {
    it('is present on every page with an accessible name and the direct link', () => {
      for (const route of ['/', '/download', '/support']) {
        const { unmount } = renderApp(route);
        const fab = document.querySelector('.whatsapp-fab') as HTMLAnchorElement;
        expect(fab.getAttribute('href')).toBe(WA);
        expect(fab).toHaveAccessibleName('Contact Wazzan support on WhatsApp (opens in a new tab)');
        unmount();
      }
    });
    it('is not rendered when WhatsApp is not configured', () => {
      renderApp('/', [], { VITE_SUPPORT_WHATSAPP: '' });
      expect(document.querySelector('.whatsapp-fab')).toBeNull();
      expect(whatsappLinks()).toHaveLength(0);
    });
    it('uses the Arabic accessible name', () => {
      localStorage.setItem('wazzan.language', 'ar');
      renderApp('/');
      expect(document.querySelector('.whatsapp-fab')).toHaveAccessibleName('تواصل مع دعم وزّان عبر واتساب (يفتح في تبويب جديد)');
    });
  });

  it('About page has a WhatsApp contact card', () => {
    renderApp('/about');
    const section = screen.getByRole('region', { name: 'Get in touch' });
    expect(within(section).getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', WA);
  });
});

describe('Footer links', () => {
  it('links to the Privacy Policy, Terms & Conditions and WhatsApp in English', () => {
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'Legal' });
    expect(within(nav).getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy');
    expect(within(nav).getByRole('link', { name: 'Terms & Conditions' })).toHaveAttribute('href', '/terms');
    expect(within(nav).getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', WA);
  });

  it('links in Arabic', () => {
    localStorage.setItem('wazzan.language', 'ar');
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'قانوني' });
    expect(within(nav).getByRole('link', { name: 'سياسة الخصوصية' })).toHaveAttribute('href', '/privacy');
    expect(within(nav).getByRole('link', { name: 'الشروط والأحكام' })).toHaveAttribute('href', '/terms');
    expect(within(nav).getByRole('link', { name: /واتساب/ })).toHaveAttribute('href', WA);
  });

  it('navigates to the legal pages from the footer', async () => {
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'Legal' });
    await userEvent.click(within(nav).getByRole('link', { name: 'Privacy Policy' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeInTheDocument();
    expect(document.title).toBe('Privacy Policy | Wazzan');
    await userEvent.click(within(screen.getByRole('navigation', { name: 'Legal' })).getByRole('link', { name: 'Terms & Conditions' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Terms & Conditions' })).toBeInTheDocument();
  });

  it('omits the footer WhatsApp link when not configured', () => {
    renderApp('/', [], { VITE_SUPPORT_WHATSAPP: '' });
    const nav = screen.getByRole('navigation', { name: 'Legal' });
    expect(within(nav).queryByRole('link', { name: /WhatsApp/ })).not.toBeInTheDocument();
    expect(within(nav).getAllByRole('link')).toHaveLength(2);
  });
});
