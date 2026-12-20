import { describe, expect, it } from 'vitest';
import { detectLanguageOffline } from '../src/lib/language';
import { inspectUnicode } from '../src/lib/unicode';
import { FANCY_STYLES, cleanText, fancyText, reverseChars, reverseWordOrder, slugifyLines } from '../src/lib/transform';
import { EXTERNAL_TOOLS, TEXT_TOOLS, getTool } from '../src/lib/registry';

describe('language detector', () => {
  it('detects English and Hindi', () => {
    expect(detectLanguageOffline('This language detector runs offline in your browser without sending text anywhere.')[0]?.iso1).toBe('en');
    expect(detectLanguageOffline('यह उपकरण पूरी तरह आपके ब्राउज़र में चलता है और आपका डेटा कहीं नहीं भेजा जाता।')[0]?.iso1).toBe('hi');
  });
  it('returns nothing for short text', () => {
    expect(detectLanguageOffline('hi')).toEqual([]);
  });
  it('respects the limit', () => {
    expect(detectLanguageOffline('Esta herramienta detecta el idioma directamente en tu navegador.', 3).length).toBeLessThanOrEqual(3);
  });
});

describe('unicode inspector', () => {
  it('reports code point, UTF-8 and escapes', () => {
    const [r] = inspectUnicode('₹');
    expect(r?.codePoint).toBe('U+20B9');
    expect(r?.utf8Hex).toBe('E2 82 B9');
    expect(r?.htmlEntity).toBe('&#x20B9;');
    expect(r?.jsEscape).toBe('\\u20B9');
  });
  it('uses brace escapes above the BMP', () => {
    expect(inspectUnicode('😀')[0]?.jsEscape).toBe('\\u{1F600}');
  });
  it('flags a zero-width space as invisible', () => {
    const rows = inspectUnicode('a\u200Bb');
    expect(rows.map((r) => r.invisible)).toEqual([false, true, false]);
  });
  it('applies the limit', () => {
    expect(inspectUnicode('abcdef', 3).length).toBe(3);
  });
});

describe('text cleaner', () => {
  it('strips HTML and collapses spaces', () => {
    expect(cleanText('<p>a   b</p>', { stripHtml: true, collapse: true, trim: true })).toBe('a b\n');
  });
  it('makes punctuation plain and removes hidden characters', () => {
    expect(cleanText('\u201Cx\u201D y\u200Bz', { plainPunctuation: true })).toBe('"x" yz');
  });
  it('leaves text alone with no rules', () => {
    expect(cleanText(' a  b ', {})).toBe(' a  b ');
  });
  it('removes blank lines', () => {
    expect(cleanText('a\n\n\nb', { removeBlank: true })).toBe('a\nb');
  });
});

describe('slug generator', () => {
  it('slugifies each line', () => {
    expect(slugifyLines('Café & Bakery\nWhat is GST?')).toBe('cafe-and-bakery\nwhat-is-gst');
  });
  it('uses the separator and max length', () => {
    expect(slugifyLines('Hello big world', { separator: '_', maxLength: 10 })).toBe('hello_big');
  });
});

describe('fancy text', () => {
  it('makes bold letters', () => {
    const bold = FANCY_STYLES.find((s) => s.id.toLowerCase().includes('bold'));
    expect(bold).toBeDefined();
    expect(fancyText('A', bold!.id)).not.toBe('A');
  });
  it('reverses letters and words', () => {
    expect(reverseChars('abc')).toBe('cba');
    expect(reverseWordOrder('one two')).toBe('two one');
  });
});

describe('registry for new tools', () => {
  it('registers all five tools with valid related links', () => {
    for (const slug of ['language-detector', 'unicode-inspector', 'text-cleaner', 'slug-generator', 'fancy-text']) {
      const t = getTool(slug);
      expect(t).toBeDefined();
      for (const r of t!.related) expect(getTool(r)).toBeDefined();
    }
    expect(new Set(TEXT_TOOLS.map((t) => t.slug)).size).toBe(TEXT_TOOLS.length);
  });
  it('links text to speech instead of a copy', () => {
    expect(getTool('text-to-speech')).toBeUndefined();
    // The live text-to-speech page is in the audio tools (/tools/media/tts/ returns 404).
    expect(EXTERNAL_TOOLS.map((t) => t.href)).toContain('/tools/audio/text-to-speech/');
    expect(EXTERNAL_TOOLS.map((t) => t.href)).not.toContain('/tools/media/tts/');
  });
});
