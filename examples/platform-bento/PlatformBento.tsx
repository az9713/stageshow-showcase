import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Bar, Caret, Code, Connector, Row, Stage, Text, Toggle, Window } from '../../kit'
import type { LookTokens, Rect } from '../../kit'
import './platform-bento.css'

// A still feature grid: a developer builds on the Claude Code platform. Five tiles,
// hero and strip (examples/bento), in the shared dark look (dark-bento,
// ruled-bento). A still: no script, no play; every Stage shows its final frame.
//
//   Tile         Span   Kind        The one thing                                Real words
//   Skills       2 x 1  Hero UI     the slash picker, /daily-source-intake lit   4 command names + 1 description
//   Hooks        1 x 1  Object      one hook output line, chromeless             SessionStart  PONYTAIL MODE ACTIVE — level: full
//   Plugins      1 x 1  Window      two plugins, each with its toggle on         ponytail, opus55-kit
//   MCP servers  1 x 1  Snippet     a .mcp.json fragment, two server keys        "kb", "serena"
//   Subagents    1 x 1  Diagram     orchestrator to builder, reviewer, fixer     4 agent names
//
// One window in the grid (Plugins, as the brief names it); the hero is a
// chromeless component. Across: picker | terminal line, then window | code |
// diagram. Down: picker over window and code, terminal line over diagram.
// Orange is spent twice: the selected picker row and the two enabled toggles.

const TOKENS: LookTokens = {
  '--ss-accent': '#fb923c',
  '--ss-accent-soft': 'rgba(251, 146, 60, 0.14)',
  '--ss-canvas': '#1e293b',
  '--ss-surface': '#1e293b',
  '--ss-chrome': '#1e293b',
  '--ss-raised': '#273449',
  '--ss-well': '#0f172a',
  '--ss-line': '#334155',
  '--ss-line-faint': 'rgba(51, 65, 85, 0.6)',
  '--ss-text-strong': '#e2e8f0',
  '--ss-text': '#cbd5e1',
  '--ss-text-faint': '#94a3b8',
  '--ss-ink-1': 'rgba(148, 163, 184, 0.08)',
  '--ss-ink-2': 'rgba(148, 163, 184, 0.13)',
  '--ss-ink-3': 'rgba(148, 163, 184, 0.2)',
  '--ss-ink-4': 'rgba(148, 163, 184, 0.28)',
  '--ss-ink-5': 'rgba(148, 163, 184, 0.36)',
} as LookTokens

function Tile({ area, title, copy, picture }: { area: string; title: string; copy: string; picture: ReactNode }) {
  return (
    <section className={`pb-tile pb-tile--${area}`} data-crop>
      <p className="pb-copy">
        <b>{title}.</b> {copy}
      </p>
      {picture}
    </section>
  )
}

// The tile owns the crop: each Stage takes its slot's measured width, at 1:1,
// and the room left under the copy less one gutter, so every picture starts
// one gutter below its copy at every width.
const GUTTER = 28

function usePictureSlot() {
  const ref = useRef<HTMLDivElement>(null)
  const [slot, setSlot] = useState({ width: 340, room: 200 })
  useLayoutEffect(() => {
    const node = ref.current
    const tile = node?.parentElement
    const copy = tile?.querySelector<HTMLElement>('.pb-copy')
    if (!node || !tile || !copy) return
    const measure = () => {
      const width = Math.max(1, Math.round(node.getBoundingClientRect().width))
      const room = Math.max(1, Math.round(tile.clientHeight - copy.offsetTop - copy.offsetHeight - GUTTER))
      setSlot((s) => (s.width === width && s.room === room ? s : { width, room }))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    observer.observe(tile)
    observer.observe(copy)
    return () => observer.disconnect()
  }, [])
  return [ref, slot] as const
}

// `height` fixes the picture where the crop must land on a set line (a list
// cut mid-row); it then stays pinned to the tile's bottom under its copy.
function Picture({ kind, height, children }: { kind: string; height?: number; children: (w: number, room: number) => ReactNode }) {
  const [ref, slot] = usePictureSlot()
  const { width } = slot
  const room = height ?? slot.room
  return (
    <div ref={ref} className={`pb-picture pb-picture--${kind}`}>
      <Stage width={width} height={room} theme="dark" tokens={TOKENS} className="pb-stage">
        {() => children(width, room)}
      </Stage>
    </div>
  )
}

/* ---------------- Skills (hero) ---------------- */

const SKILLS = [
  { name: '/daily-source-intake', on: true },
  { name: '/graphify', desc: 214 },
  { name: '/handoff-after-clear', desc: 248 },
  { name: '/asd-ste100', desc: 186 },
  { name: 112, desc: 232 },
  { name: 86, desc: 170 },
  { name: 128, desc: 204 },
]

function Picker({ wide }: { wide: boolean }) {
  return (
    <div className="pb-term pb-picker" data-layout={wide ? 'wide' : 'compact'}>
      <div className="pb-input">
        <span className="pb-sigil">&gt;</span>
        <span className="pb-typed">
          /<Caret still />
        </span>
      </div>
      <div className="pb-list">
        {SKILLS.map((s, i) => (
          <div key={i} className="pb-skill" data-on={s.on || undefined}>
            {typeof s.name === 'string' ? <span className="pb-skill-name">{s.name}</span> : <Bar w={s.name} h={6} tone={3} />}
            {s.on ? (
              <span className="pb-skill-desc">Turn pasted URLs into summaries and an index</span>
            ) : (
              <span className="pb-skill-fill">
                <Bar w={wide ? s.desc! : Math.round(s.desc! * 0.6)} h={6} tone={2} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function Skills() {
  return (
    <Tile
      area="hero"
      title="Skills"
      copy="Packaged procedures, loaded on demand."
      picture={<Picture kind="fill">{(w) => <Picker wide={w >= 600} />}</Picture>}
    />
  )
}

/* ---------------- Hooks (object) ---------------- */

const HOOK_FILL = [184, 128, 212, 96, 168, 140, 200, 112, 156, 176, 88, 148]

function Hooks() {
  return (
    <Tile
      area="hooks"
      title="Hooks"
      copy="The harness runs them, not the model."
      picture={
        <Picture kind="fill">
          {(_w, room) => (
            <div className="pb-term pb-hook">
              {/* Earlier session lines, as many as the room holds at a 20px pitch */}
              <div className="pb-hook-before">
                {HOOK_FILL.slice(0, Math.max(1, Math.floor((room - 90) / 20))).map((w, i) => (
                  <Bar key={i} w={w} h={6} tone={2} />
                ))}
              </div>
              <div className="pb-hook-out">
                <span className="pb-hook-event">SessionStart</span>
                <span className="pb-hook-line">
                  <span className="pb-hook-strong">PONYTAIL MODE ACTIVE</span> — level: full
                </span>
              </div>
            </div>
          )}
        </Picture>
      }
    />
  )
}

/* ---------------- Plugins (window) ---------------- */

function Plugins() {
  return (
    <Tile
      area="plugins"
      title="Plugins"
      copy="Skills, hooks and agents shipped as one install."
      picture={
        <Picture kind="fill" height={220}>
          {() => (
            <Window lights="grey" className="pb-window" body={{ 'data-crop': '' }}>
              <div className="pb-plugins">
                <span className="pb-plugins-label">
                  <Bar w={64} h={5} tone={2} />
                </span>
                <Row title={<Text className="pb-mono">ponytail</Text>} subtitle={<Bar w={92} h={5} tone={2} />}>
                  <Toggle on />
                </Row>
                <Row title={<Text className="pb-mono">opus55-kit</Text>} subtitle={<Bar w={118} h={5} tone={2} />}>
                  <Toggle on />
                </Row>
                <Row title={<Bar w={74} h={6} tone={3} />} subtitle={<Bar w={104} h={5} tone={2} />}>
                  <Bar w={30} h={18} r={9} tone={2} />
                </Row>
                <Row title={<Bar w={58} h={6} tone={3} />} subtitle={<Bar w={86} h={5} tone={2} />}>
                  <Bar w={30} h={18} r={9} tone={2} />
                </Row>
              </div>
            </Window>
          )}
        </Picture>
      }
    />
  )
}

/* ---------------- MCP servers (snippet) ---------------- */

const MCP = ['{', '  "mcpServers": {', '    "kb": { … },', '    "serena": { … }', '  }', '}']

function Servers() {
  return (
    <Tile
      area="mcp"
      title="MCP servers"
      copy="Tools from outside the session."
      picture={
        <Picture kind="fill">
          {() => (
            <div className="pb-file">
              <div className="pb-file-head">.mcp.json</div>
              <Code lines={MCP} highlight={false} className="pb-code" />
            </div>
          )}
        </Picture>
      }
    />
  )
}

/* ---------------- Subagents (diagram) ---------------- */

const AGENTS = ['builder', 'reviewer', 'fixer']

function AgentsPicture() {
  const [ref, { width, room }] = usePictureSlot()
  return (
    <div ref={ref} className="pb-picture pb-picture--fill">
      <Stage width={width} height={room} theme="dark" tokens={TOKENS} className="pb-stage">
        {(_s, rect) => {
          const from = rect('orchestrator')
          const right = (r: Rect) => ({ x: r.x + r.width, y: r.y + r.height / 2 })
          const left = (r: Rect) => ({ x: r.x, y: r.y + r.height / 2 })
          return (
            <>
              <span className="pb-agent pb-agent--lead" data-target="orchestrator">orchestrator</span>
              <div className="pb-agents">
                {AGENTS.map((a) => (
                  <span key={a} className="pb-agent" data-target={`agent-${a}`}>
                    {a}
                  </span>
                ))}
              </div>
              {from &&
                AGENTS.map((a) => {
                  const to = rect(`agent-${a}`)
                  return to ? <Connector key={a} from={right(from)} to={left(to)} route="step" show dots="none" className="pb-line" /> : null
                })}
            </>
          )
        }}
      </Stage>
    </div>
  )
}

function Agents() {
  return <Tile area="agents" title="Subagents" copy="Fresh context for each job." picture={<AgentsPicture />} />
}

export function PlatformBento() {
  return (
    <div className="platform-bento">
      <div className="pb-grid">
        <Skills />
        <Hooks />
        <Plugins />
        <Servers />
        <Agents />
      </div>
    </div>
  )
}
