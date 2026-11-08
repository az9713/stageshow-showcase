import { Check, ChevronDown, ChevronRight, FileText, Folder } from 'lucide-react'
import type { ReactNode } from 'react'
import { Bar, Caret, Collapse, Row, Spinner, Stage, Window, type Act } from '../../kit'
import './intake.css'

// A daily source intake, as a hero beside copy. A file browser on the
// day's folder with sources.txt open; a terminal in front of it. Beats:
// 1. the cursor clicks into the terminal (it comes forward) and types the
//    command; 2. one progress line per source streams in, spinner then tick;
// 3. each tick lands a row in summaries/, carrying the rows below it;
// 4. sources.txt gains its new block, opening with its height; 5. the status
// line holds. Reset: Cmd+K clears the terminal, what the run added leaves in
// one reverse stagger, and a click on the editor sends the terminal back.
//
// Real strings: the folder name, the command, the three summary filenames,
// the one sources.txt block and the status line. The rest is filler.

type Focus = 'editor' | 'term'

type S = {
  focus: Focus
  typed: string
  typing: boolean
  running: boolean
  /** Progress lines shown */
  lines: number
  /** Sources finished: tick on their line, row in summaries/ */
  done: number
  /** Lines of the new sources.txt block written */
  block: number
  status: boolean
  /** The terminal's words fading for Cmd+K */
  clearing: boolean
}

const initial: S = { focus: 'editor', typed: '', typing: false, running: false, lines: 0, done: 0, block: 0, status: false, clearing: false }

const CMD = '/daily-source-intake'
const FILES = ['ai-adoption-podcast.md', 'platform-land-grab-talk.md', 'energy-and-flying-cars-interview.md']
const BLOCK = ['Why AI Adoption Is Early', '  type: youtube', '  channel: Tech Talks', '  summary: summaries/ai-adoption-podcast.md']

const POSTER: S = { ...initial, focus: 'term', typed: CMD, running: true, lines: 3, done: 3, block: 4, status: true }
const REST = { wide: { x: 600, y: 112 }, compact: { x: 300, y: 196 } }

async function script(a: Act<S>) {
  await a.wait(400)

  // 1. Into the terminal, which comes forward
  await a.move({ at: 'term-input', x: 0.6, y: 0.5 })
  await a.wait(150)
  await a.click()
  await a.set({ focus: 'term', typing: true })
  await a.wait(350)
  await a.type('typed', CMD)
  await a.set({ typing: false })
  await a.wait(250)
  await a.key('enter')
  await a.set({ running: true })
  a.move('rest')
  await a.wait(350)

  // 2 and 3. One line per source; its tick lands its summary in the tree
  a.mark('stream')
  await a.set({ lines: 1 })
  for (let i = 1; i <= 3; i++) {
    await a.wait(750)
    await a.set({ done: i, lines: Math.min(3, i + 1) })
  }

  // 4. The index gains its block, then 5. the status line
  await a.wait(450)
  a.mark('block')
  for (let i = 1; i <= 4; i++) {
    await a.set({ block: i })
    await a.wait(70)
  }
  await a.wait(450)
  await a.set({ status: true })
  a.mark('payoff')
  await a.wait(2400)

  // Reset: Cmd+K clears the terminal, the run's additions leave last-first
  await a.key('cmd+k')
  a.mark('clear')
  await a.set({ clearing: true })
  await a.set({ status: false })
  await a.wait(60)
  await a.set({ lines: 0 })
  await a.wait(60)
  for (let i = 3; i >= 0; i--) {
    await a.set({ block: i })
    await a.wait(50)
  }
  await a.set({ done: 2 })
  await a.wait(60)
  await a.set({ done: 1 })
  await a.wait(60)
  await a.set({ done: 0 })
  await a.wait(400)
  await a.snap({ typed: '', running: false, clearing: false })
  await a.wait(150)

  // A click on the editor sends the terminal back
  await a.click()
  await a.set({ focus: 'editor' })
  await a.wait(300)
}

export function IntakeHero() {
  return (
    <Stage
      width={720}
      height={340}
      compact={{ below: 600, width: 358, height: 390 }}
      theme="dark"
      initial={initial}
      poster={POSTER}
      script={script}
      cursor={{ at: REST }}
      keys={{ wide: 'bottom-left', compact: 'top' }}
      className="ih"
    >
      {(s, _rect, layout) => (
        <>
          {layout === 'wide' ? (
            <Window className="ih-hero" title="sources.txt" sidebar={<Tree s={s} />} sidebarWidth={340} lights={s.focus === 'term' ? 'grey' : undefined}>
              <Editor block={s.block} />
            </Window>
          ) : (
            <Window className="ih-hero" lights={s.focus === 'term' ? 'grey' : undefined}>
              <div className="ih-side ih-side--solo">
                <Tree s={s} />
              </div>
            </Window>
          )}

          <Window chrome="terminal" title="claude" className="ih-terminal" lights={s.focus === 'term' ? undefined : 'grey'} data-front={s.focus === 'term' || undefined}>
            <div className="ss-term__line ss-term__prompt ih-prompt" data-target="term-input" data-cursor="ibeam">
              <span className="ss-term__sigil">&gt;</span>
              <span className="ss-term__cmd ih-cmd" data-snap data-typing={s.typing || undefined} data-clearing={s.clearing || undefined}>
                {s.typed}
              </span>
              <span className="ih-caret" data-snap data-on={(s.focus === 'term' && !s.running) || undefined}>
                <Caret still={s.typing} />
              </span>
            </div>
            {FILES.map((f, i) => (
              <Collapse key={f} open={s.lines > i}>
                <div className="ih-line">
                  <Mark done={s.done > i} />
                  <span className="ih-file">{f}</span>
                </div>
              </Collapse>
            ))}
            <Collapse open={s.status}>
              <div className="ih-line ih-status">
                <span className="ih-mark ok">
                  <Check size={12} strokeWidth={2.25} />
                </span>
                <span>3 summaries written · sources.txt updated</span>
              </div>
            </Collapse>
          </Window>

          <span data-target="rest" style={{ position: 'absolute', left: REST[layout].x, top: REST[layout].y }} />
        </>
      )}
    </Stage>
  )
}

/** One 1ch cell: the spinner while the source runs, the tick when its summary is written */
function Mark({ done }: { done: boolean }) {
  return (
    <span className="ih-mark" data-done={done || undefined}>
      <Spinner size={10} />
      <Check className="ih-tick" size={12} strokeWidth={2.25} />
    </span>
  )
}

function Item({ level, open, folder, name, selected, strong, children }: { level: number; open?: boolean; folder?: boolean; name: ReactNode; selected?: boolean; strong?: boolean; children?: ReactNode }) {
  const lead = (
    <span className="ih-lead">
      <span className="ih-chev">{folder ? open ? <ChevronDown size={14} strokeWidth={1.75} /> : <ChevronRight size={14} strokeWidth={1.75} /> : null}</span>
      {folder ? <Folder size={14} strokeWidth={1.75} /> : <FileText size={14} strokeWidth={1.75} />}
    </span>
  )
  return (
    <div className="ih-item" style={{ paddingLeft: 4 + level * 10 }} data-strong={strong || undefined}>
      <Row pad={4} lead={lead} title={name} selected={selected} />
      {children}
    </div>
  )
}

function Tree({ s }: { s: S }) {
  return (
    <div className="ih-tree">
      <Item level={0} folder open strong name="intake_2026-08" />
      <Item level={1} folder open name="summaries" />
      {FILES.map((f, i) => (
        <Collapse key={f} open={s.done > i}>
          <Item level={2} name={f} />
        </Collapse>
      ))}
      <Item level={1} folder name="transcripts" />
      <Item level={1} name="sources.txt" selected />
    </div>
  )
}

function Editor({ block }: { block: number }) {
  return (
    <div className="ih-editor">
      <div className="ih-ln">
        <span className="ih-num">1</span>
        <Bar w={150} h={6} tone={2} />
      </div>
      <div className="ih-ln">
        <span className="ih-num">2</span>
      </div>
      {BLOCK.map((t, i) => (
        <Collapse key={i} open={block > i}>
          <div className="ih-ln" data-added>
            <span className="ih-num">{3 + i}</span>
            <span className="ih-code" data-key={i > 0 || undefined}>
              {t}
            </span>
          </div>
        </Collapse>
      ))}
    </div>
  )
}
