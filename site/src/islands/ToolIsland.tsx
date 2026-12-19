import { CaseConverterTool } from './CaseConverterTool';
import { FancyTextTool } from './FancyTextTool';
import { LanguageDetectorTool } from './LanguageDetectorTool';
import { SlugGeneratorTool } from './SlugGeneratorTool';
import { TextCleanerTool } from './TextCleanerTool';
import { UnicodeInspectorTool } from './UnicodeInspectorTool';
import { FindReplaceTool } from './FindReplaceTool';
import { LineToolsTool } from './LineToolsTool';
import { LoremTool } from './LoremTool';
import { MarkdownEditorTool } from './MarkdownEditorTool';
import { NameGeneratorTool } from './NameGeneratorTool';
import { ReadabilityTool } from './ReadabilityTool';
import { TextDiffTool } from './TextDiffTool';
import { TransliterateTool } from './TransliterateTool';
import { WordCounterTool } from './WordCounterTool';

const ISLANDS: Record<string, () => React.JSX.Element> = {
  'word-counter': WordCounterTool,
  'case-converter': CaseConverterTool,
  diff: TextDiffTool,
  'markdown-editor': MarkdownEditorTool,
  readability: ReadabilityTool,
  transliterate: TransliterateTool,
  lines: LineToolsTool,
  'find-replace': FindReplaceTool,
  'lorem-ipsum': LoremTool,
  'name-generator': NameGeneratorTool,
  'language-detector': LanguageDetectorTool,
  'unicode-inspector': UnicodeInspectorTool,
  'text-cleaner': TextCleanerTool,
  'slug-generator': SlugGeneratorTool,
  'fancy-text': FancyTextTool,
};

export function ToolIsland({ slug }: { slug: string }) {
  const Tool = ISLANDS[slug];
  if (!Tool) throw new Error(`Unknown text tool: ${slug}`);
  return <Tool />;
}
