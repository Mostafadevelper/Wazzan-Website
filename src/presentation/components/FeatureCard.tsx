import type { LucideIcon } from 'lucide-react';

export function FeatureCard({ icon: Icon, title, body, level = 3 }: { icon: LucideIcon; title: string; body: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <article className="feature-card">
      <span className="feature-card__icon" aria-hidden="true"><Icon size={22} strokeWidth={1.9} /></span>
      <Heading className="h3">{title}</Heading>
      <p>{body}</p>
    </article>
  );
}
