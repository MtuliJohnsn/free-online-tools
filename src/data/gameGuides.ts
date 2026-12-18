// Original practice examples for HABARI’s existing games; positions are illustrative, not fixed game levels.
export const GAME_GUIDES = [
  {
    "slug": "chess",
    "name": "Chess",
    "group": "Board & strategy",
    "mode": "Solo or local two-player",
    "summary": "Play a full board game against a computer opponent or someone beside you.",
    "strategy": "Before moving, look for checks, captures and threats for both sides. Develop pieces and inspect whether your intended destination is attacked. A material gain is not useful if it leaves your king exposed.",
    "exercise": "Choose Two players and make e2–e4, e7–e5, g1–f3. The knight on f3 attacks the pawn on e5; Black can defend with b8–c6. Try the line, then undo it and explain which squares each knight controls.",
    "check": "The board should alternate turns, accept only legal moves and highlight legal destinations after selecting a piece. The computer is a lightweight practice opponent, not a rated opponent."
  },
  {
    "slug": "tic-tac-toe",
    "name": "Tic-Tac-Toe",
    "group": "Board & strategy",
    "mode": "Solo or local two-player",
    "summary": "Make three marks in a line before your opponent does.",
    "strategy": "Check for an immediate winning move first. If there is none, block an opponent’s two-in-a-row. Look for a fork: a move that creates two separate winning opportunities.",
    "exercise": "In two-player mode, number positions like a keypad reading left to right from the top, 1–9. Play X at 1, O at 5, X at 9, O at 3. X must block O’s diagonal 3–5–7 by playing 7, which also creates two threats.",
    "check": "After X plays 7, X threatens 4 (the left column) and 8 (the bottom row). O can block only one. If O plays 4, X wins at 8; if O plays 8, X wins at 4."
  },
  {
    "slug": "four-in-a-row",
    "name": "Four in a Row",
    "group": "Board & strategy",
    "mode": "Solo or local two-player",
    "summary": "Drop tokens into a column and connect four horizontally, vertically or diagonally.",
    "strategy": "Read the board from its bottom upward: a winning square is only playable if spaces beneath it are occupied. Check whether your move lets the other player land a token directly above it to complete a line.",
    "exercise": "Use two-player mode. Count columns 1–7 from left to right. Play amber at 4, blue at 1, amber at 4, blue at 2, amber at 4. Blue must choose column 4 to block the next amber token.",
    "check": "The three stacked amber tokens threaten a vertical win. If Blue chooses another column and Amber then plays 4, Amber wins. Reset and try the blocking defense."
  },
  {
    "slug": "sudoku",
    "name": "Sudoku",
    "group": "Logic & puzzles",
    "mode": "Solo, untimed",
    "summary": "Fill a nine-by-nine grid with digits using row, column and box constraints.",
    "strategy": "Start with rows or columns that already have many clues. Write down possible digits for an empty cell and eliminate digits present in its row, column or box. A single remaining candidate is a logical placement.",
    "exercise": "Imagine a row containing 1, 2, 3, 4, 5, 6, 8 and 9 with one blank. The row requires 7. Before placing it, check the column and three-by-three box. If either already contains 7, your earlier entries contain a conflict.",
    "check": "In HABARI, try Easy, choose one blank and explain your deduction before entering it. Check board verifies entries and Hint fills a cell; reserve hints for positions you cannot solve."
  },
  {
    "slug": "sliding-puzzle",
    "name": "Sliding Tile Puzzle",
    "group": "Logic & puzzles",
    "mode": "Solo, untimed",
    "summary": "Move adjacent tiles into the blank space to arrange fifteen numbers in order.",
    "strategy": "Treat the blank as a movable workspace. Complete the top row first, then the next row, moving the blank around unfinished tiles instead of repeatedly disturbing solved rows. Leave space to rearrange final pairs.",
    "exercise": "On paper, start with the final row 13, blank, 14, 15 and the other rows correct. Slide 14 into the blank and then 15 into the new blank. This miniature example uses the same legal adjacency rule as the game.",
    "check": "The resulting row is 13, 14, 15, blank in two legal slides. In a new randomized board, count only moves that actually slide an adjacent tile; the exact solution length varies."
  },
  {
    "slug": "minefield-puzzle",
    "name": "Minefield Puzzle",
    "group": "Logic & puzzles",
    "mode": "Solo, untimed",
    "summary": "Reveal safe squares and infer hidden hazards from adjacent number clues.",
    "strategy": "Translate every numbered cell into a count of neighboring hazards, including diagonals. If all its remaining hidden neighbors must be hazards, flag them. If its required hazard count is already accounted for, the other hidden neighbors are safe, assuming your flags are correct.",
    "exercise": "Suppose a revealed 2 has exactly two unopened neighbors A and B and no other adjacent hazards. Both A and B must contain hazards. A different revealed 1 touches A and a hidden square C, but not B. Its one hazard is already accounted for by A.",
    "check": "C must be safe under those assumptions. Try applying the same reasoning to the game’s eight-by-eight board. Not every randomized position can necessarily be solved without a guess."
  },
  {
    "slug": "memory-game",
    "name": "Memory Game",
    "group": "Logic & puzzles",
    "mode": "Solo, untimed",
    "summary": "Reveal and match identical symbols while keeping track of their locations.",
    "strategy": "Use a consistent order rather than opening cards at random. Associate each revealed picture with a position, and match a known pair as soon as both positions are available. Record your own move count if you want to compare rounds.",
    "exercise": "Imagine cards 1 and 2 reveal a star and a cup. Hide them. Cards 3 and 4 then reveal a cup and a tree. Hide them and choose cards 2 and 3 to match the known cups.",
    "check": "That match occurs on the third pair attempt. In the actual game, choose Hide cards after a mismatch, and compare attempts only between rounds with the same number of pairs. It is a recreational game, not a memory assessment."
  },
  {
    "slug": "chase-game",
    "name": "Crystal Chase",
    "group": "Arcade & reaction",
    "mode": "Solo, turn-based",
    "summary": "Collect crystals while avoiding a chaser that moves toward you.",
    "strategy": "Use each turn to check distance and available escape routes. Estimate Manhattan distance by adding horizontal and vertical separation. Avoid a shortcut that gives the chaser a chance to close the distance near a boundary.",
    "exercise": "Imagine you are at row 2, column 2, the chaser at row 2, column 5 and a crystal at row 4, column 2. Moving down brings you closer to the crystal and increases your immediate separation from the chaser from three to four squares.",
    "check": "This is a hypothetical grid exercise, not a fixed level. The chaser moves every second turn initially and every turn after five crystals, so recalculate distance after both pieces move."
  },
  {
    "slug": "trail-garden",
    "name": "HABARI Snake (Trail Garden)",
    "group": "Arcade & reaction",
    "mode": "Solo, real-time",
    "summary": "Collect orbs and steer a growing trail away from walls and itself. Choose four difficulty levels and beat your own best score.",
    "strategy": "Plan turns before reaching the wall, particularly when the trail becomes long. Favor routes with open space after the next orb rather than tight corners. Use Pause if you need to read the controls or take a break.",
    "exercise": "Imagine the trail is moving east along a row with two empty cells before the right wall. Instead of continuing into the boundary, plan a turn north or south on an empty cell while checking that the next cell is not occupied by the trail.",
    "check": "The move must be perpendicular, not a direct reversal. In the live game use keyboard arrows, WASD, swipes or on-screen controls. The pace increases as you collect orbs, so plan early. Compare scores within the same difficulty level; best scores are saved on your device."
  },
  {
    "slug": "reaction-test",
    "name": "Reaction Time Game",
    "group": "Arcade & reaction",
    "mode": "Solo, timed",
    "summary": "Wait for the signal and tap promptly, then compare recent valid attempts.",
    "strategy": "Use the same device and input method for a fairer comparison. Sit comfortably, start the attempt, and wait for the text signal rather than guessing when it will change. Discard an early tap instead of treating it as a fast result.",
    "exercise": "Suppose your five valid readings are 280, 310, 265, 295 and 350 milliseconds. The sum is 1,500 milliseconds and the average is 300 milliseconds. If the 265 reading was valid, it is the best of these five.",
    "check": "The tool retains up to ten recent valid attempts for its displayed best and average. Different screens and input devices add latency; these readings are for recreation and should not be interpreted as a health or ability assessment."
  }
] as const;

export const GAME_GROUPS = ['Board & strategy', 'Logic & puzzles', 'Arcade & reaction'] as const;
