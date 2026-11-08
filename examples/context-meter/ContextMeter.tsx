import { Stage, Window, Bar, Meter, Count, Collapse, Caret, Card, type Act } from '../../kit'
import './context-meter.css'

// A session's work, as filler: an action line (a dot, then the step) or its
// result indented under it. Widths vary line to line.
const LINES: { kind: 'act' | 'out'; w: number }[] = [
  { kind: 'act', w: 236 },
  { kind: 'out', w: 312 },
  { kind: 'out', w: 188 },
  { kind: 'act', w: 274 },
  { kind: 'out', w: 352 },
  { kind: 'act', w: 206 },
  { kind: 'out', w: 288 },
  { kind: 'out', w: 164 },
  { kind: 'act', w: 258 },
  { kind: 'out', w: 330 },
  { kind: 'out', w: 214 },
]
const OPEN_LINES = 8
// Items in reading order: the lines, then the notice, the two commands and the result
const NOTICE = LINES.length
const P1 = NOTICE + 1
const ROW = NOTICE + 2
const P2 = NOTICE + 3
const ITEMS = P2 + 1

type S = {
  shown: number
  tokens: number
  hot: boolean
  notice: boolean
  p1: boolean
  cmd1: string
  sent1: boolean
  row: boolean
  file: boolean
  p2: boolean
  cmd2: string
  sent2: boolean
  gone: number
  scrolled: boolean
}

const initial: S = {
  shown: OPEN_LINES,
  tokens: 120,
  hot: false,
  notice: false,
  p1: false,
  cmd1: '',
  sent1: false,
  row: false,
  file: false,
  p2: false,
  cmd2: '',
  sent2: false,
  gone: 0,
  scrolled: false,
}

const poster: S = {
  ...initial,
  shown: LINES.length,
  tokens: 204,
  hot: true,
  notice: true,
  p1: true,
  cmd1: '/handoff',
  sent1: true,
  row: true,
  file: true,
  scrolled: true,
}

async function script(a: Act<S>) {
  await a.wait(900)

  // 1. Work streams in; the meter rolls with it
  for (const [n, t] of [[9, 146], [10, 172], [11, 191]] as const) {
    await a.set({ shown: n, tokens: t, scrolled: n > 9 })
    await a.wait(650)
  }

  // 2. Crossing 200k: the meter turns, the notice slides in
  a.mark('hot')
  await a.set({ tokens: 204, hot: true })
  await a.wait(350)
  await a.set({ notice: true })
  await a.wait(1700)

  // 3. /handoff, and the file is written
  await a.set({ p1: true })
  await a.wait(450)
  await a.type('cmd1', '/handoff')
  await a.wait(250)
  await a.key('enter')
  await a.set({ sent1: true })
  await a.wait(250)
  await a.set({ row: true })
  await a.wait(150)
  await a.set({ file: true })
  a.mark('handoff')
  await a.wait(2300)

  // 4. /clear: the thread leaves, the meter rolls back to lean
  await a.set({ p2: true })
  await a.wait(450)
  await a.type('cmd2', '/clear')
  await a.wait(250)
  await a.key('enter')
  await a.set({ sent2: true, tokens: 18, hot: false, scrolled: false, file: false })
  a.mark('clear')
  await a.stagger(Array.from({ length: ITEMS }, (_, i) => i), async (i) => { await a.set({ gone: i + 1 }) }, 45)
  await a.wait(500)
  // Everything is closed: put the commands back while nothing shows them
  await a.snap({ shown: 0, gone: 0, notice: false, p1: false, cmd1: '', sent1: false, row: false, p2: false, cmd2: '', sent2: false })
  await a.wait(60)

  // The lean session fills again, back to the opening frame
  const refill = [44, 44, 70, 70, 96, 96, 120, 120]
  for (let n = 1; n <= OPEN_LINES; n++) {
    await a.set({ shown: n, tokens: refill[n - 1] })
    await a.wait(300)
  }
  await a.wait(900)
}

function Line({ kind, w }: { kind: 'act' | 'out'; w: number }) {
  return (
    <div className="cm-line" data-kind={kind}>
      <span className="cm-mark">{kind === 'act' ? '●' : '└'}</span>
      <Bar w={w} h={6} tone={kind === 'act' ? 5 : 3} />
    </div>
  )
}

function Command({ text, live }: { text: string; live: boolean }) {
  return (
    <div className="cm-line cm-prompt">
      <span className="cm-mark cm-sigil">❯</span>
      <span className="cm-cmd" data-typing>{text}</span>
      {live && <Caret still={text.length > 0} />}
    </div>
  )
}

export function ContextMeter() {
  return (
    <Stage<S>
      width={720}
      height={340}
      compact={{ below: 560, width: 358, height: 320 }}
      theme="dark"
      tokens={{ '--ss-accent': '#fb923c', '--ss-success': '#2dd4bf' }}
      keys="bottom-right"
      className="cm"
      initial={initial}
      poster={poster}
      script={script}
    >
      {(s, _rect, layout) => {
        const open = (i: number, on: boolean) => on && i >= s.gone
        return (
          <>
          <Window chrome="terminal" title="session" className="cm-win" body={{ className: 'cm-body' }}>
            <div className="cm-status">
              <Meter className="cm-meter" value={s.tokens / 240} tone={s.hot ? 'warning' : 'ink'} />
              <Count className="cm-count" data-hot={s.hot || undefined} value={s.tokens} format={(n) => `${Math.round(n)}k`} />
              <span className="cm-status-rest">
                <Bar w={64} h={6} tone={3} />
                <Bar w={48} h={6} tone={2} />
              </span>
            </div>
            <div className="cm-view" data-scrolled={s.scrolled || undefined}>
              <div className="cm-spacer" />
              <div className="cm-thread">
                {LINES.map((l, i) => (
                  <Collapse key={i} open={open(i, i < s.shown)}>
                    <Line {...l} />
                  </Collapse>
                ))}
                <Collapse open={open(NOTICE, s.notice)} reveal="drop" from="below">
                  <div className="cm-notice">
                    <span className="cm-mark cm-warn">●</span>
                    <span className="cm-notice-text">Context at 204k. Write a handoff, then clear.</span>
                  </div>
                </Collapse>
                <Collapse open={open(P1, s.p1)}>
                  <Command text={s.cmd1} live={!s.sent1} />
                </Collapse>
                <Collapse open={open(ROW, s.row)}>
                  <div className="cm-line cm-done">
                    <span className="cm-mark cm-ok">✓</span>
                    <span>HANDOFF.md written</span>
                  </div>
                </Collapse>
                <Collapse open={open(P2, s.p2)}>
                  <Command text={s.cmd2} live={!s.sent2} />
                </Collapse>
              </div>
            </div>
          </Window>
          {layout === 'wide' && (
            <Card pad="small" gap={8} className="cm-file" data-fresh={s.file || undefined}>
                <div className="cm-file-name">HANDOFF.md</div>
                <div className="cm-sec">
                  <div className="cm-h"><span className="cm-hash">##</span> Current state</div>
                  <div className="cm-bl"><Bar w={128} h={6} tone={3} /></div>
                  <div className="cm-bl"><Bar w={96} h={6} tone={3} /></div>
                </div>
                <div className="cm-sec">
                  <div className="cm-h"><span className="cm-hash">##</span> Next task</div>
                  <div className="cm-bl"><Bar w={112} h={6} tone={3} /></div>
                </div>
            </Card>
          )}
          </>
        )
      }}
    </Stage>
  )
}
