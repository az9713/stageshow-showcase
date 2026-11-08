# Rehearsal: brain-answer

Gold: `ai-chat`. Kept its mechanism and structure: the question typed into a kit `Field` and sent as a `Collapse reveal="drop" from="below"` bubble, Thinking in a `Collapse`, the answer in a kit `Stream` that opens to its own height, the sources last; the window pinned top and sides, off the bottom just under the composer. Changed: the shared dark look (stage = page `#0f172a`, window `#1e293b`, raised `#334155`, orange `#fb923c` only on the composer focus, teal `#2dd4bf` only on the tool call's `Check`); the window title `kb · ~/notes` with a toolbar (a ghost icon `Button`, New chat, lucide `SquarePen`); a top-anchored thread (a new chat, no history); one new beat, a tool-call row (`Card tone="sunken"`, `kb.search "html dark mode"` -> `3 notes`, `Check` pending then on); swatches before the five hex values (a `::before` on the kit Stream's word spans, so they are laid out from the start and arrive with their word); `play="loop"` with a reset; no composer placeholder (outside the string budget).

Beats: 0.9s payoff hold (continues the previous loop's 1.4s hold) -> cursor clicks New chat, thread fades out, empty chat snapped in while hidden, composer focused -> question typed (38ms/char) and sent -> Thinking 1.1s -> tool-call row opens, pending 1.4s -> check turns teal, `3 notes` slides in -> answer streams (19 words at 45ms) -> source chips -> hold. Loop about 11s; initial state equals poster state, so the seam is the payoff.

Captured: wide 720 x 340 and 390 (compact 358 x 342) loops with `--gate`; `--states --gate`; `--at new` (reset seam) and `--at found` (tool resolve), both sampled about every 300ms in practice, not 60ms, because the machine was loaded; poster still both widths; `--reduced` still. Dark look only (the brief names one look). Typecheck: `npx tsc --noEmit -p playground` reports 0 errors in `examples/brain-answer`.

Gate (wide, final): `rehearsal passed (necessary, not sufficient: references/verify.md and the fresh eye in review.md still stand)`
Gate (390, final): same line.

Film:
- `coverage ... (inconclusive)`, 183 to 302 sampling gaps over 11 to 16ms, largest 73 to 265ms, on every run → three agents filmed on this machine at once → stands; motion inside those gaps was not judged by the tool.
- `jump: ss-field__chars "W" width +7.3px in one frame [type]` → typing beat → the kit `Field` grows its text span one character per keystroke; instant typing feedback. The gold's typing is the same. The kit's Field has no `data-typing` on that span and I may not edit `kit/`, so it stands as a candidate.
- `near-empty frames: ... around 1.6s for ~3.0s` → reset seam to send (seam.png 0.6s to 3.0s) → an honest new chat: the thread is empty while the question is typed in the composer, where the eye is. Cut from 3.6s to 3.0s by shortening the waits after the reset (600 → 250ms) and before send (380 → 300ms). Not removed: a new chat has no history to keep on screen.
- `lands on a transform` (thread, `3 notes`, sources) → fixed with `will-change: transform` on `.ba-count` and `.ba-sources`; the thread no longer translates.
- `uneven: span.ss-text runs into the top padding of div.ba-body` (wide, at the reset) → the 8px exit rise carried the question into the body padding → the reset is now a fade only.
- 390 `clipped: near aligned` (sent bubble text 9.3px from the composer's typed text) → compact bubble side padding 14 → 11px, so the two start about 12px apart.
- 390 `framing: ends 16px short of the right edge` and `narrower than tall` → compact redesigned: 16px gutter on top and both sides, stage 358 x 342 so the visible window is about square, question on one line.

Review (fresh-eye agent, from the frames) → response:
1. Window floats with even side margins, only the bottom bleeds → kept: it is the `ai-chat` gold's framing, which the brief says to copy; a right bleed would push the New chat button (the reset's cause) off the stage.
2. Empty pane about 3s per loop → shortened (see Film); kept as the new-chat state.
3. About 35px between the chips and an empty composer → kept; a placeholder would add a string outside the budget.
4. Thinking low contrast → raised from `--ss-text-faint` to `--ss-text` (`#cbd5e1`).
5. `#0f172a` swatch reads as an outline on `#1e293b` → kept: it is the real color, with a light ring.
6. Old answer visible behind the focused composer at 0.6s → it is the 240ms exit fade in flight, not translucent fills at rest.
7. Cursor never sends → kept: typing and Enter are the keyboard, as in the gold; keycaps at the bottom would sit on the composer.
8. Cursor touches the title at 390 → compact rest point moved from x 262 to x 290.
9. `3 notes` lags the check by about 0.25s → kept: the result word follows the mark.

Assumptions: the brief's "4 hex values" — the answer string holds five (`#0f172a`, `#1e293b`, `#e2e8f0`, `#fb923c`, `#2dd4bf`), so there are five swatches. The compact switch is at `below: 600`, as in the gold.

Unresolved: the near-empty-frames and typing-jump candidates above.

Not checked: frame-by-frame at 40 to 80ms (sampling was about 300ms under load); live pacing in a real browser; playground viewer pause, resume and Replay; a resize between widths; a return from offscreen; the `kb` server itself (not running in this session, and not needed: the scene is illustration).
