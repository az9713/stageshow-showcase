# Rehearsal: graph-grow
Gold copied: none, built from the kit. Held beside `dark-hero` (dark surfaces, one lit color) and `subscriptions` (a chip flies into place, a count rolls) as stills only.
Layout: corner bleed / wide hero. Wide 900 x 420: a sidebar window inset 40 top and left, off the right (40) and the bottom (60). Compact 358 x 352: a plain window inset 16, the sources as a two-line strip over the canvas.
Beats: 1 file chips fly from the source list to the canvas and become nodes, the rest of the nodes grow in, `nodes` rolls to 24 (0.7-4.3s) ... 2 thirty edges draw, `edges` rolls to 30 (4.3-6.8s) ... 3 eleven edges join `session.ts` one by one, it grows to 1.18x, `edges` reaches 41, it turns orange with its edges, the label `most connected · 11 edges` drops in (6.8-9.9s) ... 4 hold 2.6s ... reset: edges fade, nodes shrink out in reverse order, the counts roll to 0, the list chips fill back in; loop about 14s.
Captured: widths 900 (wide) and 390 (compact), dark theme only (the scene is always dark), the loop with --gate at both widths, the poster with --reduced at both widths, the fly beat with --at fly.
Gate: wide `rehearsal passed`; 390 `rehearsal passed` (both with coverage `inconclusive` from sampling gaps on a shared machine).
Film:
- `framing: src-F4 cut by the crop` → the last flying chip sat under the bottom edge → row pitch 30, a non-flying filler chip now runs off the bottom instead.
- `empty pane: aside` → flown chips were faded to 32% opacity → they now keep full opacity and turn to an outline (canvas fill, faint text).
- `framing: window 342x356 narrower than tall` (compact) → compact stage height 352.
- `framing: "edges" cut by the crop` (compact) → title and counts moved into the bar's left slot.
- `spills its slot` (compact, wrapping strip) → two explicit strip lines.
- `jump` on flying chips → seen only in runs with large sampling gaps; absent in the slower fly-beat run.
- `settle snap` / `jump` on `ss-count__strip` → the kit Count's own decade re-homing after a roll; the same glyph shows before and after.
- `appears with no entrance` / `vanishes with no exit` on `.ss-fly` and node chips → the Fly handoff (flyer and node swap on one frame at one geometry).
- `clipped: near aligned` (compact) → a strip chip and its canvas node both read `api.ts`; they are not one column.
Review: no separate fresh-eye reviewer was run.
Assumptions: the graph and its 41 edges are a fixed layout, not computed; `session.ts` is hard-wired as the hub.
Unresolved: none from the gate.
Not checked: live playback in a real browser at speed, pause/resume/replay in the viewer, a return from offscreen, frame-rate pacing, the light theme (not shipped).
