# Rehearsal: skill-install
Gold: hero-demo (filmed at `film/skill-install/gold.png`); structure and look taken from its sibling `examples/intake-hero` (same token block, `Window chrome="terminal"`, the 1ch `Mark` cell, `data-snap` only on the typed span and the caret, Cmd+K reverse-stagger reset). Kept: the 720 x 340 stage, corner bleed with a 24px gutter, a `compact` redesign at 358, the poster at the payoff. Changed: the terminal is the hero (no file window); it runs off the right and bottom; its content is pinned to the bottom as a terminal's is, so earlier session lines (bars) fill the top at the opening and scroll up under the title bar (masked over its top 22px) as output arrives; the satellite is a kit `Popover` (the slash-command picker) raised over the terminal's empty lower right, pinned by its top edge; keycaps bottom-right.

Real strings (all exact): window title `claude_stageshow_skill_ai_labs`; command `npx skills add benjitaylor/skills --skill stageshow -a claude-code --copy -y`; scan rows `Gen` `Safe`, `Socket` `0 alerts`, `Snyk` `Low Risk`; results `372 files → .claude/skills/stageshow`, `skills-lock.json written`; `/stageshow` and `Build faux product UI that looks like a real product.` The fetch line repeats `benjitaylor/skills` from the command. Picker neighbors and session history are bars.

Beats: 1 the command typed at Claude Code's bash-mode `!` prompt, Enter keycap ... 2 the fetch line's bar fills and its spinner turns to a dim tick; the three scan rows arrive about 340ms apart, each spinner resolving to its verdict (teal tick with `Safe` and `0 alerts`, dim dash with `Low Risk` in muted ink) ... 3 the two result lines land 260ms apart ... 4 a new `>` prompt; `/sta` typed at 170ms per key: `/` opens the picker with filler rows above and below `/stageshow`, `s` and `st` close the rows above it, the highlight fades onto `/stageshow` (orange name, raised fill) ... payoff held 2.4s. Reset: Esc keycap closes the picker; Cmd+K keycaps fade the typed words and close the run's lines in one reverse stagger (60ms apart), which lets the session history settle back down; the typed state snaps while faded. Loop about 13s.

Captured: widths 720 (wide) and 390 (compact, 358 x 356 stage); dark look only (`theme="dark"`); `--states`; reduced-motion poster at both widths; a picker filter close-up (`--at picker --every 60 --zoom`; frames landed about 200-300ms apart, not 60ms); the reset (`--at clear --every 100`; frames landed about 450-500ms apart, not 100ms). The achieved spacing is wider than requested because other agents filmed on the same machine at the same time.

Gate (all three on the final build, after the last anchor, history and wrap changes): wide `rehearsal passed`; 390 `rehearsal passed`; `--states --gate` `rehearsal passed`. Every run reports coverage `inconclusive` (sampling gaps over 12-14ms, largest 60-97ms) because other agents were filming on the same machine at the same time.

Film:
- `empty pane` x3 (terminal body 92% empty at the opening) -> opening still -> content pinned to the bottom with session history above; cleared.
- `uneven padding` on the picker (bottom 10px against 14px side) -> poster still -> picker padding `4px 4px 8px`; cleared.
- `jump` / `settle snap` 17px at 1.86s (compact only) -> the command soft-wrapping to a second line; the two-line reserve selector (`:first-child`) stopped matching once history lines came first -> class `si-prompt--cmd`; cleared.
- `steps in its box` on the `/stageshow` row as rows above it close -> `will-change: transform` on picker rows; cleared. `settle snap` 0.8px on the picker (compact) did not recur.
- `clipped:` on the top history line, sliced by the terminal body as it scrolls -> deliberate scroll crop under a mask fade -> `data-crop` on the terminal body (as `examples/linear` does).
- `near-empty frames` around 3.1s (before the history existed) -> not seen after the history was added.
- Picker top 5px under the command line -> poster -> content anchor raised 6px (bottom padding 94px), gap now 11px.

Review: no separate fresh-eye reviewer was run (see Not checked).

Assumptions:
- The install runs inside Claude Code's bash mode, so its prompt is `!` and the next prompt is Claude Code's `>`; this keeps the command string exact and explains why slash commands work on the next line. The brief did not say which shell ran it.
- The fetch line (`benjitaylor/skills` with a filling bar) stands for the brief's "short download/progress line"; its words never change, only its mark.
- Cmd+K (macOS Terminal clear) is the reset cause, as in intake-hero. It removes the run's lines but not the earlier session bars above them (the anchor).
- The brief's "comes forward over the terminal's corner" is read as the visible terminal's lower right (wide). Claude Code itself draws its slash-command list under the prompt; compact puts the picker there, because the narrow terminal has no free right side.
- Compact (358) keeps one filler row above `/stageshow` and none below, so the filtered picker clears the bottom-right keycaps. The command soft-wraps at a space at 47 columns (`--skill` / `stageshow -a claude-code --copy -y`); while `stageshow` is typed, the word moves to line 2 when it passes column 47 (inside the `data-snap` span; the gate did not flag it).
- The session history above the command is 7 bar lines and 5 blank lines, kept thin so the opening reads as a quiet earlier session, not a skeleton.

Unresolved: none from the gate.

Not checked: a fresh-eye review (`references/review.md`); live playback in the playground viewer (pause, resume, replay, offscreen return); real-device touch; light theme (not shipped); `scripts/layout.mjs` on a host page; frame-by-frame `--at` passes at 50ms on the fetch and scan beats.
