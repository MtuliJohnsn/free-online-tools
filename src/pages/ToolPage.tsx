import { ArrowRight, BookOpen, ChevronRight, Compass } from 'lucide-react';
import { Suspense, type CSSProperties } from 'react';
import { EditorialWorksheet } from '@/components/EditorialWorksheet';
import { CATEGORIES, findTool, type ToolDefinition } from '@/data/tools';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { ToolCard } from '@/components/ToolCard';
import { AdSlot } from '@/components/AdSlot';
import { workflowFor, relatedUtilitySlugs, workflowGuidePicks } from '@/data/toolWorkflows';
import { TOOL_GUIDE_DETAILS } from '@/data/toolGuideDetails';
import { LEARNING_GUIDE_INDEX } from '@/data/learningGuideIndex';

interface ToolPageProps {
  tool: ToolDefinition;
}

const CATEGORY_HERO: Record<ToolDefinition['category'], { background: string; icon: string; eyebrow: string }> = {
  calculators: { background: 'from-violet-50 via-white to-fuchsia-50', icon: 'from-violet-500 to-fuchsia-600', eyebrow: 'text-violet-700' },
  text: { background: 'from-pink-50 via-white to-rose-50', icon: 'from-pink-500 to-rose-500', eyebrow: 'text-pink-700' },
  datetime: { background: 'from-sky-50 via-white to-cyan-50', icon: 'from-sky-500 to-cyan-500', eyebrow: 'text-sky-700' },
  productivity: { background: 'from-emerald-50 via-white to-teal-50', icon: 'from-emerald-500 to-teal-500', eyebrow: 'text-emerald-700' },
  developer: { background: 'from-indigo-50 via-white to-blue-50', icon: 'from-indigo-500 to-blue-600', eyebrow: 'text-indigo-700' },
  ai: { background: 'from-violet-50 via-white to-fuchsia-50', icon: 'from-violet-500 to-fuchsia-600', eyebrow: 'text-violet-700' },
};

type ToolGuide = { intro: string; steps: string[]; example: string; note: string };

const TOOL_GUIDES: Record<string, ToolGuide> = {
  'chess': {"intro":"Play classic chess against a lightweight computer opponent or another player on the same device.","steps":["Choose Computer or Two players; White starts.","Select a piece and a highlighted legal destination. Choose a promotion piece when a pawn reaches the last rank.","Play until checkmate, stalemate or an automatic draw. Undo or start over whenever you want."],"example":"From the starting board, select e2 then e4. The white pawn moves two squares and Black gets the turn.","note":"Includes castling, en passant, all four promotions, checkmate, stalemate and common automatic draws. The computer is a small two-ply opponent, not a rated engine. No online play or saved matches."},
  'chase-game': {"intro":"Collect crystals and outmaneuver a chaser in an original turn-based maze-free grid.","steps":["Use the touch arrows or focus the board and press arrow keys to move one tile.","Reach gold crystals to score points; avoid the pink chaser. It moves every second turn.","At five crystals the chaser moves on every turn. Start a new game when caught."],"example":"Start at the top-left and move toward the first crystal in the central area. Plan a route that keeps distance from the chaser.","note":"Moves are turn-based, not timed. There are no purchased power-ups, accounts or online leaderboards."},
  'tic-tac-toe': {"intro":"Play noughts and crosses with a computer opponent or two players on one device.","steps":["Select a computer or two-player opponent. X starts.","Place a mark in an empty square, then let O take a turn.","Build a horizontal, vertical or diagonal line of three. A full board with no winner is a draw."],"example":"In two-player mode, X claims the upper-left, upper-middle and upper-right while O plays elsewhere. X wins.","note":"The computer uses a complete search of the small game tree. No multiplayer network or score storage."},
  'four-in-a-row': {"intro":"Drop amber and blue tokens into a six-by-seven grid and connect four in any direction.","steps":["Choose a computer or two-player match.","Select a column to drop your token into the lowest empty space.","Make four consecutive tokens horizontally, vertically or diagonally before the opponent."],"example":"In two-player mode place four amber tokens in the same column while blue plays elsewhere. Amber wins vertically.","note":"Seven columns and six rows. The computer tries to win or block immediate wins; it is not an expert-level solver."},
  'sliding-puzzle': {"intro":"Arrange a shuffled set of fifteen numbered tiles in a four-by-four grid.","steps":["Start with a solvable shuffled board.","Tap a tile directly next to the empty square to slide it.","Arrange the tiles from 1 to 15 with the empty space at the bottom right."],"example":"If the final row shows 13, 14, blank, 15 and every other tile is correct, tap 15 to solve the puzzle.","note":"Each shuffle is created using legal moves from the solved position. The moves counter tracks only legal slides."},
  'minefield-puzzle': {"intro":"Reveal safe cells, mark hidden hazards and solve an eight-by-eight logic puzzle.","steps":["Reveal a cell. Your first cell and immediate neighbors are safe.","Use the numbers to deduce the locations of nearby mines. Switch to Flag to mark suspected mines.","Reveal all 54 safe cells without touching a mine. Start over with a new randomized field if needed."],"example":"A revealed 1 means exactly one of its adjacent eight cells contains a mine. Use other numbered clues before revealing neighbors.","note":"Ten hidden mines. The board is generated when you first reveal a cell. Some later positions may require a guess."},
  'trail-garden': {"intro":"Steer a growing garden trail to collect golden orbs while avoiding walls and yourself.","steps":["Choose Easy, Medium, Hard or Expert and start a new game. Swipe across the board, use touch buttons, or focus the board for arrow keys or WASD.","Guide the head toward golden orbs. Each orb grows the trail and increases the score.","Avoid walls and the rest of the trail. Pause anytime or start a fresh round."],"example":"From the initial position the first orb is to the right. Keep moving right to collect it, then turn before reaching the boundary.","note":"This original grid game uses a growing-trail mechanic. Gameplay gets faster as you score, and difficulty sets its initial pace. It pauses when the page becomes hidden. Your best score is stored locally for each difficulty."},
  'reaction-test': {"intro":"Wait for the signal, tap as quickly as possible and compare your recent scores.","steps":["Press Start reaction test and wait for the green signal.","Tap only when the panel says Tap now. An early tap cancels the attempt.","Compare last, best and average scores from the last ten valid attempts."],"example":"If you tap 250 milliseconds after the signal, your result will be about 250 ms depending on device latency.","note":"This is a recreational timing game, not a clinical or professional assessment. Display and device latency may affect measurements."},
  'choice-wheel': {"intro":"Spin a colorful wheel to pick a random choice from your own list of options.","steps":["Type two to twenty unique choices, one per line.","Spin the wheel and wait until the selected choice appears.","Copy the result or repeat the spin. Edit the choices whenever the wheel is not spinning."],"example":"Enter Pizza, Tacos, Pasta and Sandwiches. Each spin chooses one of those four entries.","note":"Exact duplicate choices are removed. Each unique choice has the same selection probability; intended for casual picks, not regulated lotteries."},
  'stopwatch': {"intro":"Start, pause and resume an elapsed-time stopwatch with lap recording.","steps":["Press Start to begin timing.","Record lap to capture the current elapsed time while the stopwatch keeps running.","Pause, resume or reset to zero. Review each captured lap and split."],"example":"Start timing, wait about ten seconds, record a lap and wait another five seconds. The next lap should show roughly fifteen seconds total and five seconds split.","note":"Uses the browser's monotonic clock and up to 30 laps, with tenths-of-a-second elapsed and split values. Keep this page open; updates may be delayed by background throttling."},
  'countdown-timer': {"intro":"Set a countdown from one second to twenty-four hours with pause, resume and reset.","steps":["Enter minutes and seconds for the desired duration.","Start the countdown; pause or resume whenever needed.","The display reaches zero and shows Time is up. Reset to the selected starting duration."],"example":"Set zero minutes and five seconds, then Start. After about five seconds the display reaches 00:00:00.","note":"Keep the page open. The countdown displays completion but does not send system notifications, alerts or alarms."},
  'work-hours-calculator': {"intro":"Find net shift hours after unpaid breaks, including shifts that cross midnight.","steps":["Enter the start and end time of your shift.","Enter the total unpaid break in whole minutes.","Review net hours and minutes and the decimal-hour equivalent. Earlier ending times are interpreted as next day."],"example":"A 9:00 AM to 5:00 PM shift with a 30-minute break is 7 hours 30 minutes, or 7.50 decimal hours.","note":"For a single shift under 24 hours. Equal start and end mean zero. Does not determine legal overtime, payroll rounding, or daylight-saving adjustments."},
  'line-sorter': {"intro":"Sort text lines alphabetically, numerically or by length and optionally remove duplicates.","steps":["Paste text with one item per line.","Choose A to Z, Z to A or Shortest first and whether to ignore case or remove duplicates.","Copy the sorted result. The original input remains editable."],"example":"Paste Banana, Apple, Cherry, Apple on separate lines. With A to Z and Remove duplicates selected, the result is Apple, Banana, Cherry.","note":"Supports up to 5,000 lines and 120,000 characters. English collation with numeric ordering; preserves line whitespace and blank lines."},
  'compound-growth-calculator': {"intro":"Model how a starting balance and monthly contributions could compound at a fixed assumed return.","steps":["Enter the starting balance and monthly contribution.","Set a hypothetical effective annual return and a whole number of years.","Read projected balance, contributions and estimated growth. Compare annual progress and try a range of assumptions."],"example":"For $1,000 initially, $100 monthly and 0% return for one year, the ending balance is $2,200 with no modeled growth.","note":"A fixed hypothetical effective annual rate is converted into a monthly rate; deposits occur at month-end. Actual returns, taxes, fees and inflation can differ. Projections above $1 trillion are rejected to avoid misleading currency precision. Not a recommendation or a prediction."},
  'pdf-to-image-converter': {
    intro: "Turn one selected PDF page into an image for a presentation, reference or other workflow. PDF.js reads and renders the document in the browser, and you can choose the image format and render scale.",
    steps: ["Select a PDF file up to 25 MB and 200 pages.","Choose the page number, output format and render scale.","Convert the selected page and check the preview.","Download the PNG or JPEG; repeat with another page if needed."],
    example: "Open a two-page PDF and select page 2, PNG and standard scale. Convert the page and compare the visible layout with the original document before downloading.",
    note: "One page at a time, with a maximum output edge of 4096 pixels and approximately 16 million pixels. Protected, damaged or complex PDFs and very large images may not render completely or may fail. No upload; PDF.js assets are hosted on HABARI. Converting to an image removes selectable text.",
  },
  'word-to-pdf-converter': {
    intro: "Use this simplified Word-text converter to extract text from a modern DOCX file and prepare it for printing or saving as a PDF. The editable preview is intended for content rather than faithful document layout.",
    steps: ["Choose a supported non-password-protected .docx file up to 15 MB.","Review the extracted plain text and make any desired corrections.","Open the print / PDF view in a new tab and choose your browser's Save as PDF destination, if available.","Alternatively download the plain-text file."],
    example: "Choose a DOCX containing a simple heading and a paragraph, such as a short meeting note. The text appears in the editor. Open the print view to make a text-based PDF.",
    note: "This is text extraction and browser printing, not a faithful Word rendering engine. Images, exact pagination, formatting, fonts, and table structures are not preserved. Legacy .doc and protected files are unsupported. Output requires browser print-to-PDF support; download text as an alternative. Files remain local.",
  },
  'photo-collage-maker': {
    intro: "Combine photos into a shareable image by choosing a grid or horizontal strip, border spacing and background. The collage uses center cropping to fill each image cell.",
    steps: ["Select two to six JPG, PNG or WebP photos.","Choose a grid or horizontal strip, spacing and a background color.","Create the collage, then inspect the preview to check the composition and cropping.","Download the PNG; your original files are unchanged."],
    example: "Choose four landscape photos, the two-column grid, medium spacing and a white background. The resulting 1200×1200 PNG contains the four center-cropped photos.",
    note: "Maximum six files, 15 MB and 40 megapixels each. Extremely large or unsupported images may fail. Result is center-cropped and does not adjust individual cell positions. Photos are processed locally without uploads.",
  },
  'gpa-calculator': {
    intro: "Use the displayed letter-grade values to estimate a credit-weighted grade point average. Multiply each course's credits by its grade points and divide the total by the total credits.",
    steps: ["Add each graded course with a label if desired.","Select the course's letter grade and enter positive credit hours.","Review the total credits, total weighted grade points and the calculated GPA.","Compare the displayed grading scale with your institution's official policy."],
    example: "One three-credit course with A (4.0) and one three-credit course with B (3.0) give 21 grade points across six credits, or 3.50 GPA.",
    note: "A single illustrative 4.0 scale is used, including plus/minus grades and A+ capped at 4.0. Schools differ in grading, repeated course and pass/fail policies. Not an official transcript calculation.",
  },
  'english-vocabulary-quiz': {
    intro: "Build English word knowledge with 120 original questions across everyday, advanced and expert levels. Practice distinctions between close synonyms, sentence context and academic vocabulary. Each answer includes an explanation.",
    steps: ["Choose Everyday, Advanced or Expert and a 10- or 20-question round.","Read the question carefully, then choose the most precise of four answers.","Review the explanation and continue to the next question.","At the end, review missed meanings and practice them in a focused retry round."],
    example: "In an expert question, a person whose reply is equivocal gives an ambiguous or noncommittal answer. Distinguish this from being dishonest or merely brief.",
    note: "120 original built-in questions: 20 Everyday, 50 Advanced and 50 Expert. Rounds are randomly sampled; repeats are normal. Missed-word review and scores last only for the session. No AI API or formal proficiency certification.",
  },
  'sudoku': {
    intro: "Solve a classic 9×9 number puzzle by filling blank squares so each row, column and 3×3 box contains the numbers 1 through 9 exactly once. Each generated board is checked for a unique solution.",
    steps: ["Start an easy or challenge puzzle.","Fill the blank squares with digits 1–9 while respecting rows, columns and 3×3 boxes.","Use Check board to identify incorrect entered digits, or Hint to fill one missing or incorrect cell.","Continue until the puzzle is solved, or start a new board."],
    example: "If a row contains all digits from 1–9 except 7, enter 7 into the missing cell only after checking the intersecting column and box.",
    note: "Locally generated puzzle, not a replica of published puzzle levels. Difficulty labels reflect a target number of removed clues, not a certified solving rating. Hints reveal solution cells. Progress is temporary.",
  },
  'memory-game': {
    intro: "Practice visual recall by revealing pairs of symbol cards. Remember each card's position so you can match it later in the game.",
    steps: ["Choose six or eight pairs and reveal a hidden card.","Reveal a second card. Matching symbols remain visible; otherwise remember the symbols.","Choose Hide cards after a mismatch and continue matching.","Find all pairs and compare your move count with another round."],
    example: "If card 2 reveals a moon and card 5 reveals a lemon, hide those cards. If you later reveal another moon, return to card 2 to match it.",
    note: "A randomized browser-based matching game, not a cognitive diagnosis or formal test. Moves count attempts at pairs. Progress and scores are not saved.",
  },
  'online-notepad': {
    intro: "Use an uncluttered plain-text editor for quick notes, drafts and lists. Count words, characters and lines, then choose whether to keep a text file or save the note in the current browser.",
    steps: ["Type or paste text into the editor.","Review the live word, character and line counts.","Download a text file or explicitly save the note to this device.","Clear the open draft or remove the saved note when finished."],
    example: "Enter “Meet at noon” on one line. The counter shows three words, 12 characters and one line. Add a second line to see the counts change.",
    note: "One plain-text note up to 200,000 characters. No formatting or cloud sync. A saved note remains in browser storage until removed or site data is cleared. Avoid confidential content on shared devices.",
  },
  'calendar-generator': {
    intro: "Choose a month and year to generate a Gregorian calendar for printing or reference. Select whether your calendar starts on Sunday or Monday.",
    steps: ["Select the month and a year from 1900 to 2100.","Select the first day of the week.","Check that the month and dates match your intended period.","Open the print view and print it, or choose Save as PDF if your browser offers that destination."],
    example: "Generate February 2028, a leap year, with a Monday start. The calendar has 29 numbered days and aligns the first day with Tuesday.",
    note: "Gregorian calendar dates only. It does not fetch public holidays, events or reminders, and no personal calendar account is connected. PDF output uses browser printing.",
  },
  'signature-maker': {
    intro: "Create a reusable signature image by drawing with a mouse, touch screen or stylus, or typing your own text in the browser. Export the image with a transparent background.",
    steps: ["Choose Draw signature or Type text.","Draw your own authorized signature, or enter your own text. Choose an ink color and stroke width for drawing.","Undo a stroke or clear the image if needed.","Download the transparent PNG file."],
    example: "Choose Draw signature, select medium-width dark ink and draw a small sample line on the canvas. Download the PNG and inspect it before use.",
    note: "An image creation utility only. It does not verify identity, certify a document, sign a contract or provide legal advice on electronic signatures. Use only your own authorized signature, and avoid storing signature images on shared devices.",
  },
  'mortgage-calculator': {
    intro: "Compare a fixed-rate home loan using your own purchase price, down payment, interest rate and recurring housing costs. Separating the principal-and-interest payment from other expenses makes the modeled monthly cost easier to understand.",
    steps: ["Enter the home price and cash down payment.","Enter the loan's nominal annual interest rate and term in whole years.","Enter annual property taxes and homeowners insurance, plus monthly HOA dues and mortgage insurance if applicable.","Compare the monthly principal and interest, estimated monthly total and lifetime loan interest against actual lender disclosures."],
    example: "For a $300,000 home with $60,000 down, a $240,000 fixed loan at 6% for 30 years has an estimated principal-and-interest payment of $1,438.92. If annual taxes are $3,000, annual insurance $1,200 and monthly HOA dues $50, the modeled total is $1,838.92 per month.",
    note: "Estimates a standard fixed-rate monthly amortizing loan with user-entered costs. Interest rate is not a fee-inclusive APR. Additional expenses may change over time; closing costs, utilities, repairs, qualification, actual lender fees and loan availability are not calculated.",
  },
  'savings-goal-calculator': {
    intro: "Set a target, a timeline and your current balance to calculate the monthly deposit needed to reach the target. Compare the result with your planned contribution. A no-interest scenario is a useful baseline, and an optional nominal interest assumption can illustrate how a constant rate affects the arithmetic.",
    steps: ["Enter your target savings amount and how much you have already saved.","Enter your planned monthly deposit and the number of months available.","Choose a constant nominal annual savings interest rate, or leave it at zero.","Review the required monthly deposit, projected balance, estimated interest and possible shortfall."],
    example: "To reach $10,000 in 24 months starting with $1,000 and assuming zero interest, you need $375 per month. Saving $300 per month instead produces $8,200, an estimated $1,800 shortfall.",
    note: "Assumes constant nominal interest compounded monthly and deposits at the end of each month, with no fees, taxes or withdrawals. The interest field is hypothetical and limited to 20%; the default is 0%. This is not an investment forecast or recommendation.",
  },
  'debt-payoff-calculator': {
    intro: "Compare two repayment scenarios for one debt balance. The calculator models fixed interest and recurring payments month by month, including a smaller final payment when necessary.",
    steps: ["Enter the current debt balance and approximate nominal annual interest rate.","Enter your planned monthly payment, which should meet the required minimum under your agreement.","Enter any optional extra monthly amount.","Compare modeled payoff time and interest, and inspect warnings if a payment does not reduce the balance."],
    example: "A $1,200 balance at 0% interest with a $100 monthly payment takes 12 months. An extra $20 per month reduces the modeled payoff time to 10 months, without interest in either scenario.",
    note: "This is one fixed-rate debt model with no new charges or fees. Interest accrues and rounds monthly; actual credit cards may compound daily or have variable rates, fees and different payment rules. The calculator does not know your required minimum or negotiate debt. Meet contractual obligations and contact your creditor for help if needed.",
  },
  'fuel-cost-calculator': {
    intro: "Enter your expected driving distance, measured or estimated fuel efficiency and fuel price to work out a trip budget. Select the measurement system you use, and optionally include a return trip, repeated journeys and other costs.",
    steps: ["Choose miles and US gallons, or kilometres and litres.","Enter one-way distance, fuel economy or consumption, and price per gallon or litre.","Choose whether to include a return journey and enter the number of identical trips.","Enter total additional costs and the number of people sharing, then review estimated fuel needed and travel expense."],
    example: "A 300-mile one-way trip in a car averaging 30 MPG uses about 10 US gallons. At $3.50 per gallon, fuel costs $35; adding a return trip doubles estimated fuel cost to $70 before tolls or parking.",
    note: "Fuel efficiency and actual distance vary. The tool does not use GPS, route planning, current fuel prices or vehicle data. The displayed currency is USD; prices must use the chosen unit and consistent currency. Switching units resets the example values instead of converting previous inputs.",
  },
  'car-payment-calculator': {
    intro: "Compare estimated vehicle loan payments using a complete financing scenario. Include fees you intend to finance and account for the difference between your trade-in value and any outstanding payoff.",
    steps: ["Enter the purchase price and actual sales tax and fees to finance.","Enter the down payment, trade-in value and any loan payoff on the trade-in vehicle.","Enter the loan's nominal annual interest rate and term in months.","Review the loan amount, monthly payment, total interest and total loan payments; compare actual offers."],
    example: "A $30,000 car with $2,500 financed taxes and fees, $5,000 cash down, $4,000 trade-in value and $1,000 existing payoff has an estimated financed amount of $24,500. At zero interest over 60 months, the modeled loan payment is about $408.33 per month.",
    note: "Assumes a fixed-rate loan amortized monthly, not a lender quote. Actual tax and fees, interest timing, APR and loan eligibility vary. Insurance, fuel, maintenance and cash-only fees are excluded. Trade-in equity is not counted as a cash payment.",
  },
  'wholesale-deal-calculator': {
    intro: "Screen a potential property assignment by comparing your estimated after-repair value (ARV), repairs, desired fee and proposed seller offer with an adjustable investor purchase rule. The starting 70% rule is a rough screening heuristic, not a valuation.",
    steps: ["Enter a defensible estimated ARV and anticipated repairs using actual comparable sales and reliable estimates.","Enter the desired assignment fee, investor purchase percentage and proposed offer to the seller.","Add your own estimated transaction costs if you want a conditional net-fee estimate.","Review the estimated investor ceiling, maximum seller offer and potential gross spread. Verify the actual investor bid and other deal requirements independently."],
    example: "With a $250,000 ARV, $40,000 repairs, 70% rule, $10,000 desired fee and $120,000 proposed offer, the estimated investor ceiling is $135,000. The target-fee seller limit is $125,000. Gross headroom at that ceiling is $15,000; if your own costs were $2,000, conditional net at the ceiling would be $13,000 before income taxes.",
    note: "This is an illustrative arithmetic model, not an appraisal, offer recommendation, legal opinion, or guaranteed assignment profit. The percentage rule does not calculate actual investor expenses. Confirm comparable sales, inspection estimates, title and contract assignment requirements, transaction costs and real buyer terms with qualified professionals before committing.",
  },
  'house-flip-profit-calculator': {
    intro: "Model a renovation and resale using your expected purchase price, repair budget and estimated transaction and holding costs. Compare alternate timelines and resale assumptions before evaluating the numbers further.",
    steps: ["Enter the expected resale price, purchase price, repair budget and purchase closing costs.","Add monthly holding costs and the number of months you expect to keep the property.","Enter an assumed selling-cost percentage and other fixed costs not already included.","Review the calculated profit before income taxes, sale-price margin and estimated break-even resale price. Test lower price and higher expense scenarios."],
    example: "With resale $250,000, purchase $120,000, repairs $40,000, closing $5,000, holding $1,200 for six months, selling costs 6% and other costs $3,000, modeled total costs are $190,200 and projected profit is $59,800 before income taxes.",
    note: "The calculator assumes the entered sale price and costs, not actual quotes or resale data. Holding costs should include applicable financing interest and other carrying costs without double counting. Percentage selling expenses are an input, not an industry-standard fee. Actual costs, timing, financing and taxes can differ.",
  },
  'rental-cash-flow-calculator': {
    intro: "Compare expected rent with an allowance for vacancy and the costs of owning a rental property. The result is an illustrative cash-flow estimate after the expenses you enter, not a valuation or complete investment return.",
    steps: ["Enter expected monthly rent and an assumed vacancy allowance as a percentage.","Enter the monthly loan payment, monthly operating expenses and a monthly repair or major-expense reserve.","Optionally add total cash invested to calculate the illustrated annual cash-on-cash percentage.","Review estimated monthly and annual cash flow. Compare a higher vacancy or expense scenario."],
    example: "If expected rent is $1,800, vacancy is 5% ($90), loan payment is $900, operating expenses are $400 and reserves are $150, effective rent is $1,710 and modeled monthly cash flow is $260, or $3,120 over twelve identical months.",
    note: "This is a steady-month budget scenario before income taxes, not a rental forecast. Enter your own property taxes, insurance, management fees and other costs, excluding duplicates. It does not model appreciation, changing rents, irregular large expenses, tax benefits or actual financing. Cash-on-cash uses modeled annual cash flow divided by your supplied cash investment.",
  },
  'renovation-budget-planner': {
    intro: "Combine your own itemized low and high repair estimates into a budget range and add a contingency allowance. Comparing the low and high totals can help you identify uncertainty before arranging quotes or planning a project.",
    steps: ["Enter a repair name and low and high estimated costs for each item.","Add further repairs as needed, including all relevant costs without duplicates.","Set a contingency percentage to add to each end of the range.","Review the total estimates and download a text budget before leaving."],
    example: "Flooring $2,500–$4,000, painting $1,500–$2,500 and kitchen work $5,000–$8,000 yield a subtotal range of $9,000–$14,500. With a 10% allowance, the estimated budget range is $9,900–$15,950.",
    note: "Starting repair rows are hypothetical examples, not local cost data. The planner uses your own estimates and does not inspect photos, assess hidden damage, provide contractor quotes or recommend a contingency rate. Confirm actual scope, labor, material, tax and permit costs independently. Download before leaving; no local or cloud saving.",
  },
  'resume-builder': {
    intro: "Build a straightforward résumé for a specific job by organizing your contact details, relevant achievements, training and skills. The preview updates as you type.",
    steps: ["Enter your name, professional headline and the contact details you want employers to see.","Write a concise summary targeted to the role. Add work entries with job title, dates and specific achievements.","Add relevant education and skills; verify every claim and remove outdated details.","Download the text version or open the print view and choose Save as PDF in your browser."],
    example: "Write “Alex Morgan” as the name, “Customer service specialist” as the headline and “Handled scheduling for a team of six” in experience. Check that those exact details appear in the preview. Replace the example with truthful personal details before applying.",
    note: "This is a manual résumé template, not AI writing or an applicant-tracking-system certification. The draft is not stored; download or print before leaving. Print and PDF options depend on your browser. Avoid unnecessary personal information such as identity numbers.",
  },
  'habit-tracker': {
    intro: "Use a small number of realistic habits and record each day you complete them. The weekly view makes it easy to see where your routines fit into ordinary life.",
    steps: ["Add a short habit name such as Read for 10 minutes.","Tap the square under each day when you complete that habit; tap again to undo.","Review each habit’s completed days and the total weekly progress.","Save the week to this browser if desired. To change weeks, choose a date and start a new week; this resets marks but keeps habit names."],
    example: "Add Read and Organize desk. Complete Read on Monday and Tuesday, and Organize desk on Wednesday. Your tracker shows three completed habit-days out of fourteen possible.",
    note: "Tracks one Monday–Sunday week and up to 20 habits. Starting a new week resets the day marks. Save explicitly to keep the current week in your browser; there is no backup, history, reminder or device sync.",
  },
  'grocery-list': {
    intro: "Prepare a shopping list before leaving for the store and check items off as you find them. Quantity labels help you distinguish six apples from one bag of apples.",
    steps: ["Enter each item and an optional quantity, then add it.","Check each item as you buy it; switch between All, To buy and Bought.","Clear bought items if you want to reuse the list for another trip.","Download a text checklist or save it explicitly to your current browser."],
    example: "Add Apples with quantity 6, Milk with quantity 1 carton and Rice with quantity 1 kg. Mark Milk bought. The overview shows two still to buy and one bought.",
    note: "Up to 100 items. The list does not fetch store prices, inventory or nutrition data. Saving is manual and device-local; downloads are plain text.",
  },
  'bill-splitter': {
    intro: "Split an equal-share restaurant or group bill without losing track of rounding. The calculator adds an optional tip to the entered total and distributes the final cents evenly.",
    steps: ["Enter the total bill amount including any tax or existing fees.","Choose the currency for display and an optional tip percentage.","Enter how many people will share the bill equally.","Check the total and individual amounts. When a cent cannot be divided evenly, follow the two displayed share amounts."],
    example: "A $60.00 bill with a 15% tip totals $69.00, or $23.00 each for three people. A $10.00 bill without tip split three ways results in one person paying $3.34 and two paying $3.33.",
    note: "Supports 1–100 people, 0–100% optional tip and amounts with two decimal places. Assumes equal shares, does not handle individual orders or convert currencies. Add tax or service fees before calculating and check whether a gratuity is already included.",
  },
  'math-practice': {
    intro: "Work through seven progressively more demanding levels. The adaptive challenge covers number patterns, percentages, algebra, probability, geometry, logarithms, trigonometry, calculus and more. Arithmetic practice remains available separately.",
    steps: ["Start the adaptive challenge at Beginner, or select a previously unlocked level. Use Arithmetic practice for the original operation-specific mode.", "Answer ten questions in each round. Choose an answer or enter a number, decimal or fraction; read the worked reasoning after checking.", "At least five correct answers unlock the next difficulty. Continue with Next challenge, or retry the same level with differently generated questions.", "Completed-round best scores and unlocked levels are saved in your current browser. Choose Reset challenge progress to start again."],
    example: "If x + y = 12 and 2x + 3y = 29, subtract twice the first equation from the second to get y = 5, then x = 7. A score of exactly 5/10 passes; 4/10 requires another round.",
    note: "Seven levels with 35 parameterized problem types and no time limit. The fixed threshold measures practice, not certified mastery. Written answers accept numbers, decimals or simple fractions; equations and symbolic expressions are not evaluated. Completed scores are local only; unfinished rounds are not saved.",
  },
  'focus-timer': {
    intro: "Use a timed focus session to protect a block of work, then take a break before deciding whether to start again.",
    steps: ["Select Focus, Short break or Long break.","Choose a duration, then start the timer and work on one task.","Pause if interrupted or reset to begin again.","When the countdown reaches zero, choose your next session when ready."],
    example: "Select a 25-minute focus session. After it finishes, choose the five-minute short break. Completing a focus session increases the page’s focus counter by one.",
    note: "Keep the page open. Countdown uses elapsed wall-clock time; browser throttling may delay completion feedback. Refreshing or closing the page resets the timer and count. No audible background alarm is guaranteed.",
  },
  'flashcard-study': {
    intro: "Practise active recall using a deck you create yourself, then compare your memory with the answer before deciding whether to revisit a card.",
    steps: ["Your deck starts empty unless you have explicitly saved one. Add question and answer pairs, paste a list separated by |, or deliberately load a sample.","Choose whether to shuffle the deck, start studying, and tap the card to reveal the answer.","Mark cards you remember as known. Cards marked Study again move to the end of the queue.","Optionally save the deck on this device to reuse later."],
    example: "Enter “largest planet | Jupiter” and “7 × 8 | 56” on separate lines. Mark the first card known and the second Study again. The second card returns until you mark it known.",
    note: "Maximum 100 cards, 300 characters per side. Progress is self-rated and resets on leaving. Only an explicitly saved deck is stored locally; browser data clearing removes it. Avoid confidential content on shared devices.",
  },
  'typing-speed-test': {
    intro: "Improve keyboard familiarity using short passages with everyday words, punctuation and numbers. Compare your own results across practice rounds, not as a formal qualification.",
    steps: ["Select a practice passage.","Type the displayed text into the input. Your first keystroke starts the clock.","Watch matching characters and accuracy; correct mistakes before reaching the end.","When finished, compare the results with another attempt."],
    example: "Typing 100 correctly matched characters in 30 seconds corresponds to an estimated 40 words per minute, since five characters count as one word. If 90 of 100 characters match, accuracy is 90%.",
    note: "WPM uses correctly matched characters divided by five and elapsed minutes. Accuracy measures the typed text after corrections, not every original keystroke. Paste is disabled. Timing includes time spent away from the page; informal practice only.",
  },
  'daily-task-planner': {
    intro: "Break a busy day into a small set of specific tasks, mark urgent work as high priority, and track which tasks are still open.",
    steps: ["Add tasks with a short description and Normal or High priority.","Check completed tasks and switch between All, Open and Done.","Clear completed tasks when ready to plan another day.","Save the current planner on this device if you want to return to it."],
    example: "Add three tasks: review notes, send a draft, and prepare tomorrow’s bag. Set the draft to High. Mark two tasks complete: the overview shows three total, two complete and one remaining.",
    note: "Maximum 100 tasks. Save is manual and local to this browser; edits require another save. No cloud sync, date calendar, reminders or automatic daily reset. Avoid sensitive task descriptions on shared devices.",
  },
  'image-to-pdf': {
    intro: "Combine photographs of notes or receipts into a single document with one image on each page without uploading files.",
    steps: ["Select up to 15 JPEG or PNG images.", "Arrange the file list in the desired page order.", "Choose page size, orientation and margins, then create and download the PDF.", "Open the saved document and inspect every page."],
    example: "For a portrait photo of 1200 × 1800 pixels, choose A4 portrait and a 24-point margin. The image is centered and scaled to fit without stretching.",
    note: "Images are embedded rather than recognized as searchable text. JPEG orientation metadata may not be applied. Maximum 15 files, 40 MB combined, 40 megapixels per image. Do not rely on this to remove metadata.",
  },
  'text-to-speech': {
    intro: "Preview the sound and pacing of a short script using speech synthesis supplied by your browser and installed device voices.",
    steps: ["Enter up to 3,000 characters of text.", "Select an available local voice and adjust speed and pitch.", "Press Read aloud to listen and use Stop to end playback.", "Revise awkward sentences and try again."],
    example: "Paste a three-sentence introduction to a video. Compare normal speed with 0.9× speed and listen for difficult phrases or long sentences.",
    note: "Playback depends on browser and installed voices. Only voices marked local are offered; a device may expose none. There is no audio file export, model-based voice generation, or voice cloning.",
  },
  'subtitle-to-transcript': {
    intro: "Extract dialogue or narration from an existing caption file for script review, note taking or editing without altering the original timing file.",
    steps: ["Paste subtitle content or open an SRT or VTT file.", "Choose whether to remove identical consecutive captions.", "Extract the transcript and check caption order and speaker wording.", "Copy or download the text file."],
    example: "Two SRT cues with timing lines followed by “Welcome to our lesson.” and “Today we will learn something new.” become two lines of plain text, with timing lines omitted.",
    note: "Works with common SRT/WebVTT cues, not audio, video or every subtitle dialect. Formatting tags and line breaks may change. Preserve timestamps in the original caption file.",
  },
  'date-difference-calculator': {
    intro: "Compare a planned schedule, waiting period or deadline using date-only arithmetic rather than elapsed hours.",
    steps: ["Enter the start and end dates in chronological order.", "Choose whether to include the end date.", "Read total calendar days, weekdays and weekend days.", "Confirm holidays and work schedules separately for deadlines."],
    example: "From Monday 5 January 2026 through the start of Monday 12 January 2026 is seven days: five weekdays and two weekend days. Including the second Monday counts eight days.",
    note: "Monday–Friday are counted as weekdays. Public holidays and business-specific work schedules are not subtracted. It is not a legal deadline calculator.",
  },
  'utm-link-builder': {
    intro: "Create consistently labeled links for a marketing campaign while preserving the destination page and existing non-UTM query parameters.",
    steps: ["Enter a full HTTP or HTTPS destination URL.", "Enter source, medium and campaign labels; add term or content if needed.", "Build the link and inspect the encoded URL.", "Copy the result into your campaign after testing the destination."],
    example: "For https://habari.uk/ with source newsletter, medium email and campaign winter-update, the result includes utm_source=newsletter, utm_medium=email and utm_campaign=winter-update.",
    note: "The builder generates URL parameters only. It does not install analytics or verify destination availability. Marketing links can be logged or shared; avoid personal data and secrets.",
  },
  'text-cleaner': {
    intro: "Prepare a pasted list for a spreadsheet, inventory worksheet or research checklist by controlling whitespace and repeated entries.",
    steps: ["Paste the list, one entry per line.", "Select the cleanup operations to apply.", "Compare input and output line counts; inspect the cleaned result.", "Copy or download the cleaned list."],
    example: "The lines “  Coffee  ”, “Tea”, a blank line and “Coffee” become Coffee and Tea when trimming, removing blanks and removing duplicates are enabled.",
    note: "Text is processed in order: trim, blanks, duplicates, sort. Duplicate comparison can ignore case, but retained entries preserve their original capitalization. Review meaningful indentation and line order.",
  },
  'json-to-csv-converter': {
    intro: "Convert a small structured export to a tabular file for inspection or spreadsheet import, including records with different keys.",
    steps: ["Open or paste a nonempty JSON array of objects.", "Select comma, semicolon or tab as the separator.", "Convert and inspect the row and column counts.", "Download the result and choose correct types when importing into a spreadsheet."],
    example: "The records {\"sku\":\"001\",\"quantity\":3} and {\"sku\":\"002\",\"quantity\":5} produce two data rows with sku and quantity columns. Import sku as text to keep leading zeros.",
    note: "Missing and null values become empty cells. Nested objects or arrays become JSON text. Formula-like text is prefixed with an apostrophe; this reduces risk but does not guarantee spreadsheet safety.",
  },
  'ai-jsonl-validator': {
    intro: "Inspect small text-only dataset files for syntax and basic structure before using them in an AI workflow.",
    steps: ["Paste JSONL or open a small dataset file.", "Choose object-only or basic text-chat message validation.", "Check any reported line numbers and errors.", "Fix records, validate again and download normalized JSONL only when all lines are valid."],
    example: "A single line containing {\"messages\":[{\"role\":\"user\",\"content\":\"What is 2 + 2?\"},{\"role\":\"assistant\",\"content\":\"4\"}]} passes basic chat checks. An empty line or an incomplete JSON object is reported with its line number.",
    note: "This checks JSON object syntax and an optional general text-chat shape, not any provider’s complete dataset requirements, order rules, data rights, privacy, token limits or response quality.",
  },
  'invoice-generator': {
    intro: "Turn a list of delivered goods or services into an itemized invoice without sending customer details to a web server.",
    steps: ["Fill in the seller, customer, invoice number and dates.", "Add a description, quantity and agreed unit price for each line.", "Choose a currency and enter any applicable discount and tax percentages.", "Check the preview and use Print or save as PDF; your browser provides the print dialog."],
    example: "Two services at $50 each produce a $100 subtotal. A 10% discount reduces it to $90, and an illustrative 5% tax adds $4.50 for a total of $94.50.",
    note: "The discount applies before tax, and line totals are rounded to cents. Check local invoice and tax requirements; this generator does not collect payments or issue legally certified tax documents.",
  },
  'qr-code-generator': {
    intro: "Make a static QR code for a website, plain text, Wi-Fi network, WhatsApp chat or vCard contact. Customize the black-and-white PNG with an optional colored company or personal name, then use it on a business card, handout or sign.",
    steps: ["Choose the QR code type and fill in the required fields.", "Choose a PNG size. Optionally enter a company or personal name and choose its color to print in the center of the black-and-white code. No photo or PDF upload is needed.", "Review the QR preview. Download the PNG and scan it with another device at the intended print size."],
    example: "Choose Website URL and enter https://habari.uk, select 512 × 512 pixels and download the PNG. Alternatively, choose Contact card and enter a public business name, phone and email to make a compatible vCard.",
    note: "These codes are static, and anyone who gets the image can decode its information. Share only guest Wi-Fi or contact details you are authorized to share. The optional name is centered within the QR square and does not change the encoded data. High error correction and a local scan check are required for named codes. The QR pattern stays black and white; strong name contrast and sufficient resolution help scanning, but do not guarantee it. Supported QR actions depend on the scanner.",
  },
  'image-compressor': {
    intro: "Large photographs can slow a page or exceed an attachment limit. Resize the longest edge and choose an output format before comparing the original and new file sizes.",
    steps: ["Select a supported JPEG, PNG or WebP image up to 20 MB.", "Choose the export format and longest-side pixel limit; adjust quality for JPEG or WebP.", "Run the compressor, inspect the preview and compare the actual file sizes.", "Download the smaller image if it meets your needs and keep the original."],
    example: "A 3200 × 2400 photograph resized to a 1600 pixel longest edge becomes 1600 × 1200, retaining its 4:3 aspect ratio. Actual file-size savings depend on the image and format.",
    note: "JPEG replaces transparent areas with white; PNG is lossless and may produce a larger file. The tool processes still images and does not preserve animation or guarantee removal of all sensitive information.",
  },
  'pdf-tools': {
    intro: "Reorganize ordinary PDF files to combine documents, keep only relevant pages or correct page orientation without a hosted file conversion service.",
    steps: ["Select Merge, Extract or Rotate, then choose compatible unencrypted PDF files.", "For merging, use the up and down buttons to arrange documents. For extracting or rotating, enter a page range.", "Run the operation, verify the output page count and download the resulting PDF."],
    example: "Extract pages 1, 3-5 from a six-page PDF to create a four-page document in that specified order. Rotate page 2 by 90 degrees to change only its orientation.",
    note: "Limits are 10 files, 50 MB total, and 500 pages. Forms, bookmarks and signatures may not be preserved. Page extraction is not secure redaction, and encrypted PDFs are not supported.",
  },
  'business-expense-calculator': {
    intro: "Small recurring charges, advertising and delivery expenses can accumulate quickly. A category worksheet helps you compare the total with a budget for one consistent reporting period.",
    steps: ["Choose the currency and label the reporting period.", "Enter the budget for that period and add actual or estimated expense rows.", "Assign each expense a category and review the total, remaining budget and category breakdown.", "Export the individual rows as CSV if you need to keep or share your worksheet."],
    example: "Packaging costs $45, software $25 and advertising $80. Total expenses are $150, leaving $50 from a $200 budget.",
    note: "The period selection labels the worksheet; it does not automatically multiply weekly or monthly costs. Use a single currency and consistent period. This is not an accounting or tax-filing system.",
  },
  'salary-overtime-calculator': {
    intro: "Compare hourly earnings across work schedules or understand an annual gross salary as weekly, monthly and effective hourly figures.",
    steps: ["Choose the hourly-pay model or the annual-salary model.", "Enter work hours and paid weeks, plus hourly rate or gross annual salary.", "For hourly pay, enter the overtime threshold and multiplier that apply to your scenario.", "Compare gross amounts before taxes or deductions; confirm actual pay rules separately."],
    example: "With an illustrative $20 hourly rate, 45 weekly hours, a 40-hour threshold and 1.5× overtime, regular pay is $800 and overtime pay is $150, for $950 gross weekly.",
    note: "The threshold and multiplier are adjustable examples, not legal advice or a determination of overtime eligibility. This model omits deductions, holiday pay and special rules.",
  },
  'ai-prompt-builder': {
    intro: "A prompt is easier to reuse when it includes the goal, background information, expected output and ways to check the answer. This browser tool assembles those pieces without calling an AI model.",
    steps: ["Choose and load an example template, or start with a blank form.", "Describe the role, exact task, relevant context and desired output.", "Add constraints and verification checks that prevent unwanted assumptions.", "Copy the completed prompt and review it before using an AI service."],
    example: "For a research brief, ask for a table with claim, primary source, source date and uncertainty. Add a requirement to flag missing evidence instead of inventing citations.",
    note: "This is a deterministic prompt writing helper, not a chatbot or generative AI model. It cannot guarantee that another service follows instructions or produces accurate information.",
  },
  'ai-token-cost-estimator': {
    intro: "An AI API may charge different amounts for input and output tokens. Use an approximate text-length estimate or known token counts to explore a workload before committing to it.",
    steps: ["Choose estimated text tokens or manually enter a known input token count.", "Enter the expected output token count and number of requests.", "Use the provider’s actual input and output costs per million tokens as inputs.", "Read per-request and total estimates, then compare with real usage information."],
    example: "At illustrative prices of $1 per million input tokens and $3 per million output tokens, a request with 1,000 input and 500 output tokens costs $0.0025. A hundred such requests cost $0.25.",
    note: "Text-length estimates are not exact model tokenization. Real billing can include system instructions, reasoning, images, caching, tools, retries or other fees. Enter provider rates yourself; none are live prices.",
  },
  'ai-text-redactor': {
    intro: "Before reusing text in an external AI service, create a copy where recognizable contact details and selected literal terms are masked. This tool uses browser-based pattern matching, not an AI model.",
    steps: ["Paste a non-sensitive sample or text you are permitted to process.", "Choose which common patterns should be replaced and add optional custom terms.", "Run the redactor and inspect every replacement, including text that was not matched.", "Copy the result only after a manual privacy review."],
    example: "The sentence “Email sample@example.com for details” becomes “Email [EMAIL] for details” with email masking enabled.",
    note: "Pattern matching can miss sensitive identifiers, secrets or contextual clues and can over-mask numbers. It is not secure anonymization or a guarantee that a prompt is safe to share.",
  },
  'unit-converter': {
    intro: "Compare measurements expressed in different unit systems without manually rearranging conversion formulas. Choose a category so only compatible units are offered.",
    steps: ["Select measurement type, such as length, mass or temperature.", "Enter the numeric measurement and choose its source unit.", "Choose the target unit and inspect the converted result.", "Use Swap to reverse the conversion and retain relevant precision when copying."],
    example: "Five kilometres is approximately 3.10686 miles. A temperature of 32°F is 0°C. The temperature calculation uses both offsets and scale factors.",
    note: "US liquid volume is different from UK Imperial and dry volume. Displayed values are rounded to ten significant digits; verify units and precision for professional work.",
  },
  'csv-to-json-converter': {
    intro: "Transform a delimited data export into a JSON array, preserving leading zeros and correctly reading fields that contain separators inside quotes.",
    steps: ["Paste delimited data or select a small CSV or TSV file.", "Ensure the first row contains unique, non-empty field names and choose the actual delimiter.", "Convert and review the record count and resulting JSON.", "Copy the output or download the JSON file, then validate your application’s expected field types."],
    example: "A header sku,name followed by 001,\"Coffee, ground\" yields a JSON record with sku as the string \"001\" and name as the string \"Coffee, ground\".",
    note: "Every field remains a string by design. Rows with mismatched column counts, missing closing quotes or duplicate headers are rejected. Files up to 1 MB and text up to one million characters are supported.",
  },
  'seller-profit-calculator': {
    intro: 'A sale can look profitable until shipping, advertising, payment fees and a refund allowance are included. Use this single-order contribution model to compare selling prices before committing to a listing.',
    steps: ['Enter the total pre-tax revenue you expect to collect on one order.', 'Enter your per-order supplier and delivery costs, fixed fee and advertising cost. Include any packaging or handling charges in shipping.', 'Enter the percentage payment or marketplace fee, a separate loss allowance and your optional target contribution margin.', 'Read the estimated contribution and break-even price. Change shipping or selling price to stress-test a less favorable order.'],
    example: 'At $20 of revenue, $5.50 product cost, $6 shipping, $2 advertising, a $0.30 fixed fee, 3% percentage fee and 5% allowance, fixed costs are $13.80 and percentage costs are $1.60. Contribution is $4.60 (23%). Break-even is $15; a 30% margin requires at least $22.26 with these assumptions.',
    note: 'Contribution is not accounting profit. This model uses one fee and one allowance based on pre-tax revenue; actual processing fees, refunds, taxes, subscriptions and business expenses can differ. Use supplier quotes and actual fee schedules.',
  },
  'word-counter': {
    intro: 'Count words, characters and other text measures to check length limits for documents, applications, posts and writing assignments.',
    steps: ['Paste or type your text into the editor.', 'Review the live word and character counts shown by the tool.', 'Edit the text and watch the counts update; copy the text when it meets your required length.'],
    example: 'Paste a short paragraph such as “HABARI offers free online tools.” and use the word count to confirm how many words it contains.',
    note: 'Counts can differ between platforms because they may treat hyphens, apostrophes, numbers and line breaks differently. Check the specific counting rules for any form or publication with a strict limit.'
  },
  'case-converter': {
    intro: 'Convert text capitalization without retyping a heading, title, sentence or block of text.',
    steps: ['Paste the text you want to change.', 'Compare the available capitalization styles.', 'Copy the version you need and paste it into your document.'],
    example: '“welcome to habari” becomes “Welcome To Habari” in title case or “WELCOME TO HABARI” in uppercase.',
    note: 'Case conversion changes letter casing; it does not proofread spelling, grammar or style. Check proper nouns and acronyms after conversion.'
  },
  'age-calculator': {
    intro: 'Calculate a calendar age between a date of birth and a comparison date, including the remaining days until the next birthday.',
    steps: ['Choose the date of birth.', 'Keep today as the comparison date or select another date.', 'Read the years, months, days and additional totals.'],
    example: 'If someone was born on 15 May 2000, choose that date and the date you want to calculate their age on.',
    note: 'The result uses calendar dates and clamps shorter months to the last available day, including February 28 for leap-day birthdays in non-leap years. It is not an identity or legal age-verification service.'
  },
  'percentage-calculator': {
    intro: 'Solve three common percentage questions: finding a percentage of a number, finding what percentage one number is of another, and calculating percentage change.',
    steps: ['Choose the calculation tab that matches your question.', 'Enter the two values in the labelled fields.', 'Read the result and check whether the inputs represent the part, whole, start or end value.'],
    example: 'To find 15% of 80, choose “X% of Y”, enter 15 and 80; the result is 12.',
    note: 'The “what percent” calculation requires a non-zero whole. Percentage change requires a non-zero starting value; a negative result indicates a decrease.'
  },
  'loan-calculator': {
    intro: 'Estimate a fixed-rate, fully amortizing loan payment and see how principal and interest change over the repayment term.',
    steps: ['Enter the amount borrowed and annual interest rate.', 'Choose a term in years or months and select a currency.', 'Review the estimated monthly payment, total paid, total interest and yearly balance breakdown.'],
    example: 'For a principal-and-interest estimate, enter the amount financed, the quoted annual rate and the repayment term. Compare scenarios by changing one input at a time.',
    note: 'This estimate excludes taxes, insurance, fees, variable-rate changes and lender-specific rules. Actual payment schedules and rounding may differ; it is not a loan offer.'
  },
  'discount-calculator': {
    intro: 'Work out the price reduction and estimated amount payable after a percentage discount.',
    steps: ['Enter the original price.', 'Enter the discount percentage.', 'Review the amount saved and the discounted price before tax or other charges.'],
    example: 'A 20% discount on $50 saves $10, leaving a discounted price of $40.',
    note: 'The result does not automatically include sales tax, shipping, coupons with conditions or store-specific pricing rules.'
  },
  'random-number-generator': {
    intro: 'Generate a random number within a range you define for simple games, classroom activities, simulations and everyday choices.',
    steps: ['Enter the minimum and maximum values.', 'Choose the quantity or other available generation settings.', 'Generate a new set and copy the values if needed.'],
    example: 'Set the minimum to 1 and maximum to 6 to simulate a single six-sided die roll.',
    note: 'Random results are not predictions. Do not use this general-purpose tool for security keys, lotteries or regulated drawings that require certified randomness.'
  },
  'live-digital-clock': {
    intro: 'Compare live digital and analog clocks in your device’s time zone and selected cities around the world. Each clock shows the same moment with its own local date, seconds and UTC offset.',
    steps: ['Open the clock for automatic device time. Read the hour, minute and second hands or the digital display.', 'Search a city or time-zone name, select it and choose Set main clock. Add up to four comparison clocks to see other places.', 'Switch between 12-hour and 24-hour formats and inspect each clock’s date and UTC offset. Use my local time returns the main clock to automatic mode.'],
    example: 'For a worked illustration, suppose it is 18:30 UTC. In Dar es Salaam (UTC+03:00) it is 21:30, while in Kathmandu (UTC+05:45) it is 00:15 on the next day. The analog hands show 9:30 and 12:15 respectively; the digital display and date distinguish morning, evening and calendar day.',
    note: 'Time is derived from your device’s clock and the browser’s time-zone database; it is not an independently synchronized time service. Offsets may change with daylight saving or local time-zone rules. For a future meeting, use the World Time Converter with the meeting date.'
  },
  'world-time-converter': {
    intro: 'Compare local times across locations to find a practical meeting or call time across time zones.',
    steps: ['Choose the source location and destination location.', 'Enter or select the time to convert.', 'Check the converted date as well as the clock time, especially when locations are on different calendar days.'],
    example: 'A morning meeting in New York may fall in the afternoon or evening in London; compare both locations before sending an invitation.',
    note: 'Daylight-saving rules can change the offset during the year. Confirm important appointments in your calendar using the location-specific date.'
  },
  'password-generator': {
    intro: 'Create a random password with a chosen length and mix of character types. The generator runs in your browser.',
    steps: ['Choose a length appropriate for the account.', 'Select uppercase, lowercase, numbers and symbols as needed.', 'Generate a new password and copy it directly into a trusted password manager.'],
    example: 'For an account that permits symbols, a longer password using several character types generally provides more possible combinations than a short password.',
    note: 'Do not reuse passwords across accounts or share them in messages. A strength label is an estimate; use a password manager and enable multi-factor authentication where available.'
  },
  'json-formatter': {
    intro: 'Make JSON easier to inspect by formatting it with indentation or compacting it into a single line, while checking whether the input is valid JSON.',
    steps: ['Paste JSON into the input area.', 'Choose Format for readable indentation or Minify for compact output.', 'If validation reports an error, inspect the indicated syntax issue and try again.'],
    example: 'The compact object {"name":"HABARI","tools":10} can be formatted with line breaks and indentation for easier review.',
    note: 'JSON requires double-quoted property names and strings, valid commas and no trailing comma. Formatting does not validate your application schema or the meaning of the data.'
  },
  'base64-encoder-decoder': {
    intro: 'Encode text as Base64 or decode a Base64 string back into text when working with data interchange and debugging.',
    steps: ['Choose whether to encode or decode.', 'Paste the source text or Base64 value.', 'Run the conversion and review the output before using it elsewhere.'],
    example: 'The plain text “Hello” encodes to “SGVsbG8=” in standard Base64.',
    note: 'Base64 is an encoding format, not encryption. It does not protect confidential information; avoid pasting secrets into tools unless you understand the data handling.'
  },
  'uuid-generator': {
    intro: 'Generate UUID identifiers for test records, development tasks and systems that need unique-looking IDs.',
    steps: ['Generate one or more identifiers.', 'Copy the identifier you need.', 'Use it in your test data or application where the required UUID version and format are supported.'],
    example: 'A UUID is commonly written as 32 hexadecimal characters in five groups separated by hyphens.',
    note: 'Confirm the UUID version and uniqueness requirements of your application. An identifier is not an authentication token or access-control mechanism.'
  },
  'url-encoder-decoder': {
    intro: 'Encode text for safe use in a URL component or decode percent-encoded text so it is easier to read.',
    steps: ['Choose Encode or Decode.', 'Paste the URL text or encoded component.', 'Review the result and place it in the correct part of the URL.'],
    example: 'A space in a URL component is commonly represented as %20 after percent-encoding.',
    note: 'URL component encoding and full-URL handling are not interchangeable. Do not encode an entire URL blindly; encode individual query values or path components as appropriate.'
  },
  'regex-tester': {
    intro: 'Test a regular expression against sample text and inspect which parts of the text match your pattern.',
    steps: ['Enter a regular expression.', 'Paste sample text to test.', 'Adjust the pattern and supported flags until the matches reflect the cases you intend to find.'],
    example: 'The pattern \\d+ matches one or more consecutive digits in a sample string.',
    note: 'Regular-expression syntax and flags vary between engines. This JavaScript tester runs in a local worker, stops slow patterns and displays up to 500 matches. Use at most 1,000 pattern characters and 30,000 test-text characters. Test expected and unexpected matches in your target engine.'
  },
  'yaml-to-json-converter': {
    intro: 'Convert YAML data into JSON when moving configuration or structured data between tools that use different formats.',
    steps: ['Paste valid YAML into the input.', 'Run the conversion.', 'Review the JSON output and check that strings, lists, nesting and values retain their intended meaning.'],
    example: 'A YAML list of names can be converted into a JSON array with the same item order.',
    note: 'YAML supports features and data types that do not map one-to-one to JSON. Review dates, special values, anchors and complex keys after conversion.'
  },
  'text-diff-checker': {
    intro: 'Compare two text versions to identify additions, removals and changed sections during editing or review.',
    steps: ['Paste the original text into the first field.', 'Paste the revised text into the second field.', 'Review the highlighted differences and confirm that each change is intentional.'],
    example: 'Comparing a paragraph before and after editing can reveal a deleted sentence or a changed figure.',
    note: 'The checker aligns matching lines after insertions or deletions and treats Windows and Unix line endings alike. Whitespace matters. Each input supports up to 1,200 lines and 120,000 characters. Review the full context for important documents.'
  },
  'unix-timestamp-converter': {
    intro: 'Convert between Unix timestamps and human-readable dates to inspect event times in logs, APIs and datasets.',
    steps: ['Enter the timestamp or date value in the relevant field.', 'Select the expected unit if the tool offers seconds or milliseconds.', 'Compare the converted date and time with the intended time zone.'],
    example: 'A 10-digit Unix timestamp is commonly expressed in seconds, while a 13-digit value is often milliseconds.',
    note: 'Seconds and milliseconds are easy to confuse. Unix timestamps represent an instant relative to 1 January 1970 UTC; local display can differ by time zone.'
  },
  'color-converter': {
    intro: 'Convert a color between common web formats so the same color can be used in CSS, design tools and documentation.',
    steps: ['Enter or select a color in a supported format.', 'Review its equivalent values in the other formats.', 'Copy the format required by your design or code.'],
    example: 'The hexadecimal color #ffffff represents white and corresponds to RGB values 255, 255, 255.',
    note: 'Color appearance depends on the display, color profile and surrounding design. Check contrast separately when choosing accessible text and background combinations.'
  },
  'html-entity-encoder-decoder': {
    intro: 'Encode special characters as HTML entities or decode entities back into readable characters when preparing or inspecting HTML text.',
    steps: ['Choose whether to encode or decode.', 'Paste the text or entity string.', 'Copy the converted result into the appropriate HTML or text context.'],
    example: 'The less-than character can be represented as &lt; in HTML text so it is not interpreted as the start of a tag.',
    note: 'Entity encoding is context-dependent and is not a substitute for safe output handling. Use the correct escaping method for HTML text, attributes, URLs and JavaScript.'
  },
};

function getFallbackGuide(tool: ToolDefinition): ToolGuide {
  const categoryGuidance: Record<ToolDefinition['category'], { steps: string[]; note: string }> = {
    calculators: {
      steps: ['Read each field label and enter values in the units requested.', 'Check the dates, rates, quantities and other assumptions before calculating.', 'Change one input at a time to compare scenarios, then keep a note of the assumptions behind the result.'],
      note: 'Calculator results depend on the inputs and assumptions entered. Treat estimates as planning aids and confirm important financial, legal or eligibility figures with the relevant provider or official source.',
    },
    text: {
      steps: ['Paste or type the text you want to work with.', 'Choose the operation that matches your goal and inspect the preview or result.', 'Read through the output before copying it into a document, form or published post.'],
      note: 'Automated text operations do not understand every context. Check names, quotations, numbers, formatting and the original meaning before using the result.',
    },
    datetime: {
      steps: ['Select the date, time, city or time-zone option required by the task.', 'Enter the value carefully and confirm whether the tool expects local time, UTC, seconds or milliseconds.', 'Check the displayed date and time zone as well as the result itself.'],
      note: 'Time and date results can be affected by device settings, daylight-saving rules and time-zone changes. Verify important appointments and deadlines with your calendar or an authoritative source.',
    },
    productivity: {
      steps: ['Choose the task or output you want to organize.', 'Enter the information requested and review any available options.', 'Check the result against your original information before saving or sharing it.'],
      note: 'Use the output as an aid to your workflow, not as a substitute for checking important details. Avoid entering confidential or personal information unless you understand how the tool handles it.',
    },
    developer: {
      steps: ['Paste a small, representative sample of the data or code.', 'Choose the conversion, validation or testing action and read any error messages.', 'Test the output in your own development environment, including edge cases, before using it in production.'],
      note: 'A successful conversion or syntax check does not prove that code is secure, correct or compatible with your application. Review the output and test it with the tools and runtime used by your project.',
    },
    ai: {
      steps: ['Define the outcome you want and choose the relevant task or provider.', 'Give the service clear instructions and only the context needed for the task.', 'Review the result, verify factual claims and check the provider’s current privacy, pricing and usage terms.'],
      note: 'AI-generated content can be inaccurate, incomplete or out of date. Do not treat it as professional advice, and do not upload sensitive information unless the provider’s data practices are suitable for your use.',
    },
  };
  const guidance = categoryGuidance[tool.category];
  return {
    intro: tool.description || tool.summary,
    steps: guidance.steps,
    example: `A practical starting point: ${tool.summary} Try the tool with a simple sample first, review the result, and then use your real values or content.`,
    note: guidance.note,
  };
}

type GuideFaq = { question: string; answer: string };

function getFallbackFaqs(tool: ToolDefinition): GuideFaq[] {
  const name = tool.name;
  const byCategory: Record<ToolDefinition['category'], GuideFaq[]> = {
    calculators: [
      { question: `What information do I need to use the ${name}?`, answer: 'Use the values requested by each field and check their units before calculating. If the result depends on a rate, date or time period, confirm the assumption you are entering.' },
      { question: 'How accurate is the result?', answer: 'The result is calculated from the inputs and assumptions supported by this tool. It may not include fees, taxes, lender rules, local requirements or other real-world factors, so compare important figures with the relevant official source.' },
      { question: 'Can I use the result as professional advice?', answer: 'No. Use it as a general planning estimate, check the calculation independently when the stakes are high, and consult the appropriate qualified professional or provider before making an important decision.' },
    ],
    text: [
      { question: `What kinds of text can I use with the ${name}?`, answer: 'Start with a short sample of the text you intend to process. Check whether the tool preserves line breaks, punctuation, special characters and the original meaning in the way your task requires.' },
      { question: 'Will the result be ready to publish?', answer: 'Not necessarily. Review spelling, names, numbers, formatting, quotations and context before using the output in a document, application or public post.' },
      { question: 'Does this tool replace proofreading?', answer: 'No. A text utility performs a specific operation; it does not automatically verify facts, tone, originality or suitability for your audience.' },
    ],
    datetime: [
      { question: `What should I check when using the ${name}?`, answer: 'Confirm the date, time zone, locale and units requested by the tool. For time conversions, include the actual date because daylight-saving rules can change the offset.' },
      { question: 'Why might my result differ from another device?', answer: 'Devices may use different time zones, locale settings, clock settings or date formats. Check those settings and compare the result using the same reference date and time zone.' },
      { question: 'Can I rely on the result for an important deadline?', answer: 'Use the result as a helpful conversion or reference, then confirm critical appointments, travel times and deadlines with the official calendar, provider or organization.' },
    ],
    productivity: [
      { question: `How do I get a useful result from the ${name}?`, answer: 'Choose the option that matches your goal, enter only the information the tool requests and review the available settings before generating a result.' },
      { question: 'Can I save or share the result?', answer: 'That depends on the options provided by the tool and the destination where you plan to use the result. Copy or export only after checking that the output is complete and appropriate.' },
      { question: 'Is it safe to enter private information?', answer: 'Avoid entering passwords, payment details, confidential records or sensitive personal information. Before using any online service with non-public data, review the page’s privacy information and confirm where processing takes place; do not assume every website or third-party service handles data the same way.' },
    ],
    developer: [
      { question: `What input should I test with the ${name}?`, answer: 'Begin with a small, representative sample that includes ordinary values and likely edge cases. Check the format expected by the tool before pasting production data.' },
      { question: 'Does a successful result mean my code or data is production-ready?', answer: 'No. A conversion or validation result does not prove security, compatibility, performance or correctness in your application. Test the output in the target runtime and review relevant edge cases.' },
      { question: 'Can I paste confidential source code or data?', answer: 'Do not submit secrets, credentials, customer data or proprietary material unless you have verified the data-handling requirements. Use sample or sanitized data whenever possible.' },
    ],
    ai: [
      { question: `What tasks is ${name} best suited to?`, answer: `${tool.summary} The best fit depends on the features currently available to your account, the quality of your instructions and the task you need to complete.` },
      { question: 'Is there a free plan?', answer: 'Plans, trials, regional availability and usage limits can change. Check the provider’s official pricing and account pages for current details before relying on a feature.' },
      { question: 'Can I trust everything the AI produces?', answer: 'No. AI output can be inaccurate, incomplete, biased or out of date. Verify important claims against reliable sources, review generated code and check usage rights before publishing generated material.' },
    ],
  };
  return byCategory[tool.category];
}

const PRACTICE: Record<string, { task: string; input: string; expected: string; next: string; nextLabel: string }> = {
  'pdf-to-image-converter': {"task":"Convert one page of a non-confidential PDF.","input":"A two-page sample PDF; page 2; PNG; standard scale.","expected":"A preview for the selected page and a downloadable PNG appear, or a clear message explains why the document could not render.","next":"image-to-pdf","nextLabel":"Combine images into a PDF"},
  'word-to-pdf-converter': {"task":"Test with a small text-only Word document.","input":"A DOCX containing “Meeting notes” and a short paragraph.","expected":"The text appears and can be edited. The print view includes that text without the original styling.","next":"online-notepad","nextLabel":"Edit plain-text notes"},
  'photo-collage-maker': {"task":"Create a simple grid with four photos.","input":"Four photos; two-column grid; medium spacing; white background.","expected":"A 1200×1200 collage preview and a PNG download are created.","next":"image-to-pdf","nextLabel":"Create a photo PDF"},
  'gpa-calculator': {"task":"Compare two three-credit courses.","input":"Course 1: A, 3 credits. Course 2: B, 3 credits.","expected":"6 credits, 21 grade points, GPA 3.50.","next":"flashcard-study","nextLabel":"Review course concepts"},
  'english-vocabulary-quiz': {"task":"Complete a ten-question practice round.","input":"Answer each question using its definition or context.","expected":"Each selection shows an explanation, and the round ends with a score out of ten.","next":"flashcard-study","nextLabel":"Create vocabulary flashcards"},
  'sudoku': {"task":"Start an easy puzzle and practice one logical placement.","input":"Inspect a row, column and 3×3 box; enter one candidate.","expected":"Given cells remain locked, and Check board tells you whether any entered values differ from the solution.","next":"memory-game","nextLabel":"Play a memory matching game"},
  'memory-game': {"task":"Reveal a pair and observe the move count.","input":"Choose six pairs, then select two different hidden cards.","expected":"The move count increases by one. A match remains visible; a mismatch can be hidden.","next":"sudoku","nextLabel":"Try a number puzzle"},
  'online-notepad': {"task":"Type a three-word note.","input":"Meet at noon","expected":"Three words, twelve characters, one line.","next":"word-counter","nextLabel":"Check text statistics"},
  'calendar-generator': {"task":"Check a leap-year calendar.","input":"February 2028; Monday start.","expected":"29 days, with February 1 in the Tuesday column.","next":"daily-task-planner","nextLabel":"Make a daily task list"},
  'signature-maker': {"task":"Create a test image from your own sample marks.","input":"Draw a small test mark; choose dark ink and medium width.","expected":"The mark appears, and Download transparent PNG becomes available.","next":"image-to-pdf","nextLabel":"Convert your images to PDF"},
  'mortgage-calculator': {"task":"Compare two fixed-rate loan terms with the same property and expenses.","input":"Home 300000; down 60000; rate 6%; 30 years; annual taxes 3000; insurance 1200; HOA 50; mortgage insurance 0.","expected":"Principal and interest about $1,438.92 per month; combined estimated monthly total about $1,838.92.","next":"rental-cash-flow-calculator","nextLabel":"Model rental income and expenses"},
  'savings-goal-calculator': {"task":"Work out the deposit for the sample goal.","input":"Goal 10000; current balance 1000; monthly deposit 300; months 24; rate 0.","expected":"Required monthly deposit $375; projected balance $8,200; shortfall $1,800.","next":"daily-task-planner","nextLabel":"Plan regular budget tasks"},
  'debt-payoff-calculator': {"task":"Compare a no-interest debt with an optional extra payment.","input":"Balance 1200; interest 0%; monthly payment 100; extra 20.","expected":"Base payoff 12 months; extra-payment payoff 10 months; time saved 2 months and interest saved $0.","next":"savings-goal-calculator","nextLabel":"Make a savings plan"},
  'fuel-cost-calculator': {"task":"Calculate fuel cost for a return journey.","input":"Miles / US gallons; 300 miles; 30 MPG; $3.50 per gallon; one trip; select return journey.","expected":"600 miles, 20 US gallons and $70.00 in fuel costs before other expenses.","next":"car-payment-calculator","nextLabel":"Estimate vehicle financing"},
  'car-payment-calculator': {"task":"Check a zero-interest financing scenario with trade-in equity.","input":"Price 30000; taxes and fees 2500; cash down 5000; trade-in 4000; payoff 1000; rate 0%; months 60.","expected":"Amount financed $24,500; estimated monthly payment $408.33 with no interest, subject to final payment rounding.","next":"fuel-cost-calculator","nextLabel":"Estimate fuel expense"},
  'wholesale-deal-calculator': {"task":"Evaluate the sample property and then include your costs.","input":"ARV 250000; repairs 40000; fee 10000; rule 70%; proposed offer 120000; own costs 2000.","expected":"Investor ceiling $135,000; maximum seller offer $125,000; gross spread $15,000; conditional net at ceiling $13,000, assuming a transaction at that price.","next":"renovation-budget-planner","nextLabel":"Build an itemized repair budget"},
  'house-flip-profit-calculator': {"task":"Recreate the initial example and lengthen the project.","input":"Resale 250000; purchase 120000; repairs 40000; closing 5000; holding 1200 per month; 6 months; sale cost 6%; other 3000. Then change months to 9.","expected":"Initial projected profit $59,800. Adding three months incurs $3,600 more modeled costs, reducing the projected profit to $56,200.","next":"wholesale-deal-calculator","nextLabel":"Compare a wholesale offer scenario"},
  'rental-cash-flow-calculator': {"task":"Check how an additional vacancy allowance changes the cash-flow estimate.","input":"Rent 1800; vacancy 5%; loan 900; operating expenses 400; reserve 150; cash invested 40000. Change vacancy to 10%.","expected":"At 5%, monthly cash flow is $260. At 10%, it is $170. These are modeled amounts, not a forecast.","next":"house-flip-profit-calculator","nextLabel":"Compare a resale project instead"},
  'renovation-budget-planner': {"task":"Work out the range from the three example items.","input":"Flooring 2500–4000; painting 1500–2500; kitchen 5000–8000; contingency 10%.","expected":"Low estimate $9,900; high estimate $15,950, including the selected contingency.","next":"wholesale-deal-calculator","nextLabel":"Use the repair estimate in a property scenario"},
  'resume-builder': {"task":"Enter sample content and check the live preview.","input":"Name: Alex Morgan; headline: Customer service specialist; skills: Scheduling, spreadsheets.","expected":"The preview shows the name, headline and skills. Empty sections are omitted. The text download contains only the entered details.","next":"daily-task-planner","nextLabel":"Plan your job applications"},
  'habit-tracker': {"task":"Set up two sample habits and check the weekly totals.","input":"Read: Monday and Tuesday. Organize desk: Wednesday.","expected":"Three out of fourteen habit-days completed. Read shows 2/7 and Organize desk shows 1/7.","next":"focus-timer","nextLabel":"Make time for a habit"},
  'grocery-list': {"task":"Make a three-item sample shopping list.","input":"Apples (6), Milk (1 carton), Rice (1 kg). Mark Milk as bought.","expected":"Two items remain to buy, one is bought; To buy shows Apples and Rice.","next":"discount-calculator","nextLabel":"Check a store discount"},
  'bill-splitter': {"task":"Check a split with an indivisible final cent.","input":"Amount: 10.00; tip: 0%; people: 3; currency: USD.","expected":"Total $10.00. One person pays $3.34, and two people pay $3.33. The shares add to exactly $10.00.","next":"percentage-calculator","nextLabel":"Work out another percentage"},
  'math-practice': {"task":"Complete a ten-question adaptive challenge.","input":"Start at Beginner; answer five questions correctly and finish the round.","expected":"The score is 5/10, Level 2 becomes available, and Next challenge starts the Easy round. Four correct answers would keep you at Beginner.","next":"flashcard-study","nextLabel":"Practice with your own flashcards"},
  'focus-timer': { task: "Try a short focus session.", input: "Focus mode, session length 1 minute.", expected: "After one minute, the timer shows 00:00 and the completed focus count is one.", next: "daily-task-planner", nextLabel: "Plan your next tasks" },
  'flashcard-study': { task: "Create two cards and repeat the one you miss.", input: "Largest planet | Jupiter\n7 × 8 | 56", expected: "Mark the first known, then the second Study again. One card remains. Mark it known to complete the deck.", next: "focus-timer", nextLabel: "Start a focused study session" },
  'typing-speed-test': { task: "Try the everyday passage and correct any mistakes before finishing.", input: "Select Everyday and type the entire displayed passage.", expected: "At completion the progress count equals the passage length; if every character matches, accuracy is 100%.", next: "flashcard-study", nextLabel: "Practise with flashcards" },
  'daily-task-planner': { task: "Create three tasks, then complete two.", input: "Review notes (Normal); send a draft (High); prepare bag (Normal).", expected: "The counters show three tasks, two completed and one remaining. Select Open to see the unfinished task.", next: "focus-timer", nextLabel: "Focus on your next task" },
  'seller-profit-calculator': { task: 'Check the impact of an unexpected shipping increase.', input: 'Selling price: $20; product: $5.50; shipping: $6; ads: $2; fixed fee: $0.30; percentage fee: 3%; allowance: 5%. Then increase shipping to $9.', expected: 'Contribution drops from $4.60 (23%) to $1.60 (8%). The price is unchanged, but the extra $3 shipping is deducted from every order.', next: 'percentage-calculator', nextLabel: 'Check the change in margin' },
  'word-counter': { task: 'Check a short announcement against a five-word limit.', input: 'Bring your notebook on Monday.', expected: 'Five words. Adding “please” makes six, so revise before submitting.', next: 'text-diff-checker', nextLabel: 'Compare your original and revised announcement' },
  'text-diff-checker': { task: 'Review a change to an appointment before sending it.', input: 'Original: Meet on Tuesday at 9.\nRevised: Meet on Thursday at 10.', expected: 'The day and hour both changed. Verify both against the calendar; highlighting alone cannot confirm which version is correct.', next: 'word-counter', nextLabel: 'Check the length of your final message' },
  'random-number-generator': { task: 'Assign one of six numbered discussion topics.', input: 'Minimum: 1; maximum: 6; quantity: 1.', expected: 'Every result must be an integer from 1 through 6. Repeated results across separate runs are normal.', next: 'percentage-calculator', nextLabel: 'Calculate the share of topics selected' },
  'percentage-calculator': { task: 'Check a change in a weekly budget.', input: 'Original: 80; new: 100.', expected: '25% increase. Reversing the inputs gives a 20% decrease, because the baseline changes.', next: 'discount-calculator', nextLabel: 'Compare a sale price' },
  'json-formatter': { task: 'Find a syntax error in a sample configuration.', input: '{"enabled":true,"count":3,}', expected: 'Invalid JSON because of the trailing comma. Remove it and format again; the boolean and number should retain their types.', next: 'text-diff-checker', nextLabel: 'Compare the corrected configuration' },
  'discount-calculator': { task: 'Compare a sale with a fixed spending limit.', input: 'Original price: 80; discount: 25%.', expected: 'Savings: 20; sale price: 60 before taxes and shipping. A budget of 60 may still be insufficient at checkout.', next: 'percentage-calculator', nextLabel: 'Check the percentage savings independently' },
};

export function UtilityRoute({slug}:{slug:string}) {
  const tool=findTool(slug);
  if(!tool||tool.category==='ai')throw new Error('Tool route is missing its catalog entry.');
  return <ToolPage tool={tool}/>;
}

export function ToolPage({ tool }: ToolPageProps) {
  useDocumentMeta({
    title: `${tool.name} — Free Online Tool | HABARI`,
    description: `${tool.description} Read the step-by-step instructions, practical example, limitations and answers to common questions.`,
  });

  const practice = PRACTICE[tool.slug];
  const learningGuides = LEARNING_GUIDE_INDEX.filter(guide => guide.tools.some(([slug]) => slug === tool.slug));
  const Icon = tool.icon;
  const Tool = tool.component;
  const categoryLabel = CATEGORIES.find((category) => category.id === tool.category)?.name ?? '';
  const style = CATEGORY_HERO[tool.category];
  const fallbackGuide = getFallbackGuide(tool);
  const guideFaqs = TOOL_GUIDE_DETAILS[tool.slug]?.faqs ?? getFallbackFaqs(tool);
  const workflow=workflowFor(tool.slug);
  const isGame=workflow?.id==='games'&&tool.slug!=='random-number-generator'&&tool.slug!=='choice-wheel';
  const related=relatedUtilitySlugs(tool.slug).map(findTool).filter((item):item is ToolDefinition=>Boolean(item));
  const theme=workflow?{'--tool-accent':workflow.accent,'--tool-wash':workflow.wash} as CSSProperties:undefined;

  return (
    <div>
      <div data-category={tool.category} data-workflow={workflow?.id} style={theme} className="habari-tool-hero border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-9">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600 sm:text-sm">
              <li><Link to="/" className="hover:text-primary-700 hover:underline">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
              <li>{isGame ? <Link to="/games" className="hover:text-primary-700 hover:underline">Free Games</Link> : <Link to="/tools" className="hover:text-primary-700 hover:underline">All Tools</Link>}</li>
              <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
              <li aria-current="page" className="font-semibold text-navy-900">{tool.name}</li>
            </ol>
          </nav>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-5 sm:mt-8">
            <div className="flex min-w-0 flex-1 basis-full items-start gap-3 sm:basis-auto sm:gap-5">
              <span className="habari-tool-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white sm:h-16 sm:w-16 sm:rounded-[1.3rem]">
                <Icon className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <Link to={workflow?'/tools?workflow='+workflow.id:'/tools?category='+tool.category} style={workflow?{color:workflow.accent}:undefined} className={`inline-block text-xs font-bold uppercase tracking-[0.14em] hover:underline ${style.eyebrow}`}>{workflow?.label??categoryLabel}</Link>
                <h1 className="mt-1 text-[1.85rem] font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">{tool.name}</h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 sm:mt-3 sm:text-base sm:leading-7">{tool.summary}</p>
              </div>
            </div>
            {isGame && <Link to={'/guides#game-guide-'+tool.slug} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2 text-sm font-semibold text-indigo-700 hover:border-indigo-300"><BookOpen className="h-4 w-4" aria-hidden="true" /> Strategy &amp; worked example</Link>}
            <a href="#tool-guide-title" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:border-indigo-300 hover:text-indigo-800"><BookOpen className="h-4 w-4" aria-hidden="true" /> Guide &amp; examples</a>
          </div>
        </div>
      </div>

      <section className="relative mx-auto -mt-6 max-w-6xl px-4 pb-12 sm:-mt-8 sm:px-6">
        <div className="habari-workspace rounded-[1.65rem] p-4 sm:p-8">
          {typeof window === 'undefined' ? (
            <p className="text-slate-600">Read the instructions and worked example below. Enable JavaScript to use the interactive tool; calculations and generated values run on your device.</p>
           ) : <Suspense fallback={<p role="status" className="text-slate-600">Loading interactive tool…</p>}><div data-testid="habari-interactive-tool"><Tool /></div></Suspense>}
        </div>

        {workflow&&related.length>0&&<nav aria-label="Continue this workflow" className="habari-paper mt-5 rounded-2xl p-4 sm:p-5" style={theme}>
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="flex items-center gap-2 text-sm font-bold text-slate-900"><Compass size={17} style={{color:workflow.accent}} aria-hidden="true"/> Continue with {workflow.label.toLowerCase()}</h2><Link to={'/tools?workflow='+workflow.id} className="text-sm font-semibold text-indigo-700 hover:underline">View collection <ArrowRight className="inline h-4 w-4" aria-hidden="true"/></Link></div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{related.map(item=><Link key={item.slug} to={'/tools/'+item.slug} className="habari-related-link min-w-0 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50"><item.icon size={18} className="shrink-0 text-indigo-700" aria-hidden="true"/><span className="min-w-0 flex-1">{item.name}</span><ArrowRight size={15} className="shrink-0 text-slate-500" aria-hidden="true"/></Link>)}</div>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-100 pt-3"><span className="text-xs font-semibold text-slate-500">Independent AI guides:</span>{workflowGuidePicks(workflow.id).map(item=><Link key={item.slug} to={'/tools/'+item.slug} className="text-xs font-semibold text-indigo-700 hover:underline">{item.name}</Link>)}</div>
        </nav>}

        {practice && (
          <section className="habari-paper mt-8 rounded-[1.5rem] p-5 sm:p-8" aria-labelledby="practice-title">
            <h2 id="practice-title" className="text-xl font-bold text-navy-900">Try a worked exercise</h2>
            <p className="mt-3 text-slate-700">{practice.task}</p>
            <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-slate-100 p-4 text-sm text-slate-800">{practice.input}</pre>
            <p className="mt-3 text-sm text-slate-600">Enter the sample in the tool above, then check your result.</p>
            <details className="mt-4 rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-semibold text-navy-900">Reveal expected result</summary>
              <p className="mt-3 leading-relaxed text-slate-700">{practice.expected}</p>
            </details>
            <Link to={`/tools/${practice.next}`} className="mt-5 inline-block font-semibold text-primary-700 hover:underline">{practice.nextLabel}</Link>
          </section>
        )}

        <AdSlot className="mt-12" />

        <section className="habari-paper mt-10 rounded-[1.5rem] p-5 sm:p-8" aria-labelledby="tool-guide-title">
            <div className="max-w-4xl">
              <h2 id="tool-guide-title" className="scroll-mt-24 text-2xl font-bold tracking-tight text-navy-900">How to use the {tool.name}</h2>
              <p className="mt-4 leading-relaxed text-slate-700">{TOOL_GUIDES[tool.slug]?.intro || TOOL_GUIDE_DETAILS[tool.slug]?.overview || fallbackGuide.intro}</p>
              <h3 className="mt-7 text-lg font-bold text-navy-900">Step-by-step instructions</h3>
              <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed marker:font-bold marker:text-indigo-700 text-slate-700">
                {(TOOL_GUIDES[tool.slug]?.steps || fallbackGuide.steps).map((step) => <li key={step}>{step}</li>)}
              </ol>
              <h3 className="mt-7 text-lg font-bold text-navy-900">Practical example</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{TOOL_GUIDES[tool.slug]?.example || TOOL_GUIDE_DETAILS[tool.slug]?.example || fallbackGuide.example}</p>
              <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="font-bold text-amber-950">Important notes and limitations</h3>
                <p className="mt-2 text-sm leading-6 text-amber-950/85">{TOOL_GUIDES[tool.slug]?.note || TOOL_GUIDE_DETAILS[tool.slug]?.check || fallbackGuide.note}</p>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-navy-900">Frequently asked questions</h3>
                <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-4 sm:px-5">
                  {guideFaqs.map((faq) => (
                    <details key={faq.question} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-navy-900 marker:content-none">
                        <span>{faq.question}</span>
                        <span aria-hidden="true" className="text-primary-700 transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
        </section>

        <div className="mt-8 empty:hidden"><EditorialWorksheet slug={tool.slug} /></div>

        {learningGuides.length > 0 && <section className="habari-paper mt-8 rounded-2xl p-5 sm:p-8" aria-labelledby="learning-guides-title"><h2 id="learning-guides-title" className="text-xl font-bold text-navy-900">Learn with a detailed guide</h2><ul className="mt-4 space-y-3">{learningGuides.map(guide => <li key={guide.slug}><Link className="font-semibold text-indigo-700 underline" to={'/guides/' + guide.slug}>{guide.title}</Link><p className="mt-1 text-sm leading-6 text-slate-600">{guide.description}</p></li>)}</ul></section>}
        {related.length > 0 ? (
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-bold text-navy-900">Related tools for {workflow?.label.toLowerCase()??categoryLabel.toLowerCase()}</h2>
              <Link to={workflow?`/tools?workflow=${workflow.id}`:`/tools?category=${tool.category}`} className="text-sm font-semibold text-primary-700 hover:text-primary-800">
                Browse similar tools
              </Link>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}><ToolCard tool={item} /></li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
    </div>
  );
}
