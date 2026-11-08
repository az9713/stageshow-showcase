# Rehearsal: memory-row

Gold: `window-row`. Kept: three windows at one height and one top, one 20px gap, the middle window centered and in front (focus by depth: a lighter terminal surface `#16213a` against `#111a2c`, the hero shadow, z-order, a brighter title), the neighbors cut by the stage, windows running off the bottom. Changed: a still (no script); the windows are kit terminals (`Window chrome="terminal"`), titled `claude`, `codex`, `grok` in plain text; the neighbors carry real words (the same recall row and result card), which the gold's neighbors do not.

Substitution: the brief said "build them like `hd-terminal`". `hd-terminal` is a hand-styled light window with an SVG that holds the Claude logo. kit.md says never to hand-style a window as a terminal, and the brief forbids logos, so I used the kit's `chrome="terminal"`. The prompt line is a plain line with an orange `>`, not the kit `Prompt` (its sigil is `❯` and it always prints a path); the brief's string is `> what is my HTML style?`.

Geometry (stage 1000 x 380, compact 358 x 330):
- Window 360 wide, top 32. Hero 320..680 (centered, framing requires it). codex -60..300, grok 700..1060: each cut by 60px (17%), past its traffic lights (they end at about 54px).
- A terminal is left-aligned, so the left neighbor's words sit on the side the stage cuts. Fix: codex draws a 63px gutter column of filler (timestamp bars, 34px wide) before every line; the cut lands in that gutter. Its card sits 32px from the stage's left edge. grok is cut through its empty right side; its card ends 29px from the right edge.
- 1000 x 400 (the brief's "about") failed `framing:` (a bled window showing 354 x 368 is narrower than tall), so the stage is 380 high.
- Result card: 242px wide at 11px mono (the kit terminal default is 11.5px; I set 11px to fit three cards with whole words in 1000px).

Compact (hosts under 850px; filmed at 390 and 840): one session in focus. claude at left 44, top 44 (one gutter both ways), runs off the right by 46px. codex shows only its right 24px edge (its empty side; its gutter is set to 0 so no card ring reaches the strip). grok is past the stage (`display: none`). The earlier exchange in claude is dropped to fit the shorter stage.

Beats: none, a still. The poster is the frame.
Compact threshold: `below: 850`. A still at a 700 viewport drew the wide design at 0.70 scale ("type reads small below about 0.85") with a `touching:` line (a 1ch gap shrinks to 4.6px). Fix: `below` raised from 600 to 850 (1000 x 0.85), and every sigil/mark gap is a fixed 8px (indents `calc(1ch + 8px)`) instead of 1ch.
Captured: wide (1280 viewport), 860 (wide at 0.86), 840 and 390 (compact); dark theme only (the stage is `theme="dark"`); reduced motion (`--reduced`, same frame); `--states --gate` (passed; a still has no marks, so it is the opening and the end).
Gate (wide loop): `rehearsal passed (necessary, not sufficient: references/verify.md and the fresh eye in review.md still stand)`
Gate (390 loop): `rehearsal passed (necessary, not sufficient: references/verify.md and the fresh eye in review.md still stand)`
Gate (`--still --gate`, both widths): `rehearsal passed`.
Coverage: both loop runs report `inconclusive` from sampling gaps (final runs: largest gap 81.6ms wide, 123.9ms at 390). Nothing moves except the caret's blink, so no motion goes unjudged in practice.

Film (lines found and fixed on the way):
- `touching:` x4 (mark, call and argument within 0-4px) -> fixed gaps of 1ch and 2ch in the recall row; the two spaces before the argument are a margin, because flex drops a whitespace-only text node.
- `framing: div.ss-card ends 9px / 12px short` -> the gutter column on codex and the row geometry above.
- `framing: ... sits off center (left 310, right 322px)` -> hero centered.
- `framing: div.ss-window shows 354x368, narrower than tall` -> stage 380 high.
- A sliced traffic light on codex at a 51px cut (not a film line; seen in the still) -> cut raised to 60px.
- Compact: `framing: 32px gutter above but 44px to its left` and `shows 314x348, narrower than tall` -> top 44, compact height 330.

Typecheck: `npm run typecheck` passes.
Review: no separate fresh-eye reviewer was run (`references/review.md`).
Composition choice: the three result cards carry the same weight on purpose (the point is one memory in every agent). The hero is set apart by its lighter surface, its shadow, its z-order and a brighter title, not by a raised card.
Assumptions: real-string budget as the brief: 3 titles, the prompt, the recall row, 3 card lines. Teal is used only for the three ok marks.
Unresolved: the brief asks for neighbors cut "by about a third", as in window-row. With the same card whole in both neighbors and 32px edge gutters, 17% is the most this width allows.
Not checked: a host page other than the playground capture route; light look (not requested); a fresh-eye review.
