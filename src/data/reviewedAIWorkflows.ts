type ReviewedWorkflow = {
  title: string;
  checked?: string;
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
};
