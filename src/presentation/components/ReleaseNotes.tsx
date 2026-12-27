import { useMemo } from 'react';
import { parseReleaseNotes } from '@/shared/utils/releaseNotes';

/** Renders release notes as plain text blocks. Never injects HTML. */
export function ReleaseNotes({ markdown, empty }: { markdown: string; empty: string }) {
  const blocks = useMemo(() => parseReleaseNotes(markdown), [markdown]);
  if (!blocks.length) return <p className="muted">{empty}</p>;
  return (
    <div className="notes" dir="auto">
      {blocks.map((b, i) =>
        b.type === 'heading' ? <h4 key={i}>{b.text}</h4>
        : b.type === 'list' ? <ul key={i}>{b.items.map((item, j) => <li key={j}>{item}</li>)}</ul>
        : <p key={i}>{b.text}</p>,
      )}
    </div>
  );
}
