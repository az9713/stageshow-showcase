# Rehearsal: platform-bento
Gold: `bento` (kept: hero and strip at full width, hero across then pairs in a docs column, one column below 600; one Stage per tile at its measured slot width, 1:1; copy as page HTML, run-in title + gray line, 17px, top of tile; pictures pinned to the tile bottom and cropped by the tile). Dark treatment from `dark-bento` and `ruled-bento` (surface steps on a dark ground, one lit accent, mono only for commands, config and agent names).
Changed: content is a developer's Claude Code platform (5 tiles below); every tile is still (no script, no play); the picture height is the room under each tile's copy less one 28px gutter (measured), so the picture starts one gutter under its copy at every width. The Plugins picture alone is fixed at 220px so its list is cut mid-row at every width.

| Tile | Span (wide) | Kind | The one thing |
|---|---|---|---|
| Skills | 2 x 1 | Hero UI (chromeless) | the slash picker, `/daily-source-intake` lit in orange with its description |
| Hooks | 1 x 1 | Object | a terminal panel one gutter under the copy, off the right and bottom edges: filler session lines above (as many as the room holds at a 20px pitch), the hook output last and lit, one gutter above the tile bottom |
| Plugins | 1 x 1 | Window | `ponytail` and `opus55-kit`, each with an enabled Toggle |
| MCP servers | 1 x 1 | Snippet | `.mcp.json`, server keys `"kb"` and `"serena"` brightest |
| Subagents | 1 x 1 | Diagram | `orchestrator` to `builder`, `reviewer`, `fixer` with kit Connectors (step route) |

Beats: none (a still). The poster is the frame.
Captured: widths 1132 viewport (grid 1100 + 16px gutter, 3 columns; the poster), 1280 (gate sheet), 760 (2 columns), 390 (one column, tiles 358 wide); dark look only (the brief's shared look); `--still --gate` at 1132, 760, 390; `--gate` sheet at 1132 and 390 (re-run after the toggle change). Typecheck: `npm run typecheck` clean.
Gate: `rehearsal passed` on `--gate` at 1280 and at 390, and on `--still --gate` at 1132, 760 and 390 (all after the last edit).
Film:
- `touching: span.pb-typed "/" is 1px from span.ss-term__caret` (candidate, not a gate line) → stands. The kit `Caret` is a terminal block caret in the next character cell after the typed `/`, as in the real Claude Code input; a gap would read as a space typed after the slash (craft.md: a terminal is a character grid).
- `near-tangent: div.ss-row sits 2px from the stage's bottom edge` (Plugins, earlier run) → fixed: a filler section label above the rows and a fixed 220px picture, so the third row is cut near its middle.
- `uneven gutters` and `loose stack` (Hooks, earlier runs) → fixed: the hook output now sits in a panel that bleeds off the right and bottom; event label and message lines are 18px apart.
- Empty band of about 380px (image px) between the Hooks copy and the strip (team-lead, from poster.png) → fixed: the strip became the bleeding terminal panel above, filled with filler session lines; compact Hooks row 230 → 300px so the panel has lines at 390.
Review (fresh-eye subagent, frames still-1280/760/390 beside gold.png): 
1. All five tiles are mono UI panels, no stat/statement/object kind → not changed: the brief fixes the five kinds and has no real figure for a stat. (A calm, filler-free Hooks strip was tried, then replaced on team-lead's call because it left a void.)
2. Hero input box stopped ~62px short of the tile edge while the panel bled → fixed: the input runs off with the panel.
3. Window chrome on Plugins, not on the hero (bento.md rule 3) → stands: the brief names Plugins the window tile; still one chrome in the grid.
4. Hooks mostly gray bars where the eye lands → bars removed, then restored on team-lead's call as filler session lines above the lit hook line, inside a panel, below the copy rather than under it at the eye's landing point.
5. Orange on the toggles competes with the hero → fixed on the lead's decision: enabled toggles are neutral slate.
6. Plugins row dividers drew as rounded card tops → fixed: dividers removed.
One difference vs gold `bento`: gold has an inverted display-size stat beside its hero; this grid has no display-size mark.
Assumptions:
- One window chrome in the grid, on Plugins as the brief names it, not on the hero (bento.md rule 3 says "on the hero"; the brief's tile kinds win). The hero is a chromeless component on a sunken terminal ground.
- Hook line (a deviation from the brief's "one line"): `SessionStart  PONYTAIL MODE ACTIVE — level: full` is 48 monospace characters, about 366px at 13px; a 1-column tile at full width is 356px, 300px inside the gutters. The line is set as two lines, `SessionStart` over `PONYTAIL MODE ACTIVE — level: full`, so it stays whole at every width. The tokens are unchanged; the two spaces became a line break.
- Real strings beyond the brief's list: `"mcpServers"` and `{ … }` folds in the `.mcp.json` fragment (the file is not recognizable without its top-level key), and `.mcp.json` as the file label (named in the brief). The `>` prompt sigil and `/` in the picker input.
- Orange is on the hero only (team-lead decision after review item 5): the selected picker row. The enabled Plugins toggles are neutral slate (track #cbd5e1, knob #334155). Connectors, code and the hook panel are neutral slate.
- Root carries the page ground `#0f172a` and a 16px gutter, because the preview page is transparent; in a real host the page supplies both.
Unresolved: none from the gate.
Not checked: `--states --gate` (not applicable: no marks in a still); `--reduced` (no motion to reduce; the Connector lines draw once on mount; they show drawn in the first frame of the wide gate sheet, checked only at sheet scale); `scripts/layout.mjs` on host controls (there are none); a real destination page; the `film: inconclusive` coverage lines on the `--gate` loops are sampling gaps from machine load (174 to 205 gaps over 11 to 12ms across runs), with no motion in the scene to miss.
