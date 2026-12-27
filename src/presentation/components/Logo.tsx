import { assetUrl } from '@/shared/utils/assetUrl';
import { useI18n } from '../providers/I18nProvider';

/** Official logo. Arabic visitors get the Arabic wordmark. Both are designed for light backgrounds. */
export function Logo({ className, height = 44 }: { className?: string; height?: number }) {
  const { language } = useI18n();
  const file = language === 'ar' ? 'brand/Wazzan-Sidebar-Logo-Arabic-RTL.png' : 'brand/Wazzan-Sidebar-Logo-Transparent.png';
  const ratio = language === 'ar' ? 640 / 220 : 640 / 204;
  return (
    <img
      className={className ? `logo ${className}` : 'logo'}
      src={assetUrl(file)}
      alt="Wazzan"
      height={height}
      width={Math.round(height * ratio)}
      decoding="async"
      style={{ height, width: 'auto', maxWidth: '100%' }}
    />
  );
}
