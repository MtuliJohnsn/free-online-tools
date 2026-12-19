// Original long-form practice guides. Source URLs were checked during drafting.
// Fictional examples and calculated values are not reported measurements or external product tests.
export interface LearningGuide {
  slug: string;
  category: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  tools: [string, string][];
  sources: [string, string][];
}
export const LEARNING_GUIDES: LearningGuide[] = [
  {
    "slug": "qr-codes-that-scan",
    "category": "Digital files & visuals",
    "title": "Make a QR code that still scans after printing",
    "description": "A practical QR code printing workflow with original sizing examples, a reproducible scan-test matrix and guidance for static links and centered names.",
    "tools": [
      [
        "qr-code-generator",
        "QR Code Generator"
      ],
      [
        "image-compressor",
        "Image Compressor & Resizer"
      ]
    ],
    "sources": [
      [
        "DENSO WAVE: QR Code print area and quiet zone",
        "https://www.qrcode.com/en/howto/code.html/index.html"
      ],
      [
        "DENSO WAVE: error correction",
        "https://www.qrcode.com/en/about/error_correction.html"
      ],
      [
        "DENSO WAVE: common reading problems",
        "https://www.qrcode.com/en/howto/trouble.html/index.html"
      ]
    ],
    "intro": "Making a QR code is easy; making a poster or business card that a stranger can scan in imperfect light is a different problem. This guide shows how to plan the destination, select a size, detect problems with centered text and run a repeatable print check before paying for a batch. The numerical examples are hypothetical calculations, not advertised scanner performance or reported laboratory tests.",
    "sections": [
      {
        "heading": "Begin with the destination, not the design",
        "paragraphs": [
          "Imagine a neighborhood repair shop with a reception counter and a small stack of appointment cards. It wants customers to open its booking page without typing an address. The shop first lists three possible destinations: its homepage, a specific booking form, and a static page on the shop’s own domain that explains how to request an appointment. The third option may be easiest to maintain if the booking provider changes. The printed code can stay the same while the shop updates the page on its own domain. This requires keeping the domain and route working; it is not a feature of the QR image itself.",
          "Choose a link you control where possible. Open it in a private browser window, confirm that it works without the owner's administrative login and check that it leads to the page you intend. Do not include a private token, a preview URL or a URL containing customer information. HTTPS is a sensible default. Keep a human-readable destination beneath the code, so someone whose camera does not scan can still complete the task. A label such as 'Request an appointment' conveys what will happen more clearly than 'Scan me'.",
          "The HABARI generator also accepts text, guest Wi-Fi details, a WhatsApp contact number and a vCard contact. The printed name is an image decoration, not the encoded destination. Anyone can inspect a static code; it is not encryption. A guest Wi-Fi code therefore belongs where the owner intentionally shares guest credentials, not on a sign that grants access to an internal network. Make a separate design for each task; a single code should have a clear purpose."
        ]
      },
      {
        "heading": "Count the available printing space",
        "paragraphs": [
          "QR patterns are built from square units called modules. The three prominent location patterns help a compatible scanner orient the symbol. A clean border of four modules on each edge helps it distinguish the pattern from its surroundings, as DENSO WAVE explains in its guidance on printing. Consider the full square including the border, not just its black marks.",
          "Here is a sizing exercise for an imaginary version 3 symbol with 29 modules across its data area. Add eight modules for both margins, giving 37 modules across the entire image. If the printed square is 30 millimeters wide, each module occupies approximately 30 divided by 37, or 0.81 millimeters. At 20 millimeters the module width falls to about 0.54 millimeters. The narrower print gives the camera less physical detail to resolve at the same distance. These numbers illustrate geometry, not a universal minimum module size or guaranteed scanning distance.",
          "Repeat the arithmetic for an imaginary 41-module symbol: the complete width is 49 modules, giving 0.61 millimeters per module at 30 millimeters overall. The same sign area can hold more modules, but each has to be smaller. A long destination, detailed contact card or higher correction level can increase symbol density. That is why a code exported at the same number of pixels does not necessarily have the same physical readability. Start with a manageable destination and leave room to make the entire square larger if its pattern is dense.",
          "Print resolution is another constraint. A 30 millimeter square is about 1.18 inches. At a nominal 300 dots per inch, that corresponds to roughly 354 printer dots across. A 37-module symbol would have about 9.6 dots per module on average if scaled to that physical area. Printer settings, resampling, dot spread, paper texture and the actual module grid change the real result. Avoid treating this calculation as a printer calibration. Test the exported file at the real size and use the print preview to avoid unintentional scaling."
        ]
      },
      {
        "heading": "Generate an unmodified reference first",
        "paragraphs": [
          "Open the HABARI QR generator, choose Website URL and enter the public sample https://habari.uk. Leave the name field blank. Choose a larger PNG export if the print workflow permits it; do not mistake pixel dimensions for physical dimensions. Download the original and treat it as your control. Check that it displays sharp black squares, a white margin and no overlaid graphic. Scan it from the screen with a separate device and compare the complete destination with the address you entered.",
          "Only after the plain image works should you create a named variant. Use a short label such as SHOP, choose a dark name color against the white center background, then check the resulting image. HABARI uses higher correction for named codes and checks the output locally. Higher correction provides some capacity to recover damaged codewords, but this capacity is not permission to cover a fixed percentage of the square. Interference in the wrong location, insufficient contrast, a poor print, or a dense symbol can still prevent a scan. The manufacturer's reading guidance specifically warns about overlapping letters and graphics.",
          "Save both generated files under distinct names. Do not reopen the QR PNG in a photo editor and apply a blur, shadow, grain, colored gradient or lossy compression. Place the PNG as a square object and preserve the complete white border. If the original is too small for a large poster, regenerate it instead of repeatedly resizing an already altered image. A design that leaves plenty of white margin is more robust than one surrounded closely by text, photographs or a patterned frame."
        ]
      },
      {
        "heading": "Run the six-cell print test",
        "paragraphs": [
          "The following is an original worksheet, designed for a small-business owner rather than a formal laboratory. Print two variations at three sizes on a sheet of the paper you intend to use. Use hypothetical square widths of 20, 30 and 40 millimeters if those fit your layout. In each row put a plain code on the left and a named code on the right. Mark the sizes in a safe area outside the white margins. Keep the URL identical across every cell so the comparison does not confound destination length with design.",
          "Use at least two available camera devices, preferably not identical. Start in ordinary indoor light. For each cell, point the device at the printed card from a comfortable reading position, wait for a link preview, and record the decoded destination rather than merely whether a banner appears. Repeat in the location where customers will see the code, such as a counter with overhead glare. A successful decode with the wrong address is a failure, not a partial pass.",
          "A useful record is a grid with columns for sample, size, device, setting, destination and result. For example, record 'Plain / 30 mm / phone A / counter light / correct URL / pass'. The words illustrate a record format; no physical trial is reported here. If the named 20 millimeter version fails but the plain version passes, first remove the name, then try a larger export or physical size rather than adding more decorative elements. If both fail, inspect the border, contrast, printer scaling and destination length. Choose only an option that works across your own representative checks. Reprint a final proof after any design change."
        ]
      },
      {
        "heading": "Separate a scan problem from a website problem",
        "paragraphs": [
          "A camera can correctly decode a URL that returns a broken page. Conversely, the website can be healthy even when the printed symbol is unreadable. Diagnose the stages separately: is there a scan preview; does its text match the intended address; does the browser open the correct page; and can a visitor complete the advertised action? Test the link directly if the last two checks fail. That avoids redesigning a perfectly valid code to fix a web routing issue.",
          "A static QR code generally does not expire on a schedule. However, the resource it refers to can disappear, move, or require sign-in. Keep a record of what each production code encodes, where it was placed, and when its link was last checked. For physical cards, keep the original PNG and a printable source document. Before reordering, repeat the no-login destination check and confirm the page still describes the intended service.",
          "If you are comparing named and plain codes, explain failures honestly. Report the printer, paper, sizes, scanner devices and observations; do not infer that one successful scan guarantees another camera will recognize the symbol. This is particularly important for posters used by members of the public, since the most convenient design for you might not be accessible to their device."
        ]
      },
      {
        "heading": "Before sending your design to print",
        "paragraphs": [
          "Use this short acceptance checklist: the destination is public and correct; the label explains the purpose; every edge has its blank margin; the pattern is dark on white and is square; the final artwork has been scanned at its actual physical size; and the literal URL or another route to the same action is printed nearby. If any check fails, fix it before ordering a large batch.",
          "For a customer-facing menu, appointment page or contact card, start with the plain version whenever there is limited printing space. The centered name can be useful for identification, but successful access matters more than decoration. A short, descriptive label beside an untouched code is often the simplest compromise. The final decision should come from your physical proof, not an online image preview."
        ]
      }
    ]
  },
  {
    "slug": "json-validation-with-real-examples",
    "category": "Digital workflows",
    "title": "Validate JSON without losing important data",
    "description": "Use original sample records to understand JSON syntax, types, duplicate keys, large identifiers, formatting and schema checks before importing data.",
    "tools": [
      [
        "json-formatter",
        "JSON Formatter & Validator"
      ],
      [
        "text-diff-checker",
        "Text Diff Checker"
      ],
      [
        "json-to-csv-converter",
        "JSON to CSV Converter"
      ],
      [
        "ai-jsonl-validator",
        "JSONL Validator"
      ]
    ],
    "sources": [
      [
        "IETF RFC 8259: JSON data interchange format",
        "https://datatracker.ietf.org/doc/rfc8259/"
      ]
    ],
    "intro": "A JSON formatting tool makes structured data easier to read, but successful formatting is only the first stage of checking a file. This guide uses small fictional inventory records to show how to distinguish syntax, data types, numerical precision and business rules. You can reproduce every example in a browser without a private account, a production dataset or a paid API.",
    "sections": [
      {
        "heading": "Establish the shape of your data before editing",
        "paragraphs": [
          "Imagine a small stationery shop exporting its product list to an inventory system. It needs a stock keeping identifier, the product name, the number of items available, whether the item can be sold, and an optional category. Choose the meaning of each field before starting. For this exercise, the stock keeping identifier is arbitrary text, quantity is a nonnegative whole number, active is a boolean, and category is either text or null. These are fictional requirements, not a schema imposed by all inventory programs.",
          "A single valid JSON object could contain the following fields: {\"sku\":\"00123\",\"name\":\"Blue notebook\",\"qty\":12,\"active\":true,\"category\":null}. Open HABARI’s JSON formatter, paste that example and select Format. The output should use indentation and keep the quotes around the identifier and name, but not around the integer and true. Compare the result with the input rather than assuming the extra whitespace indicates that everything is correct.",
          "The object holds named fields. An array is an ordered list and could hold a collection of inventory objects. Use a list when order or repetition matters; use distinct names for fields inside each object. An application might require the entire document to be an array, or it might require an object with an items key containing the array. Both shapes can be valid JSON, but they are not interchangeable. When a program rejects a formatted file, inspect what shape its own documentation expects before changing the data."
        ]
      },
      {
        "heading": "Make a small controlled error and explain it",
        "paragraphs": [
          "Start with the sample object. Add a comma after the final null, immediately before the closing curly bracket. The result is invalid JSON under the interchange format described in RFC 8259. Paste it into HABARI’s formatter. You should see a syntax error instead of formatted output. Remove only that comma and check that the original example works again. Keeping all other characters fixed makes it easy to identify the cause of the error.",
          "There are other common mistakes: an unquoted property name, single quotes around a string, a capitalized boolean or an unescaped double quote inside a string. These may resemble syntax accepted in a programming language or another data format, but they do not follow ordinary JSON grammar. For a simple test, rename \"qty\" to qty without surrounding quotes. The parser should reject it. Return the quotes and verify that it accepts the object again.",
          "When a parser reports a character position, look just before the indicated location. Sometimes the unexpected token is the first point at which the parser can no longer make sense of what it has already read, rather than the exact character you must change. A missing quotation mark earlier in the record can make the rest appear confusing. Copy a short reproducible sample, remove irrelevant fields, and correct one change at a time. Do not share production secrets, passwords, personal records or access tokens while asking someone else for help.",
          "A well-formed file is not the same as a correct inventory import. The value -3 can be a valid JSON number but would violate this example’s nonnegative-quantity rule. It is helpful to classify an issue in writing: syntax error, wrong type, missing required field, unsupported value, or unexpected record. This makes it easier for whoever fixes the problem to know whether to change the file or the receiving application."
        ]
      },
      {
        "heading": "Preserve the difference between a number and a string",
        "paragraphs": [
          "Consider two records: {\"sku\":\"00123\",\"qty\":12} and {\"sku\":123,\"qty\":\"12\"}. Both parse. In the second, the SKU no longer preserves the leading zeros and the quantity is text. A spreadsheet or importer might convert the text to a number automatically, or it might treat it as an error. Neither behavior is safe to assume. A stock identifier is not an amount you add or average, so representing the SKU as text follows its purpose. A quantity is intended for arithmetic, so the number is appropriate when the schema calls for it.",
          "Now use the sample identifier \"9007199254740993\". The quoted version is a string and does not require numerical arithmetic. Remove its quotes and it becomes a number beyond the safe range for exact integer handling in JavaScript. RFC 8259 discusses interoperability constraints on numbers. The HABARI formatter checks and rejects numbers that parse beyond the safe JavaScript integer range. That safeguard matters because parsing and serializing an oversized number could otherwise quietly alter an identifier. If your original document already stored such an identifier unquoted, refer back to the source rather than assuming a rounded value can recover the original.",
          "Floating-point values also need care. The formatter is not a decimal arithmetic engine. For prices, decide whether the target schema expects a decimal string, integer cents, or a numeric amount, and confirm its rounding policy. For example, a hypothetical price of $3.99 can be represented as 399 cents in a system that explicitly expects cents. If another system expects dollars and you pass 399, a valid number creates a serious semantic error. Describe the unit beside the field in your integration notes."
        ]
      },
      {
        "heading": "Detect ambiguous records before prettifying",
        "paragraphs": [
          "Here is a useful third test fixture: {\"qty\":12,\"qty\":3,\"sku\":\"00123\"}. It contains two fields named qty. RFC 8259 recommends unique names within an object because receiving implementations can disagree about duplicated names. JavaScript’s ordinary JSON parser keeps the later value for this example. The current HABARI formatter uses that parser, so a formatted result may show only qty equal to 3. Successful formatting does not establish that the input contained no duplicate names.",
          "To avoid losing information, preserve an untouched copy of the original export and compare it with the formatted result. Confirm that the number and names of meaningful fields match expectations. A dedicated duplicate-key check in your receiving system is appropriate when records originate from untrusted or uncertain sources. Do not try to detect all duplicate keys with a simple search and replace: quoted text, nested objects and escaping complicate the task. When you find two conflicting quantities, resolve them against the original inventory record, not based on which appeared later.",
          "Formatting can also normalize whitespace or other textual details without changing the parsed content. Never use the formatter to rewrite a signed message, exact-byte checksum input or a file whose original representation is required. Compare data values separately from bytes. Save a formatted working copy with a new filename and keep the source for any process that requires exact preservation."
        ]
      },
      {
        "heading": "Check an array using a reconciliation worksheet",
        "paragraphs": [
          "Prepare a fictional three-product array: [{\"sku\":\"A-01\",\"qty\":12},{\"sku\":\"A-02\",\"qty\":0},{\"sku\":\"B-01\",\"qty\":7}]. Before converting the sample to a tabular format, write three expected totals: number of records 3, quantity total 19, and zero-stock records 1. These are independent arithmetic checks. Then format the array, convert a copy using HABARI’s JSON to CSV tool if the shape is supported, and compare the resulting three product rows with your original expectations. A format conversion is not necessarily reversible: CSV text columns do not automatically preserve JSON booleans, nulls, arrays or numeric types.",
          "This reconciliation catches problems that a syntax checker cannot. A truncated export may retain a perfectly valid array containing just two records. If A-02 disappears, the total quantity remains 19 because it had zero stock, but your record count and zero-stock count show a mismatch. Counting rows alone is insufficient too: two identical rows could replace different products without changing the total row count. For real data, check the unique identifiers and field types as well as totals.",
          "If the source uses JSON Lines, where each line contains a separate record, keep that distinction in mind. A sequence of separate objects on separate lines is generally not one ordinary JSON document. Use the JSONL validator for a basic line-level check, and confirm the receiving application’s particular record rules. Avoid wrapping records in brackets merely to silence an error if the destination expects line-delimited data."
        ]
      },
      {
        "heading": "An acceptance checklist for your next import",
        "paragraphs": [
          "Before passing a file to another system, keep the original, confirm the expected document shape, validate the syntax, inspect quoted identifiers and numeric fields, resolve duplicate names, and reconcile counts and sums. Check missing values and units against the receiving application’s schema. Finally run a small test import into a safe destination with a handful of fictional records. If the output fails, preserve the sample and report the expected and actual result.",
          "HABARI’s browser formatter is useful for examining and transforming local test data. It does not understand your inventory rules, guarantee exact representation of every valid number, validate a target application's business logic, or prove that the original export is complete. Treat it as one deliberate step in a larger verification workflow."
        ]
      }
    ]
  },
  {
    "slug": "build-a-vocabulary-flashcard-system",
    "category": "Study & learning",
    "title": "Build a vocabulary flashcard system that tests understanding",
    "description": "An original seven-day vocabulary practice routine with example cards, context challenges, review intervals and a reproducible self-check worksheet.",
    "tools": [
      [
        "english-vocabulary-quiz",
        "English Vocabulary Quiz"
      ],
      [
        "flashcard-study",
        "Flashcard Study Tool"
      ],
      [
        "focus-timer",
        "Focus & Break Timer"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "US Institute of Education Sciences: Organizing instruction and study to improve student learning",
        "https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published"
      ]
    ],
    "intro": "Remembering a definition long enough to click an answer is different from being able to use a word accurately in conversation, writing or an exam. This guide gives you a small, repeatable vocabulary routine that combines active recall, examples in context and spaced review. The sample cards, tasks and scoring sheet are original practice material. The schedule is an illustrative starting point, not a research-backed prescription for every learner or a promise of improved scores.",
    "sections": [
      {
        "heading": "Choose one learning target and write a precise card",
        "paragraphs": [
          "Suppose you are preparing for a course in which weekly reading uses academic words such as mitigate, corroborate and ambiguous. A useful goal is not simply to memorize twenty definitions. It is to recognize the meaning of unfamiliar words in a new sentence and use them accurately in your own explanation. Start with six to ten words drawn from a text you are allowed to study. Write down the sentence that gave each word its meaning, or create a fictional sentence if you cannot share the original source.",
          "Make one card per specific sense of a word. On the front, write a question that requires a response. On the back, include a concise definition, an example and, if helpful, a tempting incorrect alternative. For instance, the front might read: 'The extra barriers mitigate the effects of traffic noise. What does mitigate mean here?' The back could read: 'Reduce the severity or impact of something. The barriers do not necessarily eliminate all the noise.' If a card asks three unrelated questions, split it into three. A learner who knows two answers and misses the third otherwise has no clear way to score it.",
          "Words can have more than one sense. Context indicates which sense is relevant. When a new reading contains an unfamiliar meaning, create a second card rather than changing the original without explanation. Include your own sentence, not just a string of similar words. If you confuse mitigate with prevent, write a counterexample: 'The backup plan mitigated the disruption, but the disruption still happened.' This gives your future self something concrete to remember when the words look deceptively similar."
        ]
      },
      {
        "heading": "Create six cards you can use immediately",
        "paragraphs": [
          "Here is a starter set with six words and original short scenarios. Card 1 — Mitigate: 'The editor moved the deadline to reduce the effect of a printing delay.' Answer: mitigate means lessen a harmful effect or its severity, not necessarily remove it. Card 2 — Corroborate: 'The delivery receipt and the tracking photograph supported the same claim.' Answer: corroborate means provide additional evidence that supports a statement. It does not mean prove every detail of a broader story.",
          "Card 3 — Equivocal: 'Asked whether she supported the proposal, the chair said it had several merits and would need further thought.' Answer: an equivocal response is ambiguous or noncommittal. The sentence does not establish that the chair was deliberately dishonest. Card 4 — Disparate: 'A committee considered three plans from groups with very different goals.' Answer: disparate means markedly different in nature. It is not the same as desperate, which refers to urgency or hopelessness.",
          "Card 5 — Inference: 'Three empty desks and a note saying class was canceled led Noor to conclude that the students had gone home.' Answer: an inference is a conclusion drawn from evidence or reasoning; it may be mistaken if the evidence is incomplete. Card 6 — Salient: 'The report has many details, but the most relevant point for the decision is the delivery date.' Answer: salient means especially noticeable or important in the situation. It does not mean secret or necessarily the longest part of a report.",
          "Enter the questions on the front of cards in HABARI’s Flashcard Study Tool and answers on the back. If you use the bulk entry feature, separate front from back according to the format shown in the interface. It is better to create six good cards with clear questions than to fill a deck with dozens of ambiguous fragments. Check the preview and revise any card whose front accidentally gives the definition away."
        ]
      },
      {
        "heading": "Practice retrieval rather than recognition alone",
        "paragraphs": [
          "Use the flashcard deck in a way that requires thinking before seeing the answer. Read the front, cover or leave the back hidden, and say or write a definition in your own words. Reveal the answer only after attempting it. Compare the essential meaning rather than checking whether you reproduced the exact wording. A synonym can be sufficient if it captures the meaning and fits the context, but a vague answer such as 'make something better' may not distinguish mitigate from solve or optimize.",
          "The Institute of Education Sciences practice guide on learning recommends using quizzes to revisit key content and spreading study across time. These recommendations motivate the routine here: retrieving a word repeatedly over separate sessions gives you a chance to discover which meanings remain accessible after time has passed. The guide does not establish a precise seven-day schedule for this particular deck. Treat the schedule as a manageable example and adjust the intervals depending on how well you remember the words.",
          "Use three categories in your notes: correct and precise, partially correct, and incorrect or blank. In a first session, a learner who recalls four words precisely, gives a vague definition for one, and forgets one has four precise responses out of six. Record that as 4/6, not 5/6 simply because the partial answer felt familiar. The flashcard tool’s known and study-again buttons can be used conservatively: if you are not sure the definition fits the sentence, choose study again. Keep the three-way detail in a separate note if you want it."
        ]
      },
      {
        "heading": "Use a seven-day practice schedule",
        "paragraphs": [
          "Day one: make the six cards, read their answers and take a recall round. Spend time fixing unclear card wording. Day two: shuffle the cards and try all six again without reading the answers first. Date your score and make one new sentence for each missed word. Day three: use the English Vocabulary Quiz for a short round at a suitable difficulty. Record two words you missed or recognized only vaguely, and create cards for them if they support your actual learning goal.",
          "Day four: return to the original six; keep newly added words in a separate deck or mark them in your notes. Revisit the doubtful items first, but still test some words you believed you knew. Day five: skip the old deck or practice a different topic so you are not simply rehearsing the same recent responses. Day six: attempt the mixed context exercise below. Day seven: recall all six words in a new order without notes, then compare the results with day one. This schedule can be shortened, lengthened or repeated. The important point is separating sessions and adjusting review to observed difficulties.",
          "Set a short timer if it helps sustain attention, but do not race through a card just to improve a time measurement. Take a break when attention fades. A score achieved by recognizing the answer immediately after reading it is less informative than a later attempt with the answer hidden. Keep records on your own device if you choose to save the deck. Saved browser data is not a substitute for a backup: a device change, cleared site data or private browsing can remove it."
        ]
      },
      {
        "heading": "Try an original context challenge",
        "paragraphs": [
          "For each sentence, supply the best matching word from the six-card set before reading the choices or answers. (1) 'Installing a second internet connection can ___ the impact of an outage, though interruptions may still occur.' (2) 'The signed inventory record helps ___ the manager’s claim about the number of items delivered.' (3) 'The reply neither confirmed nor denied attendance and was deliberately ___. ' (4) 'The two reports address ___ topics: one discusses classroom design, the other freight scheduling.' (5) 'Seeing wet umbrellas outside, Lila made the ___ that rain had fallen recently.' (6) 'The most ___ detail in the invitation is the changed location; it is what attendees need to notice first.'",
          "The expected words are mitigate, corroborate, equivocal, disparate, inference and salient, respectively. Read each full sentence after filling the blank. If you used a different word, ask whether it has precisely the same grammatical role and conveys the intended meaning. For example, prevent is too strong in the first case because interruptions are still possible. Verify the distinction by explaining it, not just by replacing an incorrect term.",
          "A second challenge is to write a new sentence for each word that is not a slight variation of the prompt. Imagine using salient in a meeting note: 'Of the twelve proposed changes, the salient point for today is the new safety deadline.' For corroborate, imagine finding a dated photograph that supports a stated event without proving every surrounding claim. If you struggle to invent a new context, that is useful evidence about what to study next. Reopen the card and add a contrasting example."
        ]
      },
      {
        "heading": "Evaluate your own progress honestly",
        "paragraphs": [
          "Make a simple log with date, word count attempted, precise responses and one recurring difficulty. In this hypothetical sample, day one has 3/6 precise, day two has 4/6, and day seven has 5/6. The difference between day one and day seven is two additional precise responses. This is an illustrative record, not an observed study or evidence of a particular teaching effect. If the score falls after several days, it does not mean that all previous study was wasted. It identifies the words that need another round.",
          "Distinguish a recognition quiz from a recall test. Multiple-choice questions offer candidate meanings, while a flashcard can ask you to supply one without hints. Follow a correct multiple-choice answer with a sentence-writing task if your goal is to use the word. In the HABARI quiz, the supplied explanations are a starting point for review; a score is informal and not a language qualification. For an exam, use the official course material and any published assessment guidance as your authority.",
          "The routine ends when the deck is useful, not when a streak reaches a particular number. Keep cards for words that you continue to encounter and remove ones that no longer serve your plan. Keep the answer precise, vary the context, and occasionally retest a word after a longer delay. This approach makes the study tool part of a learning workflow rather than another place to collect unused lists."
        ]
      }
    ]
  },
  {
    "slug": "convert-word-to-pdf-and-check-layout",
    "category": "Digital files & visuals",
    "title": "Convert Word to PDF and verify page layout before sharing",
    "description": "Choose the right Word-to-PDF workflow, use an original three-page test document, and check layout, text, accessibility and the final export.",
    "intro": "A PDF is useful only if the person receiving it can read the intended document. Converting a Word file to PDF sounds like one step, but a successful download does not tell you whether a table survived, a heading moved to a different page, or a private comment was included. This guide separates two different jobs: recovering the plain text of a DOCX file and preserving the layout of a finished document. The example is a fictional event handout that you can recreate with your own non-sensitive test data. No paid converter is necessary for the exercise.",
    "sections": [
      {
        "heading": "Start with the delivery requirement, not the file extension",
        "paragraphs": [
          "Suppose a community workshop coordinator asks you for a three-page event handout. Page one lists the agenda, page two contains a schedule table, and page three gives the location and preparation instructions. The coordinator will forward your PDF to sixty participants and print a few copies. In that situation the position of table entries, page breaks and directions matters. A plain-text copy would communicate some information, but it would not serve as the finished handout.",
          "On the other hand, imagine that you received a DOCX containing notes that you need to read on a device without Word. The original decorative layout does not matter, but recovering every paragraph does. In this case the HABARI Word to PDF tool can extract editable plain text and open a simple browser print view. Those are different deliverables. Decide which one the recipient needs before uploading, extracting or printing anything.",
          "Write a one-sentence acceptance rule: the finished file must contain all three pages in the agreed order, show the complete schedule, and open without the editable source document. If the deliverable is text only, change the rule to include every required sentence in the same logical order. This small decision prevents a common mistake: judging a text extraction tool by fidelity to a layout it was never designed to reproduce."
        ]
      },
      {
        "heading": "Build a small document that exposes conversion problems",
        "paragraphs": [
          "For a reproducible test, create a new fictional Word document titled Cedar Workshop — Participant Notes. On page one, type a two-line heading and an agenda with three time slots: 09:00 welcome, 09:15 demonstration and 09:45 questions. Add a footer that reads Participant copy. Insert an explicit page break before the schedule rather than repeatedly pressing Enter. That gives you an intended boundary that you can check after conversion.",
          "On the second page, insert a table with three columns labeled Station, Start and Materials. Enter the rows A, 09:15, Paper; B, 09:30, Markers; and C, 09:45, None. Make the last column unusually narrow, then adjust it until each value is readable in the original. Add a second paragraph below it: Bring a notebook, and leave the original sign-in sheet with the coordinator. On page three, enter Room 204, North Entrance, followed by two short instructions. Include a deliberately long word or phrase at the end of a line, such as Registration confirmation reference.",
          "Create a list of five things to inspect: heading line breaks, the page break before the table, three correct row associations, the footer and the final sentence. Add a harmless comment such as Draft note: confirm room number. Do not use real phone numbers or addresses. Save one copy as cedar-workshop-test.docx. This fixture is small enough to inspect entirely, yet tests more than a single paragraph would.",
          "Before you convert, resolve or remove the fictional comment in the approved copy. The exercise should distinguish an editorial item intended only for the author from information actually intended for readers. Keep the original test copy so that you can compare it with both methods below."
        ]
      },
      {
        "heading": "Method A: export when the document layout must survive",
        "paragraphs": [
          "Use a document editor that understands the original Word file and can export a PDF. Microsoft documents the PDF export options for its Office applications, including options for selecting pages and retaining document structure where supported. The exact menu can vary by edition, but a PDF export or save-as command is preferable to recovering only the text when the table, visual grouping and pagination are part of the assignment.",
          "In the document editor, inspect the approved copy first. Check that the paper size is suitable for the recipient: for example, Letter if that is what the printer uses, or A4 if requested. Look at the first and last page in the preview rather than assuming the source has exactly three pages just because you inserted two page breaks. A table may continue onto another page if it is too tall. Adjust the source rather than trying to hide an overflow after export.",
          "Save the exported document under a separate filename such as cedar-workshop-participants-v01.pdf. Open that PDF independently, not just in the export preview. Verify three expected pages, the station rows and the room number. Select the words North Entrance with your cursor if the viewer supports text selection. Then search for Registration confirmation reference. Text search is not a complete accessibility test, but it catches some failures that a thumbnail cannot reveal.",
          "If the export contains tracked changes or comment balloons unintentionally, return to the source and correct the review settings before exporting again. Never assume that a file ending in .pdf automatically protects notes, hidden information or the source content. If you must publish a genuinely confidential document, follow your organization's approved review and redaction procedure."
        ]
      },
      {
        "heading": "Method B: use HABARI for a plain-text deliverable",
        "paragraphs": [
          "Open the HABARI Word to PDF converter in your browser. Choose the test .docx file or paste the text yourself. The tool accepts a nonempty DOCX up to 15 MB, with a limit of 200,000 extracted characters. Older DOC files and password-protected documents are not supported. Extraction takes place locally rather than requiring you to send the document to a conversion server. These limits describe the tool, not the capabilities of all Word converters.",
          "Review the editable text box. Find each of the three agenda times and the room information. Check the sequence of the station values: A must remain associated with 09:15 and Paper. The original table structure, fonts, images, footer placement and exact pagination are not preserved. If table extraction makes a relationship ambiguous, rewrite the schedule as three explicit sentences, such as Station A starts at 09:15 and requires paper. That deliberate transformation produces a more understandable text deliverable.",
          "Use Open print / PDF view and choose the browser's Save as PDF option if available. Some browser or device configurations may block the print window or offer a different print experience. In that case, use Download text and open the text in a suitable document editor. Save the plain-text result under cedar-workshop-text-v01 rather than reusing the layout-preserving filename. This avoids accidentally sending the wrong file because the names look identical.",
          "The expected difference in our fictional fixture is that the editor export can retain the three-page design, while the text route intentionally gives you editable content without the original page structure. Compare those files against their own acceptance rules. A text-based print view is not a failed layout-preserving export; it is useful for a different job."
        ]
      },
      {
        "heading": "Inspect the recipient's copy at two reading sizes",
        "paragraphs": [
          "Open the final PDF at ordinary laptop viewing size, then zoom in or use a narrow mobile viewer. Start with the page count and heading order. In the schedule, inspect the three station, time and material associations individually. Check that text is not clipped at the right margin. Look for blank extra pages and a dangling heading at the bottom of a page. At the end, read the final instruction aloud or compare it line by line with the approved source.",
          "If the receiving audience includes people who use assistive technology, use an export method that supports structured accessible PDFs. In the source, use meaningful heading styles and describe important images. Check the reading order and table structure with appropriate accessibility tools; simply searching for text or selecting a sentence does not establish accessibility. If your requirements are formal, use the recipient's stated accessibility acceptance process instead of relying on the browser print output.",
          "Record a tiny release log: file cedar-workshop-participants-v01.pdf; expected pages 3; actual pages recorded after opening; table association pass or fail; room number checked; draft notes checked; reviewer and date. A second reader can confirm the file, not merely the Word original. Re-export with a new version if any check fails. This gives you a repeatable way to catch the easy-to-miss difference between a conversion completing and a deliverable being correct."
        ]
      },
      {
        "heading": "What to do when a conversion looks wrong",
        "paragraphs": [
          "If an extra page appears, inspect the document editor's page preview, paragraph spacing and table placement. If an image or table disappears in the HABARI output, switch to the layout-preserving editor export; refreshing the text extractor will not recreate formatting that the method intentionally discards. If an older DOC file cannot be opened, use a trusted compatible editor to save a new DOCX or export the original directly rather than renaming the extension.",
          "If the PDF is intended for a prescribed upload form, check the actual file size and format requirements before sending it. Do not reduce image quality automatically if the document contains small text in diagrams. Finally, keep the editable version in the approved working folder and the checked PDF in a release folder. A recipient can then receive the appropriate file without needing access to all your drafts. The release log, miniature test fixture and two separate workflows are reusable whenever you convert a handout, application or report."
        ]
      }
    ],
    "tools": [
      [
        "word-to-pdf-converter",
        "Word to PDF Converter"
      ],
      [
        "pdf-tools",
        "PDF Tools"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "Microsoft Support — Office PDF export options",
        "https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps"
      ]
    ]
  },
  {
    "slug": "merge-pdf-pages-without-mixing-documents",
    "category": "Digital files & visuals",
    "title": "Merge PDF pages without mixing confidential documents",
    "description": "Build and verify a PDF packet using original sample files, a page manifest, extraction and rotation checks, and safe document-handling boundaries.",
    "intro": "When you combine several PDFs, the correct output is not simply a file that opens. The pages must belong to the right recipient, occur in the intended order, and contain nothing that should have stayed out of the packet. This walkthrough uses a fictional training coordinator preparing a handout for volunteers. It includes a page manifest, a miniature test you can reproduce and a method for checking the exported packet. Use only harmless test files for the practice exercise; real confidential documents may require an approved local workflow and specialized security controls.",
    "sections": [
      {
        "heading": "Give every packet an audience and a page manifest",
        "paragraphs": [
          "Imagine three source files in a folder: 01-welcome.pdf with two pages, 02-station-guide.pdf with three pages, and 03-coordinator-notes.pdf with two pages. The welcome file contains an introduction followed by a volunteer checklist. The station guide includes an overview, a simple room sketch and a break schedule. The coordinator notes contain fictional internal planning information that should not appear in the volunteer packet. The audience is volunteers, not coordinators, and therefore the intended packet has five pages rather than seven.",
          "Write a manifest before opening a PDF tool. For output page one, use welcome page one, expected heading Welcome to Cedar Workshop. For page two, use welcome page two, expected heading Volunteer checklist. Pages three, four and five come from station guide pages one, two and three, expected headings Station overview, Room sketch and Break schedule. The coordinator notes are explicitly excluded. The manifest is a short description of the release requirement, not a record of personal information.",
          "The crucial number is the expected output page count, five. It comes from the selected page ranges in the manifest, not from whatever the tool happens to report when you download the result. A packet with five pages might still be wrong if a page was duplicated or substituted, which is why the heading and source location are equally important. If you need to retain different packets for different recipients, create a separate manifest for each before you process files."
        ]
      },
      {
        "heading": "Make a safe practice fixture with unmistakable page labels",
        "paragraphs": [
          "Create two text documents with the headings named above. Insert a page break for each new page and print or export them as the example PDFs. At the bottom of every page, add a large harmless identifier, W1, W2, S1, S2 or S3. In the third test document, use the identifiers C1 and C2 and the clearly fictional phrase INTERNAL DEMO ONLY. Export all three documents and store them in a practice folder. Check each PDF independently; the first should have two pages, the second three, and the third two.",
          "If your editor inserts an unexpected blank page, correct the fixture before continuing. A page count that differs from the plan is not something to silently accommodate because it defeats the purpose of a reproducible exercise. If page labels appear split between pages, reduce their size or move them earlier. The identifiers are simply visible anchors that make it possible to verify the packet regardless of layout, without depending on the filename printed by a particular PDF reader.",
          "You can perform a second version of the exercise with the files deliberately selected in the opposite order. The expected incorrect sequence is S1, S2, S3, W1, W2, even though the output may still contain exactly five pages. Knowing in advance what a wrong sequence looks like makes the check much more effective than vaguely looking for anomalies."
        ]
      },
      {
        "heading": "Merge only approved source files",
        "paragraphs": [
          "Open HABARI PDF Tools and select Merge PDFs. Select 01-welcome.pdf and 02-station-guide.pdf, not the entire folder. Inspect the displayed names and use the up and down buttons to place the welcome file first. Then start the merge. The current tool runs processing in the browser and accepts standard unencrypted PDFs, with up to ten source files, 50 MB combined size, and a maximum of 500 total pages. Do not treat those limits as a promise about how much memory every phone can spare.",
          "Wait for the output page count and compare it with the expected five. Download the result, then assign a clear filename such as cedar-volunteer-packet-v01.pdf. The tool's generic download name is useful for the immediate operation but does not identify the intended recipient. Open the saved file in a separate viewer and verify W1, W2, S1, S2, S3 in order. Search for INTERNAL DEMO ONLY as an extra check; it must not appear.",
          "The check is stronger if you also inspect a thumbnail overview to identify duplicated or blank pages, then open each page at readable zoom. In our five-page fixture, checking every page costs little. For a long real packet, a documented manifest and a second reviewer can help manage the workload. Do not settle for a quick scan of the first page when the sensitive material may be buried at the end.",
          "If the tool reports a damaged or encrypted file, return to the authorized source or ask the sender for an approved unencrypted copy suitable for this purpose. Renaming a file or repeatedly attempting the same operation is not a repair strategy. Password protection, electronic signatures, interactive forms and navigation structures are separate concerns from copying pages, and tool output may change them."
        ]
      },
      {
        "heading": "Extract and rotate when the packet needs selected pages",
        "paragraphs": [
          "Now change the fictional requirement: the volunteers receive only the introduction and room sketch, without the checklist or break schedule. In the original five-page merged packet those correspond to pages one and four. Switch to Extract selected pages, choose the five-page test file and enter 1, 4 in the page-number field. The expected two-page sequence is W1, S2. The tool uses one-based page numbers, so the first page is 1, not 0.",
          "If the requirement were introduction plus all station pages, the input would be 1, 3-5 and the expected output would have four pages: W1, S1, S2, S3. This example is deliberately different from selecting filenames because it requires mapping the output positions back to the page manifest. Never assume a page number printed in a footer corresponds to that page's actual position in a PDF. A cover sheet or appendix may make the printed numbering different.",
          "For orientation practice, create a separate one-page test PDF with a large arrow labeled UP. Select Rotate selected pages, enter 1 and choose 90 degrees clockwise. Download and check that the arrow now points right in the exported file. If you need a correctly oriented scan, choose the rotation that makes the original text upright, not necessarily the rotation that worked in another file. After rotating a single page in a packet, check that every other page is still present and correctly oriented.",
          "Keep intermediate output separate from the final approved release. Label the extracted file two-page-review-v01 and the rotation practice file rotate-test, then open the one you intend to share. Relying on the most recent downloads list alone invites selection errors when multiple operations produce similarly named PDFs."
        ]
      },
      {
        "heading": "Understand the boundary between omission and secure redaction",
        "paragraphs": [
          "Leaving a whole unneeded source file out of a merge is useful, but it does not establish that the remaining source files are safe to disclose. A volunteer handout might contain a hidden comment, an attachment, an unintended form value or metadata. A scanned page might include a sensitive sentence in its visible margin. The fact that you cannot see an item on the first screen of a PDF viewer is not evidence that it has been removed from the file.",
          "Secure redaction is a different job: it requires a suitable method for actually removing protected content and reviewing hidden information where applicable. Adobe's documented redaction procedure, for example, separates applying redaction and optionally sanitizing hidden material from ordinary page organization. HABARI PDF Tools does not provide a verified secure redaction or sanitization workflow, and it is not OCR software. Do not draw a black rectangle over a private line, merge the file and assume the original data is gone.",
          "For a real disclosure decision, use the appropriate organization-approved process and have an authorized reviewer check the final file. Local browser processing is a helpful property for ordinary file handling, but it does not establish compliance with every confidentiality or retention rule. Do not use files that your employer, school or clients prohibit from being processed on an unmanaged device. Use harmless replicas for learning instead."
        ]
      },
      {
        "heading": "Create a repeatable final release checklist",
        "paragraphs": [
          "Save a manifest for each packet with four fields: expected audience, included page ranges, forbidden source files and approved output filename. In our example the audience is volunteer, the ranges are welcome pages 1-2 and station guide pages 1-3, the forbidden source is coordinator notes, and the release filename is cedar-volunteer-packet-v01.pdf. Record the observed page count after downloading, as well as the visible identifiers and the result of the full-page review.",
          "Open the exact file that will be attached, not a similarly named temporary file. Confirm the recipient before sending. If the output needs a correction, create a new version and replace the attachment rather than silently assuming the file already sent has changed. Retain or delete intermediate files according to your own approved retention rules. This final step ties the PDF operation back to the real goal: giving the correct audience a complete, readable packet, without accidentally adding a document they were never meant to receive."
        ]
      }
    ],
    "tools": [
      [
        "pdf-tools",
        "PDF Tools"
      ],
      [
        "word-to-pdf-converter",
        "Word to PDF Converter"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "Adobe Acrobat — organize PDF pages",
        "https://helpx.adobe.com/acrobat/web/edit-pdfs/organize-documents/organize-pages.html"
      ],
      [
        "Adobe Acrobat — remove sensitive content with redaction",
        "https://helpx.adobe.com/acrobat/desktop/protect-documents/redact-pdfs/redact.html"
      ]
    ]
  },
  {
    "slug": "compare-sale-prices-with-shipping-and-fees",
    "category": "Everyday calculations",
    "title": "Compare sale prices including shipping and fees",
    "description": "Use a worked three-store checkout comparison, sequential discounts, tax assumptions, shipping thresholds and an original price worksheet before buying.",
    "intro": "The biggest discount label does not necessarily identify the lowest checkout total. Two stores can sell the same item at different starting prices, apply coupons in different orders and charge different amounts for delivery. This guide turns a fictional shopping decision into a repeatable calculation using the HABARI Discount Calculator. It also shows where the calculator ends and where you need to inspect a real checkout yourself. The stores, amounts and tax rate in the exercise are invented solely to demonstrate the arithmetic; they are not offers, current tax rates or recommendations to buy a particular product.",
    "sections": [
      {
        "heading": "Define a fair comparison before looking at percentages",
        "paragraphs": [
          "Imagine you need one compatible replacement keyboard for your home desk. You already decided the required layout, connector, condition and delivery deadline. Assume the three fictional retailers sell the identical new model and each can meet your deadline. Store A advertises a $100 list price with 30 percent off. Store B advertises a $90 list price with 20 percent off and an extra 10 percent coupon. Store C advertises an $80 list price with 15 percent off and free shipping. Your initial temptation might be to rank them by 30, 30 and 15 percent off.",
          "But the reference prices are different and the two discounts at Store B are sequential rather than simply added. Moreover, the stores' shipping policies differ. Record each price, discount order, eligible quantity, coupon conditions, tax estimate and delivery charge. If a listing is for a different model, includes fewer accessories or has a longer delivery estimate, label the difference before calculating. The point is not to force every listing into the same comparison; it is to avoid treating unlike products as equivalent just because their numbers fit a spreadsheet.",
          "For this exercise, assume delivery charges of $9 at Store A, $5 at Store B and $0 at Store C. Each retailer charges an illustrative 8 percent tax on the discounted merchandise only, with no tax on shipping or any other fees in our simplified scenario. This assumption is not necessarily valid in a real checkout. Actual taxes and fees can depend on what you purchase and your location, so use the displayed total when you are ready to make a purchase."
        ]
      },
      {
        "heading": "Calculate sequential discounts correctly",
        "paragraphs": [
          "Begin with Store A. Enter 100 as the original price, 30 as the first discount, leave the extra discount blank, and enter 8 as the optional sales tax percentage in the HABARI Discount Calculator. Select USD for this example. The first calculation is 100 multiplied by 0.70, giving $70. The discount saves $30 against that store's reference price. The assumed merchandise tax is 70 multiplied by 0.08, or $5.60, so the calculator's total with tax is $75.60. Add the $9 delivery charge manually to get $84.60.",
          "Now enter Store B's original price of 90 and discounts of 20 and 10, with the same tax percentage. The first discount changes $90 to $72. The second discount is 10 percent of $72, not 10 percent of $90. That removes $7.20, leaving $64.80. Relative to the original $90 price, the savings are $25.20, or 28 percent. Using the assumed tax rate, merchandise tax is $5.184 before rounding. The displayed total with tax is approximately $69.98. Add the $5 delivery charge for a total of $74.98.",
          "For Store C, enter 80, 15, no extra discount and 8 for tax. The merchandise price becomes $68. The assumed tax is $5.44, and free delivery means the checkout estimate is $73.44. Store C wins the modeled price comparison even though it has the smallest advertised discount percentage. Store B is $1.54 more expensive, and Store A is $11.16 more expensive than Store C.",
          "The general sequential discount calculation multiplies the original price by the fraction remaining after each discount. With discount rates of 20 and 10 percent, those factors are 0.80 and 0.90. Their product is 0.72, which means 72 percent of the starting price remains. The combined discount is 28 percent, not 30. This model applies when the merchant actually applies the second percent discount to the already discounted subtotal; it is not a substitute for checking coupon rules."
        ]
      },
      {
        "heading": "Keep a ledger of what the calculator does and does not include",
        "paragraphs": [
          "The HABARI calculator provides three useful quantities: the final merchandise price after the entered discounts, the savings relative to the entered original price and the total after applying the entered tax rate. Currency selection changes the output denomination, not currency exchange rates. The tool does not have a dedicated shipping or handling field, and it cannot read the terms of an online coupon. Do not enter a shipping fee into the tax percentage field because the resulting calculation would represent something different.",
          "Create a note with these seven columns or labels: retailer and matching item; starting price; eligible discounts; discounted merchandise price; assumed tax; delivery and other fees; checkout total. For the fictional stores, your three final lines should read A, 70.00, 5.60, 9.00, 84.60; B, 64.80, approximately 5.18, 5.00, 74.98; C, 68.00, 5.44, 0.00, 73.44. Include a separate place for delivery dates and return conditions rather than burying those details among the numbers.",
          "Round currency amounts as appropriate for presentation, while understanding that real checkout systems may round tax or discounts at a different stage or at the individual item level. Treat a minor discrepancy as a prompt to inspect the checkout breakdown. If the store's final number disagrees substantially, check whether the discount applies to this product, whether only one promotion is allowed, or whether extra fees were added. The displayed merchant checkout is the source for what you will actually pay.",
          "FTC consumer shopping guidance advises examining overall costs, seller reputation and return terms rather than relying solely on a price advertisement. Apply that advice even when a calculator gives a clear winner. Keep the notes as a comparison worksheet, not as evidence that a merchant is reputable or that a promotion is legitimate."
        ]
      },
      {
        "heading": "Find the delivery threshold at which the winner changes",
        "paragraphs": [
          "Price rankings are sometimes sensitive to one small change. In the base scenario, Store B has a discounted merchandise price of $64.80 and an assumed merchandise tax of approximately $5.18. Its pre-shipping amount is approximately $69.98, while Store C's total is $73.44. Store B can charge about $3.46 in shipping before it reaches the Store C total. At the original $5 shipping charge, C is cheaper. If B reduces shipping to $2 and everything else stays the same, B's estimate becomes $71.98 and it becomes the least expensive modeled option.",
          "Calculate this threshold by subtracting the cheaper alternative's total from the other offer's cost before shipping in the opposite order: $73.44 minus $69.98 equals $3.46. The threshold is an estimate based on rounded figures. It is not a new coupon or a negotiation guarantee. It helps you understand whether an upcoming free-shipping promotion could make it worthwhile to revisit the comparison.",
          "Be careful when free shipping requires a minimum order. Suppose Store B waives $5 delivery if you buy at least $75 in discounted merchandise. The single keyboard costs $64.80, so you need $10.20 of additional eligible merchandise to qualify. If the only extra item you would add costs $12, the new merchandise subtotal is $76.80. With our example tax assumption it becomes about $82.94 with free delivery, more than the previous $74.98 total. You may value the extra item, but you haven't saved money on total spending just by avoiding the shipping charge."
        ]
      },
      {
        "heading": "Account for returns and imperfect information without fake precision",
        "paragraphs": [
          "Imagine the keyboard must arrive before a work session. Store C's delivery estimate is a day after the deadline whereas B's is a day before. C no longer meets the stated delivery requirement. Mark it ineligible rather than automatically assigning a dollar value to missing your deadline. Requirements can change the answer even when the arithmetic remains correct. Conversely, if the delivery estimates are uncertain, note that uncertainty and confirm the retailer's terms before you rely on them.",
          "Return policies also matter. One store may charge for return shipping or require the buyer to meet specific conditions. Rather than inventing the probability of returning the product, record a conditional scenario: if a return requires $8 of shipping, that is an additional possible expense you would consider. A conditional cost is not a certain checkout charge, and the calculator cannot estimate the chance of a return. Read the actual policy, look up the reputation of an unfamiliar seller and verify that the product is the same model.",
          "If the checkout has an optional service, extended plan, donation or delivery upgrade, keep those items separate while comparing. Decide intentionally whether they are needed. Check the final price including any selected options before completing a transaction; removing an item from your comparison worksheet does not remove it from a shopping cart."
        ]
      },
      {
        "heading": "Practice with a new offer and verify the answer yourself",
        "paragraphs": [
          "Try a fourth fictional offer: a $120 list price, 40 percent off, followed by a further 5 percent, the same illustrative 8 percent merchandise tax, and $3 shipping. First work through it without the calculator: $120 multiplied by 0.60 is $72; $72 multiplied by 0.95 is $68.40; tax is $5.472; the total with shipping is approximately $76.87. Compared with Store C at $73.44, the new offer costs about $3.43 more despite its eye-catching discount. Now enter the values into HABARI and reconcile any rounding differences.",
          "Repeat the process for your real purchase using the current prices, eligible coupons and checkout estimates shown by the retailers. Review the seller and any required delivery or return conditions. Record when you calculated the comparison, because offers can change. The habit worth retaining is not chasing the largest percentage: it is defining the same item and requirements, calculating the full price, and checking the conditions before committing to a purchase."
        ]
      }
    ],
    "tools": [
      [
        "discount-calculator",
        "Discount Calculator"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "FTC Consumer Advice — online shopping security and total costs",
        "https://consumer.ftc.gov/media/79929"
      ]
    ]
  },
  {
    "slug": "presentation-word-and-time-budget",
    "category": "Study & learning",
    "title": "Prepare a presentation with a word and time budget",
    "description": "Plan a timed talk using a worked script budget, your own speaking pace, a rehearsal log, and a practical method for cutting content without losing the main point.",
    "intro": "A presentation can be too long even when its script looks short, because the audience needs time to understand a chart, inspect an example or hear a transition. A better plan budgets elapsed time and spoken words separately. This guide uses a fictional five-minute briefing on improving a community library's workshop registration process. You'll calculate a first script budget with HABARI's Word Counter, rehearse the whole talk with a stopwatch and make a second version that preserves the evidence and request. All rehearsal times in the example are invented to demonstrate the method, not reported observations.",
    "sections": [
      {
        "heading": "Choose what the audience should know or do",
        "paragraphs": [
          "Imagine that the library coordinator gives you five minutes during a staff meeting, including transitions but excluding a later question period. Your topic is a proposed change to the workshop sign-up process. The audience already knows which workshops exist. It does not need their entire history. It does need to understand the current problem, the proposed alternative and whether you are asking for a decision or simply giving an update.",
          "Write a one-sentence goal before opening the slide editor: 'Ask staff to test one standard registration sheet at the next two workshops and review the results afterward.' This sentence states a limited decision rather than promising that a new method will definitely solve the problem. Create three supporting points: information is scattered across several files; a standard sheet could reduce the number of fields staff must interpret; a small trial would give staff evidence about whether the change helps.",
          "Decide which information will be spoken and which information will be displayed for reference. For example, the proposed sheet has four headings: workshop name, preferred date, reserved place and confirmation status. The audience can inspect these rather than hearing every possible field read aloud. If the chart or sheet requires explanation, budget that explanation. Do not count an audience's silent reading time as though it were free."
        ]
      },
      {
        "heading": "Measure a pace you can actually sustain",
        "paragraphs": [
          "The HABARI Word Counter gives an approximate speaking time using 130 words per minute and rounds up to a whole minute for nonempty text. That is a useful planning default, not a universal speed that suits every speaker, language, subject or audience. To personalize it, pick a paragraph from your draft that contains a mix of normal sentences and a few technical terms. Count its words with the tool, then read the paragraph aloud as you would during the presentation. Time it with a stopwatch.",
          "Suppose your paragraph contains exactly 120 words and your first practice reading lasts 60 seconds. Your estimated pace for that practice sample is 120 words per minute. If a second reading takes 70 seconds, the pace is about 103 words per minute. These figures come from dividing the word count by the duration in minutes. Both are plausible inputs to the worked example; neither is a claim about an actual speaker. Decide on a conservative planning pace, such as 110 words per minute, rather than selecting the fastest recording.",
          "Check that the sample has the same complexity as the presentation. A paragraph with ordinary conversational language may be easier to deliver than a passage that includes acronyms, room numbers or instructions for a demonstration. If you need to explain a long identifier aloud, a word counter might count it as one word even though it takes several seconds to pronounce. Numbers, pauses, emphasis and audience reactions also change the elapsed time. That is why a complete rehearsal will still be necessary."
        ]
      },
      {
        "heading": "Allocate the five minutes before writing the script",
        "paragraphs": [
          "Start with 300 seconds. Reserve 15 seconds for getting the audience settled, 25 seconds for changing slides and 20 seconds for a quiet look at the sample registration sheet. Keep another 20 seconds as a contingency near the end. The remaining speech budget is 220 seconds, which is three minutes and forty seconds. At the illustrative rate of 110 spoken words per minute, the initial script target is about 403 words: multiply 220 by 110 and divide by 60. This is a starting ceiling, not a requirement to fill every second.",
          "Divide those approximately 400 words into sections. Allow 45 for the opening, 100 for the problem, 130 for the proposed method and sample sheet, 80 for the trial and its checks, and 45 for the closing request. The sum is 400 words. During delivery, the time spent actually looking at the sample is already reserved separately. If the proposed-method section needs more explanation, decide explicitly which other section becomes shorter or which visual could make the explanation clearer.",
          "Use HABARI's Online Notepad to keep a separate working outline, then paste only the spoken script into the Word Counter. If your outline includes stage cues like 'pause for slide' or 'point to example,' a word count that includes those cues overstates the number of words you intend to say. You can keep a clean version for counting and a marked version for delivery. Label both with the same draft number so that you do not accidentally rehearse an old revision."
        ]
      },
      {
        "heading": "Record the first rehearsal as an experiment",
        "paragraphs": [
          "Conduct a complete run with the actual slides or props instead of reciting just the script. If you use PowerPoint, Microsoft's guidance describes its slide-show rehearsal timing feature, which records the time spent on individual slides as well as the overall run. A stopwatch and a handwritten log are also sufficient for the exercise. Start timing at the first moment the audience would experience the presentation; include pauses, changing slides and the demonstration.",
          "Here is an invented first-run log: opening 34 seconds; problem 76 seconds; proposed method including the demonstration 110 seconds; trial plan 61 seconds; closing request 35 seconds. The total is 316 seconds, or five minutes and sixteen seconds. That exceeds the five-minute limit by 16 seconds and exceeds the four-minute-forty-second target that preserved our contingency by 36 seconds. Record the overrun against both thresholds. Finishing just before the strict deadline may still leave no room to recover from a small interruption.",
          "Compare the actual section times with the planned word counts rather than removing the opening at random. In this fictional run the demonstration section took almost two minutes. Inspect why: perhaps the speaker explained the four sample headings twice after displaying them. The problem section may also repeat information the staff already knows. These are candidates for a deliberate edit, not a reason to rush through the evidence or the requested decision."
        ]
      },
      {
        "heading": "Cut repetition while retaining the important conditions",
        "paragraphs": [
          "Keep a copy of the initial script. In the second draft replace a long introduction to the library's workshops with one sentence that describes the specific registration issue. Then replace four repetitive explanations of the sample columns with a single guided example: 'For the Tuesday session, this row tells us the place is reserved and the confirmation is still pending.' The audience can look at the other headings on the slide. The edited script still needs to distinguish reserved from confirmed; those are different statuses, and shortening the talk must not erase that difference.",
          "Keep the boundaries of the trial: two workshops, use the same standard sheet, and compare the results afterward. If you cut the review step to save time, the request becomes less accountable. Mark each essential condition in the source outline and verify that it appears in the revised wording. HABARI's Text Diff Checker can highlight line changes if the scripts have matching line structure, but you must read the meaning yourself. A visually small deletion can change the decision you are asking someone to make.",
          "Suppose the second run logs 29, 59, 92, 61 and 35 seconds for the same five sections. The total is 276 seconds, which is four minutes and thirty-six seconds. The speaker now has 24 seconds before the deadline, and the revised version meets the planned contingency target of four minutes and forty seconds. Those are calculated outcomes from the invented timings, not a guarantee that your own edit will save the same amount of time."
        ]
      },
      {
        "heading": "Prepare a shorter path and check the delivery setup",
        "paragraphs": [
          "Create a backup if the meeting agenda changes. If your slot drops to three minutes, do not simply speak the five-minute script faster. Use the same goal sentence, one example of the current problem, one visual explanation of the standard sheet and the trial request. Leave optional background in a reference slide instead of trying to squeeze it into the shorter talk. Ask the organizer whether the question period is included; if it is, reserve time for it rather than treating it as an unexpected delay.",
          "Before presenting, open the final slide file on the device you intend to use. Check the labels at the viewing size your audience will see, and verify slide order. If you recorded automatic rehearsal timings, confirm whether the live slideshow is meant to advance automatically or manually; Microsoft documents controls for changing this behavior. Keep a printed or plain-text outline in case the visual setup is unavailable, and practice the short explanation without the slides once.",
          "For your own next talk, save the word count, planned speech rate, reserved non-speaking time, total rehearsal time and margin to the deadline. Repeat the timing with the final script rather than trusting a first draft's estimate. The useful outcome is not reaching a particular target word count; it is delivering a complete, understandable decision within the real time available."
        ]
      }
    ],
    "tools": [
      [
        "word-counter",
        "Word Counter"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "text-diff-checker",
        "Text Diff Checker"
      ]
    ],
    "sources": [
      [
        "Microsoft Support — rehearse and time presentation delivery",
        "https://support.microsoft.com/en-us/powerpoint/training/rehearse-and-time-the-delivery-of-a-presentation"
      ]
    ]
  },
  {
    "slug": "compress-image-without-losing-readability",
    "category": "Digital files & visuals",
    "title": "Compress an image while preserving readability",
    "description": "Build a reproducible image-compression comparison using pixel dimensions, measured file sizes, format decisions and a practical visual quality checklist.",
    "intro": "A smaller image is useful when it remains readable wherever the recipient will see it. Reducing a file until it meets an upload limit may make a photograph acceptable as a thumbnail but unreadable as a diagram. This guide gives you a repeatable way to decide which pixels and visual details matter, select an output format, and compare several candidates with HABARI's Image Compressor and Resizer. The example uses an invented workshop poster with clear text and a small illustration. Sample byte counts are hypothetical values for arithmetic practice; your browser and your own image will produce different sizes.",
    "sections": [
      {
        "heading": "Define a useful output rather than the smallest file",
        "paragraphs": [
          "Imagine that a volunteer group wants to share a workshop notice on a website and send the same notice as an attachment. Its original artwork is 2400 pixels wide by 3600 pixels high, with the heading Cedar Workshop, a short schedule table, a small room illustration and a footer that contains the registration deadline. The site needs a compact display image that people can read on a phone. The organizer also wants to retain the original high-resolution artwork for a printed sign. These are two different requirements, and therefore they deserve two different output files.",
          "Identify three visually important areas before compressing: the smallest text, the highest-contrast text near a colored edge, and the most complicated illustrated detail. For the fictional poster, the deadline at the bottom is essential, the dark schedule text on a light background needs to remain clear, and the room illustration should still communicate the correct entrance. If the image contains a QR code or a barcode, verifying that it scans is a separate acceptance check; looking sharp in a tiny preview is not sufficient.",
          "Also write down the actual destination requirements. A site may specify a maximum file size, a minimum image width, an accepted file format or a preferred aspect ratio. Your delivery copy must satisfy the applicable rules rather than an arbitrary number you have selected. Do not replace the source artwork. Keeping the original gives you a way to make a larger or differently formatted version later without repeatedly applying lossy compression to the same output."
        ]
      },
      {
        "heading": "Understand dimensions and compression as separate decisions",
        "paragraphs": [
          "The image's width and height measure how many pixels describe its visible grid. File size measures how many bytes the encoded file occupies. Two images with exactly the same pixel dimensions can have markedly different sizes because their visual content and encoding differ. A photograph with complex texture may compress differently from a plain diagram with large areas of solid color. Therefore a quality setting alone does not predict the final number of bytes.",
          "Use the example source at 2400 by 3600 pixels. Setting a longest-side limit of 1800 pixels gives a scale factor of 1800 divided by 3600, or 0.5. The expected output dimensions are 1200 by 1800. The original comprises 8,640,000 pixels, and the resized version has 2,160,000 pixels, exactly a quarter of the original pixel count. That does not establish that its file will be exactly one quarter of the original size. The encoding, visual complexity and file overhead all matter.",
          "HABARI's tool preserves the aspect ratio as it fits the image within the selected longest-side limit. It does not enlarge a smaller source when the limit exceeds its dimensions. It accepts JPEG, PNG and WebP images up to 20 MB, with a maximum supported source area of 40 megapixels and a longest-side setting between 32 and 4096 pixels. If the image exceeds the supported input limits or is an unsupported format, use a suitable editor or export a compatible copy from the original instead of changing the extension."
        ]
      },
      {
        "heading": "Select a format for the artwork you actually have",
        "paragraphs": [
          "JPEG is often a useful candidate for photographic content when an opaque image is sufficient. It does not retain transparency in HABARI; transparent regions are placed on white. For artwork with a transparent background, such as a logo intended to sit on colored page backgrounds, start with PNG or a compatible WebP output instead. Check the result against the intended background. The format guide published by MDN describes the different browser image formats and their transparency and compression capabilities.",
          "The PNG option in HABARI uses lossless encoding and does not show the quality slider. Lossless encoding should not be confused with retaining the original dimensions: resizing itself can remove detail even when the newly rendered pixels are stored losslessly. For a schedule screenshot or a graphic with thin lines, a PNG at an appropriate width may be a better candidate than forcing a low-quality JPEG. But PNG does not guarantee the smallest file, particularly for a complex photograph.",
          "The tool offers JPEG and WebP with an adjustable quality setting. Under the hood the browser encodes the rendered canvas; MDN documents that the canvas encoding interface can create a file and that its format support depends on the browser. Quality controls are not an exact percentage of the original visual information or a prediction of file size. If the browser cannot produce the selected format, HABARI reports the problem; try another supported format. Animated WebP is treated as a still image by this utility, so do not use it to preserve animations."
        ]
      },
      {
        "heading": "Run a three-candidate experiment from the same source",
        "paragraphs": [
          "Start by saving a fictional poster-test.png file with the same small schedule, illustration and footer as above. In HABARI choose the source, choose JPEG, set the longest side to 1800 pixels and select quality 85. Process the image and note its output dimensions and file size. Download it with a versioned name such as cedar-poster-1800-jpeg85.jpg. Now repeat from the original source with JPEG quality 65 and a third time with PNG at the same 1800-pixel limit. Use a distinct filename for each candidate. Do not make the second export from the already compressed first candidate.",
          "Here is an invented measurement log to practice the arithmetic. Original: 3,200,000 bytes, 2400 by 3600. JPEG 85: 460,000 bytes, 1200 by 1800. JPEG 65: 260,000 bytes, 1200 by 1800. PNG: 930,000 bytes, 1200 by 1800. For the first JPEG, subtract 460,000 from 3,200,000, divide by 3,200,000 and multiply by 100. The reduction is 85.625 percent, or about 85.6 percent. The second JPEG would reduce size by about 91.9 percent; the PNG would reduce it by about 70.9 percent. Actual byte counts depend on the input and encoder.",
          "Suppose the delivery specification is no more than 500,000 bytes. Both JPEG examples satisfy that size limit; the hypothetical PNG does not. This does not yet select a winner. Open both qualifying files at a size that represents the intended website, then zoom to actual pixels and check the three visual regions recorded earlier. If the lower-quality JPEG makes the deadline difficult to read but the higher-quality candidate is acceptable, use the higher-quality one. Choosing the minimum file size is not the goal when the larger qualifying file is more useful."
        ]
      },
      {
        "heading": "Inspect at real display size and account for the page layout",
        "paragraphs": [
          "For the poster example, load the candidate into a temporary preview at approximately the width that a phone visitor will have. Look at the deadline, the schedule row relationships and the room illustration. Observe whether colored bands around letters make them harder to read, whether tiny digits merge together, or whether the layout feels unreadable simply because the source places too much information in too little space. Inspect the original alongside the candidate at the same displayed size. A larger source might be equally unreadable if the webpage shrinks it too far.",
          "If the original and candidate are both difficult to read on the destination page, compression is not the only issue. Revise the artwork to make important text larger, provide a text transcript or present the schedule directly as webpage text. Do not attempt to compensate by increasing image dimensions indefinitely, because layout and accessibility problems will remain. If a printed output is intended, inspect a print proof at the intended physical dimensions instead of judging it only on a phone screen.",
          "Check the saved output itself, not just the temporary preview. Open the downloaded file, inspect its orientation, verify the full visible content and check its reported byte size in the upload interface. If your destination requires a specific file type, verify the extension and the recognized format. If you need to protect confidential or location-sensitive information, use an approved metadata and disclosure review workflow; a successful resized image is not proof that a file is suitable to share."
        ]
      },
      {
        "heading": "Create a small decision record you can reuse",
        "paragraphs": [
          "Make a note containing the source filename, destination, required maximum bytes, required format, candidate dimensions, quality settings, actual downloaded size and the three visual checks. In the worked example, you would record the higher-quality JPEG at 1800 pixels as the provisional choice only if its deadline, schedule and illustration all passed. If none of the candidates pass, change one factor at a time: file format, quality or dimensions. That makes it possible to identify why a result improves rather than changing every setting and losing the comparison.",
          "When all checks pass, keep the chosen delivery copy and the original source. Repeat the exercise with a photograph and a screenshot; compare the two sets of measured sizes rather than assuming one setting works for every type of image. HABARI processes these files locally in your browser, and a successful output is not always smaller. Familiarity with your own files and destination constraints helps you choose a practical result without unnecessary reductions in visual quality."
        ]
      }
    ],
    "tools": [
      [
        "image-compressor",
        "Image Compressor & Resizer"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "qr-code-generator",
        "QR Code Generator"
      ]
    ],
    "sources": [
      [
        "MDN — browser image format guide",
        "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"
      ],
      [
        "MDN — canvas image encoding and supported output types",
        "https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob"
      ]
    ]
  },
  {
    "slug": "convert-csv-to-json-without-changing-identifiers",
    "category": "Digital workflows",
    "title": "Convert CSV to JSON without changing identifiers",
    "description": "Practice CSV-to-JSON conversion with a fictional inventory, quoted commas, escaped quotes, blank values and leading zeros, then reconcile every record.",
    "intro": "Spreadsheet exports often look simple until you try to send them to another application. A comma may belong inside a product name, a code such as 0007 must keep its leading zeros, and an empty shipment note is not necessarily the same thing as a zero quantity. This guide demonstrates how to convert a deliberately tricky, original five-row inventory sample to JSON using HABARI's browser converter. It includes a field contract, several intentionally broken variations and an acceptance worksheet. The records below are fictional practice data and are suitable for reproducing the exercise without using your customer's information.",
    "sections": [
      {
        "heading": "Agree on the shape of the data before converting",
        "paragraphs": [
          "Suppose the fictional Cedar Workshop tracks supplies in a spreadsheet with the columns item_id, label, quantity and note. The receiving application expects a list of records, each with four named fields. The first column is an identifier, not a number. The quantity is a count when known, and the note is optional as a business rule. The important distinction is that the source data may contain an empty note, but the receiving application may represent missing values differently. A conversion should not guess the receiving application’s policy.",
          "Write a short contract: every item_id must match the source exactly including leading zeros; each label must preserve punctuation; the quantity field must initially remain text until the application has validated it; the note field must remain present even when its value is empty. If you later require an integer quantity, perform that conversion separately after checking the field explicitly. This separation is useful because finding an invalid number is not the same task as parsing a CSV file.",
          "The HABARI CSV to JSON Converter uses the first row as field names and preserves every cell value as a string. It supports comma, semicolon and tab delimiters, and it requires unique, nonempty column names with consistent field counts per record. This behavior is deliberate: keeping a cell as text is safer for identifiers than automatically changing every digit-looking cell into a number. The tool runs the conversion locally and has an input limit of one million characters; selected files must be no larger than one million bytes."
        ]
      },
      {
        "heading": "Construct the five-record inventory fixture",
        "paragraphs": [
          "Create a new plain-text file rather than opening real inventory data. Each sample record below is surrounded by square brackets for clarity: do not type the brackets into the CSV. Use the header [item_id,label,quantity,note]. On the next line enter [0007,\"Paper, blue\",12,ready]. After that enter [0010,\"Marker \"\"fine\"\" tip\",3,]. The second data line ends immediately after its last comma so its note is an empty string, not a one-space note. The quotation marks around the marker label keep the inner quotation marks as literal text when decoded.",
          "Enter the third record as [0011,Glue,0,review]. Enter the fourth as [0042,Scissors,,count pending]. Enter the fifth as [9007199254740993,Storage box,1,check label]. Type all five lines directly in the converter's textarea, with the header above them and without the square brackets. There should be four cells on every record; the first record includes a comma within the label and the fourth includes an empty quantity between two consecutive separators.",
          "RFC 4180 records common conventions for comma-separated data, including the use of enclosing quotation marks for fields that contain a separator and doubling an inner quotation mark inside such a field. Semicolon-separated and tab-separated files are related formats with different separators. If you selected semicolon for this exercise while leaving the original comma-separated data unchanged, the converter would not necessarily recognize the intended four columns. Always verify the header field names and record shape, not only the absence of an error message."
        ]
      },
      {
        "heading": "Perform the conversion, then check the result as data",
        "paragraphs": [
          "Open the CSV to JSON Converter, choose Comma as the delimiter and leave Compact JSON unchecked for the first inspection. Select Convert to JSON. For a correctly entered fixture, the result should report five records. The output is one JSON array with five objects. Expand or inspect each object in the displayed result, keeping the field contract in front of you. A readable pretty-printed result is convenient for review, but it does not by itself establish that all the fields were mapped correctly.",
          "The first record should have item_id equal to the string 0007, label equal to Paper, blue, quantity equal to the string 12 and note equal to ready. The second record's identifier is 0010, not 10. Its decoded label reads Marker \"fine\" tip, and its quantity remains the string 3. The empty note should be represented by an empty JSON string. In the printed JSON you will see backslash-escaped inner quotation marks inside the label. They are part of the JSON representation, not extra backslashes intended to be shown to your users.",
          "The third record has quantity equal to the string 0 and note equal to review. The fourth record has quantity equal to the empty string and note equal to count pending. These two quantity values have distinct meanings in the fictional inventory: one confirms none in stock, the other says no count has been entered. The fifth identifier must remain the full string 9007199254740993. Do not convert that identifier into a number. Some applications using ordinary JavaScript numbers cannot represent all integers of that magnitude exactly.",
          "The JSON specification distinguishes strings from numbers, objects, arrays, booleans and null. A numerical literal such as 0007 is not a valid JSON number according to RFC 8259. The corresponding string can preserve the four characters without trouble. This is why the receiving application should carry an identifier as text. The converter will not decide which identifiers should become numbers, nor should such a decision be made solely by looking for digits."
        ]
      },
      {
        "heading": "Try three meaningful failure tests",
        "paragraphs": [
          "First duplicate a field name in the header by replacing note with label, giving two columns the name label. A mapping keyed by column name cannot retain two distinct values under the same key without a separate schema design. The HABARI converter should report that the first row needs unique and nonempty names. Restore the header instead of arbitrarily deleting a column. You may need to ask the person exporting real data which of the duplicate column headings is intended.",
          "Second, remove the surrounding quotation marks from the Paper, blue label, leaving the comma in the unquoted name. That introduces an extra separator and makes the row appear to have five fields instead of four. The converter should identify the unexpected field count. Restore the enclosing quotation marks rather than replacing all commas globally; some commas separate fields and others represent meaningful content.",
          "Third, alter the marker row by deleting its final closing quotation mark before the separator after tip. The quoted field is no longer properly terminated, so subsequent commas or lines can be interpreted incorrectly. The converter should reject the broken quotation structure. Restore the line from the original fixture. If you are editing an actual source file, keep an untouched original copy and record the reason for any repair, because a syntactically valid replacement is not necessarily the correct business value.",
          "A delimiter mismatch can be harder to diagnose because it may not always produce a parsing error. If a semicolon-separated file contains no commas at all, converting it with the comma setting might treat each row as one cell with a long header. The resulting data could look valid as JSON while still failing the recipient's field contract. That is why the expected four fields and the record count are explicit checks in this exercise."
        ]
      },
      {
        "heading": "Validate and reconcile rather than relying on formatting",
        "paragraphs": [
          "Copy the five-record JSON output to HABARI's JSON Formatter and Validator. The output should parse successfully and remain an array with five elements. You may use the formatted representation to inspect the five identifier values one by one. A generic JSON validator checks syntax; it does not establish that you have preserved all inventory items or fulfilled your application schema. In this example, the business checks you wrote before converting are more useful than simply seeing a successful parse.",
          "Create a reconciliation note with five identifiers: 0007, 0010, 0011, 0042 and 9007199254740993. Verify that each appears exactly once where expected. Confirm that all five records have four fields. Verify the comma in Paper, blue, both quotation marks in the marker label, the blank note, quantity 0 and the blank count. These explicit checks make the exercise reproducible. In a larger dataset, automate such comparisons with appropriate code and still inspect known edge cases. Do not automatically coerce the identifier column or deduplicate records without a defined rule.",
          "If you obtain the original CSV from a spreadsheet application, be aware that the spreadsheet may already have reformatted a value before exporting. If 0007 became 7 before it reached the converter, no format conversion can reliably recover those missing leading zeros. Inspect the source file as plain text and compare it with the authoritative source. You may need to adjust the export settings or column types in the spreadsheet and regenerate the CSV."
        ]
      },
      {
        "heading": "Deliver the intended representation and preserve the source",
        "paragraphs": [
          "After the checks pass, optionally select Compact JSON and convert the same fixture again. The compact output removes optional formatting whitespace outside string values; the five records and their content should stay the same. Use readable JSON for human review when size is not an issue, and use the compact form when the receiving workflow benefits from it. Do not confuse a shorter text file with fewer business records.",
          "Save the untouched sample CSV and the verified JSON as distinct files with clear versioned names. Ask the receiving application owner which fields need numbers, booleans or null values and validate those changes separately. In a real workflow, keep the reconciliation results, the data contract and the source version in your approved working location. A good conversion is not merely a valid JSON download. It is a faithful representation of the source with an intentional, documented process for any later type changes."
        ]
      }
    ],
    "tools": [
      [
        "csv-to-json-converter",
        "CSV to JSON Converter"
      ],
      [
        "json-formatter",
        "JSON Formatter & Validator"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "RFC 4180 — common CSV format conventions",
        "https://www.rfc-editor.org/info/rfc4180/"
      ],
      [
        "RFC 8259 — JSON data interchange format",
        "https://www.rfc-editor.org/info/rfc8259/"
      ]
    ]
  },
  {
    "slug": "compare-two-drafts-without-missing-meaningful-changes",
    "category": "Digital workflows",
    "title": "Compare two drafts without missing meaningful changes",
    "description": "Review revisions with an original workshop notice, line-level diff, a meaning-change register and a reproducible final approval checklist.",
    "intro": "Revising a notice, instruction sheet or email can improve its wording and accidentally change its meaning at the same time. A text comparison tool helps you find where the words changed, but the author or reviewer still has to determine whether the new meaning was intended. This guide uses a fictional library workshop notice with two deliberately different drafts. You will compare their lines with HABARI's Text Diff Checker, classify the changes and make a corrected release copy. The example is not legal advice or a real registration policy. It is a reusable way to review ordinary work and study documents.",
    "sections": [
      {
        "heading": "Agree on what is allowed to change before editing",
        "paragraphs": [
          "Imagine you are helping a fictional library prepare a short workshop notice. The organizer approves the day, time, capacity and registration rules, but asks you to make the notice easier to read. As the editor, you can simplify sentences or add an explanation of where to find the form. You cannot independently change the date, tell more people to arrive than the room can accommodate, or make a promise that the organizer never approved. Write these boundaries down before drafting.",
          "Separate editorial preferences and factual constraints. A preference might be to replace the word participants with visitors, or to divide a long sentence into two sentences. A factual constraint is that registration closes at noon on Wednesday, which must remain unless the organizer explicitly changes it. A decision about exceptions, promises, quantities or times may have consequences for a reader even when it changes only one word. In a notice with several revisions, relying on memory is an unreliable way to identify these differences.",
          "Save the approved original as cedar-notice-v01 and the changed copy as cedar-notice-v02. Keep a copy of the source before making any further edit. If two people send you different documents with the same filename, record which one was approved and which came afterward. A comparison of two arbitrary files cannot establish which one is the authoritative version. It is your responsibility to identify the direction of the intended comparison."
        ]
      },
      {
        "heading": "Create two small drafts with known differences",
        "paragraphs": [
          "Use this six-line fictional original. For the exercise, type the content between each pair of square brackets on a separate line, without typing the brackets: [Cedar Workshop: Saturday session] [Doors open at 9:00 am.] [The session starts at 9:15 am.] [Register by noon on Wednesday.] [The room has 18 places; registration is required.] [Bring a pencil; paper will be provided.]. Every bracketed item is one line. This fixture contains a heading, two times, a deadline, capacity and a requirement, and a materials instruction.",
          "Create the revised six-line draft using the same convention: [Cedar Workshop: Saturday session] [Doors open at 9:00 am.] [The session starts at 9:30 am.] [Register by noon on Thursday.] [The room has 18 places; drop-ins are welcome.] [Bring a pencil. Paper will be provided.]. The new wording of the last sentence is a plausible readability edit. The other three changes imply differences in how the event operates. Your task is to identify them before treating this draft as ready.",
          "Before opening the comparison, predict that the heading and door-opening time will remain unchanged and that four of the six lines differ. The individual changes include a 15-minute later start, a one-day later registration deadline, removal of the registration requirement in favor of welcoming drop-ins, and replacement of a semicolon with two sentences in the last line. Make this prediction so you can compare your reading with the tool's output. No real person's private information is needed."
        ]
      },
      {
        "heading": "Read the line comparison in the correct direction",
        "paragraphs": [
          "Open the HABARI Text Diff Checker. Paste the original text into Original text and the revised text into Changed text. As you paste, the tool computes a comparison and indicates added and removed lines. Its implementation matches sequences of unchanged lines rather than simply pairing the first line in one file with the first line in the other. This is useful when an editor inserts a line, because the subsequent unchanged material can still be recognized. GNU's diffutils manual explains the general idea of comparing textual sequences line by line, although HABARI uses its own browser implementation.",
          "For the six-line fixture, expect two unchanged lines, four old lines marked removed and four new lines marked added. A replacement of a sentence can be shown as a removal and an addition rather than as one modification. The display may group several removed lines and then several added lines; do not interpret that grouping as a real-world sequence of editing operations. What matters is which content occurs in each version. Read the old and new values carefully in their surrounding context.",
          "Now try a variation: put a new line saying 'See the registration desk for directions.' between the heading and door-opening time in the revised copy without making any other changes to that version. The tool should match the heading and the old opening line, while identifying the new instruction as an added line. Although line numbers following the insertion have changed, that does not mean every later line was rewritten. Compare this variation with your original six-line test to understand why matching unchanged sequences is helpful."
        ]
      },
      {
        "heading": "Classify the meaning of each change",
        "paragraphs": [
          "Use a change register with columns for old wording, new wording, meaning, authorization and action. First record the session start: original 9:15 am; revised 9:30 am; meaning the session is scheduled 15 minutes later; authorization none in our example; action restore 9:15 unless the organizer approves the change. Notice that the doors still open at 9:00 am in both texts. You must not automatically move that time because the session time changed.",
          "Next record the deadline: original Wednesday noon; revised Thursday noon; meaning registration stays open a day longer; authorization none; action restore Wednesday. Record the capacity and requirement separately even though they appear together in one line. The capacity remains 18 places, but drop-ins are now welcome. This is a consequential change because it removes the explicit requirement to register. The fact that the number 18 is still present does not mean the registration policy remained the same.",
          "Finally record the materials line. The original says to bring a pencil and says paper will be provided; the changed line says the same two things in separate sentences. In our invented fixture, this is a permitted editorial change, assuming that the organization agrees with the style. Keeping the change does not require inventing a different materials policy. The useful output is the register that distinguishes meaning-changing revisions from formatting and editing preferences, not simply the count of colored lines on a screen."
        ]
      },
      {
        "heading": "Check limitations that matter in different document types",
        "paragraphs": [
          "HABARI compares plain text. It does not compare the page layout of two PDFs, track comments in an editable Word file, inspect hidden metadata or establish that a table remains accessible. Copying from formatted documents may alter line wraps, omit certain elements or rearrange content. If the exact visual layout matters, use an appropriate document comparison and PDF review workflow in addition to plain text. Keep the original source rather than treating a pasted extraction as definitive.",
          "The tool accepts up to 120,000 characters and 1,200 lines per text. If a longer document exceeds those bounds, split it at meaningful section boundaries and label the corresponding original and changed sections. Avoid dividing solely by a line number if one version has inserted or removed headings. For heavily reformatted text, try arranging both plain-text copies into a comparable paragraph structure. Be careful not to erase significant spaces, indentation or line breaks in documents where they matter, such as code or structured records.",
          "Line comparison is especially useful for finding small textual changes that are easy to miss while reading fluently. Consider 'Visitors may arrive' versus 'Visitors must arrive.' The visual difference is one word, but the obligation changes. Conversely, two paragraphs that are reformatted across several lines may generate a large collection of differences while the original meaning is intact. Review content by meaning and use the comparison as a location aid. Do not equate the number of additions or removals with the risk of a change."
        ]
      },
      {
        "heading": "Build and verify the final version",
        "paragraphs": [
          "Create cedar-notice-v03 from the revised version. Restore the original 9:15 am start and Wednesday noon deadline, and restore the requirement to register while retaining the room limit. Keep the improved two-sentence materials line. If the fictional directions line from the variation has not been verified by the organizer, exclude it from the final notice. You now have a candidate that preserves the stated facts while accepting the permitted editorial edit.",
          "Compare v03 directly against v01 in HABARI, rather than relying solely on the comparison with v02. The expected remaining change is the final line's punctuation and capitalization. Verify that Saturday, 9:00 am, 9:15 am, noon on Wednesday, 18 places, required registration, pencil and provided paper all remain in the approved text. In this example the final comparison should therefore show one removed line and one added line, with the other five lines unchanged. If your copy differs, inspect whether a line break or trailing space was introduced before assuming the text has a different meaning.",
          "Save the approved text and a record of the reviewer and date when actual approval takes place. Open the exact file or message that will be published, because a comparison of saved drafts does not check a last-minute manual edit to an email or web form. For sensitive or legally significant documents, follow the authorized review process rather than relying on a generic diff checker. This technique is valuable because it demonstrates the changes clearly, but ownership of the final meaning belongs to the person responsible for the content."
        ]
      }
    ],
    "tools": [
      [
        "text-diff-checker",
        "Text Diff Checker"
      ],
      [
        "word-counter",
        "Word Counter"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "GNU Diffutils manual — what textual comparison means",
        "https://www.gnu.org/software/diffutils/manual/diffutils.pdf#page=11"
      ]
    ]
  },
  {
    "slug": "plan-a-focused-workday-with-a-daily-task-planner",
    "category": "Everyday productivity",
    "title": "Plan a focused workday with a daily task planner",
    "description": "Work through three competing deadlines, calculate realistic available time, choose priorities, and build a small daily task worksheet that adapts to interruptions.",
    "intro": "A to-do list can grow much faster than the hours available to finish it. Recording all of your obligations is useful, but a successful daily plan also needs to account for deadlines, estimated effort, dependencies and interruptions. This guide follows a fictional workshop volunteer organizing an afternoon of administrative work. You can reproduce the example with HABARI's Daily Task Planner, a simple note and a clock. The aim is to choose a feasible set of deliverables, not to turn every remaining minute into work or assume that a high completion count means a productive day.",
    "sections": [
      {
        "heading": "Start with deliverables rather than vague activities",
        "paragraphs": [
          "Imagine that Mira has a four-hour window from 1 pm until 5 pm to help coordinate a weekend skills workshop. Three obligations have arrived in her inbox: send the approved room schedule by 2:30 pm, share a checked supply list by 4:30 pm, and prepare a short volunteer briefing for the following morning. A colleague may also ask for help with an unexpected delivery. She has already arranged a short break and expects to spend time replying to messages, so four hours of clock time does not equal four hours of focused writing.",
          "Write each task as a visible result. Replace 'work on schedule' with 'send the checked room schedule to the coordinator.' Replace 'supplies' with 'send the reviewed supply list with outstanding items marked.' Replace 'volunteer briefing' with 'draft the opening, key instructions and question list.' These labels make it possible to decide whether the task is truly complete rather than awarding credit for opening the file. Keep the original deadlines in a separate note so that the labels remain short enough to read on a phone.",
          "Distinguish deadlines from preferences. The room schedule is needed before a colleague prints it at 2:30. The supply list is needed before the coordinator places an order at 4:30. The briefing is useful today but its deadline is tomorrow morning. Those facts determine the order; the easiest item to complete is not automatically the most urgent. Washington University's Learning Center recommends planning ahead, separating urgency from importance and dividing larger assignments into manageable pieces. The fictional example applies that idea to an actual set of competing deliverables."
        ]
      },
      {
        "heading": "Calculate the afternoon's available capacity",
        "paragraphs": [
          "Write down all 240 minutes in the window. Reserve 15 minutes for opening the source files and checking messages, 15 minutes for a break, 20 minutes for replies and routine administration, and 30 minutes of contingency for the delivery request or overruns. Subtract 80 minutes from 240. The available planned work capacity is 160 minutes. The reserve is not a mysterious productivity bonus; it is time the fictional volunteer has explicitly protected for other activities and uncertainty.",
          "Now estimate the deliverables. The room schedule needs 20 minutes to verify the room numbers and 15 minutes to send and check the file, for 35 minutes total. The supply list needs 40 minutes to compare counts and 15 minutes to mark missing items, for 55 minutes. The volunteer briefing needs 35 minutes for a usable draft and 25 minutes for a later review, for 60 minutes. Together those estimates are 150 minutes, leaving ten minutes inside the planned capacity. If the estimates had totaled 190 minutes, the original schedule would already be infeasible by 30 minutes, before any unplanned event.",
          "Do not let the total hide early deadlines. A single 150-minute work block starting at 1 pm would theoretically finish before 5 pm, but it could still miss the 2:30 room-schedule deadline if that work were left until last. Place the deadline-constrained work first and account for dependencies, such as getting confirmation of a room change. Write any estimate that depends on another person as conditional rather than silently treating their response time as guaranteed."
        ]
      },
      {
        "heading": "Create a working board of six tasks",
        "paragraphs": [
          "Open HABARI's Daily Task Planner. Add these six entries: verify room numbers (20 minutes), send checked schedule (15 minutes), compare supply counts (40 minutes), mark and share missing items (15 minutes), draft volunteer briefing (35 minutes), review briefing (25 minutes). Choose High priority for the two room-schedule tasks and the two supply-list tasks, because both deadlines fall within the afternoon. Use Normal for the briefing tasks. In the actual planner the minutes are notes you add to the task names yourself; the priority control does not calculate durations or deadlines.",
          "The board should show six tasks, zero completed and six remaining. The planner displays High priority tasks before Normal tasks, but it does not resolve dependencies among tasks of the same priority. Use your note to put the six in their intended sequence: verify before sending, compare before reporting. A task can remain open even when a related earlier task is finished. Check only the item whose completion condition has actually been met.",
          "Create a small schedule outside the board. From 1:00 to 1:15 open files and check messages. From 1:15 to 1:50 verify and send the room schedule. From 1:50 to 2:05 handle the planned break. From 2:05 to 3:00 complete the supply list. From 3:00 to 3:20 answer routine messages. From 3:20 to 4:20 draft and review the briefing. The final 40 minutes comprise your ten-minute capacity margin and the 30-minute contingency. The schedule completes both same-day deliveries before their deadlines, without depending on the final 40 minutes."
        ]
      },
      {
        "heading": "Replan when an interruption is larger than expected",
        "paragraphs": [
          "Suppose the workshop delivery arrives at 2:05 and needs 45 minutes of attention, not the 30 you reserved. In the example it takes time that had been allocated to the supply list. That moves the supply work to 2:50–3:45. It remains within the 4:30 deadline. The routine messages then finish at 4:05, leaving 55 minutes before the end of the window. The planned briefing takes 60 minutes, so the whole original plan no longer fits by five minutes even after using its contingency and spare capacity.",
          "Do not pretend that the missing five minutes have appeared because the work was important. Complete a 35-minute usable briefing draft by 4:40 and leave the more careful 25-minute review for the next morning, unless the actual deadline requires an earlier solution. The remaining 20 minutes can cover the day-end handoff, a small unresolved detail or additional interruptions. If the morning review is not feasible, contact the person depending on it and agree on a realistic plan, rather than promising an unchecked deliverable.",
          "In the planner, after the room and supply work are done, four entries are checked and two remain. After the briefing draft is completed, five are checked and the review remains. The result is five of six tasks completed, not a failure by default and not proof that every obligation is finished. The outstanding item has a specific next action, an owner and a planned time. Note the reason for carrying it forward; this is information you can use to improve future estimates."
        ]
      },
      {
        "heading": "Use the status filters to check the board before saving",
        "paragraphs": [
          "Switch to Open to confirm that the review task is still visible. Switch to Done and verify the other five individually. The Count and progress indicator are a simple way to check completion marks, not a measure of time, quality or effort. A one-minute message and a forty-minute review each count as one item. If you split every minor action into its own completed task, the percentage can rise even though the outcome that matters remains unfinished. Define task boundaries consistently enough for the board to remain useful.",
          "HABARI supports up to 100 tasks, with task titles, High or Normal priority, completion marks and filters. Save planner on this device is an explicit action that uses the current browser's local storage. A later edit is not automatically included in the previously saved version. The tool does not synchronize across devices, integrate with a calendar or create reminders. Use a reliable separate reminder when a deadline requires notification, and avoid storing confidential material on a shared device.",
          "Before clearing completed items, make a short day-end note: room schedule sent by 1:50; supply list sent by 3:45; briefing draft completed by 4:40; review due tomorrow; interruption took 45 rather than 30 minutes. These are fictional times calculated above. Save the open board if you want to return to it. You can choose to clear completed tasks and save again later, keeping your separate note if you need a record. A browser storage failure or cleared site data can remove a saved planner, so it is not the sole record for an important work commitment."
        ]
      },
      {
        "heading": "Repeat the worksheet with your own day",
        "paragraphs": [
          "Make a five-column note for tomorrow: deliverable, deadline, estimated minutes, dependency and completion evidence. Sum your planned work, subtract the time you know is unavailable, and reserve some uncertainty rather than immediately filling every gap. Identify which deadlines cannot move and which tasks can be reduced, delegated or carried forward with the appropriate person's agreement. Add only the specific work you intend to track to the task planner.",
          "When you finish, compare estimated and actual time for one or two of your larger tasks. If the same kind of review repeatedly takes longer than expected, revise its next estimate instead of adding pressure to work faster. The purpose of this planning method is to make trade-offs visible, protect essential deadlines and preserve a clear handoff. It does not assume every day will follow the plan. Having a reliable response when the day changes is as important as the original list."
        ]
      }
    ],
    "tools": [
      [
        "daily-task-planner",
        "Daily Task Planner"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "focus-timer",
        "Focus & Break Timer"
      ]
    ],
    "sources": [
      [
        "Washington University Learning Center — time management and productivity strategies",
        "https://ctl.wustl.edu/learningcenter/resources/time-management-productivity-strategies/"
      ]
    ]
  },
  {
    "slug": "build-a-reliable-digital-document-workflow",
    "category": "Digital files & visuals",
    "title": "Build a reliable digital document workflow",
    "description": "Use a reproducible folder scheme, consistent filenames, a source-and-release register, and a recovery drill to keep document versions clear.",
    "intro": "Digital work often fails at the handoff rather than during writing. Someone sends the wrong version, a downloaded file loses its project context, or a conversion overwrites the only editable original. A reliable workflow does not require an elaborate document management system for every small project. It requires clear naming, separation of source and release copies, explicit checks and a plan for recovering important files. This guide uses a fictional neighborhood reading club preparing a registration notice, a schedule and a handout. You can recreate the workflow with harmless practice documents and HABARI's free file utilities.",
    "sections": [
      {
        "heading": "Identify the files, owners and release destinations",
        "paragraphs": [
          "Imagine that the reading club has scattered documents on a laptop: poster-final.pdf, Schedule.docx, schedule-new.docx, IMG_0012.jpg, IMG_0013.jpg and notes.txt. Some were downloaded from an email and some created locally. The names do not reveal which schedule is approved, how the two photographs relate to the handout, or whether poster-final is the finished notice for this month or last month. The organizer plans to send an updated package next Friday. A folder cleanup alone cannot establish which file should be released.",
          "Start by making an inventory. Create a note with six rows, one per file or source document, and record its current location, what it appears to contain, who created or supplied it, and its approval status if known. If the approval status is unknown, write unknown. For the two fictional schedule files, ask the responsible organizer which one has the correct time rather than selecting the more recently modified file by default. Modification timestamps can be affected by copying and editing; they are not a substitute for an approval record.",
          "Decide who receives each deliverable. Staff need the original editable schedule and an approved reference copy, whereas participants need only the final handout. The original photographs are useful for making another high-quality output but should not automatically be emailed with the handout. Keep copies separate when audiences differ. The goal is a reliable mapping from approved content to a specific recipient, not one large folder that everybody must search."
        ]
      },
      {
        "heading": "Create a small, predictable folder structure",
        "paragraphs": [
          "Use a single project folder named reading-club-2027-01 for this example. Within it create 01-inbox for received material, 02-source for retained editable or original files, 03-work for changeable drafts, 04-review for candidate copies awaiting approval, and 05-release for approved deliverables. A sixth folder called 06-record can contain your inventory and release log. The numeric prefixes help keep the sequence visible in a normal sorted folder view. You can use fewer folders for a simpler project; the important separation is between originals, work in progress and release copies.",
          "Copy the six harmless example files into the inbox or recreate dummy files with the same names. Do not delete or overwrite the originals at this stage. When the organizer identifies the approved schedule source, store an unchanged copy in 02-source. Move or copy candidates into 03-work for editing, and keep the source unchanged. A screenshot or photo can be stored alongside the source if it is needed to reproduce a later conversion. Avoid duplicating unrelated personal documents across the whole project.",
          "The Smithsonian guidance hosted by the US National Archives recommends distinctive, consistent names and suitable folder organization; the National Archives also emphasizes portability across systems. This folder structure is an original applied example, not a mandatory government filing system. If you use it in an organization, adapt it to approved retention rules, permissions and existing shared storage rather than creating conflicting private copies of official records."
        ]
      },
      {
        "heading": "Use filenames that remain meaningful outside their folders",
        "paragraphs": [
          "Choose a pattern consisting of project, content, date and version. The example schedule working file can be readingclub-schedule-20270105-v01.docx, the next working revision readingclub-schedule-20270105-v02.docx, and its reviewed reference export readingclub-schedule-20270105-v02.pdf. The date in this example identifies the scheduled document revision date, not the event date. Decide which meaning your project uses, and write it down. If the date matters for sorting, a four-digit year followed by two-digit month and day avoids the ambiguity of 01-05-27 in different locales.",
          "Use zero-padded versions so that v02 precedes v10 in a typical alphabetic listing. Keep the extension matching the real file format. Changing a JPEG filename from .jpg to .pdf does not convert the file. Likewise, adding final to the name does not establish approval. The project and content labels help the file make sense if it later appears in another person's Downloads folder. For a very deep shared directory, keep names short enough for the actual systems that will use them.",
          "Make a small before-and-after register: Schedule.docx becomes a verified source copy named readingclub-schedule-source.docx; schedule-new.docx becomes a candidate with version v01 or v02 after its status is determined; IMG_0012.jpg and IMG_0013.jpg become readingclub-handout-p01.jpg and readingclub-handout-p02.jpg after their page identities are confirmed. If the photographs arrived in the opposite order, assign page numbers according to their content rather than relying on capture times. Record the original filename beside its new name when provenance or easy reconciliation matters."
        ]
      },
      {
        "heading": "Convert and compare using expendable working copies",
        "paragraphs": [
          "Suppose the revised reading schedule needs to be emailed to participants as a PDF. Work on the editable source copy in the working folder. If the text is the essential requirement, HABARI's Word to PDF Converter can extract editable DOCX text and create a browser print view; do not expect it to preserve the exact original layout, images, table structure or typography. For a schedule whose table and layout are essential, use the document editor's native PDF export and inspect its output. Give the converted result a corresponding versioned filename in 04-review rather than overwriting the source.",
          "Use the two sample photographs to create a separate PDF handout in HABARI Image to PDF. Confirm each photograph's visual order by its page label and use the ordering controls. Download the result into the review folder with a descriptive name rather than leaving it as the generic download filename. Open the resulting file and check that all expected pages are present and legible. If the source photographs are editable or high-resolution originals, preserve them; a generated PDF may not provide the same editing flexibility.",
          "When updating the notice's wording, compare the old and new text with the HABARI Text Diff Checker and review any change to times, deadlines, prices or instructions against the organizer's approved facts. This plain-text tool does not compare PDF layout or hidden document material. Use an appropriate visual and document review process where those elements matter. Record the checks performed on the candidate, not just that a conversion or download succeeded."
        ]
      },
      {
        "heading": "Release the exact approved file and record the handoff",
        "paragraphs": [
          "Write a three-row release register for the real deliverables in this fictional exercise. Row one: schedule, readingclub-schedule-20270105-v02.pdf, expected one page with all confirmed session times, approval pending. Row two: handout, readingclub-handout-v01.pdf, expected two pages in order, approval pending. Row three: notice, readingclub-notice-v03.pdf, expected single page with the correct registration deadline, approval pending. Page counts are invented examples and should come from the intended source in a real project.",
          "After the responsible person actually approves each candidate, record the date, reviewer, approved filename and destination, then copy that exact file into 05-release. Do not silently replace a released document with a different version under the same name. If a correction is needed, create the next version, repeat the relevant checks and specify which copy supersedes the previous one. Open the specific attachment you are about to send and compare its name and contents with the release register. This simple check catches many last-minute file-selection errors.",
          "For sensitive records, obtain permission to process and distribute documents and use the storage and access controls required by your organization. HABARI's local processing does not itself establish that a device or a file is approved for disclosure. Renaming a file is not redaction, and placing it in a release folder does not remove hidden information. Use a dedicated reviewed disclosure process when confidentiality or legal retention requirements apply."
        ]
      },
      {
        "heading": "Test recovery and maintain the project when it grows",
        "paragraphs": [
          "In its guidance on preserving digital photographs, the Library of Congress recommends selecting and organizing files and keeping copies on different storage media. Apply that principle with the fictional exercise: create an authorized backup of the project in a separate storage location that is suitable for the data. A single synchronized folder may replicate accidental deletions; check whether the service has actual version history, restore options and retention that meet your needs. Do not assume these are enabled simply because files appear on two devices.",
          "Run a harmless recovery drill using a dummy document, not a valuable original. Locate readingclub-notice-v03.pdf in your release register, then reproduce a copy from the backup into a new test folder. Open the restored file, verify page count and a distinctive sample heading, and check that the original project is unchanged. If you cannot identify the correct backup copy, improve the naming and inventory before relying on the system. Remove the dummy recovery copy according to your normal storage process when the exercise is complete.",
          "When you begin the next project, reuse the pattern rather than copying old final files blindly. Review which files you need, which versions are authoritative and which copies can be cleaned up under applicable retention rules. Keep the release log and any required source data in the approved location. The value of the workflow is the ability to answer three questions quickly: where is the original, which version was approved, and can the approved copy be retrieved when needed."
        ]
      }
    ],
    "tools": [
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "word-to-pdf-converter",
        "Word to PDF Converter"
      ],
      [
        "image-to-pdf",
        "Image to PDF"
      ],
      [
        "text-diff-checker",
        "Text Diff Checker"
      ]
    ],
    "sources": [
      [
        "Smithsonian file naming guidance hosted by the National Archives",
        "https://www.archives.gov/files/preservation/formats/pdf/naming-and-organizing-files.pdf"
      ],
      [
        "National Archives — sustainable file and folder naming",
        "https://www.archives.gov/records-mgmt/bulletins/2015/2015-04-appendix-b.html"
      ],
      [
        "Library of Congress — four tips for preserving digital photographs",
        "https://blogs.loc.gov/thesignal/2011/10/four-easy-tips-for-preserving-your-digital-photographs/"
      ]
    ]
  },
  {
    "slug": "create-a-readable-pdf-from-phone-photos",
    "category": "Digital files & visuals",
    "title": "Create a readable PDF from phone photos",
    "description": "Photograph a three-page practice handout, verify page order and orientation, calculate fitting margins, and inspect the PDF before sharing.",
    "intro": "Photographing paper pages with a phone can be a convenient way to assemble a reference document, but putting those images in a PDF does not automatically make the result complete, readable or searchable. A single missing corner, an upside-down page or a blurred number can make the whole packet unusable. This guide uses a fictional three-page craft workshop handout to demonstrate HABARI's Image to PDF tool. It includes a reproducible ordering exercise, page-fit calculations and inspection checks. The practice pages contain no personal information, and the sample file sizes are illustrative rather than measured results.",
    "sections": [
      {
        "heading": "Create a harmless three-page document with known features",
        "paragraphs": [
          "Prepare three sheets of ordinary paper or create three practice images in a document editor. On the first write Page 1, Materials, followed by Pencil, Ruler, Paper and a small note in one corner: bring two sheets. On the second, draw a landscape-format diagram with three labeled steps: Fold, Mark, Open. On the third write Page 3, finishing instructions, and a short identifier such as K-018 near the bottom edge. Use sufficiently different headings and page identifiers that you can immediately recognize each page in a file preview.",
          "Your goal is a correct three-page PDF in that exact order, with every heading, small annotation and diagram arrow readable at the recipient's expected viewing size. Keep a separate checklist of the features you intend to verify. A real packet might contain requirements specified by a school or other destination, such as a particular page size, upload limit or searchable text. Confirm those requirements first, because an image-only PDF cannot satisfy every document submission rule.",
          "Decide whether the images are permitted to be captured, processed and shared. For this practice fixture, no genuine identification documents, customer details or confidential material are necessary. If you later process real records, follow the applicable permission, privacy and storage rules. A successful PDF export is not the same as a reviewed disclosure. It may contain visible material that should not be shared, and the converter does not guarantee removal of photo metadata."
        ]
      },
      {
        "heading": "Capture and inspect the source images before conversion",
        "paragraphs": [
          "Place the first practice sheet on a flat, uncluttered surface and use even lighting that keeps the smallest handwriting visible. Hold the phone so the page appears roughly rectangular instead of slanting sharply. Check that every corner is included, then take the second and third images. If a shadow obscures the bottom identifier or the paper curls, retake that image while the original page is available. An image-to-PDF container cannot reconstruct a detail discarded during photography.",
          "View the images at a comfortable zoom before naming them. Check that the letters in K-018 are distinguishable: K, a hyphen, zero, one, eight. A blurred zero could look like the letter O and a blurred one could be mistaken for another stroke. Confirm the first annotation and all arrows in the second diagram. If you adjust rotation or crop edges in an image editor, save a separate corrected copy and open that exact copy independently. Do not crop out any content you need.",
          "Use filenames such as craft-p01-materials.jpg, craft-p02-folding.jpg and craft-p03-finish.jpg after verifying their contents. Phones may use image formats not supported by the converter, such as HEIC. HABARI Image to PDF accepts JPEG and PNG files only, not arbitrary extensions. Use a suitable original-image export or conversion method to create compatible copies, then inspect them. JPEG orientation metadata may not be applied by this PDF tool, so create correctly oriented visible source copies before relying on the page orientation setting."
        ]
      },
      {
        "heading": "Choose the page layout and predict its effect",
        "paragraphs": [
          "HABARI lets you select A4, US Letter or Fit page to image, an orientation option for fixed page sizes and a margin from zero to 72 points. For the exercise, suppose the first and third source images are upright portrait shapes with dimensions of 1200 by 1600 pixels and 900 by 1200 pixels, while the diagram is 1600 by 1200. Choose US Letter, Match each image and a 24-point margin. The expected result is two portrait pages and one landscape page. Page sizes are 612 by 792 points for portrait Letter and the reverse for landscape.",
          "For the first source, subtract twice the margin from the fixed page dimensions. This leaves 564 points of width and 744 points of height. To fit a 1200 by 1600 image proportionally, calculate the smaller scale of 564 divided by 1200 and 744 divided by 1600. The second factor is 0.465, so the drawn image occupies 558 by 744 points. Because the tool centers it, the horizontal margin is 27 points on either side and the vertical margin is 24 points. There is no crop in this calculation. The third source has the same aspect ratio and therefore fits the same visible rectangle, although the underlying pixel detail is different.",
          "The landscape diagram in the middle has an available landscape area of 744 by 564 points. Its fit factor is again 0.465, resulting in a 744-by-558-point drawn image with 24-point horizontal and 27-point vertical margins. These are derived values from the actual layout formula, not a claim about the quality of a printed diagram. The Fit page to image option instead builds a page based on each image's scaled dimensions plus the margins. If a submission requires uniform Letter or A4 page sizes, prefer the fixed size and inspect mixed orientation rules specified by the recipient."
        ]
      },
      {
        "heading": "Build the PDF and deliberately practice correcting page order",
        "paragraphs": [
          "Open Image to PDF and select the three JPEG or PNG practice images. The tool supports one image per page, up to 15 images, 40 MB combined input size and 40 megapixels per image. You may see them appear in an order different from the one intended, because your file picker and device can influence selection order. For the exercise try selecting Page 3, then Page 1, then Page 2 if the picker permits it. Inspect the numbered list; use the up and down arrows beside each image to arrange Page 1, Page 2 and Page 3.",
          "Select the layout above, create the PDF, download it and rename the resulting generic file to craft-handout-v01.pdf. Record the three expected filenames and page identifiers before opening the export. The result card should report three pages, but a count of three is not enough: Page 1 could accidentally be repeated while Page 3 is missing. Open the saved file in a separate PDF viewer and move through each page explicitly.",
          "Compare the PDF's page order with the checklist. The first page must show Materials and bring two sheets; the second must be landscape and its arrows must make sense; the third must show K-018. Inspect the page orientation as well as the orientation of the visible image inside it. If text appears sideways even on the expected page size, correct the actual image rotation using an appropriate image editor and rebuild. Changing portrait to landscape adjusts page geometry; it is not the same operation as rotating the pixels."
        ]
      },
      {
        "heading": "Inspect size and readability as two different tests",
        "paragraphs": [
          "Suppose the three practice sources occupied 3.5 MB, 4.2 MB and 2.3 MB. The hypothetical combined input is 10 MB, comfortably below the current input limit. That arithmetic does not tell you that the output will also occupy exactly 10 MB. The PDF adds a container, and embedding behavior and image formats can affect the result. Record the actual downloaded PDF size. If the recipient imposes a 5 MB output limit and your export exceeds it, create smaller source copies before making another PDF instead of assuming the tool always compresses.",
          "For example, try the HABARI Image Compressor & Resizer on your original diagram and make an appropriate JPEG or PNG copy. Keep the original and compare the revised output at the intended viewing size. A diagram with small, high-contrast text may require more detail than a simple photograph. A shorter file is not an improvement if it makes the third identifier unreadable. Use the smallest acceptable candidate only after checking readability and the recipient's format requirements.",
          "Distinguish an image-only PDF from a searchable or accessible text document. HABARI embeds pictures; it does not perform optical character recognition, correct scanning distortion or create selectable document text from the image. Adobe's documentation distinguishes scanned image data from text recognized by OCR. If your task calls for searchable text, use an appropriate OCR method and review its output for errors. For example, search for the fictional K-018 after recognition, and compare the result with the original. An OCR result can be wrong even if a search appears to work."
        ]
      },
      {
        "heading": "Finish a release checklist and preserve the originals",
        "paragraphs": [
          "Make a small release record with three rows: expected page label, source filename, visual check and pass or fail. For the practice example, include the three distinctive features rather than merely writing all good. Record the page count, final downloaded size, required page dimensions and whether text search is required. If a printed copy matters, inspect an actual print proof with the recipient's intended paper settings. A page can appear acceptable on a bright screen but look too small or low-contrast at print size.",
          "If you have more than fifteen pages, process suitably sized, ordered batches and merge them using an appropriate PDF utility, then reconcile the full page range and total against the source list. Avoid combining unrelated or unauthorized records just because they are available on your device. Keep the original photos separately from the PDF; the output is a delivery copy, and later improvements may need better source images. The final test is whether the correct person can open the exact file, find every intended page and read every important detail."
        ]
      }
    ],
    "tools": [
      [
        "image-to-pdf",
        "Image to PDF"
      ],
      [
        "image-compressor",
        "Image Compressor & Resizer"
      ],
      [
        "pdf-tools",
        "PDF Tools"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "Adobe Acrobat — recognize text in scanned documents",
        "https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/recognize-text.html"
      ],
      [
        "Adobe Acrobat — correct recognition errors",
        "https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/fix-scanned-text.html"
      ]
    ]
  },
  {
    "slug": "track-a-recurring-habit-without-misleading-yourself",
    "category": "Everyday productivity",
    "title": "Track a recurring habit without misleading yourself",
    "description": "Use a seven-day practice log, distinguish unfinished from unrecorded days, calculate fair completion rates and redesign the next week's plan.",
    "intro": "A recurring-task tracker helps you see patterns, but a row of checkmarks can also encourage misleading conclusions. An unchecked day may be a missed task, a day that has not happened yet, or a day on which the task was never planned. A total can rise because you added easy activities rather than because an important one became more consistent. This guide uses a fictional learner maintaining a reading routine, a file-organizing routine and a short self-check quiz. You will reproduce one week in HABARI's Habit Tracker, interpret the results with appropriate denominators, and create an intentional next-week plan.",
    "sections": [
      {
        "heading": "Define a clear condition for each completion mark",
        "paragraphs": [
          "Consider a fictional learner named Rowan who wants to make study materials easier to find and retain. For one Monday-to-Sunday week, Rowan plans to read for ten minutes, organize the day's study files and answer three questions about recently learned material. These are ordinary practice tasks, not health or lifestyle prescriptions. Each check should correspond to a specific behavior that has actually happened. 'Study more' is too vague to judge consistently; 'answer three questions without looking at the notes first' gives a clearer completion rule.",
          "Write the rule for each task before entering it in the tracker. For reading, check the day when ten minutes of the assigned reading are completed. For file organization, check when the day's relevant files are in the intended project folder and a needed document can be found. For the self-check, check when three questions have been attempted and compared with the source, whether or not the initial answers were correct. The self-check measures an activity, not mastery. Record the number of correct answers separately if that learning outcome matters.",
          "Decide whether you truly intend every habit to occur every day. HABARI's tracker uses a seven-day grid, without separate weekday-only or skipped-day statuses. If your plan calls for file organization only on days you attend class, label that schedule in a separate note and avoid treating all seven squares as seven expected opportunities. For our practice exercise the three tasks are intended for all seven days, so the full-week denominator is twenty-one habit-days."
        ]
      },
      {
        "heading": "Enter a reproducible seven-day sample",
        "paragraphs": [
          "Open the HABARI Habit Tracker. Choose a date in a harmless practice week: August 4, 2027. The tool resolves the chosen date to its Monday, August 2, 2027, and displays the week through Sunday, August 8. If the currently displayed week differs, select Start new week and reset checks. This action preserves existing habit names but clears marks; use a practice browser or make sure any previous data you need is recorded first. Remove sample habits that are not part of the exercise and create the three defined above.",
          "Mark reading on Monday, Tuesday, Thursday, Friday and Sunday. Leave Wednesday and Saturday unchecked. Mark file organization on Monday, Wednesday, Friday and Saturday. Mark the self-check on Tuesday, Thursday and Sunday. The reading row should report five of seven, file organization four of seven, and self-check three of seven. The aggregate should report twelve of twenty-one habit-days. This is a fictional fixture that lets you check your interpretation of the displayed total without entering private information.",
          "Calculate the aggregate: twelve divided by twenty-one, multiplied by one hundred, is about 57.1 percent. The individual rates are approximately 71.4 percent for reading, 57.1 percent for organizing files and 42.9 percent for the self-check. Notice that the aggregate conceals variation. If Rowan's most important goal is testing understanding, the self-check row is more relevant than the combined figure. The tracker treats each habit-day equally and does not know which activity affects the learner's objective most."
        ]
      },
      {
        "heading": "Interpret progress while the week is still underway",
        "paragraphs": [
          "Now imagine looking at the same tracker at the end of Wednesday. At that point, the reading row has two marks, the file-organization row has two and the self-check row has one. The five completed habit-days are displayed against the full-week possible total of twenty-one. Five divided by twenty-one is about 23.8 percent. That number answers 'how much of the whole weekly grid is checked so far?' It does not answer 'how often have I completed tasks on days that have already happened?'",
          "By Wednesday evening, only three days have elapsed. For three daily tasks, there have been nine possible opportunities. Five divided by nine is about 55.6 percent. Both percentages are mathematically correct, but they use different denominators. If you compare Wednesday's 23.8 percent full-week progress with Sunday's 57.1 percent full-week total, the increase mostly reflects that four additional days became available, not necessarily an improvement in consistency.",
          "Make a working note containing the date of the observation, completed opportunities and elapsed planned opportunities. For a Monday-through-Friday routine, the denominator is not seven by default. If Rowan intended file organizing only on weekdays and marked Monday, Wednesday and Friday, three of five planned opportunities would be 60 percent. The HABARI row still displays three of seven because it models the seven-day grid, so calculate such a customized rate in your own note instead of mislabeling the displayed value."
        ]
      },
      {
        "heading": "Separate missed activities from missing observations",
        "paragraphs": [
          "Suppose Rowan forgot to update the tracker on Saturday but did save the day's files. On Sunday, Rowan can verify the files are in the right folder and update Saturday's mark according to the established condition. But if Rowan cannot recall whether the self-check happened, the absence of a reliable record is not proof that it happened or proof that it did not. Leave the square unchecked and record unknown in a separate note. The check grid is binary, not a three-state record of completion, noncompletion and unknown.",
          "An honest end-of-week note might say: reading five verified days, Saturday status unknown; file organization four verified days; self-check three verified days. You can report five of seven verified reading opportunities as the lower confirmed count without asserting that the two unchecked days definitely contained no reading. If you would rather report five of six known observations, state that one observation is unknown and that the denominator has changed. Avoid selecting whichever percentage looks most impressive while hiding the missing observation.",
          "Review reasons at the level of the routine rather than labeling yourself based on a single missed square. An interrupted class schedule might have removed the planned review window. A computer issue may have prevented file organization. No causal conclusion follows automatically from the checkmarks; they indicate when a defined task was recorded. If a categorical reason matters, note it separately with minimal personal information. That note can inform your plan without converting the tracker into an intrusive or overly detailed record."
        ]
      },
      {
        "heading": "Design a fair comparison for the following week",
        "paragraphs": [
          "Suppose in a second fictional week Rowan completes six reading days, five file-organizing days and four self-check days. The new total is fifteen of twenty-one, about 71.4 percent. Compared with the first week's twelve of twenty-one, that is an increase of approximately 14.3 percentage points. It is also a relative increase of 25 percent in the number of checked habit-days, from twelve to fifteen. These are different descriptions of the same synthetic change. Neither figure establishes why the routine improved or whether examination scores will change.",
          "If Rowan adds an easy fourth task that gets seven checks, the second week's grid would now contain twenty-eight opportunities and twenty-two checked days: about 78.6 percent. It would be misleading to claim that the original three tasks had a 78.6 percent rate. Compare the unchanged three-task subset, fifteen of twenty-one, separately from the new four-task total. Similarly, if you reduce a task's completion rule from ten minutes of reading to opening a document, note the change instead of treating successive rates as directly comparable.",
          "The US Department of Education's Institute of Education Sciences publishes a practice guide on organizing study and assessing learning through methods such as retrieval and spaced study. For this educational example, keep the self-check activity separate from verified learning. A row of completed quiz attempts may still reveal that an idea needs more explanation. Use the answers to decide which material to revisit rather than rewarding checks regardless of whether the practice was useful."
        ]
      },
      {
        "heading": "Preserve a minimal history and revise the next plan",
        "paragraphs": [
          "HABARI's Habit Tracker supports up to twenty habits for one Monday–Sunday week. It saves only when Save week on this device is pressed and does not maintain a week-by-week history or synchronize between browsers. Starting another week clears the current checkmarks but retains the habit names. Before changing weeks, record the week start date, defined conditions, counts and any relevant missing observations in a suitable note. Save the current browser record if you still need it, and keep any longer-term record separately.",
          "Decide on one experiment for the next week rather than changing every condition. In the fictional scenario the self-check has the lowest rate. Rowan might place the practice questions adjacent to the reading notes and set aside a suitable time after class. The next week can then be compared using the same three-question completion rule and the same planned opportunities. If the schedule changes, document why. The tracker does not send reminders, create a calendar appointment or guarantee behavior change.",
          "At the end of the next week, review both activity and evidence: whether the planned tasks happened, whether the records are complete and whether the work supports the original goal. Keep the categories simple and protect personal information when saving in a shared browser. The most valuable part of the tracker is an accurate record that helps you choose a useful next step, not an impressive percentage detached from its denominator."
        ]
      }
    ],
    "tools": [
      [
        "habit-tracker",
        "Weekly Habit Tracker"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "calendar-generator",
        "Calendar Generator"
      ],
      [
        "flashcard-study",
        "Flashcard Study Tool"
      ]
    ],
    "sources": [
      [
        "IES What Works Clearinghouse — organizing instruction and study to improve student learning",
        "https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published"
      ],
      [
        "Washington University Learning Center — study strategies",
        "https://ctl.wustl.edu/learningcenter/resources/study-strategies-for-success/"
      ]
    ]
  },
  {
    "slug": "use-a-focus-timer-for-a-study-block",
    "category": "Study & learning",
    "title": "Use a focus timer for a study block",
    "description": "Work through a timed study session with a short retrieval exercise, an interruption plan, measured completion evidence and a later review.",
    "intro": "A timer can tell you when a study period ends, but it cannot tell you whether you understood the material. A useful focus block needs an achievable task, a way to check learning and a realistic plan for interruptions and breaks. This guide uses a fictional learner preparing for a short geography lesson and builds a one-hour plan around HABARI's Focus and Break Timer. The times and scores in the worked scenario are examples, not measured results or a promise that a particular timer setting will improve everyone's learning.",
    "sections": [
      {
        "heading": "Define what you should be able to do at the end",
        "paragraphs": [
          "Imagine that Noor has sixty minutes before another appointment. The learning material is a small lesson on maps and directions. A vague goal such as 'study geography for one hour' is easy to record but difficult to evaluate. Instead, write three outcomes: explain the difference between a map's scale and its orientation, interpret a fictional route using four directions, and identify one mistake to correct. The study period becomes a specific task with evidence rather than a countdown without a destination.",
          "Create a harmless reference sheet with two statements. Statement one: a diagram uses a scale in which one centimeter on paper represents two kilometers on the ground. Statement two: the compass arrow points north, so directions are taken relative to that arrow. Draw a simple grid where a library is three squares north of a park and a station is two squares east of the library. Each square in this invented diagram represents two kilometers along the grid. The small example allows you to calculate distances and directions without needing an external map or real address.",
          "Before starting, note the exact question that will indicate understanding: from the park, describe how to reach the station using the grid paths and calculate the total path length. The correct route is north three squares, then east two squares, for five squares or ten kilometers along that grid path. This is not the straight-line distance, which would be a different calculation. By defining the expected answer in advance, you can check whether the later practice actually addressed the learning goal."
        ]
      },
      {
        "heading": "Allocate time for different kinds of study",
        "paragraphs": [
          "Reserve five minutes to prepare the reference sheet and write the goal, twenty minutes of focused reading and worked examples, five minutes for a break, fifteen minutes of closed-notes retrieval practice, five minutes for a second break, and ten minutes for reviewing mistakes and setting the next step. The sum is sixty minutes. These are selected lengths for this particular task and available time, not a universal study prescription. If the appointment is fixed, finish on time rather than turning the buffer into an unlimited extension.",
          "The US Department of Education's Institute of Education Sciences identifies spacing, worked examples and quizzing among recommended ways to organize instruction and study. The fictional block applies those principles by including both studying the example and retrieving the answer without immediately consulting the source. A timer by itself is not a validated measure of retention. Scheduling a separate later review is useful for testing whether the material remains accessible after a gap.",
          "In HABARI Focus and Break Timer, choose Focus and select twenty minutes for the first block. The tool defaults to twenty-five minutes for Focus, five for Short break and fifteen for Long break, but supports selected custom session lengths. After the focus block is over, explicitly choose the break mode, then the fifteen-minute focus session. The tool does not automatically sequence an entire schedule; the user selects the next mode. Prepare the worksheet and place unrelated tasks in a separate note before you begin."
        ]
      },
      {
        "heading": "Use the first timed block to work, not just watch the clock",
        "paragraphs": [
          "Start the twenty-minute Focus session after your five-minute setup. Read the two reference statements and describe them in your own words. Work the example from the park to the library to the station on a fresh piece of paper. Explain that the path length equals the sum of the lengths of the path segments; in the example you travel six kilometers north and four kilometers east. A different route location or a different scale would change the numerical answer, even if the same reasoning applies.",
          "Now change one feature of the diagram. Imagine each square represents three kilometers rather than two. The same five-square route becomes fifteen kilometers. Write both answers on the worksheet with the correct scale next to each. This is a controlled variation: the geometry and order stay the same while the scale changes. It helps you distinguish recalling a single answer from using the rule on a new example.",
          "If you become stuck, mark the difficulty and consult the source or a worked example rather than continuing to stare at the timer. For example, if you accidentally answer with five kilometers because you counted squares but forgot the scale, write 'multiply by scale' next to the error. The goal is to understand the cause of the error rather than count minutes of apparent study. After twenty minutes, stop the active work, select the planned five-minute Short break and take the interruption-free break you allocated."
        ]
      },
      {
        "heading": "Run retrieval practice with a specific scoring rule",
        "paragraphs": [
          "During the next fifteen-minute Focus session, cover the reference sheet. Try these four short questions: What does one centimeter represent at a scale of two kilometers per centimeter? Which direction leads from the park to the library? What is the five-square path length at two kilometers per square? What would change if each square represented three kilometers? Write all four answers before uncovering the reference. Score each one as correct only if the units and direction or numerical relationship are clear.",
          "The expected answers are two kilometers, north, ten kilometers along the path, and fifteen kilometers along the same path. Suppose Noor writes two kilometers, north, five kilometers and fifteen kilometers. The result is three of four correct, or 75 percent. The third item reveals a mismatch between the count of squares and the measured distance; the learner can understand the scale in one example and still forget it in another. Do not treat four questions as a comprehensive assessment of geography or a predictor of a future exam score.",
          "Keep the result separately from the timer's session count. After the second focus session expires, the HABARI display reports two completed focus sessions on that page if both completed without a reset. It does not record how many questions you attempted, whether the questions were correct or how much time was actually spent thinking about the content. Record the score and error reason yourself. If you use HABARI's Flashcard Study Tool for review, create a card that asks how to calculate a path length from a grid scale rather than just memorizing the ten-kilometer answer."
        ]
      },
      {
        "heading": "Account for interruptions without inventing elapsed work",
        "paragraphs": [
          "Suppose an unrelated conversation interrupts the twenty-minute session after twelve minutes. At that point eight minutes remain. Press Pause if the conversation will prevent studying, and resume when you return. If the conversation takes four minutes, the original twenty-minute focused interval now occupies twenty-four minutes of wall-clock time. With an appointment exactly one hour after setup began, you must still adjust the remaining schedule. Consider shortening a later flexible activity or recording the outstanding review for a later planned session rather than rushing through everything.",
          "If you leave the timer running while attending to something else, its elapsed wall-clock count still decreases. The display may reach zero when you were not studying, so the session count should not be interpreted as uninterrupted focused effort. HABARI computes remaining time against the wall clock when the page is active or when you return to its tab. It does not promise an alarm in the background. A refresh or closing the page resets the timer and session count. If you need a dependable appointment alert, use a separate appropriate reminder and verify its settings.",
          "Make a simple planned-versus-observed note: preparation planned five minutes; first focus planned twenty, observed twenty-four elapsed with four minutes interrupted; first break planned five; retrieval planned fifteen; second break planned five; review planned ten. If the final review must move, write the specific activity that remains rather than marking the entire schedule complete. This distinguishes a real interruption from an inaccurate initial estimate."
        ]
      },
      {
        "heading": "Use the closing minutes to choose tomorrow's review",
        "paragraphs": [
          "After the retrieval exercise and the planned second break, compare all four answers with the reference. For the mistaken five-kilometer answer, redo the multiplication and write the unit at each step: five squares times two kilometers per square equals ten kilometers. Then make a different practice question: the grid has four squares along the route, and each square represents three kilometers. The correct path length is twelve kilometers. Explain why before checking it. This small change tests the method instead of repeating the identical original problem.",
          "Write a later review plan: reattempt the two scale questions without the original notes tomorrow, then check your answers. You can add that item to HABARI's Daily Task Planner, but remember that the planner does not send reminders or integrate with a calendar. Use an appropriate reminder if you need one. At the following review, record whether you solved the changed example independently and which concept remains uncertain.",
          "A good study block ends with evidence: the completed worksheet, the four-question score with its limitations, one corrected misconception and a defined next step. Use your own schedule and subject to select timer durations and suitable breaks. The key is not accumulating as many completed timers as possible; it is using the available period to practice a real skill, check your understanding and set up a meaningful later review."
        ]
      }
    ],
    "tools": [
      [
        "focus-timer",
        "Focus & Break Timer"
      ],
      [
        "flashcard-study",
        "Flashcard Study Tool"
      ],
      [
        "daily-task-planner",
        "Daily Task Planner"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "IES What Works Clearinghouse — evidence-based study guidance",
        "https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published"
      ],
      [
        "Washington University Learning Center — improve your processing and studying",
        "https://ctl.wustl.edu/learningcenter/resources/improve-your-processing-improve-your-studying/"
      ]
    ]
  },
  {
    "slug": "improve-precision-with-advanced-synonyms",
    "category": "Study & learning",
    "title": "Improve precision with advanced synonyms",
    "description": "Practice three groups of near-synonyms with original contrasting sentences, a context-selection test and a repeatable vocabulary error log.",
    "intro": "Choosing an advanced synonym is not simply trading a familiar word for a longer one. Words that share a dictionary meaning can suggest different degrees of certainty, motives, kinds of evidence or levels of formality. This guide uses three groups of English words that are useful for reading and writing: meticulous and scrupulous; equivocal and tentative; corroborate and substantiate. You will choose words for fictional work and study situations, explain the choice, and use the HABARI English Vocabulary Quiz and Flashcard Study tools to continue practicing. The examples are original; they are not reported exam questions or a claim to measure your general English proficiency.",
    "sections": [
      {
        "heading": "Treat a synonym as a possibility, not a direct replacement",
        "paragraphs": [
          "Imagine a coworker asks you to improve the sentence 'The reviewer was careful.' Before replacing careful, ask what the reviewer did. Did they inspect twenty individual line items? Did they refuse to hide a discrepancy? Did they achieve unusually accurate measurements? Each answer points toward a somewhat different description of care. A sentence can be grammatically correct with several adjectives while communicating different things. Your task is to preserve the intended distinction, not find the most elaborate term.",
          "Build a small word record with five fields: word, part of speech, central meaning in your own words, one useful context and one context where another term would be clearer. Read a reliable dictionary entry to check spelling, register and sense. Cambridge Dictionary's entries are useful reference points for these exercises. Avoid assuming two words are always interchangeable just because a thesaurus lists them together. Usage changes with the surrounding phrase, region and intended emphasis.",
          "Use the following pairs as a practice set. They overlap, and the suggested answer is the word that best expresses the emphasis made explicit by each fictional situation. Other acceptable wording may exist. If you can explain a reasonable alternative without changing the facts, that is stronger evidence of understanding than memorizing a list of supposed one-to-one replacements."
        ]
      },
      {
        "heading": "Careful in detail or careful about doing the right thing?",
        "paragraphs": [
          "Meticulous can describe attention to small details. Scrupulous can also describe extreme care, and it can carry an important sense of integrity or conscientious adherence to a rule. In ordinary writing these senses overlap. To see the difference, imagine a volunteer checks an event packet against a schedule. She compares every room number, punctuation mark and row heading on all six pages. The packet is accurate because she examines the details carefully. Calling the review meticulous emphasizes that detailed process.",
          "Now imagine a second volunteer notices that an attendance report contains an unconfirmed participant count. Even though the larger count would make the event look successful, he records only the confirmed count and clearly labels the rest as unknown. Calling this scrupulous reporting emphasizes the commitment to correctness and honesty, not merely the number of details checked. A meticulous review could be accurate in form and still deliberately misleading if it selected only favorable facts. Scrupulous in its ethical sense directs attention to a different aspect of the situation.",
          "Try completing two sentences. A: 'The technician made a ___ inventory, checking the label on every cable.' B: 'The auditor was ___ about disclosing the missing receipt even though no one had noticed it.' Our preferred terms are meticulous for A and scrupulous for B. Scrupulous could also describe the inventory if the emphasis were exact procedure; meticulous could describe the auditor's record-keeping. The reason matters more than asserting that one word is impossible in the other sentence."
        ]
      },
      {
        "heading": "Is the wording unclear or is the decision provisional?",
        "paragraphs": [
          "Equivocal describes language or evidence that does not point clearly toward one interpretation or conclusion. Tentative describes a position or arrangement that is provisional, not definite or confidently settled. A tentative statement may be perfectly clear about being provisional. An equivocal statement may leave its audience unsure which interpretation was intended. Neither word automatically tells you why the speaker used it; do not infer deliberate dishonesty from ambiguity alone.",
          "Consider a project meeting. The secretary asks whether Friday's training session will take place. The reply is 'We will see what works; perhaps the usual approach.' This does not say clearly whether Friday is confirmed or canceled. An observer could call the reply equivocal. In a different meeting the coordinator says, 'Friday at 10 am is our proposed time, but the room has not yet been approved.' This answer is specific about the proposal and the remaining condition; it is tentative because it is not a final commitment.",
          "Choose the better descriptor for two practice sentences. C: 'The response was ___: it did not establish whether either proposal had been accepted.' D: 'The time is ___ until the building manager confirms access.' The preferred answers are equivocal and tentative. Then rewrite each in plain English without using either term. The reply is open to different interpretations; the time is proposed but unconfirmed. If the rewrite changes uncertain into already approved, revisit the distinction before choosing a more sophisticated adjective."
        ]
      },
      {
        "heading": "Additional evidence or adequate evidence for a claim?",
        "paragraphs": [
          "Corroborate is often used when independent or additional information adds support to an existing account. Substantiate is often used when evidence gives grounds for a claim, especially when a person is asked to support an assertion with facts. The words overlap because additional evidence can both corroborate and help substantiate something. Choosing between them depends on what the sentence highlights. Neither word should be used to suggest a claim has been conclusively proved when the evidence merely supports it.",
          "In an invented example, a library's sign-in sheet records thirteen attendees. A separate door counter also records thirteen entries during the same session, although you would still need to understand what those entries count. You can say the second record corroborates the first count if the two genuinely provide independent supporting information. Next suppose a volunteer claims a materials purchase cost forty dollars. The coordinator asks for an itemized receipt to substantiate the claim. Here the emphasis is providing evidence for the assertion rather than adding a separate supporting account.",
          "Try sentence E: 'The second independently maintained log helped ___ the dates in the first log.' Try F: 'Please attach the itemized receipt to ___ the reimbursement request.' Our preferred answers are corroborate and substantiate respectively. To practice precision, explain what evidence actually exists in each situation. A sentence that says the logs conclusively prove the accuracy of every recorded detail goes beyond the fictional facts."
        ]
      },
      {
        "heading": "Create a self-check that tests context rather than recognition",
        "paragraphs": [
          "Close this page and reconstruct the six fictional situations in your own notes. For each one, write the chosen word and a short reason before looking at the suggested answer. Score one point for choosing a reasonable word that expresses the intended emphasis and another point for explaining the distinction without changing the facts. The six items have twelve possible points. If you chose five of the preferred terms but gave only four adequate explanations, your score under this rubric is nine of twelve, or 75 percent. This is a small formative exercise, not a standardized assessment.",
          "Now create two new contexts that do not reuse the same nouns. A laboratory assistant checks each sample label versus a committee member insists that all conflicting evidence be disclosed. A proposed delivery date is clear but not confirmed versus an answer leaves the customer unsure if delivery was offered. For each new context, say which feature of meaning determines the choice. If you cannot produce a different example, you may remember the original sentence rather than understand the word.",
          "Open HABARI English Vocabulary Quiz and select Advanced or Expert. The interface includes everyday, advanced and expert banks, with ten- or twenty-question rounds, explanations and review of missed questions. The exact randomized round may not contain every word from this article. After each mistake, record the word, your chosen answer, the correct answer offered and a reason. The built-in score measures answers in that round, not your ability to write or speak in every context."
        ]
      },
      {
        "heading": "Use the error log to build a second practice round",
        "paragraphs": [
          "Use HABARI Flashcard Study to create cards whose fronts contain the contrasting situation and whose backs contain both the preferred word and the reason. For example, enter 'A decision is stated plainly as provisional | Tentative: not final, though the statement itself is clear' using the vertical bar as the separator. Create a reversed card that asks for a new sentence using tentative. Review the first prompt from memory before revealing its answer, and test the reverse by writing the sentence rather than silently recognizing the word.",
          "Set aside a later practice session with a different selection of examples. If your error log shows that you repeatedly choose a word based only on its length or formality, compare a plain-English rewrite with the advanced alternative. If you repeatedly confuse a provisional decision with an ambiguous message, write a minimal pair whose only difference is which kind of uncertainty is present. Use the quiz's missed-word review as another opportunity to inspect the explanation, not just as a chance to memorize the option order.",
          "Finally, apply this method to a real sentence you are permitted to edit. Identify the claim, the evidence and the intended audience, then choose the simplest term that preserves the meaning. Check a dictionary when a nuance is uncertain. If the advanced synonym makes the sentence harder to understand without adding precision, the familiar word may be the better choice. The point of richer vocabulary is clearer thinking and communication, not complexity for its own sake."
        ]
      }
    ],
    "tools": [
      [
        "english-vocabulary-quiz",
        "English Vocabulary Quiz"
      ],
      [
        "flashcard-study",
        "Flashcard Study Tool"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "Oxford Advanced Learner's Dictionary — meticulous",
        "https://www.oxfordlearnersdictionaries.com/us/definition/english/meticulous"
      ],
      [
        "Cambridge Dictionary — scrupulous",
        "https://dictionary.cambridge.org/dictionary/english/scrupulous"
      ],
      [
        "Cambridge Dictionary — equivocal",
        "https://dictionary.cambridge.org/dictionary/english/equivocal"
      ],
      [
        "Cambridge Dictionary — tentative",
        "https://dictionary.cambridge.org/dictionary/english/tentative"
      ],
      [
        "Cambridge Dictionary — corroborate",
        "https://dictionary.cambridge.org/dictionary/english/corroborate"
      ],
      [
        "Cambridge Dictionary — substantiate",
        "https://dictionary.cambridge.org/dictionary/english/substantiate"
      ]
    ]
  },
  {
    "slug": "create-meaningful-practice-quizzes",
    "category": "Study & learning",
    "title": "Create meaningful practice quizzes",
    "description": "Design a five-question practice quiz with original distractors, a scoring rubric, worked corrections and a later transfer test.",
    "intro": "A practice quiz is most useful when it tells you something about what a learner understands, not simply how many answers they selected correctly. A weak quiz can reward recognition of familiar wording or guessing from badly written options. A stronger quiz begins with a small learning objective, asks questions with a clear answer, and uses mistakes to choose the next practice activity. This guide builds an original five-question quiz about a fictional library booking notice and simple record-keeping tasks. You can reproduce it with HABARI's Online Notepad and Flashcard Study Tool, then compare its design with the site's built-in vocabulary and arithmetic practice.",
    "sections": [
      {
        "heading": "Write a narrow learning objective and a source",
        "paragraphs": [
          "Imagine a new volunteer will help staff organize a fictional reading room. The learner needs to interpret an event notice, calculate remaining places and follow the correct process if a detail is missing. The aim is not to test every piece of knowledge about libraries. Write three objectives: identify the date and deadline, distinguish a proposed time from a confirmed time, and calculate remaining available places using verified counts. These objectives let you decide which questions contribute to the exercise.",
          "Create the following source note: The Monday reading session starts at 3 pm. Registration closes Sunday at noon. The room has 16 places; 11 are confirmed reserved. A Wednesday session at 4 pm is proposed but not approved. The volunteer must check with the coordinator before announcing an unapproved session. Keep the note unchanged as the answer reference. These are fictional facts; no real library notice or participant data are needed.",
          "The US Department of Education's What Works Clearinghouse practice guide on organizing study recommends using quizzing to support learning and alternating worked examples with independent problem solving. This original exercise applies those suggestions to a small source. The quiz is a learning tool with a defined scope. It is not a validated measure of a learner's overall ability, and its results should not be used for consequential decisions about someone without an appropriate assessment process."
        ]
      },
      {
        "heading": "Design the first two questions around clear retrieval",
        "paragraphs": [
          "Question 1 asks: 'When does registration close for the confirmed Monday session?' Offer four options: Sunday at noon; Monday at noon; Sunday at 3 pm; Monday at 3 pm. The correct option is Sunday at noon. Each alternative uses a detail that someone might confuse with the deadline, rather than a fanciful answer that no one would pick. The question identifies which session it means, preventing an avoidable ambiguity about the proposed Wednesday session.",
          "Question 2 asks: 'Which statement accurately describes the Wednesday session?' Offer these options: it is confirmed for 4 pm; 4 pm is proposed but not approved; it was canceled; registration for it closes Sunday at noon. The second option is correct. The distractors represent three different possible mistakes: assuming the proposal is final, treating missing approval as cancellation, and transferring Monday's condition to another session. A good explanation identifies those specific differences instead of simply repeating the correct letter.",
          "Answer both items with the source covered. After revealing the answers, compare the words that explain the decision: Monday versus Wednesday, confirmed versus proposed, and deadline versus start time. If a learner chose the deadline incorrectly, ask them to locate it in the reference and articulate why the start time is not the same thing. Do not award credit only because the selected time appears somewhere in the note. It must answer the question asked."
        ]
      },
      {
        "heading": "Design the next three items to test application",
        "paragraphs": [
          "Question 3 asks: 'If the room holds 16 people and 11 places are confirmed reserved, how many places remain?' Options: 5; 11; 16; 27. The correct answer is 5, calculated as 16 minus 11. The other numbers represent copying the reserved count, copying capacity or adding the two quantities. Ask for the calculation as well as the answer during review. A correctly guessed 5 without a reason may call for more practice even though it earns the question's point.",
          "Question 4 changes the situation: 'Two additional people are confirmed reserved for Monday, and there are no cancellations. How many places remain now?' The options are 3; 5; 7; 13. The correct answer is 3: confirmed reservations become 13, and 16 minus 13 is 3. A learner who selects 5 may have retained the earlier answer without applying the new information. A learner who selects 13 has calculated the new reserved count, but answered a different question. These distractors help you distinguish the mistakes during feedback, although a chosen option alone cannot prove why someone selected it.",
          "Question 5 asks what to do when a friend requests a Wednesday announcement: publish the proposed time as confirmed; announce cancellation; ask the coordinator and describe the status as unapproved until verified; copy the Monday deadline into the Wednesday notice. The third option follows the source. This item checks whether the learner can use a rule in a realistic next step rather than repeat one isolated phrase. Its difficulty comes from applying the condition, not from making the wording deliberately confusing."
        ]
      },
      {
        "heading": "Check that the quiz has one defensible answer per item",
        "paragraphs": [
          "Review the questions before using them. Every question should have a clearly identifiable task, and every keyed answer should follow from the stated source. Check that the options use comparable grammar and levels of detail when practical; otherwise the presentation can hint at the answer. Avoid trick wording, irrelevant reading burden or two choices that both satisfy the condition. In a self-study exercise, write a free-response answer before reading the choices if you want to reduce reliance on recognition.",
          "Consider a flawed version of Question 2: 'Is the Wednesday event happening?' Options yes and no. The source only says it is proposed and not approved, which does not resolve whether it will eventually happen. The question forces a choice the source cannot support. The revised version explicitly asks about current status and offers the correct provisional interpretation. This is a change in question quality, not simply a change in difficulty.",
          "Ask another authorized reader to attempt the quiz without the key if practical. If they identify two equally reasonable choices, inspect the wording and source before interpreting their result as a learning mistake. For accessibility, keep the text readable, provide any necessary diagrams or descriptions, and avoid relying only on color to distinguish options. These small editorial checks reduce avoidable ambiguity."
        ]
      },
      {
        "heading": "Interpret a score and produce a targeted correction",
        "paragraphs": [
          "In the fictional first attempt, the learner answers Questions 1, 2 and 5 correctly, chooses 27 for Question 3, and 13 for Question 4. A one-point-per-question score is three of five, or 60 percent. The result does not mean that the learner understands 60 percent of all volunteering knowledge. It is a score on five particular questions. The error pattern suggests that capacity and remaining places need attention, and the selected options provide a starting point for discussing the calculation.",
          "Provide a worked correction: available places equal total capacity minus confirmed reserved places. Start with 16 minus 11 equals 5. Then add two to reservations, giving 13; subtract 13 from 16 to get 3. Ask the learner to explain which count changes and which remains constant. Next create a new practice item with 24 places, 19 reserved and no other changes; the expected remaining count is 5. A further confirmed reservation leaves 4. These changed values help reveal whether the learner can apply the method, rather than recall the earlier numbers.",
          "If the learner also misunderstood the status question, give a minimal example contrasting a confirmed location with one awaiting approval. Ask them to state what can be announced now and what requires verification. Record whether the learner can explain the distinction on the next attempt. Avoid using speed as a substitute for understanding unless the task genuinely requires a timing constraint and you have a fair way to measure it."
        ]
      },
      {
        "heading": "Build a repeatable practice routine using the browser tools",
        "paragraphs": [
          "HABARI's Online Notepad can hold the fictional source, questions and answer key. Keep the answer key separate from the open question sheet during retrieval. The Flashcard Study Tool supports your own prompt-and-answer cards: type a question, a vertical bar and its answer on each line. It is helpful for revisiting the five ideas, but it is not a custom multiple-choice authoring system or a full assessment platform. You can create a card asking for the capacity formula and another asking how to label an unapproved proposal.",
          "Try the HABARI English Vocabulary Quiz to see an existing multiple-choice exercise with explanations and a missed-question review. The Math Practice utility presents ten randomly generated whole-number problems with immediate feedback. Neither tool loads the exact fictional quiz from this article. Use them to complement your self-authored questions rather than assume their scores are interchangeable with your five-item result. If you answer a new round, note the difficulty and number of questions before comparing scores.",
          "Return to the quiz after a suitable gap and use at least one unfamiliar situation. Save the new score, the conditions and any remaining error categories in your own note, since the tools do not provide a comprehensive longitudinal assessment record. The goal is a feedback loop: identify a specific concept, pose a fair question, inspect the answer and its reasoning, then practice a related problem. A useful quiz makes the next learning step clearer."
        ]
      }
    ],
    "tools": [
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "flashcard-study",
        "Flashcard Study Tool"
      ],
      [
        "english-vocabulary-quiz",
        "English Vocabulary Quiz"
      ],
      [
        "math-practice",
        "Math Practice"
      ]
    ],
    "sources": [
      [
        "IES What Works Clearinghouse — organizing instruction and study",
        "https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published"
      ]
    ]
  },
  {
    "slug": "practice-arithmetic-and-diagnose-mistakes",
    "category": "Study & learning",
    "title": "Practice arithmetic and diagnose mistakes",
    "description": "Solve an original eight-problem whole-number arithmetic exercise, check solutions using a second method, and turn error categories into targeted practice.",
    "intro": "Arithmetic practice is more useful when you understand why a wrong answer occurred. A score can identify that you missed a question, but not whether you confused the operation, lost a place value, copied a number incorrectly or forgot to check the result. This guide uses an original eight-problem whole-number exercise based on a fictional stationery supply table. You will solve the questions, inspect worked answers, keep a simple error register and use HABARI's Math Practice tool to reinforce the operation that needs attention. The example counts are hypothetical and are not a standardized achievement test.",
    "sections": [
      {
        "heading": "Identify the operation before starting the calculation",
        "paragraphs": [
          "Suppose a community workshop has a supply room with pencils, note cards and folders. Staff receive a new delivery, distribute items and arrange some items into equal groups. When reading each practice question, identify the quantity requested and how it relates to the quantities given. Adding a delivery increases a total; removing distributed items decreases the total; several equal groups can be combined with multiplication; and sharing a total into equal groups calls for division. A keyword alone is not always sufficient, so visualize the relationship.",
          "Write an equation before calculating. If the question asks how many items remain, write initial inventory minus the number distributed equals remaining inventory. If the question asks for the number in each equal group, write total divided by number of groups equals items per group. Make sure the units in your final sentence answer the requested quantity, such as pencils rather than boxes of pencils. A plausible-looking number may still refer to the wrong quantity.",
          "The What Works Clearinghouse practice guide on organizing instruction and study discusses alternating solved examples with independent practice. The exercise below follows that approach: attempt every item yourself, inspect the worked solution, and then solve a changed version to see whether the method transfers. Do not rely only on rereading the answers. You can use paper or an online note to record the equations and the reasoning."
        ]
      },
      {
        "heading": "Try the eight-problem sample without checking the answers",
        "paragraphs": [
          "Use the following fictional questions. Problem 1: the supply room contains 38 pencils, and a delivery adds 27. How many are there now? Problem 2: a carton has 84 note cards, and volunteers distribute 39. How many are left? Problem 3: six tables each receive 14 pencils. How many pencils are distributed in total? Problem 4: 96 blank cards are placed in eight equal stacks. How many cards are in each stack?",
          "Problem 5: one desk has 57 folders and another has 48. What is their combined count? Problem 6: from a stack of 92 handouts, 56 are distributed. How many remain? Problem 7: nine packets each contain 12 stickers. How many stickers are inside the packets? Problem 8: 105 pencils are divided evenly among seven groups. How many pencils does each group receive? Each question has a whole-number solution and no negative count.",
          "For each, write the operation and the answer. Mark an uncertain answer with a small question mark so that you can revisit the concept even if the result turns out to be correct. Do not look at the worked solutions until you have attempted every problem. The practice has two questions from each of four basic operations, which makes it convenient to notice a pattern across this small set."
        ]
      },
      {
        "heading": "Work through addition and subtraction with a place-value check",
        "paragraphs": [
          "For Problem 1, break 27 into 20 and 7. Add 20 to 38 to get 58, then add 7 to reach 65. You can check by subtracting the newly delivered 27 from 65; the result should be the initial 38. For Problem 5, combine the tens and ones: 57 plus 48 equals 50 plus 40 plus 7 plus 8, which is 90 plus 15, or 105. The ten carried from the fifteen ones matters. The result should be greater than either original positive count.",
          "Suppose you answered 95 for Problem 5 by adding 7 and 8 but failing to carry the extra ten. The error is not choosing addition; the chosen operation was correct. It is a place-value or regrouping error. Write the exact intermediate step where the ten was lost and solve a similar fresh question: 46 plus 38 equals 84. Verify using decomposition, 40 plus 30 plus 6 plus 8 equals 70 plus 14. This correction targets the actual mistake rather than repeatedly practicing unrelated addition facts.",
          "For Problem 2, calculate 84 minus 39 as 84 minus 40 plus 1, giving 45. Check by adding 39 to 45 and recovering 84. For Problem 6, 92 minus 56 can be calculated as 92 minus 50 minus 6, yielding 36. If you got 44 by subtracting the smaller digit from the larger digit independently in each column, notice that the ones calculation requires regrouping. Check using the inverse: 36 plus 56 equals 92. A difference of 44 would give 100 when added back to 56, revealing the error."
        ]
      },
      {
        "heading": "Work through equal groups using multiplication and division",
        "paragraphs": [
          "Problem 3 has six groups of fourteen. Multiply 6 by 14 by separating 14 into 10 plus 4: 60 plus 24 equals 84. For Problem 7, nine groups of twelve contain 9 times 12, or 108. One way to check is 9 times 10 plus 9 times 2, which is 90 plus 18. Adding the group number to the group size would produce 20 for Problem 3 or 21 for Problem 7, but those operations would not count all the repeated groups.",
          "Problem 4 asks for the number of cards in each stack, so divide 96 by 8. Think of the missing factor: 8 times what equals 96? Since 8 times 12 is 96, each stack has 12 cards. Problem 8 divides 105 by 7, giving 15. Check by multiplying 15 by 7: 70 plus 35 equals 105. If you obtain 14, multiply it back by 7 and notice you get 98 rather than 105. The check reveals that seven pencils are not accounted for.",
          "Distinguish the number of groups from the number in each group. In an actual sharing problem you might have a remainder, but this exercise and the HABARI Math Practice division questions use whole-number results without a remainder. A new problem involving 106 pencils and seven groups would require a separate interpretation of the leftover item. Do not learn a rule from these divisible examples that says all division problems have whole-number answers."
        ]
      },
      {
        "heading": "Record the mistake rather than only the score",
        "paragraphs": [
          "Place eight rows in a small error register with problem number, chosen operation, first answer, correct answer, error category and correction. The answer key is 65, 45, 84, 12, 105, 36, 108 and 15. Suppose a fictional learner records 65, 45, 20, 12, 95, 44, 108 and 14. Four answers are correct, so the score is four of eight, or 50 percent. It is more useful to examine the four missed questions individually than to infer a general lack of mathematical ability.",
          "Problem 3 could involve selecting addition rather than multiplication; Problem 5 could be a missing carry; Problem 6 could involve invalid subtraction regrouping; and Problem 8 could be an incomplete division calculation. These are candidate explanations based on the example, not proof of the learner's thought process. A real learner should inspect their own working or explain the steps to determine what happened. If you copied 92 as 29, the category is transcription, not subtraction knowledge.",
          "Choose one new problem for each category: seven groups of 13 equal 91; 46 plus 38 equals 84; 81 minus 57 equals 24; 126 divided by 9 equals 14. Check these using the inverse operation or decomposition. Notice whether the new work shows that the mistaken step is corrected. Even if all four answers are correct, revisit the concepts later using different numbers to check whether the correction persists."
        ]
      },
      {
        "heading": "Use HABARI Math Practice for a targeted second round",
        "paragraphs": [
          "Open Math Practice and choose Addition, Subtraction, Multiplication, Division or Mixed. The utility generates ten random whole-number questions on your device and lets you choose Easy or Challenge. Its addition and subtraction use bounded positive integers; subtraction avoids negative answers, and division problems are constructed with whole-number solutions. It checks your entered integer and displays the answer when a response is incorrect. It does not automatically classify the mathematical reason for an error or show your written reasoning.",
          "If your log indicates subtraction regrouping needs attention, select Subtraction rather than choosing Mixed immediately. Work the problems without a time limit, record any mistaken intermediate steps in your own note and verify one or two answers with the inverse operation. After finishing the ten-question round, record the operation, difficulty and first-attempt score. Try a later round with comparable settings and note that the questions are newly randomized; two results may differ partly because the problem set differs.",
          "Return to a mixed practice session after you can explain the relevant operation in more than one context. The built-in tool is one convenient source of new arithmetic exercises, while the original supply-room problems give you examples of deciding which operation fits the question. Use both. A productive practice session ends with the corrected equation, the rule or reasoning you used to check it, and an appropriate next question, rather than a score alone."
        ]
      }
    ],
    "tools": [
      [
        "math-practice",
        "Math Practice"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "flashcard-study",
        "Flashcard Study Tool"
      ]
    ],
    "sources": [
      [
        "IES What Works Clearinghouse — study strategies and worked examples",
        "https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published"
      ]
    ]
  },
  {
    "slug": "turn-messy-notes-into-an-ai-ready-prompt",
    "category": "Digital workflows",
    "title": "Turn messy notes into an AI-ready prompt",
    "description": "Transform a fictional set of planning notes into a structured prompt, specify constraints and unknowns, and check a sample output against the source.",
    "intro": "A messy note often mixes facts, ideas, questions and personal reminders. Pasting it into an AI service with a request to 'make this better' can produce a fluent answer that quietly turns an unconfirmed plan into a promise. A more useful prompt states the task, separates source information from instructions, specifies the intended output, and tells the model how to handle unknown details. This guide uses a fictional neighborhood repair workshop and HABARI's AI Prompt Builder to demonstrate a complete workflow. The example is reproducible without private data, and the sample responses are constructed for review practice, not outputs measured from a particular AI service.",
    "sections": [
      {
        "heading": "Sort the note into facts, proposals and unresolved questions",
        "paragraphs": [
          "Suppose your source note reads: 'Repair cafe next month. Sat 10–12 confirmed by organizer. 12 workstations. Maybe extra room, ask manager. Sign-up closes Thu 6 pm. Bring one item. What about fees? not decided. Need short public message, staff reminder separate. Maybe say all repairs guaranteed? no, cannot promise.' The note mixes valid details with a suggestion that should not appear as a guarantee. The date next month is imprecise and the actual calendar date has not been supplied.",
          "Before asking a model to write anything, classify the information. Confirmed facts: the event is Saturday from 10 am to noon; there are 12 workstations; registration closes Thursday at 6 pm; each participant should bring one item. Proposals: an extra room may be available. Unresolved details: exact calendar date, fee status and extra room approval. A prohibited claim: that all repairs are guaranteed. The writer's task is a short public notice plus a separate staff reminder. These categories become the basis for a checkable prompt.",
          "Real notes may include private names, phone numbers, credentials, account details or internal material. Use fictional or appropriately authorized information in a model service, and follow applicable privacy and organizational rules rather than pasting in everything you have. Retain an approved source copy outside the generated output. A model may not know which of your notes are safe to disclose simply because you ask it to be careful."
        ]
      },
      {
        "heading": "Convert the sorted note into six structured fields",
        "paragraphs": [
          "Open the HABARI AI Prompt Builder and load the Writing template if you want a starting structure. The tool has a role field, task or goal, context and source information, desired output, constraints, and review and verification checks. It combines the text you enter into a prompt; it does not run an AI model, generate a response or validate whether the statements are true. The role is optional, and the task must contain text for the tool to assemble the result.",
          "In Role, write 'A careful editor of community event notices.' In Task, write 'Draft a short public notice and a separate staff-only verification checklist from the supplied source.' The role establishes the writing perspective, but it does not establish actual professional credentials. The task defines the deliverable. If you want only the public notice, omit the staff checklist from the task rather than assuming the service knows which parts to provide.",
          "In Context, enter the confirmed facts from the first section and then clearly label the unresolved details. Preserve Saturday and Thursday rather than inventing a calendar date. Write: 'Fee not decided; additional room not approved; calendar date not supplied. The information about guaranteed repairs is a rejected idea, not an event fact.' This separation identifies which statements can and cannot be used in the public deliverable. OpenAI's prompting guidance recommends clear, specific instructions and sufficient context, with refinement based on observed responses. The structure is useful even if you choose a different provider."
        ]
      },
      {
        "heading": "Specify the output, constraints and acceptance checks",
        "paragraphs": [
          "In Desired output, enter: 'Two clearly labeled sections. First: a public notice of no more than 65 words. Second: a staff-only checklist of unresolved questions.' The length is an example constraint intended for this task, not a general rule for writing notices. Specify which details are necessary for the audience rather than using an arbitrary length for every request. If the notice is supposed to fit a sign, you may need to inspect the actual layout separately.",
          "In Constraints, enter: 'Use only supplied facts. Do not invent the exact date, location, fee or extra room. Do not claim all repairs are guaranteed. Clearly identify any detail that needs confirmation and keep the staff questions separate from the public notice.' This is more useful than a vague instruction to be accurate because the prohibited transformations are concrete. A model can still fail these instructions, so you must verify the result independently.",
          "In Review and verification checks, enter: 'Check Saturday 10 am–noon, Thursday 6 pm registration deadline, 12 workstations and one item per participant. Check that a proposed room and undecided fee are not presented as confirmed. Flag exact date, location and fee for staff confirmation; do not omit the no-guarantee constraint.' The generated prompt will assemble the nonempty fields under labeled sections. Review that text before copying it; the tool cannot detect whether a crucial fact was omitted from your input."
        ]
      },
      {
        "heading": "Use a sample output to learn what failure looks like",
        "paragraphs": [
          "Here is a deliberately flawed fictional response: 'Join our free repair cafe on Saturday, May 8, from 10 am to noon. We have 12 workstations plus an extra room. Register by Thursday at 6 pm and bring one item. Every repair is guaranteed.' The hours, registration deadline and item count match the note. The calendar date is invented, the free claim converts uncertainty into a commitment, the additional room is unapproved, and the guarantee contradicts the source. Its confident tone makes it unsuitable for release even though some facts are correct.",
          "Construct a corrected candidate: 'Join our repair cafe on Saturday, 10 am to noon. There are 12 workstations. Register by Thursday at 6 pm and bring one item. Further event details will be confirmed.' Then create a staff checklist: confirm the calendar date, location, fee policy and room arrangement before release; confirm how the organizer wants to communicate that repairs are not guaranteed. The corrected text does not yet constitute a complete public event notice because the actual date and location are absent. Treat it as a review draft, not ready-to-publish copy.",
          "Use HABARI Word Counter if the final notice must meet a word limit, but distinguish formatting compliance from factual correctness. A short draft can still contain unsupported information. Count only the text that belongs in the public notice, not the staff section or labels unless those are intended for publication. In the original sample, the date ambiguity is a publication blocker even if the candidate satisfies the 65-word limit."
        ]
      },
      {
        "heading": "Refine one specific instruction after reviewing the result",
        "paragraphs": [
          "If a model repeatedly turns the proposed extra room into a confirmed detail, strengthen the source labels and the constraints rather than adding pages of unrelated instructions. For example: 'Only statements listed under Confirmed may appear as event facts. Do not include items under Proposals or Unresolved as confirmed; place them in the staff checklist.' Keep the facts constant and compare the revised responses. This is a small controlled prompt experiment, not proof that the change improves all models or tasks.",
          "If a response invents a date, consider changing the requested format to include an explicit field labeled 'Exact date: to be confirmed.' If the model still fabricates it, correct the output from the source or stop using the model for that portion. If the response omits the information that the fee is unknown, mark fee as an unresolved checklist item yourself. You do not have to accept generated wording if manual editing is clearer and safer.",
          "Record a review register with five columns: requested field, source value, output value, result and action. A recorded fee of free should receive unsupported and be removed; a time of 10 am to noon should receive supported; an omitted exact date should receive unresolved and be confirmed. Keep the prompt and the reviewed output labeled with versions so that you do not accidentally reuse a prior flawed answer."
        ]
      },
      {
        "heading": "Apply the same method to an authorized real task",
        "paragraphs": [
          "Start with a low-risk task such as reorganizing a public meeting agenda, editing a fictional notice or summarizing non-sensitive study notes. Choose the smallest set of source details required, identify the requested deliverable, set explicit boundaries, and decide what would make the answer wrong. HABARI's prompt builder helps organize the fields, but the facts, permissions and final approval remain your responsibility. Do not treat a prompt instruction as a security control or a guarantee of factual correctness.",
          "Before sending or publishing a resulting document, review the actual output against the authoritative source rather than relying on another generated assurance. Where important details are unavailable, leave them open or ask the responsible person. The repeatable workflow is concrete: sort the notes, specify the task, label the facts and unknowns, assemble the prompt, review the result and revise only what needs revision. This transforms a vague draft request into a deliverable that a human can meaningfully check."
        ]
      }
    ],
    "tools": [
      [
        "ai-prompt-builder",
        "AI Prompt Builder"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "word-counter",
        "Word Counter"
      ],
      [
        "text-diff-checker",
        "Text Diff Checker"
      ]
    ],
    "sources": [
      [
        "OpenAI Help — prompt engineering best practices",
        "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt"
      ],
      [
        "OpenAI Help — creating a good prompt",
        "https://help.openai.com/en/articles/4936848-how-do-i-create-a-good-prompt-for-an-ai-model"
      ]
    ]
  },
  {
    "slug": "evaluate-ai-answers-against-source-material",
    "category": "Digital workflows",
    "title": "Evaluate AI answers against source material",
    "description": "Audit a fictional AI-generated summary claim by claim, use a reproducible evidence rubric, and correct assertions that are contradicted or unsupported.",
    "intro": "An AI answer can sound convincing while changing a date, confusing a planned action with a completed result or adding a claim the source does not support. Checking whether the answer reads smoothly is not enough. A practical review separates the answer into individual claims and compares each with its evidence. This guide walks through a fictional community survey memo, a deliberately flawed synthetic summary and an original scoring rubric. It uses HABARI's Online Notepad and Text Diff Checker as optional aids. No external AI account or real survey data are required to complete the practice exercise.",
    "sections": [
      {
        "heading": "Establish the scope of the evidence before reading the answer",
        "paragraphs": [
          "Imagine an organizer asks for a short summary of a survey memo about a community room. The entire fictional source is as follows. 'A survey invitation was sent to 40 registered members. Twenty-four members responded. Of those 24 respondents, 15 preferred evening sessions, 6 preferred morning sessions and 3 selected no preference. The organizer proposed a trial of two evening sessions. The committee will discuss the proposal on January 12; it has neither voted on nor approved the proposal. The memo provides no operating cost estimate.' These are invented counts and a meeting date, not real research.",
          "Before checking a summary, write which facts the memo does and does not establish. It describes invitations, responses and reported preferences among respondents. It records a proposed trial and a planned discussion. It does not establish how all registered members prefer to attend, how all community residents would respond, whether a trial has been approved, when it will run or its cost. The limits matter because a summary that omits them can make a small descriptive source seem like stronger evidence than it is.",
          "The NIST Generative AI Profile identifies confidently presented erroneous content and fabricated support as important risks. The exercise below provides an inexpensive way to practice detecting these problems with a fixed source and explicit claims. It does not prove that a checking method works for every domain, nor does it replace professional review on consequential matters. When a detail matters, return to the authoritative source and verify it yourself."
        ]
      },
      {
        "heading": "Split a fluent answer into individual testable claims",
        "paragraphs": [
          "Consider this deliberately flawed sample answer, written for this exercise rather than generated in a reported model test: 'The survey reached 40 members and received 24 responses. Seventy-five percent of members preferred evenings. Six respondents preferred mornings and three had no preference. The committee approved two evening sessions on January 12. The trial will cost $150.' A fluent reading might leave you with a general impression that the paragraph contains a sensible plan. The review method asks you to inspect each independent assertion instead.",
          "Record eight claims in a separate note. Claim 1: invitations went to 40 members. Claim 2: 24 members responded. Claim 3: 75 percent of members preferred evening sessions. Claim 4: 6 respondents preferred mornings. Claim 5: 3 respondents indicated no preference. Claim 6: the committee approved the trial. Claim 7: approval occurred on January 12. Claim 8: the trial will cost 150 dollars. The sixth and seventh claims are related, but they assert different things about status and timing and must both be checked.",
          "Define four review outcomes. Supported means the source establishes the assertion. Contradicted means the source explicitly states something incompatible. Unsupported means the source provides insufficient information to establish the assertion even if it could be true later. Ambiguous means the wording permits multiple interpretations and requires clarification before you can make a defensible judgment. These categories are a local review scheme for the exercise, not a standard certification. If an answer contains multiple assertions in one sentence, split them as needed."
        ]
      },
      {
        "heading": "Verify quantities and the population they describe",
        "paragraphs": [
          "Claims 1 and 2 are supported by the source note, assuming reach means the invitation was sent and not that every person actually read it. To avoid that ambiguity, the corrected answer should say invitations were sent. Claims 4 and 5 are also supported: the source gives exactly six morning preferences and three no-preference responses. Claim 3 is wrong in two ways: the value and the population described. Fifteen out of 24 respondents is 62.5 percent. Fifteen out of the 40 invited members is 37.5 percent, but that latter figure describes the known evening preference reports relative to all invitations, not the actual preference rate of the entire invited group.",
          "Check the total of the preference counts: 15 plus 6 plus 3 equals 24, matching the number of respondents. The response rate is 24 divided by 40, or 60 percent. The six morning responses are 25 percent of respondents, and three no-preference responses are 12.5 percent. The three respondent percentages add to 100 percent. Those derived quantities are valid for this fictional source; they do not establish that the respondents represent members who did not answer.",
          "Classify Claim 3 as contradicted by the available counts when read as a statement about measured preferences, and separately flag the use of members rather than respondents as an unsupported generalization. To resolve it, rewrite the population and the amount: fifteen of the twenty-four respondents, or 62.5 percent, reported an evening preference. In a larger document, write the numerator, denominator and relevant units beside each percentage. That is often more useful than asking a model whether its calculation is correct."
        ]
      },
      {
        "heading": "Verify proposed actions, dates and unsupported estimates",
        "paragraphs": [
          "Claim 6 says the committee approved two evening sessions. The memo explicitly says the proposal has not been voted on or approved, so this claim is contradicted. Claim 7 says the approval happened on January 12. The memo identifies January 12 as a planned discussion date, not as an approval date. The assertion that approval occurred is contradicted by the recorded proposal status; the date of any later approval is unknown. Do not infer that a discussion date is automatically the date of a decision.",
          "Claim 8 assigns a 150-dollar trial cost. The memo provides no cost estimate. The claim is unsupported, not a figure you can correct by selecting another plausible cost. A later budget might happen to produce that number, but the available evidence does not establish it. The appropriate action is to omit the amount or explicitly state that the memo provides no estimate. Ask an authorized source for a budget if it is needed for the final decision.",
          "Keep a review register. For each claim, record the exact wording, source location, classification, reason and correction. Here four claims are supported, three are contradicted and one is unsupported under the stated interpretation of reach. A simple support score is four divided by eight, or 50 percent. Do not hide the contradicted and unsupported counts within the percentage: an incorrect approval status could matter much more than a minor omitted detail."
        ]
      },
      {
        "heading": "Prepare and audit a corrected summary",
        "paragraphs": [
          "Write this candidate: 'Invitations went to 40 registered members and 24 responded. Of the respondents, 15 (62.5 percent) preferred evenings, six preferred mornings and three indicated no preference. The organizer proposed two evening sessions. The committee is scheduled to discuss the proposal on January 12; it has not approved it. The memo gives no operating cost estimate.' This candidate preserves the source's scope and does not present a preference among respondents as a measured preference of everyone invited.",
          "Review the corrected candidate independently, not just by comparing it with the flawed answer. Reconcile every number and check the state of the proposal. If the memo does not actually say the committee approved it, the phrase has not approved it is supported by the explicit statement that it has not approved the proposal. If a real source contained less information, you might need to phrase it as 'approval is not documented' instead. A careful review should not overstate a negative claim any more than a positive one.",
          "Paste the flawed and corrected versions into HABARI's Text Diff Checker if useful. Put each sentence or assertion on a comparable line so the comparison highlights wording changes. The tool compares text lines, not evidence, and cannot tell you if the new sentence is factually correct. Its role is to help locate changed material; the source register establishes whether the revised wording is justified. Save the actual source, reviewed candidate and register as separate authorized documents."
        ]
      },
      {
        "heading": "Use a decision gate rather than treating a score as approval",
        "paragraphs": [
          "Suppose a more polished answer receives seven supported claims out of eight but still claims the committee voted to spend money that it did not approve. The score is 87.5 percent, yet the summary remains unsuitable for release because the remaining error changes an important decision. Set a gate for this exercise: every numeric claim must reconcile, proposal and approval status must be correct, and missing information must be identified or omitted. Mark the document ready only after these conditions are individually checked.",
          "For later practice, change the fictional source to 30 respondents and 18 evening preferences while leaving the invitation count at 40. Recalculate the respondent evening rate: 18 divided by 30 equals 60 percent. Do not reuse 62.5 percent from the first memo. Specify new preference counts for the other categories before calculating their rates, and change the committee status only if your new source actually says so. This controlled variation helps you test whether the reviewer follows the current source instead of memorizing an earlier answer.",
          "In real work, obtain permission to use documents, verify citations by opening the original publication or authoritative record, and handle conflicting sources explicitly. Seek qualified review for legal, financial, medical or other consequential claims. The important habit is to separate what sounds reasonable from what the supplied evidence establishes. A trustworthy output is a checked deliverable, not simply an answer that appears confident or contains a large number of citations."
        ]
      }
    ],
    "tools": [
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "text-diff-checker",
        "Text Diff Checker"
      ],
      [
        "ai-prompt-builder",
        "AI Prompt Builder"
      ]
    ],
    "sources": [
      [
        "NIST — Generative AI risk management profile",
        "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
      ]
    ]
  },
  {
    "slug": "organize-groceries-and-compare-unit-costs",
    "category": "Everyday calculations",
    "title": "Organize a grocery list and compare unit costs",
    "description": "Build a reusable grocery checklist, calculate comparable package prices and reconcile a fictional shopping trip without confusing unit savings with checkout savings.",
    "tools": [
      [
        "grocery-list",
        "Grocery List"
      ],
      [
        "unit-converter",
        "Unit Converter"
      ],
      [
        "discount-calculator",
        "Discount Calculator"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "Connecticut Department of Consumer Protection: Saving money with unit pricing",
        "https://portal.ct.gov/dcp/common-elements/publications/saving-money-with-unit-pricing"
      ],
      [
        "NIST: 2025 unit pricing guide",
        "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1181e2025.pdf"
      ]
    ],
    "intro": "A useful shopping list does more than remind you to buy things. It connects planned quantities to comparable prices, helps you decide which sizes actually fit your needs, and gives you a way to explain any difference between a budget and a receipt. This guide uses an entirely fictional pantry refill. The numbers are invented for practice, not current store prices or nutritional advice. You can reproduce every calculation with pencil and paper or the linked browser tools. Save the small comparison worksheet separately from the checklist so you can change prices without having to recreate the entire list.",
    "sections": [
      {
        "heading": "Start with a consumption plan, not a promotion",
        "paragraphs": [
          "Imagine that a household is preparing three ordinary meals using rice, beans and frozen vegetables, plus household supplies. Before opening a store website, write the intended quantities: 24 ounces of dry rice, three 15-ounce cans of beans, 24 ounces of frozen vegetables, two 12-ounce bottles of cleaning liquid and one roll of kitchen paper. These are illustrative shopping quantities, not a prescribed meal or dietary plan. What matters is that each quantity has a reason. This way, an unexpected sale does not automatically become an extra purchase. The list also provides a way to check whether a substituted package contains enough for the intended task.",
          "Open HABARI's Grocery List and add each item with a quantity that includes its unit, for example, “dry rice — 24 oz needed.” Group items in a notepad under pantry, frozen and household, if that makes the route through a store easier. Mark each item done only when you actually select or order it. The list tracks completion but does not automatically know your retailer’s prices, taxes or stock. Keep a separate note with package price, net amount, and quantity bought. If you plan to shop at two stores, label those records with the store name rather than duplicating every item as though both purchases were required."
        ]
      },
      {
        "heading": "Normalize units before comparing prices",
        "paragraphs": [
          "Unit cost is the amount paid divided by the quantity in a comparable measurement unit. For rice, suppose small bag A is 16 ounces for $2.40 and large bag B is 32 ounces for $4.00. A costs $0.15 per ounce and B costs $0.125 per ounce. Use the same number of decimal places when displaying both figures; rounding B to $0.13 can obscure a close comparison, so keep the underlying division intact. The 24-ounce target requires two of A, costing $4.80, or one of B, costing $4.00. Both leave eight ounces beyond this trip, assuming the entire package is usable.",
          "Check the physical quantity on the package, not the number on the price tag alone. Frozen vegetable package C contains 12 ounces for $1.80, whereas package D contains 24 ounces for $3.75. Their costs are $0.15 and $0.15625 per ounce. Buying two smaller packages is $3.60 rather than $3.75, a modest but real difference. A large bag is not always the cheapest. If one label uses pounds and another uses ounces, 1 pound equals 16 ounces; compare both on the same mass basis using the Unit Converter. Fluid ounces measure volume rather than mass, so do not compare a liquid labeled in fluid ounces with a dry item measured in weight ounces.",
          "For cleaning liquid, compare a 12-fluid-ounce bottle costing $2.10 with a 24-fluid-ounce bottle costing $3.85. Per fluid ounce, those are $0.175 and about $0.1604. If directions differ significantly, raw volume may be the wrong measure of performance; a ready-to-use liquid and a concentrate should instead be compared using their labeled dilution instructions and intended use. Record such differences rather than guessing. Connecticut's consumer protection agency explains how unit prices support comparisons across package sizes, and the NIST guide describes the importance of consistent units. You can apply the arithmetic even when a store provides no unit-price label."
        ]
      },
      {
        "heading": "Build a fictional basket and reconcile the totals",
        "paragraphs": [
          "The third pantry decision is beans: single 15-ounce cans cost $1.10, and a four-pack of the same can size costs $4.20. The four-pack is $1.05 per can, but three individual cans meet the target for $3.30. If the extra can has no planned use, the cheaper unit price has raised today's checkout by $0.90. Suppose kitchen paper is available as a single roll for $1.75 or a two-pack for $3.20. Do not automatically treat roll counts as equal across brands; sheet count and usable sheet size may differ. For this exercise, assume identical rolls and buy the single roll because only one is needed.",
          "Create a basket using the chosen package size and count: one large rice bag at $4.00, three individual bean cans for $3.30, two smaller vegetable bags for $3.60, one large cleaning bottle for $3.85, and one paper roll for $1.75. The subtotal is $16.50 before any tax, delivery or fee. Check the arithmetic in order: $4.00 plus $3.30 is $7.30; plus $3.60 is $10.90; plus $3.85 is $14.75; plus $1.75 is $16.50. Every quantity meets the initial target, except that rice has eight spare ounces to carry forward. In the Grocery List, mark precisely these five entries complete, not every alternative package considered.",
          "Write a second basket for comparison, holding the same intended quantities: two small rice bags cost $4.80, three bean cans cost $3.30, one large vegetable bag costs $3.75, two small cleaning bottles cost $4.20, and one paper roll costs $1.75. The subtotal is $17.80. The difference is $1.30. Notice that the vegetable choice goes in the opposite direction from the rice and cleaning choices: smaller packages are better in that case. This is why a written comparison is stronger than a rule such as “always buy bulk.” The $1.30 basket difference is a calculation from the example, not a promise of savings."
        ]
      },
      {
        "heading": "Treat promotions and extra trips as separate decisions",
        "paragraphs": [
          "Assume an online offer gives 10 percent off the $4.00 rice bag only. Enter that price and discount in HABARI's Discount Calculator to obtain $3.60. The basket becomes $16.10 before any other adjustments, not $14.85; applying ten percent to the whole basket would have overstated savings. If the coupon instead requires a $20 minimum basket, neither $16.50 nor $16.10 qualifies under that simplified condition. Adding unplanned items to reach the threshold changes both the expenditure and what you receive. Note which items qualify, minimum spend, expiration and whether discounts combine before counting them.",
          "Compare checkout totals separately from product unit costs. Suppose shop A requires a $3.00 delivery fee and shop B offers pickup with no added fee. If the first basket comes from shop A, its checkout subtotal plus fee is $19.50. If the second comes from B, it is $17.80. The apparent item-level advantage has reversed, even before any tax differences or travel expenses. If collecting both orders would require a journey you did not otherwise plan, decide whether you want to include that time and expense explicitly. Keep the two comparisons separate so that a friend repeating the worksheet can see exactly what was counted."
        ]
      },
      {
        "heading": "Make the list reusable without turning it into a surveillance log",
        "paragraphs": [
          "After shopping, compare receipt lines to your recorded quantities. For each item copy the actual price and package amount, then note whether the substitution was larger, smaller or simply a different brand. For instance, if the receipt shows the cleaning bottle at $4.15 instead of $3.85, the difference is $0.30, and the planned $16.50 becomes $16.80 before other charges. A store may refund or correct a price; do not erase the original record until you know what happened. Keep the order of the worksheet consistent so you can notice if two cans were scanned instead of three or a discount was not applied.",
          "A reusable template can hold item, intended amount, chosen package amount, unit, count, package price, extended price and remaining stock. A note such as “8 oz rice remains” changes next week's target instead of forcing you to buy another bag. Avoid storing addresses, payment card numbers, order access links or account details in informal notes. For a shared household, use a copy of the shopping list containing the item names and quantities only. If you use a different browser or device, verify whether the list is available there. Keeping a simple text copy avoids assuming synchronization that may not exist."
        ]
      },
      {
        "heading": "Test your completed list with a small audit",
        "paragraphs": [
          "Try a new fictional item, dish soap. Bottle E contains 18 fluid ounces and costs $3.24. Bottle F contains 30 fluid ounces and costs $5.10. The unit costs are $0.18 and $0.17 respectively. If you need only 18 fluid ounces, the smaller bottle costs $1.86 less at checkout although the larger one wins on unit price. For an exact 36-fluid-ounce target, two E bottles cost $6.48 while two F bottles cost $10.20 and leave 24 fluid ounces beyond your intended amount. Both comparisons are valid, but they answer different questions: unit efficiency and out-of-pocket cost for the task.",
          "Before finalizing a purchase, review seven checks: the list names the intended item; all comparable prices use matching units; package counts meet the requirement; extras have an identified use; promotions apply to their actual eligible price; checkout fees are counted separately; and the receipt can be reconciled against the plan. If an item has unknown quantity or price, write “unknown” rather than assigning zero. A zero means free; unknown means more information is needed. The completed checklist and comparison sheet will then be useful whether you shop in person, order online or simply want to understand why a weekly total changed. The goal is a repeatable decision process, not an artificially low total."
        ]
      }
    ]
  },
  {
    "slug": "evaluate-gpa-scenarios-with-credit-weights",
    "category": "Study & learning",
    "title": "Evaluate a GPA scenario with credit weights",
    "description": "Calculate a fictional semester GPA, understand credit weighting and test improvement scenarios without confusing an unofficial estimate with an academic record.",
    "tools": [
      [
        "gpa-calculator",
        "GPA Calculator"
      ],
      [
        "math-practice",
        "Math Practice"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "University of Maryland registrar: GPA calculation",
        "https://registrar.umd.edu/grades-records/grades/gpa-calculation"
      ]
    ],
    "intro": "A single letter-grade improvement does not always have the same effect on a grade point average. A four-credit course contributes more weight than a one-credit course when the institution includes both, and a cumulative average depends on previously earned GPA credits and quality points. This walkthrough uses fictional courses and HABARI's standard four-point calculator to demonstrate the arithmetic. It is an academic planning exercise, not an official transcript, eligibility determination or prediction of future grades. Check the institution's grading rules before making a course-registration or scholarship decision. The sample records are intentionally small enough to recalculate by hand.",
    "sections": [
      {
        "heading": "Define the unit of calculation",
        "paragraphs": [
          "For the examples here, a grade translates to points on a four-point scale: A is 4.0, B is 3.0, C is 2.0, D is 1.0 and F is 0.0. HABARI's calculator also includes common plus and minus grades, including A− at 3.7, B+ at 3.3 and B− at 2.7. Institutions may use different values, special grade categories or rounding policies. The University of Maryland registrar provides an example of multiplying grade values by attempted credits and explains that repeat and other course rules can alter its GPA calculation. Treat the HABARI scale as the rule for the exercise, not a universal mapping.",
          "Quality points for an individual course equal its grade value times the relevant GPA credit count. A three-credit B contributes nine points; a four-credit B contributes twelve. The same letter does not mean the same number of quality points. Before entering records, separate courses with grades that count in GPA from courses whose status or credits need confirmation. A withdrawal, pass/fail entry, audited class or transfer may be treated differently depending on policy. Do not turn a blank grade into an F merely to make the form accept a row; an incomplete record is not necessarily a failed course. Write unresolved courses on a separate note."
        ]
      },
      {
        "heading": "Calculate a term and verify the result two ways",
        "paragraphs": [
          "Consider the fictional autumn term: writing is three credits at B+, statistics is four credits at A−, studio is two credits at A, and seminar is one credit at C. Open HABARI's GPA Calculator and enter those four grade and credit pairs. The point products are 9.9, 14.8, 8.0 and 2.0. Total credits are 10, and total quality points are 34.7, so the exact mean is 3.47 under the example scale. The unweighted average of the four grade values is (3.3 + 3.7 + 4 + 2) divided by four, which equals 3.25. That is a different statistic: it gives each class equal importance irrespective of credits.",
          "To check the weighted result independently, show each contribution as a share of the ten credits. Writing contributes 0.3 × 3.3 = 0.99. Statistics contributes 0.4 × 3.7 = 1.48. Studio contributes 0.2 × 4 = 0.80, and seminar contributes 0.1 × 2 = 0.20. The sum is 3.47. The weights should add to one. If they total more or less, check whether a credit count was typed twice or omitted. Confirm that the resulting GPA lies between the lowest and highest included grade values, here 2.0 and 4.0. A result outside that range indicates a calculation or data-entry problem.",
          "Try entering the credits in another order without changing which grade belongs to which course. The result should remain 3.47 because order is irrelevant to the sum. If you accidentally switch the two-credit studio and four-credit statistics credit counts, the points change: the A now has more weight, and the A− has less. The total is then 35.3 and the GPA 3.53. The calculator can still return a plausible number for an incorrect input. For an important estimate, save a separate fictional or non-sensitive course list with the exact grade-credit pairs so that you can inspect it line by line."
        ]
      },
      {
        "heading": "Compare proposed improvements fairly",
        "paragraphs": [
          "Suppose the same ten-credit semester is not finished. Instead of predicting exact grades, compare two hypothetical revisions. In scenario A the one-credit seminar rises from C to B, adding one quality point; the revised term total is 35.7 and GPA 3.57. In scenario B the four-credit statistics course rises from A− to A, adding 4 × 0.3 = 1.2 quality points; its revised total is 35.9 and GPA 3.59. Both are feasible mathematical scenarios under the mock scale, but neither says how hard the grade change would be or what assignments remain. The second change crosses a smaller grade-point interval but acts on four credits.",
          "A third scenario changes seminar and statistics together. Add both independent point differences, getting 36.9 quality points over ten credits, or 3.69. A student might consider those improvements when prioritizing revision time, but a GPA calculation cannot measure learning value, practical prerequisites, health constraints or instructor policies. Build a planning note that includes remaining assessments, their verified weights and available study sessions. If there is no way to know how coursework converts to a final letter grade, keep ranges rather than inventing a percentage cutoff. An improvement scenario is valuable precisely because it tests the effect of clearly stated assumptions.",
          "Make an additional check using the reversed scenario: the statistics grade drops from A− to B+. On this scale the change is −0.4 times four credits, or −1.6 points. Starting at 34.7 points, the new term GPA would be 33.1 divided by ten, or 3.31. Record this as a downside case rather than an expected outcome. A scenario worksheet should allow both improvements and setbacks without deleting the baseline. For repeatable calculations, name the original record “baseline” and note only changed course rows beneath each alternative. Do not add the new row on top of the original course unless it truly represents an additional course."
        ]
      },
      {
        "heading": "Combine terms by totals, not rounded averages",
        "paragraphs": [
          "Imagine a prior academic record with 30 GPA credits and 96 quality points, giving a cumulative GPA of 3.20. The fictional autumn term above contributes ten credits and 34.7 points. Combined, the record has 40 credits and 130.7 quality points; the new cumulative estimate is 3.2675. A display rounded to two decimals would show approximately 3.27. Averaging 3.20 and 3.47 directly gives 3.335, which is wrong because the terms have different credit counts. You can use a notepad to combine cumulative point and credit totals without relying on the display rounding from the GPA tool.",
          "If the next term has twelve GPA credits and you want to explore a combined target of 3.30 over 52 credits, total required quality points are 52 × 3.30 = 171.60. Subtract the current 130.70 points to find 40.90 points needed across the twelve new credits. The required term average is about 3.4083. That describes a mathematical threshold, not a guaranteed schedule of grades. A target can be unreachable for a specific set of course weights or letter grades even when the average itself is below 4.0. Try different credit-grade combinations in the calculator for the next term, then compare actual quality-point sums to the target.",
          "If you only know a prior GPA rounded to two decimals, multiplying it by prior credits might not reconstruct exact quality points. For example, 3.20 displayed on a transcript may represent a value slightly above or below 3.20 depending on the institution's convention. Request the official cumulative quality-point and GPA-credit totals or use a clearly marked approximate estimate. The same caution applies to grade replacement rules. If your school removes or retains earlier grades when a course is repeated, the denominator and numerator may change together. Ask the registrar rather than deleting prior records because an internet calculator suggested doing so."
        ]
      },
      {
        "heading": "Create a compact scenario audit",
        "paragraphs": [
          "Make four columns in your notes: course and term, grade, GPA credits, quality points. Add a line for the total of the last two numeric columns. Next create a second small table with scenario label, changed course, point difference, credit difference and revised GPA. For the four-course example, a test using only studio and seminar might incorrectly produce five credits if you accidentally reuse the wrong course row. Check the actual inputs before accepting the result: two studio credits and one seminar credit equal three, not five. Their points are eight plus two, giving 10 divided by three, or approximately 3.3333. This correction is a reminder to validate the denominator instead of merely trusting a neatly formatted table.",
          "For another test, remove the seminar from the original calculation only as a hypothetical excluded-course example. The points become 32.7 and credits become nine, so the GPA is about 3.6333. It is higher because a lower-than-average grade was excluded, not because the work improved. Whether a real seminar may be excluded is entirely an institutional question. A student who combines an excluded course's credits with the other courses' points will end up with 3.27 instead, which is arithmetically inconsistent. Mark inclusion decisions explicitly so that all included rows contribute to both totals and excluded rows contribute to neither."
        ]
      },
      {
        "heading": "Check the estimate against the academic record",
        "paragraphs": [
          "Before sharing the result with an advisor, inspect the grade point table, attempted GPA credits, treatment of repeats, pass/fail and withdrawal indicators, transfer credits, rounding method, and any academic standing rule relevant to your question. A term GPA is not interchangeable with major GPA, cumulative GPA, or eligibility for a specific award. Use labels that say what population of courses is included. If you have no official data yet, state the estimate as “assuming all four fictional courses count on the stated scale.” Keeping the assumptions with the result prevents a screenshot of the number from being mistaken for a verified academic record.",
          "You can repeat the exercise at the beginning of each grading period without entering names, student numbers or private transcripts into a public service. Start with the verified totals, calculate the baseline, create one changed-grade scenario at a time and compare the denominator. For the fictional exercise the baseline checks are 34.7 points, ten credits and 3.47 for the term; 130.7 points and 40 credits after combining terms; and roughly 3.4083 for the hypothetical next-term target. The calculations work as independent educational checks. If your institution reports a different result, its official data and grading policies are authoritative. The useful outcome is knowing exactly how to investigate the difference."
        ]
      }
    ]
  },
  {
    "slug": "calculate-net-shift-hours-across-midnight",
    "category": "Everyday calculations",
    "title": "Calculate net shift hours across midnight",
    "description": "Reconstruct fictional time cards using clock times, break minutes and a weekly cross-check; understand why payroll and daylight-saving rules require separate verification.",
    "tools": [
      [
        "work-hours-calculator",
        "Work Hours Calculator"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "date-difference-calculator",
        "Date Difference Calculator"
      ]
    ],
    "sources": [
      [
        "U.S. Department of Labor: breaks and meal periods",
        "https://www.dol.gov/general/topic/workhours/breaks"
      ],
      [
        "U.S. Department of Labor: Fair Labor Standards Act FAQ",
        "https://www.dol.gov/agencies/whd/flsa/faq"
      ]
    ],
    "intro": "Recording a shift that ends after midnight can be surprisingly error-prone. The subtraction looks negative if you use clock times without dates; subtracting a break twice creates another error; and rounding every shift can change the weekly total. This guide uses fictional shifts to show exactly how HABARI's Work Hours Calculator handles start and end times. It calculates elapsed clock minutes less the unpaid break you enter. It is not a payroll determination, legal advice, or substitute for an official timekeeping system. Where breaks count as working time or the shift crosses a real clock change, you must resolve the applicable rules separately.",
    "sections": [
      {
        "heading": "Convert clock time into an interval",
        "paragraphs": [
          "A 24-hour clock begins at 00:00 and runs to 23:59. Convert any time to minutes after midnight by multiplying the hour by sixty and adding the minutes. For example, 21:45 is 21 × 60 + 45 = 1,305 minutes. The next morning's 05:20 is 320 minutes on its own day. The second time is smaller as a number, but the end is not earlier in actual chronology if the recorded shift goes into tomorrow. Add 1,440 minutes, representing a conventional 24-hour clock day, to the end time: 320 + 1,440 = 1,760. Subtract 1,305 to obtain 455 minutes or seven hours and 35 minutes.",
          "If the elapsed shift includes one unpaid 30-minute break, subtract thirty just once, yielding 425 minutes, or seven hours and five minutes. In the HABARI Work Hours Calculator, enter start 21:45, end 05:20, and unpaid break 30. Its net duration should be 7 h 5 min; its decimal display rounds 425/60 to 7.08 hours. The interface treats an end time earlier than start as crossing midnight and equal start and end as zero. If the actual shift lasts exactly 24 hours or extends over more than one midnight, this two-time interface cannot describe it. Use a dated time record instead.",
          "The arithmetic can also be split at midnight. From 21:45 to midnight is two hours and fifteen minutes. From midnight to 05:20 is five hours and twenty minutes. Add those intervals to obtain seven hours and 35 minutes before breaks. This separate calculation is useful when a scheduling program assigns the shift to one date while a time card splits it across two. If a break occurs entirely before or after midnight, record the actual interval. Do not arbitrarily subtract the entire break from both days. For the worked example, the net minutes should still sum to 425 even if the reporting system has separate date rows."
        ]
      },
      {
        "heading": "Build and validate a fictional five-shift record",
        "paragraphs": [
          "Use a small fictional schedule with written start dates and end dates. Monday begins 08:10 and ends 16:25 with 35 unpaid minutes. Tuesday begins 21:45 and finishes Wednesday at 05:20 with 30 unpaid minutes. Thursday begins 07:30 and ends 15:45 with 45 unpaid minutes. Friday begins 18:50 and ends Saturday at 01:10 with 20 unpaid minutes. Sunday begins 09:00 and ends 13:15 with zero unpaid minutes. Each interval is independent, and the worksheet does not assume that these dates all belong to the same legally defined workweek. In the exercise, you simply total the five rows.",
          "For Monday, 495 minutes elapse and 35 are deducted, giving 460 minutes or 7 h 40 min. Tuesday is the 425-minute overnight result from section one. On Thursday, 495 minutes elapse and the unpaid break is 45, leaving 450 minutes or 7 h 30 min. Friday extends six hours and twenty minutes across midnight, or 380 minutes, minus 20 equals 360 minutes or six hours. Sunday spans four hours and fifteen minutes, or 255 minutes. Add the exact net minute totals: 460 + 425 + 450 + 360 + 255 = 1,950 minutes. That is 32 hours and thirty minutes, or 32.50 hours.",
          "Reproduce each row with the calculator and retain the exact hour-and-minute result. Then write the starting and ending dates separately in your notes, because the calculator only requests clock time. The distinction matters when a shift begins late on a Sunday night but ends on Monday. Depending on the applicable payroll period and timekeeping procedures, a calendar-day split and an employment workweek may not align. Do not interpret the 32.5-hour sum as an overtime eligibility result. It is the total of the five hypothetical intervals after the specified deductions. If a row is changed, update the individual minutes and recompute the sum."
        ]
      },
      {
        "heading": "Keep decimal hours separate from hours and minutes",
        "paragraphs": [
          "The display 7.08 hours is a rounded decimal number, not seven hours and eight minutes. The fraction 0.08 hour is 4.8 minutes, near the original five minutes after rounding. This is a frequent source of errors when a form expects decimal hours but a worker types “7.05” to mean seven hours and five minutes. In decimal form, 0.05 hour is only three minutes. Use exact minutes as your master value and divide by 60 only at the final conversion. For a shift of six hours and 45 minutes, write 405 minutes in the worksheet and 6.75 in a decimal-only field.",
          "A three-day mini exercise illustrates accumulated rounding. Suppose three short blocks each last 17 minutes. Rounded individually to two decimal hours, each is 0.28, which sums to 0.84 hours. The exact total is 51 minutes, or 0.85 hours. Neither display necessarily represents a payroll policy; the difference appears simply because the rounded representations were summed. Similarly, a time value printed with two decimal places cannot always be converted back to the original whole minute without ambiguity. Preserve source times and exact duration so you can detect why a displayed subtotal differs from a manually reconstructed total. Follow the employer's authorized rounding method if one applies."
        ]
      },
      {
        "heading": "Audit breaks instead of assuming every pause is unpaid",
        "paragraphs": [
          "Imagine a separate 08:00–16:30 shift with a 30-minute meal period and two 10-minute rest breaks. The elapsed duration is 510 minutes. If the applicable rule counts both rest breaks as work and excludes the meal period, the net duration is 480 minutes, or eight hours. Enter thirty minutes, not fifty, as the unpaid break in this arithmetic example. If you deduct all fifty minutes, the result is 460 minutes, or seven hours and forty minutes. The twenty-minute gap comes from the break classification rather than a failure of the calculator.",
          "The U.S. Department of Labor explains in general federal guidance that short rest periods offered by an employer ordinarily count as compensable time; bona fide meal periods are treated differently. State law, employment coverage, details of the activity and other rules still matter. Being called away to handle a task during a purported meal period is important information to preserve rather than silently treating the full interval as unpaid. If you need to resolve how a real shift should be compensated, consult the relevant current wage-and-hour guidance and a qualified source. The tool follows your input and cannot establish which minutes legally count.",
          "Write a miniature break record containing each break's start, end, duration and tentative classification. For two unpaid breaks lasting 15 and 25 minutes under the exercise assumptions, total forty minutes before entering the calculator. Check that the break intervals do not overlap, fall inside the recorded shift, and were not already accounted for in the recorded work intervals. A 20-minute shift with a 30-minute unpaid break is inconsistent; the tool rejects a break longer than the elapsed shift. If the employer's record separates working segments instead of one broad start/end interval, sum those segments without subtracting the breaks again."
        ]
      },
      {
        "heading": "Know when dates, offsets and the clock itself matter",
        "paragraphs": [
          "A simple next-day wrap assumes 1,440 clock minutes between consecutive midnights. Actual local dates can contain a clock adjustment, for example when a jurisdiction changes its daylight-saving offset. A shift from 01:30 to 03:30 appears to span two wall-clock hours; if a local clock jumps forward one hour during it, the time actually elapsed would be one hour under those assumed conditions. On a fall-back date, the repeated clock hour can make a time label ambiguous. You cannot fix that ambiguity from a pair of clock labels alone. Record the local date, time zone and offset or use an appropriately configured dated timekeeping system.",
          "A different limitation appears at equal start and end. If both times are 06:00 and the unpaid break is zero, HABARI reports zero hours rather than inferring a 24-hour shift. This is deliberate. A zero-length and a full-day interval have identical clock labels, so a calculator cannot choose between them without dates. Likewise, a shift with an end earlier than its start may represent a data-entry reversal rather than an overnight session. Before accepting the next-day assumption, compare the actual day fields in your schedule. For a multi-day job, travel across time zones or a clock adjustment, preserve the complete date-time record instead of forcing the task into this simple calculator."
        ]
      },
      {
        "heading": "Reconcile an actual report without altering evidence",
        "paragraphs": [
          "Create a time-card audit table containing a row identifier, start date and time, end date and time, elapsed minutes, recorded unpaid minutes, net minutes, and a note about any correction. Use a synthetic row for practice: start 11:55, end 14:10, unpaid break 15 minutes. The interval is 135 minutes; the net is 120. Another row starts 23:40 and ends 00:25 next day with zero break, giving 45 minutes. Total both rows as 165 minutes, or 2.75 decimal hours. If a portal displays two hours and 45 minutes, it agrees. If a report shows 2.45 decimal hours, investigate rather than concluding the display means the same thing.",
          "Before sending a real discrepancy to the appropriate person, save the unaltered authorized record, identify the affected row, describe the difference in minutes, and ask which rule or correction explains it. Avoid sharing employee identifiers or other private records in a public browser note; a small fictional calculation can illustrate the issue. Use this guide's five-row exercise as a reproducibility test: the expected values are 460, 425, 450, 360 and 255 minutes, totaling 1,950. If your own records differ, review dates, break classification, rounding and any clock changes in that order. The practical goal is a reliable record of time, not an unsupported conclusion about what someone is owed."
        ]
      }
    ]
  },
  {
    "slug": "remove-sensitive-details-before-ai-requests",
    "category": "Digital workflows",
    "title": "Remove sensitive details before using an AI service",
    "description": "Use a synthetic prompt to practice data minimization, browser-based pattern masking and a manual review for identifiers that automated redaction cannot detect.",
    "tools": [
      [
        "ai-text-redactor",
        "AI Text Redactor"
      ],
      [
        "ai-prompt-builder",
        "AI Prompt Builder"
      ],
      [
        "text-diff-checker",
        "Text Diff Checker"
      ]
    ],
    "sources": [
      [
        "ICO: data minimisation principle",
        "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/"
      ],
      [
        "ICO: assessing effective anonymisation",
        "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/how-do-we-ensure-anonymisation-is-effective/"
      ],
      [
        "OpenAI: API data controls",
        "https://developers.openai.com/api/docs/guides/your-data"
      ]
    ],
    "intro": "When people ask an AI assistant to rewrite a message, summarize notes or create a checklist, the source may contain much more information than the task requires. Removing obvious contact details is a helpful first pass, but a masked email address does not make a passage anonymous. This guide presents a fictional event-planning example and a layered review routine: decide what the task needs, rebuild a safe miniature input, inspect automated replacements and check the context before sharing. It does not certify anonymisation or compliance with any law. Never use private information in the exercise; all sample identities and circumstances are fabricated.",
    "sections": [
      {
        "heading": "Decide what the task actually requires",
        "paragraphs": [
          "Imagine you are drafting a short reminder from this fictional source: “Pine Lantern Club will hold a kit-sorting session on Thursday. Contact demo@example.com. The project notes are at https://example.com/kit?ref=demo. Server note 192.0.2.18. Coordinator Rowan Example is assigned to move six empty boxes. Three people have offered to help; one more is requested. Registration closes Wednesday at 5 pm. Internal room label STORAGE-17.” The organization and person are invented, the domain is a standard example domain and the address is from a documentation range. The actual task is to create a short public reminder that states the operating day, deadline, and number of extra helpers needed.",
          "Identify the facts the output needs: kit-sorting session, Thursday, close of registration Wednesday at 5 pm, one more helper requested. The specific coordinator, contact address, internal server note, room label and internal project URL are unnecessary for this task. If a contact route is important to a published notice, the authorized human editor can insert an approved public link afterward. This approach is more useful than submitting every detail and asking the model to omit confidential data. The source has already left your control by the time a third-party service processes it. Remove unnecessary fields before sending anything that is authorized for sharing.",
          "A concise rewritten input could read: “A fictional community group plans to sort kits on Thursday. Three helpers have offered, one extra helper is requested, and registration closes Wednesday at 5 pm. Draft a 50-word reminder with an action item and do not invent a location or contact link.” This contains the arithmetic and scheduling facts required for the exercise without repeating the organization and individual identifiers. If exact dates or group size are themselves identifying in your real circumstances, generalize or omit those too. The UK Information Commissioner's Office describes minimizing personal data relative to the purpose for which it is needed; the practical question here is whether an AI task can be completed using fewer details."
        ]
      },
      {
        "heading": "Run a pattern-masking practice on synthetic text",
        "paragraphs": [
          "Open HABARI's AI Text Redactor using the fictional source from the first section. Enable the email, website link, phone-like sequence and IPv4 options. In the custom terms box, enter Pine Lantern Club, Rowan Example and STORAGE-17 as separate lines. The tool performs selected replacements in the browser using its defined text patterns and literal, case-insensitive custom terms. The example should contain one [EMAIL], one [URL], one [IP] and three [CUSTOM] replacements. A trailing period immediately following a URL may be included in a pattern match; check the resulting punctuation before using the text. Do not add real email addresses or server information just to test pattern recognition.",
          "Masking is not the same as deciding what to share. The resulting paragraph still includes a weekday, time, counts, a possibly identifying task and leftover descriptions such as “Internal room label.” Remove the unnecessary sentences entirely when creating the final prompt. Use the tool's counts as an inspection aid, not a privacy score. One replacement might cover a long address while a hundred occurrences of harmless numbers might be detected by a broad phone pattern. In a fictional exercise, include a phrase like “ticket QZ-498 is unresolved” and check that it remains visible unless you manually remove it or add the literal term. The data type of a record matters more than a successful match counter.",
          "Try a second fictional note: “Contact demo@example.com and visit https://example.com. Reference: case REF-X7. Participant group: the only Tuesday ceramics team.” With all default pattern options, the first two obvious values are masked. The reference and the unique group description are not automatically detected by a named email, URL, IP or telephone rule. If you add REF-X7 as a custom value, it can be masked, but the unusual group description remains. This is an example of why direct identifiers and contextual clues must be reviewed together. A tool that returned two successful replacements has not established that the remaining note is safe."
        ]
      },
      {
        "heading": "Use a manual three-pass inspection",
        "paragraphs": [
          "Pass one is a direct identifier review. Look for names, contact details, user names, membership numbers, case identifiers, links to private documents and account references. Consider alternative spellings, initials and identifiers split across lines. Pattern matching may miss nonstandard address formats and telephone schemes, and the current tool only explicitly targets IPv4 rather than every possible network address representation. Do not enter passwords, API keys, authentication codes or access tokens into text tools or AI services. Remove them at the source, before any copying. If an identifier is needed to track a record internally, use an approved mechanism rather than asking an assistant to retain it.",
          "Pass two examines meaning. A statement may become identifying when it mixes a rare job title, an exact time, age, event and location, even without a name. Replace irrelevant specifics with a non-identifying category, or transform the problem into a wholly invented scenario while retaining its structure. For instance, “the only technician attending a Thursday morning session” can become “one participant,” if the task only needs a person count. The ICO's anonymisation guidance emphasizes identifiability risk in context. Substituting labels may be pseudonymisation if information remains linkable to someone through other records. Do not describe these changes as guaranteed anonymity.",
          "Pass three checks the new draft against task requirements. The example reminder must still mention Thursday, Wednesday at 5 pm, and one helper needed. If the prompt loses the deadline during minimization, the response can no longer be verified. Compare the rebuilt synthetic prompt to the required fact list rather than automatically copying the whole original note back into a service. HABARI's Text Diff Checker may help compare two safe fictional drafts to spot missing words; do not paste confidential originals into tools merely because the feature is convenient. Verify the site's settings and your organization's policy before handling any real data."
        ]
      },
      {
        "heading": "Check service controls separately from the text",
        "paragraphs": [
          "A service's training policy, retention policy, connected application permissions and sharing controls are different concepts. A setting that affects one does not necessarily eliminate every other form of storage or processing. Before relying on an external AI service for an authorized workflow, check the current product documentation for the exact product, account type, endpoint or plan you intend to use. For example, OpenAI's API data controls documentation describes settings and limitations associated with particular API uses. Do not translate an API policy into a blanket statement about a consumer chat product or a different vendor. The appropriate policy might also prohibit the workflow regardless of product settings.",
          "When files are involved, review the attachments separately. A document can include comments, tracked changes, undisplayed spreadsheet sheets, embedded files, image content or metadata beyond the plain text you see. The HABARI text redactor is not a secure PDF redaction application or file sanitizer. Saving a replacement paragraph does not alter the original attachment. Instead, avoid uploading the actual file when a non-sensitive excerpt is enough; create a new approved sample and inspect the final file if permission requires an attachment. Do not assume other recipients cannot retrieve concealed original text simply because it looks covered on a screen.",
          "If genuine sensitive records are essential, stop and ask the authorized owner or security/privacy contact which environment and procedure are allowed. Do not solve an access problem by swapping identifiers in a record and hoping that no one can reconnect them. For practice, create examples such as a fictional membership group, four fictional attendance counts and an invented event deadline from scratch. An original synthetic dataset often lets you test the format or reasoning without creating the privacy challenge of a real dataset. Save only the test data needed for reproducibility, and distinguish it from actual records in its filename and description."
        ]
      },
      {
        "heading": "Verify the prepared prompt and response",
        "paragraphs": [
          "Use the AI Prompt Builder with these fictional fields: role “event notice editor”; task “write a short reminder”; context “kit sorting Thursday; three helpers offered; one additional helper requested; registration closes Wednesday 5 pm”; output “one short notice”; constraints “no invented location or contact details”; checks “preserve Wednesday at 5 pm and one additional helper.” The assembled prompt makes the instructions visible for review before any copy. If the assistant returns “Registration closes Thursday” or says four extra helpers are needed, the result fails your fact checklist even if it is stylistically excellent. If it invents a registration link, remove the link and revise the instruction before trying again.",
          "An original scoring exercise uses five items, each scored pass or fail: no contact identifier, no internal reference, correct session day, correct closing deadline, correct helper count. Consider response A: “Kit sorting takes place Thursday. We need one more helper; register before Wednesday at 5 pm.” It meets all five checks under the fictional assumptions. Response B: “Join the team Thursday. Two more helpers are needed by Wednesday at 5 pm, and contact demo@example.com.” It fails the count and contact tests, resulting in three of five. The rubric is not an objective privacy score; it is a test of this particular sample's explicitly required facts and omissions."
        ]
      },
      {
        "heading": "Keep the review checklist next to the workflow",
        "paragraphs": [
          "Finish with a record that contains the intended task, permitted facts, prohibited details, chosen tools, human reviewer and final approved prompt. For the example, mark the input as fictional and retain only the public-facing constraints. If the assistant asks for more context, decide whether that request is genuinely necessary before adding anything. “Cannot verify without additional information” is an acceptable output when the alternative requires sharing details that should not be disclosed. Keep an original workflow separate from an approved AI-ready prompt, and avoid including a lookup key that could reconnect masked terms with a private record.",
          "The practical gate is simple: is the task authorized, can you replace real data with a synthetic or smaller sample, are unnecessary identifiers gone, have contextual clues been reviewed, are service-specific controls understood, and has the final input been inspected by a responsible person? If any answer is uncertain, do not send the information. Pattern masking can support this routine, but it cannot decide authorization, guarantee anonymity or interpret an organization's policy. The goal of a privacy-conscious digital workflow is not to use every feature available. It is to accomplish the authorized task with the least necessary exposure and preserve enough non-sensitive evidence to check the result."
        ]
      }
    ]
  },
  {
    "slug": "estimate-ai-api-costs-with-your-own-rates",
    "category": "Digital workflows",
    "title": "Estimate an AI API budget with your own token rates",
    "description": "Calculate a fictional API workload from input/output token counts, distinguish estimate from billed usage and model retries, longer prompts and parallel request variants.",
    "tools": [
      [
        "ai-token-cost-estimator",
        "AI Token & Cost Estimator"
      ],
      [
        "ai-prompt-builder",
        "AI Prompt Builder"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "percentage-calculator",
        "Percentage Calculator"
      ]
    ],
    "sources": [
      [
        "OpenAI: API pricing",
        "https://platform.openai.com/pricing/"
      ],
      [
        "OpenAI: API data controls",
        "https://developers.openai.com/api/docs/guides/your-data"
      ]
    ],
    "intro": "An AI feature that costs only a fraction of a cent for one example can behave differently when hundreds of records, retries and growing conversation history enter the workflow. A useful estimate starts with an explicit workload rather than guessing a monthly subscription amount. HABARI's AI Token & Cost Estimator multiplies the input and output tokens you supply by your own USD rates per million tokens and expected request count. All prices and workloads in this guide are invented for arithmetic practice, not quotes from a provider or advice to purchase a service. Always check current official pricing for the exact model, modalities and service tier before spending money.",
    "sections": [
      {
        "heading": "Define a request and record the units",
        "paragraphs": [
          "Imagine a fictional service that rewrites brief equipment descriptions into a consistent style. Its first workload consists of 800 descriptions, with one API request per description. Each request contains 600 input tokens and is expected to generate 180 output tokens, including the instruction and any context counted in the input. Assume a fictional input rate of $2.00 per million tokens and a fictional output rate of $8.00 per million tokens. Keep these prices in that exact unit. Entering a rate quoted per thousand tokens as though it were per million would underestimate the expense by one thousand times. A model's price page can also distinguish multiple categories of usage rather than one flat rate.",
          "The cost formula for one request in this simplified two-rate case is input tokens × input rate ÷ 1,000,000 plus output tokens × output rate ÷ 1,000,000. For the example, input costs 600 × 2 ÷ 1,000,000 = $0.0012. Output costs 180 × 8 ÷ 1,000,000 = $0.00144. Per request, the combined estimate is $0.00264. Multiply the unrounded amount by 800 to obtain $2.112, which rounds to $2.11 for a conventional currency display. If your calculator displayed only two decimal places per request, it might look like zero; the actual full-workload estimate is still above zero.",
          "Open HABARI's cost estimator and choose the known token count option. Enter 600 input tokens, 180 output tokens, 800 requests, 2 as the input rate and 8 as the output rate. The tool displays input and output contributions along with the total. It does not connect to your API account, retrieve pricing automatically or enforce a spending limit. The default example rates are editable and are not a price promise. Keep a record of the provider, exact model identifier, tier, price date and currency separately. If those details are unknown, label the calculation “scenario only” instead of using it as an approved budget."
        ]
      },
      {
        "heading": "Measure the inputs instead of treating a word count as a bill",
        "paragraphs": [
          "HABARI has an alternative estimate-from-text option that divides the character count by a user-selected assumed number of characters per token and rounds up. Use it to explore uncertainty, not to reproduce a specific model's tokenizer. The string “Sort the bins by label.” contains 23 characters including spaces and punctuation; assuming four characters per token gives ceiling(23/4), or six estimated tokens. At an assumed three characters per token the estimate becomes eight. Different model tokenizers, languages, code, punctuation and symbols change token boundaries. The text ratio is an approximation and should never be presented as a measured token count.",
          "The workload in a provider's request may include instructions, examples, role messages, schema definitions, retrieved text and earlier conversation context. A copied paragraph alone therefore often underrepresents input. Build a sanitized mock request with the actual expected format. Do not paste customer material or API keys into a token estimator. Suppose each request originally contains 180 description tokens, 120 format/example tokens and 300 instruction/context tokens. This adds to 600. If the description length expands by 200 tokens for some records, their requests use 800 input tokens. The extra input cost at the example rate is $0.0004 per affected request. The key is documenting which estimate applies to which record type.",
          "When a permitted small test is run in an approved environment, examine the provider-reported usage fields and actual billing records rather than only the visible output length. Some services count additional token or compute categories, and pricing may vary with context length, request tier or modality. The official OpenAI pricing page, for example, differentiates input, output and other usage categories. That is evidence for checking the actual pricing structure, not a claim that the example rates match any named model. If your plan has separate cached-input rates, long-context rates or charges for tools, calculate those components using the relevant product-specific billing definitions."
        ]
      },
      {
        "heading": "Compare how retries and longer responses change the total",
        "paragraphs": [
          "Now assume the first workload does not finish in exactly 800 calls. Fifty records require one second pass because the initial result failed a formatting check. A retry could contain extra text, but first model a simple case where these calls have the same 600 input and 180 output token values. Change the request count from 800 to 850. The total is $0.00264 × 850 = $2.244, approximately $2.24. The difference from the baseline is $0.132. A production system may charge differently for requests that fail, time out or are interrupted, so verify actual recorded usage rather than assuming every unsuccessful attempt is free or billed identically.",
          "The second variant has the same 800 original requests but longer output: 350 tokens instead of 180. Input remains $0.0012 per call. Output is 350 × 8 ÷ 1,000,000 = $0.0028, so cost per request is $0.004 and the total is $3.20. The increase over $2.112 is $1.088. Retain both scenarios; if the goal requires a truly useful answer, reducing output length just to save money can harm the feature. Instead, set a reasonable output format, define what is necessary and check whether the generated answer meets it. A useful cost comparison measures similar quality rather than treating shorter text as inherently better.",
          "A third case models a combined stress scenario: 850 calls, 900 input tokens and 350 output tokens each. Input cost per call becomes $0.0018, output remains $0.0028, the sum is $0.0046, and 850 calls cost $3.91. Put these totals side by side in a note: baseline $2.112, retry-only $2.244, longer-output-only $3.20, combined stress $3.91. They are alternative workloads, not cumulative charges. Do not add all four together when preparing a budget. If using a contingency buffer, state whether it is applied to the baseline, the stress estimate or separately to each distinct workload."
        ]
      },
      {
        "heading": "Break mixed workloads into separate rows",
        "paragraphs": [
          "Consider an unrelated fictional workload with short and long descriptions. Group S consists of 500 calls with 400 input and 100 output tokens. At the same mock rates, each costs $0.0008 + $0.0008 = $0.0016, totaling $0.80. Group L consists of 100 calls with 1,500 input and 500 output tokens. Each costs $0.003 + $0.004 = $0.007, totaling $0.70. Combined the groups cost $1.50 across 600 calls. Group L accounts for only one-sixth of the calls but almost half of the expense. A single unweighted average of the two group costs would misrepresent the mix.",
          "You can combine groups using total tokens when the rates match. Group S has 200,000 input and 50,000 output tokens. Group L has 150,000 input and 50,000 output tokens. Across both groups that is 350,000 input tokens and 100,000 output tokens. At $2 and $8 per million respectively, those categories cost $0.70 and $0.80. The total of $1.50 matches the group method. If group L instead uses a different model with a different price, adding its tokens directly to S before multiplying by a single rate would be wrong. Keep separate price rows for each model and usage category.",
          "A repeatable worksheet contains workload name, request count, input tokens per request, output tokens per request, matching rates, estimated cost and a separate field for measured cost. Add a note for caching, tools or other service charges that are not represented by the simple two-rate estimate. For a request with multiple input categories, compute each category using its own rate and add those components. Do not invent a cache hit rate to reduce the budget; verify it, record a conservative uncached scenario, and compare to actual usage. The HABARI estimator is useful for each simple row, while the note records the assumptions that combine them."
        ]
      },
      {
        "heading": "Set a spending guardrail without mistaking an estimate for a limit",
        "paragraphs": [
          "Suppose a fictional project allocates $5.00 solely to the two-rate model calls. With the baseline cost of $0.00264 per request and no other costs, $5 divided by $0.00264 is approximately 1,893.94, so 1,893 such calls would fit mathematically within the amount. At 1,894 calls the estimated cost becomes $5.00016. This is a calculation on invented assumptions, not an operational spending guarantee. The stress-case rate of $0.0046 instead supports at most 1,086 calls under the same simplified arithmetic; 1,087 would cost $5.0002. A tiny per-call difference can substantially affect the number of requests that fit.",
          "If you model a 20 percent reserve against the fictional $5 amount, set aside $1 and calculate against $4 for the workload. At $0.00264, the simplified arithmetic allows 1,515 requests, which cost $3.9996. At the stress rate, it allows 869 calls costing $3.9974. The reserve is an explicit planning assumption rather than a recommended universal amount. Check the provider's actual options for alerts, usage limits and account or project controls; a notification is not necessarily a hard stop, and an application-local estimator cannot prevent additional requests. Use authorized test budgets and verify billing before enabling repeated calls.",
          "Prevent accidental duplicate processing in the design by giving each synthetic record a stable internal identifier and monitoring how many requests are attempted and completed. A loop that submits a previously completed record twice changes the total even when every request is small. Put retries in a separate count and record what triggered them. Avoid placing customer identities, access tokens or other confidential values in a simple budgeting spreadsheet. Use the minimum non-sensitive usage information required for reconciliation and the provider's own records for billing. For data-handling questions, consult the exact product's current documentation and your organization's approved procedure."
        ]
      },
      {
        "heading": "Reconcile estimated and measured totals after a small test",
        "paragraphs": [
          "For the final mock exercise, suppose ten allowed test calls yield aggregate usage of 6,400 input and 2,100 output tokens. At the invented rates, the estimated total using aggregate usage is $0.0128 plus $0.0168, or $0.0296. Under the original 600/180 assumptions, ten calls would have cost $0.0264. The difference is $0.0032, about 12.12 percent above the baseline. If provider billing includes other categories or currency conversion, the bill may be different even after you update token totals. Record both what was measured and what was assumed, and investigate discrepancies rather than changing the actual record to fit the original estimate.",
          "Before approving a real rollout, check that model and tier match the intended price, units are per million or correctly converted, input includes the complete billed context, output and retries have reasonable bounds, distinct workloads have separate rows, and non-token charges are explicitly considered. Keep a copy of the calculation date, because provider terms change. The fictional baseline check is 800 × $0.00264 = $2.112, the stress check is 850 × $0.0046 = $3.91, and the mixed-workload check is $1.50. These independent expected results tell you whether the worksheet formulas are consistent. They do not decide whether a paid service is worthwhile for your actual task."
        ]
      }
    ]
  },
  {
    "slug": "compare-fixed-rate-loan-terms",
    "category": "Everyday calculations",
    "title": "Compare fixed-rate loan terms with a payment worksheet",
    "description": "Reproduce a fictional loan amortization schedule, compare term lengths and separate monthly payments, interest, fees and total borrowing costs.",
    "tools": [
      [
        "loan-calculator",
        "Loan Calculator"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "percentage-calculator",
        "Percentage Calculator"
      ]
    ],
    "sources": [
      [
        "CFPB: Difference between interest rate and APR",
        "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/"
      ],
      [
        "CFPB: Compare auto loan offers beyond monthly payment",
        "https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/"
      ]
    ],
    "intro": "When two installment loans advertise different monthly payments, it is tempting to compare only the smaller number. A payment is only one part of the obligation. A longer term, an additional fee, or a different amount financed can change the total cost even when the headline rate appears similar. This guide uses an invented $6,000 loan to reproduce a fixed-rate monthly amortization calculation and build a comparison sheet. The terms are not offers, predictions, financial advice or a recommendation to borrow. Real contracts can use different daily interest, rounding, payment dates, fees and repayment rules. Use the actual disclosures from your lender to make any real decision.",
    "sections": [
      {
        "heading": "Make the offer comparison consistent",
        "paragraphs": [
          "Create three headings in a worksheet: amount financed, annual interest rate, and number of monthly installments. For scenario A, the fictional borrower finances $6,000 at a fixed nominal annual interest rate of six percent for 24 months. Scenario B finances the same $6,000 at six percent for 36 months. Scenario C keeps the 24-month term but uses a fictional 7.5 percent rate. Assume equal monthly installments, no other charges, and the first payment one month after disbursement. This is a controlled comparison: A versus B isolates term length, while A versus C isolates the interest rate. No actual lender has quoted these terms.",
          "HABARI's Loan Calculator requests principal, annual interest rate, term, term unit and display currency. Enter 6000, 6 and 24, choose months, and use USD as the display currency. Do not enter the monthly rate of 0.5 percent into the annual-rate field. The tool divides the annual percentage by twelve internally. It also does not automatically convert currencies or include lender fees. If two offers use different currencies or different amounts received, a simple side-by-side payment comparison is not enough. Before entering any numbers, note what the principal includes, such as fees financed into the balance, and what would be paid separately."
        ]
      },
      {
        "heading": "Follow the first installment line by line",
        "paragraphs": [
          "Under the simplified monthly model, the six percent annual rate becomes 0.005 as a decimal monthly rate. The fixed installment formula is principal times monthly rate divided by one minus (one plus monthly rate) raised to the negative number of payments. For scenario A, this produces an unrounded monthly installment of approximately $265.92366. The first month's $30 interest is calculated from $6,000 × 0.005. Subtracting $30 from the installment leaves about $235.92 that reduces the principal. The balance after that payment is about $5,764.08. On every subsequent row, interest is calculated from that smaller outstanding balance, not the original $6,000.",
          "Locate month 12 on the amortization chart or inspect the yearly breakdown. The exercise's calculated remaining balance is approximately $3,089.75 after twelve of the twenty-four payments. In month 12 itself, interest is approximately $16.69 and the principal component is approximately $249.23. The interest amount has declined despite a roughly constant installment. The rounded first payment and first balance are useful independent checks, but do not multiply rounded monthly components and expect an exact total to the penny. The tool operates at full internal precision and adjusts the last row to close the modeled balance; real lender systems may apply their own rounding and timing policies.",
          "For a useful diagnostic, change the example rate to zero while holding the principal and term constant. Under the tool's zero-rate branch the $6,000 simply divides by 24, producing a $250 payment and zero total interest. The principal balance declines by $250 each month. If a zero-interest loan still has a fee, the interest-only model will not include it automatically. This test is an arithmetic reference point, not a statement that a real zero-rate loan is available or cost-free. Keep the zero-rate test separate from the original scenario; otherwise, the change becomes difficult to identify when you compare the worksheets."
        ]
      },
      {
        "heading": "Compare term and interest with the same principal",
        "paragraphs": [
          "Re-enter scenario B: $6,000, six percent, 36 months. The estimated monthly installment is $182.53, compared with $265.92 in A. The monthly difference is about $83.39. Over the full term, the estimated installments sum to approximately $6,571.14, including $571.14 interest. Scenario A totals approximately $6,382.17, including $382.17 interest. Therefore B reduces the monthly installment but increases modeled interest by about $188.97. The CFPB explains this sort of trade-off when evaluating longer auto loan terms. This does not establish that a shorter term is always affordable or best; it gives you the data needed to assess the difference.",
          "Now enter scenario C: $6,000, 7.5 percent and 24 months. The installment becomes approximately $270.00, and the modeled total paid is $6,479.94. Interest over the term is $479.94, about $97.77 greater than in A. The modest-looking monthly difference hides the accumulated effect of the changed interest rate. The first month's interest rises from $30 to $37.50 because it applies the monthly rate to the same opening balance. For each of the three scenarios, record the monthly installment, total interest, total amount of installments, and the month when the balance is projected to reach zero.",
          "Use a second consistency check after writing the figures: for every schedule in this example, total principal amounts should sum to $6,000, total interest plus principal should equal the total of installments, and the last balance should be zero. When comparing a 36-month loan against a 24-month loan after just the first year, also compare balances. Scenario B has approximately $4,118.44 outstanding after month 12, compared with $3,089.75 for A. The difference is another consequence of paying principal down more slowly. A partial-period payment saving is not a complete measure of cost."
        ]
      },
      {
        "heading": "Distinguish the annual rate from APR and costs outside the schedule",
        "paragraphs": [
          "The CFPB distinguishes a loan's stated interest rate from APR, which reflects interest plus certain additional borrowing charges under applicable disclosure rules. A calculator that models interest-only amortization should not be treated as a complete APR calculator. Suppose option A also carries an imaginary $120 fee paid separately at origination. The amount financed remains $6,000 and the monthly estimate remains $265.92, but installments plus the upfront fee total approximately $6,502.17. Do not describe that sum as a newly calculated APR. A valid APR calculation depends on the applicable rules, timing and disclosure details, and the lender's disclosed figure should be checked separately.",
          "If instead the same $120 is financed on top of the $6,000, enter $6,120 as principal at six percent over 24 months. The monthly model returns about $271.24 with total installments of $6,509.81. That amount includes both repayment of the additional fee and its modeled interest. Do not add the $120 again as an upfront cost unless another, separately charged fee actually exists. Comparing an offer with $6,000 received to one with $5,880 received after a fee withheld from the same principal requires documenting the net funds and fee arrangement. A rate displayed prominently on an advertisement is not enough to resolve these distinctions."
        ]
      },
      {
        "heading": "Use a separate affordability and uncertainty record",
        "paragraphs": [
          "A payment estimate does not show whether a borrower can sustain the obligation. Imagine the worksheet labels two monthly resources as already committed to rent and utilities, with a remaining budget amount that varies over the year. That budget belongs in a separate worksheet; do not change the payment formula to force a loan to fit. A monthly payment can remain fixed while income and other expenses change. Record the contract's required payment and any recurring costs not included in the installment separately. If a real loan creates concern about affordability, ask the lender or a qualified independent financial counselor before committing.",
          "An early payment or extra principal payment may change the modeled schedule, but the calculator's standard result assumes the entered fixed schedule without extraordinary payments. Actual treatment of extra amounts depends on the loan agreement, including whether a payment is directed to principal or an upcoming installment. Verify any prepayment charge or other contract condition rather than assuming that extra payments will be processed exactly as imagined. Your comparison sheet should state whether a scenario assumes repayment as scheduled and keep hypothetical changes out of the actual offer record. A straightforward result is only reliable under the assumptions used to produce it."
        ]
      },
      {
        "heading": "Finish with a reproducible comparison checklist",
        "paragraphs": [
          "Create a compact worksheet with one row for each offer: exact document date, amount received, amount financed, nominal interest rate, disclosed APR, term in months, modeled installment, actual contract installment, modeled interest, fees paid outside the loan, and total expected outflow. Mark unknown information as unknown. If an official disclosure shows a different installment from the calculator, ask which assumption differs instead of editing the disclosure to match a browser result. The lender may use different interest accrual, dates, rounding, or charges. Check that the loan proposal remains current before treating any value as a quote.",
          "The fictional baseline should reconcile to a monthly installment of about $265.92, total installments of $6,382.17 and $382.17 in interest with no separately charged fees. The longer six percent case should reconcile to about $182.53 a month and $571.14 in interest. The financed-fee case uses a different principal and should no longer have the same monthly installment. These expected values make the worksheet useful as a test of data entry and arithmetic. They do not tell you whether you should borrow, which lender is best, or which contract will be approved. A careful comparison preserves both the calculation and its limitations."
        ]
      }
    ]
  },
  {
    "slug": "plan-savings-goal-with-a-realistic-timeline",
    "category": "Everyday calculations",
    "title": "Plan a savings goal with a realistic timeline",
    "description": "Create a fictional savings worksheet with starting funds, monthly deposits and changing goals; compare a no-interest baseline with clearly labeled assumptions.",
    "tools": [
      [
        "savings-goal-calculator",
        "Savings Goal Calculator"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "percentage-calculator",
        "Percentage Calculator"
      ]
    ],
    "sources": [
      [
        "CFPB: My new money goal worksheet",
        "https://files.consumerfinance.gov/f/documents/cfpb_my_new_money_goal.pdf"
      ],
      [
        "CFPB: Savings plan tool",
        "https://files.consumerfinance.gov/f/201508_cfpb_savings-plan-tool.pdf"
      ]
    ],
    "intro": "A savings target is easier to evaluate when it has a specific amount, a planned date and a record of how much is already set aside. A browser calculator can model how deposits add up, but it cannot know what a household can afford or what interest a financial institution will actually pay. This guide uses a fictional equipment replacement fund to demonstrate a no-interest baseline and alternate contribution schedules. The amounts are invented for education, not personal financial advice, investment projections or recommended deposits. Preserve essential expenses and consult appropriate advice for real account or budgeting decisions.",
    "sections": [
      {
        "heading": "Separate the goal from the existing balance",
        "paragraphs": [
          "Imagine a hypothetical fund intended to reach $1,700 in ten months. The fund starts with $300, which is already designated for the goal. The remaining difference is $1,400. Under a zero-interest assumption, ten equal deposits must average $140. Open HABARI's Savings Goal Calculator and enter goal 1700, current balance 300, monthly deposit 140, annual interest rate zero, and duration ten months. The projected balance is $1,700, the planned contribution total is $1,400, and estimated interest is zero. The needed monthly deposit is also $140. By separating the existing balance from the contribution total, you avoid calculating $170 a month as if no money had already been saved.",
          "The CFPB's savings worksheets begin with identifying the goal, setting its timeframe, reviewing available income and expenses, and deciding how much can be committed. The browser tool is useful for the arithmetic portion of that exercise. It does not know whether the $300 is truly available for this goal or reserved for something else. Do not count the same funds toward several separate goals unless you are explicitly modeling alternatives. For a personal worksheet, keep an opening balance date and a label describing the fund; avoid storing account identifiers in a general-purpose web note. The sample assumes that the initial balance is fully available."
        ]
      },
      {
        "heading": "Test several deposits against the same deadline",
        "paragraphs": [
          "Hold the $1,700 target, $300 balance and ten months constant, then try $100 a month instead of $140. The projected balance is $1,300, which leaves a $400 shortfall. The needed monthly amount remains $140 even though the entered plan is smaller. Increase the entered deposit to $160 and the balance becomes $1,900, exceeding the target by $200. These results describe alternative deposit plans rather than three simultaneous deposits. A good worksheet includes a column for the plan label, opening balance, monthly deposit, number of months, projected balance and remaining gap. This makes it clear which assumption changed and why the result differs.",
          "The calculator rounds the required modeled deposit upward to the next cent to avoid missing a target solely because of rounding. Test a smaller fictional example: a $1,000 goal, $200 already saved and six months left, with zero modeled interest. The gap is $800, and the exact monthly amount is $133.333 recurring. Rounding down to $133.33 gives $799.98 across six months; rounding up to $133.34 gives $800.04. A typical spreadsheet might display $133.33 after ordinary formatting, even though the unrounded value was sufficient. Distinguish display rounding from the actual amount deposited, especially when working with cents.",
          "If the same ten-month example has only $100 available each month, keep that rate and explore duration instead of forcing a larger deposit. $1,400 divided by $100 gives fourteen months at zero interest. Enter fourteen months to check that the modeled balance is $1,700. A smaller fixed deposit requires a longer timeline if all other conditions are unchanged. For an actual fixed deadline, the appropriate response to a gap may involve adjusting the purchase or timing, reviewing resources, or seeking qualified budgeting help; a mathematical shortfall is not a reason to sacrifice essential expenses. A useful model exposes the conflict rather than hiding it."
        ]
      },
      {
        "heading": "Record irregular deposits using a month-by-month ledger",
        "paragraphs": [
          "A fixed deposit input is convenient for a regular schedule but cannot represent every irregular deposit pattern in one run. For the fictional ten-month plan, suppose months one through three each receive $120, months four through six each receive $160, and months seven through ten each receive $140. Total contributions are 3 × 120 + 3 × 160 + 4 × 140 = $1,400. With the $300 opening balance and no interest, the final target is met. After month three the balance is $660, after month six it is $1,140, and after month ten it is $1,700. The full-period average deposit is $140, but the interim balances differ from ten perfectly equal deposits.",
          "Create a simple ledger with month number, planned deposit, actual deposit, cumulative balance and difference from plan. For the ledger exercise, suppose month four's actual deposit is only $100 instead of $160. The total ten-month deposits are now $1,340 if later deposits remain unchanged, leaving $60 below target. At the end of month six, the actual balance is $1,080 rather than the planned $1,140. Four months remain, so a new zero-interest calculation can use $1,080 as opening balance and $1,700 as target; $620 divided by four = $155 per month. This is an arithmetic alternative to the original plan, not a direction about what a real person should contribute.",
          "Preserve the initial plan and the revision separately. Overwriting the month-four planned deposit with the actual amount erases the explanation for the change. Conversely, treating a planned deposit as completed will give an unrealistically favorable balance. A simple workflow is to update the actual column after confirming the deposit, recalculate the remaining gap and note any changed deadline. If a deposit is pending or was reversed, add a note rather than counting it prematurely. An estimate should be able to explain exactly how its opening balance was obtained."
        ]
      },
      {
        "heading": "Understand the optional interest setting",
        "paragraphs": [
          "The calculator models end-of-month deposits with a constant nominal annual interest assumption divided into twelve monthly periods. Interest is applied to the opening balance and accumulated earlier deposits; a deposit made at the end of the month begins accruing interest in following periods under this model. For a simple invented two-month example, use $500 opening balance, $100 monthly deposit and a nominal annual rate of 2.4 percent. The modeled monthly decimal rate is 0.002. In month one the opening balance gains $1.00 and the end-of-month deposit brings it to $601.00. In month two the modeled interest is $1.202, and after the second deposit the balance is $702.202, approximately $702.20.",
          "If interest is omitted in that two-month example, the end balance is $700. The difference of about $2.20 arises specifically from the fictional nominal-rate assumption, not from an actual account quote. Real savings accounts may disclose annual percentage yield instead of a nominal annual rate, use different compounding or crediting periods, change rates, charge fees, or entail taxes. Do not blindly enter a disclosed yield into the nominal-rate field and expect an exact statement balance. Use the provider's current documentation to understand the rate and calculation; zero interest provides a transparent baseline when the correct terms are unknown. There is no guarantee that an interest-bearing account will generate the displayed projection."
        ]
      },
      {
        "heading": "Adjust when the target or balance changes",
        "paragraphs": [
          "Suppose the fictional equipment price rises from $1,700 to $1,820 after six months. Use the original irregular ledger balance of $1,140, four months remaining, and a zero rate. The revised gap is $680, so an equal contribution of $170 would mathematically reach the new target. If only $140 each month remains in the worksheet, the projected balance is $1,700 and remains $120 below the revised target. Keep the $120 target increase distinct from the earlier missed-deposit scenario. If both occur together, the balance is $1,080 and the revised target is $1,820, making a $740 gap and $185 average contribution across four months.",
          "An unplanned withdrawal also affects the opening balance used for the next calculation. If the hypothetical fund balance after month six is $1,140 but $90 is used for a necessary expense, the amount actually remaining is $1,050. For the original $1,700 goal, the gap is now $650. Four equal deposits of $162.50 would meet it under the zero-interest assumption. Treat the withdrawal as its own transaction in the ledger rather than reducing the recorded past deposit. The worksheet should show what happened and whether the target or timeline still makes sense. A tool cannot determine which personal expense takes priority."
        ]
      },
      {
        "heading": "Use a final checklist to keep the projection honest",
        "paragraphs": [
          "Before relying on a savings worksheet, verify the goal amount, opening balance and date, whether deposits are actually available, the number of planned deposit periods, whether deposits occur at the beginning or end of each period, and whether the interest setting matches the intended assumptions. Keep fees, withdrawals and taxes explicit if relevant; this tool does not automatically model them. For a simple recurring schedule, an independent no-interest check is opening balance plus deposit multiplied by months. For irregular schedules, add the actual deposit ledger rows directly. This dual check can reveal a confusing term entry or mistakenly counted starting balance.",
          "The fictional exercise's three anchors are a $1,700 target with $300 already available, $1,400 in contributions across ten months, and the $140 equal monthly deposit with zero interest. The missed-deposit scenario is $60 short without revision, while the higher target changes the needed contribution to $170 over the final four months assuming the original $1,140 balance. These are reproducible scenarios, not promises. The practical result is a small worksheet that shows the effects of changing the goal, schedule or balance before making an actual decision. If personal circumstances make a plan uncertain, discuss them with an appropriate qualified financial professional rather than relying on an estimate alone."
        ]
      }
    ]
  },
  {
    "slug": "estimate-break-even-pricing-for-an-online-store",
    "category": "Everyday calculations",
    "title": "Estimate break-even pricing for a small online store",
    "description": "Model an invented order's product cost, fulfillment, payment charges and loss allowance, then test price, shipping and sales-volume assumptions.",
    "tools": [
      [
        "seller-profit-calculator",
        "Seller Profit Calculator"
      ],
      [
        "business-expense-calculator",
        "Business Expense Calculator"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "U.S. Small Business Administration: break-even point calculator",
        "https://www.sba.gov/counseling/plan-your-business/break-even-point-calculator/"
      ]
    ],
    "intro": "An online seller can receive an order and still lose money. Retail price is not the same as contribution after payment fees, advertising, fulfillment and allowances, and a positive contribution is not necessarily net company profit. This guide uses an invented single-product shop to reproduce the HABARI Seller Profit Calculator and build an order-level and monthly break-even worksheet. Every cost and price is synthetic, not a supplier quotation, payment processor fee schedule, tax ruling or recommendation to launch a particular business. Verify your actual invoices, contract terms, product obligations and accounting treatment before using the model in a real operation.",
    "sections": [
      {
        "heading": "Define the unit before entering costs",
        "paragraphs": [
          "Imagine a fictional store selling one small cable-storage pouch per order. Suppose the product costs $5.40, shipping and packaging cost $4.80, estimated advertising acquisition cost per completed order is $2.20, and the fixed payment charge is $0.30. The sum of those four costs is $12.70. Assume a percentage fee of 3 percent of total pre-tax revenue and a planning allowance for refunds or other order losses of 5 percent. Those rates are invented and do not represent any particular payment processor or marketplace. For this simple model, enter total pre-tax revenue including any shipping amount charged to the customer, and enter the actual shipping cost separately.",
          "Set the hypothetical order revenue to $19.00 in the Seller Profit Calculator. Enter product $5.40, shipping $4.80, advertising $2.20, fixed fee $0.30, fee 3 percent, loss allowance 5 percent, and target contribution margin 20 percent. The percentage fee is $0.57 and allowance is $0.95. Subtract all costs from $19.00: $19.00 − $12.70 − $0.57 − $0.95 = $4.78. Divide that contribution by $19.00 to obtain approximately 25.16 percent. Treat the $4.78 as contribution after the included order-level costs, not as money a business has definitely earned or may withdraw.",
          "If the store lists a product at $16 and adds $3 shipping at checkout, the pre-tax order revenue in this simplified model is still $19. Do not treat the $3 collected from the buyer as the actual carrier cost. If shipping and packaging cost $4.80, that entire cost still belongs in the cost field. Real payment fees may apply to shipping, taxes, foreign exchange or a different base, and refunds can change what is charged or returned. The simple tool uses the stated revenue base for both percentage fields. Keep a note of any actual fee component that needs separate treatment rather than hiding it in an inaccurate generic percentage."
        ]
      },
      {
        "heading": "Solve for an order-level break-even price",
        "paragraphs": [
          "The combined percentage deductions are 8 percent. For each dollar of pre-tax revenue, $0.92 remains before the $12.70 of fixed-per-order costs. An order-level break-even price therefore solves the equation 0.92 × price = 12.70. Divide $12.70 by 0.92 to obtain approximately $13.80435. The tool rounds the minimum upward to $13.81. At exactly $13.81, the simplified unrounded contribution is just above zero. This price excludes periodic overhead such as a monthly store subscription, business insurance, staff time, or taxes unless those costs were explicitly allocated to the order. Calling it the store's complete profitability threshold would be misleading.",
          "For the fictional target contribution margin of 20 percent, the price equation is different. Revenue must cover the 8 percent modeled deductions plus the desired 20 percent contribution, leaving 72 percent of price for the other $12.70 costs. Dividing $12.70 by 0.72 gives about $17.63889, so the rounded-up modeled minimum is $17.64. This target is not a recommendation; it is an algebraic scenario. Margin is contribution divided by revenue. It is not the same as markup, which expresses an increase relative to a selected cost base. Label each metric so that someone reading the worksheet knows its denominator.",
          "A useful limit check changes the percentage fee to 95 percent and loss allowance to 5 percent while retaining positive fixed-per-order costs. The two percentage assumptions absorb all revenue. There is then no finite positive price that covers the $12.70 under this model, so the calculator shows a break-even price as not attainable. Similarly, a requested margin combined with percentage deductions can make the target impossible while order break-even remains possible. Real fees are usually more complex than a single pair of rates; this extreme is a mathematical check, not a plausible quote."
        ]
      },
      {
        "heading": "Stress-test shipping and customer acquisition separately",
        "paragraphs": [
          "Suppose actual supplier fulfillment is quoted at $7.20 instead of the assumed $4.80. That is $2.40 more per completed order. Keeping everything else constant, the new fixed-per-order total is $15.10. At the $19 selling price, the modeled contribution drops from $4.78 to $2.38, or around 12.53 percent of revenue. Break-even moves to about $16.41304, which rounds upward to $16.42. The 20 percent target rises to about $20.97222, rounded up to $20.98. These differences quantify the effect of the changed shipping assumption without implying anyone will purchase at the higher target price.",
          "Now suppose the original shipping remains $4.80 but advertising cost per completed order increases by $1.80 from $2.20 to $4.00. Fixed-per-order costs rise to $14.50, and contribution at $19 becomes $2.98. Run a separate combined stress case with both higher shipping and higher advertising: costs before percentage deductions become $16.90, and contribution falls to $0.58. The order is still barely positive under the included assumptions, but that says very little about net business performance. A spreadsheet that shows all three scenarios side by side helps identify which inputs drive the change instead of merely blaming a product price.",
          "Estimate advertising cost carefully. Suppose a separate fictional campaign spent $66 and produced 30 completed first orders, with no other relevant uses of the shared budget. $66 divided by 30 is $2.20 per completed order. Counting clicks or abandoned carts as completed orders would understate acquisition cost. If the same expense yields 15 orders, the modeled acquisition cost becomes $4.40. Track a consistent measurement window and attribution assumptions, since ad activity may not map neatly to individual orders. These invented figures illustrate calculation, not expected campaign performance. Use actual records, not generated claims about likely sales."
        ]
      },
      {
        "heading": "Work out how many orders cover periodic overhead",
        "paragraphs": [
          "The SBA's break-even method separates fixed period costs from the contribution earned on each sale. Suppose the invented store also incurs $95.60 per month in fixed overhead beyond the costs already included in the order model. At $4.78 contribution per completed order, $95.60 divided by $4.78 equals exactly 20 orders under the baseline assumptions. At 25 orders, the simplified monthly contribution is 25 × $4.78 = $119.50; subtract $95.60 to leave $23.90 before any omitted costs and taxes. At 15 orders, the monthly contribution is $71.70, leaving a $23.90 shortfall. That is a modeled break-even calculation, not a forecast of actual sales.",
          "The combined stress case is much more demanding: $95.60 divided by $0.58 is about 164.83, so at least 165 whole completed orders would be needed under those identical assumptions. By contrast, if contribution is zero or negative, adding sales cannot cover positive fixed overhead in this simplified linear model. Avoid counting the same fixed overhead twice by allocating it per order and then subtracting its full monthly total again. A monthly model needs one consistent allocation policy. Also consider when cash is received versus when suppliers or payment providers must be paid; positive modeled contribution does not mean cash is available at every point in time."
        ]
      },
      {
        "heading": "Reconcile the hypothetical allowance with actual records",
        "paragraphs": [
          "The 5 percent loss allowance in the example represents $0.95 per $19 order. It is a planning buffer, not a measured refund expense and not a prediction of how frequently issues occur. Actual refunds, damaged stock, disputes, failed deliveries and fee reversals can behave differently depending on the contracts and applicable rules. When reviewing actual performance, keep allowance assumptions separate from recorded outcomes. For example, if ten invented orders earn a total of $190 before fees, the allowance modeled is $9.50. If a real ledger later shows a different loss amount, reconcile the cause rather than insisting that the actual value must equal the original allowance.",
          "Create a one-order record including revenue excluding tax for this model, product cost, shipping and packaging, advertising allocation, fixed fee, fee base and rate, loss allowance, contribution and any exclusions. A second monthly record should contain periodic overhead, actual completed orders and the measured or modeled contribution method used. Keep actual settlement reports intact. Do not upload customer addresses, card information or order access links into an informal spreadsheet or AI service. Non-sensitive totals can illustrate the arithmetic; obtain qualified accounting or tax review where required. The core of the workflow is consistent assumptions and reconciled records, not an artificially attractive margin."
        ]
      },
      {
        "heading": "Use the order worksheet before making any pricing decision",
        "paragraphs": [
          "Review the scope of each supplier quote, shipping region, packaging cost, payment fee base, advertising attribution, refunds, separately collected shipping revenue, periodic overhead and other omitted costs. Record the date of the information, because negotiated fees and fulfillment terms can change. The fictional calculator result should match $4.78 contribution at $19, calculated break-even of $13.81, 20 percent margin price of $17.64 and 20 orders to cover $95.60 in additional monthly costs. The stressed $7.20 shipping case should change the order break-even to $16.42 and target price to $20.98. These checks make the model transparent and reproducible.",
          "A final note should say whether the worksheet uses hypothetical inputs or confirmed records and whether taxes, labor, product compliance expenses and financing are excluded. A modeled break-even price alone does not determine market demand, customer satisfaction, regulatory compliance, supplier reliability or whether a business is worth operating. Use the calculation to find missing inputs and understand sensitivities. For real pricing, verify actual commercial terms and seek appropriate professional guidance where needed. A tool is most useful when its assumptions remain visible after the result is copied into another document."
        ]
      }
    ]
  },
  {
    "slug": "estimate-property-renovation-cost-ranges",
    "category": "Everyday calculations",
    "title": "Estimate property renovation cost ranges without overpromising",
    "description": "Build a fictional itemized repair worksheet, compare low and high estimates and reconcile scope gaps before relying on a renovation budget.",
    "tools": [
      [
        "renovation-budget-planner",
        "Renovation Budget Planner"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ],
      [
        "percentage-calculator",
        "Percentage Calculator"
      ]
    ],
    "sources": [
      [
        "FTC: How to avoid a home improvement scam",
        "https://consumer.ftc.gov/articles/how-avoid-home-improvement-scam"
      ]
    ],
    "intro": "A renovation estimate should identify what work is included, what remains unknown, and which price assumptions are supported by a quote. A single total is difficult to audit when contractors price different scopes or unexpected conditions change the work. This guide uses a fictional cosmetic project to demonstrate HABARI's Renovation Budget Planner. It does not offer local construction prices, property valuation, inspection findings, investment advice, engineering guidance or a recommendation to buy a property. Actual work requires appropriate inspections, licensed professionals when required, written quotations and local requirements. The numbers below are deliberately invented to show the worksheet arithmetic.",
    "sections": [
      {
        "heading": "Start by defining the scope of the mock project",
        "paragraphs": [
          "Imagine a vacant fictional small workspace that needs three separately described cosmetic improvements: repaint the existing interior finish, replace removable floor covering, and replace cabinet handles and other simple fittings. Assume that a qualified professional will determine the actual condition and feasibility of each task before any work begins. The exercise does not assume that electrical, plumbing, structural, environmental or hidden conditions are safe or resolved. For the mock worksheet, give each item a low and high estimate rather than one price: interior painting $900 to $1,300; flooring $1,400 to $2,100; handles and fittings $250 to $450. None of these values is a local market quote.",
          "In the Renovation Budget Planner, replace the starting example rows with those three descriptions and pairs of amounts. The low subtotal is $900 + $1,400 + $250 = $2,550. The high subtotal is $1,300 + $2,100 + $450 = $3,850. Do not enter only $2,550 as though the high estimates disappeared, and do not average the two subtotals before preserving the range. Each row's high amount must be at least its low amount. Record the date and basis for each real estimate in a separate note, because a low scenario based on one scope and a high scenario based on another might not be a meaningful comparison.",
          "For a real project, distinguish estimated material, labor, disposal, equipment, and other expenses where applicable, while recording which costs are already included in a contractor's total. A material-only price cannot be compared directly with a price that includes installation and removal. The useful scope record states which area is covered, what type of finish or material is contemplated, whether preparation and cleanup are included, and what exclusions or assumptions have been written down. If you have not received a qualified assessment, use a label such as “not yet quoted” rather than treating an absent estimate as zero."
        ]
      },
      {
        "heading": "Apply the same stated allowance to both endpoints",
        "paragraphs": [
          "In this fictional exercise the contingency input is 15 percent. The tool applies the selected percentage separately to the low subtotal and the high subtotal. The low allowance is $2,550 × 0.15 = $382.50, resulting in a low modeled budget of $2,932.50. The high allowance is $3,850 × 0.15 = $577.50, making a high modeled budget of $4,427.50. The resulting range spans $1,495.00. This is not a statistically measured confidence interval or prediction of the eventual cost. The contingency percentage is an assumption chosen for the example, not a recommended rule for actual projects.",
          "Try a second hypothetical contingency, ten percent, without changing any item. Low becomes $2,805.00 and high becomes $4,235.00. Raising the rate from ten to fifteen percent changes the low total by $127.50 and the high by $192.50. Those differences can be calculated without obtaining new contractor quotes, since only the stated allowance changed. Keep each test labeled so the reader knows it is a scenario and does not mistake it for an updated price from a contractor. An allowance cannot make a missing scope item automatically safe or included; it simply expands the specified monetary estimate.",
          "The high-minus-low difference before the allowance is $1,300. Painting accounts for $400 of that difference, flooring for $700 and handles for $200. Thus flooring contributes the largest numerical uncertainty in the listed scope, about 53.85 percent of the subtotal range. That is a way to prioritize clarification, not proof of which issue will cost the most or be most hazardous. If a professional inspection identifies an important safety or compliance issue, address it through appropriate channels regardless of which line has the largest numerical spread. The worksheet is a cost organization tool only."
        ]
      },
      {
        "heading": "Check for omitted work before comparing quotations",
        "paragraphs": [
          "Suppose the fictional flooring estimate explicitly excludes old covering removal and disposal. A separately quoted invented range is $180 to $260. Add a fourth row instead of replacing the original flooring cost. The updated low subtotal becomes $2,730 and high becomes $4,110. At the same fifteen percent allowance, corresponding totals become $3,139.50 and $4,726.50. The difference compared with the former modeled budget is $207.00 on the low side and $299.00 on the high side, because the allowance also applies to the added work. Document why the new row exists; otherwise, a second reviewer might count it again.",
          "Now imagine two mock quotes for painting. Quote P is $900 and excludes surface repairs, whereas quote Q is $1,200 and includes specified preparation. If a separate fictional preparation service costs $250, a simplified like-for-like comparison is $1,150 for P plus preparation versus $1,200 for Q, provided every other scope item really is comparable. If the repair requirements are not the same, the difference between those totals is not enough to decide which quote is suitable. Ask for written clarification instead of inventing the omitted service cost. For an actual project, understand whether changes, permits, warranties, cleanup and schedule are included.",
          "The U.S. Federal Trade Commission recommends obtaining multiple written estimates, checking contractor credentials and insurance as applicable, and making sure the written estimate describes the work and materials, timing and price. That is an important safeguard for real renovations. A browser calculator cannot establish that a contractor is qualified and cannot verify that a work proposal complies with local rules. Do not rely on a photo or automatically generated estimate to diagnose a building. If a potential hazard or structural issue arises, have it assessed by an appropriate qualified professional before deciding how it affects scope."
        ]
      },
      {
        "heading": "Make uncertainty visible with a separate issue log",
        "paragraphs": [
          "Create a note with a row for every assumption: item description, source of cost, estimate date, low amount, high amount, inclusions, exclusions, unresolved condition and who will clarify it. For the mock flooring row, the unresolved condition might be whether a measured floor area and removal method are confirmed. For the painting row, write whether preparation is included. This separates known scope from pricing guesses. If an estimate is a placeholder for a future quote, use that explicit status rather than representing it as a contractor's commitment. The high amount is not a cap on future expenses unless your actual agreement establishes a relevant limit.",
          "A second fictional example illustrates the danger of forcing unknowns into the calculator: an area has damp markings, and the cause is unknown. It would be inappropriate to insert a fabricated low/high number and call the issue solved. Keep it in a separate “requires qualified assessment” log until a competent professional provides findings and an appropriate scope. The worksheet may then be incomplete, which is more honest than displaying a total that implicitly assumes the unknown condition costs nothing. Avoid instructions for do-it-yourself hazardous repairs. A budget should preserve uncertainty rather than provide a false sense of certainty."
        ]
      },
      {
        "heading": "Reconcile changes against a frozen baseline",
        "paragraphs": [
          "Suppose after review the mock handles and fittings quote becomes a single $320 estimate. If the rest of the original three rows are unchanged, set both endpoints for that line to $320. Low subtotal rises from $2,550 to $2,620 and high subtotal falls from $3,850 to $3,720. At fifteen percent, updated totals are $3,013 and $4,278. Their difference is $1,265, narrower than the initial $1,495, because one interval has been replaced by a specific assumed amount. A narrower modeled range does not necessarily imply lower actual risk; it means the inputs used now have less spread.",
          "Save the original synthetic worksheet and a revised worksheet with a change log. Record the item changed, old figures, new figures, source date and whether the change was a scope addition, scope reduction or updated estimate. Inspect the arithmetic for double-counting. If a quote includes both removal and installation, do not add another removal estimate unless it covers genuinely additional work. A line that disappears during a revision should have a reason. If a decision depends on an actual contractor's quote, check its validity date and the signed agreement rather than relying on a cached note."
        ]
      },
      {
        "heading": "Know what this calculation does not establish",
        "paragraphs": [
          "The example models a limited set of repair costs only. It does not estimate after-repair property value, rent, taxes, financing, closing costs, insurance, permitting costs, holding expenses or whether an investment is profitable. It also does not determine whether work is legal, safe, complete or insured. If assembling a broader financial model, keep the renovation scope distinct from other costs and avoid inventing an expected resale price based on the repair budget. A purchase decision may require professional appraisal, inspection, financial and legal advice. No numerical output from this worksheet substitutes for those steps.",
          "Before using the calculator result, check that the same measurement and scope apply to each range, costs are current and identified, missing items are named, high values are at least the low values, contingency assumptions are explicit, and quotes have not been confused with fictional estimates. The original exercise should reconcile to subtotal $2,550–$3,850 and fifteen-percent totals $2,932.50–$4,427.50. The fourth-row scope exercise should reconcile to $3,139.50–$4,726.50. These anchors let a reader independently reproduce the arithmetic. The proper outcome is a clearer list of questions and costs, not a guarantee that a renovation can be completed for the displayed amount."
        ]
      }
    ]
  },
  {
    "slug": "compare-creative-ai-workflows-on-limited-hardware",
    "category": "Digital files & visuals",
    "title": "Compare creative AI workflows on limited hardware",
    "description": "Use a fixed fictional poster brief and a repeatable device worksheet to compare online design and AI-assisted visual workflows without invented speed or hardware benchmarks.",
    "tools": [
      [
        "canva",
        "Canva"
      ],
      [
        "adobe-firefly",
        "Adobe Firefly"
      ],
      [
        "image-compressor",
        "Image Compressor & Resizer"
      ],
      [
        "word-counter",
        "Word Counter"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ],
    "sources": [
      [
        "Canva: Technical requirements",
        "https://www.canva.com/en_gb/help/technical-requirements/"
      ],
      [
        "Adobe Firefly: Technical requirements",
        "https://helpx.adobe.com/firefly/web/get-started/learn-the-basics/technical-requirements.html"
      ],
      [
        "Adobe Firefly: Generate images from text descriptions",
        "https://helpx.adobe.com/firefly/web/work-with-images/generate-images/generate-images-from-text-descriptions.html"
      ]
    ],
    "intro": "If your phone or computer has limited storage, it may be more practical to test a small browser-based creative task than to install a large application or begin with a long generated video. However, using a website does not eliminate memory, network, export, account or local file requirements. This guide defines an original fictional poster brief, compares a design-first workflow with an AI-image-first workflow, and shows how to record actual observations yourself. No benchmark has been performed on Canva or Adobe Firefly for this article, and no specific device is guaranteed to run either workflow. The aim is a fair, repeatable comparison that preserves your drafts and identifies the actual bottleneck.",
    "sections": [
      {
        "heading": "Start from a brief small enough to test",
        "paragraphs": [
          "The test deliverable is one fictional square poster for a community book swap. Use a 1,080 by 1,080 pixel canvas if the chosen tool supports that dimension. Required words are “Books for Everyone”, “Saturday • 10 AM–Noon”, “Bring one book to swap”, and “Community reading room”. The target graphic shows three stacked books and a simple open space for readable text. These are invented event details, not an actual public announcement or an invitation. Use them solely as a miniature creative brief. You can complete the test without real photos, faces, unpublished logos, contact details or other information that you are not authorized to upload.",
          "Create a folder for the small exercise containing the text brief, a worksheet and eventual exports. Save the wording in HABARI's Online Notepad or a local text file. The visual brief is fixed across both workflows: square composition, three identifiable books, no invented contact information, all four exact phrases, and a readable separation between title and event details. Add an optional test target of a final file size under 500 KB for a fictional delivery channel. This is a deliberately selected exercise constraint, not a universal platform requirement. The poster may need a larger file if readability or printing demands it. Keep the full-quality original when testing compression.",
          "Use HABARI's Word Counter or a manual comparison to check the words, but do not depend on a word count alone. A poster can have the same number of words and still replace Saturday with Sunday. The project needs a text checklist with the exact phrases, a visual checklist and an export check. They are the same for both methods. Avoid changing the brief midway through the first test simply because a generation produces another interesting image. If you want to explore a new design, save it as a separate variant. Otherwise, a performance or quality comparison mixes workflow differences with changes in the task itself."
        ]
      },
      {
        "heading": "Check actual requirements before starting each workflow",
        "paragraphs": [
          "Canva's official technical-requirements page describes supported browsers, the need for JavaScript and a stable internet connection. Adobe Firefly's official technical-requirements page also lists supported operating systems, browser versions, memory and supported image formats; some image features have different desktop and mobile availability. Check both current pages on the day you run the test. Browser-based does not mean all old devices, operating systems or mobile browsers will support every feature. A product's minimum requirements are not a performance benchmark, and meeting them does not prove a complex project will work without interruptions.",
          "On your own device, record whether you are using a phone, tablet or laptop, the operating system and browser version, approximate available local storage if you can check it safely, the network type, and whether the chosen account or plan exposes the desired features. Do not record any account password or access key. If the device's browser is unsupported, do not attempt dubious unofficial downloads or disable protections simply to force the test to proceed. If the internet connection repeatedly fails, treat that as part of your observed workflow constraint. A paused project is a better outcome than a lost file or unauthorized subscription purchase.",
          "Look for the difference between an editor that runs in a browser tab and an export that creates a file on your device. An image may need to be downloaded, temporarily decoded, and then uploaded to another editor. Storage constraints can appear even when no desktop installation is necessary. Browser tabs still consume memory, and a large project with many images may be less responsive than a single poster. Close unrelated unused tabs if they are not needed and save your own work before doing so. This guide does not assert how much memory the providers actually use or how quickly they will respond on any particular device."
        ]
      },
      {
        "heading": "Workflow A: design-first using a compact layout",
        "paragraphs": [
          "Start with a blank square canvas in Canva, or an equivalent simple layout in the available editor, after verifying account access and the supported dimension. Add the headline, time, bring-one-book instruction and fictional location as editable text elements. Use a simple shape arrangement or an authorized visual for the stack of books. Place the title and event details with enough space that the poster remains readable when displayed at a small size. Do not use a generated image to supply the exact words; ordinary text layers allow individual corrections. This route can be completed without requesting a separately generated background image if a simple graphic meets the brief.",
          "Record the minutes and actions you actually spend from opening the editor until the first complete preview, excluding unrelated interruptions or listing them separately. An editing pause, login issue or failed export is useful information. Do not compare only the time to click a button. If the interface offers export, choose a supported output format and save a clearly named full-quality file. Open the exported image independently, rather than relying only on the editor view, and check all four required phrases. If a selected template introduced extra promotional wording or a made-up location, remove the material before considering the design complete.",
          "Fill a test row with workflow A, date, account-access status, preview created or not, number of text corrections, export attempted or not, actual output size, any failure and whether the content checklist passed. There is no prescribed completion time. The key result is whether the small controlled deliverable can be edited and exported on your device with reasonable effort. If the editor is unavailable, mark the test as blocked and preserve the brief. A tool's features may be useful on another supported device, but do not pretend this device completed a blocked workflow."
        ]
      },
      {
        "heading": "Workflow B: generate the visual before assembling the poster",
        "paragraphs": [
          "If Adobe Firefly's documented image-generation feature is available to your account and device, start with a text description of the image alone. An original test prompt is: “Square editorial illustration of three distinct stacked books on a pale warm background, books grouped on the lower right, generous plain space above and to the left for later text layout, no lettering, no logos, no recognizable people.” This is a fictional graphic brief and not an imitation of a particular artist or copyrighted design. Use the available aspect controls if appropriate. Download only an image that you are authorized to use, and verify any intended-use terms for your actual project.",
          "Inspect the visual before proceeding. It should have three identifiable books and sufficient blank space. If the result contains accidental lettering or additional graphic elements that conflict with the brief, record the problem and decide whether to use a revised prompt or reject the image. Do not treat a particular generated result as guaranteed. Open the permitted selected image in an editor and add the four exact text phrases as real text layers. The additional download/import step may be beneficial or burdensome depending on the device and network. Keep the same layout dimensions and output checklist as workflow A, rather than changing to a larger image simply because it is available.",
          "Record the elapsed time, number of generation attempts, number of imported assets, preview and export status, final size and content checklist result. If you cannot finish within your available storage, time or permitted usage limits, record the stage where you stopped. Do not create repeated huge jobs just to force a comparison, and do not purchase credits for the exercise without authorization. The alternative workflow is meant to isolate what a generated visual adds to a simple design task, not demonstrate that one service is universally better. A different brief may favor a different workflow."
        ]
      },
      {
        "heading": "Compare exported file sizes without claiming invented benchmarks",
        "paragraphs": [
          "Here is a separate synthetic file-size worksheet for arithmetic practice. Imagine an original image of exactly 1,500 KB and an exported version of 480 KB using the same decimal KB convention. The difference is 1,020 KB; 1,020 divided by 1,500 times one hundred equals 68 percent reduction. These numbers were constructed solely for the calculation and were not obtained from Canva, Adobe Firefly or a specific real file. If another hypothetical export measures 520 KB, it misses the mock 500 KB target by 20 KB even if it looks acceptable. The target is only one criterion; a smaller file with blurred event details may be less useful.",
          "For a real export, measure the actual size and dimensions and use consistent units. File managers may report KB or KiB differently; where possible compare byte counts. HABARI's Image Compressor and Resizer can help create a smaller copy from an authorized image, but preserve the original first. Resize or adjust quality in a separate test copy, then view the actual output at an ordinary phone display size. Zoom in afterward to make sure the text remains clean and no important edge or transparency has changed. If needed, keep a larger readable file rather than pretending that meeting the target is more important than conveying the information.",
          "A storage worksheet can include the number of intermediate images, combined byte count, final file size and space available before and after the task. For another invented example, two intermediate files are 800 KB and 1,200 KB and one final file is 480 KB. Together they account for 2,480 KB of saved example assets. The browser's cache and working memory are not included. Do not describe the sum as the total resources the workflow consumed. A fair comparison uses observed file sizes, not estimated resource usage disguised as a measurement. Delete only your own unnecessary test copies after confirming that the required final and original files are preserved."
        ]
      },
      {
        "heading": "Decide using a transparent test record",
        "paragraphs": [
          "Make a two-column comparison with one row each for feature access, preview success, recorded time, design corrections, generated visual corrections, export success, size and four-text-phrase accuracy. Keep device and network conditions visible. If an interruption occurred in one run but not the other, note it rather than reporting a definitive speed ranking. You can repeat the exercise once under similar conditions and compare the actual recorded values, but no small test guarantees future performance with a different file, model, service plan or network. An unanswered or blocked row is an honest result, not a failure that must be hidden.",
          "The completed poster must contain the four stated phrases, clearly communicate its invented timing and instruction, use only authorized visual material, and remain readable in an exported copy. The independent file-size exercise should return a 68 percent reduction from 1,500 to 480 KB and the example asset total of 2,480 KB. Neither numerical exercise constitutes a provider benchmark. Use the provider's current system requirements, preserve editable drafts and test a small workload before investing time or money in a more complicated project. A simple design-first approach can be preferable when exact text and minimal transfers matter, while generation-first may add visual options if your environment and usage rights support it."
        ]
      }
    ]
  }
];
