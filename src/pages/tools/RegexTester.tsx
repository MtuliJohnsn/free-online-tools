import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/FormControls';
import { MAX_REGEX_PATTERN, MAX_REGEX_TEXT, type testRegex } from '@/lib/devtools';

const FLAGS = ['g', 'i', 'm', 's', 'u'];

export function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('');

  const [result,setResult]=useState<ReturnType<typeof testRegex>|null>(null);
  const [pending,setPending]=useState(false);
  useEffect(()=>{
    setResult(null);
    if(!pattern){setPending(false);return;}
    setPending(true);
    // Run arbitrary regular expressions off the UI thread. Terminate stale or
    // excessively expensive evaluations instead of freezing the browser.
    let worker:Worker|undefined, timeout:number|undefined, disposed=false;
    const debounce=window.setTimeout(()=>{
      try{
        worker=new Worker(new URL('../../workers/regex.worker.ts',import.meta.url),{type:'module'});
        const finish=(value:ReturnType<typeof testRegex>)=>{if(disposed)return;worker?.terminate();window.clearTimeout(timeout);setResult(value);setPending(false);};
        worker.onmessage=(event:MessageEvent<ReturnType<typeof testRegex>>)=>finish(event.data);
        worker.onerror=()=>finish({ok:false,error:'Regex processing could not start. Try a smaller input or reload the page.'});
        timeout=window.setTimeout(()=>finish({ok:false,error:'This pattern took too long. Simplify the expression or shorten the test text.'}),1200);
        worker.postMessage({pattern,flags,text});
      }catch{setResult({ok:false,error:'This browser cannot run the safe regex worker.'});setPending(false);}
    },180);
    return()=>{disposed=true;window.clearTimeout(debounce);window.clearTimeout(timeout);worker?.terminate();};
  },[pattern,flags,text]);

  function toggleFlag(flag: string) {
    setFlags((current) => (current.includes(flag) ? current.replace(flag, '') : current + flag));
  }

  return (
    <div className="space-y-8">
      <Input
        id="regex-pattern"
        label="Regular expression"
        value={pattern}
        onChange={(event) => setPattern(event.target.value)}
        placeholder="Enter a regex pattern, e.g. \d+"
        className="font-mono text-sm"
        maxLength={MAX_REGEX_PATTERN}
        error={result&&!result.ok ? result.error : undefined}
      />

      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-navy-900">Flags</legend>
        <div className="flex flex-wrap gap-2">
          {FLAGS.map((flag) => (
            <button
              key={flag}
              type="button"
              aria-pressed={flags.includes(flag)}
              onClick={() => toggleFlag(flag)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold transition-colors ${flags.includes(flag) ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 bg-white text-navy-800 hover:border-primary-300'}`}
            >
              {flag}
            </button>
          ))}
        </div>
      </fieldset>

      <Textarea
        id="regex-text"
        label="Test text"
        rows={8}
        maxLength={MAX_REGEX_TEXT}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Enter the text to test your pattern against."
        className="font-mono text-sm"
      />

      <div>
        <h2 className="mb-3 text-lg font-bold text-navy-900">Matches</h2>
        {pending ? <p role="status" className="rounded-xl bg-slate-50 p-4 text-slate-600">Checking pattern…</p> : result?.ok ? (
          result.matches.length > 0 ? (
            <><p role="status" className="mb-3 text-sm text-slate-600">{result.truncated?'Showing the first 500 matches. Narrow the pattern to see more.':result.matches.length+' matches found.'}</p><ul className="space-y-2">
              {result.matches.map((match, i) => (
                <li key={i} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <code className="font-mono text-sm font-medium text-navy-900 break-all">{match.match || '(empty match)'}</code>
                    <span className="shrink-0 text-xs text-slate-600">at index {match.index}</span>
                  </div>
                  {match.groups.length > 0 ? (
                    <div className="mt-2 text-xs text-slate-600">
                      Groups: {match.groups.map((g, gi) => (
                        <span key={gi} className="mr-2 font-mono">${gi + 1}: "{g??'(unmatched)'}"</span>
                      ))}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul></>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-600">
              No matches found.
            </p>
          )
        ) : !pattern?<p className="text-slate-600">Enter a pattern to begin.</p>:null}
      </div>

      <p className="text-sm text-slate-600">Tests run locally, with a 1,000-character pattern limit, 30,000-character text limit and a 500-match display limit. Slow patterns stop automatically.</p>
      <Button variant="secondary" onClick={() => { setPattern(''); setFlags('g'); setText(''); }}>
        Clear all
      </Button>
    </div>
  );
}
