import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HEADER_NAV, ROUTES } from '@/shared/constants/routes';
import { themeControlsEnabled } from '@/shared/constants/theme';
import { useI18n } from '../providers/I18nProvider';
import { AccentPicker } from './AccentPicker';
import { AppearancePicker } from './AppearancePicker';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to={ROUTES.home} className="site-header__brand" aria-label={`${t.brand.name} – ${t.nav.home}`}>
          <Logo height={40} />
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>

        <nav id="primary-nav" className={`site-nav ${open ? 'is-open' : ''}`} aria-label={t.nav.primary}>
          <ul>
            {/* Download is the call-to-action button below. `end` keeps Home from matching every page. */}
            {HEADER_NAV.map((key) => (
              <li key={key}>
                <NavLink to={ROUTES[key]} end={key === 'home'} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="site-nav__tools">
            {/* Hidden for now (see shared/constants/theme.ts). Set VITE_THEME_CONTROLS_ENABLED=true to bring them back. */}
            {themeControlsEnabled() && (
              <>
                <AppearancePicker />
                <AccentPicker />
              </>
            )}
            <LanguageSwitcher />
            <Link to={ROUTES.download} className="btn btn--primary btn--sm">{t.nav.download}</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
