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
  }
];
