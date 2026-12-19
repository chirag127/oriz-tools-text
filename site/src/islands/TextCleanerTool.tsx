import { useMemo, useState } from 'react';
import { Check, Output, TextField } from './shared';
import { cleanText } from '../lib/transform';

const SAMPLE =
  '<p>Text copied from a PDF often has  extra   spaces\nand hard line-\nbreaks inside one paragraph.</p>\n\n\n\u201CCurly quotes\u201D \u2014 and invisible\u200B spaces.';

export function TextCleanerTool() {
  const [text, setText] = useState(SAMPLE);
  const [stripHtml, setStripHtml] = useState(true);
  const [plainPunctuation, setPlainPunctuation] = useState(true);
  const [unwrap, setUnwrap] = useState(true);
  const [collapse, setCollapse] = useState(true);
  const [trim, setTrim] = useState(true);
  const [removeBlank, setRemoveBlank] = useState(false);

  const cleaned = useMemo(
    () => cleanText(text, { stripHtml, plainPunctuation, unwrap, collapse, trim, removeBlank }),
    [text, stripHtml, plainPunctuation, unwrap, collapse, trim, removeBlank],
  );

  return (
    <div className="grid gap-6">
      <TextField
        label="Messy text"
        value={text}
        onChange={setText}
        rows={7}
        placeholder="Paste text from a PDF, web page or email..."
        testId="cleaner-input"
      />
      <fieldset className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2">
        <legend className="px-1 text-sm font-medium">Clean-up rules</legend>
        <Check label="Strip HTML tags" checked={stripHtml} onChange={setStripHtml} />
        <Check label="Plain punctuation and remove hidden characters" checked={plainPunctuation} onChange={setPlainPunctuation} />
        <Check label="Join broken PDF lines" checked={unwrap} onChange={setUnwrap} />
        <Check label="Collapse repeated spaces" checked={collapse} onChange={setCollapse} />
        <Check label="Trim start and end of lines" checked={trim} onChange={setTrim} />
        <Check label="Remove all blank lines" checked={removeBlank} onChange={setRemoveBlank} />
      </fieldset>
      <Output label="Cleaned text" text={cleaned} filename="cleaned-text.txt" testId="cleaner-output" rows={7} />
    </div>
  );
}
