import type { CSSProperties } from 'react'
import { Stage, Window, Text, Bar, Row, Count, Connector, Fly, type Act, type Layout } from '../../kit'
import './GraphGrow.css'

// A tool turns source files into a knowledge graph: file chips fly from the
// source list onto the canvas and become nodes, edges draw between them, and
// session.ts emerges as the most connected node.

type Kind = 'chip' | 'dot'
type P = [number, number]
interface Node {
  id: string
  name?: string
  /** Filler chip: a bar this wide instead of a name. */
  bar?: number
  kind: Record<Layout, Kind>
  at: Record<Layout, P>
}

const CHIP = { wide: 'chip', compact: 'chip' } as const
const DOT = { wide: 'dot', compact: 'dot' } as const

// Positions are graph-local: the canvas body (wide) or the area under the
// source strip (compact)
const NODES: Node[] = [
  { id: 'A', name: 'api.ts', kind: CHIP, at: { wide: [120, 70], compact: [62, 40] } },
  { id: 'U', name: 'auth.ts', kind: CHIP, at: { wide: [92, 190], compact: [54, 112] } },
  { id: 'D', name: 'db.ts', kind: CHIP, at: { wide: [545, 66], compact: [282, 40] } },
  { id: 'H', name: 'session.ts', kind: CHIP, at: { wide: [330, 150], compact: [171, 100] } },
  { id: 'R', name: 'README.md', kind: CHIP, at: { wide: [565, 200], compact: [282, 88] } },
  { id: 'N', name: 'notes.md', kind: CHIP, at: { wide: [300, 290], compact: [118, 188] } },
  { id: 'F1', bar: 34, kind: CHIP, at: { wide: [330, 44], compact: [171, 28] } },
  { id: 'F2', bar: 40, kind: { wide: 'chip', compact: 'dot' }, at: { wide: [470, 120], compact: [232, 56] } },
  { id: 'F3', bar: 30, kind: { wide: 'chip', compact: 'dot' }, at: { wide: [200, 120], compact: [110, 76] } },
  { id: 'F4', bar: 38, kind: { wide: 'chip', compact: 'dot' }, at: { wide: [450, 280], compact: [252, 188] } },
  { id: 'd0', kind: DOT, at: { wide: [40, 120], compact: [14, 70] } },
  { id: 'd1', kind: DOT, at: { wide: [230, 40], compact: [118, 16] } },
  { id: 'd2', kind: DOT, at: { wide: [420, 30], compact: [226, 14] } },
  { id: 'd3', kind: DOT, at: { wide: [640, 130], compact: [330, 60] } },
  { id: 'd4', kind: DOT, at: { wide: [650, 290], compact: [336, 176] } },
  { id: 'd5', kind: DOT, at: { wide: [180, 270], compact: [56, 168] } },
  { id: 'd6', kind: DOT, at: { wide: [40, 290], compact: [14, 196] } },
  { id: 'd7', kind: DOT, at: { wide: [400, 240], compact: [200, 178] } },
  { id: 'd8', kind: DOT, at: { wide: [510, 300], compact: [304, 212] } },
  { id: 'd9', kind: DOT, at: { wide: [620, 20], compact: [330, 10] } },
  { id: 'd10', kind: DOT, at: { wide: [250, 220], compact: [150, 166] } },
  { id: 'd11', kind: DOT, at: { wide: [190, 60], compact: [112, 50] } },
  { id: 'd12', kind: DOT, at: { wide: [380, 90], compact: [204, 52] } },
  { id: 'd13', kind: DOT, at: { wide: [690, 220], compact: [346, 130] } },
]
const BY_ID = Object.fromEntries(NODES.map(n => [n.id, n]))
const HUB = 'H'
// A source further down the list, past the crop: filler, never flown
const MORE: Node = { id: 'more', bar: 44, kind: CHIP, at: { wide: [0, 0], compact: [0, 0] } }

// 30 edges among the rest, then 11 that join the hub: 41 in all
const EDGES: [string, string][] = [
  ['A', 'F3'], ['A', 'd11'], ['A', 'd0'], ['A', 'U'], ['A', 'd1'],
  ['U', 'd0'], ['U', 'd6'], ['U', 'N'], ['U', 'd5'],
  ['N', 'd5'], ['N', 'd10'], ['N', 'F4'], ['N', 'd7'],
  ['F4', 'd7'], ['F4', 'd8'], ['F4', 'R'],
  ['R', 'd4'], ['R', 'd13'], ['R', 'd8'], ['R', 'd3'],
  ['D', 'd2'], ['D', 'd9'], ['D', 'F2'], ['D', 'd3'],
  ['F2', 'd3'], ['F1', 'd1'], ['F1', 'd2'], ['F1', 'd12'],
  ['d10', 'd5'], ['d6', 'd5'],
]
const HUB_EDGES = ['A', 'F1', 'D', 'd12', 'F3', 'R', 'd11', 'U', 'd2', 'F2', 'd1']
const GROW = 0.016

const chipsOf = (l: Layout) => NODES.filter(n => n.kind[l] === 'chip').map(n => n.id)
const dotsOf = (l: Layout) => NODES.filter(n => n.kind[l] === 'dot').map(n => n.id)

type Flags = Record<string, boolean>
type S = {
  go: Flags
  on: Flags
  out: Flags
  ghost: Flags
  edges: number
  hub: number
  grow: number
  lit: boolean
  label: boolean
  nodes: number
  links: number
}

const INITIAL: S = { go: {}, on: {}, out: {}, ghost: {}, edges: 0, hub: 0, grow: 0, lit: false, label: false, nodes: 0, links: 0 }
const ALL = Object.fromEntries(NODES.map(n => [n.id, true]))
const POSTER: S = { go: {}, on: ALL, out: {}, ghost: ALL, edges: EDGES.length, hub: HUB_EDGES.length, grow: HUB_EDGES.length, lit: true, label: true, nodes: 24, links: 41 }

function FileChip({ node, ...rest }: { node: Node } & Record<`data-${string}`, unknown>) {
  return (
    <span className="gg-chip" {...rest}>
      <span className="gg-chip__dot" />
      {node.name ? <span className="gg-chip__name">{node.name}</span> : <Bar w={node.bar!} h={6} tone={3} />}
    </span>
  )
}

async function script(a: Act<S>) {
  const chips = chipsOf(a.layout)
  const dots = dotsOf(a.layout)
  await a.wait(700)

  // 1. The files fly from the source list onto the canvas and become nodes
  a.mark('fly')
  await a.stagger(chips, async (id) => {
    await a.set(s => ({ go: { ...s.go, [id]: true }, ghost: { ...s.ghost, [id]: true } }))
    await a.wait(840)
    await a.set(s => ({ on: { ...s.on, [id]: true }, nodes: s.nodes + 1 }))
  }, 170)
  await a.stagger(dots, async (id) => {
    await a.set(s => ({ on: { ...s.on, [id]: true }, nodes: s.nodes + 1 }))
  }, 55)
  await a.wait(500)

  // 2. Edges draw between them
  a.mark('edges')
  await a.stagger(EDGES, async (_, i) => {
    await a.set(s => ({ edges: Math.max(s.edges, i + 1), links: s.links + 1 }))
  }, 50)
  await a.wait(900)

  // 3. Edges join session.ts one by one; it grows, then lights
  a.mark('hub')
  await a.stagger(HUB_EDGES, async (_, i) => {
    await a.set(s => ({ hub: Math.max(s.hub, i + 1), grow: Math.max(s.grow, i + 1), links: s.links + 1 }))
  }, 190)
  await a.wait(900)
  await a.set({ lit: true })
  await a.wait(250)
  await a.set({ label: true })

  // 4. Hold the finished graph
  a.mark('payoff')
  await a.wait(2600)

  // Reset: the canvas clears, nodes shrink out, the list refills
  a.mark('reset')
  await a.set({ label: false, edges: 0, hub: 0, links: 0 })
  await a.wait(300)
  void a.stagger([...chips].reverse(), async (id) => {
    await a.set(s => ({ ghost: { ...s.ghost, [id]: false } }))
  }, 70)
  await a.set({ nodes: 0 })
  await a.stagger([...chips, ...dots].reverse(), async (id) => {
    await a.set(s => ({ out: { ...s.out, [id]: true } }))
  }, 35)
  await a.wait(450)
  await a.snap({ go: {}, on: {}, out: {}, ghost: {}, lit: false, grow: 0 })
  await a.wait(400)
}

function Graph({ s, layout }: { s: S; layout: Layout }) {
  const pt = (id: string) => {
    const [x, y] = BY_ID[id].at[layout]
    return { x, y }
  }
  const [hx, hy] = BY_ID[HUB].at[layout]
  return (
    <div className="gg-graph" data-lit={s.lit || undefined}>
      {EDGES.map(([p, q], i) => (
        <Connector key={`e${i}`} className="gg-edge" route="straight" dots="none" from={pt(p)} to={pt(q)} show={i < s.edges} />
      ))}
      {HUB_EDGES.map((q, i) => (
        <Connector key={`h${i}`} className="gg-edge gg-edge--hub" route="straight" dots="none" from={pt(HUB)} to={pt(q)} show={i < s.hub} />
      ))}
      {NODES.map((n) => {
        const [x, y] = n.at[layout]
        const k = n.id === HUB ? 1 + GROW * s.grow : 1
        const common = {
          'data-on': s.on[n.id] || undefined,
          'data-out': s.out[n.id] || undefined,
          style: { left: x, top: y, '--k': k } as CSSProperties,
        }
        return n.kind[layout] === 'chip' ? (
          <span key={n.id} className="gg-node gg-node--chip" data-hub={n.id === HUB || undefined} data-target={`node-${n.id}`} {...common}>
            <FileChip node={n} />
          </span>
        ) : (
          <span key={n.id} className="gg-node gg-node--dot" {...common} />
        )
      })}
      <span className="gg-label" data-show={s.label || undefined} style={{ left: hx, top: hy + 26 }}>
        most connected · 11 edges
      </span>
    </div>
  )
}

function Counts({ s }: { s: S }) {
  return (
    <span className="gg-counts">
      <span>nodes</span>
      <Count className="gg-counts__n" value={s.nodes} duration={420} stagger={30} />
      <span className="gg-counts__sep">·</span>
      <span>edges</span>
      <Count className="gg-counts__n" value={s.links} duration={420} stagger={30} />
    </span>
  )
}

export function GraphGrow() {
  return (
    <Stage<S>
      width={900}
      height={420}
      compact={{ below: 560, width: 358, height: 352 }}
      theme="dark"
      className="gg"
      initial={INITIAL}
      poster={POSTER}
      script={script}
    >
      {(s, rect, layout) => {
        const chips = chipsOf(layout)
        const source = (id: string) => (
          <FileChip node={BY_ID[id]} data-target={`src-${id}`} data-ghost={s.ghost[id] || undefined} />
        )
        const flights = chips.map((id) =>
          s.on[id] ? null : (
            <Fly key={id} from={rect(`src-${id}`)} to={rect(`node-${id}`)} go={!!s.go[id]}>
              <FileChip node={BY_ID[id]} />
            </Fly>
          ),
        )
        if (layout === 'compact') {
          return (
            <>
              <Window className="gg-window gg-window--compact" lead={<><span className="gg-title">graph</span><Counts s={s} /></>}>
                <div className="gg-strip">
                  {[['A', 'U', 'D', 'F1'], ['H', 'R', 'N']].map((line, i) => (
                    <div key={i} className="gg-strip__line">
                      {line.map((id) => <span key={id} className="gg-strip__item">{source(id)}</span>)}
                    </div>
                  ))}
                </div>
                <div className="gg-canvas gg-canvas--compact">
                  <Graph s={s} layout={layout} />
                </div>
              </Window>
              {flights}
            </>
          )
        }
        return (
          <>
            <Window
              className="gg-window"
              title="graph"
              lead={<Counts s={s} />}
              sidebarWidth={200}
              sidebar={
                <div className="gg-side">
                  <div className="gg-side__head"><Text filler>Sources</Text></div>
                  {chips.map((id) => <Row key={id} className="gg-side__row" pad={3} title={source(id)} />)}
                  <Row className="gg-side__row" pad={3} title={<FileChip node={MORE} />} />
                </div>
              }
            >
              <div className="gg-canvas">
                <Graph s={s} layout={layout} />
              </div>
            </Window>
            {flights}
          </>
        )
      }}
    </Stage>
  )
}
