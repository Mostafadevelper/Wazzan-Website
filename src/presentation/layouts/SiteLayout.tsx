import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { WhatsAppFloatingButton } from '../components/WhatsAppFloatingButton';
import { useI18n } from '../providers/I18nProvider';

export function SiteLayout() {
  const { t } = useI18n();
  const { pathname } = useLocation();

  const first = useRef(true);

  // On client-side navigation, scroll to top and move focus to the page content (not on first load).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo?.({ top: 0 });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        {t.common.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
