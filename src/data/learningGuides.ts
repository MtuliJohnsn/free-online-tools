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
  }
];
