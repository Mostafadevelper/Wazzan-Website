import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';
import { assetUrl } from '@/shared/utils/assetUrl';
import { AppWindow } from '../components/AppWindow';
import { FeatureGrid } from '../components/FeatureGrid';
import { Logo } from '../components/Logo';
import { Reveal } from '../components/Reveal';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { SectionHeader } from '../components/SectionHeader';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function HomePage() {
  const { t, language } = useI18n();
  usePageMeta(t.pages.home.title, t.pages.home.description);
  const isAr = language === 'ar';

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <Logo className="hero__logo" height={72} />
            <p className="eyebrow">{t.home.eyebrow}</p>
            <h1 id="hero-title">{t.home.title}</h1>
            <p className="lead">{t.home.lead}</p>
            <div className="hero__actions">
              <Link to={ROUTES.download} className="btn btn--primary btn--lg">{t.common.download}</Link>
              <Link to={ROUTES.features} className="btn btn--secondary btn--lg">{t.common.exploreFeatures}</Link>
            </div>
            <ul className="hero__points" role="list">
              {t.home.points.map((p) => (
                <li key={p}><Check size={16} strokeWidth={2.5} aria-hidden="true" /> {p}</li>
              ))}
            </ul>
          </div>
          <div className="hero__visual">
            <AppWindow title={t.home.windowTitle}>
              <img
                src={assetUrl(isAr ? 'screenshots/dashboard-ar.png' : 'screenshots/dashboard-en.png')}
                alt={isAr ? t.home.shotAltAr : t.home.shotAlt}
                width={1440}
                height={900}
                fetchPriority="high"
                decoding="async"
              />
            </AppWindow>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-features">
        <div className="container">
          <SectionHeader id="home-features" eyebrow={t.features.eyebrow} title={t.features.title} lead={t.features.lead} />
          <FeatureGrid />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="home-shots">
        <div className="container">
          <SectionHeader id="home-shots" eyebrow={t.screenshots.eyebrow} title={t.screenshots.title} lead={t.screenshots.lead} />
          <ScreenshotGallery />
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <Reveal className="container cta-band__inner">
          <div>
            <h2 id="cta-title">{t.home.ctaTitle}</h2>
            <p>{t.home.ctaBody}</p>
          </div>
          <Link to={ROUTES.download} className="btn btn--light btn--lg">
            {t.common.download} <ArrowRight size={18} className="flip" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
