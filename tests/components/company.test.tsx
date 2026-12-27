import { screen, within } from '@testing-library/react';
import { loadConfig } from '@/config/appConfig';
import { renderApp } from '../helpers/renderApp';

const year = String(new Date().getFullYear());

describe('Company name is optional', () => {
  it('defaults to empty', () => {
    expect(loadConfig({}).companyName).toBe('');
    expect(loadConfig({ VITE_COMPANY_NAME: '   ' }).companyName).toBe('');
  });

  it('does not show any company in the footer, About or Support when not configured', () => {
    for (const route of ['/', '/about', '/support']) {
      const { unmount } = renderApp(route);
      expect(document.body.textContent).not.toMatch(/Fourneso/i);
      expect(document.body.textContent).not.toMatch(/developed by/i);
      expect(document.body.textContent).not.toMatch(/\{company\}/);
      unmount();
    }
  });

  it('shows a clean copyright line without double spaces or stray punctuation', () => {
    renderApp('/');
    const legal = document.querySelector('.site-footer__legal') as HTMLElement;
    expect(legal.textContent).toBe(`© ${year} Wazzan. All rights reserved.`);
  });

  it('omits the Support company card and the About company sentence', () => {
    renderApp('/support');
    expect(screen.queryByRole('heading', { name: 'Company' })).not.toBeInTheDocument();
    expect(document.querySelectorAll('.support-grid > article')).toHaveLength(3);
  });

  it('shows the company everywhere when configured', () => {
    renderApp('/support', [], { VITE_COMPANY_NAME: 'Acme Weighing Ltd' });
    expect(screen.getByRole('heading', { name: 'Company' })).toBeInTheDocument();
    expect(screen.getByText('Wazzan is developed by Acme Weighing Ltd.')).toBeInTheDocument();
    expect(document.querySelector('.site-footer__legal')?.textContent).toBe(`© ${year} Acme Weighing Ltd. All rights reserved.`);
  });

  it('shows the company on the About page when configured', () => {
    renderApp('/about', [], { VITE_COMPANY_NAME: 'Acme Weighing Ltd' });
    const about = screen.getByRole('main');
    expect(within(about).getByText('Wazzan is developed by Acme Weighing Ltd.')).toBeInTheDocument();
  });
});
