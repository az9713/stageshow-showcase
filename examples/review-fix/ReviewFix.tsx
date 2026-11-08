import { Stage, Window, Bar, Row, Icon, Card, Badge, Roll, Collapse, type Act, type Layout } from '../../kit'
import './review-fix.css'

// A code review on one file: a finding pins to line 42, the fix lands as a
// red/green pair under it, and the finding's badge turns from High to Fixed.
// The loop resets on the next-file key: the reviewed view fades up and away
// over the fresh pass of the diff.

type Ghost = 'off' | 'on' | 'fade'
type S = { pinned: boolean; fixed: boolean; resolved: boolean; ghost: Ghost }

const INITIAL: S = { pinned: false, fixed: false, resolved: false, ghost: 'off' }
const POSTER: S = { pinned: true, fixed: true, resolved: true, ghost: 'off' }

// Filler lines: [indent steps, bar width]
const ABOVE: [number, number][] = [[1, 212], [1, 286], [2, 176], [2, 248], [1, 124]]
const BELOW: [number, number][] = [[1, 196], [1, 304], [2, 152], [2, 262], [1, 108], [0, 40], [0, 0], [0, 228], [1, 184], [1, 284], [2, 206], [2, 126]]

const MSG = 'Path from the request is read without a check.'

function Filler({ n, indent, w }: { n: number; indent: number; w: number }) {
  return (
    <div className="rf-line">
      <span className="rf-num">{n}</span>
      <span className="rf-mark" />
      <span className="rf-code">{w > 0 && <Bar w={w} h={6} tone={3} style={{ marginLeft: `${indent * 2}ch` }} />}</span>
    </div>
  )
}

/** The real line, in quiet syntax color; `hl` marks the changed words. */
function Line42({ variant, layout }: { variant: 'plain' | 'del' | 'add'; layout: Layout }) {
  const head = (
    <>
      <span className="rf-k">const</span> data = <span className="rf-k">await</span> fs.<span className="rf-f">readFile</span>(
    </>
  )
  if (variant === 'add') {
    const changed = (
      <span className="rf-hl">
        <span className="rf-f">safeJoin</span>(root, userPath)
      </span>
    )
    // At phone width the added line soft-wraps after the open paren
    return layout === 'compact' ? (
      <>
        <span className="rf-src">{'  '}{head}</span>
        <span className="rf-src">{'    '}{changed})</span>
      </>
    ) : (
      <span className="rf-src">{'  '}{head}{changed})</span>
    )
  }
  return (
    <span className="rf-src">
      {'  '}{head}<span className="rf-hl">userPath</span>)
    </span>
  )
}

function Diff({ s, layout }: { s: S; layout: Layout }) {
  const compact = layout === 'compact'
  const above = compact ? ABOVE.slice(1) : ABOVE
  const start = 42 - above.length
  return (
    <div className="rf-diff">
      <div className="rf-hunk">
        <span className="rf-num" />
        <span className="rf-mark" />
        <Bar w={compact ? 120 : 148} h={6} tone={2} />
      </div>
      {above.map(([i, w], k) => <Filler key={k} n={start + k} indent={i} w={w} />)}
      <div className="rf-line" data-kind={s.fixed ? 'del' : undefined} data-target="line-42">
        <span className="rf-num" data-flag={(s.pinned && !s.resolved) || undefined}>42</span>
        <span className="rf-mark">{s.fixed ? '−' : ''}</span>
        <Line42 variant={s.fixed ? 'del' : 'plain'} layout={layout} />
      </div>
      <Collapse open={s.fixed}>
        <div className="rf-line" data-kind="add" data-target="line-42-fix">
          <span className="rf-num">42</span>
          <span className="rf-mark">+</span>
          <span className="rf-stack"><Line42 variant="add" layout={layout} /></span>
        </div>
      </Collapse>
      <Collapse open={s.pinned} reveal="drop">
        <div className="rf-thread">
          <Card pad="small" gap={8} className="rf-finding" data-target="finding">
            <Badge tone={s.resolved ? 'success' : 'accent'} className="rf-badge">
              <Roll variant="fade">{s.resolved ? 'Fixed' : 'High'}</Roll>
            </Badge>
            <span className="rf-msg">{MSG}</span>
          </Card>
        </div>
      </Collapse>
      {BELOW.map(([i, w], k) => <Filler key={k} n={43 + k} indent={i} w={w} />)}
    </div>
  )
}

function Sidebar() {
  const file = <Icon name="file" size={14} />
  return (
    <div className="rf-side">
      <div className="rf-side-label"><Bar w={64} h={5} tone={2} /></div>
      <Row pad={8} lead={file} title={<Bar w={72} tone={3} />} />
      <Row pad={8} lead={file} title={<Bar w={96} tone={3} />} />
      <Row pad={8} lead={file} title={<span className="rf-file">upload.ts</span>} selected />
      <Row pad={8} lead={file} title={<Bar w={84} tone={3} />} />
      <Row pad={8} lead={file} title={<Bar w={60} tone={3} />} />
      <div className="rf-side-label"><Bar w={52} h={5} tone={2} /></div>
      <Row pad={8} lead={file} title={<Bar w={90} tone={3} />} />
      <Row pad={8} lead={file} title={<Bar w={70} tone={3} />} />
      <Row pad={8} lead={file} title={<Bar w={104} tone={3} />} />
    </div>
  )
}

function Pane({ s, layout }: { s: S; layout: Layout }) {
  return (
    <div className="rf-pane">
      <Diff s={s} layout={layout} />
      {s.ghost !== 'off' && (
        <div className="rf-ghost" data-fade={s.ghost === 'fade' || undefined} data-snap aria-hidden>
          <Diff s={POSTER} layout={layout} />
        </div>
      )}
    </div>
  )
}

async function script(a: Act<S>) {
  await a.wait(1300)
  // 1. The finding pins under line 42
  a.set({ pinned: true })
  a.mark('pinned')
  await a.wait(2700)
  // 2. The fix lands as a removed and an added line
  a.set({ fixed: true })
  a.mark('fix')
  await a.wait(1900)
  // 3. The finding closes in place
  a.set({ resolved: true })
  a.mark('fixed')
  await a.wait(2600)
  // Reset: the next-file key; the reviewed view lifts away over a fresh pass
  await a.key(']')
  await a.snap({ ghost: 'on' })
  await a.snap({ pinned: false, fixed: false, resolved: false })
  await a.wait(60)
  a.set({ ghost: 'fade' })
  a.mark('seam')
  await a.wait(520)
  await a.snap({ ghost: 'off' })
}

export function ReviewFix() {
  return (
    <Stage
      width={900}
      height={420}
      compact={{ below: 560, width: 358, height: 320 }}
      theme="dark"
      className="rf"
      initial={INITIAL}
      poster={POSTER}
      script={script}
      keys="bottom-right"
    >
      {(s, _rect, layout) =>
        layout === 'compact' ? (
          <Window className="rf-win" title="server/upload.ts">
            <Pane s={s} layout={layout} />
          </Window>
        ) : (
          <Window className="rf-win" title="server/upload.ts" sidebar={<Sidebar />} sidebarWidth={196}>
            <Pane s={s} layout={layout} />
          </Window>
        )
      }
    </Stage>
  )
}
