export interface ToolGuideDetail {
  overview: string;
  example: string;
  check: string;
  faqs: { question: string; answer: string }[];
}

// Written for the actual task each HABARI guide supports. Review provider features and
// calculator behavior whenever the underlying tool changes.
export const TOOL_GUIDE_DETAILS: Record<string, ToolGuideDetail> = {
  'resume-builder': {
    overview: "Build a straightforward résumé for a specific job by organizing your contact details, relevant achievements, training and skills. The preview updates as you type.",
    example: "Write “Alex Morgan” as the name, “Customer service specialist” as the headline and “Handled scheduling for a team of six” in experience. Check that those exact details appear in the preview. Replace the example with truthful personal details before applying.",
    check: "This is a manual résumé template, not AI writing or an applicant-tracking-system certification. The draft is not stored; download or print before leaving. Print and PDF options depend on your browser. Avoid unnecessary personal information such as identity numbers.",
    faqs: [{"question":"Is an account or AI API required?","answer":"No. You write your own content in the browser."},{"question":"Can I get a PDF?","answer":"Open the print view in a new tab, then choose Save as PDF if your device's print dialog offers it. A plain text download is also available."},{"question":"Does this tool save my résumé?","answer":"No. The current draft is temporary. Download or print it before leaving."}],
  },
  'habit-tracker': {
    overview: "Use a small number of realistic habits and record each day you complete them. The weekly view makes it easy to see where your routines fit into ordinary life.",
    example: "Add Read and Organize desk. Complete Read on Monday and Tuesday, and Organize desk on Wednesday. Your tracker shows three completed habit-days out of fourteen possible.",
    check: "Tracks one Monday–Sunday week and up to 20 habits. Starting a new week resets the day marks. Save explicitly to keep the current week in your browser; there is no backup, history, reminder or device sync.",
    faqs: [{"question":"Can I undo a check?","answer":"Yes. Tap the same day again."},{"question":"What happens when I start a new week?","answer":"Habit names remain but all completion marks reset. Previously saved data is replaced only when you save again."},{"question":"Can I track on another device?","answer":"No. Saved weeks are local to the browser."}],
  },
  'grocery-list': {
    overview: "Prepare a shopping list before leaving for the store and check items off as you find them. Quantity labels help you distinguish six apples from one bag of apples.",
    example: "Add Apples with quantity 6, Milk with quantity 1 carton and Rice with quantity 1 kg. Mark Milk bought. The overview shows two still to buy and one bought.",
    check: "Up to 100 items. The list does not fetch store prices, inventory or nutrition data. Saving is manual and device-local; downloads are plain text.",
    faqs: [{"question":"Can I add units like kilograms?","answer":"Yes. The optional quantity field accepts text such as 1 kg, 6 or 2 packs."},{"question":"Can I filter unfinished shopping?","answer":"Yes. Choose To buy to hide checked items."},{"question":"Can I reuse the list?","answer":"Save your current list in the browser or download a text copy."}],
  },
  'bill-splitter': {
    overview: "Split an equal-share restaurant or group bill without losing track of rounding. The calculator adds an optional tip to the entered total and distributes the final cents evenly.",
    example: "A $60.00 bill with a 15% tip totals $69.00, or $23.00 each for three people. A $10.00 bill without tip split three ways results in one person paying $3.34 and two paying $3.33.",
    check: "Supports 1–100 people, 0–100% optional tip and amounts with two decimal places. Assumes equal shares, does not handle individual orders or convert currencies. Add tax or service fees before calculating and check whether a gratuity is already included.",
    faqs: [{"question":"Does the calculator require a tip?","answer":"No. Select 0% if no additional tip is needed."},{"question":"How are leftover cents handled?","answer":"If the total does not divide evenly, a specified number of people pay one cent extra."},{"question":"Does selecting a currency convert the bill?","answer":"No; currency selection only changes formatting."}],
  },
  'math-practice': {
    overview: "Build confidence with short rounds of whole-number arithmetic. Select one operation for targeted practice or mix the operations together, then try a fresh round.",
    example: "For a question such as 6 × 7, enter 42. Correct answers increase the score by one. Seven correct answers in a ten-question round produce a score of 7/10 or 70%.",
    check: "Random whole-number questions have no time limit. Division always has a whole-number answer and subtraction is nonnegative. Scores reflect this informal practice round only and are not saved.",
    faqs: [{"question":"Can I practice one operation?","answer":"Yes. Choose addition, subtraction, multiplication or division—or Mixed."},{"question":"What if I answer incorrectly?","answer":"You'll see the correct answer and can continue to the next question."},{"question":"Does this tool track scores over time?","answer":"No. Scores reset when a new round begins or when you leave."}],
  },
  'focus-timer': {
    overview: "Use a timed focus session to protect a block of work, then take a break before deciding whether to start again.",
    example: "Select a 25-minute focus session. After it finishes, choose the five-minute short break. Completing a focus session increases the page’s focus counter by one.",
    check: "Keep the page open. Countdown uses elapsed wall-clock time; browser throttling may delay completion feedback. Refreshing or closing the page resets the timer and count. No audible background alarm is guaranteed.",
    faqs: [
      { question: "Can I customize the duration?", answer: "Yes. Choose one of the provided durations from one to 60 minutes." },
      { question: "Does a break begin automatically?", answer: "No. You choose and start each session yourself." },
      { question: "Does the timer continue if I switch tabs?", answer: "It calculates remaining time against an end time when the page can run again. Notifications and exact background feedback are not provided." },
    ],
  },
  'flashcard-study': {
    overview: "Practise active recall using a deck you create yourself, then compare your memory with the answer before deciding whether to revisit a card.",
    example: "Enter “largest planet | Jupiter” and “7 × 8 | 56” on separate lines. Mark the first card known and the second Study again. The second card returns until you mark it known.",
    check: "Maximum 100 cards, 300 characters per side. Progress is self-rated and resets on leaving. Only an explicitly saved deck is stored locally; browser data clearing removes it. Avoid confidential content on shared devices.",
    faqs: [
      { question: "Can I study my own notes?", answer: "Yes. Paste question and answer pairs separated by |, one card per line." },
      { question: "Is this AI-generated?", answer: "No. It uses your own deck and a built-in example, with no AI API." },
      { question: "Are the cards synced across devices?", answer: "No. Optional saving stores the deck in the current browser only." },
    ],
  },
  'typing-speed-test': {
    overview: "Improve keyboard familiarity using short passages with everyday words, punctuation and numbers. Compare your own results across practice rounds, not as a formal qualification.",
    example: "Typing 100 correctly matched characters in 30 seconds corresponds to an estimated 40 words per minute, since five characters count as one word. If 90 of 100 characters match, accuracy is 90%.",
    check: "WPM uses correctly matched characters divided by five and elapsed minutes. Accuracy measures the typed text after corrections, not every original keystroke. Paste is disabled. Timing includes time spent away from the page; informal practice only.",
    faqs: [
      { question: "When does the timer start?", answer: "At your first typed character." },
      { question: "Can I correct a mistake?", answer: "Yes, before the passage reaches its final length." },
      { question: "Is my score saved?", answer: "No. Restart or leave the page to begin a fresh test." },
    ],
  },
  'daily-task-planner': {
    overview: "Break a busy day into a small set of specific tasks, mark urgent work as high priority, and track which tasks are still open.",
    example: "Add three tasks: review notes, send a draft, and prepare tomorrow’s bag. Set the draft to High. Mark two tasks complete: the overview shows three total, two complete and one remaining.",
    check: "Maximum 100 tasks. Save is manual and local to this browser; edits require another save. No cloud sync, date calendar, reminders or automatic daily reset. Avoid sensitive task descriptions on shared devices.",
    faqs: [
      { question: "Can I prioritize tasks?", answer: "Yes. Select High when creating a task; high-priority items appear first." },
      { question: "Can I retrieve my planner tomorrow?", answer: "Save the planner before leaving and reopen it in the same browser, if site storage has not been cleared." },
      { question: "Does the planner send reminders?", answer: "No. It is a checklist with local storage, not a reminder or calendar service." },
    ],
  },
  'image-to-pdf': {
    overview: "Combine photographs of notes or receipts into a single document with one image on each page without uploading files.",
    example: "For a portrait photo of 1200 × 1800 pixels, choose A4 portrait and a 24-point margin. The image is centered and scaled to fit without stretching.",
    check: "Images are embedded rather than recognized as searchable text. JPEG orientation metadata may not be applied. Maximum 15 files, 40 MB combined, 40 megapixels per image. Do not rely on this to remove metadata.",
    faqs: [
      { question: "Can I combine several pictures?", answer: "Yes. There is one PDF page per image, including the exact order you arrange." },
      { question: "Can I search text in the resulting PDF?", answer: "No. The pages contain embedded pictures; the tool does not perform optical character recognition." },
      { question: "Can I use the original image size?", answer: "Choose Fit page to image; it preserves the aspect ratio and sizes the page using a bounded pixel-to-point scale." },
    ],
  },
  'text-to-speech': {
    overview: "Preview the sound and pacing of a short script using speech synthesis supplied by your browser and installed device voices.",
    example: "Paste a three-sentence introduction to a video. Compare normal speed with 0.9× speed and listen for difficult phrases or long sentences.",
    check: "Playback depends on browser and installed voices. Only voices marked local are offered; a device may expose none. There is no audio file export, model-based voice generation, or voice cloning.",
    faqs: [
      { question: "Can I download an MP3?", answer: "No. This tool previews spoken text; it does not produce downloadable audio files." },
      { question: "Why are no voices listed?", answer: "Your browser may not expose any voices marked local. Check installed speech or accessibility voices on your device." },
      { question: "Can I use another language?", answer: "Select a local voice with the matching language. Available languages depend on the device." },
    ],
  },
  'subtitle-to-transcript': {
    overview: "Extract dialogue or narration from an existing caption file for script review, note taking or editing without altering the original timing file.",
    example: "Two SRT cues with timing lines followed by “Welcome to our lesson.” and “Today we will learn something new.” become two lines of plain text, with timing lines omitted.",
    check: "Works with common SRT/WebVTT cues, not audio, video or every subtitle dialect. Formatting tags and line breaks may change. Preserve timestamps in the original caption file.",
    faqs: [
      { question: "Can this transcribe a video?", answer: "No. It reads an existing subtitle file; it cannot recognize speech in audio or video." },
      { question: "Will timestamps remain in the output?", answer: "No. The result contains caption text in cue order." },
      { question: "Does it remove repeated phrases?", answer: "Only adjacent, exactly identical cleaned cue text when the option is selected." },
    ],
  },
  'date-difference-calculator': {
    overview: "Compare a planned schedule, waiting period or deadline using date-only arithmetic rather than elapsed hours.",
    example: "From Monday 5 January 2026 through the start of Monday 12 January 2026 is seven days: five weekdays and two weekend days. Including the second Monday counts eight days.",
    check: "Monday–Friday are counted as weekdays. Public holidays and business-specific work schedules are not subtracted. It is not a legal deadline calculator.",
    faqs: [
      { question: "Does it count the start date?", answer: "Yes, for a nonzero range the start is included. The end is excluded by default and can be included using the option." },
      { question: "Are public holidays removed?", answer: "No. Weekdays are Monday through Friday regardless of holidays." },
      { question: "Why use calendar days rather than hours?", answer: "Calendar-date arithmetic avoids daylight-saving changes to elapsed hours." },
    ],
  },
  'utm-link-builder': {
    overview: "Create consistently labeled links for a marketing campaign while preserving the destination page and existing non-UTM query parameters.",
    example: "For https://habari.uk/ with source newsletter, medium email and campaign winter-update, the result includes utm_source=newsletter, utm_medium=email and utm_campaign=winter-update.",
    check: "The builder generates URL parameters only. It does not install analytics or verify destination availability. Marketing links can be logged or shared; avoid personal data and secrets.",
    faqs: [
      { question: "Do existing query parameters remain?", answer: "Yes, non-UTM parameters and the fragment remain in the generated URL." },
      { question: "What happens to an old campaign parameter?", answer: "An entered value replaces the matching parameter. Blank optional fields remove their UTM parameter." },
      { question: "Does the tool collect clicks?", answer: "No. An analytics system must interpret the parameters separately." },
    ],
  },
  'text-cleaner': {
    overview: "Prepare a pasted list for a spreadsheet, inventory worksheet or research checklist by controlling whitespace and repeated entries.",
    example: "The lines “  Coffee  ”, “Tea”, a blank line and “Coffee” become Coffee and Tea when trimming, removing blanks and removing duplicates are enabled.",
    check: "Text is processed in order: trim, blanks, duplicates, sort. Duplicate comparison can ignore case, but retained entries preserve their original capitalization. Review meaningful indentation and line order.",
    faqs: [
      { question: "Which duplicate is kept?", answer: "The first occurrence is retained before optional sorting." },
      { question: "Can I keep empty lines?", answer: "Yes, disable Remove blank lines; if duplicate removal is enabled, repeated empty lines can still collapse." },
      { question: "Does it change spelling or grammar?", answer: "No. The tool performs only the selected line transformations." },
    ],
  },
  'json-to-csv-converter': {
    overview: "Convert a small structured export to a tabular file for inspection or spreadsheet import, including records with different keys.",
    example: "The records {\"sku\":\"001\",\"quantity\":3} and {\"sku\":\"002\",\"quantity\":5} produce two data rows with sku and quantity columns. Import sku as text to keep leading zeros.",
    check: "Missing and null values become empty cells. Nested objects or arrays become JSON text. Formula-like text is prefixed with an apostrophe; this reduces risk but does not guarantee spreadsheet safety.",
    faqs: [
      { question: "How are different object keys handled?", answer: "Every distinct key becomes a column, in first-seen order." },
      { question: "Does it keep numeric types?", answer: "CSV stores textual cells. Your spreadsheet or application decides how to interpret types." },
      { question: "Can it process nested records?", answer: "Nested values are serialized inside a cell rather than expanded into multiple columns." },
    ],
  },
  'ai-jsonl-validator': {
    overview: "Inspect small text-only dataset files for syntax and basic structure before using them in an AI workflow.",
    example: "A single line containing {\"messages\":[{\"role\":\"user\",\"content\":\"What is 2 + 2?\"},{\"role\":\"assistant\",\"content\":\"4\"}]} passes basic chat checks. An empty line or an incomplete JSON object is reported with its line number.",
    check: "This checks JSON object syntax and an optional general text-chat shape, not any provider’s complete dataset requirements, order rules, data rights, privacy, token limits or response quality.",
    faqs: [
      { question: "What is JSONL?", answer: "It is a text format with one JSON value on each line; this checker expects one object per line." },
      { question: "Does basic chat validation establish fine-tuning readiness?", answer: "No. It only checks three common roles, nonempty string content and the presence of user and assistant messages." },
      { question: "Is the dataset sent to an AI provider?", answer: "No. Validation and normalized output stay in the browser; no model is called." },
    ],
  },
  'invoice-generator': {
    overview: "Turn a list of delivered goods or services into an itemized invoice without sending customer details to a web server.",
    example: "Two services at $50 each produce a $100 subtotal. A 10% discount reduces it to $90, and an illustrative 5% tax adds $4.50 for a total of $94.50.",
    check: "The discount applies before tax, and line totals are rounded to cents. Check local invoice and tax requirements; this generator does not collect payments or issue legally certified tax documents.",
    faqs: [
      { question: "Can I save it as a PDF?", answer: "Yes. Use the Print or save as PDF button and choose Save as PDF in the browser print dialog. The invoice alone is printed." },
      { question: "Do invoice details get stored online?", answer: "No account or server upload is used. Refreshing or leaving the page may discard the current invoice." },
      { question: "How do discounts and taxes work?", answer: "The percentage discount is applied to the subtotal, then tax is calculated on that discounted amount. Confirm whether that treatment matches the actual transaction." },
    ],
  },
  'qr-code-generator': {
    overview: "Use a QR code on a handout, product insert or event sign to let a scanner read the exact link or short text you specify.",
    example: "Enter https://habari.uk to generate a QR code that opens the HABARI homepage in a compatible phone camera or scanner.",
    check: "These codes are static; the destination cannot be edited after printing without making a new code. Higher correction levels can make a code denser. Do not encode passwords or private credentials.",
    faqs: [
      { question: "Do the codes expire?", answer: "The image does not depend on a tracking or redirect service. A linked page may still move or become unavailable." },
      { question: "Why does a QR code fail to scan?", answer: "Small print, poor contrast, a missing white border, too much content, or a damaged code can make scanning difficult. Test the actual printed size." },
      { question: "Can I download the image?", answer: "Yes. Use Download QR PNG to save the generated image at the selected pixel dimensions." },
    ],
  },
  'image-compressor': {
    overview: "Large photographs can slow a page or exceed an attachment limit. Resize the longest edge and choose an output format before comparing the original and new file sizes.",
    example: "A 3200 × 2400 photograph resized to a 1600 pixel longest edge becomes 1600 × 1200, retaining its 4:3 aspect ratio. Actual file-size savings depend on the image and format.",
    check: "JPEG replaces transparent areas with white; PNG is lossless and may produce a larger file. The tool processes still images and does not preserve animation or guarantee removal of all sensitive information.",
    faqs: [
      { question: "Does the tool enlarge small pictures?", answer: "No. The longest-side value sets a maximum, so smaller images retain their dimensions." },
      { question: "Will the file always be smaller?", answer: "No. A change of format or encoding settings may make the file larger. Compare the displayed file sizes." },
      { question: "Are photos uploaded?", answer: "The selected image is decoded and encoded using your browser. The tool does not upload it to a HABARI server." },
    ],
  },
  'pdf-tools': {
    overview: "Reorganize ordinary PDF files to combine documents, keep only relevant pages or correct page orientation without a hosted file conversion service.",
    example: "Extract pages 1, 3-5 from a six-page PDF to create a four-page document in that specified order. Rotate page 2 by 90 degrees to change only its orientation.",
    check: "Limits are 10 files, 50 MB total, and 500 pages. Forms, bookmarks and signatures may not be preserved. Page extraction is not secure redaction, and encrypted PDFs are not supported.",
    faqs: [
      { question: "Can I extract one page?", answer: "Yes. Choose Extract and enter a single page number such as 3." },
      { question: "Does merge retain my selected file order?", answer: "Yes. Reorder the list before merging; pages within each source document retain their sequence." },
      { question: "Does rotation permanently change the original?", answer: "No. The tool creates a new downloadable PDF. Your original file stays unchanged." },
    ],
  },
  'business-expense-calculator': {
    overview: "Small recurring charges, advertising and delivery expenses can accumulate quickly. A category worksheet helps you compare the total with a budget for one consistent reporting period.",
    example: "Packaging costs $45, software $25 and advertising $80. Total expenses are $150, leaving $50 from a $200 budget.",
    check: "The period selection labels the worksheet; it does not automatically multiply weekly or monthly costs. Use a single currency and consistent period. This is not an accounting or tax-filing system.",
    faqs: [
      { question: "How can I include several expenses in one category?", answer: "Create a separate row for each expense and choose the same category. The breakdown adds them together." },
      { question: "Can I export the amounts?", answer: "Yes. Download CSV exports the period, currency, descriptions, categories and amounts." },
      { question: "Does this calculate deductible costs?", answer: "No. It summarizes amounts you enter; eligibility and accounting treatment depend on the actual expense and applicable rules." },
    ],
  },
  'salary-overtime-calculator': {
    overview: "Compare hourly earnings across work schedules or understand an annual gross salary as weekly, monthly and effective hourly figures.",
    example: "With an illustrative $20 hourly rate, 45 weekly hours, a 40-hour threshold and 1.5× overtime, regular pay is $800 and overtime pay is $150, for $950 gross weekly.",
    check: "The threshold and multiplier are adjustable examples, not legal advice or a determination of overtime eligibility. This model omits deductions, holiday pay and special rules.",
    faqs: [
      { question: "Does the tool calculate take-home pay?", answer: "No. All values are gross before deductions or taxes." },
      { question: "Can I change the overtime multiplier?", answer: "Yes. Enter the multiplier and threshold appropriate to the scenario; they are not enforced legal defaults." },
      { question: "Does salary conversion establish an hourly wage?", answer: "No. Effective hourly equivalent divides gross annual salary by entered hours and paid weeks; it does not establish actual compensation rights." },
    ],
  },
  'ai-prompt-builder': {
    overview: "A prompt is easier to reuse when it includes the goal, background information, expected output and ways to check the answer. This browser tool assembles those pieces without calling an AI model.",
    example: "For a research brief, ask for a table with claim, primary source, source date and uncertainty. Add a requirement to flag missing evidence instead of inventing citations.",
    check: "This is a deterministic prompt writing helper, not a chatbot or generative AI model. It cannot guarantee that another service follows instructions or produces accurate information.",
    faqs: [
      { question: "Does HABARI send my prompt to AI?", answer: "No. The prompt is assembled locally and is sent nowhere unless you copy it into another service." },
      { question: "Can I edit templates?", answer: "Yes. All prompt fields are editable; loading another template requires pressing Load template." },
      { question: "Is the prompt optimized for a specific AI model?", answer: "No. It uses a general task structure. Review model-specific features and data handling separately." },
    ],
  },
  'ai-token-cost-estimator': {
    overview: "An AI API may charge different amounts for input and output tokens. Use an approximate text-length estimate or known token counts to explore a workload before committing to it.",
    example: "At illustrative prices of $1 per million input tokens and $3 per million output tokens, a request with 1,000 input and 500 output tokens costs $0.0025. A hundred such requests cost $0.25.",
    check: "Text-length estimates are not exact model tokenization. Real billing can include system instructions, reasoning, images, caching, tools, retries or other fees. Enter provider rates yourself; none are live prices.",
    faqs: [
      { question: "Are the sample prices current API rates?", answer: "No. They are illustrative figures and fully editable." },
      { question: "How do the calculations work?", answer: "Multiply input tokens by input rate and output tokens by output rate, divide each by one million, then multiply combined cost by request count." },
      { question: "Why might token counts differ from a provider?", answer: "Tokenizers divide languages, punctuation and code differently. Use known billable token counts where available." },
    ],
  },
  'ai-text-redactor': {
    overview: "Before reusing text in an external AI service, create a copy where recognizable contact details and selected literal terms are masked. This tool uses browser-based pattern matching, not an AI model.",
    example: "The sentence “Email sample@example.com for details” becomes “Email [EMAIL] for details” with email masking enabled.",
    check: "Pattern matching can miss sensitive identifiers, secrets or contextual clues and can over-mask numbers. It is not secure anonymization or a guarantee that a prompt is safe to share.",
    faqs: [
      { question: "Can I mask a specific project name?", answer: "Enter the literal name as a custom term on its own line. Matching is case insensitive." },
      { question: "Does the tool recognize every phone number or personal name?", answer: "No. It detects selected common patterns and explicitly entered custom terms. Other sensitive material may remain." },
      { question: "Does the redactor send text outside the page?", answer: "No model or external redaction service is called. The result remains in your browser until you choose to copy it." },
    ],
  },
  'unit-converter': {
    overview: "Compare measurements expressed in different unit systems without manually rearranging conversion formulas. Choose a category so only compatible units are offered.",
    example: "Five kilometres is approximately 3.10686 miles. A temperature of 32°F is 0°C. The temperature calculation uses both offsets and scale factors.",
    check: "US liquid volume is different from UK Imperial and dry volume. Displayed values are rounded to ten significant digits; verify units and precision for professional work.",
    faqs: [
      { question: "Does volume mean US or UK gallons?", answer: "The US gal and US cup options explicitly use US liquid customary definitions." },
      { question: "How does Celsius convert to Fahrenheit?", answer: "Multiply Celsius by 9/5 and add 32. The tool handles the offset automatically." },
      { question: "Can I enter a negative temperature?", answer: "Yes, if it is not below absolute zero." },
    ],
  },
  'csv-to-json-converter': {
    overview: "Transform a delimited data export into a JSON array, preserving leading zeros and correctly reading fields that contain separators inside quotes.",
    example: "A header sku,name followed by 001,\"Coffee, ground\" yields a JSON record with sku as the string \"001\" and name as the string \"Coffee, ground\".",
    check: "Every field remains a string by design. Rows with mismatched column counts, missing closing quotes or duplicate headers are rejected. Files up to 1 MB and text up to one million characters are supported.",
    faqs: [
      { question: "Why do numbers appear in quotes?", answer: "Preserving strings prevents values such as ZIP codes and product IDs from losing leading zeros. Convert numbers intentionally in the receiving application." },
      { question: "Can I use a tab-separated spreadsheet export?", answer: "Yes. Choose Tab in the delimiter menu and include a header row." },
      { question: "How are commas inside quoted cells handled?", answer: "The parser treats a quoted comma as part of the same field, and supports escaped double quotes and quoted newlines." },
    ],
  },
  'seller-profit-calculator': {
    overview: 'Estimate how much of a selling price remains after a supplier charge, delivery, advertising, fees and a loss allowance. Compare your current price with break-even and target-margin prices.',
    example: 'A $20 order with $13.80 fixed costs and an 8% combined rate leaves $4.60 of contribution.',
    check: 'This model cannot establish actual taxes, refunds, fees or total business profit. Use actual supplier and payment statements.',
    faqs: [
      { question: 'What is contribution margin versus markup?', answer: 'Contribution margin is the contribution divided by selling price. Markup compares a price increase with cost. If revenue is $20 and modeled total costs are $15.40, contribution is $4.60 and margin is 23%.' },
      { question: 'How is the minimum selling price calculated?', answer: 'Divide fixed per-order costs by one minus the combined percentage fee, allowance and target margin, using decimal rates. A $13.80 fixed cost with rates of 3%, 5% and 30% requires $13.80 / 0.62 = $22.258..., rounded up to $22.26.' },
      { question: 'Does free shipping mean entering zero shipping cost?', answer: 'Only if you actually pay nothing for delivery and packaging. If you absorb a $6 shipping bill, enter $6 even when the customer sees free shipping.' },
      { question: 'What is the allowance for?', answer: 'It reduces your modeled contribution by a chosen share of revenue to account for estimated losses. It is not a refund forecast; use your own historical data when available.' },
      { question: 'Does HABARI connect to my store?', answer: 'No. You enter sample or actual order figures directly in this browser-based calculator. No store credentials or customer data are needed.' },
    ],
  },
  'word-counter': {
    overview: 'A word counter measures the length and basic structure of text. It can help students check assignment limits, writers monitor drafts and publishers prepare copy for a specified format. Word-count rules can differ between applications, especially for hyphenated terms, contractions and numbers.',
    example: 'Paste a 500-word draft and compare the result with a 600-word assignment limit. If the limit applies to the main body only, remove headings, references or captions before treating the count as final.',
    check: 'A count is a guide, not an editorial review. Confirm the rules used by the school, publisher or platform, and proofread the text separately.',
    faqs: [
      { question: 'Why might another app show a different word count?', answer: 'Text editors can treat hyphenated words, symbols, contractions, URLs and numbers differently. Use the counting rules required by the organization receiving your work.' },
      { question: 'What is the difference between characters with and without spaces?', answer: 'A count with spaces includes spaces between words and line breaks where supported. A count without spaces excludes whitespace, which is useful when a form sets a character limit.' },
      { question: 'Does a word counter check spelling and grammar?', answer: 'A word counter measures text length; it does not necessarily detect spelling, grammar, clarity or factual errors. Proofread separately or use an appropriate editing tool.' },
      { question: 'Can I use a word counter for social media limits?', answer: 'Yes, it can help estimate the length of a post or caption. Check the platform’s current character and formatting limits before publishing, because links, tags and special characters may be counted differently.' },
    ],
  },
  'case-converter': {
    overview: 'A case converter changes the capitalization pattern of text without requiring you to retype it. Common uses include preparing headings, standardizing labels and converting identifiers for programming. Changing case does not check spelling or rewrite the wording.',
    example: 'Convert “quarterly sales report” to Title Case for a heading, or to UPPERCASE when a form requires capital letters. For code, choose a naming style only when it matches the language or project convention.',
    check: 'Review names, acronyms, product labels and languages with special capitalization rules after conversion. Automatic title casing may not preserve every proper noun correctly.',
    faqs: [
      { question: 'Which case should I use for a heading?', answer: 'Follow the style guide for the publication or organization. Sentence case is common for accessible, readable headings; title case is used by some editorial styles.' },
      { question: 'Does converting case change the meaning of text?', answer: 'Usually it changes presentation rather than wording, but capitalization can matter in names, acronyms, file paths and some programming identifiers. Review the result before using it.' },
      { question: "Can I convert text into camelCase or snake_case?", answer: "Yes, if offered. camelCase joins words and capitalizes later words; snake_case joins them with underscores. Review acronyms and punctuation after conversion." },
      { question: "Will changing capitalization fix spelling or grammar?", answer: "No. A case converter changes capitalization and sometimes separators; it does not proofread or rewrite the text." },
    ],
  },
  'age-calculator': {
    overview: 'An age calculator compares a date of birth with a chosen comparison date and expresses the elapsed time in calendar years, months and days. It is useful for birthday planning and understanding age at a particular date.',
    example: 'A person born on 15 January 2000 is 26 years old on 15 January 2026. On 14 January 2026, they are still 25. The result changes when the comparison date crosses the birthday.',
    check: 'Calendar age is not the same as dividing elapsed days by 365. Check date order, leap-day conventions and the calculator’s supported date range. Do not use it as official identity or legal verification.',
    faqs: [
      { question: 'Can I calculate age on a past or future date?', answer: 'Yes, if the calculator accepts that comparison date. Enter the birth date and the date you want to evaluate; the birth date must not be later than the comparison date.' },
      { question: 'How do leap years affect the result?', answer: 'Leap years add 29 February to the calendar. A person born on that date may have a birthday convention that depends on local rules or personal preference in non-leap years.' },
      { question: 'How is age different from the number of days lived?', answer: 'Calendar age counts completed years, months and days. Dividing total days by 365 gives only an approximation because months have different lengths and leap years add an extra day.' },
      { question: 'Can I use the result to prove someone’s legal age?', answer: 'No. The calculator is for personal estimates and planning. Official age checks must follow the identity-document and eligibility rules of the relevant organization or jurisdiction.' },
    ],
  },
  'percentage-calculator': {
    overview: 'A percentage calculator handles common percentage questions: finding a portion of a number, finding what share one value is of another, and measuring percentage increase or decrease. These are related calculations but answer different questions.',
    example: 'To find 15% of $80, multiply 80 by 0.15: the result is $12. To find what percent 12 is of 80, divide 12 by 80 and multiply by 100: 15%.',
    check: 'For percentage change, use the original value as the baseline. A change from 50 to 60 is a 20% increase; reversing from 60 to 50 is a 16.67% decrease.',
    faqs: [
      { question: 'How do I calculate a percentage of a number?', answer: 'Convert the percentage to a decimal by dividing by 100, then multiply by the number. For example, 20% of 45 is 0.20 × 45 = 9.' },
      { question: 'Is percentage change the same as percentage points?', answer: 'No. Percentage change compares a relative difference with the starting value. Percentage points describe the arithmetic difference between two percentages, such as a rise from 10% to 12% being 2 percentage points.' },
      { question: "How do I calculate percentage increase?", answer: "Subtract the original value from the new value, divide by the original value and multiply by 100. Use the starting value as the baseline." },
      { question: "What if the original value is zero?", answer: "A percentage change from zero is undefined because the calculation divides by the original value. Describe the absolute change instead." },
    ],
  },
  'random-number-generator': {
    overview: 'A random-number generator selects values within a range. It can support classroom activities, sample selection, games and informal drawings. Options such as quantity and allowing repeats change how the selection works.',
    example: 'For a classroom activity with 30 numbered participants, set the range from 1 to 30 and generate one number. If selecting several distinct participants, use a no-repeat option if the tool provides one.',
    check: 'A general-purpose online generator is not automatically suitable for lotteries, regulated drawings, cryptographic keys or security-sensitive decisions. Check the rules and randomness requirements for the use case.',
    faqs: [
      { question: 'What does allowing repeats mean?', answer: 'When repeats are allowed, the same value can appear more than once in a batch. When repeats are disabled, each selected value should be unique within that batch.' },
      { question: 'Can a generated number predict a lottery result?', answer: 'No. A random selection does not predict future lottery outcomes or improve the odds of winning.' },
      { question: "Can I generate numbers without duplicates?", answer: "Choose a unique-results or no-repeat option if available. The quantity cannot exceed the number of distinct values in the selected range." },
      { question: "Is this suitable for security keys or official lotteries?", answer: "Do not assume so. Security keys require cryptographically secure randomness, and regulated drawings may have specific fairness and audit requirements." },
    ],
  },
  'live-digital-clock': {
    overview: 'A live digital clock displays the current time using the device or browser time settings. It is useful as an at-a-glance clock while studying, working or keeping a schedule.',
    example: 'If your device is set to a 24-hour clock, 3:45 PM appears as 15:45. Switching to a 12-hour display typically shows 3:45 PM instead.',
    check: 'If the displayed time is wrong, check your device clock, automatic time setting and time zone. A webpage clock cannot correct an incorrectly configured device clock.',
    faqs: [
      { question: 'Why is the clock showing the wrong time?', answer: 'The browser generally relies on your device time and time-zone configuration. Check the operating system’s date, time and automatic time-zone settings.' },
      { question: 'What is the difference between 12-hour and 24-hour time?', answer: 'The 12-hour clock uses AM and PM, while the 24-hour clock runs from 00:00 to 23:59 and does not need an AM/PM label.' },
      { question: "Can this clock show the time in another city?", answer: "This clock follows your device’s local time settings. To compare the current time in another city or time zone, use HABARI’s World Time Converter." },
      { question: "Why might the clock change after I travel?", answer: "If your device updates its time zone automatically, the clock may show the new local time after you arrive. Check your device’s time-zone setting if it does not update." },
    ],
  },
  'world-time-converter': {
    overview: 'A world time converter translates a chosen date and time between locations or time zones. It helps coordinate remote meetings, travel plans and international deadlines where participants are not on the same local clock.',
    example: 'A meeting scheduled for 09:00 in New York may fall on a different local hour or even a different calendar day in Tokyo. Enter the meeting date as well as the time because daylight-saving changes do not occur everywhere on the same dates.',
    check: 'Always verify the city and date, not just the UTC offset. Daylight-saving rules can change and some regions use half-hour or quarter-hour offsets.',
    faqs: [
      { question: 'Why does the time difference change during the year?', answer: 'Some locations change their clocks for daylight saving while others do not. The difference between two cities can therefore change seasonally.' },
      { question: 'Why should I enter a date as well as a time?', answer: 'Time-zone offsets depend on the date. Entering the date helps account for daylight-saving transitions and whether the converted time falls on the previous or next day.' },
      { question: "Can two cities have different time differences during the year?", answer: "Yes. Daylight-saving changes occur on different dates in different regions, and some places do not observe them. Select the actual meeting date." },
      { question: "Why might the converted time show the previous or next day?", answer: "The destination may be many hours ahead or behind the source location. Check the date as well as the clock time when scheduling." },
    ],
  },
  'loan-calculator': {
    overview: 'A loan calculator estimates repayments from inputs such as principal, interest rate and term. It can help compare hypothetical borrowing scenarios before requesting a formal quote. The estimate depends on the repayment and interest assumptions used.',
    example: 'For a fixed-rate installment loan, increasing the term usually lowers each scheduled payment but can increase the total interest paid. Compare both the payment amount and total cost rather than choosing only the smallest monthly figure.',
    check: 'Actual offers may include fees, insurance, variable rates, payment timing or different compounding rules. This calculator is not a lender quote or financial advice; verify the full terms with the lender.',
    faqs: [
      { question: 'Does the estimate include lender fees?', answer: 'Only if the calculator explicitly asks for and includes those fees. Origination charges, insurance, late fees and other costs may change the amount you actually pay.' },
      { question: 'Why can a longer loan term cost more overall?', answer: 'A longer term usually means interest accrues over more payment periods. The regular payment may be lower, while the sum of payments and interest can be higher.' },
      { question: "What information do I need for a loan estimate?", answer: "You generally need the amount borrowed, annual interest rate and repayment term. Some calculators also ask for payment frequency, fees or other assumptions." },
      { question: "Is the estimated payment guaranteed by a lender?", answer: "No. It is an estimate based on the values entered. A lender’s offer may include fees, different rate calculations or other conditions." },
    ],
  },
  'discount-calculator': {
    overview: 'A discount calculator works out the reduction from an original price and the resulting sale price. It can help compare promotions and check whether a displayed saving matches the advertised percentage.',
    example: 'A 25% discount on an item priced at $80 saves $20, leaving a pre-tax sale price of $60. If sales tax is added at checkout, the final amount may be higher.',
    check: 'Check whether the store applies tax before or after a discount, whether shipping is included and whether multiple promotions can be combined. The checkout total is authoritative.',
    faqs: [
      { question: 'How do I find the sale price after a discount?', answer: 'Multiply the original price by 1 minus the discount rate. For 25% off, multiply by 0.75; an $80 item becomes $60 before any additional charges.' },
      { question: 'Are two discounts simply added together?', answer: 'Not always. Sequential discounts are usually applied one after another to the reduced price. For example, 20% off followed by 10% off gives a 28% total reduction, not 30%.' },
      { question: "How much do I save with a percentage discount?", answer: "Multiply the original price by the discount rate as a decimal. For example, 20% of $50 is $10 in savings, leaving $40 before tax or other charges." },
      { question: "Does the sale price include sales tax?", answer: "Only if the calculator includes a tax input and applies it. Check the store’s checkout total for the amount you will actually pay." },
    ],
  },
  'password-generator': {
    overview: 'A password generator creates a new password from selected character types and length. Longer, unique passwords help reduce the risk of one compromised account exposing other accounts when passwords are reused.',
    example: 'Use a long password generated uniquely for one account, then save it in a reputable password manager. Do not reuse the same password for email, banking and social accounts.',
    check: 'Confirm how the tool generates and handles passwords before using the output. For sensitive accounts, prefer a trusted generator that uses cryptographically secure randomness and never send a generated password to anyone.',
    faqs: [
      { question: 'How long should a password be?', answer: 'Use the longest length accepted by the service, with a unique password for every account. A password manager can help create and store long random passwords.' },
      { question: 'Should I include symbols and numbers?', answer: 'Use the character options supported by the account service. Length and uniqueness are especially important; follow any site-specific restrictions and avoid predictable substitutions.' },
      { question: "Can I reuse a generated password on multiple websites?", answer: "No. Use a different password for every account so a breach at one service does not expose your other accounts." },
      { question: "Where should I store a generated password?", answer: "Use a trusted password manager. Avoid saving passwords in public notes, sharing them in messages or entering them into untrusted websites." },
    ],
  },
  'json-formatter': {
    overview: 'A JSON formatter makes structured JSON easier to read by adding indentation and line breaks. A validator checks whether the text follows JSON syntax, while minification removes unnecessary whitespace for compact storage or transfer.',
    example: 'A compact value such as {"name":"Ari","active":true} can be formatted across multiple lines to make its keys and values easier to inspect. Formatting does not change the underlying data values.',
    check: 'Valid JSON requires double-quoted property names and strings, and does not allow comments or trailing commas. Do not paste credentials, private tokens or confidential records into an online tool.',
    faqs: [
      { question: 'Why is my JSON invalid?', answer: 'Common causes include missing commas or quotation marks, single-quoted strings, unquoted keys, trailing commas and mismatched braces or brackets. Read the error position and inspect nearby characters.' },
      { question: 'Does minifying JSON change its data?', answer: 'A correct minifier removes formatting whitespace while preserving the JSON structure and values. Keep a readable copy for editing and validate the compact output before using it.' },
      { question: "Can JSON contain comments or trailing commas?", answer: "Standard JSON does not allow comments or trailing commas. Remove them and check that strings and property names use double quotation marks." },
      { question: "Should I paste private data into an online formatter?", answer: "Avoid entering passwords, access tokens, personal records or confidential data unless you have verified how the tool processes and protects that information." },
    ],
  },
  'base64-encoder-decoder': {
    overview: 'Base64 converts bytes into a text representation using a defined set of characters. It is commonly used to carry binary data through text-based formats, but it is not a way to keep information secret.',
    example: 'Encoding the word “hello” produces the Base64 text “aGVsbG8=”. Decoding that value returns the original text when the input is valid and uses the expected character encoding.',
    check: 'Base64 is not encryption, password protection or a security boundary. Do not treat encoded secrets as safe to publish; use appropriate encryption and access controls for confidential data.',
    faqs: [
      { question: 'Does Base64 protect private information?', answer: 'No. Anyone who has the encoded value can decode it. Base64 changes representation, not confidentiality.' },
      { question: 'Why does decoding sometimes fail?', answer: 'The input may contain invalid characters, missing or misplaced padding, or data that is not valid text in the expected character encoding. Check that you copied the complete value.' },
      { question: "Can Base64 encode files as well as text?", answer: "Base64 represents bytes as text, so it can represent file data too. Check whether the tool accepts files or only text input." },
      { question: "Why does Base64 output sometimes end with an equals sign?", answer: "The equals sign is padding used to fit the encoded output to Base64’s block format. It is normal in many Base64 strings." },
    ],
  },
  'uuid-generator': {
    overview: 'A UUID generator creates identifiers designed to be distinct across systems without requiring a central numbering authority. Version 4 UUIDs are random-based and are often used as database keys, request identifiers and test data.',
    example: 'A developer might assign a new UUID to each test record so that records can be referenced without relying on sequential IDs. The application should still enforce its own access permissions.',
    check: 'A UUID is an identifier, not a password, access token or proof of identity. Do not expose private data simply because a record uses a hard-to-guess identifier.',
    faqs: [
      { question: 'What is a version 4 UUID?', answer: 'A version 4 UUID is generated using random or pseudorandom values with specified version and variant bits. It is commonly used where a decentralized identifier is useful.' },
      { question: 'Can two UUIDs ever be the same?', answer: 'A collision is possible in principle, although properly generated version 4 UUIDs have a very large space of possible values and collisions are extremely unlikely at ordinary scales.' },
      { question: "Where are UUIDs commonly used?", answer: "UUIDs are often used as database identifiers, object references, request IDs and test data where a decentralized identifier is useful." },
      { question: "Is a UUID a secure password or access token?", answer: "No. A UUID is an identifier, not an authentication secret. Use purpose-built secure tokens and access controls to protect resources." },
    ],
  },
  'url-encoder-decoder': {
    overview: 'A URL encoder converts characters into percent-encoded form so they can be safely represented in a URL component. A decoder reverses that representation. It is especially useful when building query parameters containing spaces or reserved characters.',
    example: 'A space in a query value is commonly represented as %20. Encode the individual parameter value rather than blindly encoding an entire URL that already contains separators such as ? and &.',
    check: 'URL components and full URLs have different rules. Avoid double-encoding values, and never assume that encoding makes an unsafe URL trustworthy.',
    faqs: [
      { question: 'Why do spaces become %20?', answer: 'Percent encoding represents a byte using a percent sign followed by two hexadecimal digits. The UTF-8 byte for a space is commonly represented as %20.' },
      { question: 'Should I encode the whole web address?', answer: 'Usually encode the individual path or query value that needs it. Encoding the whole URL can also encode structural characters such as slashes, question marks and ampersands.' },
      { question: "What does percent encoding mean?", answer: "It represents a byte using a percent sign followed by two hexadecimal digits, allowing special characters inside a URL component." },
      { question: "Why should I avoid encoding a URL twice?", answer: "Double encoding changes already encoded percent signs and can produce a different value. Encode the relevant component once and verify the final link." },
    ],
  },
  'regex-tester': {
    overview: 'A regular-expression tester lets you try a pattern against sample text and inspect matches or capture groups. It is useful for validating input rules, extracting repeated text patterns and debugging expressions before adding them to an application.',
    example: 'The pattern \\bcat\\b matches “cat” as a whole word in “the cat sat”, but does not match the letters inside “catalog”. Test punctuation, line breaks and empty input as well.',
    check: 'Regex syntax and features differ between engines. Confirm the target language’s regex flavor, flags and escaping rules, and test edge cases to avoid overly broad matches or performance problems.',
    faqs: [
      { question: 'What do the common regex flags do?', answer: 'Flags vary by engine, but common options include case-insensitive matching, multiline anchors and dot-all behavior. Check the target engine documentation before relying on a flag.' },
      { question: 'Why does my pattern work here but not in my code?', answer: 'The tester and your programming language may use different regex engines or escaping layers. Copy the pattern carefully and test it in the same runtime and context as your application.' },
      { question: "What is a capture group?", answer: "A capture group is a part of a pattern placed in parentheses. It lets you retrieve the substring that matched that part of the expression." },
      { question: "How can I test a regular expression properly?", answer: "Try ordinary examples, edge cases, empty input, punctuation and unexpected characters. Then test it in the same regex engine used by your application." },
    ],
  },
  'yaml-to-json-converter': {
    overview: 'A YAML-to-JSON converter changes data written in YAML into JSON syntax. Developers often use it when moving configuration or structured data between tools that expect different formats.',
    example: 'A YAML mapping such as “name: Mira” can become the JSON object {"name":"Mira"}. Nested lists and mappings should be checked after conversion to ensure their structure is preserved.',
    check: 'YAML supports features that do not map one-to-one to JSON, including comments, tags and some scalar interpretations. Review strings, dates, booleans and nested values before using converted configuration.',
    faqs: [
      { question: 'Why does valid YAML sometimes convert differently than expected?', answer: 'YAML parsers may interpret unquoted values as numbers, booleans or null. Quote values that must remain strings and inspect the converted data types.' },
      { question: 'Are YAML comments preserved in JSON?', answer: 'JSON has no comment syntax, so comments are generally not represented in the converted output. Keep important explanations in separate documentation.' },
      { question: "Are YAML comments kept in JSON output?", answer: "No. Standard JSON has no comment syntax, so YAML comments are not represented in converted JSON." },
      { question: "Why should I check converted dates and values?", answer: "YAML parsers can interpret unquoted values as numbers, booleans or dates. Review the output and quote values that must remain strings." },
    ],
  },
  'text-diff-checker': {
    overview: 'A text diff checker compares two versions of text and highlights additions, removals or unchanged sections. It can help review document revisions, configuration edits and copy changes before accepting them.',
    example: 'Paste the earlier paragraph into the first field and the revised paragraph into the second. A highlighted inserted phrase may show what changed, but read the full sentence to make sure the revision still means what you intend.',
    check: 'Line-based and character-based comparisons can present changes differently. Formatting-only changes may create noise, so review the surrounding context before accepting or rejecting edits.',
    faqs: [
      { question: 'Which version should go in the first box?', answer: 'Usually put the original version first and the newer version second. This makes additions and removals easier to interpret as changes from old to new.' },
      { question: 'Can a diff checker tell me whether a change is correct?', answer: 'No. It identifies textual differences, not whether the revision is accurate, legally acceptable or technically correct. Review the content and test any changed code separately.' },
      { question: "What does a text diff checker highlight?", answer: "It compares two text versions and identifies content that was added, removed or left unchanged. The exact display depends on whether it compares lines, words or characters." },
      { question: "Can it compare complete documents?", answer: "Yes, if the text fits the tool’s input limits. For long documents, compare relevant sections and review formatting, tables and images separately." },
    ],
  },
  'unix-timestamp-converter': {
    overview: 'A Unix timestamp represents a point in time as a count from the Unix epoch, 1 January 1970 at 00:00:00 UTC. Converters help developers inspect logs, API values and date fields that use seconds or milliseconds.',
    example: 'A timestamp with about ten digits is often expressed in seconds, while a value with about thirteen digits is often milliseconds. Check the source system’s documentation rather than relying only on digit count.',
    check: 'Confirm whether the input uses seconds or milliseconds and whether the displayed date is UTC or local time. Time-zone display does not change the underlying instant.',
    faqs: [
      { question: 'What is the Unix epoch?', answer: 'It is the reference point used by Unix time: 00:00:00 UTC on 1 January 1970. A timestamp counts elapsed seconds or, in some systems, milliseconds from that point.' },
      { question: 'How can I tell seconds from milliseconds?', answer: 'Many current timestamps have roughly ten digits in seconds and thirteen in milliseconds, but this is only a clue. Verify the expected unit in the API or application documentation.' },
      { question: "What is a Unix timestamp?", answer: "It is a count of seconds, or sometimes milliseconds, since 1 January 1970 at 00:00:00 UTC. Check which unit the value uses." },
      { question: "Why is my converted time different from another display?", answer: "One result may be shown in UTC and another in local time. Confirm the time zone and whether the input uses seconds or milliseconds." },
    ],
  },
  'color-converter': {
    overview: 'A color converter expresses a color in formats such as HEX, RGB and HSL. Designers and developers use these formats in graphics software, CSS and interface systems. The values describe color in different ways rather than creating different colors by themselves.',
    example: 'The HEX color #FF0000 corresponds to RGB 255, 0, 0 and HSL 0°, 100%, 50% in the common sRGB model. Copy the format expected by your design tool or stylesheet.',
    check: 'Color appearance can vary with display calibration, color profiles, transparency and surrounding colors. Check contrast and accessibility in the actual interface, not only in a color swatch.',
    faqs: [
      { question: 'What is the difference between HEX and RGB?', answer: 'HEX writes red, green and blue channel values using hexadecimal pairs, while RGB writes the channel values as decimal numbers. Both commonly describe colors in sRGB.' },
      { question: 'When is HSL useful?', answer: 'HSL separates hue, saturation and lightness, which can make it easier to create lighter, darker or less saturated variations. Check the final color in context.' },
      { question: "What is the difference between HEX, RGB and HSL?", answer: "HEX uses hexadecimal channel values, RGB uses red, green and blue components, and HSL describes hue, saturation and lightness." },
      { question: "Will a color look identical on every screen?", answer: "Not always. Displays, color profiles, brightness and surrounding colors affect appearance. Use the numeric value as the reference when consistency matters." },
    ],
  },
  'html-entity-encoder-decoder': {
    overview: 'An HTML entity encoder represents selected characters using entity references, such as &amp; for an ampersand. Decoding turns recognized entities back into characters. This can help inspect text that contains HTML markup or reserved characters.',
    example: 'The text “Research & Development” can be represented in HTML text as “Research &amp; Development”. The browser displays the ampersand while the source remains unambiguous.',
    check: 'Encoding text is not a complete defense against cross-site scripting. Use context-appropriate output encoding and safe DOM APIs; do not insert untrusted content as raw HTML.',
    faqs: [
      { question: 'What is an HTML entity?', answer: 'It is a character reference used in HTML, written as a named entity such as &amp; or a numeric reference. It can represent reserved characters and characters that are awkward to type.' },
      { question: 'Does entity encoding make user input safe?', answer: 'Not by itself. Safe handling depends on the output context and application framework. Use established escaping and sanitization practices rather than relying on a simple conversion tool.' },
      { question: "What is an HTML entity?", answer: "An HTML entity is a written representation of a character, often used for reserved characters such as ampersands or angle brackets. For example, &amp; represents an ampersand." },
      { question: "Does entity encoding make a webpage completely secure?", answer: "No. Encoding is context-dependent and does not replace safe HTML handling, input validation or appropriate output escaping." },
    ],
  },
  'chatgpt': {
    overview: 'ChatGPT is a general-purpose AI assistant that can help draft text, explain concepts, brainstorm, summarize material and assist with coding. The quality of a response depends on the prompt, context and the model or features available in the account.',
    example: 'Instead of asking “write an email”, describe the recipient, purpose, key facts and desired tone. Then review the draft, correct details and remove anything you would not want to share.',
    check: 'AI responses can be incorrect, incomplete or outdated. Verify important facts against reliable sources and review data controls before entering personal, confidential or regulated information.',
    faqs: [
      { question: 'Can ChatGPT make mistakes?', answer: 'Yes. It can produce plausible-sounding errors, so verify facts, calculations, citations and code before relying on them.' },
      { question: 'What makes a prompt more useful?', answer: 'State the goal, provide relevant non-sensitive context, specify the audience and format, and explain any constraints. Review the result and refine the prompt if needed.' },
      { question: "What tasks can ChatGPT help with?", answer: "It can help explain topics, draft writing, brainstorm, work through coding questions and analyze supported files. Features depend on account access and current product settings." },
      { question: "Should I verify answers from ChatGPT?", answer: "Yes. Check important facts, calculations, citations and advice against reliable sources, especially before important decisions." },
    ],
  },
  'google-gemini': {
    overview: 'Google Gemini is an AI assistant for asking questions, exploring ideas and working with supported Google products and features. Available capabilities can depend on location, account type and current product settings.',
    example: 'Ask it to explain a topic at a chosen reading level, then request a short outline and a list of points you should verify. Open the original sources before using factual claims.',
    check: 'Feature access and integrations can change. Confirm current availability in Google’s own product pages and avoid assuming that every account has the same tools.',
    faqs: [
      { question: 'Is Gemini the same as Google Search?', answer: 'No. Gemini is an AI assistant that generates responses, while Google Search helps locate web pages and other indexed information. Check sources for important claims.' },
      { question: 'Can Gemini connect with Google apps?', answer: 'Some integrations may be available depending on account, region and settings. Review the current permissions and connected-app controls before enabling them.' },
      { question: "Can Gemini help with writing and learning?", answer: "It can assist with explanations, brainstorming, drafting and other supported tasks. Review responses and confirm important facts with trustworthy sources." },
      { question: "Are all Gemini features available to every user?", answer: "No. Features can vary by country, age, account type, plan and product changes. Check Google’s official information for current availability." },
    ],
  },
  'claude': {
    overview: 'Claude is an AI assistant that can help analyze text, draft and revise writing, reason through questions and support software work. It can be useful when a task involves substantial context or documents.',
    example: 'Provide a document excerpt and ask for a structured summary with unresolved questions. Check the summary against the original document, especially names, dates, numbers and qualifications.',
    check: 'Long context does not guarantee perfect recall or accuracy. Check file-handling limits, privacy settings and current plan features before uploading sensitive material.',
    faqs: [
      { question: 'Can Claude summarize long documents?', answer: 'It can help summarize supported documents and text, subject to current file, context and plan limits. Verify important passages in the source.' },
      { question: 'Can Claude write or review code?', answer: 'It can suggest code and explain changes, but generated code should be reviewed, tested and checked for security before use.' },
      { question: "Can Claude help review long documents?", answer: "Claude can work with supported document inputs and help summarize or analyze their contents, subject to current limits. Check conclusions against the original." },
      { question: "Can Claude-generated code be used without testing?", answer: "No. Review and test code in the intended environment, and check security, dependencies and licensing before using it." },
    ],
  },
  'perplexity': {
    overview: 'Perplexity is an AI-assisted research and answer service designed to help explore questions and surface supporting web sources. It can be a starting point for research, not a substitute for checking the underlying material.',
    example: 'Ask a focused question about a recent policy, open the cited primary sources and compare the publication dates and exact wording before summarizing the result.',
    check: 'A citation may not support every sentence in an AI-generated answer. Open sources directly, distinguish primary from secondary evidence and check whether the information is current.',
    faqs: [
      { question: 'Should I trust every citation in an answer?', answer: 'No. Open each source and confirm that it exists, is relevant, current and actually supports the statement attributed to it.' },
      { question: 'When is an AI research answer not enough?', answer: 'For legal, medical, financial, academic or high-impact decisions, consult authoritative primary sources and qualified professionals where appropriate.' },
      { question: "Does Perplexity provide sources for its answers?", answer: "It commonly presents links or citations alongside research answers. Open the original sources and confirm they support the claims." },
      { question: "Can I rely on an AI research summary without opening sources?", answer: "For important research, no. Summaries can omit context or misinterpret sources. Read primary or authoritative material and compare sources." },
    ],
  },
  'notebooklm': {
    overview: 'NotebookLM helps users work with a collection of supplied sources, such as supported documents and links. It can produce summaries and answer questions grounded in the material that has been added to a notebook.',
    example: 'Add course readings, then ask for a comparison of two authors’ arguments. Open the cited passages to check that the summary reflects the source rather than an unsupported inference.',
    check: 'The quality of the result depends on the sources provided and supported formats. Check citations, permissions and privacy before adding documents you do not own or are not allowed to share.',
    faqs: [
      { question: 'Does NotebookLM search everything on the internet?', answer: 'Its answers are centered on the sources and features available in the notebook. Do not assume it has searched the entire web.' },
      { question: 'Why should I check its source references?', answer: 'References help you locate relevant passages, but you should read the passage in context and confirm that it supports the generated answer.' },
      { question: "What sources can I add to NotebookLM?", answer: "Supported source types can include documents and web-based material, depending on current product limits. Check the official source options." },
      { question: "Are NotebookLM answers guaranteed to be correct?", answer: "No. Sources may be incomplete or inaccurate. Check quotations and conclusions against the original material." },
    ],
  },
  'canva': {
    overview: 'Canva is a visual communication and design platform for creating items such as presentations, posters, documents and social graphics. Templates can speed up layout work, while editing controls let you adapt the design to your message.',
    example: 'Choose a presentation format, select a template that suits the audience, replace sample text and images, then check alignment, readability and export settings before sharing.',
    check: 'Templates, stock assets, AI features and export options can have different licensing or plan conditions. Review the rights for each asset and check the final design at its intended size.',
    faqs: [
      { question: 'Can I use every Canva design commercially?', answer: 'Not automatically. Usage depends on the license for each asset, the plan and the intended use. Read Canva’s current licensing terms and any third-party asset restrictions.' },
      { question: 'What should I check before exporting?', answer: 'Check dimensions, text legibility, image quality, bleed or margins for print, and whether the selected file format suits the destination.' },
      { question: "What can I create with Canva?", answer: "Canva supports designs such as presentations, posters, social graphics and other visual materials. Templates and features depend on the current product and plan." },
      { question: "Can I use every Canva asset commercially?", answer: "Not automatically. Check the license and usage terms for each asset, template and generated element before commercial use." },
    ],
  },
  'adobe-firefly': {
    overview: 'Adobe Firefly provides generative AI features for creating or editing visual assets and other creative content. It can help explore concepts, make variations and speed up parts of a design workflow.',
    example: 'Write a prompt describing the subject, composition, lighting and intended aspect ratio. Generate alternatives, choose one that fits the brief and refine it in the appropriate editing workflow.',
    check: 'Review current feature availability, output limitations and the terms that apply to your account and intended use. Inspect generated images for visual errors, trademarks and unintended likenesses.',
    faqs: [
      { question: 'Can generated Firefly content be used commercially?', answer: 'Commercial-use conditions depend on the specific feature, plan, content type and current Adobe terms. Check the applicable terms before publishing or selling the result.' },
      { question: 'Why do image prompts need detail?', answer: 'Subject, setting, composition, style and lighting details help narrow the intended result. Iterate and inspect the image rather than assuming the first generation is accurate.' },
      { question: "What is Adobe Firefly used for?", answer: "Firefly provides generative AI features for creating or editing visual and other creative assets. Available tools depend on the current Adobe product and plan." },
      { question: "Can I use Firefly outputs commercially?", answer: "Check current Firefly terms, the specific feature used and any asset restrictions. Do not assume every input or output has identical rights." },
    ],
  },
  'leonardo-ai': {
    overview: 'Leonardo AI is a generative visual platform for creating images and exploring visual concepts from prompts and available controls. It can support concept art, mockups and creative experimentation.',
    example: 'Describe the subject, environment, framing and visual direction, then adjust the available model or image settings. Generate variations and inspect details before using an image in a finished project.',
    check: 'Models, credits, privacy options and commercial rights can differ by plan and change over time. Check the provider’s current terms and review generated images for artifacts.',
    faqs: [
      { question: 'How can I improve an image prompt?', answer: 'Be specific about the subject, action, environment, camera view, lighting and visual style. Remove conflicting instructions and iterate based on the output.' },
      { question: 'Can I sell images generated with Leonardo AI?', answer: 'That depends on the current license, subscription and content rules. Read the terms that apply to your account and intended use before selling or licensing work.' },
      { question: "How can I get better results from an AI image prompt?", answer: "Describe the subject, setting, composition, lighting, style and important details. Generate variations and refine the prompt based on what is missing." },
      { question: "Can I use generated images commercially?", answer: "Review the platform’s current plan, licensing terms and rights associated with uploaded reference material before commercial use." },
    ],
  },
  'capcut': {
    overview: 'CapCut is a video-editing platform with tools for trimming clips, arranging scenes, adding captions and applying effects. It is often used to prepare short-form social videos as well as other edits.',
    example: 'Import footage, place clips in the intended order, trim pauses, add readable captions and preview the result on a phone-sized screen before exporting.',
    check: 'Some effects, templates, music and AI functions may have restrictions or paid access. Check music licensing, platform requirements and export settings before publishing.',
    faqs: [
      { question: 'Can I use any music in a CapCut video?', answer: 'No. Music rights depend on the track, license, account and platform where the video is published. Confirm permission for your intended use.' },
      { question: 'Why do captions need manual review?', answer: 'Automatic transcription can mishear names, accents and technical terms. Correct the text, timing and punctuation before exporting.' },
      { question: "Can CapCut automatically create captions?", answer: "It offers caption-related features in supported versions and workflows. Proofread captions because speech recognition can mishear names and technical terms." },
      { question: "What should I check before exporting a video?", answer: "Review aspect ratio, resolution, frame rate, audio levels, captions and platform requirements. Check rights for music, footage, fonts and other assets." },
    ],
  },
  'runway': {
    overview: 'Runway offers AI-assisted creative tools for video generation and editing. It can help develop visual concepts or produce short clips from prompts and supported visual inputs.',
    example: 'Start with a clear scene description and a reference image if the chosen workflow supports it. Generate a short clip, inspect movement and continuity, then revise the prompt or edit the result.',
    check: 'Generation limits, credits, output length and commercial-use terms vary by feature and plan. Review every frame for distortions, continuity issues and unintended content.',
    faqs: [
      { question: 'Why can an AI video look inconsistent?', answer: 'Generated motion may change object details, faces, text or scene continuity between frames. Treat the result as a draft and inspect the full clip.' },
      { question: 'Can I use generated clips in client work?', answer: 'Check the current plan and content license, plus any rights involving people, brands, music or reference materials used in the project.' },
      { question: "What is text-to-video generation?", answer: "It creates a video clip from a written description. Results vary, so review motion and continuity and refine the clip before publishing." },
      { question: "Can I use generated clips commercially?", answer: "Check the current Runway plan and terms, including ownership, permitted use and restrictions on input materials or generated content." },
    ],
  },
  'grammarly': {
    overview: 'Grammarly provides writing feedback such as grammar, spelling, clarity and tone suggestions. It can help with proofreading, but the writer remains responsible for meaning, accuracy and voice.',
    example: 'Paste a paragraph and review each suggestion individually. Accept corrections that improve clarity while rejecting edits that change a technical term, name or intended tone.',
    check: 'Automated suggestions can miss context or introduce changes in meaning. Review privacy settings before submitting confidential, personal or unpublished material.',
    faqs: [
      { question: 'Should I accept every grammar suggestion?', answer: 'No. Read each suggestion in context. A tool may misunderstand specialized vocabulary, intentional style or the meaning of a sentence.' },
      { question: 'Can Grammarly write in my place?', answer: 'Writing assistance can suggest or generate text, but you should fact-check it, make sure it reflects your intent and follow any disclosure or academic rules that apply.' },
      { question: "Does Grammarly replace proofreading?", answer: "No. It can suggest changes to grammar, spelling, tone and clarity, but review each suggestion to preserve your meaning and voice." },
      { question: "Should I accept every writing suggestion?", answer: "No. Some suggestions may change nuance, terminology or style. Accept only edits that fit your audience and intended meaning." },
    ],
  },
  'deepl-write': {
    overview: 'DeepL Write helps revise wording, grammar and tone. It can be useful when a sentence feels awkward or when you want to compare alternative phrasing while retaining the original message.',
    example: 'Enter a short work email and compare a clearer or more formal alternative. Check that dates, commitments, names and technical details remain unchanged before sending.',
    check: 'Rewriting can subtly change certainty, politeness or meaning. Compare the revised text with the original and review current language support and privacy terms.',
    faqs: [
      { question: 'Does a rewrite always preserve my meaning?', answer: 'Not necessarily. Review changes to emphasis, certainty, technical vocabulary and commitments before using the revised version.' },
      { question: 'When should I use a translator instead?', answer: 'Use a translation service when you need to move text between languages. A writing assistant is primarily for improving wording in a supported language.' },
      { question: "What does DeepL Write change?", answer: "It suggests alternative wording and improvements to phrasing, fluency or tone. Choose revisions that preserve your intended meaning." },
      { question: "Can I paste confidential work into a writing assistant?", answer: "Check the service’s privacy terms and your organization’s data rules first. Do not submit sensitive text unless the use is permitted." },
    ],
  },
  'elevenlabs': {
    overview: 'ElevenLabs provides AI voice and audio tools, including text-to-speech workflows. It can help create narration drafts, voiceovers and spoken versions of written material.',
    example: 'Prepare a short script with clear punctuation, choose a permitted voice and language, generate a sample and listen for pronunciation, pacing and emphasis before producing a longer recording.',
    check: 'Voice cloning and synthetic voice use raise consent and rights issues. Use only voices and material you are authorized to use, and review the provider’s current terms and disclosure requirements.',
    faqs: [
      { question: 'How can I improve text-to-speech pronunciation?', answer: 'Use clear punctuation, spell out ambiguous abbreviations where needed and test names or specialist terms in a short sample before generating the full narration.' },
      { question: 'Can I clone someone else’s voice?', answer: 'Only use voice-cloning features with the required permission and in compliance with the provider’s rules and applicable law. Do not impersonate someone deceptively.' },
      { question: "What can ElevenLabs create?", answer: "Its tools may support text-to-speech, voice generation and other audio workflows. Features, languages and limits depend on the current service and plan." },
      { question: "Can I clone or imitate someone’s voice?", answer: "Only use voice data with informed permission and in accordance with law and platform rules. Never use voice generation to deceive or impersonate someone." },
    ],
  },
  'suno': {
    overview: 'Suno is an AI music-generation service that creates musical drafts from written descriptions and available controls. It can help explore song ideas, arrangements and styles.',
    example: 'Describe a broad genre, mood, tempo and instrumentation, then generate a short idea. Listen critically, revise the prompt and check the terms before distributing or monetizing a track.',
    check: 'Rights and permitted uses can depend on the account plan, creation date, input material and current terms. Avoid prompting for direct imitation of a living artist and verify licensing before commercial release.',
    faqs: [
      { question: 'Can I monetize every song generated with Suno?', answer: 'Do not assume so. Check the current plan-specific license and terms for the track, and consider any rights in uploaded lyrics, samples or other source material.' },
      { question: 'How can I get a more coherent result?', answer: 'Give a focused description of genre, mood, tempo, instrumentation and vocal approach. Keep contradictory instructions out of the prompt and iterate from a draft.' },
      { question: "How do I get a more specific result from a music prompt?", answer: "Describe genre, mood, tempo, instrumentation, vocal approach and song structure. Iterate on the prompt and review the result." },
      { question: "Can I publish or monetize music generated with Suno?", answer: "Rights and commercial-use permissions can depend on the plan and terms that applied when the track was created. Check official terms before distribution." },
    ],
  },
  'github-copilot': {
    overview: 'GitHub Copilot is an AI coding assistant that can suggest code and help explain or modify software in supported development environments. It can speed up routine work but does not replace code review.',
    example: 'Ask for a small function with its expected inputs and outputs, inspect the proposed code, add tests for normal and edge cases, then run the project’s checks before merging.',
    check: 'Generated code can contain bugs, insecure patterns or unsuitable dependencies. Review licensing and organization policies, never expose secrets in prompts, and test changes in your own environment.',
    faqs: [
      { question: 'Can Copilot-generated code be wrong?', answer: 'Yes. Treat suggestions as untrusted drafts, inspect the logic and dependencies, and run tests and security checks before using them.' },
      { question: 'Should I paste API keys into a coding assistant?', answer: 'No. Keep secrets out of prompts and source code. Use environment variables or a secrets manager and follow your organization’s data policies.' },
      { question: "What does GitHub Copilot help developers do?", answer: "It can suggest code, explain snippets and assist with development tasks in supported environments. Review suggestions for correctness and security." },
      { question: "Should I accept Copilot code suggestions automatically?", answer: "No. Test the code, inspect dependencies and check for security issues, licensing concerns and unintended behavior before merging." },
    ],
  },
  'cursor': {
    overview: 'Cursor is an AI-enabled code editor designed to help developers navigate, understand and change software projects. It can use project context to answer questions or propose edits across files.',
    example: 'Ask it to explain a specific component, then request a small isolated change. Inspect the diff, confirm only intended files changed and run the project’s tests before accepting the edit.',
    check: 'AI edits can affect more files than expected. Use version control, review diffs, protect secrets and check which project files or context are shared with enabled AI features.',
    faqs: [
      { question: 'Should I accept a multi-file change immediately?', answer: 'No. Review each changed file, check for unrelated edits and run tests. Keep a clean version-control checkpoint so you can revert safely.' },
      { question: 'Can Cursor understand an entire project?', answer: 'It can use indexed or selected project context, subject to settings and limits. Verify its assumptions against the actual code rather than treating its explanation as authoritative.' },
      { question: "How can Cursor help with an existing codebase?", answer: "It can assist with code navigation, explanations, edits and multi-file development. Review proposed changes and confirm they fit the project architecture." },
      { question: "Should I let an AI coding editor change files without review?", answer: "No. Inspect diffs, run tests and keep version-control checkpoints. Avoid granting access to secrets or sensitive files unnecessarily." },
    ],
  },
  'notion-ai': {
    overview: 'Notion AI adds writing, summarization and organization assistance to supported Notion workflows. It can help turn notes into drafts or make a large workspace easier to scan.',
    example: 'Select meeting notes and request a summary with decisions, owners and open questions. Compare the output with the notes so no commitment or action item is invented or omitted.',
    check: 'Availability depends on current plan and workspace settings. Respect workspace permissions and privacy rules, and verify summaries before sharing them as official records.',
    faqs: [
      { question: 'Can Notion AI create reliable meeting minutes?', answer: 'It can draft a summary from available notes, but it may omit context or misattribute an action. Have a participant verify decisions, owners and deadlines.' },
      { question: 'Will every workspace have the same AI features?', answer: 'No. Feature access can depend on plan, region, administrator settings and product changes. Check the workspace’s current plan and controls.' },
      { question: "What can Notion AI help with in a workspace?", answer: "Depending on current features, it can help summarize, draft, search or organize workspace information. Review outputs and permissions." },
      { question: "Should I use AI features with sensitive workspace information?", answer: "Check workspace permissions, product settings and current data terms before using AI with confidential or restricted information." },
    ],
  },
  'zapier': {
    overview: 'Zapier connects supported apps through automated workflows. A workflow usually starts with a trigger, then performs one or more actions when the trigger conditions are met.',
    example: 'A simple workflow might create a task when a new form response arrives. Test with sample data, confirm the correct fields map to the task and check what happens if an action fails.',
    check: 'Automations can move data between services and may create duplicate or unintended actions. Review permissions, task limits, error handling and data privacy before enabling a workflow.',
    faqs: [
      { question: 'What is a trigger in an automation?', answer: 'A trigger is the event that starts a workflow, such as a new form submission or a new record. Actions run after the trigger when the workflow conditions are met.' },
      { question: 'Why should I test an automation before turning it on?', answer: 'Testing helps catch incorrect field mappings, duplicate actions, missing permissions and unexpected data transfers before the workflow affects real records.' },
      { question: "What is the difference between a trigger and an action?", answer: "A trigger is the event that starts an automation, such as a new form submission. An action is the task the workflow performs afterward." },
      { question: "How can I prevent duplicate records in an automation?", answer: "Use lookup or deduplication steps where available, test with sample data and define what should happen when the same trigger occurs more than once." },
    ],
  },
};