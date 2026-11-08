# Rehearsal: intake-hero
Gold: hero-demo. Kept: the 720 x 340 stage, one hero window plus a terminal satellite (`<Window chrome="terminal" className="ih-terminal">`) in front of it, a measured `rest` target, the poster at the payoff, a `compact` redesign. Changed: dark set look (ground #0f172a, surfaces #1e293b, borders #334155, orange #fb923c as the one accent, teal #2dd4bf only on the final ok mark); no well plate (the page is the ground); corner bleed with a 24px gutter (hero off the right and bottom); the hero is a sidebar-kind window (file tree in the sidebar, `sources.txt` open in the content column); the terminal's left edge sits on the sidebar's rule and it runs off the bottom; the hero is not `receded`, because the payoff lands in it.

Beats: 1 cursor clicks into the terminal, which comes forward (lifts 6px, lights turn on, the hero's lights go grey) and `/daily-source-intake` is typed, Enter keycap ... 2 one line per source arrives with a spinner, the spinner crossfades to a tick in its own cell ... 3 each tick opens a row in `summaries/` (Collapse), carrying `transcripts` and `sources.txt` down ... 4 the `sources.txt` block opens line by line, with the orange change bar in the gutter ... payoff: `3 summaries written · sources.txt updated` with a teal tick, held 2.4s. Reset: Cmd+K keycaps clear the terminal; the run's additions leave in one reverse stagger (status, lines, block, rows, 50-60ms apart); a click on the editor sends the terminal back. Loop about 12s.

Captured: widths 720 (wide) and 390 (compact, 358 x 390 stage); dark look only (the stage is `theme="dark"`); `--states`; reduced-motion poster at both widths (`--still --reduced`).

Gate: wide `rehearsal passed`; 390 `rehearsal passed`; `--states` `rehearsal passed`. Every run reports coverage `inconclusive` (sampling gaps over 14-19ms, largest gap 85-112ms) because other agents were filming on the same machine at the same time.

Film:
- `touching` (mark 2-4px from the filename) -> poster still -> mark cell widened to 12px with a 9px gap; cleared.
- `framing: ... 342x374, narrower than tall` (compact) -> poster at 390 -> compact hero cut to 290px tall (its foot behind the terminal); cleared.
- `settle snap` on the typed command and caret (6px) -> typing steps per keystroke -> `data-snap` on those two exact nodes only (`.ih-cmd`, `.ih-caret`); cleared.
- `hard edge` on the block's last line -> one tall Collapse cut line 6 -> one Collapse per line, staggered 70ms; cleared.
- `settle snap` 0.9px and `jump` 2.9px on tree rows appeared in one run each and not in later runs; both coincided with sampling gaps. Not reproduced in the final three runs.
- Tree truncated `energy-and-flying-cars-interview.md` -> poster -> sidebar 340px and tree type 11.5px; the full name now shows.

Review: no separate fresh-eye reviewer was run (see Not checked).

Assumptions:
- The block's title line, `Why AI Adoption Is Early`, is invented. The brief did not give the video's real title and no `intake_2026-08` folder exists on this machine. Replace it with the official title.
- The command runs inside Claude Code, so the prompt is `>` and the terminal title is `claude`; Cmd+K (macOS Terminal "clear") is the reset cause.
- The terminal lines show the filenames only. The brief's example lines also named `yt-dlp` and `gemini-2.5-pro`; with the 45-character filename they do not fit one line at this width.

Unresolved:
- Compact (358) drops the editor pane: it shows the tree and the terminal, so the `sources.txt` block is not visible there; the status line names the update.

Not checked: a fresh-eye review (`references/review.md`); live playback in the playground viewer (pause, resume, replay, offscreen return); real-device touch; light theme (not shipped); `scripts/layout.mjs` on a host page; frame-by-frame `--at` passes at 50ms on each beat.
