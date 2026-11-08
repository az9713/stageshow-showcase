import { Stage, Window, Bar, Badge, Roll, type Act } from '../../kit'
import './ste-rewrite.css'

// A long sentence in a Markdown guide is rewritten into Simplified Technical
// English: one sentence per line, each with its own word counter in the lint
// gutter. Real strings: the title, the old sentence, the two new ones and the
// counters. Everything else is filler.

const OLD = 'The configuration file, which should have been validated by the deployment script before it was copied to the server, was not checked, and as a result the service failed to start after the update was applied.'
const NEW_A = 'The deployment script did not validate the configuration file before it copied the file to the server.'
const NEW_B = 'As a result, the service did not start after the update.'

type S = { sel: number; phase: 'old' | 'new'; fixed: boolean; second: boolean }

const initial: S = { sel: 0, phase: 'old', fixed: false, second: false }
const poster: S = { sel: OLD.length, phase: 'new', fixed: true, second: true }

function Filler({ lines }: { lines: (number | string)[] }) {
  return (
    <div className="ste-para">
      {lines.map((w, i) => (
        <div key={i} className="ste-line">
          <Bar w={w} tone={3} />
        </div>
      ))}
    </div>
  )
}

async function script(a: Act<S>) {
  await a.wait(1200)
  // Into the start of the sentence: the I-beam lands left of its first letter
  const r = a.rect('old')
  const lh = a.layout === 'compact' ? 22 : 24
  await a.move({ x: r.x + 1, y: r.y + lh / 2 })
  a.mark('select')
  await a.wait(200)
  // Select left to right; the highlight is read from the I-beam every frame
  const e = a.rect('old-end')
  await a.drag({ x: e.x + 2, y: e.y + e.height / 2 }, (at) => a.put({ sel: a.caret('old', at) }), { duration: 1300 })
  await a.wait(500)
  // Quick fix: the rewrite replaces the selection as moving text
  await a.key('cmd+.')
  a.mark('rewrite')
  await a.set({ phase: 'new' })
  await a.wait(520)
  // The cursor clears the new lines once their slot has settled
  void a.move('rest')
  await a.set({ fixed: true })
  await a.wait(160)
  await a.set({ second: true })
  a.mark('payoff')
  await a.wait(2800)
  // Undo: the new counter leaves first, then the old sentence comes back selected
  await a.key('cmd+z')
  a.mark('undo')
  await a.set({ second: false })
  await a.wait(80)
  await a.set({ phase: 'old', fixed: false })
  await a.wait(1000)
  // A click in the margin clears the selection: the opening frame again
  await a.click('rest')
  await a.set({ sel: 0 })
  await a.wait(700)
}

export function SteRewrite() {
  return (
    <Stage
      width={720}
      height={340}
      compact={{ below: 560, width: 358, height: 320 }}
      theme="dark"
      className="ste"
      initial={initial}
      poster={poster}
      script={script}
      cursor={{ at: 'rest', style: 'real' }}
    >
      {(s, rect, layout) => {
        // The sentence's slot takes the height of the text in it, so the prose below reflows
        const h = rect(s.phase === 'old' ? 'old' : 'new').height
        return (
        <Window title="install-guide.md" className="ste-win" body={{ className: 'ste-body', 'data-cursor': 'ibeam' }}>
          {layout === 'wide' && (
            <div className="ste-line ste-h">
              <span className="ste-mark">##</span>
              <Bar w={150} tone={4} h={7} />
            </div>
          )}
          <Filler lines={layout === 'wide' ? ['100%', '58%'] : ['100%', '64%']} />
          <div className="ste-block">
            <div className="ste-gut">
              <Badge tone={s.fixed ? 'success' : 'warning'} className="ste-count">
                <Roll>{s.fixed ? '17 / 25' : '36 / 25'}</Roll>
              </Badge>
            </div>
            <div className="ste-stack" style={{ height: h || undefined }}>
              <div className="ste-old" data-on={s.phase === 'old' || undefined} data-target="old">
                <span className="ste-sel" data-snap>{OLD.slice(0, s.sel)}</span>
                {OLD.slice(s.sel)}
                <span className="ste-end" data-target="old-end" />
              </div>
              <div className="ste-new" data-target="new" data-on={s.phase === 'new' || undefined}>
                <div className="ste-sent ste-a">
                  <span className="ste-txt">{NEW_A}</span>
                </div>
                <div className="ste-sent ste-b">
                  <span className="ste-gut2" data-show={s.second || undefined}>
                    <Badge tone="success" className="ste-count">11 / 25</Badge>
                  </span>
                  <span className="ste-txt">{NEW_B}</span>
                </div>
              </div>
            </div>
            <span className="ste-rest" data-target="rest" />
          </div>
          <Filler lines={layout === 'wide' ? ['100%', '94%', '100%', '71%'] : ['100%', '88%', '100%', '76%']} />
        </Window>
        )
      }}
    </Stage>
  )
}
