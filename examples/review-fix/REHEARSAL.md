# Rehearsal: review-fix
Gold: gold copied: none, built from the kit. Held beside `dark-hero` and `linear` stills for the bar (corner bleed, sidebar window, one lit color).
Beats: 1 diff open, line 42 plain (1.3s) … 2 finding card drops in under line 42, badge `High` orange, line number orange (2.7s) … 3 fix lands: line 42 turns red, the green line opens under it, the card and rows below move down (1.9s) … payoff: badge rolls `High` → `Fixed` (teal), held 2.6s … reset: `]` keycap (next file), the reviewed view lifts 8px and fades over a fresh pass; loop about 11.5s.
Captured: widths 900 design at the default viewport, and 390 (compact 358 × 320); dark theme only (the scene is `theme="dark"`); reduced-motion poster at both widths.
Gate: wide `rehearsal passed`; 390 `rehearsal passed`.
Film:
- `vanishes with no exit` (two `ss-collapse`, at the reset) → they close by `act.snap` under the opaque ghost layer, so no viewer sees it → stands.
- `touching` bar vs code/badge at the reset (earlier run) → the ghost layer overlapping the live diff for 450ms while it fades → stands; not at rest.
- `appears with no entrance` on the ghost → it is pixel-identical to the frame under it; marked `data-snap` on that one node.
- Coverage `inconclusive` from sampling gaps (other builders filming at the same time) → expected per the brief.
Review: no separate fresh-eye reviewer was run.
Assumptions: the brief allows only the quoted strings, so the "next file" cannot be named; the title stays `server/upload.ts` and the next-file key `]` is the seen cause of the reset. The sidebar's selected row shows `upload.ts`, part of the quoted title. The added line uses teal (the one success color) for its tint, not a separate green. The removed line keeps its number 42, so no number swaps.
Unresolved: the reset shows the same file again after a next-file key; a viewer may read it as a reload rather than a new file.
Not checked: `--states` sheet, `--slow` close-ups of the press and roll, live-browser pacing, hover/touch, the light theme.
