# Rehearsal: ste-rewrite
Gold copied: none, built from the kit. Layout: corner bleed (`references/framing.md`), held beside a still of `hero-demo` for the quality bar only.
Beats: 1 open on the sentence with an orange `36 / 25` counter … 2 I-beam selects the sentence left to right (`a.drag` + `a.caret`) … 3 `⌘ .` keycaps, the old sentence lifts out and the two new sentences rise into its slot … 4 counter rolls to `17 / 25` and turns teal, `11 / 25` arrives beside the second line … payoff holds 2.8s … `⌘ Z` undo (the new counter leaves first, the old sentence returns selected, counter rolls back) … a click in the margin clears the selection. Loop about 11s.
Captured: widths 720 (wide) and 390 (compact 358 × 320), dark look only, `--states`, reduced-motion poster at both widths (`film/ste-rewrite/poster.png`, `poster-390.png`).
Gate: wide `rehearsal passed`; 390 `rehearsal passed`.
Film:
- `jump: ste-sel width +493px in one frame` → selection drag → the highlight takes whole lines as the I-beam drops a line (OS behavior, driven by `a.caret`); marked `data-snap` on the highlight span only.
- `lands on a transform` (rewrite lines, second counter, old sentence) → fixed with `will-change: transform`.
- `vanishes with no exit` / `touching` (old and new layers share one slot) → the idle layer now fades, then goes `visibility: hidden`; the two only overlap during the crossfade.
- `manual: same-box content change` on the sentence at the select beat → it is the selection highlight growing; checked in the sheets.
Review: no separate fresh-eye reviewer run.
Assumptions: undo shown as `⌘ Z` and the rewrite trigger as `⌘ .` (quick fix), because the window is macOS chrome; the brief's `Ctrl+Z` would read as `⌃ Z`, which is not undo on macOS. One sentence per line (semantic line breaks) so each sentence owns a counter. In compact the old sentence wraps to 6 lines and the new pair to 5, so the slot eases to the new height and the prose below moves up with it.
Unresolved: none from the gate.
Not checked: light theme, live rAF pacing in a real browser, touch, a resize between widths, pause and resume in the viewer.
