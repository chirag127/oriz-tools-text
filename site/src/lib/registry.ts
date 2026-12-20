export interface TextTool {
  readonly slug: string;
  readonly name: string;
  readonly tagline: string;
  readonly title: string;
  readonly description: string;
  readonly steps: readonly { title: string; text: string }[];
  readonly faqs: readonly { question: string; answer: string }[];
  readonly related: readonly string[];
}

const PRIVACY_FAQ = {
  question: 'Is my text uploaded anywhere?',
  answer: 'No. This tool runs in your browser. Your text stays on your device and is never sent to a server.',
};

export const TEXT_TOOLS: readonly TextTool[] = [
  {
    slug: 'word-counter',
    name: 'Word and character counter',
    tagline: 'Count words, characters, sentences and reading time. Check limits for posts and SEO tags.',
    title: 'Word and Character Counter: free, no signup',
    description: 'Count words, characters, sentences and paragraphs. See reading time and check X, SEO title and meta description limits. Runs in your browser.',
    steps: [
      { title: 'Paste your text', text: 'Type or paste your draft into the box.' },
      { title: 'Read the counts', text: 'Words, characters, sentences and reading time update as you type.' },
      { title: 'Check the limits', text: 'See if your text fits an X post, an SEO title or a meta description.' },
    ],
    faqs: [
      { question: 'How are words counted?', answer: 'Words are found with the browser text segmenter, so punctuation and spaces do not count as words.' },
      { question: 'What reading speed is used?', answer: 'Reading time uses 200 words per minute. Speaking time uses 130 words per minute.' },
      { question: 'Does it count emoji as one character?', answer: 'Yes. Characters are counted as visible symbols, so an emoji counts as one.' },
      PRIVACY_FAQ,
    ],
    related: ['readability', 'case-converter', 'lines'],
  },
  {
    slug: 'case-converter',
    name: 'Case converter',
    tagline: 'Change text to UPPER, lower, Title, Sentence, camelCase, snake_case, kebab-case and more.',
    title: 'Case Converter: upper, lower, title, camel, snake',
    description: 'Convert text to uppercase, lowercase, title case, sentence case, camelCase, PascalCase, snake_case and kebab-case. Free and private.',
    steps: [
      { title: 'Paste your text', text: 'Type or paste the text you want to change.' },
      { title: 'Pick a case', text: 'Choose one of the case buttons.' },
      { title: 'Copy or download', text: 'Copy the result or save it as a text file.' },
    ],
    faqs: [
      { question: 'What is title case?', answer: 'Title case capitalizes the main words and keeps small words like "of" and "the" in lower case, unless they start or end the title.' },
      { question: 'Does it work on many lines?', answer: 'Yes. Identifier cases such as camelCase and snake_case convert each line on its own.' },
      { question: 'Does it keep accents?', answer: 'Yes. Letters from other languages keep their accents.' },
      PRIVACY_FAQ,
    ],
    related: ['word-counter', 'find-replace', 'lines'],
  },
  {
    slug: 'diff',
    name: 'Text diff',
    tagline: 'Compare two texts and see added and removed lines or words.',
    title: 'Text Diff Checker: compare two texts online',
    description: 'Compare two texts line by line or word by word. See what was added and removed. Free, private and runs in your browser.',
    steps: [
      { title: 'Paste both texts', text: 'Put the original on the left and the changed text on the right.' },
      { title: 'Choose how to compare', text: 'Compare by lines or by words. Ignore spaces or case if you want.' },
      { title: 'Read the result', text: 'Green lines were added. Red lines were removed.' },
    ],
    faqs: [
      { question: 'Which algorithm is used?', answer: 'It uses the Myers diff algorithm, the same family of method that Git uses.' },
      { question: 'Can I copy the diff?', answer: 'Yes. Copy the result as plain lines that start with + or -.' },
      { question: 'Is there a size limit?', answer: 'There is no fixed limit. Very large texts may be slow on older devices.' },
      PRIVACY_FAQ,
    ],
    related: ['find-replace', 'lines', 'word-counter'],
  },
  {
    slug: 'markdown-editor',
    name: 'Markdown editor',
    tagline: 'Write Markdown with a live preview. Export HTML or print to PDF.',
    title: 'Markdown Editor with live preview, free',
    description: 'Free Markdown editor with live GitHub-style preview, table of contents, HTML export and print to PDF. Your draft stays on your device.',
    steps: [
      { title: 'Write Markdown', text: 'Type in the left box. Headings, lists, tables and code blocks work.' },
      { title: 'Check the preview', text: 'The right side shows the page as you type.' },
      { title: 'Export', text: 'Copy the Markdown or HTML, download a file, or print to PDF.' },
    ],
    faqs: [
      { question: 'Which Markdown flavor is supported?', answer: 'GitHub-Flavored Markdown: tables, task lists, strikethrough and fenced code.' },
      { question: 'Is the preview safe?', answer: 'Yes. The HTML is cleaned with DOMPurify before it is shown.' },
      { question: 'Is my draft saved?', answer: 'It autosaves in this browser only. Clearing site data removes it.' },
      PRIVACY_FAQ,
    ],
    related: ['word-counter', 'diff', 'case-converter'],
  },
  {
    slug: 'readability',
    name: 'Readability score',
    tagline: 'Check how easy your English text is to read with six standard formulas.',
    title: 'Readability Score: Flesch, Gunning Fog, SMOG',
    description: 'Check English readability with Flesch Reading Ease, Flesch-Kincaid, Gunning Fog, SMOG, Coleman-Liau and ARI. Free and private.',
    steps: [
      { title: 'Paste your text', text: 'Use at least a few full sentences for a steady score.' },
      { title: 'Read the scores', text: 'See the Flesch ease score and the grade level from each formula.' },
      { title: 'Edit and recheck', text: 'Shorten long sentences and long words, then look at the score again.' },
    ],
    faqs: [
      { question: 'What is a good Flesch score?', answer: 'A score from 60 to 70 is plain English that most adults read easily. Higher is easier.' },
      { question: 'Does it work for Hindi or other languages?', answer: 'No. These formulas are made for English text.' },
      { question: 'What is the consensus grade?', answer: 'It is the average of the five grade-level formulas.' },
      PRIVACY_FAQ,
    ],
    related: ['word-counter', 'case-converter', 'diff'],
  },
  {
    slug: 'transliterate',
    name: 'Indic transliterate',
    tagline: 'Convert between Devanagari, Tamil, Telugu, Bengali and Roman scripts.',
    title: 'Indic Transliterator: Devanagari, Tamil, Roman',
    description: 'Transliterate between Devanagari, Bengali, Gurmukhi, Gujarati, Odia, Tamil, Telugu, Kannada, Malayalam, ITRANS, IAST and Harvard-Kyoto.',
    steps: [
      { title: 'Choose the scripts', text: 'Pick the script of your text and the script you want.' },
      { title: 'Enter your text', text: 'Type or paste it into the box.' },
      { title: 'Copy the result', text: 'Copy the converted text or download it.' },
    ],
    faqs: [
      { question: 'Is this translation?', answer: 'No. It changes the letters only. The words and the language stay the same.' },
      { question: 'What is ITRANS?', answer: 'ITRANS is a way to type Indian languages with plain English letters.' },
      { question: 'Why do some letters look odd?', answer: 'Not every sound exists in every script, so the closest letter is used.' },
      PRIVACY_FAQ,
    ],
    related: ['case-converter', 'word-counter', 'name-generator'],
  },
  {
    slug: 'lines',
    name: 'Remove duplicates and sort lines',
    tagline: 'Remove duplicate lines, sort, reverse, shuffle, number and clean up a list.',
    title: 'Remove Duplicate Lines and Sort Lines Online',
    description: 'Remove duplicate lines, sort A to Z or by length, reverse, shuffle, number lines and trim spaces. Free and private.',
    steps: [
      { title: 'Paste your list', text: 'Put one item on each line.' },
      { title: 'Choose an action', text: 'Remove duplicates, sort, reverse, shuffle or number the lines.' },
      { title: 'Copy the result', text: 'Copy the cleaned list or download it.' },
    ],
    faqs: [
      { question: 'Does it keep the first copy of a duplicate?', answer: 'Yes. The first line stays and later copies are removed.' },
      { question: 'Can it ignore case?', answer: 'Yes. Turn on the ignore case option.' },
      { question: 'Does it sort numbers correctly?', answer: 'Yes. Turn on numeric sort so 2 comes before 10.' },
      PRIVACY_FAQ,
    ],
    related: ['find-replace', 'case-converter', 'diff'],
  },
  {
    slug: 'find-replace',
    name: 'Find and replace',
    tagline: 'Find and replace text, with optional regular expressions.',
    title: 'Find and Replace Text Online with Regex',
    description: 'Find and replace in any text. Supports regular expressions, whole words, ignore case and multiline. Free and private.',
    steps: [
      { title: 'Paste your text', text: 'Put the text in the first box.' },
      { title: 'Enter find and replace', text: 'Type what to find and what to put instead.' },
      { title: 'Copy the result', text: 'The result updates at once. Copy or download it.' },
    ],
    faqs: [
      { question: 'How do I use capture groups?', answer: 'Turn on regular expression mode, then use $1, $2 or $<name> in the replacement.' },
      { question: 'What if my pattern is invalid?', answer: 'You will see an error message and the text stays unchanged.' },
      { question: 'Can I delete matches?', answer: 'Yes. Leave the replacement empty.' },
      PRIVACY_FAQ,
    ],
    related: ['lines', 'case-converter', 'diff'],
  },
  {
    slug: 'lorem-ipsum',
    name: 'Lorem ipsum generator',
    tagline: 'Make placeholder text by paragraphs, sentences or words.',
    title: 'Lorem Ipsum Generator: paragraphs, sentences, words',
    description: 'Generate lorem ipsum placeholder text by paragraphs, sentences or words. Copy or download. Free and private.',
    steps: [
      { title: 'Choose a unit', text: 'Pick paragraphs, sentences or words.' },
      { title: 'Set how many', text: 'Enter a number from 1 to 500.' },
      { title: 'Generate and copy', text: 'Press Generate, then copy or download the text.' },
    ],
    faqs: [
      { question: 'What is lorem ipsum?', answer: 'It is filler text used in design to show how a page looks before the real text is ready.' },
      { question: 'Does it start with the classic line?', answer: 'Yes, by default. You can turn that off.' },
      { question: 'Is the text random?', answer: 'Yes. Each press of Generate gives a new set.' },
      PRIVACY_FAQ,
    ],
    related: ['word-counter', 'name-generator', 'markdown-editor'],
  },
  {
    slug: 'name-generator',
    name: 'Name generator',
    tagline: 'Get brand, product, startup, username and repo name ideas with a quick score.',
    title: 'Name Generator: brand, startup, username ideas',
    description: 'Generate brand, product, startup, username and repo names from your keywords. Includes a brandability score and domain check links.',
    steps: [
      { title: 'Enter keywords', text: 'Type a few words that describe your idea, separated by commas.' },
      { title: 'Pick a vibe and a type', text: 'Choose the feel of the name and what it is for.' },
      { title: 'Browse ideas', text: 'Press More ideas for a new set. Use the check links to see if a name is free.' },
    ],
    faqs: [
      { question: 'Is the availability result exact?', answer: 'No. It is a guess from simple rules. Use the check links to confirm.' },
      { question: 'What is the score?', answer: 'A brandability score from 1 to 100 based on length, sound and spelling.' },
      { question: 'Are the names saved?', answer: 'No. Copy the ones you like.' },
      PRIVACY_FAQ,
    ],
    related: ['lorem-ipsum', 'case-converter', 'transliterate'],
  },
  {
    slug: 'language-detector',
    name: 'Language detector',
    tagline: 'Find out which language a text is written in, including Hindi, Tamil and Bengali.',
    title: 'Language Detector: identify any text, offline',
    description: 'Detect the language of any text with franc, an offline detector. Works for English, Hindi, Tamil, Bengali, Spanish and many more. Runs in your browser.',
    steps: [
      { title: 'Paste your text', text: 'Use at least one full sentence for a good result.' },
      { title: 'Read the guesses', text: 'The top five languages are listed with a score.' },
      { title: 'Try a sample', text: 'Press a sample button to see how it works.' },
    ],
    faqs: [
      { question: 'How does it detect the language?', answer: 'It uses franc-min, which compares letter patterns in your text with patterns from many languages.' },
      { question: 'Why is short text wrong sometimes?', answer: 'Short text has few patterns to compare. Use 10 or more characters, and a full sentence if you can.' },
      { question: 'What do the codes mean?', answer: 'They are ISO 639 language codes, such as en and eng for English.' },
      PRIVACY_FAQ,
    ],
    related: ['transliterate', 'unicode-inspector', 'word-counter'],
  },
  {
    slug: 'unicode-inspector',
    name: 'Unicode inspector',
    tagline: 'See code points, UTF-8 bytes and escapes for each character, and find hidden characters.',
    title: 'Unicode Inspector: code points and hidden characters',
    description: 'Inspect each character: Unicode code point, decimal value, UTF-8 bytes, HTML entity and JavaScript escape. Finds zero-width and other hidden characters.',
    steps: [
      { title: 'Paste your text', text: 'Type or paste the text you want to check.' },
      { title: 'Read the table', text: 'Each row shows one character and its codes.' },
      { title: 'Find hidden characters', text: 'Hidden characters are marked in red and counted.' },
    ],
    faqs: [
      { question: 'What is a hidden character?', answer: 'A character you cannot see, such as a zero-width space or a format control character.' },
      { question: 'Why does one emoji show one row?', answer: 'The table lists code points, so an emoji with one code point is one row.' },
      { question: 'How many characters are shown?', answer: 'The first 200 code points.' },
      PRIVACY_FAQ,
    ],
    related: ['text-cleaner', 'fancy-text', 'language-detector'],
  },
  {
    slug: 'text-cleaner',
    name: 'Text cleaner',
    tagline: 'Clean text from PDFs and web pages: strip HTML, fix spaces, join broken lines.',
    title: 'Text Cleaner: remove extra spaces and line breaks',
    description: 'Clean messy text. Strip HTML tags, use plain quotes, remove hidden characters, join broken PDF lines, collapse spaces and remove blank lines. Free and private.',
    steps: [
      { title: 'Paste messy text', text: 'Paste text from a PDF, web page or email.' },
      { title: 'Pick the rules', text: 'Turn each clean-up rule on or off.' },
      { title: 'Copy the result', text: 'Copy the cleaned text or download it.' },
    ],
    faqs: [
      { question: 'What does join broken PDF lines do?', answer: 'It joins lines that were split inside a paragraph, and keeps blank lines between paragraphs.' },
      { question: 'What are plain punctuation changes?', answer: 'Curly quotes and long dashes become plain ones, and hidden characters are removed.' },
      { question: 'Is the HTML run?', answer: 'No. Tags are removed as text. Nothing is run.' },
      PRIVACY_FAQ,
    ],
    related: ['lines', 'find-replace', 'unicode-inspector'],
  },
  {
    slug: 'slug-generator',
    name: 'Slug generator',
    tagline: 'Turn titles into clean URL slugs, one per line.',
    title: 'Slug Generator: make URL slugs from titles',
    description: 'Make URL slugs from titles. Removes accents, turns & into "and", and lets you pick the separator and maximum length. Free and private.',
    steps: [
      { title: 'Paste titles', text: 'Put one title on each line.' },
      { title: 'Set options', text: 'Choose a separator, a maximum length and lower case.' },
      { title: 'Copy the slugs', text: 'Copy or download the slugs.' },
    ],
    faqs: [
      { question: 'What happens to accents?', answer: 'Accents are removed, so "Café" becomes "cafe".' },
      { question: 'Does it cut words in half?', answer: 'No. When a slug is too long it is cut at the last separator.' },
      { question: 'Which characters are kept?', answer: 'Only the letters a to z, digits and the separator.' },
      PRIVACY_FAQ,
    ],
    related: ['case-converter', 'text-cleaner', 'word-counter'],
  },
  {
    slug: 'fancy-text',
    name: 'Fancy text generator',
    tagline: 'Make bold, italic, script and other styled letters to copy and paste.',
    title: 'Fancy Text Generator: bold, italic, script fonts',
    description: 'Turn text into styled Unicode letters such as bold, italic, script and double-struck. Also reverse letters or word order. Copy with one click.',
    steps: [
      { title: 'Type your text', text: 'Short text works best.' },
      { title: 'Pick a style', text: 'Every style is shown at once.' },
      { title: 'Copy it', text: 'Press the copy button next to the style you like.' },
    ],
    faqs: [
      { question: 'Are these real fonts?', answer: 'No. They are special Unicode letters, so they work where fonts cannot be changed.' },
      { question: 'Are they accessible?', answer: 'Not always. Screen readers may read them wrong, so use them only for short decoration.' },
      { question: 'Why do some letters look plain?', answer: 'Some styles have no Unicode version of every letter or digit, so the plain one is kept.' },
      PRIVACY_FAQ,
    ],
    related: ['case-converter', 'unicode-inspector', 'slug-generator'],
  },
];

/** Related tools hosted in other ORIZ sections, linked from the text hub. */
export const EXTERNAL_TOOLS: readonly { name: string; tagline: string; href: string }[] = [
  {
    name: 'Text to speech',
    tagline: 'Read text aloud with your device voices. Set rate and pitch. Runs in your browser.',
    href: '/tools/audio/text-to-speech/',
  },
];

/** Sidebar and home page groups. Every text tool is in exactly one group. */
export const TOOL_GROUPS: readonly { label: string; slugs: readonly string[] }[] = [
  { label: 'Count and check', slugs: ['word-counter', 'readability', 'language-detector', 'unicode-inspector'] },
  { label: 'Convert', slugs: ['case-converter', 'transliterate', 'slug-generator', 'fancy-text'] },
  { label: 'Edit and compare', slugs: ['diff', 'find-replace', 'lines', 'text-cleaner', 'markdown-editor'] },
  { label: 'Generate', slugs: ['lorem-ipsum', 'name-generator'] },
];

export const getTool = (slug: string): TextTool | undefined => TEXT_TOOLS.find((t) => t.slug === slug);

/** Tools of one group, in group order. */
export const groupTools = (slugs: readonly string[]): TextTool[] =>
  slugs.flatMap((s) => {
    const t = getTool(s);
    return t ? [t] : [];
  });

export const toolHref = (slug: string): string => `/tools/text/${slug}/`;

export function relatedTools(slug: string): { name: string; tagline: string; href: string }[] {
  const tool = getTool(slug);
  if (!tool) return [];
  return tool.related.flatMap((s) => {
    const t = getTool(s);
    return t ? [{ name: t.name, tagline: t.tagline, href: toolHref(t.slug) }] : [];
  });
}
