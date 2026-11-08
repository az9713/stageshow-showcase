# Stageshow showcase: 13 scenes

Each scene is in `showcase/examples/<name>/`, and its posters are in `showcase/film/<name>/`.
**Based on** means the builder copied a repo example folder as the starting point, as the Stageshow workflow
asks (step 4), then replaced its look, content and story. **From scratch** means the builder used only the kit
(`showcase/kit/`) and the reference rules. It did not copy or read the code of any example. It only filmed some
examples as images to compare quality.

All 13 use one dark look: orange marks the one focal item, and teal marks an "ok" state. Each has a separate
narrow design for 358 px wide, and each passes `film.mjs --gate` at full width and at 390.

## Based on a repo example

| Scene | Started from | Features showcased |
|---|---|---|
| `intake-hero` | `hero-demo` | Animated hero, 720 × 340. A file-browser window with a terminal satellite in front of it. A command is typed with a caret. Progress lines stream in. New file rows push the rows below them down. A `sources.txt` block opens to its full height. A teal status line is the payoff. The reset clears the terminal, and the added items leave in reverse order. |
| `platform-bento` | `bento` (dark look from `dark-bento`, `ruled-bento`) | A still feature grid of 5 tiles. Each tile is its own stage at the tile's width. The hero tile is a slash-command picker with one selected row. Window chrome appears on one tile only. It also shows a toggle list, a JSON fragment, a terminal panel that runs off the tile edges, and a connector diagram. The narrow design stacks the tiles. |
| `audit-chart` | `chart-scrub` | Chart scrub, with the line chart changed to columns. The pointer moves from bar to bar. The bar under it lights orange, and the headline number rolls digit by digit to that bar's value while the rule name and detail change. Browser chrome. |
| `brain-answer` | `ai-chat` | An AI chat answer. The question is typed and sent as a bubble, then "Thinking". A tool-call row, which the example does not have, resolves with a teal check. The answer streams in and grows in height, with inline color swatches. Source chips come last. A click on "New chat" resets the loop. |
| `memory-row` | `window-row` | A still row of 3 terminals at one height. The center one is in focus by depth. The stage cuts the side windows only through filler, so no word is cut. The same memory card repeats in each window. |
| `skill-install` | `hero-demo` (terminal pattern from `intake-hero`) | A terminal hero. A command is typed at a shell prompt. Spinner marks change to ticks. Security-scan rows arrive one after another. Result lines land. A slash-command picker opens as a satellite and filters to `/stageshow`. The reset closes the picker with Esc and clears the terminal. |

## From scratch

| Scene | Features showcased |
|---|---|
| `context-meter` | A context meter in a status strip: a bar and a rolling count from 120k to 204k that turns orange past a limit. A notice slides in. Typed commands. A `HANDOFF.md` satellite card waits set back, then comes forward at the payoff. `/clear` makes the lines leave one after another and rolls the meter down to 18k. |
| `hook-block` | A blocked action. The proposed command is struck through in place, not swapped. A hook row gives the reason. The corrected command runs and gets a teal result. A `settings.json` satellite comes forward when the block happens. |
| `graph-grow` | A growing graph. File chips fly from a list onto a canvas and become nodes. Edges draw between them. Node and edge counts roll up. One hub node grows, lights orange and gets a pinned label. The reset shrinks the nodes away. |
| `review-fix` | A code review. A diff with line numbers. A finding card drops in under its line. The fix inserts a red removed line and a green added line, and the rows below move to make room. The badge changes in place from "High" to "Fixed". A key press starts the reset. |
| `video-slices` | A media timeline. A playhead sweeps the recording. Slice markers drop at 40-minute marks. Chapter titles stream into chips, and each slice goes from orange (in progress) to a teal tick. The narrow design changes to a chapter list. |
| `builder-board` | A parallel-job board. Rows change state from queued to building, filming and passed, each with a progress meter. A header chip keeps the count of active jobs at 3. Orange marks the row that changed last. A "Run again" button press resets the loop. |
| `ste-rewrite` | A text rewrite. The selection grows under the I-beam cursor. A long sentence is replaced, as moving text, by two short ones. Word counters roll from 36 / 25 to 17 / 25 and 11 / 25. Keyboard shortcuts show as keycaps. |
