import { BarChart3, DatabaseBackup, Languages, Printer, ScrollText, ShieldCheck, SlidersHorizontal, Truck, Users, Wallet, WifiOff, Scale, type LucideIcon } from 'lucide-react';
import { useI18n } from '../providers/I18nProvider';
import { FeatureCard } from './FeatureCard';
import { Reveal } from './Reveal';

const ICONS: Record<string, LucideIcon> = {
  weighing: Scale,
  master: Truck,
  rules: SlidersHorizontal,
  payments: Wallet,
  accounts: Users,
  tickets: Printer,
  reports: BarChart3,
  audit: ScrollText,
  roles: ShieldCheck,
  backup: DatabaseBackup,
  offline: WifiOff,
  language: Languages,
};

/** `headingLevel` is 3 under a section heading (home) and 2 directly under the page h1. */
export function FeatureGrid({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const { t } = useI18n();
  return (
    <div className="feature-grid">
      {t.features.items.map((item, i) => (
        <Reveal key={item.id} delay={(i % 3) * 70}>
          <FeatureCard icon={ICONS[item.id] ?? Scale} title={item.title} body={item.body} level={headingLevel} />
        </Reveal>
      ))}
    </div>
  );
}
