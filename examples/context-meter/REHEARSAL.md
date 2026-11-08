# Rehearsal: context-meter
Gold copied: none, built from the kit. Held beside `dark-hero` and `hero-demo` stills for the bar.
Layout: wide, terminal `Window` 560 wide at 40/40, off the bottom, with a `HANDOFF.md` file card (kit `Card`, 172 wide) straddling its right edge at 600, 40px from the stage edge (device-pair style column). Compact: corner bleed, 410 wide at 16/16 on a 358 x 320 stage, no file card (the `HANDOFF.md written` row carries the payoff).
File card: present from frame one as the last handoff, set back (scale 0.94, ground surface, dim text); it comes forward (raised surface, satellite shadow, bright text) 150ms after `HANDOFF.md written`, and steps back at `/clear`. It does not leave: film's framing check flags the off-center window whenever the wider column is empty, so the column stays filled.
Beats: 1 three work lines stream, the meter rolls 120k -> 146k -> 172k -> 191k ... 2 crossing 200k it rolls to 204k, turns orange, the notice drops in ... 3 `/handoff` typed, enter, row `HANDOFF.md written` with a teal tick (payoff, held 2.1s) ... 4 `/clear` typed, enter, the thread leaves in a 45ms stagger, the meter rolls to 18k neutral; the lean session refills 8 lines while the meter rolls back to 120k, which is the opening frame. Loop about 14s.
Poster (reduced motion): meter 204k orange, notice visible, `/handoff` and `HANDOFF.md written` shown.
Captured: widths 720 (1280 viewport) and 390 (compact), dark look only, `--states`, `--reduced` poster at both widths.
Gate: `rehearsal passed` at the wide width and at `--width 390` (coverage inconclusive from sampling gaps, other builders filming at the same time).
Film: candidates that are not gate lines, and why they stand:
- `hard edge` on lines under `div.cm-view`: the thread scrolls under the status strip like a terminal; a 28px top fade covers the edge once it is scrolled.
- `settle snap` / `jump` on `ss-count__strip` and digits: the kit `Count` homing its strips after a roll (no visible change).
- `appears with no entrance` on `ss-count__digit`: the leading digit column when 18k becomes 120k; the kit `Count` adds that column whole.
- `touching` / `settle snap` on the caret: a block caret sits on the last typed character and moves per keystroke, as a real terminal does.
- `lands on a transform` on the file card: fixed with `will-change: transform`.
- empty pane for about 0.5s right after `/clear`: shortened from about 1s; it is what a clear shows.
Review: no separate fresh-eye reviewer was run.
Assumptions: no label next to the meter, because only the brief's quoted strings are real words.
Unresolved: none at the gate.
Not checked: live pacing in a real browser, hover/pause/replay in the viewer, light theme (brief is dark only).
