import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, Compass, HelpCircle, Sparkles } from 'lucide-react';
import { CATEGORIES, searchTools, type ToolDefinition } from '@/data/tools';
import { TOOL_GUIDE_DETAILS } from '@/data/toolGuideDetails';
import { Link, useLocation } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

const STOP_WORDS = new Set(['a', 'an', 'and', 'are', 'can', 'do', 'for', 'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'the', 'to', 'use', 'want', 'what', 'with']);

const EXTRA_SEARCH_TERMS: Record<string, string> = {
  'word-counter': 'essay assignment article blog writing document length character sentence paragraph reading speaking time',
  'case-converter': 'uppercase lowercase capitalize title format text programming variable naming',
  'age-calculator': 'birthday date of birth how old years months days anniversary',
  'percentage-calculator': 'percent discount increase decrease ratio portion share',
  'random-number-generator': 'pick choose raffle drawing random selection game number range',
  'live-digital-clock': 'current local world time analog digital clock city timezone time zone date UTC offset today now seconds 12 hour 24 hour comparison clocks',
  'world-time-converter': 'timezone international city meeting schedule compare clocks',
  'loan-calculator': 'borrow money monthly payment repayment interest finance loan estimate',
  'discount-calculator': 'sale price savings shopping percent off tax final cost',
  'password-generator': 'create secure strong random login password characters',
  'json-formatter': 'developer code data validate beautify pretty print minify syntax',
  'base64-encoder-decoder': 'encode decode text data developer',
  'uuid-generator': 'unique identifier guid random id software development',
  'url-encoder-decoder': 'web address link query string special characters encode decode',
  'regex-tester': 'regular expression pattern matching developer test text',
  'yaml-to-json-converter': 'configuration file convert yml json developer',
  'text-diff-checker': 'compare two documents text files find changes added removed',
  'unix-timestamp-converter': 'epoch seconds milliseconds date time developer',
  'color-converter': 'hex rgb hsl css design web colors',
  'html-entity-encoder-decoder': 'html special characters escape decode entities web development',
};

function toolSearchText(tool: ToolDefinition) {
  return [tool.name, tool.summary, tool.description, tool.category, ...tool.keywords, EXTRA_SEARCH_TERMS[tool.slug] ?? ''].join(' ').toLowerCase();
}

function matchesSearch(tool: ToolDefinition, query: string) {
  const words = query.toLowerCase().trim().split(/\s+/).filter((word) => word && !STOP_WORDS.has(word));
  if (words.length === 0) return true;
  const text = toolSearchText(tool);
  return words.every((word) => text.includes(word));
}

function howToUse(tool: ToolDefinition) {
  if (tool.category === 'ai') {
    const aiSteps: Record<string, string[]> = {
      'chatgpt': ['Choose the task you want help with, such as explaining a topic, drafting text or analyzing information.', 'Write a clear prompt with the relevant context, constraints and the format you want.', 'Review the response, ask follow-up questions where useful and verify important claims before using the result.'],
      'google-gemini': ['Decide whether you need help with a question, writing, planning or another supported task.', 'Describe the goal and include the context Gemini needs to give a useful response.', 'Check the answer and any connected-app or account permissions before relying on suggested information or actions.'],
      'claude': ['Prepare the question, draft or document you want help working through.', 'Give Claude the context and explain the outcome, length or style you need.', 'Review the response carefully, especially summaries, calculations, citations and code.'],
      'perplexity': ['Enter a focused research question and specify the topic or time period.', 'Review the answer alongside the source links provided.', 'Open important sources yourself and distinguish sourced facts from interpretation or missing context.'],
      'notebooklm': ['Create or open a notebook and add only sources you are allowed to use.', 'Ask a focused question about the material in that notebook.', 'Check the cited passages against the original sources and remember that uploaded material may be incomplete.'],
      'canva': ['Choose the design type and dimensions for your project.', 'Start with a template or use the available design and AI features to develop a first draft.', 'Check text, image rights, layout and export settings before sharing or publishing.'],
      'adobe-firefly': ['Choose the image or creative task and review the available generation or editing options.', 'Describe the subject, composition and visual style you want.', 'Inspect the result and check the current usage terms and content credentials before using it commercially.'],
      'leonardo-ai': ['Choose the image-generation workflow and review its available model and settings.', 'Write a prompt describing the subject, composition and desired visual details.', 'Compare the generated results, refine the prompt and check usage rights for your intended purpose.'],
      'capcut': ['Start a project and add the video or audio files you want to edit.', 'Use the timeline and any relevant editing features, such as captions or templates.', 'Preview the full video, correct captions and audio levels, and check export and music-use terms.'],
      'runway': ['Choose the video generation or editing task that matches your project.', 'Provide the prompt or source media and review the controls available for that workflow.', 'Inspect the output for visual errors, consistency and rights before publishing.'],
      'grammarly': ['Open the writing you want to review in a supported Grammarly experience.', 'Check suggestions for grammar, clarity, tone or wording based on your goal.', 'Accept only changes that preserve your meaning, names, facts and intended voice.'],
      'deepl-write': ['Enter or paste the text you want to improve and confirm the language.', 'Review the suggested wording or tone options.', 'Compare the revision with your original and keep changes that preserve your meaning.'],
      'elevenlabs': ['Choose the speech or voice workflow that fits your project.', 'Enter the text and select a voice and settings available to your account.', 'Preview pronunciation and pacing, then confirm you have the necessary rights and consent for the voice and content.'],
      'suno': ['Describe the kind of song you want, including its subject, mood and musical direction.', 'Use the available creation settings and review the generated versions.', 'Listen for unwanted content and check the current plan terms and music-use rights before distributing a track.'],
      'github-copilot': ['Open a supported code editor and the project or file you are working on.', 'Describe the code task or ask for an explanation with enough project context.', 'Inspect suggested changes, run relevant tests and check security and licensing before accepting code.'],
      'cursor': ['Open your project and identify the files or behavior you want to change.', 'Describe the requested change and provide relevant constraints or error details.', 'Review the proposed edits and diffs, run tests and keep a backup or version-control checkpoint.'],
      'notion-ai': ['Open the relevant Notion page or workspace content.', 'Choose an AI task such as summarizing, rewriting or organizing the material.', 'Check the result for accuracy and confirm that workspace sharing and data settings suit the content.'],
      'zapier': ['Identify the apps and repetitive task you want to connect or automate.', 'Choose a trigger and the actions that should follow, then map the required fields.', 'Test the workflow with sample data and review permissions, task limits and failure handling before enabling it.'],
    };
    return aiSteps[tool.slug] ?? ['Open the provider’s official website and check the available account or plan options.', 'Describe your task clearly and include relevant context.', 'Review the output, verify important information and check the provider’s privacy and usage terms.'];
  }
  switch (tool.slug) {
    case 'word-counter':
      return ['Paste or type your text into the writing area.', 'Review the word, character, sentence and paragraph counts.', 'Use the reading-time estimate as a guide, not a guaranteed speaking time.'];
    case 'case-converter':
      return ['Enter or paste the text you want to change.', 'Choose the case style that matches your needs.', 'Review the result and copy the converted text.'];
    case 'age-calculator':
      return ['Enter the date of birth.', 'Choose a comparison date if the tool offers that option.', 'Read the age breakdown and check that the dates are correct.'];
    case 'percentage-calculator':
      return ['Choose the percentage calculation you need.', 'Enter the numbers in the requested fields.', 'Review the result and check whether you need a percentage amount or percentage change.'];
    case 'random-number-generator':
      return ['Set the minimum and maximum values.', 'Choose how many numbers to generate and whether repeats are allowed.', 'Generate and review the results. Random results are not predictions or guarantees.'];
    case 'live-digital-clock':
      return ['Open the clock to see synchronized digital and analog local time.', 'Search and select a city, then set the main clock or add a comparison clock.', 'Choose 12-hour or 24-hour display and check the date and UTC offset.'];
    case 'world-time-converter':
      return ['Select the starting city or time zone.', 'Choose the destination city or time zone.', 'Enter the date and time, then check the converted local times and day changes.'];
    case 'loan-calculator':
      return ['Enter the amount borrowed, annual interest rate and repayment term.', 'Choose the repayment frequency or options shown by the calculator.', 'Review the estimated payment and total interest; compare with the lender’s official quote.'];
    case 'discount-calculator':
      return ['Enter the original price.', 'Enter the discount percentage and any tax or extra discount options.', 'Review the estimated savings and final price before purchasing.'];
    case 'password-generator':
      return ['Choose a password length.', 'Select the character types allowed by the websites where you will use it.', 'Generate a password and save it in a trusted password manager. Do not share it.'];
    case 'json-formatter':
      return ['Paste JSON into the input area.', 'Choose format or minify.', 'Read any validation message and correct syntax errors before using the data.'];
    case 'base64-encoder-decoder':
      return ['Choose whether you want to encode or decode.', 'Enter the text or Base64 value.', 'Run the conversion and check the output before using it. Base64 is encoding, not encryption.'];
    case 'uuid-generator':
      return ['Choose how many identifiers to generate if that option is available.', 'Generate the UUID values.', 'Copy the identifier you need and avoid assuming it grants access or proves identity.'];
    case 'url-encoder-decoder':
      return ['Paste the URL component or encoded text.', 'Choose encode or decode.', 'Review the result before placing it in a link or query string.'];
    case 'regex-tester':
      return ['Enter a regular expression pattern.', 'Paste sample text to test.', 'Review matches, groups and errors; test edge cases before using the pattern in an application.'];
    case 'yaml-to-json-converter':
      return ['Paste valid YAML into the input field.', 'Run the conversion.', 'Review the generated JSON and check that the data structure is what your application expects.'];
    case 'text-diff-checker':
      return ['Paste the original text into the first field.', 'Paste the revised text into the second field.', 'Compare highlighted additions and removals, then verify important changes in context.'];
    case 'unix-timestamp-converter':
      return ['Enter a Unix timestamp or choose a date and time.', 'Select seconds or milliseconds when asked.', 'Review the converted value and confirm the intended time zone.'];
    case 'color-converter':
      return ['Enter a color in HEX, RGB or HSL format.', 'Review the converted values and preview.', 'Copy the format required by your design or code.'];
    case 'html-entity-encoder-decoder':
      return ['Paste the text containing special characters or HTML entities.', 'Choose encode or decode.', 'Review the result before inserting it into a webpage. Encoding does not replace safe HTML handling.'];
    default:
      return ['Open the tool and read the on-page instructions.', 'Enter the information requested by the tool.', 'Review the result and check it before relying on it.'];
  }
}

function whenToUse(tool: ToolDefinition) {
  switch (tool.category) {
    case 'calculators': return tool.slug === 'age-calculator' ? 'Use the Age Calculator when you want to work out someone’s calendar age between a date of birth and a chosen comparison date. It is useful for checking birthdays, planning age-related milestones and understanding the time between two dates. For legal eligibility or official records, follow the rules of the relevant organization or jurisdiction.' : 'Use this when you need a quick estimate or calculation based on the numbers and options you enter. Check important financial or personal decisions against an authoritative source.';
    case 'text': return 'Use this when you need to inspect, transform or prepare text for writing, publishing, study or another digital task.';
    case 'datetime': return 'Use this when you need to check a date, compare times or understand a time-zone difference. Confirm the selected city, date and time zone.';
    case 'productivity': return 'Use this when you want help generating a value or completing a repeatable everyday task. Review the settings before using the result.';
    case 'developer': return 'Use this when working with code, structured data, web addresses or development workflows. Test outputs in your own project before deploying them.';
    case 'ai': return 'Use this when you want AI assistance with research, writing, design, video, audio, coding or productivity. Review generated results and check the provider’s terms and privacy settings.';
    default: return 'Use this when it matches the task you are trying to complete.';
  }
}

type ToolFinderFaq = { question: string; answer: string };

function getFallbackFaqs(tool: ToolDefinition): ToolFinderFaq[] {
  const name = tool.name;
  const faqs: Record<ToolDefinition['category'], ToolFinderFaq[]> = {
    calculators: [
      { question: `What information do I need to use ${name}?`, answer: 'Enter the values requested by each field and check their units. If the result depends on a rate, date or time period, confirm the assumptions before calculating.' },
      { question: 'How accurate is the result?', answer: 'The result is based on the inputs and calculation method provided by this tool. It may not include fees, taxes, provider rules or other real-world conditions, so verify important figures independently.' },
      { question: 'Can I use the result as professional advice?', answer: 'No. Treat it as a general estimate or planning aid. For important financial, legal or eligibility decisions, confirm the details with the relevant provider or qualified professional.' },
    ],
    text: [
      { question: `What kind of text can I use with ${name}?`, answer: 'Start with a short sample of the text you want to process. Check whether line breaks, punctuation, special characters and formatting are handled as expected.' },
      { question: 'Will the result be ready to publish?', answer: 'Review spelling, names, numbers, quotations, formatting and context before using the output in a document, application or public post.' },
      { question: 'Does this tool replace proofreading?', answer: 'No. A text utility performs a specific operation; it does not automatically verify facts, tone, originality or suitability for your audience.' },
    ],
    datetime: [
      { question: `What should I check when using ${name}?`, answer: 'Confirm the date, time zone, locale and units requested by the tool. For time conversions, use the actual date because daylight-saving rules can change the offset.' },
      { question: 'Why might my result differ from another device?', answer: 'Devices can use different time zones, locale settings, clock settings or date formats. Compare results using the same reference date and time zone.' },
      { question: 'Can I rely on the result for an important deadline?', answer: 'Use it as a helpful reference, then confirm critical appointments, travel times and deadlines with the official calendar, provider or organization.' },
    ],
    productivity: [
      { question: `How do I get a useful result from ${name}?`, answer: 'Choose the option that matches your goal, enter the requested information and review the available settings before generating a result.' },
      { question: 'Can I save or share the result?', answer: 'Use the copy or export options provided by the tool, then check that the output is complete and suitable for its destination.' },
      { question: 'Should I enter private information?', answer: 'Avoid entering passwords, payment details, confidential records or sensitive personal information. Review the relevant privacy information before using any online service with non-public data.' },
    ],
    developer: [
      { question: `What should I test with ${name}?`, answer: 'Begin with a small, representative sample. Include ordinary inputs and edge cases such as empty values, special characters and unexpected formatting.' },
      { question: 'Does a successful result guarantee my code or data is correct?', answer: 'No. A conversion or syntax check does not prove that code is secure, compatible or correct for your application. Test the output in your own environment.' },
      { question: 'Can I use confidential project data?', answer: 'Do not paste secrets, API keys, credentials or proprietary data into an online tool unless you have verified that its data handling is approved for that information.' },
    ],
    ai: [
      { question: `What can I use ${name} for?`, answer: 'Check the guide and the provider’s current feature list to see which tasks are supported. Availability can vary by account, region and plan.' },
      { question: 'Is the service free?', answer: 'Pricing, free allowances and usage limits can change. Check the provider’s official pricing page before relying on a free feature or starting a paid plan.' },
      { question: 'Should I trust AI-generated results?', answer: 'No AI service is error-free. Verify factual claims, review generated media and code, and check the provider’s privacy and usage terms before sharing sensitive information.' },
    ],
  };
  return faqs[tool.category];
}

export function ToolFinderPage() {
  const { search } = useLocation();
  useDocumentMeta({
    title: 'HABARI Tool Finder | Search Tools by Task and Read Guides',
    description: 'Find a calculator, text utility, developer helper or AI service by describing your task. Compare results and follow practical step-by-step guides.',
  });

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  useEffect(() => {
    const requestedCategory = new URLSearchParams(search).get('category');
    setCategory(requestedCategory === 'ai' ? 'ai' : 'all');
  }, [search]);
  const allTools = searchTools('');
  const results = useMemo(() => allTools.filter((tool) => {
    const categoryMatch = category === 'all' || tool.category === category;
    return categoryMatch && matchesSearch(tool, query);
  }), [allTools, category, query]);

  return (
    <div className="min-h-screen bg-[#100f15] text-white">
      <section className="habari-masthead relative overflow-hidden px-4 py-12 text-center text-white sm:px-6 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_10%,rgba(99,102,241,0.34),transparent_44%),radial-gradient(ellipse_at_88%_85%,rgba(34,211,238,0.16),transparent_36%)]" />
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/[0.07] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">
            <Compass className="h-4 w-4" aria-hidden="true" /> HABARI Tool Finder & Help Center
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">Find the right tool for your task</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Search by what you want to do, not just by a tool’s name. Explore practical guides, learn how each tool works and find answers to common questions.
          </p>
          <label htmlFor="tool-finder-search" className="sr-only">Describe what you want to do or search for a tool</label>
          <div className="relative mx-auto mt-8 max-w-2xl">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" aria-hidden="true" />
            <input id="tool-finder-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="For example: calculate a loan, compare text, convert time..." className="w-full rounded-2xl border border-white/20 bg-white py-4 pl-14 pr-5 text-base text-slate-900 shadow-xl outline-none placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-300/25" />
          </div>
          <p className="mt-3 text-sm text-slate-400">Try: “make a strong password”, “count words”, “convert a time zone” or “format JSON”.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-labelledby="finder-results-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">Explore the collection</p>
            <h2 id="finder-results-title" className="mt-2 text-2xl font-extrabold sm:text-3xl">Tools and practical guides</h2>
            <p className="mt-2 text-sm text-slate-400" aria-live="polite">Showing {results.length} of {allTools.length} tools</p>
          </div>
          <Link to="/tools" className="inline-flex items-center gap-2 font-semibold text-violet-300 hover:text-white">Open the simple tool list <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter tools by category">
          <button type="button" onClick={() => setCategory('all')} aria-pressed={category === 'all'} className={'rounded-full border px-4 py-2 text-sm font-semibold ' + (category === 'all' ? 'border-violet-400 bg-violet-500 text-white' : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10')}>All categories</button>
          {CATEGORIES.map((item) => (
            <button key={item.id} type="button" onClick={() => setCategory(item.id)} aria-pressed={category === item.id} className={'rounded-full border px-4 py-2 text-sm font-semibold ' + (category === item.id ? 'border-violet-400 bg-violet-500 text-white' : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10')}>
              {item.name}
            </button>
          ))}
        </div>

        {results.length > 0 ? (
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {results.map((tool) => {
              const Icon = tool.icon;
              const steps = howToUse(tool);
              const guide = TOOL_GUIDE_DETAILS[tool.slug];
              const faqs = guide?.faqs.length ? guide.faqs : getFallbackFaqs(tool);
              return (
                <article key={tool.slug} id={tool.slug} className="scroll-mt-24 rounded-3xl border border-white/10 bg-[#211f28] p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-300">{tool.category.replace('-', ' ')}</p>
                      <h3 className="mt-1 text-xl font-extrabold">{tool.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{tool.description}</p>
                    </div>
                  </div>
                  <div className="mt-5 rounded-2xl bg-white/[0.04] p-4">
                    <h4 className="font-bold text-white">When should I use it?</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{whenToUse(tool)}</p>
                  </div>
                  <div className="mt-5">
                    <h4 className="font-bold text-white">How to use {tool.name}</h4>
                    <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">
                      {steps.map((step, index) => <li key={index}>{step}</li>)}
                    </ol>
                  </div>
                  {guide ? (
                    <section className="mt-5 space-y-5 rounded-2xl border border-violet-300/15 bg-violet-400/[0.06] p-4 sm:p-5" aria-label={tool.name + ' practical guide'}>
                      <div>
                        <h4 className="font-bold text-white">What this tool helps you do</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-300">{guide.overview}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Practical example</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-300">{guide.example}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Important things to check</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-300">{guide.check}</p>
                      </div>
                    </section>
                  ) : null}
                  <details className="mt-5 rounded-2xl border border-white/10 p-4">
                    <summary className="cursor-pointer font-semibold text-violet-200">Questions and answers about {tool.name}</summary>
                    <div className="mt-4 space-y-4 text-sm leading-6">
                      {faqs.map((faq) => (
                        <div key={faq.question}>
                          <h5 className="font-bold text-white">{faq.question}</h5>
                          <p className="mt-1 text-slate-300">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </details>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-500">Also searched as: {tool.keywords.join(', ')}</p>
                    <Link to={'/tools/' + tool.slug} className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-400">Try this tool <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-white/20 px-6 py-14 text-center">
            <HelpCircle className="mx-auto h-9 w-9 text-violet-300" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-bold">No matching tools found</h3>
            <p className="mt-2 text-sm text-slate-400">Try a shorter search or choose another category. You can also browse all tools.</p>
            <button type="button" onClick={() => { setQuery(''); setCategory('all'); }} className="mt-5 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-400">Clear search</button>
          </div>
        )}
      </section>

      <section className="border-y border-white/10 bg-[#191720]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">About the website</p>
            <h2 className="mt-3 text-3xl font-extrabold">What is HABARI?</h2>
            <p className="mt-5 leading-7 text-slate-300">HABARI is an online collection of practical digital tools designed to help people complete everyday tasks in one convenient place. The collection includes calculators, text utilities, date and time tools, productivity helpers and developer utilities.</p>
            <p className="mt-4 leading-7 text-slate-300">The aim is to make useful online tasks easier to find and understand. Visitors can search by task, read a guide, open a tool and review the result. Tool availability and features may change as the website is maintained.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/about" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">Read About HABARI <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#211f28] p-7">
            <div className="flex items-center gap-3"><Sparkles className="h-6 w-6 text-fuchsia-300" aria-hidden="true" /><h3 className="text-xl font-bold">How HABARI works</h3></div>
            <ol className="mt-6 space-y-5">
              <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500 font-bold">1</span><div><h4 className="font-bold">Describe your task</h4><p className="mt-1 text-sm leading-6 text-slate-300">Search using everyday words, such as “work out a discount” or “compare two text files”.</p></div></li>
              <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500 font-bold">2</span><div><h4 className="font-bold">Read the guide</h4><p className="mt-1 text-sm leading-6 text-slate-300">See what the tool does, when it may help and the basic steps to use it.</p></div></li>
              <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500 font-bold">3</span><div><h4 className="font-bold">Open and check the result</h4><p className="mt-1 text-sm leading-6 text-slate-300">Use the tool, review the output and verify important results before relying on them.</p></div></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="flex items-center gap-3"><HelpCircle className="h-6 w-6 text-violet-300" aria-hidden="true" /><h2 className="text-2xl font-extrabold sm:text-3xl">HABARI questions and answers</h2></div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-[#211f28] p-5"><h3 className="font-bold">Are the tools free to use?</h3><p className="mt-2 text-sm leading-6 text-slate-300">HABARI’s built-in online tools are available to use without a HABARI account. AI services listed in the directory are provided by third parties; some offer free access, while others require a paid plan or limit features. Check each provider’s current pricing and terms before signing up.</p></article>
          <article className="rounded-2xl border border-white/10 bg-[#211f28] p-5"><h3 className="font-bold">Do I need an account?</h3><p className="mt-2 text-sm leading-6 text-slate-300">You can browse the website and open its tools without creating a HABARI account.</p></article>
          <article className="rounded-2xl border border-white/10 bg-[#211f28] p-5"><h3 className="font-bold">How do I choose the right tool?</h3><p className="mt-2 text-sm leading-6 text-slate-300">Search for the task you want to complete, read the guide and choose the tool that matches your needs.</p></article>
          <article className="rounded-2xl border border-white/10 bg-[#211f28] p-5"><h3 className="font-bold">What if a tool does not work?</h3><p className="mt-2 text-sm leading-6 text-slate-300">Refresh the page, check your entries and try a current browser. If the issue continues, use the Contact page and describe what happened.</p></article>
          <article className="rounded-2xl border border-white/10 bg-[#211f28] p-5"><h3 className="font-bold">Does a calculator give an official quote?</h3><p className="mt-2 text-sm leading-6 text-slate-300">No. Calculator results are estimates based on the values entered. Check official terms, fees and conditions with the relevant provider.</p></article>
          <article className="rounded-2xl border border-white/10 bg-[#211f28] p-5"><h3 className="font-bold">How can I send feedback?</h3><p className="mt-2 text-sm leading-6 text-slate-300">Visit the Contact page to send a question, report a problem or suggest an improvement.</p></article>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-violet-300/20 bg-gradient-to-br from-[#302044] to-[#201b2b] p-7 sm:p-9">
          <div className="flex items-center gap-3"><BookOpen className="h-6 w-6 text-fuchsia-200" aria-hidden="true" /><h2 className="text-2xl font-extrabold">Need more help?</h2></div>
          <p className="mt-3 max-w-2xl leading-7 text-violet-100/80">Browse the full collection, read more about the project or contact HABARI if you have a question or notice an issue.</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link to="/tools" className="font-semibold text-fuchsia-200 hover:text-white">All tools <ArrowRight className="ml-1 inline h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/about" className="font-semibold text-fuchsia-200 hover:text-white">About HABARI <ArrowRight className="ml-1 inline h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/contact" className="font-semibold text-fuchsia-200 hover:text-white">Contact <ArrowRight className="ml-1 inline h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
