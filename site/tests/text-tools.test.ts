import { describe, expect, it } from 'vitest';
import { compareLines, compareWords, formatUnifiedDiff } from '../src/lib/diff';
import { docStats, exportHtmlDocument, extractToc, headingSlug } from '../src/lib/markdown';
import { estimateAvailability, generateNames, makeRng, scoreName } from '../src/lib/names';
import { fleschBand, formatMinutes, readability, textStats, topWords } from '../src/lib/stats';
import { CASES, convertCase, dedupeLines, findReplace, lorem, numberLines, sortLines } from '../src/lib/transform';
import { INDIC_SCRIPTS, transliterateIndic } from '../src/lib/transliterate';
import { TEXT_TOOLS, getTool, relatedTools } from '../src/lib/registry';

describe('word counter', () => {
  it('counts words, sentences and paragraphs', () => {
    const s = textStats('Hello world. This is a test.\n\nSecond paragraph here.');
    expect(s.words).toBe(9);
    expect(s.sentences).toBe(3);
    expect(s.paragraphs).toBe(2);
  });
  it('counts an emoji as one character', () => {
    expect(textStats('a😀b').characters).toBe(3);
  });
  it('returns zeros for empty text', () => {
    const s = textStats('');
    expect(s.words).toBe(0);
    expect(s.characters).toBe(0);
    expect(s.lines).toBe(0);
  });
  it('ranks top words and hides stop words', () => {
    const top = topWords('apple apple banana the the the', 5, true);
    expect(top[0]?.word).toBe('apple');
    expect(top.some(w => w.word === 'the')).toBe(false);
  });
  it('formats minutes', () => {
    expect(formatMinutes(0)).toBe('0 min');
    expect(formatMinutes(1.5)).toBe('1 min 30 sec');
  });
});

describe('case converter', () => {
  it('converts the basic cases', () => {
    expect(convertCase('Hello World', 'upper')).toBe('HELLO WORLD');
    expect(convertCase('Hello World', 'lower')).toBe('hello world');
    expect(convertCase('hello world', 'camel')).toBe('helloWorld');
    expect(convertCase('hello world', 'pascal')).toBe('HelloWorld');
    expect(convertCase('helloWorld', 'snake')).toBe('hello_world');
    expect(convertCase('hello world', 'kebab')).toBe('hello-world');
    expect(convertCase('hello world', 'constant')).toBe('HELLO_WORLD');
  });
  it('keeps small words lower in title case', () => {
    expect(convertCase('the lord of the rings', 'title')).toBe('The Lord of the Rings');
  });
  it('converts sentence case', () => {
    expect(convertCase('HELLO there. HOW are you?', 'sentence')).toBe('Hello there. How are you?');
  });
  it('converts identifier cases per line', () => {
    expect(convertCase('one two\nthree four', 'snake')).toBe('one_two\nthree_four');
  });
  it('throws on an unknown case', () => {
    expect(() => convertCase('x', 'nope' as never)).toThrow();
  });
  it('lists every case once', () => {
    expect(new Set(CASES.map(c => c.id)).size).toBe(CASES.length);
  });
});

describe('text diff', () => {
  it('marks added and removed lines', () => {
    const r = compareLines('a\nb\nc', 'a\nx\nc');
    expect(r.added).toBe(1);
    expect(r.removed).toBe(1);
    expect(r.unchanged).toBe(2);
  });
  it('reports no changes for equal text', () => {
    const r = compareLines('same\ntext', 'same\ntext');
    expect(r.added + r.removed).toBe(0);
  });
  it('can ignore case', () => {
    const r = compareLines('Hello', 'hello', { ignoreCase: true });
    expect(r.added + r.removed).toBe(0);
  });
  it('diffs words', () => {
    const spans = compareWords('the quick fox', 'the slow fox');
    expect(spans.some(s => s.kind === 'add' && s.text.includes('slow'))).toBe(true);
    expect(spans.some(s => s.kind === 'del' && s.text.includes('quick'))).toBe(true);
  });
  it('formats a unified diff', () => {
    const out = formatUnifiedDiff(compareLines('a\nb', 'a\nc'), true);
    expect(out).toContain('- b');
    expect(out).toContain('+ c');
  });
});

describe('markdown editor helpers', () => {
  it('extracts a table of contents and skips code fences', () => {
    const toc = extractToc('# One\n\n```\n# not a heading\n```\n\n## Two');
    expect(toc.map(t => t.text)).toEqual(['One', 'Two']);
    expect(toc[1]?.level).toBe(2);
  });
  it('makes unique heading slugs', () => {
    const seen = new Map<string, number>();
    expect(headingSlug('Hello World', seen)).toBe('hello-world');
    expect(headingSlug('Hello World', seen)).toBe('hello-world-1');
  });
  it('computes document stats', () => {
    const s = docStats('one two three\nfour');
    expect(s.words).toBe(4);
    expect(s.lines).toBe(2);
  });
  it('escapes the title in exported HTML', () => {
    const html = exportHtmlDocument('A <b> & c', '<p>x</p>');
    expect(html).toContain('<title>A &lt;b&gt; &amp; c</title>');
    expect(html).toContain('<p>x</p>');
  });
});

describe('readability', () => {
  it('returns null when there are no words', () => {
    expect(readability('')).toBeNull();
  });
  it('scores simple text as easier than complex text', () => {
    const easy = readability('The cat sat on the mat. The dog ran to the park. We like to play.');
    const hard = readability(
      'Notwithstanding considerable organizational complexity, institutional administrators implemented comprehensive interdepartmental communication methodologies.',
    );
    expect(easy).not.toBeNull();
    expect(hard).not.toBeNull();
    expect((easy?.fleschEase ?? 0) > (hard?.fleschEase ?? 100)).toBe(true);
    expect((easy?.consensusGrade ?? 99) < (hard?.consensusGrade ?? 0)).toBe(true);
  });
  it('maps scores to bands', () => {
    expect(fleschBand(95)).toContain('Very easy');
    expect(fleschBand(10)).toContain('Very difficult');
  });
});

describe('indic transliterate', () => {
  it('converts ITRANS to Devanagari', () => {
    expect(transliterateIndic('namaste', 'itrans', 'devanagari')).toBe('नमस्ते');
  });
  it('converts Devanagari to IAST', () => {
    expect(transliterateIndic('नमस्ते', 'devanagari', 'iast')).toBe('namaste');
  });
  it('returns the input when scripts match, and empty for empty text', () => {
    expect(transliterateIndic('abc', 'itrans', 'itrans')).toBe('abc');
    expect(transliterateIndic('', 'itrans', 'devanagari')).toBe('');
  });
  it('lists scripts', () => {
    expect(INDIC_SCRIPTS.length).toBeGreaterThan(8);
  });
});

describe('lines tool', () => {
  it('removes duplicate lines and keeps the first', () => {
    expect(dedupeLines('a\nb\na\nc\nb')).toEqual({ text: 'a\nb\nc', removed: 2 });
  });
  it('ignores case when asked', () => {
    expect(dedupeLines('A\na', { caseInsensitive: true }).text).toBe('A');
  });
  it('sorts numerically and descending', () => {
    expect(sortLines('10\n2\n1', { numeric: true })).toBe('1\n2\n10');
    expect(sortLines('a\nc\nb', { descending: true })).toBe('c\nb\na');
  });
  it('numbers lines', () => {
    expect(numberLines('a\nb')).toBe('1. a\n2. b');
  });
});

describe('find and replace', () => {
  it('replaces plain text and counts matches', () => {
    expect(findReplace('a.b.c', '.', '-')).toEqual({ text: 'a-b-c', count: 2 });
  });
  it('supports regex capture groups', () => {
    const r = findReplace('98765 43210', '(\\d{5}) (\\d{5})', '$1-$2', { regex: true });
    expect(r.text).toBe('98765-43210');
    expect(r.count).toBe(1);
  });
  it('matches whole words only', () => {
    expect(findReplace('cat concat cat', 'cat', 'dog', { wholeWord: true }).text).toBe('dog concat dog');
  });
  it('reports an invalid pattern and keeps the text', () => {
    const r = findReplace('abc', '(', 'x', { regex: true });
    expect(r.error).toBeTruthy();
    expect(r.text).toBe('abc');
  });
  it('does nothing for an empty search', () => {
    expect(findReplace('abc', '', 'x')).toEqual({ text: 'abc', count: 0 });
  });
});

describe('lorem ipsum', () => {
  it('starts with the classic line', () => {
    expect(lorem({ unit: 'paragraphs', count: 1, rand: makeRng(1) }).startsWith('Lorem ipsum dolor sit amet')).toBe(
      true,
    );
  });
  it('makes the requested number of words', () => {
    expect(lorem({ unit: 'words', count: 20, rand: makeRng(2) }).split(' ')).toHaveLength(20);
  });
  it('makes the requested number of paragraphs', () => {
    expect(lorem({ unit: 'paragraphs', count: 4, rand: makeRng(3) }).split('\n\n')).toHaveLength(4);
  });
  it('is repeatable for the same seed', () => {
    expect(lorem({ rand: makeRng(7) })).toBe(lorem({ rand: makeRng(7) }));
  });
});

describe('name generator', () => {
  it('is deterministic for a seed and returns the requested count', () => {
    const a = generateNames({ keywords: ['cloud', 'notes'], vibe: 'techy', kind: 'startup', count: 8, seed: 5 });
    const b = generateNames({ keywords: ['cloud', 'notes'], vibe: 'techy', kind: 'startup', count: 8, seed: 5 });
    expect(a).toEqual(b);
    expect(a).toHaveLength(8);
  });
  it('gives unique names, sorted by score', () => {
    const r = generateNames({ keywords: ['fox'], vibe: 'playful', kind: 'brand', count: 10, seed: 3 });
    expect(new Set(r.map(n => n.name.toLowerCase())).size).toBe(r.length);
    for (let i = 1; i < r.length; i += 1) expect((r[i - 1]?.score ?? 0) >= (r[i]?.score ?? 0)).toBe(true);
  });
  it('uses the kind for the handle', () => {
    const r = generateNames({ keywords: ['fox'], vibe: 'minimal', kind: 'username', count: 3, seed: 1 });
    for (const n of r) expect(n.handle.startsWith('@')).toBe(true);
  });
  it('scores and estimates within range', () => {
    expect(scoreName('Zorbly')).toBeGreaterThanOrEqual(1);
    expect(scoreName('Zorbly')).toBeLessThanOrEqual(100);
    const a = estimateAvailability('google');
    expect(a.likelihood).toBeGreaterThanOrEqual(3);
    expect(a.links.length).toBe(3);
  });
});

describe('registry', () => {
  it('has the fifteen planned tools with unique slugs', () => {
    expect(TEXT_TOOLS).toHaveLength(15);
    expect(new Set(TEXT_TOOLS.map(t => t.slug)).size).toBe(15);
  });
  it('has 3 to 5 steps and 4 to 6 FAQs for each tool', () => {
    for (const t of TEXT_TOOLS) {
      expect(t.steps.length).toBeGreaterThanOrEqual(3);
      expect(t.steps.length).toBeLessThanOrEqual(5);
      expect(t.faqs.length).toBeGreaterThanOrEqual(4);
      expect(t.faqs.length).toBeLessThanOrEqual(6);
    }
  });
  it('only links related tools that exist', () => {
    for (const t of TEXT_TOOLS) {
      expect(relatedTools(t.slug)).toHaveLength(t.related.length);
      for (const r of t.related) expect(getTool(r)).toBeDefined();
    }
  });
});
