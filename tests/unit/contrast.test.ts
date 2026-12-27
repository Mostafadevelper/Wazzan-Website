import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * WCAG 2.x contrast of the design tokens in both appearances and every accent.
 * Tokens are read from tokens.css so the test fails if someone edits a color badly.
 */
const css = readFileSync(join(process.cwd(), 'src/presentation/styles/tokens.css'), 'utf8');

type RGB = [number, number, number];
const hex = (h: string): RGB => {
  const v = h.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as RGB;
};
const lum = ([r, g, b]: RGB) => {
  const f = (c: number) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a: RGB, b: RGB) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (a: RGB, b: RGB, t: number): RGB => a.map((c, i) => Math.round(c * (1 - t) + b[i] * t)) as RGB; // toward b by t

function block(selector: string): string {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`no ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}
function vars(selector: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of block(selector).matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) out[m[1]] = m[2];
  return out;
}

const ACCENTS = ['violet', 'blue', 'emerald', 'orange', 'rose'] as const;
const accent = (id: string) => vars(id === 'violet' ? ":root,\n[data-accent='violet']" : `[data-accent='${id}']`);
const light = vars(':root {\n  color-scheme: light;');
const dark = vars("[data-theme='dark']");
const MIN = 4.5;
const white: RGB = [255, 255, 255];

describe('contrast: sidebar family (identical in both appearances)', () => {
  const sidebar = hex('#2a1b38');
  it('uses the mandatory sidebar color', () => expect(light.sidebar).toBe('#2a1b38'));
  it('keeps text readable on it', () => {
    expect(ratio(hex(light['sidebar-item']), sidebar)).toBeGreaterThanOrEqual(MIN);
    expect(ratio(hex(light['sidebar-muted']), sidebar)).toBeGreaterThanOrEqual(MIN);
    expect(ratio(white, sidebar)).toBeGreaterThanOrEqual(MIN);
  });
  it.each(ACCENTS)('accent text %s on the sidebar band', (id) => {
    expect(ratio(hex(accent(id)['a-text-dark']), sidebar)).toBeGreaterThanOrEqual(MIN);
  });
});

describe.each([['light', light], ['dark', dark]] as const)('contrast: %s appearance', (name, t) => {
  const v = (k: string): RGB => hex(t[k] ?? light[k]);
  const bgs = ['bg', 'surface', 'surface-tint'];

  it.each(bgs)('body and muted text on %s', (bg) => {
    expect(ratio(v('ink'), v(bg))).toBeGreaterThanOrEqual(7);
    expect(ratio(v('ink-muted'), v(bg))).toBeGreaterThanOrEqual(MIN);
  });
  it('muted text on soft neutral fills', () => {
    expect(ratio(v('ink-muted'), v('neutral-soft'))).toBeGreaterThanOrEqual(MIN);
  });
  it.each([['ok', 'ok-soft'], ['warn', 'warn-soft'], ['danger', 'danger-soft']])('%s on %s', (fg, bg) => {
    expect(ratio(v(fg), v(bg))).toBeGreaterThanOrEqual(MIN);
  });
  it.each([['ok', 'surface'], ['warn', 'surface'], ['danger', 'surface']])('%s text on %s', (fg, bg) => {
    expect(ratio(v(fg), v(bg))).toBeGreaterThanOrEqual(MIN);
  });

  describe.each(ACCENTS)('accent %s', (id) => {
    const a = accent(id);
    const onLight = hex(name === 'dark' ? a['a-text-dark'] : a['a-text-light']);
    const surface = v('surface');
    const soft = name === 'dark' ? mix(hex(a['a-primary']), hex('#1c1a27'), 0.75) : hex(a['a-soft']);
    const info = name === 'dark' ? mix(hex(a['a-primary']), hex('#1c1a27'), 0.82) : hex(a['a-info-soft']);

    it('links and eyebrows (text-on-surface) are readable on bg, surface, tint, soft and info fills', () => {
      for (const bg of [v('bg'), surface, v('surface-tint'), soft, info]) {
        expect(ratio(onLight, bg)).toBeGreaterThanOrEqual(MIN);
      }
    });
    it('white text on the primary and hover fills', () => {
      expect(ratio(white, hex(a['a-primary']))).toBeGreaterThanOrEqual(MIN);
      expect(ratio(white, hex(a['a-hover']))).toBeGreaterThanOrEqual(MIN);
    });
  });
});
