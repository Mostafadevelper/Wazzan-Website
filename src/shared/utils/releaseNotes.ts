export type NoteBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

const stripInline = (s: string) =>
  s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]+/g, '').trim();

/**
 * Turns GitHub markdown release notes into a few safe plain-text blocks.
 * Nothing is rendered as HTML, so notes cannot inject markup.
 */
export function parseReleaseNotes(markdown: string): NoteBlock[] {
  const blocks: NoteBlock[] = [];
  let list: string[] | null = null;
  const flush = () => {
    if (list?.length) blocks.push({ type: 'list', items: list });
    list = null;
  };
  for (const raw of markdown.replace(/\r/g, '').split('\n')) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    const heading = /^#{1,6}\s+(.*)$/.exec(line);
    const item = /^[-*+]\s+(.*)$/.exec(line);
    if (heading) {
      flush();
      const text = stripInline(heading[1]);
      if (text) blocks.push({ type: 'heading', text });
    } else if (item) {
      (list ??= []).push(stripInline(item[1]));
    } else {
      flush();
      const text = stripInline(line);
      if (text) blocks.push({ type: 'paragraph', text });
    }
  }
  flush();
  return blocks;
}
