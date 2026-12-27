import type { AnchorHTMLAttributes } from 'react';

/** Link that opens in a new tab with the secure attributes: no access to window.opener and no referrer. */
export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
