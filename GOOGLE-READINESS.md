# HABARI — Google Search and AdSense readiness

Google previously rejected HABARI for low-value content. No code, SEO check, publication date, number of words, or traffic goal can guarantee approval.

## December 16 update

- The production build renders the real React page content for every published route, including the home, contact, policy, movie guide and individual AI and utility guide pages. The initial HTML contains visible content rather than only metadata and a JavaScript application shell. The client application still provides the interactive tools. Browser-dependent tools are intentionally not executed at build time; otherwise password/UUID generators and clocks could publish incorrect or sensitive-looking static outputs.
- Tool search and the HABARI utility directory now distinguish built-in tools from third-party AI services. Provider guides remain available in their own directories, without implying they are apps built by HABARI.
- Seller Profit Calculator is an original browser-based order contribution model with a worked example, a shipping stress test, explicit fee and allowance assumptions, limitations, and automated formula tests.
- Contact now provides support@habari.uk directly. The form is available only when its public Web3Forms configuration is present. Privacy language includes email contact.
- Free Movies remains a guide linking directly to providers. It does not host films. Rights and regional availability of individual third-party titles are not guaranteed by HABARI.
- Generated route checks verify titles, canonicals, sitemap and social images, visible page content, one main landmark and H1 per route, known internal links, contact and 404 handling. They do not verify the current claims or availability of every external provider.

## Additional local utilities

The site includes an invoice worksheet, QR generator, image resize/compression, PDF page operations, expense worksheet, salary/overtime model, AI prompt builder, AI token cost estimate, AI text masking, unit conversion and CSV-to-JSON conversion. These tools process inputs locally; the AI workflow utilities do not call an AI model. PDF merging/extraction is not secure redaction; image compression is not guaranteed to reduce bytes; wage and billing models use user-supplied assumptions. Retain original files and check outputs. Each tool has original instructions and worked examples.

## Verify production before requesting another AdSense review

1. Confirm the GitHub checks and Cloudflare production deployment succeeded. Open the homepage, seller profit calculator, contact page, Free Movies, a calculator, a password generator and a third-party guide on mobile and desktop.
2. Confirm that the deployed pages have their own visible initial HTML (View Page Source), including the correct canonical and page-specific H1. Request indexing through Search Console when appropriate and monitor indexing.
3. Send a test to support@habari.uk from an independent address; if the optional form is configured, test form delivery independently.
4. Review third-party AI guides against current official sources. Add genuinely useful examples, record meaningful corrections and consolidate overlapping guides where appropriate. Do not claim personal testing or first-hand experience that has not happened.
5. Check official streaming links and regional/access limitations periodically; for archive uploads, check individual rights statements. Only link to lawful sources.
6. Keep the real operator/contact details and policy disclosures accurate. Verify the publisher ID, AdSense account status and consent management requirements. AdSense ads remain disabled until site approval and applicable consent requirements are verified.
7. Focus on useful features, real visitor feedback and natural engagement, not artificial traffic or arbitrary page counts. Request another review after the production fixes and editorial review are complete.

Official Google reference: https://support.google.com/adsense/answer/81904

## Local checks

Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm run build`. The build includes seller pricing unit tests and page/content/link verification.

## Limits

A successful build is not a policy determination. It does not establish whether Google accepts the site's overall content quality, traffic or commercial value. The site continues to require genuine maintenance and an independent editorial review of external-provider guides.

A further expansion includes image-to-PDF, on-device speech playback, subtitle-to-text conversion, date/weekday counts, UTM campaign links, text line cleanup, JSON-to-CSV and a JSONL syntax/basic chat-structure checker. These are original browser utilities, not hosted AI generation; speech is available only when the browser exposes a local voice. Each added route includes task-specific examples, instructions and FAQs.

## Source-backed guide review (December 16)

Nine selected provider guides (ChatGPT, Claude, Google Gemini, Perplexity, NotebookLM, Canva, Adobe Firefly, GitHub Copilot and DeepL Write) now link to specific official help articles supporting the documented workflow. Each contains a distinct original practice task, expected behavior and a self-scoring checklist. Guide prompts and exercises can be copied; the site does not send them to a provider. The documentation review is not hands-on testing. Other provider guides still require ongoing editorial review.

A second review batch adds ten documented workflows for Cursor, Replit, Bolt, Zapier, n8n, Ollama, Runway, CapCut, Descript and ElevenLabs. The AI directory has a combined documentation/exercise filter with 19 eligible guides. The label distinguishes these editorially checked sources from unreviewed guides without claiming a provider benchmark or feature test.

## Deployment reliability

A production smoke test exposed an intermittent stale dynamic-import error immediately after an update. The page error boundary now allows one guarded automatic reload for recognized chunk-loading errors within a two-minute window per tab; offline, ordinary runtime errors, unavailable storage, and speculative link prefetches do not initiate a reload. HTML is sent with no-store; successful versioned assets retain native caching. Missing bundle requests receive a non-cacheable plain-text error rather than HTML. Automated tests exercise these behaviors with mocked assets and storage, but a real mid-deployment race cannot be guaranteed to disappear.

## Third guide review batch (December 16)

Eight additional provider guides—Grammarly, Notion AI, LM Studio, Midjourney, Make, Figma AI, Hugging Face and Semantic Scholar—include specific official documentation, original evaluation exercises and expected results. The AI directory's documentation-and-exercise filter now covers 27 of 100 guides. These editorial checks are not hands-on provider tests. Prioritize substantive improvements and visitor feedback over adding more pages; remaining guides still require review. Google's guidance on original content and clear navigation is at https://support.google.com/adsense/answer/7299563.

## Four free practice and planning utilities

Focus & Break Timer, Flashcard Study Tool, Typing Speed & Accuracy Test and Daily Task Planner are browser-based tools with original examples and no AI API, account, or external processing. Deck and planner saving is explicit, local-only, and removable; no automatic cross-device sync. Timer and practice progress reset on page exit. The utilities are intended to support real work and learning, not artificial time-on-site. Monitor anonymized aggregate engagement before claiming traffic or retention improvements. The four routes are in the sitemap and homepage/directory. Automated tests cover calculation, card parsing and repeat-queue behavior, score metrics, and planner validation.

## Five everyday utilities

Résumé Builder, Weekly Habit Tracker, Grocery List Maker, Bill Splitter & Tip Calculator and Math Practice Quiz run in the browser without external processing or API keys. The résumé template is manual and exports text or opens a browser print view. Explicitly saved shopping lists and habit weeks are local-only and removable; one week at a time. The bill splitter distributes rounding cents exactly; math practice generates whole-number questions with feedback. Each tool has a specific worked exercise, instructions, limitations, FAQs and sitemap metadata. No claim of AdSense approval or improved retention is made.

## Four property budgeting tools

Wholesale Deal Calculator, House Flip Profit Calculator, Rental Cash Flow Calculator and Renovation Budget Planner run in the browser. No city-specific market data or pricing claims, external API, account, or automatic saving. The wholesale model uses an adjustable investor purchase-rule heuristic, explicitly separates conditional spread from net fees, and disclaims guaranteed profits. The other models use user assumptions about costs, rentals and repair ranges; all examples are hypothetical. Original instructions, exercises, limitations, FAQs and route metadata are provided. Source references for the rule and housing expense concepts are Rocket Mortgage (https://www.rocketmortgage.com/learn/what-is-70-rule-in-house-flipping) and the CFPB. These tools are arithmetic planning aids, not financial, legal, appraisal or tax advice.

## Five household budgeting calculators

Mortgage Calculator, Savings Goal Calculator, Debt Payoff Calculator, Fuel Cost Calculator and Car Payment Calculator use user-entered scenarios, transparent assumptions and no external API, account or paid service. The two loan calculators model fixed interest rates, not fee-inclusive APR or lender quotes. Debt payoff compares one balance with fixed monthly payments; savings uses an optional nominal interest assumption, not an investment forecast. Fuel price and efficiency are entered by users. Original examples, FAQs, limitations, directory links, metadata and validation tests are included. Loan explanations link to the CFPB. No financial products are recommended and no qualification, current price or AdSense approval claims are made.

## Ten additional browser-based document, study and creative tools

PDF to Image Converter uses bundled PDF.js 6.5.438 with self-hosted fonts, CMaps, ICC and WASM assets; Word to PDF Converter uses Mammoth 1.13.1 to extract DOCX plain text and browser print-to-PDF (not layout reconstruction). Photo Collage Maker and Signature Maker create local PNGs via canvas. GPA Calculator, English Vocabulary Quiz, Sudoku and Memory Game provide original educational/game content and logic; the Sudoku generator checks uniqueness. Online Notepad supports one explicit same-browser save with removal and text download. Calendar Generator renders Gregorian months and print views. All fifteen tools in this update use no external API or account; original examples, tool-specific limitations, FAQs and metadata are included. No claim of engagement or AdSense approval is made.

## December 17 quality and QR update

- HABARI's directory contains 68 built-in browser utilities and 100 third-party AI guides. No new thin pages were added. Five existing guides (Microsoft Copilot, QuillBot, LanguageTool, VEED and Photoroom) now contain specific official documentation, an original task and a self-check exercise. The reviewed subset is 32 guides, not 100; remaining guides need continuing editorial review. This was documentation review, not provider-account testing.
- QR codes support website, text, guest Wi-Fi, WhatsApp and vCard payloads, with a fixed black-and-white pattern (no file upload). An optional company or personal name, with its own color picker, is centered within the square exported PNG. Only the name can be colored. The name does not change its encoded data. A module-aligned patch avoids functional QR patterns, high error correction is required, and a local jsQR scan must recover the original payload before the download is enabled. Shorten a long name or choose a larger PNG when the label cannot fit. QR images remain square, up to 1024 pixels. Use only authorized information and scan the finished image before printing.
- Static SEO checks verify unique titles and descriptions, proper sitemap/canonicals, rendered guide content, and a publisher ID consistent across the AdSense verification tag, ads.txt and application config. Missing asset and verification-file requests cannot return the SPA HTML. The manual ad slot is guarded by the same disabled-by-default advertising switch as Auto ads.
- Browser QA in CI loads every built-in utility and main directory/policy page at desktop and mobile widths, checks mobile layout and runs representative interactive checks. It decodes five generated QR types (including the name caption and absence of file upload controls), tests two calculators, verifies notepad save/remove, converts a synthetic PDF into an image and checks mobile menu/search navigation. This is regression coverage, not a guarantee for every input, scanner, device or third-party service.
- The site already has an AdSense ownership meta tag and ads.txt; Google documents alternate verification methods at https://support.google.com/adsense/answer/12169212. Keep ad serving off until the account/site is approved and applicable consent management is configured (https://support.google.com/adsense/answer/13554116). Do not submit another site review until production smoke checks and editorial review are complete. Google explicitly expects distinct useful content and good navigation (https://support.google.com/adsense/answer/7299563) and determines site eligibility independently.

- The browser layout check identified page-wide overflow on the habit tracker. The table now has a bounded, keyboard-focusable horizontal scrolling region, with a mobile instruction. The Free Movies guide retains all services and points YouTube to its official movies catalog, with a reminder to distinguish free and paid content and to verify archive rights.

## December 17 study and site design refresh

- English Vocabulary Quiz includes 120 original, built-in questions across Everyday (20), Advanced (50) and Expert (50), with 10- or 20-question rounds, explanations, scores and missed-question review. It defaults to Advanced. Question order and options are shuffled; no account or API is required.
- Flashcard Study has a visual question/answer card builder, bulk-paste editor, original 12-card vocabulary sample, optional shuffle, tap-to-reveal cards and self-rated review. The existing local deck storage key and format remain compatible. Progress remains session-only.
- The site uses refreshed shared page headers, navigation, footer, category-specific tool heroes, workspace surfaces, controls, guide templates and cards; the home page and directory expose study and other useful tools. The layout changes are shared throughout the site, not individually redesigned internals for every utility. Existing routes, Free Movies, policy content and advertising safeguards are preserved.
- Browser regression coverage opens all sitemap routes at desktop and mobile widths and includes vocabulary and flashcard interactions alongside the previous utilities. Google still determines indexing and AdSense eligibility; the redesigned site is not a claim of approval.

## December 17 connected workflows and performance

- All 68 utilities are assigned to one of 11 task-based collections, with direct links to neighboring utilities and independent AI guides. All 100 AI guides link to similar guides and relevant free HABARI tools. Collection URLs work as shareable filters; homepage and directory expose all collections. Existing tool logic and routes remain intact.
- The common application entry no longer imports the full tool catalog for unrelated routes. Build-time route-specific module preloads and intent-based interactive-module prefetch reduce serial downloads. Creative listing data loads only when requested in the unified directory. Mobile blur effects are reduced and navigation jumps instantly to the new page.
- Static HTML checks validate every same-site anchor, known fragments, task filters, reachability of all 178 indexed routes, incoming utility links and an initial compressed JavaScript budget. Browser smoke tests additionally validate rendered links, workflow navigation, history and AI-to-utility navigation. Third-party provider availability can change; approval and real-world network speeds are not guaranteed.

## December 17 functional reliability audit

- Regex tests now run in a cancellable browser worker, with Unicode-safe empty-match advancement, bounded input/results and a timeout that prevents complex patterns from hanging navigation. Invalid patterns remain recoverable. The text diff now aligns matching lines after an insertion/deletion, normalizes CRLF, and enforces explicit size limits.
- Fixed calendar age at month ends and leap-day anniversaries; stabilized loan payment estimates for near-zero rates; added finite-result/range handling; reset stale random/UUID results and prevented fractional UUID counts. Timestamp “Use now” reads the clock on click. JSON rejects unsafe integer/non-finite numbers rather than silently changing them; Base64 reports invalid UTF-8; URL encoding recovers from malformed Unicode.
- Directory filters and tabs are shareable URL state with valid-category recovery, Back/Forward, accurate collection counts and multiword search. Search text stays local and is not inserted in URLs. Mobile menu has bounded scrolling and Escape support; page navigation moves keyboard focus to main content. Clipboard feedback cleans up timers, and contact submissions time out with email fallback preserved.
- Expanded pure and browser tests cover the fixed cases, worker timeout/recovery, directory history and mobile menu behavior. All original tool features, links, pages and approval safeguards remain in place. No paid APIs introduced.


## Free games and additional utilities

Added 14 browser-based experiences: Chess, Crystal Chase, Tic-Tac-Toe, Four in a Row, Sliding Tile Puzzle, Minefield Puzzle, Trail Garden, Reaction Time Game, Random Choice Wheel, Stopwatch, Countdown Timer, Work Hours Calculator, Text Line Sorter and Compound Growth Calculator. All run locally without paid APIs, accounts or wagers. Each has a distinct guide, example, limitations and related-tool navigation. Chess uses an original rules engine and simple two-ply computer opponent; there is no online matchmaking. The tools directory now has 82 utilities and 100 independent AI guides. Google independently evaluates the site for AdSense eligibility.


## Reliability and dependency security follow-up

Updated the locked Vite, cross-spawn, minimatch and semver versions to supported patched releases; npm audit reported zero known vulnerabilities after the update. Added a dependency security audit to CI. Expanded game regression cases for special chess positions, checkmate avoidance, visible collectibles, terminal states, small-phone layouts and timer precision. The compound projection tool now rejects balances above $1 trillion rather than displaying misleading currency amounts. Text helpers accept Windows, Unix and older Mac line endings. All processing remains client-side; no paid services or accounts were introduced.

## December 17 editorial improvement proposal (draft branch)

- Adds a separate practical digital-skills learning library with the first three original source-linked articles and links from their related tools. The 30-topic editorial schedule is in `EDITORIAL-PLAN.md`; unfinished topics are not public pages.
- Keeps all 82 utility routes, 100 AI guides, and Free Movies unchanged in availability. No mass deletion based on word count. Future unpublishing requires a title-level substantive review; directories and utility pages are not articles.
- Corrects QR privacy wording, adds movie-access comparison and explains how examples, cited sources and corrections are distinguished from first-hand testing. No personal credentials or endorsement claims fabricated. Human editorial approval and deployment approval are still required.
- Publisher meta verification and ads.txt remain unchanged. Do not enable advertising or submit AdSense from this branch. Verify certified consent configuration and account status separately before ad activation.
