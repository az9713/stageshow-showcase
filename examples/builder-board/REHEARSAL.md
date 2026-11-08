# Rehearsal: builder-board
Gold: none, built from the kit. Layout: pinned, bottom bleed (`references/framing.md`), one 56px gutter top, left and right, window off the bottom. Held beside a still of `dark-hero` for the quality bar only.
Beats: 1 board rests on `6 of 6 passed` … 2 cursor presses `Run again`, rows clear last-first, rows 1-3 go `building`, chip rolls to `3 active · max 3` … 3 rows fill at their own rates to `filming`, each `passed` frees a slot and the next queued row starts 300ms later (chip stays at 3 until the queue is empty, then 2, 1) … payoff: all six `passed`, chip `6 of 6 passed` in teal, held 2s. Loop about 14s; the end state is the opening state, so the seam is the press.
Orange: only the row that most recently started or reached `filming` (its badge and meter); passed rows are teal; other active rows gray.
Compact: 358 x 320, plain window (no sidebar), chip and `Run again` in a head row under the title, dense rows (pad 8), meter 48px, no filler step column.
Captured: widths 900 (wide) and 390 (compact); dark theme only (the scene is `theme="dark"`); reduced-motion poster (`poster.png`); a mid-run still (`mid.png`).
Gate: wide `rehearsal passed`; 390 `rehearsal passed`.
Film: candidates, not gate lines:
- `jump: ss-check__arc width/height` → the kit Check's spinning pending arc; its box changes as it turns. Stands.
- `jump: ss-check__fill` at the reset and `appears with no entrance: ss-states__item "passed"` → kit transitions (0.2s / 0.25s) seen through 100-580ms sampling gaps on a loaded machine. Stands; not seen in the sheets.
- `covers: cursor on "Run again"` → fixed: click aims at x 0.88, y 0.72.
- `settle snap: ss-roll__mid` → fixed: the chip rolls once per reset, with the first builder, not 0, 1, 2, 3 in 120ms steps.
- Advisor review: chip dipped to `2 active` for 300ms while rows were still queued, and read `6 of 6 passed` over a cleared board for about 1.3s → fixed: the chip waits for the refill set; it rolls to `3 active · max 3` with the first builder. A broken middle-dot byte (encoding) in that string showed as a replacement glyph → fixed, checked in a zoom at 390 (`chip-zoom.png`).
- `framing: 40px gutter above, 64px left` and `near aligned: heading and chip` → fixed: one 56px gutter; chip moved into the title bar beside the heading.
- `framing: window narrower than tall` at 390 → fixed: compact stage 320 tall, dense rows.
Review: one advisor pass (two chip-timing faults, both fixed); no separate `review.md` fresh-eye run.
Assumptions: the step column is filler (bars); the chip shows `n active · max 3` while running.
Unresolved: none known.
Not checked: playback in a real browser at speed (only headless film); pause, resume, offscreen return; `--states` sheet; light theme (not shipped).
