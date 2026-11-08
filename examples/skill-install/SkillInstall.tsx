import { Check, Minus } from 'lucide-react'
import { Bar, Caret, Collapse, Popover, Spinner, Stage, Window, type Act } from '../../kit'
import './skill-install.css'

// Installing an agent skill from GitHub with one command, then finding it
// ready in the slash-command picker. A hero beside copy: one terminal in the
// project folder. Beats: 1. the install command is typed (Claude Code's bash
// mode, `!`) and Enter pressed; 2. the fetch line fills its bar and ticks,
// then the three scan rows arrive staggered, each resolving to its verdict;
// 3. the result lines land; 4. a new prompt, `/sta` typed, the picker comes
// forward over the terminal's lower-right and `/stageshow` filters to the
// top, lit orange with its description; 5. it holds. Reset: Esc closes the
// picker, Cmd+K clears the terminal in one reverse stagger.
//
// Real strings: the window title, the command, the three scan rows, the two
// result lines, `/stageshow` and its description. Picker neighbors are bars.

type S = {
  typed: string
  typing: boolean
  running: boolean
  /** The fetch line: 0 hidden, 1 filling, 2 done */
  fetch: number
  /** Scan rows shown, and how many have their verdict */
  scans: number
  verdicts: number
  /** Result lines shown */
  results: number
  /** The new prompt */
  prompt: boolean
  query: string
  menu: boolean
  /** The terminal's words fading for Cmd+K */
  clearing: boolean
}

const initial: S = { typed: '', typing: false, running: false, fetch: 0, scans: 0, verdicts: 0, results: 0, prompt: false, query: '', menu: true, clearing: false }

const CMD = 'npx skills add benjitaylor/skills --skill stageshow -a claude-code --copy -y'
const SCANS: { name: string; verdict: string; ok: boolean }[] = [
  { name: 'Gen', verdict: 'Safe', ok: true },
  { name: 'Socket', verdict: '0 alerts', ok: true },
  { name: 'Snyk', verdict: 'Low Risk', ok: false },
]
/** Earlier in the session, above the fold: a prompt (`p`) or an output line, as bars; 0 is a blank line */
const HISTORY: (number | { p: number })[] = [{ p: 150 }, 300, 236, 0, 0, { p: 110 }, 276, 208, 0, 0, { p: 172 }, 262]
const RESULTS = ['372 files → .claude/skills/stageshow', 'skills-lock.json written']
const DESCRIPTION = 'Build faux product UI that looks like a real product.'

/** Picker rows: `keep` is how many query characters a filler row survives */
const PICKS: { keep: number; name: number; desc: number }[] = [
  { keep: 1, name: 52, desc: 120 },
  { keep: 2, name: 64, desc: 96 },
  { keep: Infinity, name: 0, desc: 0 },
  { keep: Infinity, name: 46, desc: 132 },
]

const POSTER: S = { ...initial, typed: CMD, running: true, fetch: 2, scans: 3, verdicts: 3, results: 2, prompt: true, query: '/sta' }

async function script(a: Act<S>) {
  await a.wait(500)

  // 1. The command, then Enter
  await a.set({ typing: true })
  await a.type('typed', CMD, { interval: 26 })
  await a.set({ typing: false })
  await a.wait(300)
  await a.key('enter')
  await a.set({ running: true })
  await a.wait(200)

  // 2. The fetch fills and ticks, then the scans arrive and resolve
  a.mark('fetch')
  await a.set({ fetch: 1 })
  await a.wait(800)
  await a.set({ fetch: 2 })
  await a.wait(250)
  a.mark('scan')
  for (let i = 1; i <= 3; i++) {
    await a.set({ scans: i })
    await a.wait(220)
    if (i > 1) await a.set({ verdicts: i - 1 })
    await a.wait(120)
  }
  await a.wait(200)
  await a.set({ verdicts: 3 })
  await a.wait(450)

  // 3. The result lines
  a.mark('result')
  await a.set({ results: 1 })
  await a.wait(260)
  await a.set({ results: 2 })
  await a.wait(600)

  // 4. A new prompt; `/sta` opens the picker and filters it
  await a.set({ prompt: true })
  await a.wait(500)
  a.mark('picker')
  await a.type('query', '/sta', { interval: 170 })
  a.mark('payoff')
  await a.wait(2400)

  // Reset: Esc closes the picker, Cmd+K clears the terminal
  await a.key('esc')
  await a.set({ menu: false })
  await a.wait(500)
  await a.key('cmd+k')
  a.mark('clear')
  await a.set({ clearing: true })
  await a.set({ prompt: false })
  await a.wait(60)
  for (let i = 1; i >= 0; i--) {
    await a.set({ results: i })
    await a.wait(60)
  }
  for (let i = 2; i >= 0; i--) {
    await a.set({ scans: i })
    await a.wait(60)
  }
  await a.set({ fetch: 0 })
  await a.wait(350)
  await a.snap({ typed: '', running: false, verdicts: 0, query: '', menu: true, clearing: false })
  await a.wait(100)
}

export function SkillInstall() {
  return (
    <Stage
      width={720}
      height={340}
      compact={{ below: 600, width: 358, height: 356 }}
      theme="dark"
      initial={initial}
      poster={POSTER}
      script={script}
      keys="bottom-right"
      className="si"
    >
      {(s, _rect, layout) => {
        const q = s.query.length
        // Compact has room for one filler above `/stageshow` and none below:
        // the filtered picker then clears the keycaps in the bottom corner
        const picks = layout === 'compact' ? PICKS.filter((_, i) => i === 0 || i === 2) : PICKS
        const real = picks.findIndex((p) => p.keep === Infinity)
        const shown = picks.map((p) => q <= p.keep)
        const active = shown.indexOf(true)
        return (
          <>
            <Window chrome="terminal" title="claude_stageshow_skill_ai_labs" className="si-terminal" body={{ 'data-crop': true }}>
              {/* The session so far; new output scrolls it up under the bar */}
              {HISTORY.map((h, i) =>
                typeof h === 'number' ? (
                  <div key={i} className="si-line si-past">
                    <span className="si-mark" />
                    {h > 0 && <Bar w={h} h={6} tone={2} />}
                  </div>
                ) : (
                  <div key={i} className="si-line si-past">
                    <span className="si-mark si-past__sigil">&gt;</span>
                    <Bar w={h.p} h={6} tone={3} />
                  </div>
                ),
              )}
              <div className="ss-term__line ss-term__prompt si-prompt si-prompt--cmd">
                <span className="ss-term__sigil si-sigil">!</span>
                <span className="ss-term__cmd si-cmd" data-snap data-typing={s.typing || undefined} data-clearing={s.clearing || undefined}>
                  {s.typed}
                  <span className="si-caret" data-snap data-on={!s.running || undefined}>
                    <Caret still={s.typing} />
                  </span>
                </span>
              </div>

              <Collapse open={s.fetch > 0}>
                <div className="si-line">
                  <Mark done={s.fetch > 1} tone="plain" />
                  <span className="si-dim">benjitaylor/skills</span>
                  <span className="si-track">
                    <span className="si-fill" data-on={s.fetch > 0 || undefined} />
                  </span>
                </div>
              </Collapse>

              {SCANS.map((r, i) => (
                <Collapse key={r.name} open={s.scans > i}>
                  <div className="si-line">
                    <Mark done={s.verdicts > i} tone={r.ok ? 'ok' : 'muted'} />
                    <span className="si-name">{r.name}</span>
                    <span className="si-verdict" data-on={s.verdicts > i || undefined} data-ok={r.ok || undefined}>
                      {r.verdict}
                    </span>
                  </div>
                </Collapse>
              ))}

              {RESULTS.map((t, i) => (
                <Collapse key={t} open={s.results > i}>
                  <div className="si-line si-result">
                    <span className="si-mark" />
                    <span>{t}</span>
                  </div>
                </Collapse>
              ))}

              <Collapse open={s.prompt}>
                <div className="ss-term__line si-prompt si-prompt--next">
                  <span className="ss-term__sigil si-sigil">&gt;</span>
                  <span className="ss-term__cmd si-query" data-snap data-clearing={s.clearing || undefined}>
                    {s.query}
                    <span className="si-caret" data-snap data-on>
                      <Caret still={s.query.length > 0 && s.query.length < 4} />
                    </span>
                  </span>
                </div>
              </Collapse>
            </Window>

            <Popover show={s.menu && q > 0} origin="top left" className="si-picker">
              {picks.map((p, i) => (
                <Collapse key={`${p.name}-${p.desc}`} open={shown[i]}>
                  <div className="si-pick" data-active={i === active || undefined} data-real={i === real || undefined}>
                    {i === real ? (
                      <>
                        <span className="si-pick__name">/stageshow</span>
                        <span className="si-pick__desc">{DESCRIPTION}</span>
                      </>
                    ) : (
                      <>
                        <span className="si-pick__slash">/</span>
                        <Bar w={p.name} h={6} tone={3} />
                        <Bar w={p.desc} h={6} tone={2} className="si-pick__bar" />
                      </>
                    )}
                  </div>
                </Collapse>
              ))}
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}

/** One 1ch cell: the spinner while it runs, then its mark: a teal tick for an ok verdict, a dim tick for a finished step, a dim dash for a muted verdict */
function Mark({ done, tone }: { done: boolean; tone: 'ok' | 'plain' | 'muted' }) {
  return (
    <span className="si-mark" data-done={done || undefined} data-tone={tone}>
      <Spinner size={10} />
      {tone === 'muted' ? <Minus className="si-tick" size={12} strokeWidth={2.25} /> : <Check className="si-tick" size={12} strokeWidth={2.25} />}
    </span>
  )
}
