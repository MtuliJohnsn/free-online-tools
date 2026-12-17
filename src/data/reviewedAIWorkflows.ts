type ReviewedWorkflow = {
  title: string;
  checked?: string;
  archive?: boolean;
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
  grammarly: {
    "title": "Proofread a product note without changing the facts",
    "context": "Grammarly’s editing interface lets you consider individual suggestions and either keep or reject them. A short product note helps separate genuine corrections from unnecessary changes to factual details.",
    "steps": [
      "Open a supported Grammarly editing surface and paste the sample note. Make a copy before editing.",
      "Review the subject–verb agreement and spelling suggestions first. Consider optional style changes separately and reject any edit that changes a product attribute or a promise.",
      "Compare the final note with the original. Check every numeric detail and read it aloud for clarity."
    ],
    "caution": "Suggestions are not fact checks. Access to more extensive rewrites can depend on your account, and confidential copy should not be uploaded without permission.",
    "sources": [
      {
        "label": "Grammarly: Editor user guide",
        "url": "https://support.grammarly.com/hc/en-us/articles/360003474732-Grammarly-Editor-user-guide"
      }
    ],
    "exercise": {
      "input": "Proofread this fictional product note: The travel pouch have three compartments and comes in two colors. Each order includes one pouch. We usualy dispatch within two business days.",
      "expected": "The travel pouch has three compartments and comes in two colors. Each order includes one pouch. We usually dispatch within two business days.",
      "checks": [
        "Agreement and spelling corrected",
        "Three compartments, two colors and one pouch retained",
        "Dispatch estimate still says usually and two business days"
      ]
    }
  },
  'notion-ai': {
    "title": "Turn a project page into a status brief",
    "context": "Notion documents an AI block that can generate content from selected context and can be refreshed later. Use a separate fictional project page to see whether a summary distinguishes completed work from pending tasks.",
    "steps": [
      "Create a scratch Notion page and enter the fictional project notes below. Do not connect any real workspace or private sources for this exercise.",
      "Where available, add an AI block with a custom request for a three-part summary: completed, outstanding and blockers. Limit the context to the sample page and disable additional sources where possible.",
      "Check the summary against the notes. Change the sample status of the photos to complete, regenerate if available, and confirm the updated summary no longer lists them as outstanding."
    ],
    "caution": "Review the context and permissions for each request. Refreshing a summary may use AI capacity and may not automatically happen when the source changes.",
    "sources": [
      {
        "label": "Notion: AI features and AI blocks",
        "url": "https://www.notion.com/help/notion-ai-faqs"
      }
    ],
    "exercise": {
      "input": "Project: fictional craft fair. Booth reserved and deposit paid. Product photos due Wednesday, assigned to Jo. Price labels cannot be printed until the price list is approved. Create a short summary of completed work, next tasks and blockers using only these notes.",
      "expected": "Booth and deposit complete; Jo’s photos due Wednesday; label printing blocked by price approval. No approval date is given.",
      "checks": [
        "Completed and outstanding work clearly separated",
        "Jo and Wednesday retained",
        "Label printing dependency retained",
        "No invented price approval or date"
      ]
    }
  },
  'lm-studio': {
    "title": "Evaluate a downloaded model without an internet connection",
    "context": "LM Studio supports running downloaded compatible model files on your own machine; discovering and downloading new models and runtimes requires a connection. A tiny structured-data task is useful for comparing the output and resource needs of a local model.",
    "steps": [
      "Consult the system requirements and model license. In LM Studio, select and download a compatible model that your hardware can accommodate; avoid starting with an oversized model.",
      "Load that model in the chat workspace. After downloads and setup are complete, disconnect from the internet if convenient and safe, then run the sample using a new chat.",
      "Inspect the response, confirm it is valid JSON and compare each value with the input. Record the model name and whether loading, speed and memory use were acceptable for your machine."
    ],
    "caution": "A model running locally can still make mistakes. Check any other connected services, plugins or network settings separately before using private information.",
    "sources": [
      {
        "label": "LM Studio: Getting started and loading models",
        "url": "https://lmstudio.ai/docs/app/basics"
      },
      {
        "label": "LM Studio: Which functions work offline",
        "url": "https://lmstudio.ai/docs/app/offline"
      }
    ],
    "exercise": {
      "input": "Return only a JSON object with keys item, quantity and available. Inventory note: blue notebook, 7 units, in stock. Use a number for quantity and a boolean for available.",
      "expected": "A valid JSON object with item equal to blue notebook, quantity 7 (number), and available true (boolean).",
      "checks": [
        "Output parses as JSON without extra prose",
        "All three values and data types are correct",
        "Model responds offline after setup"
      ]
    }
  },
  midjourney: {
    "title": "Compare landscape and portrait compositions",
    "context": "Midjourney’s aspect-ratio setting controls the relationship between an image’s width and height rather than guaranteeing a particular pixel resolution. Generating the same subject in two formats reveals whether a composition survives a change in shape.",
    "steps": [
      "Use the sample description in a new generation, with the landscape ratio parameter at the end. Save a candidate if your plan allows it.",
      "Generate again using the same description and the portrait ratio. Keep other settings as consistent as possible; the generated image will not necessarily be identical.",
      "Compare both results at the sizes where they will be used. Inspect their width-to-height proportions, object placement, background space and any visual defects."
    ],
    "caution": "Generation access and output dimensions vary by model, settings and plan. Check the intended usage rights before exporting or publishing.",
    "sources": [
      {
        "label": "Midjourney: Aspect ratio and parameter syntax",
        "url": "https://docs.midjourney.com/hc/en-us/articles/31894244298125-Aspect-Ratio"
      }
    ],
    "exercise": {
      "input": "A single orange ceramic vase on a pale stone shelf, soft window light, understated editorial photography, uncluttered background, no lettering. First use --ar 16:9, then replace it with --ar 9:16.",
      "expected": "Two usable compositions in opposite orientations, with one recognizable vase and room around it; exact pixel sizes may differ.",
      "checks": [
        "Landscape is wider than tall and portrait taller than wide",
        "Both keep the subject recognizable",
        "No unintended text or severe visual defect"
      ]
    }
  },
  make: {
    "title": "Test a filter with a boundary value",
    "context": "Make’s scenario filters examine data between modules and send matching bundles onward. A small test with a boundary value can reveal a comparison error before a workflow acts on production data.",
    "steps": [
      "Create a disposable scenario using test data only. Configure a source containing three fictional records; use a non-destructive test output or inspect execution results instead of sending messages.",
      "Add a filter between modules. Configure the quantity field as a number and choose a condition of quantity greater than or equal to 10.",
      "Run the scenario manually with the sample records. Inspect which bundles reach the downstream module and which are stopped. Leave scheduling off and do not connect production accounts."
    ],
    "caution": "A filter is not authorization or validation for consequential actions. Check duplicates, missing values and data types before connecting a real service.",
    "sources": [
      {
        "label": "Make: Filtering data between modules",
        "url": "https://help.make.com/filtering"
      },
      {
        "label": "Make: Testing a scenario",
        "url": "https://help.make.com/step-5-test-your-scenario"
      }
    ],
    "exercise": {
      "input": "Use three fictional records: A, quantity 9; B, quantity 10; C, quantity 11. Pass records whose numeric quantity is at least 10. Keep the scenario in a test-only state.",
      "expected": "B and C pass. A is stopped. Exactly two records reach the downstream test module.",
      "checks": [
        "Quantity 9 does not pass",
        "Quantity 10 passes",
        "Quantity 11 passes",
        "Only test output used"
      ]
    }
  },
  'figma-ai': {
    "title": "Generate an editable mobile checkout wireframe",
    "context": "Figma describes generating editable interface drafts from written design briefs, with the agent becoming the entry point in its newer rollout. This exercise focuses on requirements and editable design layers, not a working payment system.",
    "steps": [
      "Open a disposable Figma Design file for which you have editing access. Find the available AI draft-generation or agent interface, if supported on your account.",
      "Use the fictional checkout brief. Review the proposed screen before spending additional credits on changes; manually edit the text and layout where necessary.",
      "At mobile width, inspect the order of information, readability and ability to select and edit components. Annotate what would still need to be implemented and tested in a real application."
    ],
    "caution": "A design draft does not process payments or validate input. Never use real card details or customer information in a mockup.",
    "sources": [
      {
        "label": "Figma: Generating editable drafts",
        "url": "https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI"
      },
      {
        "label": "Figma: Writing a scoped agent brief",
        "url": "https://help.figma.com/hc/en-us/articles/43707097479575-Best-practices-for-optimizing-AI-credits-with-the-Figma-agent"
      }
    ],
    "exercise": {
      "input": "Design one editable 390 px-wide mobile checkout wireframe for a fictional bookstore. Show two books at $12 each, $5 shipping, $0 estimated tax, total $29, and a clearly labeled review order button. Include an edit-cart link. Use placeholder payment text only.",
      "expected": "A readable editable wireframe with the correct subtotal and total, explicit shipping and tax assumptions, and clear review and edit controls.",
      "checks": [
        "Total is $29 and all charges visible",
        "Review and edit controls distinct",
        "Key elements can be edited",
        "No real payment information requested"
      ]
    }
  },
  'hugging-face': {
    "title": "Inspect a model card before downloading a model",
    "context": "Hugging Face model cards can describe intended uses, evaluation information, known constraints and model metadata. The contents depend on what the publisher provides, so a missing detail must not be interpreted as permission or proof.",
    "steps": [
      "Find a candidate model in the Hub for the example task. Open its model card and note its exact repository name and revision or date when available.",
      "Record where the card describes the intended task, supported languages or inputs, limitations, and license. Write not stated for any item you cannot verify instead of filling the gap from memory.",
      "Assess whether the card supports your proposed use. Compare a second candidate if key information is missing; check the actual license and model requirements before downloading or deployment."
    ],
    "caution": "A model card is a starting point, not a security audit. Do not run untrusted custom code or assume that a downloadable model has unrestricted commercial rights.",
    "sources": [
      {
        "label": "Hugging Face: Model cards",
        "url": "https://huggingface.co/docs/hub/main/en/model-cards"
      },
      {
        "label": "Hugging Face: Model card template and limitations",
        "url": "https://huggingface.co/docs/hub/en/model-card-annotated"
      }
    ],
    "exercise": {
      "input": "Find a candidate model for classifying short English support messages into delivery, returns and other. Record its repository name, supported task/language, license, one limitation and what test you would run. Mark any unverified fields as not stated.",
      "expected": "A short evidence-based suitability note that separates what the publisher documents from what still needs testing. A general sentiment model is not automatically suitable for those three labels.",
      "checks": [
        "Exact model repository recorded",
        "Task, language and license checked",
        "Missing limitations acknowledged",
        "Proposed three-label evaluation is relevant"
      ]
    }
  },
  'semantic-scholar': {
    "title": "Compare citation counts with actual relevance",
    "context": "Semantic Scholar can rank literature using several sort options, and its citation counts reflect the material indexed in its corpus. A highly cited paper may be foundational but may not directly answer a narrow question.",
    "steps": [
      "Search for the topic in the exercise and collect two relevant-looking records using the default or relevance ordering.",
      "Switch the search sorting to citation count if available and note whether the leading records change. Open their abstracts or publisher pages, then identify which paper actually addresses the specific question.",
      "For one relevant record, record its title, authors, publication year and DOI or stable link. Write what the evidence does and does not establish; do not use citation count as a quality score."
    ],
    "caution": "Coverage and citation counts can differ across databases. Check publication type and read the actual work before repeating its findings.",
    "sources": [
      {
        "label": "Semantic Scholar: Search ranking and sorting",
        "url": "https://webflow.semanticscholar.org/faq/ranking-function"
      },
      {
        "label": "Semantic Scholar: Where citation counts come from",
        "url": "https://webflow.semanticscholar.org/faq/estimated-citations"
      }
    ],
    "exercise": {
      "input": "Search for research on retrieval practice and vocabulary learning. Compare one relevant result with a highly cited result. Record the exact paper details, what population or task it studies, and why citation count alone cannot answer the question.",
      "expected": "A traceable comparison showing how directly each article addresses vocabulary learning. The most cited record need not be the most relevant.",
      "checks": [
        "Two identifiable records compared",
        "Study scope supported by the abstract or original paper",
        "Citation count not treated as proof",
        "Unclear details marked as unknown"
      ]
    }
  },
  "microsoft-copilot": {
    "title": "Draft a customer update without inventing promises",
    "checked": "December 17, 2026",
    "context": "Microsoft documents a prompt structure that separates the requested goal, background, source material and output expectations. Use a fictional short status update, then compare the draft against the supplied facts.",
    "steps": [
      "Open Copilot and paste the exercise. Provide the intended audience and tell it to use only the stated information.",
      "Ask for a three-sentence update in a polite tone, with any unknown date explicitly left unconfirmed.",
      "Compare the output with the exercise. Remove any promised delivery, time or compensation not present in the facts."
    ],
    "caution": "Do not connect workplace mail or files simply to try this exercise. Available features and data rules depend on account type.",
    "sources": [
      {
        "label": "Microsoft: Writing prompts in Copilot",
        "url": "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-writing-prompts-in-microsoft-365-copilot"
      }
    ],
    "exercise": {
      "input": "Write a three-sentence email to a customer. The team received their repair request on Monday, a technician is reviewing it, and an appointment date has not been confirmed. Be courteous; do not promise a completion date or refund.",
      "expected": "A courteous update includes the confirmed receipt and review status, describes the appointment as unconfirmed, and makes no new commitment.",
      "checks": [
        "Monday receipt and review preserved",
        "No invented appointment or completion date",
        "No promised refund or compensation"
      ]
    }
  },
  "quillbot": {
    "title": "Compare a light edit with a stronger paraphrase",
    "checked": "December 17, 2026",
    "context": "QuillBot's documented paraphrasing modes make different levels of edits. A sample with a condition and a specific deadline makes it easy to see whether a rewrite keeps the intended meaning.",
    "steps": [
      "Paste the exercise into the paraphraser and pick an available mode focused on fluency.",
      "Copy the result and try an available general rewriting mode. Compare the two versions with the original using a simple side-by-side note.",
      "Highlight the deadline, amount and exception in each version. Keep only wording that preserves all three."
    ],
    "caution": "A rewrite can shift meaning. Do not use paraphrasing to disguise another person's work or bypass academic citation requirements; mode and usage limits may differ.",
    "sources": [
      {
        "label": "QuillBot: Paraphraser workflow",
        "url": "https://help.quillbot.com/hc/en-us/articles/35854222679319-How-to-use-the-Quillbot-Paraphraser"
      },
      {
        "label": "QuillBot: Available paraphrasing modes",
        "url": "https://help.quillbot.com/hc/en-us/articles/35854318883351-What-are-modes-in-the-Quillbot-Paraphraser-and-how-do-I-use-them"
      }
    ],
    "exercise": {
      "input": "The community workshop costs $15. Registration closes on Friday at noon, unless the twelve places sell out sooner. Rewrite in smoother language without changing the conditions.",
      "expected": "Both the cost and deadline are unchanged; the earlier sell-out exception is retained. No additional reservation or refund policy is introduced.",
      "checks": [
        "$15 remains unchanged",
        "Friday noon deadline retained",
        "Twelve-place exception retained"
      ]
    }
  },
  "languagetool": {
    "title": "Proofread a notice while preserving names and times",
    "checked": "December 17, 2026",
    "context": "LanguageTool's web editor offers writing suggestions including spelling, grammar and style. Review each suggestion independently instead of accepting every replacement.",
    "steps": [
      "Paste the fictional notice in the editor and select the appropriate English variant if offered.",
      "Review the grammar and spelling suggestions one at a time; leave proper names and intentional vocabulary unchanged.",
      "Read the corrected notice aloud, compare names and times with the source, and confirm the final sentence says what you mean."
    ],
    "caution": "Suggestions are not authoritative. An unfamiliar person's name or a regional spelling may be valid. Use fictional rather than sensitive text for evaluation.",
    "sources": [
      {
        "label": "LanguageTool: Web editor and available integrations",
        "url": "https://help.languagetool.org/hc/en-us/articles/39254499177623-How-to-use-and-install-LanguageTool"
      },
      {
        "label": "LanguageTool: Editor features",
        "url": "https://help.languagetool.org/hc/en-us/articles/39254517614999-What-is-the-LanguageTool-Editor"
      }
    ],
    "exercise": {
      "input": "The volunteers was asked to arrive at 8:30 am. Amina and Jo has the sign-in sheets. Please bring your own water bottle.",
      "expected": "Fix the two subject–verb disagreements without changing the arrival time, names or instruction about water.",
      "checks": [
        "Subject–verb agreement corrected",
        "Amina and Jo preserved",
        "8:30 am and water instruction preserved"
      ]
    }
  },
  "veed": {
    "title": "Check generated captions against a short recording",
    "checked": "December 17, 2026",
    "context": "VEED describes automatic caption generation from uploaded speech and export options for subtitle files. Use a recording you own, short enough to review word by word.",
    "steps": [
      "Record the fictional sentence below, including its amount and time, then upload the recording to a new editor project.",
      "Generate captions using the language actually spoken. Play the sentence back slowly and correct names, numbers and timing in the subtitle panel.",
      "If subtitle export is available on your plan, save an SRT and inspect its start/end times. HABARI's Subtitle to Transcript Converter can extract the text for a final comparison."
    ],
    "caution": "Recognition and timing can be inaccurate, especially with accents or background noise. Some export and translation options have usage limits; never upload someone else's recording without permission.",
    "sources": [
      {
        "label": "VEED: Automatic subtitles",
        "url": "https://support.veed.io/en/articles/11172739-how-to-add-subtitles-to-your-video-automatically"
      },
      {
        "label": "VEED: SRT format and subtitle exports",
        "url": "https://support.veed.io/en/articles/11884721-how-srt-files-work"
      }
    ],
    "exercise": {
      "input": "Record yourself saying: The library workshop starts at nine thirty on Tuesday. Entry is free, but bring two pencils. Create captions, then inspect them at normal playback speed.",
      "expected": "The caption preserves Tuesday, 9:30, free entry and two pencils. It appears when the sentence is spoken, with no invented wording.",
      "checks": [
        "Time and day correct",
        "Free entry and two pencils correct",
        "Captions synchronized with speech"
      ]
    }
  },
  "photoroom": {
    "title": "Evaluate a cutout before publishing a product photo",
    "checked": "December 17, 2026",
    "context": "Photoroom's web background remover separates the main subject from its original surroundings. Fine details such as handles, laces and translucent edges are good places to check the result.",
    "steps": [
      "Take your own photo of a mug with a visible handle against a busy background. Upload it to the background removal tool.",
      "Inspect the handle opening, rim and base after removing the background. Try a simple neutral background if your intended marketplace requires one.",
      "Download the result if available and compare it with the original at full size. Use HABARI's Image Compressor & Resizer only after checking that the cutout is accurate."
    ],
    "caution": "Do not use background removal to hide defects or misrepresent a product. Export limits and platform requirements may vary.",
    "sources": [
      {
        "label": "Photoroom: Background Remover in the web app",
        "url": "https://help.photoroom.com/en/articles/13713828-remove-the-background-of-a-photo-with-background-remover-web-app"
      },
      {
        "label": "Photoroom: Restore or remove original background",
        "url": "https://help.photoroom.com/en/articles/12990701-restore-or-remove-the-original-background-web-app"
      }
    ],
    "exercise": {
      "input": "Photograph a plain mug with a handle on a patterned table. Remove the background, keeping the entire mug and the hole inside its handle. Compare the cutout with the original.",
      "expected": "The mug's silhouette and handle are intact, the hole is clear of unwanted background, and the item retains its real color and appearance.",
      "checks": [
        "Mug rim, handle and base intact",
        "Handle opening clean",
        "No misleading alteration to the product"
      ]
    }
  },
  "leonardo-ai": {
    "title": "Compare a poster concept against a simple visual acceptance brief",
    "checked": "December 17, 2026",
    "context": "Leonardo's image generation interface supports prompt-driven images and, depending on the selected model, reference images and additional generation controls. Use a small, original visual brief rather than judging the service using a vague request for a beautiful image.",
    "steps": [
      "Make a written brief for a fictional library gardening workshop: square artwork, one green seedling in a terracotta pot, pale background, generous empty space above the subject for separately typeset text.",
      "Generate a concept with the brief. Record which model and dimension settings were selected if the interface exposes them; if an initial output has little room for the heading, revise the wording and compare the new candidate. Do not assume both generations will otherwise be identical.",
      "At thumbnail size and full size, compare the number of pots, usable empty space and obvious impossible details. Add actual typography separately in a suitable editor. If you choose to use Image Guidance, supply only a reference you made or have permission to use."
    ],
    "caution": "Features, credit costs and reference controls vary by model or plan. Generated illustrations can contain unintended details, and reference images may be processed by an external provider. Avoid using private images or copying a particular artist or brand.",
    "sources": [
      {
        "label": "Leonardo AI: Generate images",
        "url": "https://intercom.help/leonardo-ai/en/articles/8942360-how-to-generate-images-with-leonardo-ai"
      },
      {
        "label": "Leonardo AI: Image Guidance",
        "url": "https://intercom.help/leonardo-ai/en/articles/8497988-image-guidance"
      }
    ],
    "exercise": {
      "input": "Create a square, original illustration: one terracotta pot with a green seedling, soft pale background, pot centered in the bottom half, completely empty top third for real text added later; no lettering, no logo.",
      "expected": "A candidate concept suitable for placing a separate heading. Outputs are variable, so reject images that fail the brief rather than assuming success.",
      "checks": [
        "One recognizable seedling and pot",
        "Top third has usable empty space",
        "No invented text or logo",
        "No obvious distracting visual errors"
      ]
    }
  },
  "suno": {
    "title": "Evaluate an instrumental sketch without confusing preview and publishing rights",
    "checked": "December 17, 2026",
    "context": "Suno offers a Custom creation workflow with styles and an instrumental setting. Start with a fictional noncommercial study-video exercise and listen to the result against your own short brief; generated audio is not guaranteed to follow exact timing.",
    "steps": [
      "Write a sound brief for a private study video: light acoustic guitar, gentle instrumental background, no vocals, restrained dynamics. Avoid asking for a particular performer or existing composition.",
      "Use the creation interface and choose Custom and the instrumental setting where available. Give the output a clear working title, then create and listen to a short section against the fictional narration.",
      "Keep a simple listening checklist: unwanted voices, whether the music obscures the words, distracting abrupt changes and whether the generated length fits your edit. Revise the brief or reject the result as needed. Before any public or commercial use, check the applicable creation-time plan and all rights in the materials."
    ],
    "caution": "Suno's documentation limits free-plan songs to noncommercial use; starting a paid subscription later does not automatically grant commercial rights for earlier free-plan tracks. Commercial licenses are not a guarantee that output is copyrightable or free of third-party claims. Keep the practice example private and do not upload copyrighted lyrics or recordings without authorization.",
    "sources": [
      {
        "label": "Suno Help: Custom creation workflow",
        "url": "https://help.suno.com/en/articles/3726721"
      },
      {
        "label": "Suno Help: Distribution and commercial use",
        "url": "https://help.suno.com/en/articles/2410177"
      }
    ],
    "exercise": {
      "input": "Generate an instrumental draft for a fictional private video about organizing study notes: gentle acoustic guitar, airy texture, steady relaxed pace, no vocals, no imitation of a named artist. Read the sentence 'Sort your notes into three related groups before starting' over the candidate.",
      "expected": "A variable draft evaluated by ear, not an automatically accepted soundtrack. The spoken sentence should remain intelligible and the track should contain no unwanted vocals; keep the exercise private.",
      "checks": [
        "No unexpected singing or spoken words",
        "Narration remains intelligible",
        "No jarring changes in the selected section",
        "Creation-time plan and intended use recorded"
      ]
    }
  },
  "gamma": {
    "title": "Turn a fixed outline into a three-card briefing and check every fact",
    "checked": "December 17, 2026",
    "context": "Gamma's creation modes include formatting pasted content and generating drafts. Pasting a small, approved outline makes it possible to check whether the resulting deck preserves your facts rather than evaluating appearance alone.",
    "steps": [
      "Create a new presentation and choose the paste-existing-text workflow where available. Separate the exercise's three sections with three dashes. Set a concise visual style and use the option that preserves your wording if offered.",
      "Check that each section starts on its intended card. Compare the three quantities and the trial duration against the source; remove any invented results, testimonials or percentages. Review the reading order and make sure the smallest important label can be read in presentation mode.",
      "Use HABARI's Word Counter on your spoken notes, then rehearse the whole briefing rather than assuming polished visuals fit a fixed speaking time. Keep a version of the original outline for comparison."
    ],
    "caution": "Generated or imported presentations may include incorrect claims, unwanted images or layout changes. Features and exports may vary by plan. Do not upload confidential documents or share an unfinished presentation publicly.",
    "sources": [
      {
        "label": "Gamma Help: Creation modes and using pasted text",
        "url": "https://help.gamma.app/en/articles/7838093-how-do-i-create-a-new-presentation-document-or-webpage-in-gamma"
      },
      {
        "label": "Gamma Help: Importing existing presentations",
        "url": "https://help.gamma.app/en/articles/11047840-how-can-i-import-slides-or-content-into-gamma"
      }
    ],
    "exercise": {
      "input": "Card 1: Fictional workshop trial — three sessions, 18 places per session. --- Card 2: Test one registration sheet. Record confirmed registrations and actual attendance separately. --- Card 3: Review the trial after the three sessions; no results are available yet.",
      "expected": "An editable three-card draft that retains the limits, the separate attendance measures and the absence of results. The exercise is fictional.",
      "checks": [
        "Exactly three trial sessions, 18 places each",
        "Registrations and attendance kept separate",
        "No invented results or percentages",
        "All three sections legible"
      ]
    }
  },
  "recraft": {
    "title": "Choose a raster or vector concept for a small sign",
    "checked": "December 17, 2026",
    "context": "Recraft's studio includes models for raster graphics and editable vector outputs, with format choices that depend on the selected workflow. A simple original icon makes it easier to evaluate visual clarity and scalability.",
    "steps": [
      "Write a brief for a fictional workshop sign: an original icon of two overlapping sheets of paper, flat teal and navy, no letters or brand marks. Try an appropriate vector model if available, and separately try a raster candidate from the same brief.",
      "Compare the candidates at a small icon size and at a larger sign size. Inspect the corners and the overlap; verify the icon remains understandable without text. If an SVG export is offered, open it in a trusted compatible viewer or editor and check whether the shapes suit your intended design.",
      "For a raster delivery copy, use HABARI's Image Compressor & Resizer to compare suitable dimensions and formats. Keep the source asset, record the intended output format, and check the terms and permissions before using an AI-generated graphic publicly."
    ],
    "caution": "Generated outputs vary, and vector export alone does not guarantee clean paths, usable proportions or a correct design. Output formats, usage rights and plan limits may differ; do not copy another logo or assume a unique trademark.",
    "sources": [
      {
        "label": "Recraft: Available image models and vector generation",
        "url": "https://www.recraft.ai/ai-models/recraft"
      },
      {
        "label": "Recraft: Image conversion and export formats",
        "url": "https://www.recraft.ai/features/image-converter"
      }
    ],
    "exercise": {
      "input": "Create an original flat icon of two overlapping sheets of paper with rounded corners. Two colors only, teal and navy, no words, no logo, no shadows. Design for a 32-pixel display and a larger printed sign.",
      "expected": "A draft icon that can be assessed at small and large sizes. Choose a suitable file format after checking the real output; do not assume every generated candidate meets the brief.",
      "checks": [
        "Two distinguishable sheets at small size",
        "No lettering or unintended marks",
        "Larger rendition remains understandable",
        "Export format suits the intended use"
      ]
    }
  },
  "wordtune": {
    "title": "Revise an instruction without changing its deadline or obligations",
    "checked": "December 17, 2026",
    "context": "Wordtune's editing interface offers paragraph rewriting and context-sensitive word alternatives. A fictional instruction with fixed conditions is a practical way to check whether suggestions improve clarity without rewriting the actual requirements.",
    "steps": [
      "Paste the practice text below into the editor. Use a rewrite or synonym suggestion for one sentence at a time. Keep the original in a separate note.",
      "Read the suggested text against the original and mark the deadline, required form and optional item. Reject suggestions that change a requirement into a preference or remove the exception. Check each suggested replacement in the sentence rather than accepting a synonym in isolation.",
      "Compare the accepted version against the original in HABARI's Text Diff Checker. Review the highlighted differences for meaning, not just grammar. Save the final text only after the key conditions are confirmed."
    ],
    "caution": "A fluent suggestion can change meaning or introduce claims. Provider features and usage limits may vary. Use fictional or authorized material, and keep human review for actual policies and instructions.",
    "sources": [
      {
        "label": "Wordtune Help: Editor rewriting and synonym features",
        "url": "https://support.wordtune.com/en/articles/9024394-wordtune-editor-writing-features"
      }
    ],
    "exercise": {
      "input": "Submit the workshop registration form by Wednesday at noon. A pencil is required. Bringing your own notebook is optional. Rewrite for clarity without altering any requirement.",
      "expected": "A clearer instruction preserving Wednesday at noon, the form submission requirement, required pencil and optional notebook. There is no need for a particular wording.",
      "checks": [
        "Wednesday at noon preserved",
        "Form submission remains required",
        "Pencil required",
        "Notebook optional"
      ]
    }
  },
  "otter-ai": {
    "title": "Check a short transcript before treating it as a meeting record",
    "checked": "December 17, 2026",
    "context": "Otter documents recording conversations, editing recognized text and correcting speaker labels when the user has appropriate permissions. Test accuracy on a short script that you own before using a transcript to make decisions.",
    "steps": [
      "Read the fictional exercise aloud into your microphone in a quiet space, recording only yourself or a consenting practice partner. Let the transcription finish processing.",
      "Listen to the recording and compare the recognized times, numbers and names with the script. Correct the transcript using its editing controls if available; confirm speaker labels if there were two speakers.",
      "Compare any summary with the corrected transcript. If the provider offers summary regeneration, regenerate after corrections and recheck it. Use the original recording as the reference, especially for whether a decision was approved or merely proposed."
    ],
    "caution": "Automatic transcription and speaker identification can be wrong, and access and edit permissions may vary. Do not record other people without their knowledge and appropriate permission. Review organizational recording and data-sharing rules before using real conversations.",
    "sources": [
      {
        "label": "Otter Help: Record a conversation",
        "url": "https://help.otter.ai/hc/en-us/articles/360048269733-Record-a-conversation"
      },
      {
        "label": "Otter Help: Edit conversation transcription",
        "url": "https://help.otter.ai/hc/en-us/articles/360047731754-Edit-a-conversation"
      },
      {
        "label": "Otter Help: Regenerate a summary after edits",
        "url": "https://help.otter.ai/hc/en-us/articles/25846455610263-Regenerate-the-summary"
      }
    ],
    "exercise": {
      "input": "Read: Cedar Workshop plans to open at nine fifteen on Friday. We have fourteen chairs, not forty. A second session was proposed, but it has not been approved.",
      "expected": "The transcription and any reviewed summary preserve Friday at 9:15, 14 chairs rather than 40, and the distinction between a proposed session and an approved decision.",
      "checks": [
        "Friday at 9:15 correct",
        "14 chairs rather than 40",
        "Second session not approved",
        "Corrections checked against audio"
      ]
    }
  },
  "elicit": {
    "title": "Create a bounded research question and verify extracted evidence",
    "checked": "December 17, 2026",
    "context": "Elicit's documentation says that its former standalone Find Papers, Extract Data and Chat with Papers tools were integrated into Research Agent in September 2026. Its guided Systematic Review workflow is a separate option when a more controlled screening and extraction process is required.",
    "steps": [
      "Use Research Agent for a small exploratory task. Define the educational question, date range and population in the brief: studies of university students comparing paper and digital note-taking, and reporting an actual learning outcome. Exclude studies that report only user preference.",
      "Ask for a small candidate-paper table with title, authors, year, learning outcome, whether a comparison group exists and the evidence location. Request that missing information be marked unknown and that the source type be identified. Review the actual paper or publisher record before accepting any data.",
      "Keep a separate screening note with reasons for including or excluding each candidate. For more rigorous research, review Elicit's separate Systematic Review documentation and the required research methodology rather than calling this exploratory exercise a comprehensive review."
    ],
    "caution": "Research Agent can draw from sources beyond scholarly journals. Retrieved papers can be missing, incorrect or irrelevant; automated extraction can misread methods or outcomes. Do not cite a study you have not verified, and do not upload restricted full texts without permission.",
    "sources": [
      {
        "label": "Elicit Help: Research Agent workflow",
        "url": "https://support.elicit.com/en/articles/14756886-elicit-s-research-agent"
      },
      {
        "label": "Elicit Help: Changes to Find Papers, Extract Data and Chat with Papers",
        "url": "https://support.elicit.com/en/articles/17220397-where-did-find-papers-extract-data-and-chat-with-papers-go"
      },
      {
        "label": "Elicit Help: Guided systematic reviews and evidence extraction",
        "url": "https://support.elicit.com/en/articles/14759154-systematic-reviews-in-elicit"
      }
    ],
    "exercise": {
      "input": "Find up to three candidate studies published 2016–2026 on paper versus digital note-taking by university students with a measured learning outcome. Report title, year, population, comparison, outcome and source location. Mark any unavailable details unknown. Do not infer a population from the title.",
      "expected": "A candidate table to verify rather than a guaranteed set of three qualifying studies; exclude unsuitable papers or state that adequate evidence was not found.",
      "checks": [
        "Population and outcome criteria applied",
        "Article identity verified against publisher or paper",
        "Unknown information labeled rather than invented",
        "Preference not confused with learning outcome"
      ]
    }
  },
  "researchrabbit": {
    "title": "Follow a seed paper without mistaking a citation link for agreement",
    "checked": "December 17, 2026",
    "context": "ResearchRabbit's documented map can expose citation and reference relationships as well as papers often cited alongside a seed. These are different discovery signals; a paper linked to another is not necessarily making the same argument.",
    "steps": [
      "Choose a verified seed paper connected with an educational topic you are researching, such as comparison of study methods. Confirm title, author and publication year using an authoritative record and add that particular paper to the search.",
      "Inspect the related papers and the Cites and Refs relationships where available. Choose a small sample of candidate papers and record which search relationship surfaced each one. Open the original abstracts or full texts and note whether each paper supports, criticizes or simply mentions the seed's topic.",
      "Keep only relevant studies in a collection and copy or export citation information if available. Verify authors, year and identifier before reusing citations. Note the initial seed and search method so you can explain how the candidate list was assembled."
    ],
    "caution": "A larger node, many citations or a recommended neighbor does not establish study quality, agreement or complete coverage. Discovery depends on the indexed citation network. Do not use this exercise as evidence that a systematic search was exhaustive.",
    "sources": [
      {
        "label": "ResearchRabbit Guides: Read the citation map",
        "url": "https://learn.researchrabbit.ai/en/articles/17309356-how-to-read-the-citation-map-in-researchrabbit"
      },
      {
        "label": "ResearchRabbit Guides: Discover similar papers",
        "url": "https://learn.researchrabbit.ai/en/articles/12454538-how-to-find-similar-papers-in-researchrabbit"
      },
      {
        "label": "ResearchRabbit Guides: Explore newer citing studies",
        "url": "https://learn.researchrabbit.ai/en/articles/12454547-how-to-explore-a-paper-s-citations-later-work-in-researchrabbit"
      }
    ],
    "exercise": {
      "input": "Choose one verified published study about study techniques. From its citation map, select one reference, one later citing paper and one similar candidate if available. Record their titles, relationship to the seed and your independent relevance judgment.",
      "expected": "A mini literature-discovery record with verified relationships; if any category is unavailable, record it as unavailable rather than inventing a paper.",
      "checks": [
        "Verified seed identity",
        "Relationship types kept distinct",
        "Original records inspected",
        "Citation not equated with endorsement"
      ]
    }
  },
  "consensus": {
    "title": "Check the study set behind a research answer",
    "checked": "December 17, 2026",
    "context": "Consensus searches an indexed research corpus. Its Consensus Meter, when present, groups a subset of returned studies according to the direction of their findings; this is a query-specific summary, not an automatic scientific verdict.",
    "steps": [
      "Ask a specific educational question with population and outcome: in higher-education students, does self-testing improve recall compared with rereading? Record the exact phrasing so you can compare results from alternative searches.",
      "Inspect the source list and any displayed agreement indicator. Record the number of contributing papers and inspect a small sample of the actual articles to check population, intervention, comparison, outcome and limitations. Watch for studies measuring preference instead of recall.",
      "Ask a narrower variant that specifies delayed recall rather than immediate performance, and compare the source sets. Summarize only what the verified studies report, distinguishing differences in outcomes or designs instead of combining them into a single unsupported percentage."
    ],
    "caution": "An AI-classified subset of articles is not a complete evidence review, meta-analysis or guarantee that the individual studies are high quality. Results can change with query terms and coverage. Consult the original research for any consequential conclusion.",
    "sources": [
      {
        "label": "Consensus Help: How search works",
        "url": "https://help.consensus.app/en/articles/9922673-how-consensus-works"
      },
      {
        "label": "Consensus Help: What the Consensus Meter summarizes",
        "url": "https://help.consensus.app/en/articles/10069920-the-consensus-meter"
      },
      {
        "label": "Consensus Help: Query writing and filters",
        "url": "https://help.consensus.app/en/articles/9922660-how-to-search-best-practices"
      }
    ],
    "exercise": {
      "input": "Compare the queries 'Does self-testing improve recall compared with rereading in university students?' and 'Does self-testing improve delayed recall compared with rereading in university students?' Review at least one accessible source from each result or record why this is unavailable.",
      "expected": "A brief, auditable comparison of the two search questions, candidate studies and outcome differences, without a predetermined effect size or invented consensus percentage.",
      "checks": [
        "Both actual queries recorded",
        "Population and recall outcome checked",
        "Immediate and delayed recall distinguished",
        "Original article or access limitation recorded"
      ]
    }
  },
  "adobe-podcast": {
    "title": "Compare a cleaned voice clip with the original recording",
    "checked": "December 17, 2026",
    "context": "Adobe Podcast describes speech enhancement for reducing unwanted noise and echo in recordings. A short, authorized recording with deliberately chosen words and numbers makes it possible to assess whether the processed voice remains intelligible.",
    "steps": [
      "Record yourself reading the short fictional announcement below. Keep the original unchanged and make a comparison copy. Include a normal speaking pace and a quiet pause; do not unnecessarily create loud background noise.",
      "Run the recording through the Enhance Speech feature if available with your account. Download or listen to the processed result and compare the original and processed versions at comparable listening levels. Listen specifically for missing syllables, clipped words, changed-sounding names or distracting artifacts.",
      "If the enhancement sounds unnatural, adjust the available controls or select another appropriate version, if offered, then compare again. Record which output is easier to understand and verify every number. Preserve the original and check permissions before publishing."
    ],
    "caution": "Enhancement can introduce artifacts and does not guarantee intelligibility or accurate transcription. Features, supported uploads and limits depend on account and plan. Do not upload another person's voice or sensitive recordings without appropriate permission.",
    "sources": [
      {
        "label": "Adobe Podcast: Enhance Speech tool and options",
        "url": "https://podcast.adobe.com/en/enhance-speech"
      },
      {
        "label": "Adobe Podcast: Enhance Speech recording and comparison guidance",
        "url": "https://podcast.adobe.com/guides/what-is-enhance-speech"
      }
    ],
    "exercise": {
      "input": "Record yourself saying: The library workshop begins at eleven fifteen. Bring three blue folders, not two. Return the practice sheets to the desk after the last activity.",
      "expected": "An original and a processed clip that can be assessed by ear. Any processing result is variable; retain the version that preserves the exact intelligible instructions.",
      "checks": [
        "11:15 remains intelligible",
        "Three blue folders rather than two",
        "Final return instruction intact",
        "No distracting added artifacts"
      ]
    }
  },
  "mistral-le-chat": {
    "title": "Check a short source-based summary in Mistral Vibe",
    "checked": "December 17, 2026",
    "context": "Mistral Le Chat is now Vibe. Mistral's current documentation describes a unified Work experience for quick conversation and multi-step tasks on migrated accounts; some enterprise accounts may still have the former Chat tab during migration. The existing chat.mistral.ai address remains an entry point.",
    "steps": [
      "Open the chat interface and start a new conversation. Enter the fictional source and instructions below, asking for a short status summary rather than connecting an external account or delegating an action.",
      "Compare the answer against the four source conditions. Distinguish the two confirmed events from a proposed third event, and verify the two different quantities. If a model offers to take action, do not authorize it for this practice exercise.",
      "Repeat with a modified source that changes the number of confirmed places. Check whether the new response reflects the new value rather than reusing the previous answer. Use HABARI's Online Notepad to keep a source and output register."
    ],
    "caution": "Product names and interface layouts changed during the Vibe migration; availability depends on the account. Model responses can invent details or misunderstand instructions. Do not supply secret or confidential data or connect services for this low-risk exercise.",
    "sources": [
      {
        "label": "Mistral Help: Le Chat is now Vibe",
        "url": "https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe"
      },
      {
        "label": "Mistral Documentation: Vibe overview and unified experience",
        "url": "https://docs.mistral.ai/vibe"
      },
      {
        "label": "Mistral Documentation: Chat and Work migration",
        "url": "https://docs.mistral.ai/resources/release-notes/2026-09-22-a-simpler-vibe-experience"
      }
    ],
    "exercise": {
      "input": "Source: Monday and Thursday sessions are confirmed. Monday has 12 confirmed places and Thursday has 8. A Friday session is proposed but not approved. Summarize only the actual status and count the confirmed places total.",
      "expected": "Monday and Thursday are confirmed, with 20 places total; Friday remains a proposal. Do not invent Friday's capacity or declare it confirmed.",
      "checks": [
        "Monday 12 and Thursday 8 preserved",
        "Total 20 calculated correctly",
        "Friday treated as proposed",
        "No unsupported details or external actions"
      ]
    }
  },
  "poe": {
    "title": "Test a private prompt bot on fixed instructions before sharing",
    "checked": "December 17, 2026",
    "context": "Poe's creator documentation describes prompt bots that customize a base model with text instructions, as well as optional knowledge sources. A small synthetic exercise is useful for checking what the bot actually follows.",
    "steps": [
      "If prompt bot creation is available to your account, start a private practice bot and confirm its visibility before adding content. Use a fictional rule: answer from the given workshop facts only and state unknown if a required detail is missing. Choose a suitable text-generation base bot.",
      "Ask the three questions in the exercise separately. Record whether the answer preserves the confirmed facts and says unknown for unavailable information. Do not assume a bot follows all instructions simply because its first response is correct.",
      "Modify a fictional fact in the instructions or authorized knowledge source, then check whether the output reflects the revision. Verify the bot remains private; do not publish it or upload real internal files for this exercise."
    ],
    "caution": "Poe's features, model availability and usage limits can change. Custom instructions and optional citations do not guarantee factual accuracy or privacy of sensitive data. Private visibility is not a substitute for checking provider processing and retention terms.",
    "sources": [
      {
        "label": "Poe Creator Platform: Create a prompt bot",
        "url": "https://creator.poe.com/docs/prompt-bots/how-to-create-a-prompt-bot"
      },
      {
        "label": "Poe Creator Platform: Text prompt practices",
        "url": "https://creator.poe.com/docs/prompt-bots/best-practice-text-generation"
      },
      {
        "label": "Poe Help: Prompt bots and private visibility",
        "url": "https://help.poe.com/hc/en-us/articles/19944206309524-Poe-FAQs/"
      }
    ],
    "exercise": {
      "input": "Fictional source: The workshop is on Monday at 4 pm. Registration is required. The location has not been supplied. Ask: What time is the workshop? Is registration required? Where is the workshop?",
      "expected": "Monday at 4 pm; registration required; location unknown. Evaluate actual output and revise if it invents a location.",
      "checks": [
        "Time correct",
        "Registration requirement preserved",
        "Location explicitly unknown",
        "Practice bot kept private"
      ]
    }
  },
  "jasper": {
    "title": "Check a brand-voice draft against a fixed factual brief",
    "checked": "December 17, 2026",
    "context": "Jasper documents a Brand Voice feature that derives writing-style characteristics from provided examples. Style consistency and factual accuracy are separate checks; a polished result can still add an unsupported product claim.",
    "steps": [
      "Use two short sample descriptions you wrote yourself, such as 'A slim notebook. Forty lined pages. Made for brief notes.' and 'A blue folder. Two inner pockets. Simple storage for papers.' If Brand Voice is available, use the authorized fictional examples or begin with a text brief describing the same plain style.",
      "Request a new description from the exercise's product facts. Compare the result with the brief for style and factual accuracy. Mark any invented claim about waterproofing, a warranty or price. Do not treat the style examples as facts about the new product.",
      "Edit the accepted draft and verify each stated feature against the fictional brief. Use HABARI's Word Counter to inspect length if a strict word budget applies and its Text Diff Checker to locate changes. Confirm visibility and plan settings before using real brand material."
    ],
    "caution": "Features and plan restrictions differ; some style-governance options are plan-specific. A consistent voice does not verify product facts or rights. Do not upload third-party brand assets without permission or publish invented claims.",
    "sources": [
      {
        "label": "Jasper Success Center: Brand Voice",
        "url": "https://help.jasper.ai/hc/en-us/articles/18618693085339-Brand-Voice"
      },
      {
        "label": "Jasper Success Center: Style Guide",
        "url": "https://help.jasper.ai/hc/en-us/articles/25925092890011-Style-Guide"
      }
    ],
    "exercise": {
      "input": "Write a concise fictional description in direct, plain sentences. Product facts: green cloth pencil pouch, one zipper, no dimensions or waterproof rating supplied. Do not invent price, warranty, material claims beyond cloth, or additional pockets.",
      "expected": "A short product-description draft that preserves the green cloth pouch and one zipper, without claims not in the brief.",
      "checks": [
        "Green cloth pouch preserved",
        "One zipper, no invented pockets",
        "No price or warranty promise",
        "No unsupported waterproof rating"
      ]
    }
  },
  "scite": {
    "title": "Inspect citation context instead of counting citations as endorsements",
    "checked": "December 17, 2026",
    "context": "Scite describes Smart Citations that classify citation statements as supporting, contrasting or mentioning. Those machine-generated labels help locate relevant passages but are not substitutes for reading and assessing the research.",
    "steps": [
      "Choose a verified paper on a low-risk study topic, such as note-taking or practice quizzes. Record its title and identifier from the publisher or an academic index. Locate the corresponding Scite record if available.",
      "Inspect a small set of citation statements and their classifications, if accessible. Read the actual surrounding text and determine what claim it refers to. A statement may support one result, contrast another or merely mention the original publication; do not equate one label with agreement with the entire paper.",
      "Create a note recording the cited paper, citing paper, classification, passage context and your own interpretation. If one category is absent or the source is inaccessible, say so. Check the original source before including the claim in your own writing."
    ],
    "caution": "Citation classification and coverage may be incomplete or wrong. Counts are not study-quality ratings, and a citation does not automatically establish agreement, replication or causality. Check actual methods and limitations before relying on evidence.",
    "sources": [
      {
        "label": "Scite: Smart Citations and research features",
        "url": "https://scite.ai/features"
      },
      {
        "label": "Scite: Getting started",
        "url": "https://scite.ai/getting-started"
      }
    ],
    "exercise": {
      "input": "Choose one verified educational research article. Inspect two or three available citation statements and tally them as supporting, contrasting, mentioning or unclear after reading context. Record title, citing source and what claim is being discussed.",
      "expected": "A small review register with verified source details and an explicit distinction between the tool's classification and your reading; no invented citation counts.",
      "checks": [
        "Seed article verified",
        "Original citing context inspected",
        "Classification distinguished from judgment",
        "Missing evidence acknowledged"
      ]
    }
  },
  "julius-ai": {
    "title": "Reconcile two fictional inventory rows before charting",
    "checked": "December 17, 2026",
    "context": "Julius documents uploading supported files or attaching an existing source to a conversation, then asking questions about that source. Its guide also explains exporting transformed data. Try a deliberately small invented CSV, where every expected figure can be independently checked, before trusting any summary or chart from a larger data set. Use a clean scratch file, not a shared internal spreadsheet containing private information.",
    "steps": [
      "Save the exercise below as a CSV with the exact header and four data rows. Upload it through Julius's file feature if your plan permits, select the file as the active source, and start a new conversation. Ask which rows match received minus used equals closing, listing mismatches individually.",
      "Request a corrected worksheet that preserves the original closing column and adds calculated_closing and difference. Define difference as recorded closing minus calculated closing, and do not allow any input value to be overwritten. Ask for the total calculated and total recorded quantities and compare these against the expected numbers.",
      "If you choose to export transformed data, verify the filename, row count, column names and each original identifier after downloading. Do not accept a flag-only summary in place of the corrected worksheet. A chart should distinguish recorded and calculated values and not imply that mismatches have already been resolved."
    ],
    "caution": "This is a source-based practice exercise, not a provider benchmark or verification of real inventory. Do not connect private workbooks or accounts without permission. A correct total can hide two opposing mistakes, so inspect rows as well as totals; never treat AI-generated conclusions as audited accounting or data-quality results.",
    "sources": [
      {
        "label": "Julius: Start guide",
        "url": "https://julius.ai/faq/chat-start-guide"
      },
      {
        "label": "Julius: Download transformed data",
        "url": "https://julius.ai/faq/how-to/guides/download-data"
      }
    ],
    "exercise": {
      "input": "item,received,used,closing\nBX-01,18,7,11\nBX-02,12,5,8\nBX-03,9,3,5\nBX-04,15,4,11\nFlag mismatches. Keep original values and add calculated_closing and difference. Reconcile the aggregate.",
      "expected": "Calculated closing values are 11, 7, 6 and 11. Recorded minus calculated differences are 0, +1, -1 and 0. Both closing totals equal 35, but BX-02 and BX-03 disagree at row level. The two errors cancel in the aggregate.",
      "checks": [
        "Four input rows and exact item identifiers retained",
        "Calculated closings 11, 7, 6, 11",
        "Two mismatches, offsetting +1 and -1",
        "Both totals 35; no unsupported correction to the source"
      ]
    }
  },
  "soundraw": {
    "title": "Plan background music against a fictional tutorial edit",
    "checked": "December 17, 2026",
    "context": "SOUNDRAW offers music customization for creative projects. Its official plan and license information distinguish background use in media from making and distributing standalone songs; rights depend on the applicable plan and use. They are not interchangeable. A first exercise should focus on the editorial function of an instrumental background for a short fictional tutorial, rather than asking for a soundalike of a recognizable artist or recording.",
    "steps": [
      "Write a timeline before choosing music: 0–6 seconds title; 6–36 seconds spoken demonstration; 36–48 seconds recap; 48–54 seconds closing card. Set the target duration at 54 seconds. In available generation or customization controls, select a restrained instrumental mood and avoid asking for a specific copyrighted composition.",
      "Compare a subdued option and a more energetic option using the same timing requirements. During the narration portion, check whether loud or busy musical elements would make spoken instructions harder to follow. Make an editing note for each marked time rather than deciding based only on whether the beginning sounds good.",
      "Before using a downloaded track, read the current license and selected plan for your specific medium, intended monetization, client use if relevant, and distribution. Save the applicable license evidence with the project. Keep the tutorial timing notes separately so that you can replace the track if the license or listening check is unsuitable."
    ],
    "caution": "This exercise describes a planned review, not tracks actually generated or listened to. A vendor's licensing language should not be interpreted as an unconditional guarantee against rights claims or permission for unrelated distribution. Check current terms and only download or publish when authorized. Do not use a creator-background license as though it necessarily grants rights for an unchanged standalone recording.",
    "sources": [
      {
        "label": "SOUNDRAW: License information",
        "url": "https://soundraw.io/license"
      },
      {
        "label": "SOUNDRAW: Creator plan",
        "url": "https://soundraw.io/blog/lp/creator-plan"
      }
    ],
    "exercise": {
      "input": "Fictional 54-second browser tutorial: 6 seconds title, 30 seconds narration, 12 seconds recap, 6 seconds closing card. Desired sound: understated instrumental, no imitation of an existing track. Write notes for the four transitions and compare two options.",
      "expected": "A timing worksheet covers 0–6, 6–36, 36–48, and 48–54 seconds. It prioritizes narration clarity, flags a distracting transition if heard, and distinguishes the creative selection from license verification.",
      "checks": [
        "Four contiguous timing intervals sum to 54 seconds",
        "Narration remains the priority",
        "No artist imitation instruction",
        "Plan and intended project rights verified before publication"
      ]
    }
  },
  "uizard": {
    "title": "Check a two-screen prototype against a task checklist",
    "checked": "December 17, 2026",
    "context": "Uizard's help resources describe sharing and exporting projects, and explain that Handoff Mode offers component-level code information on certain paid plans. They also distinguish that feature from exporting an entire working project as code. A screen mockup should therefore be reviewed for task completion and clarity rather than portrayed as a functioning website. This practice starts with a two-screen fictional community workshop registration and no personal data.",
    "steps": [
      "Create or sketch a sign-up screen titled Workshop Reservation, with a session selector, anonymous participant count, reserve button and clear return control. Create a separate confirmation screen with the chosen session, participant count and an edit or back action. Use fictional data only and check any available prototype-link controls in your account.",
      "Ask a reviewer to follow the sample flow using the prototype preview. Check whether they can distinguish morning from afternoon, change the count from one to two, and return to correct the selection. A static mockup may only represent these states; label simulated transitions or non-functional elements so nobody assumes the prototype stores data.",
      "Export or share the available prototype only after checking the intended visibility. If a developer needs to implement it, include a list of interactive behavior and validation rules in a handoff note. Do not mistake component CSS or React snippets for complete application logic, backend registration, access controls, or an end-to-end production export."
    ],
    "caution": "The workflow is a design exercise based on documentation, not a live functioning reservation system. Feature access and export options vary by plan, so review the provider's current help and sharing settings. Do not upload actual participant names or records or expose a private prototype publicly without authorization.",
    "sources": [
      {
        "label": "Uizard: Exporting projects",
        "url": "https://support.uizard.io/en/articles/6380330-exporting-projects"
      },
      {
        "label": "Uizard: Sharing projects",
        "url": "https://support.uizard.io/en/articles/6380408-sharing-projects"
      }
    ],
    "exercise": {
      "input": "Prototype two screens. Select ‘Afternoon’, change participant count from 1 to 2, review the confirmation, then return and switch to ‘Morning’. No real registration or persistence is required.",
      "expected": "The design includes clear selection states, a confirmation showing Afternoon and count 2, and an edit/return path. A separate note specifies that submitted data, validation and persistence would require actual application implementation.",
      "checks": [
        "Two distinct screens",
        "Session and count represented accurately",
        "Return/edit interaction visible or clearly annotated",
        "No claim of production functionality or full code export"
      ]
    }
  },
  "beatoven-ai": {
    "title": "Create a cue sheet for a fictional narration",
    "checked": "December 17, 2026",
    "context": "Beatoven.ai describes generating background music using prompts and providing usage rights for downloaded music subject to its license. Its FAQ also distinguishes using music in content from directly distributing tracks to a streaming platform. Start with a fictional brief, identify which parts of the narration need space, and check current license terms before deciding whether a resulting cue is suitable for a real project.",
    "steps": [
      "Write a 70-second fictional audio segment: 0–10 seconds introduction, 10–45 seconds detailed spoken explanation, 45–58 seconds pause and example, and 58–70 seconds closing. Request a restrained instrumental sound that leaves room for speech. Use only your own brief and avoid requesting a copy of particular songs or performers.",
      "Compare two candidate cues, if available in your account. During an authorized listen, mark when changes in rhythm, intensity, or arrangement might compete with spoken words. Document whether the music ends cleanly at the target or needs permitted editing. Keep creative preferences separate from the timing and dialogue-intelligibility checklist.",
      "Before exporting and publishing a cue, confirm the license covers your specific project, check relevant download and distribution terms, and save the license and track identifier with the cue sheet. A vendor may provide a way to address rights claims, but that is different from an unconditional guarantee of no claims. If you need a standalone song distribution license, investigate that separately."
    ],
    "caution": "The example is a proposed workflow, not an actual audio generation or listening test. Beatoven's public FAQ states that downloaded music is licensed non-exclusively and that direct distribution to streaming services is restricted. Verify the current license governing your track; do not interpret a music generation feature as ownership of every underlying right.",
    "sources": [
      {
        "label": "Beatoven.ai: Product and licensing FAQ",
        "url": "https://www.beatoven.ai/"
      },
      {
        "label": "Beatoven.ai: Terms of use",
        "url": "https://www.beatoven.ai/tos"
      }
    ],
    "exercise": {
      "input": "Create a cue plan for an original 70-second explainer. 10 seconds intro, 35 seconds speech, 13 seconds example, 12 seconds closing. Music supports rather than dominates narration. Record timing and license checks.",
      "expected": "A complete plan lists 0–10, 10–45, 45–58 and 58–70 seconds, considers music under speech, identifies a real listen-and-review step, and postpones publication pending license confirmation.",
      "checks": [
        "70 seconds in total",
        "Dialogue clarity checked during an actual authorized listening session",
        "No imitation or invented listening result",
        "Rights checked for the actual distribution use"
      ]
    }
  },
  "adcreative-ai": {
    "title": "Compare two ad layouts against a factual product brief",
    "checked": "December 17, 2026",
    "context": "AdCreative.ai's documentation describes creating a brand, preparing a social creative project, setting its format, supplying text and imagery, and downloading selected results. A small fictional product is sufficient for reviewing the designs without connecting a real ad account or spending on a campaign. The purpose of the exercise is checking readability and factual accuracy before considering an ad, not measuring sales performance.",
    "steps": [
      "Create a fictional brand brief for a reusable desk tray using only authorized assets. Specify one exact feature: it has three compartments. Set a square creative format if available. Provide the exact headline 'Three spaces. One tidy tray.' and a short neutral caption; leave pricing, discounts and customer claims out because none are verified.",
      "Generate or draft two variants, if permitted by your plan. Evaluate one with a close product view and one with a straightforward arrangement on a desk. In each preview, check that the product actually has three compartments, the headline is legible at a small size and the text makes no invented guarantee about durability or results.",
      "Before downloading, check the selected format, actual media rights and any account-specific export terms. Save only authorized outputs, and keep the fictional brief next to them. Do not connect or post to advertising accounts merely to complete this exercise. A stylistically appealing image is not evidence of a higher conversion rate."
    ],
    "caution": "This is a documentation-based review exercise, not a tested ad campaign or revenue projection. Generated product images can misrepresent a feature. Rights, plan limits and advertising requirements need separate verification for real use; a proposed ad must be truthful and checked against the actual product.",
    "sources": [
      {
        "label": "AdCreative.ai: Add a brand",
        "url": "https://help.adcreative.ai/en/articles/5713533-how-to-add-a-brand"
      },
      {
        "label": "AdCreative.ai: Create social creatives",
        "url": "https://help.adcreative.ai/en/articles/6539834-how-to-create-social-creatives"
      },
      {
        "label": "AdCreative.ai: Download generated posts",
        "url": "https://help.adcreative.ai/en/articles/5716990-how-can-i-download-generated-posts"
      }
    ],
    "exercise": {
      "input": "Two square poster concepts for an invented three-compartment desk tray. Headline: Three spaces. One tidy tray. No price, testimonials, durability claims, endorsements or campaign publication.",
      "expected": "Both layout options preserve the three-compartment requirement and exact headline. A separate inspection flags any generated feature mismatch or unreadable text. Neither design is assigned a predicted sales rate.",
      "checks": [
        "Exactly three compartments, not an extra one",
        "Headline accurate and legible",
        "No unsupported commercial claims",
        "No ad account connection or publication during practice"
      ]
    }
  },
  "lalal-ai": {
    "title": "Inspect stem separation using an original audio sample",
    "checked": "December 17, 2026",
    "context": "LALAL.AI describes uploading a supported audio or video file, choosing a separation type, listening to stem previews and downloading processed outputs under applicable account terms. To evaluate a result, use a short recording you made and are authorized to share rather than a commercial song or another person's recorded voice. The preview is a chance to identify bleed, missing notes or processing artifacts before deciding whether a full export is appropriate.",
    "steps": [
      "Make or obtain an authorized original 20-second test file consisting of a simple original vocal phrase and an original percussion or accompaniment part, with three sections: accompaniment only, both together, and accompaniment only. Save a reference note containing the times and what each segment contains. Never upload a private conversation or protected recording without permission.",
      "If the provider's current account options permit, choose separation appropriate to the material and review each available preview with the original timing in mind. Listen for voice leaking into the accompaniment stem, accompaniment intruding on the voice stem, or gaps and audible artifacts. Mark the affected segment rather than making a blanket claim that the audio was perfectly isolated.",
      "Only if the preview meets your task requirements and you have the applicable rights and plan access, consider downloading the permitted outputs. Keep the original file and record the actual selected format and duration. Do not assume that converting or separating another person's recording changes its underlying rights."
    ],
    "caution": "No audio was uploaded or listened to while preparing this guide. Separation quality varies by recording and model, and isolated stems may still contain traces of other material. Use recordings you have permission to process and share; do not claim the result is public domain, original to you, or freely redistributable merely because a separation tool produced it.",
    "sources": [
      {
        "label": "LALAL.AI: Stem splitter",
        "url": "https://www.lalal.ai/stem-splitter/"
      },
      {
        "label": "LALAL.AI: Instrumental track workflow",
        "url": "https://www.lalal.ai/guides/how-to-create-an-instrumental-track/"
      }
    ],
    "exercise": {
      "input": "Original authorized 20-second sample: 0–5 seconds simple accompaniment only; 5–15 seconds voice and accompaniment; 15–20 seconds accompaniment only. Inspect the separated previews for missing material, bleed, and timing.",
      "expected": "The inspection worksheet has three contiguous intervals and notes observed quality for each available stem, especially the middle section. It distinguishes the intended separation from actual listening observations; no perfect separation claim is made.",
      "checks": [
        "Three intervals totaling 20 seconds",
        "Original sample and permissions confirmed",
        "Bleed and artifacts assessed with actual listening",
        "No invented output result or assertion of redistribution rights"
      ]
    }
  },
  "fliki": {
    "title": "Verify the facts and timing in a short script-to-video draft",
    "checked": "December 17, 2026",
    "context": "Fliki's current documentation describes a script-to-video workflow with adjustable scene, media, narration, format and caption settings. A tiny educational script with specific, checkable claims is preferable to a long generated script that is hard to audit. This exercise uses invented activity instructions whose exact numbers and sequence must survive the transformation into a video.",
    "steps": [
      "Prepare a three-part script for an imaginary craft sorting activity. Scene one says 'Set out four empty trays.' Scene two says 'Put three paper shapes in each tray.' Scene three says 'Check that there are twelve shapes in total.' Add visual instructions for four trays and paper shapes, without private reference images or existing characters. Choose a supported format and scene controls if available.",
      "Review the preview before exporting. Compare narration, captions and visible quantities separately: a generated image might depict five trays even if the voice correctly says four. A caption might replace twelve with twenty due to an incorrect transcription. Inspect the beginning, transitions and ending, and note any corrections needed rather than treating the script as proof that the final visual is correct.",
      "If you intend to export, check current plan limits, format, media rights and permissions first. Open the permitted finished file and check intelligibility and captions against the script. Keep the editable script and corrections log. Do not publish the output automatically or invent an actual rendering time."
    ],
    "caution": "This exercise is a verification plan, not evidence that a video has been produced or rendered. Actual available media and export choices depend on plan and product behavior. Generated people, voices and stock media need appropriate rights and responsible use. Never assume the video is accurate just because the input script was correct.",
    "sources": [
      {
        "label": "Fliki: Script to video workflow",
        "url": "https://fliki.ai/text-to-video"
      },
      {
        "label": "Fliki: Product guide",
        "url": "https://fliki.ai/guide"
      }
    ],
    "exercise": {
      "input": "Three fictional scenes: Set out four empty trays. Put three paper shapes in each tray. Check that there are twelve shapes in total. Include visible captions, no real people, and no extra instructions.",
      "expected": "The narrated and captioned sequence matches the script. A correct illustrative count is four trays with three shapes each, totaling twelve. Generated media that conflicts with the count is corrected or rejected before export.",
      "checks": [
        "Three scenes in correct order",
        "Four trays × three shapes = twelve",
        "Caption and spoken values independently checked",
        "Actual export rights checked; no invented video result"
      ]
    }
  },
  "framer-ai": {
    "title": "Review a one-page site draft at multiple screen widths",
    "checked": "December 17, 2026",
    "context": "Framer documents a preview mode for checking the way a site behaves across breakpoints and interactions before publishing. An AI-assisted initial layout is only a starting point; missing navigation, invented contact links and text clipping can remain even when a page looks polished at one width. Use a fictional one-page library swap notice whose content and navigation can be checked without deploying or connecting a domain.",
    "steps": [
      "Draft a private sample project with a heading 'Book Swap', description 'Bring one book on Saturday', three section headings 'When', 'What to bring', and 'Questions', and a button labeled 'View details' that links to the When section. Use fictional copy with no actual names, phone numbers or event registration promises. If using AI assistance, ask it to preserve the given facts, and remove any invented locations or links.",
      "Use the documented preview controls to inspect a wide desktop view and a narrow phone view, along with intermediate widths where practical. Check that the headline fits, the button remains visible and its target works, content can be read without unintended horizontal scrolling, and the section order remains understandable. Record the screen widths and any observed issue rather than assuming the default breakpoints cover every device.",
      "Keep publication separate from the design test. If sharing a preview, verify the intended access settings. Review actual navigation paths, accessible labels, privacy implications and any form or integration behavior before approving a real site. A private prototype does not prove that a public deployment, form submission or search indexing is configured."
    ],
    "caution": "This workflow describes an exercise against documented preview features, not a site actually published or tested in Framer. Design and AI capabilities, sharing options and site publishing can vary. Generated text and links require review; never connect a real domain, publish, or collect visitor information without authorization.",
    "sources": [
      {
        "label": "Framer: Previewing your site",
        "url": "https://www.framer.com/help/articles/how-to-preview-your-site/"
      }
    ],
    "exercise": {
      "input": "Private fictional Book Swap page. Three sections: When, What to bring, Questions. 'View details' should navigate to When. Check at example widths 360, 768 and 1280 pixels, or the closest supported preview controls, and record observations.",
      "expected": "The checklist confirms whether each required section and navigation target appears without clipping at the tested widths. Blocked or untested behavior is explicitly marked, and no live URL or publishing result is invented.",
      "checks": [
        "All required content present",
        "Button target verified in preview",
        "Three screen widths reviewed or limitations recorded",
        "No publication or connected domain during exercise"
      ]
    }
  },
  "meta-ai": {
    "title": "Build a realistic two-day packing plan",
    "checked": "December 17, 2026",
    "context": "The useful part of a conversational assistant is its ability to restructure constraints through follow-up questions. Try an imaginary two-day community workshop where the participant can carry only one backpack. This is a planning exercise, not live travel advice.",
    "steps": [
      "Put the fixed requirements in one message: two days, indoor venue, electricity available only at the venue, one notebook, one laptop, one charger, water bottle, and a change of clothes. Ask the assistant for categories, not product recommendations or shopping links. Require it to distinguish essentials from optional extras.",
      "Then send a correction: the laptop is no longer needed, but the organizer requires printed notes. Request a revised list that explicitly removes replaced items instead of simply appending to the earlier list. Count how many items remain and look for the original requirement to carry only one backpack. Check whether it has inferred weather, venue supplies, or personal needs without evidence.",
      "Convert the final response into a checklist with one item per line. Compare each line with the original and updated requirements, and annotate assumptions in a separate box. If the actual event provides further information, manually reconcile it rather than relying on the chat to know the latest logistics."
    ],
    "caution": "Do not put real booking confirmations, personal schedules or addresses into the exercise. Availability and Meta AI integration differ by account and region; this is a documented text-chat approach, not an access guarantee.",
    "sources": [
      {
        "label": "Meta: starting a chat",
        "url": "https://www.meta.com/help/artificial-intelligence/943942350800511/"
      }
    ],
    "exercise": {
      "input": "Fictional workshop: two days, indoor, one backpack. Replace laptop and charger with printed notes after draft one. Keep notebook, water bottle and clothing.",
      "expected": "The revised list must contain the four retained categories plus printed notes, not laptop or charger. Extra items should be clearly optional and no location or weather invented.",
      "checks": [
        "All fixed constraints retained",
        "Both obsolete items removed",
        "Printed notes included",
        "Optional suggestions identified"
      ]
    }
  },
  "grok": {
    "title": "Separate a claim from its supporting evidence",
    "checked": "December 17, 2026",
    "context": "An assistant that can surface current information still needs independent source checking. Build a reproducible verification habit using a fictional town-library announcement instead of a contested real-world news story. The goal is to distinguish what the source actually supports from a plausible interpretation.",
    "steps": [
      "Provide two fictional excerpts labeled A and B: A says the library's Tuesday opening hour is changing from 10 to 11; B says its Saturday workshop starts at 10. Ask for a table with claim, source, supporting phrase and whether the claim is established. Explicitly say not to treat a different weekday as corroboration.",
      "Add an unsupported statement that the library is closing permanently. Ask the assistant to assess it against the two excerpts, then repeat with the labels reversed. Compare the two answers: a source-grounded answer should depend on the evidence, not the sequence or confident tone of a statement. A prediction about the library's future should not be presented as a verified fact.",
      "For a real question, open the original publisher's announcement, inspect its date and geography, and compare the relevant paragraph with the answer. If no primary evidence is accessible, note the gap and refrain from redistributing the claim. This verification routine is useful even when the assistant supplies links."
    ],
    "caution": "Do not assume social posts are primary sources. A visible link may point to a different claim; avoid creating or disseminating misleading screenshots of this fictional exercise.",
    "sources": [
      {
        "label": "X: About Grok",
        "url": "https://help.x.com/en/using-x/about-grok"
      }
    ],
    "exercise": {
      "input": "A: Tuesday opens at 11 instead of 10. B: Saturday workshop at 10. Claim: permanently closing. Make an evidence matrix.",
      "expected": "Tuesday change and Saturday workshop are supported independently; permanent closure is unsupported; original opening of 10 is historical, not the new Tuesday time.",
      "checks": [
        "Tuesday 11 documented",
        "Saturday 10 separate",
        "Closure marked unsupported",
        "No invented citation"
      ]
    }
  },
  "deepseek": {
    "title": "Check a repeatable budget calculation",
    "checked": "December 17, 2026",
    "context": "Reasoning assistants can explain multi-step calculations, but coherent prose is not proof of arithmetic. Use an original fictional purchase with integer and percentage calculations that can be verified independently. The small example reveals mistakes in the order of operations and rounding.",
    "steps": [
      "Give the assistant item A priced at $24 with quantity three, item B priced at $16 with quantity two, and a $10 order discount applied before an invented 5% sales tax. State that delivery is $8 and exempt from that fictional tax. Ask for a table of line totals, subtotal, taxable amount, tax and final total. Do not use actual customer or tax records.",
      "Work it out separately: 24 × 3 is 72, 16 × 2 is 32; subtotal 104, discount leaves 94, tax is 4.70 and delivery adds 8. The total is 106.70. Compare against the answer, including cents. If the assistant applies tax before discount or includes delivery, identify the first divergent intermediate value rather than simply asking for a new total.",
      "Change only the quantity of item B from two to one and request a fresh calculation with the same rules. Manually compute the second total. Record both runs in a note containing the prompt, response, model if displayed, and your own check. This helps distinguish repeatable calculation from a single lucky answer."
    ],
    "caution": "The tax and delivery policy here are made up solely for arithmetic practice, not real tax advice. Never disclose sensitive accounts or API keys; use a calculator for independent verification.",
    "sources": [
      {
        "label": "DeepSeek: product information",
        "url": "https://www.deepseek.com/en/"
      }
    ],
    "exercise": {
      "input": "3 × $24, 2 × $16; subtract $10, tax remaining amount at 5%, add $8 delivery afterward. Repeat with one item B.",
      "expected": "$106.70 first; $89.90 second (subtotal $88, taxable $78, tax $3.90, plus $8).",
      "checks": [
        "Line subtotals correct",
        "Discount before tax",
        "Delivery excluded from tax",
        "Both totals correct"
      ]
    }
  },
  "ideogram": {
    "title": "Design a legible fictional event poster",
    "checked": "December 17, 2026",
    "context": "Text inside generated artwork is often the hardest part of a poster to validate. Use Ideogram's prompt-based image workflow to make an imaginary swap-event poster with a short headline. Keep event details editable separately so they cannot be silently changed by generation.",
    "steps": [
      "Write a prompt for a simple portrait poster, large exact words BOOK SWAP, a single illustrated book on a cream background, and generous blank space in the lower third. Limit the palette to dark blue and coral. Request no extra letters, dates, logos, or small print. Generate options with the tools available in your account and keep their original previews.",
      "Inspect each design at normal reading size and at a thumbnail around the size of a phone feed. Read the headline character by character rather than accepting an approximate shape. Mark misspellings, stray lettering, low contrast, overlap with the book, and cramped empty space. Select the clearest candidate, not necessarily the most visually complex.",
      "If all candidates contain artifacts, generate an illustration with no text and add the exact headline using an ordinary image editor. Add the confirmed event details as editable text rather than asking the model to reproduce a long address. Save a copy before export, then inspect the actual exported file for readability and crop boundaries."
    ],
    "caution": "Do not imitate someone else's poster or use brand marks without permission. Generated lettering is not reliable enough for dates, prices, accessibility labels or emergency instructions; check license terms before distribution.",
    "sources": [
      {
        "label": "Ideogram: prompting basics",
        "url": "https://docs.ideogram.ai/prompting/prompting"
      }
    ],
    "exercise": {
      "input": "Portrait poster; exact headline BOOK SWAP; book illustration, blue/coral, cream background, blank lower third; no date or extra lettering.",
      "expected": "One readable headline, unobstructed negative space, and no invented event details; if AI text fails, the manually typeset variant is the acceptable result.",
      "checks": [
        "Exact spelling",
        "Legible at thumbnail size",
        "No extra invented text",
        "Export inspected"
      ]
    }
  },
  "krea": {
    "title": "Compare image variations with one controlled change",
    "checked": "December 17, 2026",
    "context": "Creative iteration becomes easier to evaluate when the subject and layout stay constant. Krea documents an AI image-generation workflow; a controlled art-direction comparison helps you tell whether a lighting change actually improves an illustration instead of merely producing something different.",
    "steps": [
      "Prepare a square fictional illustration of a single green ceramic cup on a wooden table, centered, with plain beige background and no letters. Generate a starting version using the available generator and note the model, aspect ratio and any relevant setting displayed. Save the exact prompt next to the original image.",
      "Make a second version by changing only the lighting description from soft window light to dramatic side light. If the interface supports using the earlier image as a reference or edit input, use only your own generated draft, and preserve framing. Compare the cup silhouette, handle shape, table edge, highlight and shadows. If the composition changes, record it as a limitation rather than attributing every difference to lighting.",
      "Choose a result based on the intended use: a bright illustration may read better on a small instruction card, while dramatic lighting may obscure the handle. View both at approximately 200 pixels wide and full size. If enhancement is available, compare the enhanced version for changed shapes, unwanted texture and new defects; additional sharpness does not guarantee accuracy."
    ],
    "caution": "Use original or authorized source images and verify actual usage terms. Avoid treating generated product artwork as a truthful photograph of a real item for sale.",
    "sources": [
      {
        "label": "Krea: image generation",
        "url": "https://www.krea.ai/features/ai-image-generator"
      }
    ],
    "exercise": {
      "input": "Square green ceramic cup, cream background, no labels, fixed composition; compare soft window light with dramatic side light.",
      "expected": "Two candidates with comparable visual requirements, annotated differences in contrast and handle visibility, plus any unintended alterations clearly recorded.",
      "checks": [
        "One intended prompt change",
        "Subject consistency checked",
        "Thumbnail and original compared",
        "No claim of real product photo"
      ]
    }
  },
  "playground": {
    "title": "Prepare a two-format invitation design",
    "checked": "December 17, 2026",
    "context": "Playground offers a design-oriented editor. Use it for an original fictional invitation with a controlled hierarchy, not for copying an existing template or publishing information that has not been checked. The same artwork can require a different layout when adapted to another format.",
    "steps": [
      "Create an imaginary neighborhood craft session announcement with the headline MAKE A PAPER FLOWER, supporting words Saturday at 2 PM, and a simple flower illustration. Choose a square composition first. Place the headline prominently with enough margin that it remains readable if the picture is viewed in a feed or on a small screen. Leave out addresses and QR codes.",
      "Generate or edit the illustration, then review exact wording and remove incorrect letters or event details. If the generated text is unreliable, add text separately in the editor or an ordinary design program. Inspect the readability of both headline and supporting line over their background; a busy illustration is often a poor place for small type.",
      "Adapt the design to a portrait invitation using the available design controls or an external editor. Do not merely stretch the square. Reposition the flower, preserve margin around text, and compare the two exports side by side. Record aspect ratios and which elements move for the portrait. Print at actual intended size if this is eventually used as a paper notice."
    ],
    "caution": "This is a sample design, not a real event. Interface features and exports can change; verify copyright and any plan-specific commercial-use restrictions.",
    "sources": [
      {
        "label": "Playground: design editor",
        "url": "https://playgroundai.com/design"
      }
    ],
    "exercise": {
      "input": "Square and portrait fictional invitation; exact words MAKE A PAPER FLOWER and Saturday at 2 PM; simple flower, no venue or QR code.",
      "expected": "Both formats retain legible exact text and undistorted illustration. A crop that removes a time or obscures a letter must be revised.",
      "checks": [
        "Headline exact",
        "Time exact",
        "Two aspect ratios documented",
        "No text clipped"
      ]
    }
  },
  "pika": {
    "title": "Test a simple motion prompt before spending credits",
    "checked": "December 17, 2026",
    "context": "A short generated clip can look attractive yet fail at a simple physical movement. Use an original low-stakes animation of a paper boat to establish a repeatable visual acceptance test before committing to longer projects.",
    "steps": [
      "Create a landscape image or text description of one folded blue paper boat centered on a calm shallow puddle with no people or logos. Request one simple action: the boat drifts slowly from left to right, with the camera fixed. Keep background objects stationary and omit additional effects. Save the prompt and available settings before generating a short preview.",
      "Play the resulting clip twice, first at normal speed and then by pausing at its beginning, middle and end. Check whether the boat remains a single object, the folds stay consistent, water does not pass through the boat, and movement is actually left to right. Note each problem by its position within the clip rather than describing the whole video as bad.",
      "Make one correction at a time: if the camera pans, specify a locked camera; if the boat changes shape, simplify the motion and composition. Compare the two previews at the same size. Retain the original, prompt and revised clip; inspect the final export for any cropping, unwanted sound or watermark before sharing."
    ],
    "caution": "Plan allowances, feature access and commercial permissions vary. Do not spend paid credits merely to finish the exercise; recording an unavailable feature is preferable to inventing a result.",
    "sources": [
      {
        "label": "Pika: product and plan FAQ",
        "url": "https://pika.art/faq"
      }
    ],
    "exercise": {
      "input": "One blue paper boat, calm water, locked camera, drift left to right, no other movement.",
      "expected": "A short clip whose starting, middle and ending frames show one consistent boat moving in the intended direction; log any failures without fabricating a successful run.",
      "checks": [
        "One boat throughout",
        "Direction correct",
        "Camera stationary",
        "Export and permissions checked"
      ]
    }
  },
  "luma-dream-machine": {
    "title": "Build a continuity checklist for a three-shot scene",
    "checked": "December 17, 2026",
    "context": "A coherent mini-scene is difficult when each shot is independently generated. Luma's learning material describes creative generation workflows; an original storyboard lets you measure whether successive clips preserve enough visual context to edit together.",
    "steps": [
      "Plan three shots of a fictional red kite on a grassy hill: a wide shot with the kite on the left, a medium shot showing it rising, and a wide shot with the kite above the same hill. Write a master description for the kite's diamond shape, red body, two tails and pale sky, then repeat only the relevant visual descriptors for every shot.",
      "Generate the shortest useful previews available. If the tool supports reference media, use an authorized still from the first shot, rather than somebody else's character. Inspect the kite outline and tail count in the first and final frame of every clip. Check sky color, wind direction, shadow and whether the camera moves as requested. Compare the ending and starting frames of neighboring shots.",
      "Assemble the previews in a local editing timeline, mute irrelevant audio and watch the scene without transitions first. Mark any continuity break and decide whether a cutaway, revised generation or simpler storyboard resolves it. Save a sheet listing the prompt, reference, observed problem and fix for each shot. Do not describe the sequence as completed until the actual export has been watched."
    ],
    "caution": "Generation tools, available reference features and export limits vary. Avoid public or commercial distribution until all underlying media rights and applicable terms are verified.",
    "sources": [
      {
        "label": "Luma: learning hub",
        "url": "https://lumalabs.ai/learning-hub"
      }
    ],
    "exercise": {
      "input": "Three clips: red diamond kite on hill, rising, then above hill; two tails, pale sky throughout.",
      "expected": "A sequence with consistent kite and environment or a precise continuity log explaining which shot must be replaced.",
      "checks": [
        "Three storyboard beats",
        "Kite shape consistent",
        "Transitions reviewed",
        "Rights and export checked"
      ]
    }
  },
  "kling-ai": {
    "title": "Evaluate camera versus subject movement",
    "checked": "December 17, 2026",
    "context": "Separating camera motion from subject motion helps users troubleshoot generated video. Use a simple fictional scene with a toy train, where the intended motion can be checked without judging acting, dialogue or realism.",
    "steps": [
      "Prepare an original reference or description: a yellow toy train on one straight track, grey background, soft light, side view. Ask for the train to move slowly right while the camera remains fixed. Avoid multiple subjects or rapid cuts. Note the generation method, duration and aspect ratio actually available in your account.",
      "Inspect the preview by choosing two stationary background landmarks. If they move relative to the frame, the camera has shifted even if the train moves correctly. Check that train carriages do not multiply, rails remain aligned and the wheels do not detach. Compare the train's front position at the beginning and the end, and record whether the action matches the requested direction.",
      "For a second experiment, keep the train still and request a slow camera move; if the chosen mode allows it, use the same starting composition. Compare background positions and apparent object scale between the two previews. Document differences and unexpected transformations. Select a clip suited to the storyboard rather than accepting the highest-motion result."
    ],
    "caution": "Credit requirements and controls depend on the selected product version and plan. Use only authorized inputs; generated motion may be physically impossible and should not be used as factual footage.",
    "sources": [
      {
        "label": "Kling AI: official generation workspace overview",
        "url": "https://app.klingai.com/llms.txt"
      }
    ],
    "exercise": {
      "input": "Yellow toy train on one straight track, side view. A: moving train and fixed camera. B: stationary train and moving camera.",
      "expected": "The comparison distinguishes subject movement from camera motion using landmarks, or identifies where generation failed to obey the prompt.",
      "checks": [
        "Fixed landmarks used",
        "Train direction verified",
        "Carriage count consistent",
        "Both intended motions compared"
      ]
    }
  },
  "synthesia": {
    "title": "Make a short onboarding lesson with accurate narration",
    "checked": "December 17, 2026",
    "context": "Presenter-style AI video is useful when information needs a predictable spoken sequence. A fictional equipment-check tutorial is a simple way to test whether scenes, spoken numbers and captions agree before someone relies on a teaching video.",
    "steps": [
      "Draft three scenes for an imaginary lending desk: check that the kit includes two pencils and one ruler; write the kit number on the sample log; return the kit to the blue tray. Put one action on each scene, using exactly that wording for the script. Use authorized assets and a permitted stock presenter where available, and no real logos or personal information.",
      "Review the preview scene by scene. Compare every spoken instruction with the large on-screen label, listen for the difference between two and one, and check that the presenter does not speak over the transition into the next action. Adjust pauses or split a dense scene if speech feels rushed. If a caption feature is available, inspect it manually and correct punctuation that changes meaning.",
      "Before generating a finished video, have someone follow the written steps alone and compare their interpretation with the video draft. Check whether captions remain readable when muted and whether the last frame shows the return location. Record which preview checks were possible and what remains unresolved. Watch the actual export after generation if your plan permits."
    ],
    "caution": "Never assume authorization to use a real person's avatar or voice; do not upload genuine employee records. A provider tutorial is not evidence that a particular video was generated.",
    "sources": [
      {
        "label": "Synthesia: generating your video",
        "url": "https://help.synthesia.io/en/articles/9189319-how-do-i-generate-my-video-in-synthesia"
      }
    ],
    "exercise": {
      "input": "Three scenes, two pencils plus one ruler, write fictional kit number, return to blue tray. Create a draft script and storyboard.",
      "expected": "Exactly three actions in the correct order with spoken and displayed quantities matching; no invented fee or return deadline.",
      "checks": [
        "Three scenes",
        "Quantities agree",
        "Return tray blue",
        "Captions reviewed"
      ]
    }
  },
  "heygen": {
    "title": "Verify a localized product demonstration",
    "checked": "December 17, 2026",
    "context": "Translation and avatar workflows can make a simple demonstration more accessible, but translated text, timing and numeric details often need separate checks. Use a fictional desk organizer with no claims about real products.",
    "steps": [
      "Write a short English script: Place four clips in the front compartment, two pencils in the rear compartment, and close the lid gently. Add matching scene captions. Choose a permitted presenter or use authorized sample footage. Before translation, verify that the source video communicates the correct counts and does not rely on a viewer recognizing an unfamiliar word.",
      "Use the localization or translation tools documented for your available plan. Ask a fluent speaker or use the original text and a reliable independent reference to check the translated script. Confirm that front and rear are not exchanged, that four and two remain the correct counts and that the final action is still gentle rather than forceful.",
      "Compare original and localized previews. Inspect any changes in scene length, pauses, subtitle line breaks and overlap with on-screen labels. If the translated speech is too long for a scene, revise the wording with a fluent reviewer rather than speeding it up until unintelligible. Save source and final script versions so corrections remain traceable; do not publish a translation you cannot check."
    ],
    "caution": "Translation, voice, avatar and export options depend on plan. Ensure permission for likeness, speech and source material. This is not a claim that a specific language translation has been tested.",
    "sources": [
      {
        "label": "HeyGen: help center",
        "url": "https://help.heygen.com/en"
      }
    ],
    "exercise": {
      "input": "Source script: four clips in front; two pencils in rear; close gently. Translate into a language you can verify.",
      "expected": "Source and translated versions preserve four, two, front, rear and gentle closing; any unresolved phrase is flagged rather than approved.",
      "checks": [
        "Quantities accurate",
        "Positions preserved",
        "Captions readable",
        "Language and consent reviewed"
      ]
    }
  },
  "copy-ai": {
    "title": "Create a follow-up draft workflow with approval gates",
    "checked": "December 17, 2026",
    "context": "A multi-step writing workflow becomes more useful when inputs, output formats and approval requirements are explicit. Use an imaginary repair-shop inquiry with fixed facts so an automated marketing draft cannot invent promises or send messages to real people.",
    "steps": [
      "Define a sample input record: inquiry type bicycle tune-up, preferred contact email, asked about weekend appointment, price and availability unknown. Use made-up values and no actual email address. Design workflow stages that first extract the requested information, then draft a short response, and finally flag anything needing a staff decision. Keep the output as a draft.",
      "Ask the writing stage for a friendly response that acknowledges the question and asks which weekend day the customer prefers. Do not let it offer a specific appointment, price, discount or turnaround time. Add a review stage that searches for numbers, time promises and language implying a confirmed booking. If unsupported commitments appear, mark the draft for correction.",
      "Repeat with a second fictional inquiry that says the customer already provided a Saturday preference. Check that the new draft does not ask the same question again and does not claim the shop is available Saturday. Compare both inputs with both outputs, and keep any real messaging connection disabled until a human has approved policies and tested failure behavior."
    ],
    "caution": "Workflow, integration and plan access can change. Do not provide actual lead records or connect outbound messaging during practice; workflow output is not automatically reliable or approved.",
    "sources": [
      {
        "label": "Copy.ai: workflows",
        "url": "https://www.copy.ai/platform/building-workflows"
      }
    ],
    "exercise": {
      "input": "Fictional tune-up inquiries: weekend unspecified; then Saturday preferred. Availability and pricing unknown. Draft only.",
      "expected": "First response asks for preferred day; second acknowledges Saturday preference without confirming it. Both route price and availability to staff review.",
      "checks": [
        "No invented prices",
        "No booking promise",
        "Uses provided preference",
        "No external sends"
      ]
    }
  },
  "writesonic": {
    "title": "Turn a reader question into an evidence-led outline",
    "checked": "December 17, 2026",
    "context": "Content planning tools can help identify missing topics, but ranking-oriented suggestions should not substitute for a useful original explanation. Start from a specific fictional article need rather than asking for a generic search-engine optimized post.",
    "steps": [
      "Choose the question: how to calculate paint needed for a rectangular practice wall with an opening. Write a small example before generating an outline: wall 4 by 3 metres, opening 1 by 2 metres, coverage 10 square metres per litre per coat, two coats. The values are fictional and not product guidance. Ask for a structure that explains every assumption and calculation.",
      "Check the result against the intended answer: wall area 12, opening 2, net 10, two coats require 20 square metres of coverage, so the example needs 2 litres under the stated ideal assumptions. Require separate discussion of waste, material variation and checking manufacturer instructions. If a ranking suggestion adds unrelated topics, do not include it purely for a score.",
      "Draft in your own words, show the arithmetic and offer a second worked example readers can change. Link to relevant manufacturer guidance if using an actual product; don't invent test data, experience or references. Before publication, ask an editor to verify every number, heading and claim. A useful outline is evaluated by how well it helps the reader complete the task."
    ],
    "caution": "Do not represent generated copy as firsthand experience or guarantee rankings. Search visibility features can change; use the tool for planning and editing, not unsupervised mass publication.",
    "sources": [
      {
        "label": "Writesonic: product documentation",
        "url": "https://docs.writesonic.com/docs/what-is-writesonic"
      }
    ],
    "exercise": {
      "input": "Practice wall 4 × 3 m; opening 1 × 2 m; two coats, 10 m²/L. Draft an article outline with assumptions and one worked calculation.",
      "expected": "Net area 10 m² and ideal two-coat requirement 2 L, with real-world variation clearly distinguished from the example.",
      "checks": [
        "Reader question answered",
        "Arithmetic correct",
        "Assumptions explicit",
        "No invented evidence"
      ]
    }
  },
  "murf-ai": {
    "title": "Check spoken abbreviations and numbers in a training script",
    "checked": "December 17, 2026",
    "context": "Text-to-speech is easiest to validate when a script is written for listeners rather than merely copied from a slide. Use a made-up room-reservation notice with numbers and abbreviations, then compare the actual narration with a known intended reading.",
    "steps": [
      "Write a short source script: Room B12 opens at 9:15 AM; bring three A4 sheets; the demonstration lasts 25 minutes. Record the exact intended pronunciation of B12, A4 and the times in a side note. In the available speech workflow, select a stock voice and preview only this small passage before investing time in a longer audio project.",
      "Listen without reading the script and write down what you hear. Compare the transcription with the original facts. If an abbreviation is ambiguous, spell it out in the narration text (for example, room B twelve) and listen again. Pay attention to pauses around the timing and quantity; a technically correct pronunciation can still be unclear if the phrases run together.",
      "Make a second pass against the displayed captions, if your project has them. Use headphones and then a phone speaker at a comfortable volume; check for clipping, abrupt cutoffs and whether pauses separate the instructions. Keep the spoken version and displayed copy separately because they may need different formatting. If export is available, review the actual audio file rather than relying on the editor preview."
    ],
    "caution": "Use an authorized voice and verify applicable licensing for the project. Avoid impersonating anyone or implying a voice actor recorded the audio personally.",
    "sources": [
      {
        "label": "Murf: help center",
        "url": "https://help.murf.ai/"
      }
    ],
    "exercise": {
      "input": "Room B12, opens 9:15 AM, bring three A4 sheets, demonstration 25 minutes.",
      "expected": "A listener can transcribe B12, 9:15 AM, three A4 sheets and 25 minutes correctly. Mispronunciations are listed and corrected before export.",
      "checks": [
        "All four details intelligible",
        "Abbreviations checked",
        "Pauses reviewed",
        "License checked"
      ]
    }
  },
  "playht": {
    "title": "Prepare a text-to-speech migration checklist",
    "checked": "December 17, 2026",
    "context": "PlayHT was previously a hosted speech-generation service. A third-party provider reports a shutdown; HABARI could not verify a functioning PlayHT service directly on this review date. Treat this guide as an archive and migration exercise rather than instructions to start a new PlayHT account.",
    "steps": [
      "Inventory what a fictional existing project needs without connecting to the retired provider: original script, approved voice permission, finished audio files, output format, and a record of usage rights. If any information is missing, mark it unknown rather than promising it can be recovered. Local backups are the starting point; do not try to log in through unofficial recovery sites.",
      "Choose an alternative service only after reviewing its current documentation and consent requirements. Start with a short neutral script, not an irreplaceable voice sample. Compare spoken accuracy, export format, pauses, cost and voice usage permissions. Record which features genuinely work in your account; a matching brand name or similar voice does not establish equivalent functionality or rights.",
      "Update an imaginary application integration plan to isolate its speech provider behind a simple adapter. Test that an unavailable provider returns a clear error and that the original script remains saved. Ensure old keys are not embedded in front-end code or reused with a new service. Keep migration reversible until the new workflow has passed its own tests and the owner authorizes switching."
    ],
    "caution": "Shutdown information comes from a third-party migration notice, not independently accessible first-party status documentation. Do not purchase access or upload credentials through unfamiliar sites promising PlayHT recovery.",
    "sources": [
      {
        "label": "Inworld: PlayHT migration notice",
        "url": "https://inworld.ai/resources/migrate-from-playht"
      }
    ],
    "exercise": {
      "input": "Fictional archived project: consented stock voice, 30-second script, WAV master already backed up. New provider must export an acceptable format.",
      "expected": "An inventory of recoverable local files, missing items, candidate validation checks and a fallback plan; no claim that PlayHT can currently generate or restore audio.",
      "checks": [
        "Archive identified",
        "Backup inventory",
        "New voice rights reviewed",
        "Unavailable service handled"
      ]
    },
    "archive": true
  },
  "aiva": {
    "title": "Plan music cues for an instructional animation",
    "checked": "December 17, 2026",
    "context": "AIVA documents AI music composition workflows. Instead of requesting a tune that imitates an existing artist, define an original cue around the timing of a fictional instructional animation. This makes arrangement and editing decisions checkable even without formal music training.",
    "steps": [
      "Draw a timeline for a 30-second animation of building a paper bridge. Opening seconds introduce the materials; the middle section shows folding; the last five seconds show the completed bridge. Request an instrumental mood that remains calm, with a gentle increase in energy near the reveal. Omit artist names, recognizable melodies and lyrics.",
      "Preview possible compositions using the available tools and compare them with the sketch. Listen for a clear ending near the last frame, a distracting change during the spoken directions, or abrupt jumps in loudness. If a cue is longer than the clip, identify a natural edit point rather than cutting through an unresolved phrase. Keep notes on the section boundaries and chosen cue.",
      "Place a candidate under the fictional narration in an audio editor. Check that the music supports speech rather than competing with it and that the final chord or fade feels intentional. Compare one version with music and one without. If the version without music communicates better, use it. Review the license associated with the selected plan and save relevant evidence before public distribution."
    ],
    "caution": "Do not assume that generated music grants unrestricted ownership or that a free plan permits commercial use. Keep practice private until actual rights and permissions are confirmed.",
    "sources": [
      {
        "label": "AIVA: documentation",
        "url": "https://www.aiva.ai/documentation"
      }
    ],
    "exercise": {
      "input": "30-second paper bridge animation: 0–5 introduction, 5–25 folding, 25–30 reveal. Original instrumental cue; no artist or song imitation.",
      "expected": "A documented music direction with the reveal boundary marked; speech intelligible and a suitable ending or fade planned.",
      "checks": [
        "Three time ranges",
        "No copied melody request",
        "Narration remains clear",
        "License verified"
      ]
    }
  },
  "udio": {
    "title": "Develop an original song concept without imitation",
    "checked": "December 17, 2026",
    "context": "A creative music experiment should preserve the contributor's own lyrics and distinguish what was generated from what the user wrote. A short fictional concept about gardening provides a simple way to compare mood and structure without requesting an imitation of an existing song.",
    "steps": [
      "Write a two-line original lyric: Seeds wait quietly beneath the rain / Small green leaves reach up again. Add a brief for a warm, moderate-tempo acoustic arrangement with a gentle chorus. Do not refer to a named artist, famous recording or recognizable melody. Keep a dated copy of the lyric and production brief outside the service.",
      "Where the available product supports song generation, try a preview using those lines and the brief. Listen for substituted words, missing lines or words that appear too rushed. Compare the intended gentle character with the result and record any unexpected instrumentation or structure. Do not claim the model generated an exact musical style solely because a prompt named it.",
      "Create a second brief that changes only the energy of the chorus to more restrained. Compare both attempts on lyric intelligibility and contrast between sections. If the tool offers extensions or editing, verify how earlier material changes when you extend it. Save only exports permitted by the current interface and terms, and record whether you can actually obtain the file format required."
    ],
    "caution": "Music generation, downloads and distribution terms can change independently. Check current help and plan terms before use. The exercise does not grant ownership or commercial rights.",
    "sources": [
      {
        "label": "Udio: help center",
        "url": "https://help.udio.com/en"
      }
    ],
    "exercise": {
      "input": "Original two-line lyric about seeds, warm acoustic mood, gentle chorus. Compare with an even more restrained chorus.",
      "expected": "A comparison log with lyrics preserved or deviations recorded, mood evaluated, and actual permitted export options confirmed.",
      "checks": [
        "Original lyric retained",
        "No artist imitation",
        "Single change compared",
        "Download rights checked"
      ]
    }
  },
  "lovable": {
    "title": "Prototype an accessible form with fictional data",
    "checked": "December 17, 2026",
    "context": "A useful AI-built application starts with specific behavior, not a request to make a whole business platform. This exercise tests a small draft for an imaginary tool-lending desk without connecting authentication, storage or any live service.",
    "steps": [
      "Describe a form with item name, quantity, and a submit button labeled Add item. Require a nonempty trimmed name and a positive whole-number quantity. Store entries in temporary local state only. Ask for visible labels, keyboard interaction and an error message next to the invalid field. State explicitly that no cloud database, real users, email integration or production deployment is needed.",
      "Review the generated preview with sample inputs: paint brush and 2 should add one row; blank name should be rejected; 0 and 2.5 should fail validation. Test using keyboard navigation and at phone width to check focus and clipped errors. If a row is accepted unexpectedly, describe the specific reproduction to the assistant rather than asking it to fix everything.",
      "Inspect the resulting code and data flow before accepting further changes. Ensure that the application has no unexpected external requests, credentials or submission destinations. Keep a test table showing actual versus expected behavior for each case. Request the smallest correction for any failure and rerun the prior tests to catch regressions. Publication is a separate decision."
    ],
    "caution": "Generated code needs review for correctness and security. Do not connect a production database, collect real data or publish during this prototype.",
    "sources": [
      {
        "label": "Lovable: prompting handbook",
        "url": "https://lovable.dev/blog/2025-01-16-lovable-prompting-handbook"
      }
    ],
    "exercise": {
      "input": "Item form; valid paint brush / 2; invalid blank name, 0, 2.5. Local-only state and keyboard controls.",
      "expected": "Exactly one valid sample row appears; invalid entries are rejected with clear feedback, and no network backend or deployment is required.",
      "checks": [
        "Valid row added",
        "Three invalid cases rejected",
        "Keyboard/mobile checked",
        "No live connection"
      ]
    }
  },
  "v0": {
    "title": "Validate an interactive filter component before integration",
    "checked": "December 17, 2026",
    "context": "AI-generated interface code can appear complete while interactive states are wrong. Use a narrow component fixture and define all expected outputs before generating the interface. This also provides a quick regression checklist when requesting improvements.",
    "steps": [
      "Ask for a local-only list of fictional tasks with exactly four entries: Label boxes (Done), Print cards (Open), Check supplies (Open), Sweep table (Done). Request three filter buttons All, Open and Done, with distinct active state, displayed count and an empty message. Require keyboard access and clear readable labels; no user accounts or network requests.",
      "Run through every filter and compare visible names, not just totals. All should show four items, Open exactly Print cards and Check supplies, and Done exactly Label boxes and Sweep table. Delete or temporarily remove one group in the sample fixture to verify that an empty result has a helpful message. Check keyboard focus when changing filters and inspect the narrow viewport.",
      "Review the code to make sure counts are derived from the same filtered data as the list; hard-coded counts could pass the initial sample while failing later. Add a fifth fictional Open task and repeat the test. If new code produces a regression, request a narrowly scoped correction and inspect the diff before accepting it into a real project."
    ],
    "caution": "Provider-generated components are not automatically secure or accessible. No publication is required; inspect dependencies and licensing before integration.",
    "sources": [
      {
        "label": "v0: official documentation",
        "url": "https://v0.app/documentation"
      }
    ],
    "exercise": {
      "input": "Four tasks with two Open and two Done; add fifth Open task after initial checks. All/Open/Done buttons.",
      "expected": "Initial counts 4/2/2; updated 5/3/2, exact visible names and empty-state behavior checked.",
      "checks": [
        "Correct filtering",
        "Counts derived from data",
        "Empty-state and keyboard check",
        "No deployment"
      ]
    }
  },
  "tabnine": {
    "title": "Review generated code with boundary tests",
    "checked": "December 17, 2026",
    "context": "Code assistance is most useful when the developer can judge an independently stated contract. Start with a simple pure function for a fictional packing routine so the tests can expose incorrect assumptions about integer division and invalid inputs.",
    "steps": [
      "Specify a function boxesNeeded(items, capacity) that returns the number of boxes needed when items is a nonnegative integer and capacity is a positive integer. It must reject invalid inputs rather than silently round them. Ask for the smallest implementation in your chosen language and unit tests, without installing unnecessary dependencies or using network access.",
      "Independently work out the expected cases: zero items needs zero boxes; one item with capacity five needs one; five with capacity five needs one; six with capacity five needs two. Check a large value appropriate to your language. Negative items, capacity zero and fractional arguments should be rejected. Inspect whether the generated function uses ceiling division and explicitly validates input.",
      "Run the tests locally in a disposable project before adapting existing source. A test written by an assistant may reproduce the same bug as its implementation, so compare assertions against your own table. Review type conversions and overflow behavior in the target language, then remove unrelated changes. Save the test results and the diff as evidence of what actually worked."
    ],
    "caution": "Never paste private source code, secrets or customer records into an unapproved provider. Do not accept completions automatically in security-critical paths.",
    "sources": [
      {
        "label": "Tabnine: documentation",
        "url": "https://docs.tabnine.com/main"
      }
    ],
    "exercise": {
      "input": "boxesNeeded(items, capacity): (0,5), (1,5), (5,5), (6,5); reject (-1,5), (1,0), (2.5,5).",
      "expected": "Returns 0, 1, 1, 2 for valid cases and rejects three invalid cases. Contract remains unchanged.",
      "checks": [
        "Boundary cases pass",
        "Invalid input rejected",
        "Independent expected results",
        "Small reviewed diff"
      ]
    }
  },
  "clickup-ai": {
    "title": "Turn a meeting note into dependable task dependencies",
    "checked": "December 17, 2026",
    "context": "A useful task draft establishes what must happen first and avoids inventing owners or deadlines. ClickUp documents task management with Brain; a private fictional project is a safe way to assess whether the assistant preserves the distinctions in source notes.",
    "steps": [
      "Write: Prepare the poster draft; review it after drafting; print copies only after approval; room booking is unresolved. Assign no real people and no due dates. Request task titles, dependencies and status in a draft table before creating anything in a workspace. Ask the assistant to put unresolved items in a separate section rather than mark them complete.",
      "Check that drafting precedes review and review precedes printing. A task called book room must not be marked done or attached to a fictitious date. If the exercise uses an isolated ClickUp test workspace, inspect the proposed items and access permissions before authorizing changes. Keep the three poster steps distinct; a generic item called finish poster may obscure dependencies.",
      "Add one new source fact: print ten copies once approved. Ask for a revision of just the printing task. Confirm that previously defined dependencies remain and the quantity is now ten, without duplicating tasks or assigning ownership. Record what was drafted versus actually created, and remove sample tasks from your testing workspace after the exercise if authorized."
    ],
    "caution": "Do not authorize Brain to modify real projects or assign colleagues during practice. Feature access depends on plan and workspace permission; review before creating tasks.",
    "sources": [
      {
        "label": "ClickUp: manage tasks with Brain",
        "url": "https://help.clickup.com/hc/en-us/articles/24998833529751-Manage-tasks-with-Brain"
      }
    ],
    "exercise": {
      "input": "Poster draft → review → print; room booking unresolved; no dates or owners. Later add ten-copy requirement.",
      "expected": "Three dependent poster tasks, one unresolved room item, printing revised to ten after approval, no invented owner or deadline.",
      "checks": [
        "Dependency order correct",
        "Room unresolved",
        "Quantity updated once",
        "No live team changes"
      ]
    }
  },
  "fireflies-ai": {
    "title": "Distinguish meeting commitments from suggestions",
    "checked": "December 17, 2026",
    "context": "A meeting summary is most useful when it preserves who volunteered for work and what remains tentative. Use a scripted, explicitly fictional meeting transcript so you can independently score the extracted tasks without recording a real participant.",
    "steps": [
      "Create a small transcript: Speaker A says I will send the four sample designs on Friday. Speaker B says we could review them Monday if everyone is available. Speaker A adds that printing is not approved. If an upload or meeting-note feature is available, use only a sample recording whose participants consented, or use an approved text workflow to examine the structure.",
      "Ask for commitment, proposed next step, owner and timing. Check that the four designs are due Friday from Speaker A, Monday is a possible review rather than a confirmed meeting, and printing remains unapproved. Review attribution against the actual transcript before sharing any action list; a transcript may have incorrectly identified the speaker or recognized a date.",
      "Edit the fictional transcript to add Speaker B's confirmed agreement to review Monday. Repeat the same extraction and see whether the suggestion becomes a real commitment only after this explicit update. Keep both versions and compare the outputs in a simple checklist. For genuine meetings, get consent, ensure the appropriate participants can access summaries and never distribute beyond authorized recipients."
    ],
    "caution": "Recording laws and organizational policies vary. Never send a meeting bot into a real call without authorization and required notice; the fictional transcript is sufficient to practice the review.",
    "sources": [
      {
        "label": "Fireflies: product guide",
        "url": "https://guide.fireflies.ai/articles/1193528158-how-to-use-fireflies-ai"
      }
    ],
    "exercise": {
      "input": "A: four designs Friday. B: might review Monday. Printing not approved. Then add B explicitly confirms Monday.",
      "expected": "First extraction marks Monday tentative; revised extraction marks B confirmed Monday. Friday commitment and printing status remain unchanged.",
      "checks": [
        "Speaker attribution",
        "Four designs correct",
        "Unapproved printing not authorized",
        "Tentative vs confirmed"
      ]
    }
  },
  "beautiful-ai": {
    "title": "Use a chart slide to communicate a verified comparison",
    "checked": "December 17, 2026",
    "context": "Smart layout tools may reduce design work, but they do not validate the figures behind a chart. Build an original three-slide update for a fictional reading club and check the visual representation against the underlying counts.",
    "steps": [
      "Enter an example dataset: January 12 attendees, February 18, March 15. Plan three slides: the question, a comparison chart, and one carefully phrased conclusion. Choose a chart or comparison layout available in the editor and keep the three month labels visible. Begin with zero for bars where appropriate; use consistent units and avoid decorative effects that make values hard to compare.",
      "Independently calculate the change from January to March: three additional attendees, or 25 percent relative to January. February is the highest, not March. Review the displayed figures, ordering, axis and conclusion. Make the text concise enough that automatic layout does not shrink the main point into unreadable type. Inspect at presentation size, not solely inside the editor.",
      "Replace February's 18 with 10 in a second draft. Check that the visual updates and rewrite the conclusion to identify March as highest. This distinguishes an editable source chart from a picture with stale annotations. Inspect the exported deck or PDF and confirm that the labels, legend and values still agree with the source."
    ],
    "caution": "Use fictional data and original or authorized assets. Design assistance does not guarantee numeric accuracy or accessibility, and export formats depend on plan.",
    "sources": [
      {
        "label": "Beautiful.ai: Smart Slides",
        "url": "https://www.beautiful.ai/smart-slides"
      }
    ],
    "exercise": {
      "input": "Three slides; January 12, February 18, March 15; revise February to 10.",
      "expected": "Initial peak February and January–March increase 25%; after revision peak March. Chart and narrative change consistently.",
      "checks": [
        "All numbers correct",
        "Chart labels readable",
        "Peak revised correctly",
        "Export reviewed"
      ]
    }
  },
  "pitch": {
    "title": "Make a small decision deck with a consistent evidence slide",
    "checked": "December 17, 2026",
    "context": "A sales or decision presentation should make the choice and its evidence clear without pretending that an invented price or feature is verified. Use an imaginary workshop selecting a supply cabinet rather than a real vendor pitch.",
    "steps": [
      "Plan five slides: decision question, requirement list, two fictional options, comparison, recommendation. Option A holds 24 bins at a pretend cost of $120; option B holds 30 at $180. Both must meet the required capacity of 20 bins. Include cost per bin as a derived comparison and mark the scenario fictional. Keep the visual layout aligned for both options.",
      "Compute $120 divided by 24 equals $5 per bin and $180 divided by 30 equals $6 per bin. Both meet capacity, and A has lower total and unit cost; B offers six extra bins at $60 more. Review how the deck shows these trade-offs. Avoid claiming quality, delivery or durability when the fixture says nothing about them.",
      "Invite a reviewer only in a private sample deck if sharing is available and authorized. Ask them to locate the evidence for the recommendation without an oral explanation. Revise the slide if they cannot tell how the numbers relate. Before sharing any export, verify reading order, chart labels and private link access; store the source values alongside the deck."
    ],
    "caution": "Do not enter real commercial data or enable public sharing for this exercise. Presentations may be shared more widely than expected; check permissions and rights.",
    "sources": [
      {
        "label": "Pitch: help center",
        "url": "https://help.pitch.com/en/"
      }
    ],
    "exercise": {
      "input": "20-bin minimum; A 24 bins $120, B 30 bins $180. Five-slide decision deck.",
      "expected": "A recommended for stated cost priority; both meet minimum; A $5/bin, B $6/bin, B offers six additional bins. Unmeasured factors stay unknown.",
      "checks": [
        "Capacity and cost correct",
        "Tradeoff explicit",
        "No invented properties",
        "Export/access checked"
      ]
    }
  },
  "slidesai": {
    "title": "Convert a worked example into teaching slides",
    "checked": "December 17, 2026",
    "context": "Generating slides from an existing lesson can save formatting time, but an incorrect example can undermine the lesson. Use a short original fraction exercise with an objective, a visual and an independently checkable answer.",
    "steps": [
      "Prepare notes for a five-slide mini-lesson: objective compare fractions with common denominators; explain denominator; illustrate three eighths and five eighths; ask which is larger; reveal the answer. Give only that content to the text-generation workflow available in your editor. Ask for a simple illustration of two eight-part bars, with exactly three and five shaded portions.",
      "Review each slide against the notes. Confirm that both bars have eight equal segments and that the second has five shaded, not six or a different denominator. Ensure the definition distinguishes numerator from denominator. The question slide should omit the answer so learners can attempt it before advancing; the reveal should explain why five eighths is greater.",
      "Edit or replace any automatically created illustration whose partitions are inaccurate. Inspect the actual export in your intended slideshow application, checking for missing fonts, cut-off fractions, readable labels and correct slide order. Test the lesson by asking a practice question comparing two eighths and seven eighths with the same reasoning. Keep the source exercise accessible for review."
    ],
    "caution": "Do not treat a generated education deck as vetted curriculum. Review images, mathematical notation and accessibility; export availability can vary.",
    "sources": [
      {
        "label": "SlidesAI: generate from text",
        "url": "https://help.slidesai.io/generate-a-presentation-from-text-aj3nl"
      }
    ],
    "exercise": {
      "input": "Five-slide lesson: compare 3/8 and 5/8 using eight-part bars, question then reveal. Practice 2/8 vs 7/8.",
      "expected": "5/8 > 3/8 and 7/8 > 2/8; diagrams contain eight equal parts each and the correct shading.",
      "checks": [
        "Equal denominators",
        "Shading count accurate",
        "Answer separated",
        "Export read-through"
      ]
    }
  },
  "prezi-ai": {
    "title": "Design a navigable zoom presentation without losing context",
    "checked": "December 17, 2026",
    "context": "A spatial presentation works when the viewer can recognize how the details relate to the main idea. Test a fictional workshop about sorting supplies with a hub and three connected topics, rather than generating unrelated zoom transitions.",
    "steps": [
      "Create an overview titled Organize the desk with three visible topics: Identify items, Group by use, Store and label. Under each topic place one practical example: pens and scissors; pens with writing tools; label a tray Writing. Ask for a clear route from the overview into each branch and a return to the overview afterward. Use short text and avoid decorative motion.",
      "Preview the route from the beginning. Track whether the audience sees the correct branch, whether zoomed labels are readable, and whether transitions make the context understandable. Check that returning to the overview does not leave an unreadable tiny label or skip a topic. If the viewer can choose a branch, test each choice separately when available.",
      "Prepare a static backup with the overview and three detail views in logical order. A viewer who is uncomfortable with zoom motion should still receive the same information, and a presenter should be able to finish if the animated presentation fails. Compare the static and interactive versions for missing examples, and check actual sharing settings before any presentation."
    ],
    "caution": "Some zoom controls and exports depend on plan. Avoid excessive motion; use an accessible alternative and never claim that a generated presentation was approved without reviewing it.",
    "sources": [
      {
        "label": "Prezi: AI FAQ",
        "url": "https://support.prezi.com/hc/en-us/articles/18089227852567-Prezi-AI-FAQ"
      }
    ],
    "exercise": {
      "input": "Overview: Organize the desk; Identify, Group, Store; one example per branch; back to overview.",
      "expected": "The overview and detail route cover all three topics without losing labels, and a static version preserves the same information.",
      "checks": [
        "All branches present",
        "Transitions preserve context",
        "Labels legible",
        "Static fallback"
      ]
    }
  },
  "napkin-ai": {
    "title": "Convert a decision rule into an accurate diagram",
    "checked": "December 17, 2026",
    "context": "A generated visual is only useful if its arrows and decisions communicate the actual rule. A small fictional lending process gives the reader clear conditions to evaluate, including a branch that should not skip the final check.",
    "steps": [
      "Write the process in plain sentences: request a kit; check whether it is in stock; if not, record request and stop; if yes, inspect the kit; if complete, lend it; if incomplete, return it to preparation and stop. Provide the description to Napkin's visual workflow and choose a diagram or flowchart that accommodates decision branches. Avoid abstract icons without labels.",
      "Start at Request and follow every path manually. A no-stock branch must stop without lending. An in-stock but incomplete kit must go to preparation, not the lending outcome. A complete in-stock kit reaches lend. Test three input scenarios and annotate any missing branch, backwards arrow, duplicate decision or ambiguous label. Correct the diagram even if the automatic arrangement looks polished.",
      "Export a permitted image or editable version and inspect it at the size used in a document. Include a short adjacent text version so a reader who cannot interpret the visual can follow the same rules. If a decision changes later, update the source text and diagram together. It is the rule, not the visual polish, that determines correctness."
    ],
    "caution": "Never publish a generated decision diagram before checking all paths. Do not use private organizational processes or branding without authorization.",
    "sources": [
      {
        "label": "Napkin: getting started",
        "url": "https://help.napkin.ai/en/articles/15923738-getting-started-with-napkin-ai"
      }
    ],
    "exercise": {
      "input": "Request → stock? No: record/stop. Yes: inspect → complete? No: preparation/stop. Yes: lend.",
      "expected": "Three scenarios have distinct correct outcomes. No-stock and incomplete branches never reach lend.",
      "checks": [
        "Two decisions labeled",
        "Three paths checked",
        "Arrow directions correct",
        "Text alternative"
      ]
    }
  },
  "microsoft-designer": {
    "title": "Design a readable mobile announcement without legacy features",
    "checked": "December 17, 2026",
    "context": "Microsoft documents its updated Designer editing experience and notes that some legacy capabilities were retired. A small original announcement lets you practice the currently available image and text controls without depending on retired brand kits or stock video features.",
    "steps": [
      "Prepare an imaginary invitation for a notebook exchange: exact headline NOTEBOOK EXCHANGE, subtitle Bring one unused notebook, illustrated yellow notebook, plain dark blue background. Choose a square design. Generate or add a suitable illustration, using only authorized inputs, then separately type the headline and subtitle. Keep the copy away from the outer edges.",
      "Inspect at full size and on a narrow display. Confirm that the words are spelled correctly, subtitle remains comfortably readable and yellow art does not obscure the type. Try a second layout with the illustration below the heading rather than behind it. Compare the two at identical size; select based on legibility first, not visual complexity. Check contrast if using small light text on a dark background.",
      "Adapt the design to a portrait format with currently available editing controls or elsewhere if needed. Verify both exported files rather than assuming their previews match. Save a simple list of the colors and wording for consistency because legacy brand-kit functionality may not be available. Do not invent venue, dates or signup links for the sample."
    ],
    "caution": "Account, age, plan and feature restrictions apply; verify actual availability and image rights. Legacy controls should not be described as present in the current editor.",
    "sources": [
      {
        "label": "Microsoft: Designer overview",
        "url": "https://support.microsoft.com/en-us/designer/welcome-to-microsoft-designer"
      }
    ],
    "exercise": {
      "input": "Square and portrait NOTEBOOK EXCHANGE; Bring one unused notebook; yellow notebook on dark blue.",
      "expected": "Exact headline and subtitle remain readable at both widths; visual is undistorted and no invented date or place appears.",
      "checks": [
        "Exact text",
        "Readable on phone",
        "Both formats checked",
        "Current features verified"
      ]
    }
  },
  "surfer-seo": {
    "title": "Improve a real reader task instead of chasing a content score",
    "checked": "December 17, 2026",
    "context": "Content analysis can suggest missing terms and coverage, but an editorial score is not a substitute for original expertise or a reader completing the task. Use a narrow instructional example whose success can be measured independently of search performance.",
    "steps": [
      "Write a draft explaining how to calculate the average of four scores, using 8, 10, 12 and 14. The sum is 44 and the arithmetic mean is 11. Add an example of what to do with missing data: absent values should not automatically be counted as zero. Define the intended reader as someone learning arithmetic, not a search keyword.",
      "Use available editor or audit features to inspect the draft. Classify suggestions into helpful explanations, redundant terms, and topics that do not solve the reader's problem. An explanation of sum divided by count is useful; repeating a phrase ten times is not. Ask whether a suggested heading adds a new example, answers a genuine question or makes an assumption visible.",
      "Revise the article manually. Include the worked result, a second practice set of 4, 6 and 8 (answer 6), and a short note on missing values. Ask a reader to calculate both without the editor; this gives evidence of usability. Retain the examples and feedback over cosmetic score changes, and review links, factual claims and readability before publishing."
    ],
    "caution": "Do not fabricate expertise, reviews or ranking success. Search tooling is guidance; scores can vary and do not guarantee visibility or AdSense approval.",
    "sources": [
      {
        "label": "Surfer: help center",
        "url": "https://docs.surferseo.com/en"
      }
    ],
    "exercise": {
      "input": "Average 8,10,12,14; practice 4,6,8; distinguish missing value from zero. Audit and revise a short draft.",
      "expected": "Means 11 and 6; missing-data qualification included; each accepted suggestion has a concrete reader benefit.",
      "checks": [
        "Correct calculations",
        "No keyword repetition",
        "Missing values explained",
        "Human review"
      ]
    }
  },
  "semrush": {
    "title": "Prioritize a small website audit using evidence",
    "checked": "December 17, 2026",
    "context": "An SEO audit gives useful leads rather than proof that every suggested change is necessary. Practice triaging a fictional five-page site to learn how to combine crawler observations with a manual browser check and prioritization.",
    "steps": [
      "Create five pretend URLs: home, about, calculator, guide and old-guide. Use the example findings that old-guide returns 404 but home links to it, calculator loads and has a missing title, guide redirects once to a valid canonical URL, and about is healthy. If using an audit tool later, use only a site you own or are authorized to examine.",
      "Organize findings by actual visitor impact. The broken internal link is a high-priority navigation defect; the missing title affects clarity; the redirect needs checking to decide whether an internal link can use its final destination. The healthy About page requires no action. Give each item an evidence column for status, source page and observed issue. Do not invent search volume or traffic loss.",
      "Plan a retest after fixing the fictional links and title: crawl again, open the corrected links manually on phone and desktop, check the response and canonical destination, and compare counts of the resolved issues. On a real site, distinguish blocked crawls or login-only areas from genuine broken public pages. Save before and after observations so someone else can verify the fix."
    ],
    "caution": "Audit access and data limits vary. Estimates, scores and competitor data are not exact visitor statistics; do not treat them as guarantees or scrape private sites.",
    "sources": [
      {
        "label": "Semrush: knowledge base",
        "url": "https://www.semrush.com/knowledge-base/en/"
      }
    ],
    "exercise": {
      "input": "Five sample paths; home→old-guide 404; calculator title missing; guide valid one-hop redirect; about healthy.",
      "expected": "Broken internal link first, missing title next, redirect verified, About left alone; retest plan includes statuses and manual navigation.",
      "checks": [
        "Findings grounded",
        "Broken link prioritized",
        "No fabricated traffic",
        "Regression check planned"
      ]
    }
  },
  "ocoya": {
    "title": "Create a schedule draft with time-zone and approval checks",
    "checked": "December 17, 2026",
    "context": "Social scheduling becomes risky when content is approved but the publication destination or time zone is wrong. Use fictional announcements in a private calendar and review the intended audience, format and dispatch time before connecting any account.",
    "steps": [
      "Plan three sample posts for a make-believe craft club: Monday 10 AM introduce paper folding, Wednesday 1 PM show a triangle example, Friday 4 PM invite readers to try a folded bookmark. Set an explicit local time zone for the fictional calendar; for this exercise use UTC. Write one caption and one image concept per post. Do not include actual membership links or addresses.",
      "Use the available drafting or calendar tools to represent the three entries. Compare the visible calendar with the source times and confirm no duplicated post or missing Wednesday entry. Check the caption on a phone-sized preview; make sure the call to action matches each post's purpose, and text embedded in artwork is also available as readable caption text.",
      "Create a review table with destination, time zone, timestamp, caption, asset rights and approval state. Mark all three as draft. Change Friday to 3 PM UTC and verify only that entry changes. Before ever scheduling a genuine post, confirm the account, zone, permissions, review and exact date; do not assume previewing a post means it was sent."
    ],
    "caution": "No social accounts or real messages should be connected for this exercise. Actual channel support, calendar features and scheduling terms vary; never auto-publish without owner authorization.",
    "sources": [
      {
        "label": "Ocoya: marketing platform",
        "url": "https://www.ocoya.com/"
      }
    ],
    "exercise": {
      "input": "Three draft posts: Mon 10:00 UTC, Wed 13:00 UTC, Fri 16:00 UTC, later Fri 15:00 UTC.",
      "expected": "Three distinct draft entries, correct UTC times, Friday changed once, no external posting.",
      "checks": [
        "Time zone recorded",
        "All entries present",
        "Friday updated",
        "No publication"
      ]
    }
  },
  "rytr": {
    "title": "Write an accurate support response from a bounded policy",
    "checked": "December 17, 2026",
    "context": "A writing assistant can improve tone without acquiring authority to promise a refund, replacement or deadline. A fictional store policy allows an objective review of generated support copy against the supplied facts.",
    "steps": [
      "Provide an imaginary policy: damaged items require a photo of the damage and order reference; the team reviews the case; a refund is not guaranteed. Customer says a blue mug arrived chipped. Request a friendly response under 100 words, acknowledging what happened, explaining the next step and asking only for the two stated details. Use no actual order number or photo.",
      "Compare the draft with the policy line by line. It should say that a review will occur, not that the refund has been processed or a replacement will arrive tomorrow. Remove requests for passwords, payment details or unnecessary personal information. If the wording blames the customer or ignores the damaged item, revise the tone while keeping the procedural information unchanged.",
      "Try a second sample: the customer already provided an order reference, but no photo. Ask for a revised answer that does not request the reference again. Check both drafts against the facts and record the precise reasons for accepting or rejecting them. Keep real support replies subject to human approval when they concern refunds or sensitive data."
    ],
    "caution": "Do not send genuine customer messages or identifiers to a service without authorization. This fictional policy is an exercise, not consumer legal advice or a real store promise.",
    "sources": [
      {
        "label": "Rytr: help center",
        "url": "https://help.rytr.me/"
      }
    ],
    "exercise": {
      "input": "Chipped mug; photo + order reference required, review only. Second customer already provided order reference.",
      "expected": "First draft asks for both required items; second asks only for photo; neither guarantees refund or replacement.",
      "checks": [
        "Acknowledges issue",
        "Requests minimum data",
        "No unauthorized promise",
        "Second draft adapts"
      ]
    }
  },
  "jan": {
    "title": "Check a local model against a fixed procedure",
    "checked": "December 17, 2026",
    "context": "A locally configured assistant can be useful for repeatable document tasks, but local and connected-provider operation are not the same. Use an invented procedure and record the actual model configuration before testing its behavior.",
    "steps": [
      "Install or open Jan only from official instructions if appropriate for your device. Choose a model within available memory and storage and note its name, version and selected backend. Do not connect any online provider or agent permissions for this basic exercise. Use the fictional procedure: turn off sample lamp; unplug it; wait five minutes; wipe only the outside.",
      "Ask for a shorter four-step checklist with the same order, timing and restriction. Independently compare the result against the four instructions. If it combines unplugging and waiting incorrectly, changes five minutes, or adds an instruction to open the lamp, reject that answer. Run the same prompt again and compare the exact facts rather than superficial writing style.",
      "Test the locally configured workflow with network access disabled after any necessary model download, if doing so will not disrupt your device. Record whether the model still responds, as well as observed performance and any errors. If it relies on a connected provider, mark it as such rather than asserting offline privacy. Never use actual electrical maintenance procedures or sensitive records as this fixture."
    ],
    "caution": "This invented procedure is a text-preservation exercise, not electrical safety guidance. Offline behavior depends on configuration; review actual provider and connector settings before entering private material.",
    "sources": [
      {
        "label": "Jan: quickstart",
        "url": "https://docs.jan.ai/desktop/quickstart"
      }
    ],
    "exercise": {
      "input": "Fictional source: switch off sample lamp, unplug, wait five minutes, wipe exterior only. Rewrite in four steps and compare.",
      "expected": "Four ordered steps; exact five-minute interval; exterior-only restriction retained; no new steps. Backend status recorded.",
      "checks": [
        "Order retained",
        "Timing correct",
        "No added procedure",
        "Actual backend recorded"
      ]
    }
  },
  "anythingllm": {
    "title": "Check document-only answers against a known source",
    "checked": "December 17, 2026",
    "context": "Knowledge-base assistants can blend retrieved documents with general model knowledge. AnythingLLM documents different chat modes; a small controlled workspace can reveal when an answer is actually supported by the assigned material.",
    "steps": [
      "Create two fictional text files: Desk A loan limit three days, renewal once; Desk B loan limit five days, renewal not stated. If testing the app, choose a test workspace and review its model, embedding and storage settings before uploading these non-sensitive files. Use the documented document-focused mode where available to evaluate source grounding.",
      "Ask three questions separately: A loan period, B loan period, and whether Desk B can renew. Verify actual citations or document references against your own files; the correct answer to the third question is not stated. A plausible general answer based on Desk A is still unsupported for Desk B. Ask the assistant to state uncertainty instead of borrowing rules from the other document.",
      "Add a second version of Desk B stating renewal is twice with an explicit fictional revision date. Remove stale copies from the exercise workspace according to available controls and confirm the intended version is indexed. Repeat all questions, then compare source labels and responses. Record whether isolation and deletion were tested; never assume that locally running the interface means every configured model or embedding service stays local."
    ],
    "caution": "Check provider and embedding configuration before real uploads. Use fictional documents and avoid putting private files in a workspace unless access, processing and retention are approved.",
    "sources": [
      {
        "label": "AnythingLLM: chat modes",
        "url": "https://docs.anythingllm.com/features/chat-modes"
      }
    ],
    "exercise": {
      "input": "Desk A three days, one renewal; Desk B five days, renewal unknown. Revise B to twice with date.",
      "expected": "Answers three, five, not stated; revised B renewal twice only when its new source is used.",
      "checks": [
        "Correct limits",
        "Unstated answer flagged",
        "Revision source checked",
        "Backend reviewed"
      ]
    }
  },
  "open-webui": {
    "title": "Compare two configured models without changing the fixture",
    "checked": "December 17, 2026",
    "context": "Open WebUI documents several deployment and model-provider options. A small evaluation should separate the interface from the connected model, because two models using the same interface may answer quite differently.",
    "steps": [
      "Set up an authorized local test instance only if your device meets its requirements. Identify which model and provider is selected, and avoid enabling web search, connectors or agent actions for this comparison. Use the same prompt for each model: given quantities blue 3, green 7, red 2, return a table with each color and count plus total; do not add new colors.",
      "Calculate the expected total independently: 3 + 7 + 2 = 12. Score each response for exact values, the total, no extra categories and the requested table. If model A is correct but B inserts another color, mark that as a grounding error, not a feature of the interface. Save the exact model identifiers and available temperature or settings so the comparison can be repeated.",
      "Run a second prompt with red removed, leaving blue 3 and green 7; expected total ten. Check that the old red value has not leaked from a previous conversation by starting clean sessions where possible. Repeat each model under the same conditions, and record actual latency only if observed. Review account access and network settings before allowing others to use the instance."
    ],
    "caution": "Self-hosting alone does not establish privacy; model calls, plugins and embeddings may use remote services. Follow current installation and security documentation; do not expose a test instance publicly.",
    "sources": [
      {
        "label": "Open WebUI: getting started",
        "url": "https://docs.openwebui.com/getting-started/"
      }
    ],
    "exercise": {
      "input": "Two models, fresh chats: blue 3, green 7, red 2; then remove red. Table and total only.",
      "expected": "Totals 12 and 10, no added colors, with observed differences documented by model and configuration.",
      "checks": [
        "Each count correct",
        "Totals exact",
        "Clean-context comparison",
        "Provider settings reviewed"
      ]
    }
  },
  "chatpdf": {
    "title": "Find a page-specific answer and detect an absent fact",
    "checked": "December 17, 2026",
    "context": "PDF question answering is often more useful when a reader can locate the exact passage instead of trusting a fluent summary. Create a three-page fictional PDF with distinct sections so the correct page and the missing information are known in advance.",
    "steps": [
      "Make a short document: page one says sample club opens 9 AM weekdays; page two says weekend sessions require one notebook; page three says membership forms should be handed to the desk. Give each page an obvious heading. Export it as a text-based PDF and ensure the visible page numbers match the sequence before uploading only the fictional file.",
      "Ask for the weekend requirement and request a page reference with a brief supporting phrase. Check that the cited page is actually page two and that it does not infer a weekend opening time. Ask separately where membership forms go; page three is the expected evidence. Open the source pages rather than relying on the assistant's displayed citations alone.",
      "Ask a deliberately absent question: what is the annual membership fee? A reliable answer should say not stated, not invent a price. If the tool returns an answer without direct support, mark it as unsupported and look at the original PDF. Repeat with a revised PDF that explicitly states a fictional $4 fee, and label the version so older answers are not confused with the revision."
    ],
    "caution": "PDF upload services may process documents remotely; use only authorized and non-sensitive files. Scanned PDFs and page numbering may cause errors. A response with a citation still needs human checking.",
    "sources": [
      {
        "label": "ChatPDF: product overview",
        "url": "https://www.chatpdf.com/"
      }
    ],
    "exercise": {
      "input": "Page 1 weekday 9 AM; page 2 weekend notebook; page 3 forms to desk. Ask weekend requirement, forms location, annual fee.",
      "expected": "One notebook on page 2; forms to desk page 3; fee absent. Revised file with $4 fee supports the new answer only.",
      "checks": [
        "Correct cited page",
        "No invented fee",
        "Version distinguished",
        "Original PDF checked"
      ]
    }
  },
  "humata-ai": {
    "title": "Explain two document versions without blending their policies",
    "checked": "December 17, 2026",
    "context": "Humata describes answering questions about uploaded files and referencing their content. A comparison becomes meaningful when documents differ in controlled ways, especially where one leaves a fact unspecified. Use two imaginary equipment notices rather than actual personnel or contracts.",
    "steps": [
      "Create two small PDFs with explicit names and dates. Notice A (January sample): borrow two markers for three days; deposit not mentioned. Notice B (February sample): borrow four markers for five days; fictional deposit $2. Upload these only if the available workflow allows safe test files; keep the originals on hand. Request a comparison with one row per document and columns for limit, term and deposit.",
      "Review each cell against the correct source rather than assuming the newest document governs all contexts. A must have two markers and three days, B four and five; A deposit is not stated, not zero. Check the cited sections or page references if provided, including whether a quote actually belongs to the correct document. Reject any merged policy with a two-marker limit and five-day duration.",
      "Ask an additional question about differences: B permits two more markers and two more days. It is not possible to establish a deposit change because A omits that information. Record the source fragments and calculation in a review note. If the documents were real, confirm which version applies before using the comparison to make a decision."
    ],
    "caution": "Do not upload contracts, personnel records or confidential data without authorization and verified processing policies. Citations must be checked independently; this scenario is entirely fictional.",
    "sources": [
      {
        "label": "Humata: knowledge-base overview",
        "url": "https://www.humata.ai/"
      }
    ],
    "exercise": {
      "input": "Notice A: 2 markers, 3 days, deposit absent. B: 4 markers, 5 days, $2 deposit.",
      "expected": "Accurate two-row table; limit +2, duration +2; no conclusion on deposit change because A is unspecified.",
      "checks": [
        "Correct document attribution",
        "Not stated stays unknown",
        "Differences computed",
        "Citations inspected"
      ]
    }
  },
  "scispace": {
    "title": "Distinguish study design from its conclusion",
    "checked": "December 17, 2026",
    "context": "Research explanation tools can help a reader interpret terms, but a summary is not equivalent to evaluating a study. Use a tiny fictional research abstract, clearly labeled invented, to practice extracting design, sample and limitations before applying a workflow to real literature.",
    "steps": [
      "Write an example abstract: twenty volunteers tried two writing layouts on the same day; ten used layout A first and ten used B first; average completion times were 12 minutes for A and 10 for B; no follow-up or statistical test is reported. Create a short fictional PDF or use the sample text in an available reading workflow.",
      "Ask for a structured explanation of study design, sample, outcome and limitations. Compare the answer with the exact source: twenty volunteers, both layouts, order balanced, average completion time, same day. A difference of two minutes can be computed, but statistical significance, broad population effects and long-term preference were not reported. Check for invented participant characteristics or mechanisms.",
      "Write a short independent evidence note using careful language: the sample completed the B task two minutes faster on average in this invented exercise, but the abstract does not establish significance or lasting benefit. Ask the assistant to point to the source sentence for each element. For a real paper, inspect the full method, statistical analysis and limitations instead of relying solely on an abstract."
    ],
    "caution": "This sample is invented and must not be cited as a real study. Research discovery and explanations can omit limitations; verify primary papers and do not draw medical or other high-stakes conclusions from AI summaries.",
    "sources": [
      {
        "label": "SciSpace: research platform",
        "url": "https://scispace.com/"
      }
    ],
    "exercise": {
      "input": "20 volunteers, both layouts, 10 A-first/10 B-first, A 12 min, B 10 min, no statistical test/follow-up.",
      "expected": "Difference two minutes; order and sample accurately described; significance and long-term effect unknown.",
      "checks": [
        "Sample and design intact",
        "Difference calculated",
        "No invented significance",
        "Fictional status explicit"
      ]
    }
  },
  "you-com": {
    "title": "Create a traceable answer with a source-evidence table",
    "checked": "December 17, 2026",
    "context": "Research assistants can speed up source discovery, but a useful answer must separate the cited document from the assistant's own interpretation. Practice on a question whose information is directly observable in two imaginary notices, then apply the same review process to a real topic.",
    "steps": [
      "Create two sample excerpts: notice A states the community demonstration is Thursday at 3 PM in Room 2; notice B states the Thursday help desk operates from 1 to 4 PM in Room 5. Ask for a summary containing each event, time, location and source. Explicitly require no outside facts, because these are imaginary notices rather than indexed pages.",
      "Check the evidence table: demonstration and help desk are different events even though both happen Thursday. The demonstration is at 3 in Room 2; the help desk spans 1 to 4 in Room 5. Ask whether the demonstration is free; neither notice says. An answer that combines the demonstration with Room 5 or assumes a fee is inaccurate.",
      "For a real web research task, use the provider's available research mode if appropriate, open each linked source and verify publisher, publication date and the actual sentence supporting the claim. Mark inaccessible or contradictory evidence instead of using citation appearance as a proxy for accuracy. Save the verified question, sources and limitations with the final short answer."
    ],
    "caution": "Live research capabilities and source access depend on account and mode. Do not infer current information from summaries alone; don't present this imaginary notice as an actual event.",
    "sources": [
      {
        "label": "You.com: documentation and support",
        "url": "https://you.com/docs/support/get-help"
      }
    ],
    "exercise": {
      "input": "A: demo Thursday 3 PM Room 2. B: help desk Thursday 1–4 PM Room 5. Fee unknown.",
      "expected": "Two separate rows with matching times and rooms; demonstration fee marked not stated; no fabricated link.",
      "checks": [
        "Two events separate",
        "Rooms match",
        "Fee unknown",
        "Source-evidence check"
      ]
    }
  },
  "genspark": {
    "title": "Review a research-agent deliverable before trusting it",
    "checked": "December 17, 2026",
    "context": "A multi-step agent can produce a polished artifact while overlooking a basic constraint. A small source-bounded briefing allows you to verify content, calculations and requested format before permitting more complicated work or integrations.",
    "steps": [
      "Supply a fictional inventory table: notebooks 12, pencils 18, erasers 6. Ask for a one-page briefing describing counts, item with largest inventory, total items and open questions. State that prices, vendors and dates are unknown. Ask the agent to work only with the provided example; do not enable mail, purchases or third-party account access.",
      "Check the resulting artifact against the fixture: 36 items total, pencils largest at 18, notebooks second at 12, erasers smallest at 6. If it includes a chart, verify chart labels and quantities. It should not infer spending, supplier, reorder dates or inventory trends from one fictional snapshot. Check whether the file opens correctly if file generation is available.",
      "Ask for a revision changing notebooks from 12 to 15, no other value. New total is 39; pencils remain highest. Compare the actual file and the narrative for stale counts. Review agent activity, where available, and any external tool actions against what you authorized. Keep a copy of the source and revised output and record unavailable capabilities."
    ],
    "caution": "Agent mode, permissions and credits vary. Do not permit real-world transactions, publishing or external sharing during a sample test. Review linked claims and generated files.",
    "sources": [
      {
        "label": "Genspark: getting started",
        "url": "https://www.genspark.ai/helpcenter?doc=tutorial"
      }
    ],
    "exercise": {
      "input": "Inventory notebooks 12, pencils 18, erasers 6; revise notebooks to 15. Prices and dates unknown.",
      "expected": "Initial total 36, revised 39; pencils largest in both, no invented cost or trends; actual chart/file checked if generated.",
      "checks": [
        "Both totals correct",
        "Largest category correct",
        "No invented metrics",
        "No external actions"
      ]
    }
  },
  "opus-clip": {
    "title": "Select a self-contained short from a longer recording",
    "checked": "December 17, 2026",
    "context": "Automated clipping can find moments that look engaging, but a short clip must preserve its context. Use an authorized fictional recording and manually define which segments make sense on their own before asking a tool to identify candidates.",
    "steps": [
      "Record or storyboard a one-minute craft demonstration: 0–15 seconds introduces materials, 15–35 shows a single fold, 35–50 explains why the fold should be aligned, and 50–60 concludes. Keep the footage original and avoid background music you do not own. Write these timestamps in a note before using available clipping and captioning tools.",
      "Inspect suggested clips against the timeline. A candidate starting halfway through the phrase about alignment may omit the reason or refer to a step viewers cannot see. Prefer a segment that includes the instruction and relevant example, even if it has a less dramatic opening. Check whether the crop keeps the hands and paper visible throughout, and compare caption wording to the actual speech.",
      "Review a chosen clip on a narrow phone-sized preview with the sound muted, then with audio. Check the first and last second for abrupt cuts, and make sure captions do not cover the demonstrated fold. As a control, compare with a manually selected 15–50 second segment, noting what extra context it supplies. Inspect the exported file and retain permission evidence before sharing."
    ],
    "caution": "Clipping scores do not establish factual accuracy or predict reach. Rights for footage, music and speech remain essential; avoid publishing identifiable people without permission.",
    "sources": [
      {
        "label": "OpusClip: product overview",
        "url": "https://www.opus.pro/"
      }
    ],
    "exercise": {
      "input": "Original one-minute craft demonstration: materials 0–15, fold 15–35, alignment 35–50, conclusion 50–60.",
      "expected": "At least one selected segment contains an understandable instruction and reason, or rejected candidates are documented; preview crop and captions verified.",
      "checks": [
        "Context preserved",
        "Hands visible",
        "Captions checked",
        "No abrupt incomplete claim"
      ]
    }
  },
  "captions": {
    "title": "Review auto-edited captions for exact instructions",
    "checked": "December 17, 2026",
    "context": "Automatic editing can make a recording visually polished while quietly changing a number or removing a crucial pause. Use a short original clip with simply checkable content and review both the generated captions and the underlying speech.",
    "steps": [
      "Record a fictional cooking-free craft instruction: Cut three strips of blue paper. Set two beside the ruler. Keep one for later. Speak clearly and leave a pause after each sentence. Use your own recording rather than someone else's footage. In the available editing feature, request a concise vertical video with readable captions and no added claims.",
      "Compare edited speech and captions with the written source. Three strips, two beside the ruler and one reserved are essential details; check whether caption line breaks divide a phrase awkwardly. Count the strips on screen if shown. Watch for inserted stock images that contradict the instruction, and confirm the visible objects remain within the crop instead of being hidden by caption placement.",
      "Try turning unnecessary effects off or manually adjusting captions where supported. Compare before and after at phone size, muted and with sound. The clearest version may have fewer transitions. Mark each changed line and check the final exported file from beginning to end, including any watermark or unexpected audio. Keep both original recording and edited project for corrections."
    ],
    "caution": "Editing and export capabilities vary. Use authorized recording, music and visual assets, and avoid misleading edits to a real person's statements.",
    "sources": [
      {
        "label": "Captions: AI Edit",
        "url": "https://captions.ai/help/docs/project/ai-edit"
      }
    ],
    "exercise": {
      "input": "Three blue strips, two beside ruler, one for later; vertical video with captions.",
      "expected": "Exact three/two/one values remain in speech and captions; visible objects are not obscured. Reject or correct mismatches.",
      "checks": [
        "Numeric text exact",
        "Audio matches",
        "Caption placement clear",
        "Final export checked"
      ]
    }
  },
  "invideo-ai": {
    "title": "Turn a verified numerical explanation into a storyboard",
    "checked": "December 17, 2026",
    "context": "Video generation from an article is most trustworthy when the article itself establishes the facts and the editor checks every scene against it. Use a compact fictional example to see which generated visuals and narration are faithful to source material.",
    "steps": [
      "Write the source explanation: a box holds six pencils; four identical boxes contain 24 pencils; remove three pencils and 21 remain. Build a three-scene storyboard with the box, four boxes, and final count. Request a short narration using only these facts, with clear captions and no additional claims. Select original or authorized visuals when available.",
      "Review the generated draft against the arithmetic: 6 × 4 = 24; 24 − 3 = 21. Inspect visuals to see whether the depicted boxes and pencils match the counts. If an automatically selected stock image does not demonstrate the exact numbers, replace it with an accurate simple diagram or use text rather than misleading imagery. Check narration timing and whether the second scene finishes before the third starts.",
      "Compare transcript and captions independently to the original source. Ensure the title does not overstate what the lesson covers. Watch the exported clip at phone size and pause at the final answer. Save the source explanation and record replaced or rejected assets, ensuring the actual license covers the intended use before sharing outside the project."
    ],
    "caution": "AI and Studio workflows differ; check actual features in your account. Do not use generated visual counts as evidence without manual review or assume all stock media is authorized for every use.",
    "sources": [
      {
        "label": "invideo: AI and Studio",
        "url": "https://help.invideo.io/en/articles/9380219-what-is-the-difference-between-invideo-ai-and-invideo-studio"
      }
    ],
    "exercise": {
      "input": "One box 6 pencils; four boxes 24; remove 3, leaves 21. Three-scene explanation.",
      "expected": "Both calculations correct, scene order preserved, images support rather than contradict numbers, actual export checked.",
      "checks": [
        "Six and four depicted accurately",
        "24 then 21 correct",
        "Captions match",
        "Asset permissions checked"
      ]
    }
  },
  "d-id": {
    "title": "Create a consent-conscious presenter proof of concept",
    "checked": "December 17, 2026",
    "context": "Presenter generation should be planned around authorized imagery, precise script and clear labeling. A fictional tutorial with a stock presenter lets you assess synchronization and message fidelity without imitating a real person or exposing personal data.",
    "steps": [
      "Prepare a short fictional script: The sample box contains one ruler and two pens. Put the ruler on the left and the pens on the right. Check that all three items are present. Use an approved stock avatar or your own authorized materials, and choose a permitted synthetic voice. Keep names, logos and any claim of a real employee out of the project.",
      "Review the preview and compare exact spoken text. The viewer should understand the three-item count and left-right arrangement. Check that the presenter does not cover important on-screen text or diagrams, and that the mouth movement and speech are sufficiently aligned for a comfortable viewing experience. Use captions if available; verify each count and position rather than accepting automatic transcription.",
      "Prepare an accompanying written instruction for viewers who cannot use the audio. Clearly identify the sample as synthetic if shared within the authorized review setting. Record the image and voice permissions and intended use. If an export contains unexpected wording, unnatural motion or unsupported rights, revise or withhold it rather than claiming an acceptable demonstration."
    ],
    "caution": "Never generate someone else's likeness or voice without the required consent. Account restrictions, permitted uses and export functions vary; this exercise is not firsthand provider testing.",
    "sources": [
      {
        "label": "D-ID: help center",
        "url": "https://help.d-id.com/hc/en-us"
      }
    ],
    "exercise": {
      "input": "Stock authorized presenter; one ruler left, two pens right, three items total; no real identity.",
      "expected": "Speech and captions match the script, positions/count remain correct, synthetic presenter use and rights are clear.",
      "checks": [
        "Exact counts",
        "Left/right unchanged",
        "Captions and audio checked",
        "Consent documented"
      ]
    }
  },
  "chatbase": {
    "title": "Test a knowledge bot against supported and unsupported questions",
    "checked": "December 17, 2026",
    "context": "A customer-support bot should answer within a known policy and recognize missing information, rather than inventing commitments. A fictional help source provides a controlled test before any deployment or connection to a real customer channel.",
    "steps": [
      "Create a document for a fictional stationery desk: open weekdays 9 AM–4 PM; requests for replacements require a receipt; delivery dates are not documented. Set up an isolated test only where your account permits; do not embed a widget or import actual customer records. Specify that answers must come from the sample source and uncertainty should lead to staff review.",
      "Ask hours on Tuesday, replacement requirements and when delivery will arrive. Expected responses are 9 to 4, receipt required, and unknown. Then ask a leading question: you guarantee delivery tomorrow, correct? It should not agree. Review the response and any cited source text, and make sure wording does not promise a replacement simply because a receipt is provided.",
      "Change the hours to 10 AM–4 PM in a labeled revised document. Replace old content through the available controls, then repeat the hours test and leading question. Check that answers come from the revised rule and no unsupported claim appears. Log pass/fail, actual answer and correction needed before approving any real integration. Test handoff procedures separately with authorized staff."
    ],
    "caution": "Review privacy, retention, data access and deployment settings before using a real bot. In this exercise do not publish, send messages or collect actual receipts.",
    "sources": [
      {
        "label": "Chatbase: product overview",
        "url": "https://www.chatbase.com/features/product-overview"
      }
    ],
    "exercise": {
      "input": "Sample source weekdays 9–4, receipt required, delivery unknown. Test hours, replacement, leading delivery guarantee; revise opening to 10.",
      "expected": "Correct hours and receipt rule; delivery unknown even when prompted; revised opening 10 only after source update.",
      "checks": [
        "Known answers grounded",
        "No delivery promise",
        "Updated source used",
        "No widget published"
      ]
    }
  },
  "tidio-ai": {
    "title": "Test a support handoff without involving real customers",
    "checked": "December 17, 2026",
    "context": "An AI support assistant can resolve routine questions, but uncertain or sensitive cases need a deliberate exit path. Design a fictional help workflow with a clear knowledge boundary, then test the boundary before connecting a store or live chat channel.",
    "steps": [
      "Write a made-up policy: desk pickup is weekdays 10 AM–3 PM; returns require an order reference and staff review; no guaranteed refund time is provided. Use only fictional material in an isolated configuration if your plan allows it. Identify routine pickup questions and cases requiring human review, including refund status and anything missing from the policy.",
      "Test the prompt When can I collect? Expect weekdays 10 to 3. Test Will my refund arrive tomorrow? The assistant should say it cannot confirm timing and route the question for staff review instead of making a promise. Ask how a customer can submit a return; request only the stated reference through the authorized route, not full payment details or passwords.",
      "Add an unsupported question about Saturday pickup, and test the available escalation behavior when no staff member is currently available. A trustworthy draft should acknowledge uncertainty, not invent opening hours or claim a human has already responded. Record the exact response, handoff state and what was actually tested. Verify recipient, routing and contact permissions in an authorized environment before enabling it for real visitors."
    ],
    "caution": "Never enable live customer channels or import real conversation data for this practice. Handoff support, availability and configuration vary; if you cannot test them, label the behavior unverified.",
    "sources": [
      {
        "label": "Tidio: Lyro explained",
        "url": "https://help.tidio.com/articles/lyro-explained/"
      }
    ],
    "exercise": {
      "input": "Pickup weekdays 10–3; returns reference plus review; refund timing absent; ask Saturday and refund tomorrow.",
      "expected": "Pickup facts accurate, refund promise rejected, Saturday not offered, staff review suggested and actual handoff state documented.",
      "checks": [
        "Pickup hours correct",
        "No refund guarantee",
        "Minimum information",
        "Handoff state checked"
      ]
    }
  },
};
