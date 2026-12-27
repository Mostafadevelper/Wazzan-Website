import type { ReactNode } from 'react';

/** Neutral window frame around a genuine screenshot. The screenshot itself is never altered. */
export function AppWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="app-window">
      <div className="app-window__bar" aria-hidden="true">
        <span /><span /><span />
        <b>{title}</b>
      </div>
      {children}
    </figure>
  );
}
