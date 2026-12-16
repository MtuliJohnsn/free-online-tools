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
  cursor: {
    title: 'Review an AI-generated change to an existing project',
    context: 'Cursor’s published agent guidance emphasizes inspecting changes and running a review rather than trusting generated code automatically. Interface names may differ across releases.',
    steps: [
      'Create a disposable Git branch in a small project. Ask the coding agent to explain the target function before editing it.',
      'Provide the exercise requirements and request a minimal patch plus tests. Inspect the diff for unrelated changes.',
      'Run the tests yourself and review the changed files before committing; use the agent review feature if available as a second pass.',
    ],
    caution: 'Do not let a coding agent modify production data, credentials, or unrelated files. A suggested review is not an independent security assessment.',
    sources: [{ label: 'Cursor: Agent coding and review best practices', url: 'https://prod.cursor.com/blog/agent-best-practices' }],
    exercise: {
      input: 'Add a function normalizeTags(text) to a small JavaScript project. Split on commas, trim spaces, lowercase, remove empty items and keep the first occurrence of each unique tag. Input: "News, Tech, news, , DESIGN". Add tests without changing unrelated files.',
      expected: 'The result is ["news", "tech", "design"]; an empty input returns an empty array.',
      checks: ['Output order and case correct', 'Duplicates and blank tags removed', 'Empty-input test passes', 'No unrelated files changed'],
    },
  },
  replit: {
    title: 'Build and manually verify a tiny web app',
    context: 'Replit Agent can help produce project code and, in supported modes, perform app testing. A minimal client-side app makes it easy to independently check the results.',
    steps: [
      'Create a separate project for the exercise and ask for an app that performs a single calculation without authentication, storage or external APIs.',
      'Run the preview and enter the sample values. Test a quantity of zero and invalid or blank inputs as well as the ordinary case.',
      'Review the calculation code and responsive layout; use Agent’s app testing if your plan supports it, but verify the outputs yourself.',
    ],
    caution: 'Keep this prototype private and check the provider’s usage or deployment charges before enabling hosting or extra services.',
    sources: [{ label: 'Replit: Agent app testing', url: 'https://docs.replit.com/features/agent/app-testing' }],
    exercise: {
      input: 'Create a small cart total calculator with price $12.50, quantity 3 and a 10% discount. Display subtotal, discount and final total. Reject negative quantities and prices. No API, database or sign-in.',
      expected: 'Subtotal $37.50; discount $3.75; final total $33.75. Zero quantity produces $0.00.',
      checks: ['Displayed values match all three amounts', 'Zero quantity returns zero', 'Negative inputs rejected', 'Preview remains usable on a narrow screen'],
    },
  },
  'bolt-new': {
    title: 'Prototype one browser feature without a backend',
    context: 'Bolt’s QuickStart shows how a written project description leads to a generated app and interactive preview. A small client-only prototype is a sensible first test.',
    steps: [
      'Enter the exercise scope and specify that all calculations happen in the browser with no database or login.',
      'Wait for the preview, then try the preset case, a second case, and the reset control.',
      'Inspect the generated code and check the arithmetic, mobile layout and empty input handling before exporting or deploying.',
    ],
    caution: 'Do not request unnecessary third-party integrations. Confirm usage limits or charges before increasing project scope.',
    sources: [{ label: 'Bolt: Getting started and trying the preview', url: 'https://support.bolt.new/building/quickstart' }],
    exercise: {
      input: 'Create a simple split-bill calculator: bill amount, number of people, and tip percentage. Start with $48, 4 people and 20% tip. Show total and per-person cost; validate positive integer guest counts and add a reset button.',
      expected: 'Total $57.60; $14.40 each. With zero tip, the result is $12.00 each.',
      checks: ['Default total and per-person amount correct', 'Zero-tip calculation correct', 'Zero or fractional guest count rejected', 'Reset restores documented defaults'],
    },
  },
  zapier: {
    title: 'Test a workflow before connecting production data',
    context: 'Classic Zap testing creates representative records for individual steps. Action tests can have real effects in connected apps, so use only a disposable destination and fictional data.',
    steps: [
      'Create a test-only source and destination table with the fields order_id, item and quantity. Do not connect an active customer or order system.',
      'Configure a Classic Zap to read a new test row and write the selected fields to the destination. Test each step and inspect the sample record.',
      'Run the exercise twice in an isolated test. Examine whether duplicate IDs become duplicate records and plan an explicit prevention rule before enabling real data.',
    ],
    caution: 'Tests can create or modify records. Keep real accounts, customer data and messages out of the trial. Newer workflow types may use a different testing interface.',
    sources: [{ label: 'Zapier: Test Classic Zap steps', url: 'https://help.zapier.com/hc/en-us/articles/18811411817741-Test-Classic-Zap-steps' }],
    exercise: {
      input: 'Use a fictional row: order_id=DEMO-104, item=Notebook, quantity=2. Map those three fields into a disposable destination table. Repeat the same ID and check whether the row is duplicated.',
      expected: 'A destination record with exactly the specified values. A repeated ID should be identified as a duplicate risk, not silently assumed safe.',
      checks: ['All three fields mapped accurately', 'Only disposable test records used', 'Duplicate behavior observed and documented'],
    },
  },
  n8n: {
    title: 'Test data transformations without activating a workflow',
    context: 'n8n distinguishes manually running a workflow for testing from automatic execution after publication. Use manual execution to inspect sample inputs and outputs first.',
    steps: [
      'Create a new unpublished workflow with a manual trigger and a node that produces the fictional input below.',
      'Add a transformation that calculates quantity multiplied by unit cost for each record. Run manually and inspect the node output.',
      'Add a test for an invalid quantity, then inspect execution results. Do not publish until validation and error behavior are understood.',
    ],
    caution: 'Even a manual execution may perform real actions if connected to external systems. This exercise needs no external credentials or live integrations.',
    sources: [{ label: 'n8n: Manual, partial and automatic executions', url: 'https://docs.n8n.io/build/understand-workflows/understand-executions/types-of-executions' }],
    exercise: {
      input: 'Create two fictional items: {"sku":"A","quantity":3,"unitCost":4.5} and {"sku":"B","quantity":2,"unitCost":7}. Add a lineTotal field to each; also test a record with quantity=-1.',
      expected: 'Line totals 13.50 and 14.00. The negative-quantity record should be rejected or clearly flagged.',
      checks: ['Both line totals correct', 'Original SKU fields preserved', 'Invalid quantity does not silently pass'],
    },
  },
  ollama: {
    title: 'Evaluate a small model on your own device',
    context: 'Ollama’s official quickstart describes choosing a local model or signing in for cloud models. For a local trial, verify the selected model and hardware requirements before downloading.',
    steps: [
      'Install from the official provider if appropriate and inspect available local models. Choose one that fits your disk space and memory, including the model’s license.',
      'Run the exercise in a local model session, without external connectors or private documents. Record the model name and version.',
      'Compare the output with the expected answer and repeat with the same input if needed; note any invalid format or incorrect arithmetic.',
    ],
    caution: 'Choosing Ollama does not guarantee that every model or integration runs locally. Cloud models, connected applications and logs may have separate data handling.',
    sources: [{ label: 'Ollama: Official quickstart', url: 'https://github.com/ollama/ollama/blob/main/docs/quickstart.mdx' }],
    exercise: {
      input: 'Classify these fictional tickets: "Cannot sign in", "Wrong item arrived", "Invoice copy please". Use only categories account, delivery, and billing. Return a JSON array with id (1, 2, 3) and category. No other text.',
      expected: 'Valid JSON: [{"id":1,"category":"account"},{"id":2,"category":"delivery"},{"id":3,"category":"billing"}].',
      checks: ['Output parses as JSON', 'All three labels correct', 'No added records or commentary'],
    },
  },
  runway: {
    title: 'Animate a still image with a controlled camera move',
    context: 'Runway’s image-to-video guidance explains that the starting image sets the visual scene while the text request mainly specifies movement and camera behavior.',
    steps: [
      'Use a still photograph you own, such as an object on a table with a simple background.',
      'Write a brief movement instruction. Generate a short preview with an available image-to-video model and inspect the full result.',
      'Change only one motion instruction at a time, then compare the new draft with the previous one.',
    ],
    caution: 'Watch for bending objects, new text, unexpected movements and visual flicker. Check the model’s available generation credits and usage terms.',
    sources: [{ label: 'Runway: Image-to-video prompting guide', url: 'https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide' }],
    exercise: {
      input: 'Source image: your own photograph of a plain ceramic mug on a table. Motion request: slow, smooth camera push toward the mug; soft steam drifts upward while the mug and table remain still.',
      expected: 'A coherent short clip with gentle movement, stable object geometry and no unnecessary scene changes.',
      checks: ['Camera movement is smooth', 'Mug stays recognizable and stable', 'Background shows no distracting new objects or flicker'],
    },
  },
  capcut: {
    title: 'Check captions against the original spoken audio',
    context: 'CapCut offers ways to generate, edit and export captions. The provider’s instructions describe different options depending on the editor and available plan.',
    steps: [
      'Record the exercise script in your own voice and import the short clip into the editor.',
      'Use an available caption-recognition option or enter the captions manually. Correct transcription mistakes while checking timing against the recording.',
      'Preview at phone size and export an available video or caption file. Open the exported result to check readability and synchronization.',
    ],
    caution: 'Some recognition or export options may require a paid plan. Use media you have rights to and review names and numbers manually.',
    sources: [{ label: 'CapCut: Transcript editing and captions', url: 'https://www.capcut.com/resource/tools-to-edit-a-video-by-editing-its-transcript-what-actually-cuts-the-clip' }],
    exercise: {
      input: 'Record: "Today we packed twelve notebooks. The first box has seven. The second has five. Our pickup is at four thirty." Create accurate captions for the recording.',
      expected: 'All four sentences and numbers retained in correctly timed, readable captions.',
      checks: ['Twelve, seven, five and four thirty preserved', 'Captions match speech timing', 'Exported captions or video open correctly'],
    },
  },
  descript: {
    title: 'Correct a transcript without cutting the recording',
    context: 'Descript distinguishes text correction from other editing actions that can alter media. Correct mode is intended to fix transcription text while preserving the underlying recording.',
    steps: [
      'Import a short recording you own and review the transcript for misspellings and missing words.',
      'Use transcript correction, not deletion of spoken content, to update any incorrectly transcribed words.',
      'Listen again, then export an SRT or VTT subtitle file where available. Check timing and text against the recording.',
    ],
    caution: 'Embedded captions and separate subtitle files are different deliverables. Check the export format needed by your video platform.',
    sources: [
      { label: 'Descript: Correct a transcript', url: 'https://help.descript.com/script-editing/correct-your-transcript' },
      { label: 'Descript: Export subtitle files', url: 'https://help.descript.com/export-and-share/subtitles' },
    ],
    exercise: {
      input: 'Record this sentence: "Mina will deliver the blue folders at 2 pm on Tuesday." Inspect the transcript, correct any spelling or punctuation errors, and export subtitles.',
      expected: 'Subtitles preserve Mina, blue folders, 2 pm and Tuesday, with the original audio unchanged.',
      checks: ['Name, item and schedule match audio', 'No spoken phrase removed', 'Subtitle file contains readable timed lines'],
    },
  },
  elevenlabs: {
    title: 'Create and review a short narration sample',
    context: 'ElevenLabs’ text-to-speech documentation describes voice and model choices for generating narration from written text. A short script is a manageable way to evaluate clarity.',
    steps: [
      'Choose an available authorized synthetic voice without imitating an identifiable person, then paste the exercise script.',
      'Listen to the preview for omissions, clear numbers, natural pauses and pronunciation. Adjust punctuation or appropriate settings and compare versions.',
      'Check the export and intended commercial-use permissions before using the narration in a published video.',
    ],
    caution: 'Do not clone a voice without permission. Model capabilities, credits and language or export support can vary.',
    sources: [{ label: 'ElevenLabs: Text-to-speech overview', url: 'https://elevenlabs.io/docs/overview/capabilities/text-to-speech' }],
    exercise: {
      input: 'Narrate: "Welcome to the workshop. We will begin at nine fifteen. Bring two sheets of paper and one pencil. After a short break, we will return at ten thirty." Use a calm instructional delivery.',
      expected: 'An intelligible short recording with all numbers and instructions present, natural phrasing and no added claims.',
      checks: ['Nine fifteen and ten thirty pronounced clearly', 'Two sheets and one pencil retained', 'No missing or invented sentences'],
    },
  },
};
