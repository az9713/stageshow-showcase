import type { CSSProperties, ReactNode } from 'react'
import { Stage, Window, Bar, Text, Collapse, Caret, Card } from '../../kit'
import './HookBlock.css'

type S = {
  /** /clear ran: every line leaves, then the session's history comes back as new */
  gone: boolean
  c1: boolean
  blocked: boolean
  c2: boolean
  stopped: boolean
  prompt: boolean
  clear: string
}

const START: S = { gone: false, c1: false, blocked: false, c2: false, stopped: false, prompt: false, clear: '' }
const POSTER: S = { ...START, c1: true, blocked: true, c2: true, stopped: true }

// Earlier work in the session: filler, then the one line the story needs
type H = { mark?: 'tool' | 'you'; bar?: number; filler?: string; text?: ReactNode; group?: boolean }
const HISTORY: H[] = [
  { bar: 180 },
  { mark: 'you', bar: 210, group: true },
  { mark: 'tool', bar: 150, group: true },
  { bar: 240 },
  { bar: 170 },
  { mark: 'tool', bar: 120, group: true },
  { bar: 200 },
  { mark: 'tool', filler: 'npm run dev', group: true },
  { text: <>started dev server · <b className="hb-pid">PID 48213</b></> },
]

// Reverse stagger out (last line first), top-down stagger back in
const STEP = 40
const VISIBLE = 9

function line(i: number, outRank: number): CSSProperties {
  return { '--in': `${Math.max(0, i - (HISTORY.length - VISIBLE)) * 55}ms`, '--out': `${Math.min(outRank, 9) * STEP}ms` } as CSSProperties
}

function Mark({ kind }: { kind?: H['mark'] | 'ok' | 'no' | 'run' }) {
  if (kind === 'tool') return <span className="hb-mark">●</span>
  if (kind === 'run') return <span className="hb-mark hb-mark--run">●</span>
  if (kind === 'you') return <span className="hb-mark hb-mark--you">❯</span>
  return <span className="hb-mark" />
}

export function HookBlock() {
  return (
    <Stage<S>
      width={720}
      height={340}
      compact={{ below: 560, width: 358, height: 320 }}
      theme="dark"
      className="hb"
      initial={START}
      poster={POSTER}
      script={async (a) => {
        await a.wait(1300)
        await a.set({ c1: true })
        await a.wait(1300)
        a.mark('blocked')
        await a.set({ blocked: true })
        await a.wait(2600)
        await a.set({ c2: true })
        await a.wait(1100)
        a.mark('payoff')
        await a.set({ stopped: true })
        await a.wait(2400)
        await a.set({ prompt: true })
        await a.wait(600)
        await a.type('clear', '/clear', { interval: 90 })
        await a.wait(450)
        a.mark('clear')
        await a.set({ gone: true })
        await a.wait(600)
        await a.snap({ c1: false, blocked: false, c2: false, stopped: false, prompt: false, clear: '' })
        await a.set({ gone: false })
        await a.wait(1100)
      }}
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact'
        return (<>
          <Window chrome="terminal" title="agent" className="hb-win">
            <div className="hb-view" data-crop data-gone={s.gone || undefined}>
              {HISTORY.map((h, i) => (
                <div key={i} className="hb-line hb-hist" data-group={h.group || undefined} style={line(i, 5 + HISTORY.length - 1 - i)}>
                  <Mark kind={h.mark} />
                  {h.bar && <Bar w={h.bar} h={6} tone={h.mark ? 4 : 3} />}
                  {h.filler && <Text filler tone={4} w={86}>{h.filler}</Text>}
                  {h.text && <span className="hb-out">{h.text}</span>}
                </div>
              ))}

              <Collapse open={s.c1} style={line(0, 4)}>
                <div className="hb-line" data-group>
                  <Mark kind="tool" />
                  <span className="hb-cmd" data-struck={s.blocked || undefined}>taskkill /IM node.exe /F</span>
                </div>
              </Collapse>

              <Collapse open={s.blocked} style={line(0, 3)}>
                <div className="hb-hook-wrap hb-line">
                  <div className="hb-hook" data-target="hook">
                    <div className="hb-hook__head"><span className="hb-hook__x">✕</span>PreToolUse hook · blocked</div>
                    <div className="hb-hook__why">Never kill a process by name.</div>
                    <div className="hb-hook__why">Kill only a PID you started.</div>
                  </div>
                </div>
              </Collapse>

              <Collapse open={s.c2} style={line(0, 2)}>
                <div className="hb-line" data-group>
                  <Mark kind="run" />
                  <span className="hb-cmd hb-cmd--live">taskkill /PID 48213 /F</span>
                </div>
              </Collapse>

              <Collapse open={s.stopped} style={line(0, 1)}>
                <div className="hb-line" data-target="stopped">
                  <span className="hb-mark" />
                  <span className="hb-ok">✓</span>
                  <span className="hb-out hb-out--strong">stopped 48213</span>
                </div>
              </Collapse>

              <Collapse open={s.prompt} style={line(0, 0)}>
                <div className="hb-line" data-group>
                  <Mark kind="you" />
                  <span className="hb-typed" data-typing>{s.clear}</span>
                  <Caret still={s.clear.length > 0 && s.clear.length < 6} />
                </div>
              </Collapse>
            </div>
          </Window>

          {/* The hook's source, in the wide column from the first frame: it comes
              forward as the block lands and steps back with /clear. Wide only;
              the 358 column has no margin for it to sit over. */}
          {!compact && (
            <Card flush pad="small" className="hb-sat" data-show={(s.blocked && !s.gone) || undefined}>
              <div><span className="hb-sat__head">settings.json</span></div>
              <div className="hb-json">
                <div className="hb-json__l"><span className="hb-key">"PreToolUse"</span>: [</div>
                <div className="hb-json__l" data-in><span className="hb-key">"matcher"</span>: <span className="hb-str">"Bash"</span>,</div>
                <div className="hb-json__l hb-json__hit" data-in><span className="hb-key">"command"</span>: <span className="hb-str">"block-kill-by-name.sh"</span></div>
                <div className="hb-json__l"><Bar w={28} h={6} tone={4} /></div>
              </div>
            </Card>
          )}
        </>)
      }}
    </Stage>
  )
}
