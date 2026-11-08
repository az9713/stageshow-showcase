import { Chart, Follow, Roll, Stage, Window, chartPoints, type Act } from '../../kit'
import './audit.css'

// An audit of one developer's Claude Code history, as a scrubbed bar chart.
// Each bar is one repeated agent failure, counted across 2,466 transcripts;
// each count became one rule in his CLAUDE.md. The pointer runs across the
// columns and the headline reads out the column under it: the count rolls,
// the rule's name and its detail line change a beat behind it.
//
// Beats (about 12s): the pointer rests on Finish (261), the poster. It moves
// left onto Path first and the header rolls to 493; back right to 261; then
// on across 246, 92 and 77 with short stops; then it travels back to Finish
// and holds. The travel back is the seam: the loop begins on the same frame.
//
// Kept from chart-scrub (the gold): the headline is the readout, no tooltip
// box; the readout follows the pointer (nearest column, updated as it moves);
// one stage, one window inset at the top and running off the bottom.
// Changed: a column chart of five rules, slate bars with the one under the
// pointer lit orange, a soft column highlight that springs between columns
// (Follow), the arrow pointer (an HTML report, not a charting app), dark.
//
// Real strings: the file name, the subhead, the five column labels, and the
// header's count, rule and detail.

type S = { bar: number }

const RULES = [
  { n: 493, rule: 'Find the path before you read it', detail: 'failed Read calls, 3.5% of all reads', label: 'Path first', short: 'Paths' },
  { n: 261, rule: 'Finish, or say what you left', detail: 'corrections, the largest clean category', label: 'Finish', short: 'Finish' },
  { n: 246, rule: 'Smallest change that works', detail: 'corrections', label: 'Smallest', short: 'Smallest' },
  { n: 92, rule: 'Questions are read-only', detail: 'of 583 questions triggered an edit', label: 'Read-only Qs', short: 'Questions' },
  { n: 77, rule: 'Never kill a process by name', detail: 'kill-by-pattern commands', label: 'No kill-by-name', short: 'Kills' },
]
const DATA = RULES.map((r) => r.n)

// The plot's size in each design; the chart, the labels, the highlight and
// the pointer's aim all come from chartPoints with these props
const PLOT = { wide: { w: 784, h: 150 }, compact: { w: 286, h: 104 } }
// The pointer runs across at one height, as a hand scrubbing a chart does
const AIM_Y = 0.78
const REST = 1

const geometry = (layout: 'wide' | 'compact') => {
  const { w, h } = PLOT[layout]
  const pts = chartPoints({ data: DATA, kind: 'bars', width: w, height: h })
  const gap = Math.max(2, Math.round(w / DATA.length / 4))
  const bw = (w - gap * (DATA.length - 1)) / DATA.length
  return { w, h, pts, gap, bw }
}

const aim = (layout: 'wide' | 'compact', i: number) => {
  const g = geometry(layout)
  return { at: 'plot', x: g.pts[i]!.x / g.w, y: AIM_Y }
}

async function go(a: Act<S>, i: number, duration: number) {
  const g = geometry(a.layout)
  const box = a.rect('plot')
  let last = -1
  await a.move(aim(a.layout, i), {
    duration,
    path: (e, from, to) => ({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e }),
    onMove: (pt) => {
      const x = pt.x - box.x
      let near = 0
      for (let k = 1; k < g.pts.length; k++) if (Math.abs(g.pts[k]!.x - x) < Math.abs(g.pts[near]!.x - x)) near = k
      if (near !== last) {
        last = near
        a.put({ bar: near })
      }
    },
  })
  a.put({ bar: i })
}

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark('first')
  await go(a, 0, 650)
  await a.wait(1500)
  a.mark('finish')
  await go(a, 1, 650)
  await a.wait(1500)
  a.mark('across')
  await go(a, 2, 450)
  await a.wait(750)
  await go(a, 3, 450)
  await a.wait(750)
  await go(a, 4, 450)
  await a.wait(1100)
  a.mark('return')
  await go(a, REST, 1300)
  a.mark('hold')
  await a.wait(1900)
}

export function AuditChart() {
  return (
    <Stage<S>
      width={960}
      height={420}
      compact={{ below: 720, width: 358, height: 352 }}
      theme="dark"
      initial={{ bar: REST }}
      poster={{ bar: REST }}
      script={script}
      cursor={{ at: { wide: aim('wide', REST), compact: aim('compact', REST) }, still: true }}
      className="ac"
    >
      {(s, _rect, layout) => {
        const g = geometry(layout)
        const r = RULES[s.bar]!
        const band = { x: g.pts[s.bar]!.x - g.bw / 2 - 10, y: -12, width: g.bw + 20, height: g.h + 12 }
        const sub = <div className="ac-sub">2,466 transcripts · 25 May – 12 Aug 2026</div>
        return (
          <Window url="claude-history-audit.html" urlShape="pill" nav className="ac-win">
            <div className="ac-body">
              {layout === 'compact' && sub}
              <div className="ac-head">
                <div className="ac-trio">
                  <div className="ac-value">
                    <Roll stagger={25}>{String(r.n)}</Roll>
                  </div>
                  <div className="ac-names">
                    <div className="ac-rule">
                      <Roll variant="fade" delay={60}>{r.rule}</Roll>
                    </div>
                    <div className="ac-detail">
                      <Roll variant="fade" delay={120}>{r.detail}</Roll>
                    </div>
                  </div>
                </div>
                {layout === 'wide' && sub}
              </div>
              <div className="ac-plot" data-target="plot" data-lit={s.bar} style={{ width: g.w, height: g.h }}>
                <span className="ac-grid" style={{ top: 0 }} />
                <span className="ac-grid" style={{ top: Math.round(g.h / 2) }} />
                <Follow to={band} stiffness={0.14} className="ac-band" />
                <Chart data={DATA} kind="bars" width={g.w} height={g.h} className="ac-chart" />
                <span className="ac-base" />
              </div>
              <div className="ac-axis" style={{ width: g.w }}>
                {RULES.map((rule, i) => (
                  <span key={rule.label} className="ac-label" data-on={i === s.bar ? '' : undefined} style={{ left: g.pts[i]!.x }}>
                    {layout === 'wide' ? rule.label : rule.short}
                  </span>
                ))}
              </div>
            </div>
          </Window>
        )
      }}
    </Stage>
  )
}
