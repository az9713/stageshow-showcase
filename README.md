# Stageshow showcase

Thirteen animated and still product-UI scenes built with the
[Stageshow](https://github.com/benjitaylor/skills/tree/main/stageshow) skill, viewable in a live playground.

[![The Stageshow playground with the Graph grow scene. Click to open the live playground.](docs/playground.png)](https://az9713.github.io/stageshow-showcase/)

**Live playground:** <https://az9713.github.io/stageshow-showcase/>. Click the picture above or the link. Pick a
scene from the **Showcase** group in the Example menu. Each scene has Pause, Step, Replay, a Phone width and a
Reduced-motion still. To open one scene directly, add `?example=<name>` to the URL, for example
[`?example=graph-grow`](https://az9713.github.io/stageshow-showcase/?example=graph-grow).

## Inspiration

This project was inspired by the AI LABS YouTube video
[Head Of Design At X's New Claude Skill Is Insane](https://www.youtube.com/watch?v=of628n5754g), which introduces
Benji Taylor's Stageshow skill and its design process.

## About this repository

The Stageshow skill, kit, playground and verification scripts come from the upstream repository
[benjitaylor/skills](https://github.com/benjitaylor/skills) (folder `stageshow/`, MIT license; see `LICENSE` and
`NOTICE.md`). This repository is an independent copy. It is not a GitHub fork, and it is not associated with or
endorsed by the upstream project or its author. Upstream changes are not synced here.

What this repository adds:
- 13 scenes in `examples/<name>/`, each with a `REHEARSAL.md` handover note and posters in `film/<name>/`;
- a **Showcase** group with a note per scene in `playground/catalog.ts`, opened by default;
- a relative `base` in `playground/vite.config.ts` and a GitHub Pages workflow in `.github/workflows/pages.yml`;
- `SHOWCASE.md`, a longer description of each scene.

Every scene passes the skill's own check, `node scripts/film.mjs <url> --gate`, at full width and at 390 px wide.
All scenes share one dark look: orange marks the one focal item, and teal marks an "ok" state.

## The scenes

**Based on** = started from a copy of that upstream example, then given a new look, content and story.
**From scratch** = built only from the kit and the reference rules; no example code was copied or read.

| Scene | Origin | What it showcases |
|---|---|---|
| [`intake-hero`](https://az9713.github.io/stageshow-showcase/?example=intake-hero) | Based on `hero-demo` | A file browser with a terminal in front: a typed command, streamed progress lines, new file rows that push the rows below, a file block that opens to its height. |
| [`platform-bento`](https://az9713.github.io/stageshow-showcase/?example=platform-bento) | Based on `bento` | A still grid of five tiles (skills, hooks, plugins, MCP servers, subagents), each its own stage: a picker, toggles, a JSON fragment, a terminal panel, a connector diagram. |
| [`audit-chart`](https://az9713.github.io/stageshow-showcase/?example=audit-chart) | Based on `chart-scrub` | A column chart scrubbed by the pointer: the bar under it lights, and the headline number rolls to that bar's value. |
| [`brain-answer`](https://az9713.github.io/stageshow-showcase/?example=brain-answer) | Based on `ai-chat` | An AI answer from a knowledge base: question, Thinking, a tool-call row, the answer streaming in with color swatches, source chips last. |
| [`memory-row`](https://az9713.github.io/stageshow-showcase/?example=memory-row) | Based on `window-row` | A still row of three agent terminals at one height, the center one in focus, each recalling the same memory card. |
| [`skill-install`](https://az9713.github.io/stageshow-showcase/?example=skill-install) | Based on `hero-demo` | A skill install in a terminal: the command, spinners that become ticks, security-scan rows, and a slash-command picker that filters to `/stageshow`. |
| [`context-meter`](https://az9713.github.io/stageshow-showcase/?example=context-meter) | From scratch | A context meter that fills and turns orange at its limit, a notice, a handoff file card that comes forward, and a clear that empties the session. |
| [`hook-block`](https://az9713.github.io/stageshow-showcase/?example=hook-block) | From scratch | A safety hook blocks a kill-by-name command; the command is struck through in place, and the agent kills only the process it started. |
| [`graph-grow`](https://az9713.github.io/stageshow-showcase/?example=graph-grow) | From scratch | Files fly onto a canvas and become a graph; edges draw, counts roll up, and the most connected node grows and lights. |
| [`review-fix`](https://az9713.github.io/stageshow-showcase/?example=review-fix) | From scratch | A code review: a finding pinned to a diff line, the fix inserted as a red and a green line, and the badge changing from High to Fixed. |
| [`video-slices`](https://az9713.github.io/stageshow-showcase/?example=video-slices) | From scratch | A media timeline cut into 40-minute slices; chapter titles stream into chips, each ending with a tick. |
| [`builder-board`](https://az9713.github.io/stageshow-showcase/?example=builder-board) | From scratch | Six parallel jobs, at most three active, moving from queued to building, filming and passed. |
| [`ste-rewrite`](https://az9713.github.io/stageshow-showcase/?example=ste-rewrite) | From scratch | A long sentence rewritten into Simplified Technical English; word counters roll down to fit the limit. |

## Run it locally

Requires Node 20.19 or later. Run `npm install`, then `npm run dev`, and open the URL Vite prints. The upstream
instructions follow.

---

## Stageshow (upstream README)

A skill and a small React kit for product illustrations, cursor stories, and
motion design. Start with `SKILL.md`; follow its links for the task at hand.

## Preview

Requires Node 20.19 or later. From this folder:

```sh
npm install
npm run dev
```

On macOS and Linux, open **http://stageshow.localhost:1355**. On Windows,
Vite starts directly; open the local URL it prints (normally **http://127.0.0.1:5173**).
Portless is installed automatically on supported platforms. If npm skipped
optional dependencies on macOS or Linux, run `npm install --include=optional`.

The playground includes the gold
examples, nine visual styles, and labeled bad/good teaching pairs.
Pause, replay, slow down, or advance one frame. Phone changes the available
width to 358px; Reduced motion shows each scene's still. The viewer and its
controls stay outside the example's isolated clock.

## Use the kit

Copy `kit/` into your React project. Its components import their own CSS:

```tsx
import { Stage, Window, type Act } from './kit'
```

Copy an example as a starting point. Keep its relative kit imports, copy any
assets it imports, and adapt the composition and look to your product. These
are authored illustrations: a scripted `a.click()` draws feedback; `a.set()`
changes the scene. They do not automate real application controls.

Real-product studies (Figma, Linear, Slack, Raycast and others) are included in
`examples/` and listed under **Real products** in the playground. Some import
`lucide-react`, which the playground installs. When copying a study into a
different project, keep its local assets and install that icon dependency or
adapt the icons.

The kit supports React 18 and later. It needs no third-party animation runtime. The
playground uses Vite; filming uses `playwright-core` and locally installed
Chrome (or `CHROME_PATH`). Those tools are not runtime dependencies of a demo.

## Verify

```sh
npm run typecheck
npm run check:css
node scripts/film.mjs '<your URL>' --select '.your-demo' --gate
node scripts/film.mjs '<your URL>' --select '.your-demo' --width 390 --gate
node scripts/film.mjs '<your URL>' --select '.your-demo' --states --gate
```

For the bundled viewer, use `?capture=hero-demo` as the filming URL. The ordinary
viewer contains an iframe; use the direct capture route on native clocks. See
`references/rehearse.md` for coverage, phone, hover, reduced-motion, and visual
review. No automated clean result replaces watching the motion.

## Contents

- `kit/`: portable React source and styles.
- `examples/`: gold scenes and reference specimens.
- `teaching/`: explicitly flawed/corrected pairs, separate from gold.
- `references/`: design judgment, APIs, and verification guidance.
- `assets/`: local icon assets used by examples.
- `scripts/`: verification tools, independent of the host's markup.
- `playground/`: the standalone local viewer.

The skill, kit, examples and verification tools are included in this folder.
See `NOTICE.md` for third-party names and optional assets.
