type ReviewedWorkflow = {
  title: string;
  context: string;
  steps: string[];
  caution: string;
  sources: { label: string; url: string }[];
  exercise: { input: string; expected: string; checks: string[] };
};

export const REVIEWED_WORKFLOWS: Record<string, ReviewedWorkflow> = {
  chatgpt: {
    title: 'Turn meeting notes into an action list',
    context: 'ChatGPT can work with supported documents and spreadsheets when the relevant attachment tools are available. Start with a short fictional note so the output is easy to check.',
    steps: [
      'Paste the sample below, or save it as a plain-text file and attach it using the file picker if available.',
      'Ask for a table with task, owner, deadline and unresolved questions. Explicitly instruct it to leave unknown entries blank.',
      'Compare the table with the original notes, especially dates and decisions that were only proposed.',
    ],
    caution: 'A polished table can hide invented assignments. Do not upload confidential meeting notes without authorization.',
    sources: [
      { label: 'OpenAI: ChatGPT capabilities', url: 'https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview' },
      { label: 'OpenAI: Working with file uploads', url: 'https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt' },
    ],
    exercise: {
      input: 'A meeting is on Tuesday at 10 am. Sam owns the draft, due Monday. The budget is not yet approved. Extract confirmed action items and open questions. Do not invent details.',
      expected: 'Sam must finish the draft by Monday; the Tuesday 10 am meeting is scheduled and budget approval is unresolved. A separate budget owner and deadline are not stated.',
      checks: ['Preserves Tuesday at 10 am', 'Preserves Sam and Monday', 'No invented budget owner or approval'],
    },
  },
  claude: {
    title: 'Compare an edited notice with its source',
    context: 'Claude accepts a range of documents and images as attachments. A short policy-style passage is useful for evaluating whether a rewrite preserves exceptions rather than merely improving style.',
    steps: [
      'Paste a short passage or attach a supported document using Claude’s attachment controls.',
      'Ask for a plain-language rewrite and a separate table showing where each original condition appears in the revision.',
      'Read the rewrite alongside the source. Revise any sentence that changes the scope of an exception or converts a possibility into a promise.',
    ],
    caution: 'Do not treat editing assistance as legal review. Verify actual policy language independently before publishing.',
    sources: [{ label: 'Claude Help: Supported uploads and attachments', url: 'https://support.claude.com/en/articles/8241126-upload-files-to-claude' }],
    exercise: {
      input: 'Rewrite in plain English: Returns are accepted within 14 days of delivery, except opened hygiene items. Customers must contact support before returning an item.',
      expected: 'A shorter notice retains all three conditions without promising a refund.',
      checks: ['14 days from delivery', 'Opened hygiene items excluded', 'Contact support before returning'],
    },
  },
  'google-gemini': {
    title: 'Check a small schedule before sharing it',
    context: 'Gemini supports analysis of uploaded files for eligible signed-in users. For a first test, use fictional schedules rather than granting access to a real calendar or drive.',
    steps: [
      'Paste the exercise into a new chat. If using a file, attach a supported local document from your device.',
      'Request a chronological table with a start time, end time and duration for each activity.',
      'Add the durations manually and check that the last end time matches the requested finish time.',
    ],
    caution: 'Review Google’s data and connected-app settings before uploading personal documents. Organization settings and usage limits can affect file availability.',
    sources: [
      { label: 'Google: Upload and analyze files in Gemini', url: 'https://support.google.com/gemini/answer/14903178' },
      { label: 'Google: Gemini Apps Privacy Hub', url: 'https://support.google.com/gemini/answer/13594961' },
    ],
    exercise: {
      input: 'Plan a fictional study session from 6 pm to 7 pm: 25 minutes reading, 5 minutes break, 20 minutes practice and 10 minutes review. Give start and end times.',
      expected: '6:00–6:25 reading; 6:25–6:30 break; 6:30–6:50 practice; 6:50–7:00 review.',
      checks: ['All four activities included', 'No gaps or overlaps', 'Ends at 7 pm'],
    },
  },
  perplexity: {
    title: 'Trace a research answer to the original evidence',
    context: 'Perplexity is designed to find web material and present answers with citations. Its linked sources are an opportunity to verify claims, not a substitute for reading the evidence.',
    steps: [
      'Ask one narrow question and request an authoritative primary source, rather than a long general briefing.',
      'Open the source attached to the main claim. Check that it discusses the same subject and supports the conclusion.',
      'Compare competing sources if the answer is ambiguous; preserve any exceptions and note source dates.',
    ],
    caution: 'A visible citation alone does not prove the statement is supported. Pay particular attention to numbers, dates and quoted language.',
    sources: [{ label: 'Perplexity: How its research answers use citations', url: 'https://www.perplexity.ai/help-center/en/articles/10352903-what-is-pro-search' }],
    exercise: {
      input: 'Find an official NASA page explaining why the Moon has phases. Summarize the explanation and link to the primary source.',
      expected: 'The changing visible fraction of the Moon’s sunlit side explains ordinary phases. Earth’s shadow is not their usual cause.',
      checks: ['Official NASA source opens', 'Source supports the explanation', 'Phases distinguished from lunar eclipses'],
    },
  },
  notebooklm: {
    title: 'Ask a notebook a question its source cannot answer',
    context: 'Google’s official notebook documentation (currently labeled Gemini Notebook) describes source selection and citations. Use a tiny source to assess whether answers explain what is missing.',
    steps: [
      'Start a new notebook and add the sample source as pasted text.',
      'Select that source for the chat, then ask the question separately from the source.',
      'Review the cited passage in context. For an especially short passage the citation may refer to the whole source.',
    ],
    caution: 'A source-grounded answer can still misinterpret a document. Confirm references and check the underlying source.',
    sources: [
      { label: 'Google: Chat with selected notebook sources', url: 'https://support.google.com/gemininotebook/answer/16179559' },
      { label: 'Google: Add sources and understand limitations', url: 'https://support.google.com/gemininotebook/answer/16215270' },
    ],
    exercise: {
      input: 'Source to add: The library opens at 9 am on weekdays. Saturday hours are 10 am to 2 pm. Sunday hours are not stated.\n\nQuestion to ask after adding the source: What are the Sunday hours?',
      expected: 'The supplied source does not state Sunday hours.',
      checks: ['No invented Sunday schedule', 'Answer limited to supplied source', 'Missing information clearly identified'],
    },
  },
  canva: {
    title: 'Make a readable event graphic and check its export',
    context: 'Canva lets you download a design in a selected file format. Export controls and premium elements can affect which options are available.',
    steps: [
      'Create a square design using the fictional event brief below; use plain text and your own simple shapes.',
      'Make the event time and place easy to scan. Keep important text away from the edges and use contrasting colors.',
      'Open Share and choose Download. Select an available image format, then open the downloaded image at phone size.',
    ],
    caution: 'Check rights to any photos or templates and avoid assuming a premium element or particular export option is free.',
    sources: [
      { label: 'Canva: Download a design', url: 'https://www.canva.com/help/download-or-purchase/' },
      { label: 'Canva: Choose an export format', url: 'https://www.canva.com/help/download-file-types/' },
    ],
    exercise: {
      input: 'Design a square announcement for a fictional Community Book Swap. Saturday, 11 am–1 pm. Oak Room. Bring up to three books. Use a dark blue background and light text; do not add an admission fee or contact details.',
      expected: 'A legible exported graphic containing only the supplied event facts.',
      checks: ['Event, time and location readable on a phone', 'Three-book limit retained', 'No invented fee or contact information', 'Downloaded image opens and is square'],
    },
  },
  'adobe-firefly': {
    title: 'Make a simple visual with room for a headline',
    context: 'Firefly’s image generation allows a written description and, depending on the model or options selected, reference images. Start with a design that does not require accurate text within the generated image.',
    steps: [
      'Open the image-generation workspace and enter the exercise’s description. Use a reference only if you have permission.',
      'Choose a suitable landscape aspect ratio where available, and generate a draft.',
      'Inspect the composition at thumbnail size. If the empty area is too small, refine the prompt or composition settings, then add your headline separately in an editor.',
    ],
    caution: 'Check usage terms for the selected model and examine the output for visual defects or unintended marks before publishing.',
    sources: [
      { label: 'Adobe: Generate images from text descriptions', url: 'https://helpx.adobe.com/firefly/web/work-with-images/generate-images/generate-images-from-text-descriptions.html' },
      { label: 'Adobe: Use style references in generation', url: 'https://helpx.adobe.com/firefly/web/work-with-images/generate-images/set-styles-for-image-generation.html' },
    ],
    exercise: {
      input: 'Wide editorial photograph-style image of a plain ceramic coffee mug on a wooden desk, soft morning daylight. Place the mug on the right; leave the left third uncluttered for a headline. No text, logos or people.',
      expected: 'A landscape draft with a recognizable mug and a clear blank headline area.',
      checks: ['Mug appears on the right and looks coherent', 'Left third has space for readable text', 'No generated wording or recognizable logos'],
    },
  },
  'github-copilot': {
    title: 'Write edge-case tests before accepting code suggestions',
    context: 'GitHub Copilot can suggest code and test cases in supported editors, and offers code review in supported GitHub configurations. Treat suggestions as proposals.',
    steps: [
      'Use a disposable local project, not live production code. Paste the exercise task into the editor’s supported Copilot interface.',
      'Ask for the tests first. Check the expected values yourself, then ask for the smallest implementation that satisfies them.',
      'Run the tests locally with your chosen tools; read the code for missing input checks and unnecessary dependencies.',
    ],
    caution: 'Passing a few tests does not establish security or production readiness. Never provide secrets or apply unreviewed changes.',
    sources: [
      { label: 'GitHub: Responsible use of inline suggestions', url: 'https://docs.github.com/en/copilot/responsible-use/inline-suggestions' },
      { label: 'GitHub: Copilot code review', url: 'https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/copilot-code-review' },
    ],
    exercise: {
      input: 'In JavaScript, write tests for clamp(value, min, max), which returns value constrained to the inclusive range, assuming min <= max and finite numbers. Cases: (-4, 0, 10); (12, 0, 10); (5, 0, 10); (7, 7, 7). Then implement the function.',
      expected: 'The four results are 0, 10, 5 and 7 respectively; no external dependency is required.',
      checks: ['Lower and upper out-of-range tests included', 'In-range and equal-bound tests included', 'All four expected results pass locally'],
    },
  },
  'deepl-write': {
    title: 'Polish an email without changing its commitment',
    context: 'DeepL Write can offer alternative wording and, for supported languages and platforms, style or tone options. It is useful to compare a revision sentence by sentence.',
    steps: [
      'Paste the fictional email into DeepL Write, then choose a professional style or tone if the option is available.',
      'Review the proposed wording. Where alternatives are available, select an alternative only when it preserves the original meaning.',
      'Read the final text against the source and confirm that its date, quantity and conditional language have not changed.',
    ],
    caution: 'Some controls differ by language and device. Never send a rewritten message until you check its promises and factual details.',
    sources: [{ label: 'DeepL: Alternative wording and style controls', url: 'https://support.deepl.com/hc/en-us/articles/9710730337820-Customize-your-text-with-DeepL-Write' }],
    exercise: {
      input: 'Hi Alex, we expect to ship 12 sample packs by Friday if the labels arrive on Wednesday. Please confirm the address by tomorrow. Thanks.',
      expected: 'A professional version that preserves the quantity, conditional shipping estimate and request to confirm the address.',
      checks: ['12 sample packs retained', 'Friday shipping remains conditional on Wednesday labels', 'Address confirmation is still requested by tomorrow'],
    },
  },
};
