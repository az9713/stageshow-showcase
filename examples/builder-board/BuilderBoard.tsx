import { Stage, Window, Row, Check, Meter, States, Badge, Button, Roll, Bar, Divider } from '../../kit'
import type { Act } from '../../kit'
import './builder-board.css'

type Status = 'queued' | 'building' | 'filming' | 'passed'

type S = {
  st: Status[]
  p: number[]
  lit: number
  chip: string
  done: boolean
}

const NAMES = ['intake-hero', 'platform-bento', 'audit-chart', 'brain-answer', 'memory-row', 'skill-install']
// Progress per tick: each builder runs at its own pace
const RATE = [0.17, 0.12, 0.24, 0.2, 0.22, 0.26]
const TICK = 700
const FILM_AT = 0.75
const MAX = 3
// Filler: the step each builder is on, as a bar of its own width
const STEP_W = [96, 72, 110, 84, 64, 102]

const ALL_PASSED: S = {
  st: ['passed', 'passed', 'passed', 'passed', 'passed', 'passed'],
  p: [1, 1, 1, 1, 1, 1],
  lit: -1,
  chip: '6 of 6 passed',
  done: true,
}

const active = (st: Status[]) => st.filter((x) => x === 'building' || x === 'filming').length
const chipFor = (st: Status[]) => `${active(st)} active · max ${MAX}`

async function script(a: Act<S>) {
  // The finished board holds, then a new run is started by hand
  await a.wait(500)
  await a.move({ at: 'run', x: 0.88, y: 0.72 })
  await a.click({ at: 'run', x: 0.88, y: 0.72 })
  a.mark('reset')

  // The new run clears the board, last row first, then three builders start
  let st: Status[] = ['passed', 'passed', 'passed', 'passed', 'passed', 'passed']
  let p = [1, 1, 1, 1, 1, 1]
  for (const i of [5, 4, 3, 2, 1, 0]) {
    st = st.map((x, j) => (j === i ? 'queued' : x))
    p = p.map((x, j) => (j === i ? 0 : x))
    await a.set({ st, p })
    await a.wait(70)
  }
  await a.wait(450)
  for (const i of [0, 1, 2]) {
    st = st.map((x, j) => (j === i ? 'building' : x))
    p = p.map((x, j) => (j === i ? 0.04 : x))
    // The chip rolls once, with the first builder, to the count the run settles at
    await a.set(i === 0 ? { st, p, lit: i, chip: `${MAX} active · max ${MAX}`, done: false } : { st, p, lit: i })
    await a.wait(120)
  }
  void a.move(a.layout === 'compact' ? { x: 190, y: 76 } : { x: 660, y: 76 })
  a.mark('running')

  let lit = 2
  while (st.some((x) => x !== 'passed')) {
    await a.wait(TICK)
    const nextP = p.map((v, i) => (st[i] === 'building' || st[i] === 'filming' ? Math.min(1, v + RATE[i]) : v))
    const nextSt = st.map((x, i): Status => {
      if (x !== 'building' && x !== 'filming') return x
      if (nextP[i] >= 1) return 'passed'
      if (nextP[i] >= FILM_AT) return 'filming'
      return 'building'
    })
    const changed = nextSt.map((x, i) => x !== st[i])
    const filmed = changed.map((c, i) => c && nextSt[i] === 'filming')
    const passed = changed.map((c, i) => c && nextSt[i] === 'passed')
    if (filmed.some(Boolean)) lit = filmed.lastIndexOf(true)
    if (passed[lit]) lit = -1
    st = nextSt
    p = nextP
    const allDone = st.every((x) => x === 'passed')
    // A freed slot is refilled a beat later, so the chip waits for the refill
    const refill = passed.some(Boolean) && st.includes('queued')
    await a.set(refill ? { st, p, lit } : { st, p, lit, chip: allDone ? '6 of 6 passed' : chipFor(st), done: allDone })
    if (allDone) break

    // A finished builder frees a slot: the next queued row starts a beat later
    let free = MAX - active(st)
    if (passed.some(Boolean) && free > 0) {
      await a.wait(300)
      while (free > 0 && st.includes('queued')) {
        const i = st.indexOf('queued')
        st = st.map((x, j) => (j === i ? 'building' : x))
        p = p.map((x, j) => (j === i ? 0.04 : x))
        lit = i
        free--
      }
      await a.set({ st, p, lit, chip: chipFor(st) })
    }
  }
  a.mark('payoff')
  await a.wait(2000)
}

function Chip({ s }: { s: S }) {
  return (
    <Badge tone={s.done ? 'success' : 'neutral'} className="bb-chip">
      <Roll>{s.chip}</Roll>
    </Badge>
  )
}

function RunAgain() {
  return <Button size="small" data-target="run">Run again</Button>
}

function Board({ s, compact }: { s: S; compact: boolean }) {
  return (
    <div className="bb-board">
      {compact && (
        <div className="bb-head">
          <Chip s={s} />
          <span className="bb-rest" />
          <RunAgain />
        </div>
      )}
      <div className="bb-list">
        {NAMES.map((name, i) => {
          const st = s.st[i]
          const lit = s.lit === i && st !== 'passed'
          const tone = st === 'passed' ? 'success' : lit ? 'accent' : 'neutral'
          return (
            <div key={name}>
              {i > 0 && <Divider />}
              <Row
                pad={compact ? 8 : 12}
                lead={<Check on={st === 'passed'} pending={st === 'building' || st === 'filming'} size={16} />}
                title={<span className="bb-name">{name}</span>}
              >
                <span className="bb-trail">
                  {!compact && <span className="bb-step"><Bar w={STEP_W[i]} h={6} tone={2} /></span>}
                  <Meter
                    className="bb-meter"
                    value={s.p[i]}
                    tone={st === 'passed' ? 'success' : lit ? 'accent' : 'ink'}
                  />
                  <States
                    className="bb-status"
                    value={st}
                    align="end"
                    states={{
                      queued: <Badge>queued</Badge>,
                      building: <Badge tone={tone === 'accent' ? 'accent' : 'neutral'}>building</Badge>,
                      filming: <Badge tone={tone === 'accent' ? 'accent' : 'neutral'}>filming</Badge>,
                      passed: <Badge tone="success">passed</Badge>,
                    }}
                  />
                </span>
              </Row>
            </div>
          )
        })}
      </div>
      <div className="bb-history">
        <Divider />
        <div className="bb-history__label"><Bar w={64} h={6} tone={3} /></div>
        {[180, 132, 156, 120].map((w, i) => (
          <div key={i} className="bb-history__row">
            <Bar w={10} h={10} r={5} tone={2} />
            <Bar w={w} h={6} tone={2} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Sidebar() {
  return (
    <div className="bb-side">
      {[70, 58, 84, 64, 76].map((w, i) => (
        <div key={i} className="bb-side__item" data-on={i === 1 || undefined}>
          <Bar w={12} h={12} r={3} tone={i === 1 ? 4 : 2} />
          <Bar w={w} h={6} tone={i === 1 ? 4 : 2} />
        </div>
      ))}
    </div>
  )
}

export function BuilderBoard() {
  return (
    <Stage<S>
      width={900}
      height={420}
      compact={{ below: 560, width: 358, height: 320 }}
      theme="dark"
      accent="#fb923c"
      className="bb"
      initial={ALL_PASSED}
      poster={ALL_PASSED}
      script={script}
      cursor={{ at: { wide: { x: 660, y: 76 }, compact: { x: 190, y: 76 } }, style: 'real' }}
    >
      {(s, _rect, layout) =>
        layout === 'compact' ? (
          <Window title="builders" className="bb-window bb-window--compact">
            <Board s={s} compact />
          </Window>
        ) : (
          <Window
            title="builders"
            sidebar={<Sidebar />}
            sidebarWidth={176}
            lead={<Chip s={s} />}
            toolbar={<RunAgain />}
            className="bb-window bb-window--wide"
          >
            <Board s={s} compact={false} />
          </Window>
        )
      }
    </Stage>
  )
}
