import { Link } from 'react-router-dom';
import { NAV_ORDER, ROUTES } from '@/shared/constants/routes';
import { assetUrl } from '@/shared/utils/assetUrl';
import { useServices } from '../providers/ServicesProvider';
import { useI18n } from '../providers/I18nProvider';

export function Footer() {
  const { t } = useI18n();
  const { config } = useServices();
  const half = Math.ceil(NAV_ORDER.length / 2);
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <div className="site-footer__brand">
            <img src={assetUrl('brand/App-Icon.png')} alt="" width={36} height={36} />
            <strong>{t.brand.name}</strong>
          </div>
          <p>{t.brand.tagline}</p>
        </div>
        <nav aria-label={t.footer.explore}>
          <h2>{t.footer.explore}</h2>
          <ul>{NAV_ORDER.slice(0, half).map((k) => <li key={k}><Link to={ROUTES[k]}>{t.nav[k]}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t.footer.resources}>
          <h2>{t.footer.resources}</h2>
          <ul>{NAV_ORDER.slice(half).map((k) => <li key={k}><Link to={ROUTES[k]}>{t.nav[k]}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="container site-footer__legal">
        <bdi>© {new Date().getFullYear()} {config.companyName || t.brand.name}.</bdi> {t.footer.rights}
      </div>
    </footer>
  );
}
