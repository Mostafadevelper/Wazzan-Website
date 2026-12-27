import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  as?: 'h1' | 'h2';
  id?: string;
}

export function SectionHeader({ eyebrow, title, lead, as: Tag = 'h2', id }: Props) {
  return (
    <header className="section-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id}>{title}</Tag>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}
