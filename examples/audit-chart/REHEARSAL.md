# Rehearsal: audit-chart

Gold: chart-scrub. Kept: the headline is the readout (no tooltip box); the readout is the item nearest the pointer, updated in the move's `onMove`; one straight eased stroke per move; one window inset at the top and run off the bottom; the value as `Roll stagger={25}`, the label as `Roll variant="fade"`.
Changed: a column chart (`Chart kind="bars"`) of the five rules, slate bars `#475569`, the bar under the pointer lit `#fb923c` (CSS `nth-child` on `data-lit`, fill eased 150ms); a column highlight that springs between columns (`Follow`, stiffness 0.14, opaque `#243247`); the arrow pointer (an HTML report, not a charting app); a header trio (count, rule, detail; rule and detail roll 60ms and 120ms behind the count); the shared dark look (ground `#0f172a`, surface `#1e293b`, lines `#334155`, text `#e2e8f0` / `#cbd5e1` / `#94a3b8`); a browser window at `claude-history-audit.html`.

Beats: rest on Finish 261 (poster) … left to Path first 493 … back to Finish 261 … across Smallest 246, Read-only Qs 92, No kill-by-name 77 with short stops … travel back to Finish 261 (the readout scrubs through 92 and 246 on the way) and hold. Loop about 12.5s. The seam is the pointer leaving 261 for 493; `initial` = `poster` = `{ bar: 1 }`, cursor rest = the final move's target (same `aim()` object), so no seam warning.

Compact (358 × 352): a redesign, not a squeeze. Subhead moves above the count, plot 286 × 104, short column labels (Paths, Finish, Smallest, Questions, Kills), window run off the right and the bottom so the part in frame stays wider than tall.

Captured: wide 960 × 420 loop (`film/audit-chart/sheet.png`), 390 loop (`sheet-390.png`), `--states` (`states.png`), reduced-motion poster (`poster.png`), header zoom of the across beat (`across-zoom.png`), the return beat (`return.png`). Look: dark only (the scene is `theme="dark"`).

Gate:
- wide loop: `rehearsal passed`
- 390 loop: `rehearsal passed`
- `--states --gate`: `rehearsal passed`
- All three runs report coverage `inconclusive` (sampling gaps over 11ms, up to 1106.8ms on the 390 run). Other agents film on the same machine at the same time; the gaps are load, not scene faults.

Film:
- `framing: div.ss-window shows 326x384, narrower than tall` (compact, first still) → window widened to 366 so it runs off the right, stage height 352 → cleared.
- `clipped: near aligned: span.ac-label "Paths" and div.ac-sub` (compact) → subhead moved above the count → cleared.
- `jump: ss-follow x +46.2px in one frame` → Follow stiffness 0.25 → 0.14 (peak step per 60Hz frame about 40px → about 23px); later runs print no jump line.
- `settle snap: span.ss-roll__mid ... shifted 21.4px` → stands, a candidate (not in the never-intentional table). Cause, from `kit/motion/Roll.tsx`: after 246 → 261 the Roll keeps the shared "2" as its head and the mid box starts one tabular digit (21.4px at 40px) to the right; on the next change (261 → 493, no shared head) the mid box moves to x 0 and takes the "2" inside it as part of the old text. The box moves, the ink does not. Not fixable without editing `kit/` (out of scope); the gold's value Roll does the same on a prefix change.
- `manual: Layout checks remain deferred: span.ss-roll__mid` (wide, one run) → the last shot fell mid-roll; the states sheet covers the settled states.

Review: no fresh-eye reviewer run (see Not checked).
Assumptions: brief beat 1 "pointer enters over bar 1" is read as the loop's first move (from its rest on 261 to 493), since the loop must start where it ends (261, the poster). The return travel scrubs through 92 and 246, as a pointer crossing columns does; it does not lift out of the plot.
Unresolved: the `settle snap` candidate above.
Not checked: a fresh-eye review (`references/review.md`); playback, pause and Replay in the playground viewer; live rAF pacing on a real page; touch; a light look (not part of the brief).
