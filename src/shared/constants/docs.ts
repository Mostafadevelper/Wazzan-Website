/**
 * Documentation registry. Add `href` and set status to 'published' when a guide exists;
 * the Docs page then turns the card into a link automatically.
 */
export interface DocEntry {
  id: string;
  status: 'planned' | 'published';
  href?: string;
}

export const DOC_ENTRIES: readonly DocEntry[] = [
  { id: 'getting-started', status: 'planned' },
  { id: 'installation', status: 'planned' },
  { id: 'weighing', status: 'planned' },
  { id: 'vehicles', status: 'planned' },
  { id: 'reports', status: 'planned' },
  { id: 'settings', status: 'planned' },
  { id: 'backup', status: 'planned' },
  { id: 'troubleshooting', status: 'planned' },
];
