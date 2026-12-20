// Build-output check for the shared kit shell. Run `pnpm build` first: it reads out/tools/text/.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { EXTERNAL_TOOLS, TEXT_TOOLS } from '../src/lib/registry';

const out = fileURLToPath(new URL('../out/tools/text/', import.meta.url));
function page(path: string): string {
  const file = `${out}${path}index.html`;
  if (!existsSync(file)) throw new Error(`${file} is missing. Run pnpm build first.`);
  return readFileSync(file, 'utf8');
}
const header = (html: string): string => html.match(/<header data-oriz-header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = (html: string): string => html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
const sidebar = (html: string): string => html.match(/<nav aria-label="Text tools" class="hidden w-56[\s\S]*?<\/nav>/)?.[0] ?? '';

describe.each([
  ['home', ''],
  ['tool page', 'word-counter/'],
])('kit shell on the %s', (_name, path) => {
  const html = page(path);
  it('has a plain header: no pills, nothing sticky, one "Tools" label at most', () => {
    const h = header(html);
    expect(h).not.toBe('');
    expect(h).not.toContain('rounded-full');
    expect(h).not.toMatch(/\bsticky\b/);
    const desktopNav = h.match(/<nav aria-label="Sections" [\s\S]*?<\/nav>/)?.[0] ?? '';
    expect(desktopNav).not.toBe('');
    expect(desktopNav.match(/>\s*Tools\s*</g) ?? []).toHaveLength(0);
    expect(desktopNav).toContain('More tools');
  });
  it('uses the kit page frame and a sidebar with every text tool', () => {
    expect(html).toContain('data-oriz-frame-grid');
    const s = sidebar(html);
    expect(s).not.toBe('');
    expect(s).toContain('data-oriz-sidebar-heading');
    for (const t of TEXT_TOOLS) expect(s).toContain(`href="/tools/text/${t.slug}/"`);
  });
  it('uses the kit footer with AGPL-3.0-or-later and Cookies', () => {
    const f = footer(html);
    expect(f).toContain('AGPL-3.0-or-later');
    expect(f).toContain('>Cookies<');
    expect(f).not.toMatch(/\bMIT\b/);
    expect(f).not.toContain('Cookie policy');
  });
});

describe('tool page sidebar', () => {
  it('marks the current tool', () => {
    expect(sidebar(page('word-counter/'))).toMatch(/href="\/tools\/text\/word-counter\/" aria-current="page"/);
  });
});

describe('home cards', () => {
  it('uses kit link cards with a description for every tool and the external tools', () => {
    const html = page('');
    const cards = html.match(/data-oriz-card-description/g) ?? [];
    expect(cards.length).toBe(TEXT_TOOLS.length + EXTERNAL_TOOLS.length);
    expect(html).toContain('href="/tools/audio/text-to-speech/"');
  });
});
