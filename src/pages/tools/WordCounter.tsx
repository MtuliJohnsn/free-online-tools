import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { Stat } from '@/components/ui/Stat';
import { Textarea } from '@/components/ui/FormControls';
import { getTextStats } from '@/lib/text';

export function WordCounter() {
  const [text, setText] = useState('');
  const stats = useMemo(() => getTextStats(text), [text]);

  const items: { label: string; value: string | number }[] = [
    { label: 'Words', value: stats.words },
    { label: 'Characters', value: stats.characters },
    { label: 'Characters (no spaces)', value: stats.charactersNoSpaces },
    { label: 'Sentences', value: stats.sentences },
    { label: 'Paragraphs', value: stats.paragraphs },
    { label: 'Reading time', value: stats.words ? `${stats.readingMinutes} min` : 0 },
    { label: 'Speaking time', value: stats.words ? `${stats.speakingMinutes} min` : 0 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <Textarea
          id="word-counter-text"
          label="Your text"
          rows={10}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Paste or type your text here to see live counts."
        />
        <p className="mt-2 text-sm text-slate-500">
          Your results update as you type. You can paste an essay, article, email or social media caption.
        </p>
      </div>

      <dl aria-live="polite" aria-label="Text statistics" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map((item) => (
          <Stat key={item.label} label={item.label} value={item.value} />
        ))}
      </dl>

      <div className="flex flex-wrap gap-3">
        <CopyButton text={text} label="Copy text" />
        <Button variant="secondary" onClick={() => setText('')} disabled={!text}>
          Clear
        </Button>
      </div>

      <section aria-labelledby="word-counter-guide" className="space-y-8 border-t border-slate-200 pt-8">
        <div className="space-y-3">
          <h2 id="word-counter-guide" className="text-2xl font-bold text-navy-900">How to use this word counter</h2>
          <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>Type directly into the text box or paste writing from a document.</li>
            <li>Read the statistics above the buttons. They recalculate automatically whenever the text changes.</li>
            <li>Select <strong>Copy text</strong> to copy the text you entered, or choose <strong>Clear</strong> to empty the box and start again.</li>
          </ol>
          <p className="leading-relaxed text-slate-700">
            You do not need to submit the text or press a separate count button. The live totals are useful when drafting an assignment, checking an application response, editing a blog post or preparing a caption with a character limit.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">What each result means</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-navy-900">Words</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Counts groups of text separated by whitespace, such as spaces or line breaks. Punctuation attached to a word does not create an extra word.</p>
            </article>
            <article className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-navy-900">Characters</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Counts letters, numbers, punctuation, spaces and line-break characters. This is useful when a form or platform sets a total character limit.</p>
            </article>
            <article className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-navy-900">Characters (no spaces)</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Counts characters after excluding whitespace, including spaces, tabs and line breaks. Punctuation is still included.</p>
            </article>
            <article className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-navy-900">Sentences</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Estimates sentence count by looking for sentence-ending periods, question marks and exclamation marks. It is a practical estimate, not a full grammar analysis.</p>
            </article>
            <article className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-navy-900">Paragraphs</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Counts non-empty blocks separated by a blank line. A single line break within a block does not automatically start a new paragraph.</p>
            </article>
            <article className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-navy-900">Reading and speaking time</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Uses an estimate of 200 words per minute for silent reading and 130 words per minute for speaking. Your actual pace will vary with the subject, vocabulary and delivery.</p>
            </article>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">A quick example</h2>
          <p className="leading-relaxed text-slate-700">
            Consider the sentence: <em>“A clear plan makes difficult work easier.”</em> The counter treats it as one sentence in one paragraph. Add another sentence after it and the sentence total increases; insert a blank line between the two sentences and the paragraph total increases as well.
          </p>
          <p className="leading-relaxed text-slate-700">
            This distinction is useful when an assignment asks for a particular number of words and a clear paragraph structure. Check the word total for length, then review the paragraph and sentence totals to help spot unusually long or short sections.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">When a word counter is useful</h2>
          <ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li><strong>Students:</strong> check essay and assignment word limits before submitting work.</li>
            <li><strong>Writers and editors:</strong> monitor article length and estimate how long a draft may take to read aloud.</li>
            <li><strong>Professionals:</strong> keep reports, proposals and email responses concise.</li>
            <li><strong>Social media creators:</strong> review caption length and character totals before publishing.</li>
            <li><strong>Job applicants:</strong> check the length of cover letters and application answers.</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Word Counter FAQs</h2>
          <div className="space-y-4">
            <article>
              <h3 className="font-semibold text-navy-900">Does the counter update automatically?</h3>
              <p className="mt-1 leading-relaxed text-slate-700">Yes. The statistics refresh as you type, delete or paste text. There is no need to click a count button.</p>
            </article>
            <article>
              <h3 className="font-semibold text-navy-900">Are spaces included in the character count?</h3>
              <p className="mt-1 leading-relaxed text-slate-700">Yes. The Characters result includes whitespace. Use Characters (no spaces) for the total with whitespace removed.</p>
            </article>
            <article>
              <h3 className="font-semibold text-navy-900">Why might the sentence count differ from my word processor?</h3>
              <p className="mt-1 leading-relaxed text-slate-700">This tool uses sentence-ending punctuation as a simple estimate. Abbreviations, decimal numbers, initials and unusual punctuation can produce different results from software that applies more advanced language rules.</p>
            </article>
            <article>
              <h3 className="font-semibold text-navy-900">How accurate is the reading-time estimate?</h3>
              <p className="mt-1 leading-relaxed text-slate-700">It is a guide based on 200 words per minute, rounded up to a whole minute. Technical or unfamiliar writing may take longer to read.</p>
            </article>
            <article>
              <h3 className="font-semibold text-navy-900">Does speaking time predict an exact presentation length?</h3>
              <p className="mt-1 leading-relaxed text-slate-700">No. It estimates time at 130 words per minute. Pauses, emphasis, audience interaction and your natural speaking pace can change the actual duration.</p>
            </article>
            <article>
              <h3 className="font-semibold text-navy-900">Why can emoji or special symbols count differently from what I see?</h3>
              <p className="mt-1 leading-relaxed text-slate-700">Some visible symbols are made from multiple Unicode code points. The character total counts those code points, so a combined emoji may count as more than one character.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
