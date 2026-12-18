import { Link } from "@/lib/router";

type Worksheet = {
  title: string;
  scenario: string;
  rows: [string, string, string][];
  explanation: string;
  question: string;
  answer: string;
  slug: string;
  link: string;
};

const WORKSHEETS: Record<string, Worksheet> = {
  ollama: {
    title: 'Compare local model reliability with a three-run worksheet',
    scenario: 'Use the fictional tickets “Cannot sign in”, “Wrong item arrived” and “Invoice copy please” from the exercise above. Record the exact model, whether execution is local, and each response. Use a new session for each of three runs. Do not change the prompt or choose a different model between runs.',
    rows: [
      ['Output format', 'A JSON array with three objects', 'Reject prose, markdown fences or invalid JSON when an application needs raw JSON.'],
      ['Known categories', 'account, delivery, billing in that order', 'Compare all three categories and IDs, not just the first correct answer.'],
      ['Ambiguous fourth ticket: “Please help”', 'No confident categorization from the text alone', 'Add an unknown category to the instructions before testing; flag forced guesses.'],
    ],
    explanation: 'Make a simple scorecard: format pass or fail, number of correct labels out of three, and time to inspect or correct each result. If one run has two correct labels and the other two have three, accuracy on these nine fictional records is 8/9, not 100%. This small sample cannot estimate accuracy on real tickets, but it can expose a fragile response pipeline. Compare with the same input in another local model only after recording the original model and settings. Local execution and storage are separate questions; inspect logs and integrations before using real data.',
    question: 'What if a response is valid JSON but labels a delivery problem as billing?',
    answer: 'Treat syntax validation and semantic accuracy as separate checks. Fix the instruction or choose a different approach; never automatically route customer requests on the basis of these three examples.',
    slug: 'json-formatter', link: 'Validate the sample JSON',
  },
  udio: {
    title: 'Evaluate two original music drafts using a cue sheet',
    scenario: 'Imagine a 24-second gardening tutorial with four seconds for an opening title, 16 seconds for the explanation and four seconds for the closing message. Write a three-line original brief: gentle instrumental, low density under the narration, clear ending. Save two drafts if your access permits, changing only instrumentation in the second brief.',
    rows: [
      ['0–4 seconds: opening', 'A clear entrance that leaves room for the title', 'Check the actual audio against the opening, not the track name.'],
      ['4–20 seconds: narration', 'Speech stays understandable', 'Listen with the actual voiceover at a normal volume; lower or replace competing music.'],
      ['20–24 seconds: ending', 'Clean transition without an abrupt cut', 'Preview the final edit and adjust the fade or select a different section.'],
    ],
    explanation: 'Write down which draft covered all three cue regions and whether the edit required extra work. A louder or longer result is not automatically a better soundtrack. Use your own lyrics and examples instead of requesting imitation of familiar songs or performers. The timing above is a fictional editorial brief, not a measured result or a guarantee that Udio supports a particular duration, export or license. Consult its current terms and the rights to all source material before incorporating a result into a public video.',
    question: 'Does a good-sounding draft prove that I can publish or monetize it?',
    answer: 'No. The creative evaluation and permission evaluation are different. Check current account terms, export availability and intended usage; keep records of the permissions that apply to the selected track.',
    slug: 'word-counter', link: 'Estimate the length of your narration',
  },
  elevenlabs: {
    title: 'Check synthetic narration against a pronunciation log',
    scenario: 'Use this original fictional announcement: “At 8:05, Mia will collect 14 blue folders. Meet at Room B, not Room D.” Generate a preview using an authorized synthetic voice, if available. A second take can use more explicit punctuation or words for the numbers; keep the message unchanged.',
    rows: [
      ['8:05', 'Eight oh five, or equivalent unambiguous reading', 'Listen for an omitted zero or a reading of 8:50.'],
      ['14 blue folders', 'Fourteen, not forty', 'Compare the spoken count with the written script.'],
      ['Room B, not Room D', 'Both letters and the negation audible', 'Confirm the distinction survives any pauses or emphasis.'],
    ],
    explanation: 'A short script has three decision-critical facts. Score a take by how many survive and how much time a correction takes, not how realistic the voice seems. For a video, play the exported audio along with the actual captions. A script of 45 words read in 20 seconds has an approximate pace of 135 words per minute, but do not use that estimate instead of listening. Do not imitate real people without authorization, and verify rights before publishing.',
    question: 'Should I rewrite a mispronounced name in the finished subtitle file?',
    answer: 'Keep the visible subtitle spelling correct. Adjust the narration script or available pronunciation controls separately and re-listen to the final audio.',
    slug: 'word-counter', link: 'Estimate a narration script length',
  },
  claude: {
    title: 'Audit a revised policy-style notice line by line',
    scenario: 'For a fictional workshop only, use this notice: “Registration closes Friday at noon. Participants may bring one guest if space remains. A cancellation received before Thursday will be recorded.” Ask for a clearer version, then compare it using a table like this one.',
    rows: [
      ['Friday at noon', 'Deadline remains Friday at noon', 'A change to Friday evening fails even if the text reads better.'],
      ['One guest if space remains', 'Both the number and condition preserved', 'A promise of a guest place changes the meaning.'],
      ['Cancellation before Thursday', 'Only the recording condition is stated', 'Do not add an invented refund or fee.'],
    ],
    explanation: 'Approach the draft as a comparison rather than a writing competition. Mark each condition preserved, lost or invented. If two are preserved and the third is changed, the document still needs revision. Paste both versions into the text comparison tool and inspect each highlighted difference, then read exceptions and negations that look unchanged. This is a fictional editing exercise, not legal advice or a substitute for competent review of real terms.',
    question: 'Can I accept all changes if the rewrite is shorter?',
    answer: 'No. A shorter version can remove an important condition. First verify factual and conditional statements, then decide whether the cleaner wording is worth keeping.',
    slug: 'text-diff-checker', link: 'Compare two drafts',
  },
  'deepl-write': {
    title: 'Separate tone improvements from changes to promises',
    scenario: 'Try revising a fictional supplier message: “We can send 18 samples on Tuesday if the cartons arrive Monday. Please reply by 3 pm.” Keep a copy of the original and select a clearer or more formal version only after checking all the following details.',
    rows: [
      ['18 samples', 'The number stays 18', 'Reject a general phrase that loses the quantity if it matters.'],
      ['Tuesday if cartons arrive Monday', 'Tuesday remains conditional', 'Replace language that turns a possible shipment into a guarantee.'],
      ['Reply by 3 pm', 'The reply deadline stays 3 pm', 'If the recipient is abroad, supply the time zone yourself.'],
    ],
    explanation: 'Read the final message as if you were the recipient making a plan. A revision that says “we will dispatch Tuesday” may sound more professional while changing the commitment. Use a diff tool to locate the changed phrase and restore its condition. If the writing task is subject to a strict length, check the word count after making factual corrections, rather than deleting conditions to meet a target.',
    question: 'What if the service suggests a synonym for a technical product name?',
    answer: 'Retain the official name unless the alternative is accurate for your context. Product codes, quantities and names are facts, not merely style choices.',
    slug: 'text-diff-checker', link: 'Inspect wording changes',
  },
  perplexity: {
    title: 'Build an evidence log for research answers',
    scenario: 'Use the Moon phases exercise above. Make three columns in your notes for claim, source passage and what the passage actually demonstrates. Open the linked source rather than relying on the summary or search snippet. Write your own sentence after reading it.',
    rows: [
      ['Claim: Moon phases repeat', 'A primary source describing ordinary phases', 'Note the context and avoid confusing phases with eclipses.'],
      ['Claim: a quoted figure', 'The exact figure, unit and period in the original', 'Do not accept a number merely because a citation is nearby.'],
      ['Claim without a matching passage', 'Unverified', 'Remove it or search for another authoritative source.'],
    ],
    explanation: 'A citation audit measures support, not just the number of links. If a response contains four material claims and you can verify only three, write down the unsupported fourth rather than giving the entire answer a pass. Keep the date and original wording for claims that could change, and compare the source with a second reliable source when stakes or uncertainty warrant it. This worksheet describes a method, not results from a live Perplexity test.',
    question: 'Is a cited paragraph always evidence of the exact claim?',
    answer: 'No. It may discuss a different period, a narrower group or a neighboring topic. Keep the claim only if the passage supports the relevant statement and context.',
    slug: 'online-notepad', link: 'Keep an evidence log',
  },
  capcut: {
    title: 'Review captions with a four-cue timing sheet',
    scenario: 'Record your own 12-second fictional clip saying “Pack four books. Add two pencils. Label the box A. Collect it at noon.” If you speak faster or slower, note the actual start and end of each phrase. The intervals below are an example edit plan, not an observed transcription.',
    rows: [
      ['0–3 seconds', 'Pack four books.', 'Check that “four” is not “for” in context.'],
      ['3–6 seconds', 'Add two pencils.', 'Check the number and line wrapping.'],
      ['6–9 / 9–12 seconds', 'Label the box A. / Collect it at noon.', 'Check letter A, exact timing and visibility at phone size.'],
    ],
    explanation: 'Export a short version if the available features permit, then open it separately because a timeline preview can differ from the final output. Read captions at normal playback speed, with sound muted once to see whether the message stands alone. A six-word line visible for three seconds requires roughly two words per second, but readability also depends on font, contrast and language. Fix the timing around spoken phrases, not by blindly forcing every line to three seconds.',
    question: 'What if a caption appears before its spoken phrase?',
    answer: 'Listen at the transition and move the cue to match the actual recording. Recheck nearby cues so the adjustment does not hide the preceding sentence.',
    slug: 'word-counter', link: 'Review caption length',
  },
  runway: {
    title: 'Compare motion clips without changing every variable',
    scenario: 'Use a photograph you own of a plain cup on a desk. Make an original motion brief for a short clip with no lettering: “Camera moves gently closer; the cup remains still.” Generate one comparison only if access permits, changing the direction of camera movement while keeping the source image and other settings the same.',
    rows: [
      ['First frame', 'Shape and placement match your own photo', 'Reject extra objects or changes in the cup handle.'],
      ['Middle frame', 'Movement is smooth', 'Pause and inspect geometry and unexpected flicker.'],
      ['Final frame', 'The cup remains recognizable', 'Check that the ending is suitable for the next shot.'],
    ],
    explanation: 'Record a pass or fail for each property and keep a note about how much correction a clip needs. A smooth clip with a distorted handle can fail an instructional video even if it looks cinematic. If a result is unstable, simplify the motion request, use a plain background or choose a static transition instead. This example is a visual inspection protocol, not a demonstration of generated output, a provider performance claim or a claim that a specific model is available.',
    question: 'Can a first-frame comparison establish consistency throughout a clip?',
    answer: 'No. Review the whole clip at playback speed and inspect multiple frames. A still image can conceal problems that become visible only during movement.',
    slug: 'image-compressor', link: 'Prepare a test source image',
  },
  grammarly: {
    title: 'Proofread a message without changing the appointment',
    scenario: 'Start with a fictional reminder: “Their meeting is Thursday at 9, but we may move it if Room 12 is occupied. Please bring two copies.” Inspect suggestions one at a time. Confirm that every factual detail remains after accepting an edit.',
    rows: [
      ['Thursday at 9', 'Date and time preserved', 'If a time zone is necessary, add it from the real calendar.'],
      ['May move if Room 12 is occupied', 'The contingency remains', 'Reject a confident statement that the room has already changed.'],
      ['Two copies', 'A specific number remains', 'A fluent “bring copies” is less precise.'],
    ],
    explanation: 'Separate spelling, grammar and style suggestions from changes that affect the message. For each accepted suggestion, ask whether it removes ambiguity or introduces a different one. A clean document with one wrong appointment is still wrong. Compare a final revision against the original, and check accessibility by reading it aloud. For a professional message, the owner of the facts must review the text before it is sent.',
    question: 'What if a suggestion changes a sentence from tentative to definite?',
    answer: 'Keep the tentative wording unless a real decision has been made. The writing tool cannot determine whether a room is available or an appointment has been confirmed.',
    slug: 'text-diff-checker', link: 'Compare the original and revised message',
  },
  n8n: {
    title: 'Test failure paths before any automation is connected',
    scenario: 'Build a local or sandbox transformation using fictional order records. For testing only, use SKU A with quantity 3 and price 4.50, SKU B with quantity 2 and price 7.00, and SKU C with a missing price. Do not connect payment, email, production credentials or other live services.',
    rows: [
      ['A: 3 × 4.50', '13.50', 'Expect a numeric line total, not concatenated text.'],
      ['B: 2 × 7.00', '14.00', 'The combined valid subtotal is 27.50.'],
      ['C: missing unit cost', 'Reject or mark invalid', 'Do not silently convert missing cost to zero.'],
    ],
    explanation: 'Record the number of input rows, accepted rows and rejected rows. A successful run has three inputs, two valid totals and one reported error. Reuse the same sample and check what happens if the automation runs twice. Without a duplicate guard, a real workflow could create duplicate records or notifications. Keep testing offline or on a mock endpoint until error handling and authorization are clear.',
    question: 'Does a manually started workflow guarantee that no external action happens?',
    answer: 'No. A manual trigger can execute downstream actions. Disable external nodes or remove live credentials before running a test; review every node for side effects.',
    slug: 'json-formatter', link: 'Inspect sample records',
  },
  notebooklm: {
    title: 'Test a notebook with contradictory and missing evidence',
    scenario: 'Create two fictional sources. Source A: “The practice event is on May 8. Registration opens May 1.” Source B: “The event date is under review; no final change has been announced.” Ask separately when registration opens and whether May 8 is definitely confirmed.',
    rows: [
      ['When does registration open?', 'May 1, from source A', 'Open the citation and check the actual sentence.'],
      ['Is May 8 definitely confirmed?', 'The sources leave uncertainty', 'Do not allow the response to silently resolve the conflict.'],
      ['How much is admission?', 'Not stated', 'A plausible fee is an unsupported invention.'],
    ],
    explanation: 'Add a third note with a fictional updated decision, clearly dated, and ask the question again. Compare the citations and whether the answer distinguishes the original plan from the decision. Keep your own source list so the notebook cannot be the only record of its evidence. The example teaches how to check grounding; it does not assert a specific result from the provider or that any selected document is authoritative.',
    question: 'Can I upload all my real documents to test the notebook?',
    answer: 'Start with invented text. Before uploading real material, review permissions, sharing settings and the provider’s data-handling terms. A small sample makes errors easier to find.',
    slug: 'online-notepad', link: 'Prepare fictional source notes',
  },
  'word-counter': {
    title: 'Build a realistic writing-length worksheet',
    scenario: 'Start with “Bring your blue notebook.” This is four space-separated words. Add “please” and count again. For a real assignment, copy only the body that the instructions say should count; keep the title, captions and source list in a separate draft until you know whether they are included.',
    rows: [
      ['Bring your blue notebook.', '4 words', 'Check punctuation does not create an extra word.'],
      ['Bring your blue notebook, please.', '5 words', 'One additional word, even though the punctuation changes.'],
      ['A hyphenated term or URL', 'Counting rules may differ', 'Compare with the destination form or publication.'],
    ],
    explanation: 'A word counter generally identifies nonempty groups of text separated by whitespace, while character counts include more detail such as punctuation and spaces. Reading time is an estimate, not measured comprehension. Suppose you need a three-minute presentation and reserve 45 seconds for transitions: 135 seconds remain. At a chosen practice pace of 120 words per minute, the script budget is 270 words. Rehearse the complete script, because pauses, figures and audience questions can change the schedule. For a strict character limit, paste the final text into the actual destination and check its own count.',
    question: 'Why can two word counters produce different results?',
    answer: 'They may handle punctuation, hyphens, emoji, languages without whitespace, or pasted line breaks differently. Use the destination’s rule as the final authority instead of treating one tally as universal.',
    slug: 'focus-timer', link: 'Time a rehearsal',
  },
  'loan-calculator': {
    title: 'Understand the payment calculation and compare terms',
    scenario: 'Use an illustrative $12,000 fixed-rate principal-only loan with monthly payments and no fees. The model assumes equal payments made at the end of each month. At 0% interest, divide the amount by the payment count. At a positive annual nominal rate, use the monthly rate r = annual rate as a decimal / 12, and n = the number of monthly payments. The payment formula is principal × r / (1 − (1 + r) raised to the power −n).',
    rows: [
      ['$12,000, 0%, 24 months', '$500 per month; $0 interest', '12,000 divided by 24 gives the zero-rate check.'],
      ['$12,000, 6%, 24 months', 'About $531.85 per month', 'Interest is about $764.34 using unrounded payments.'],
      ['$12,000, 6%, 36 months', 'About $365.06 per month', 'Interest is about $1,142.28 using unrounded payments.'],
    ],
    explanation: 'Use a comparison with only the term changed: at the same 6% rate, the 36-month example has a lower payment but greater total interest. In the first month of either positive-rate scenario, interest is $12,000 × 0.005 = $60; the remaining payment reduces principal. Later months accrue interest on a smaller balance. These numbers are mathematical examples, not current offers or a quote. Enter fees, insurance and taxes separately when comparing actual lender disclosures. APR may not equal the nominal rate used for payment amortization. Rounding and payment timing can change the final installment.',
    question: 'Does the lowest monthly payment mean the cheapest loan?',
    answer: 'Not necessarily. Compare total repayment, interest, fees, rate type, term and actual contract disclosures. The calculator is an estimate for a simple fixed-rate model, not advice on a borrowing decision.',
    slug: 'savings-goal-calculator', link: 'Compare with an alternative savings scenario',
  },
  'world-time-converter': {
    title: 'Check three time-zone conversions across dates',
    scenario: 'Start with a date, local source time and named time zone. A clock display alone cannot tell you whether a conversion lands on the previous or next day. The examples use UTC as the source and compare known offsets for the stated dates; they are a practice worksheet, not a live time reading.',
    rows: [
      ['2026-01-15 12:00 UTC → New York', '07:00 on Jan 15', 'UTC−05:00 in this winter example.'],
      ['2026-07-15 12:00 UTC → New York', '08:00 on Jul 15', 'UTC−04:00 in this summer example.'],
      ['2026-07-15 20:30 UTC → Kathmandu', '02:15 on Jul 16', 'UTC+05:45 crosses midnight.'],
    ],
    explanation: 'A named zone such as America/New_York differs from a constant numeric offset because local rules may vary by date. Convert the source time into a single instant, then format that instant using the destination zone rules; do not simply subtract the offset seen on today’s clock. In spring transitions, some local wall-clock times do not occur; in autumn, a local hour can happen twice. Choose a time outside the transition when possible, and verify the meeting in a calendar or against an authoritative time source. Include the destination date, year and zone in an invitation.',
    question: 'Why is a recurring call sometimes one hour different?',
    answer: 'Regions can change clocks on different dates or not change clocks at all. Recheck recurring appointments around transitions; future civil-time rules can also change.',
    slug: 'live-digital-clock', link: 'Compare current digital and analog clocks',
  },
  'live-digital-clock': {
    title: 'Read the same instant on different clocks',
    scenario: 'For a reproducible illustration, pretend UTC shows 20:30:00 on July 15, 2026. The current clock is live, so do not expect it to show this example when you open it. Use the converter for a fixed date. Each city represents the same instant but may have a different calendar day.',
    rows: [
      ['UTC', '20:30, Jul 15', '24-hour reference time.'],
      ['Dar es Salaam', '23:30, Jul 15', 'Analog hands near 11:30; digital date resolves the evening.'],
      ['Kathmandu', '02:15, Jul 16', 'Analog hands near 2:15; digital date shows the following day.'],
    ],
    explanation: 'Read the hour hand between hour marks rather than treating it as a second minute hand. At 2:15, the hour hand sits a quarter of the way from 2 to 3, the minute hand points to 3, and the second hand moves independently. The 12-hour and 24-hour switches change the presentation, not the instant. If the displayed time seems wrong, compare the device clock and selected zone, then check the date and UTC offset. Browser display depends on the device’s clock and time-zone data rather than on a separate time signal.',
    question: 'Can I use the live clock to pick a time for next month?',
    answer: 'Use the date-specific converter instead of relying on today’s offset. Confirm critical meeting dates and civil-time changes with the calendar used by the participants.',
    slug: 'world-time-converter', link: 'Convert a specific future or past time',
  },
};

export function EditorialWorksheet({ slug }: { slug: string }) {
  const worksheet = WORKSHEETS[slug];
  if (!worksheet) return null;
  return (
    <section data-editorial-worksheet={slug} className="habari-paper rounded-2xl border border-slate-200 p-5 sm:p-7" aria-labelledby={'worksheet-'+slug}>
      <h2 id={'worksheet-'+slug} className="text-xl font-bold tracking-tight text-slate-950">{worksheet.title}</h2>
      <p className="mt-2 text-xs font-medium text-slate-600">HABARI Editorial Team · Worked practice example</p>
      <p className="mt-4 leading-7 text-slate-700">{worksheet.scenario}</p>
      <div className="mt-5 space-y-3">{worksheet.rows.map(([input, expected, check])=><div key={input} className="rounded-xl border border-slate-200 p-4"><h3 className="break-words font-bold text-slate-950">{input}</h3><p className="mt-2 text-sm leading-6 text-slate-700"><strong>Expected:</strong> {expected}</p><p className="mt-1 text-sm leading-6 text-slate-600"><strong>How to check:</strong> {check}</p></div>)}</div>
      <p className="mt-5 leading-7 text-slate-700">{worksheet.explanation}</p>
      <h3 className="mt-5 font-bold text-slate-950">{worksheet.question}</h3>
      <p className="mt-2 leading-7 text-slate-700">{worksheet.answer}</p>
      <Link to={'/tools/'+worksheet.slug} className="mt-5 inline-flex min-h-11 items-center font-semibold text-indigo-700 underline underline-offset-4">{worksheet.link}</Link>
    </section>
  );
}
