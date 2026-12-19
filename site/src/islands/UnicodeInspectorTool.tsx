import { useMemo, useState } from 'react';
import { Actions, TextField } from './shared';
import { Badge } from '@chirag127/oriz-shell/ui/badge';
import { Button } from '@chirag127/oriz-shell/ui/button';
import { inspectUnicode } from '../lib/unicode';

const SAMPLE = 'Namaste नमस्ते\u200B ₹1,000';

export function UnicodeInspectorTool() {
  const [text, setText] = useState(SAMPLE);
  const chars = useMemo(() => inspectUnicode(text, 200), [text]);
  const hiddenCount = useMemo(() => chars.filter((c) => c.invisible).length, [chars]);

  return (
    <div className="grid gap-6">
      <TextField
        label="Text to inspect"
        value={text}
        onChange={setText}
        rows={4}
        placeholder="Paste text to see Unicode code points and hidden characters..."
        hint="Shows up to the first 200 code points."
        testId="unicode-input"
      />
      <Actions>
        <Button variant="outline" size="sm" onClick={() => setText(SAMPLE)}>
          Load sample (has zero-width space)
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setText('')}>
          Clear
        </Button>
        {hiddenCount > 0 && (
          <Badge variant="destructive" data-testid="unicode-hidden-badge">
            {hiddenCount} invisible character{hiddenCount === 1 ? '' : 's'} found
          </Badge>
        )}
      </Actions>

      <div className="overflow-x-auto rounded-lg border" tabIndex={0} role="region" aria-label="Character table">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2">Char</th>
              <th scope="col" className="px-3 py-2">Code point</th>
              <th scope="col" className="px-3 py-2">Decimal</th>
              <th scope="col" className="px-3 py-2">UTF-8 bytes</th>
              <th scope="col" className="px-3 py-2">HTML entity</th>
              <th scope="col" className="px-3 py-2">JS escape</th>
            </tr>
          </thead>
          <tbody className="divide-y font-mono text-xs" data-testid="unicode-table">
            {chars.map((c, idx) => (
              <tr key={`${idx}-${c.codePoint}`} className={c.invisible ? 'bg-destructive/10' : undefined}>
                <td className="px-3 py-1.5 font-sans text-sm">
                  {c.invisible ? <Badge variant="outline">hidden</Badge> : c.char === ' ' ? '␣' : c.char}
                </td>
                <td className="px-3 py-1.5">{c.codePoint}</td>
                <td className="px-3 py-1.5">{c.decimal}</td>
                <td className="px-3 py-1.5">{c.utf8Hex}</td>
                <td className="px-3 py-1.5">{c.htmlEntity}</td>
                <td className="px-3 py-1.5">{c.jsEscape}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
