import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../providers/I18nProvider';

export function NotFoundPage() {
  const { t } = useI18n();
  usePageMeta(t.pages.notFound.title, t.pages.notFound.description);
  return (
    <section className="section page-top">
      <div className="container center">
        <h1>{t.common.notFoundTitle}</h1>
        <p className="lead">{t.common.notFoundBody}</p>
        <Link to={ROUTES.home} className="btn btn--primary">{t.common.backHome}</Link>
      </div>
    </section>
  );
}
