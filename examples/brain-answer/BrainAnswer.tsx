import { SquarePen } from 'lucide-react'
import { Button, Card, Check, Collapse, Field, Stage, Stream, Text, Window, type Act } from '../../kit'
import './brain.css'

// A local knowledge base ("the brain") answering in a plain chat
// window. Copied from the ai-chat gold: the question sent, Thinking, the
// answer streaming in with its height, sources last. One beat added between
// Thinking and the answer: the agent calls the kb MCP server, a tool-call row
// opens, turns its check, and returns 3 notes.
//
// The loop opens on the payoff (the poster). Its reset has a seen cause: the
// cursor clicks New chat in the toolbar, the thread fades with an 8px rise as
// a body swap does, and the empty chat is snapped in while the thread is
// hidden. The question is then typed into the focused composer again.
//
// Real strings: the window title, the question, the tool-call row, the
// answer, the three source chips. Nothing else has words.

const Q = 'What palette do my HTML summaries use?'
const A =
  'Dark mode by default: background #0f172a, cards #1e293b, text #e2e8f0, accents #fb923c and #2dd4bf. Set on 13 Aug 2026.'
const WORDS = A.split(' ').length
const SOURCES = ['CLAUDE.md', 'ai-adoption-podcast.html', 'platform-land-grab-talk.html']

type S = {
  draft: string
  focus: boolean
  sent: boolean
  thinking: boolean
  tool: boolean
  found: boolean
  answer: boolean
  words: number
  sources: boolean
  out: boolean
}

const done: S = {
  draft: '',
  focus: false,
  sent: true,
  thinking: false,
  tool: true,
  found: true,
  answer: true,
  words: WORDS,
  sources: true,
  out: false,
}

const empty: Partial<S> = {
  sent: false,
  thinking: false,
  tool: false,
  found: false,
  answer: false,
  words: 0,
  sources: false,
}

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('new')
  await a.click({ at: 'new', x: 0.62, y: 0.62 })
  // New chat: the thread leaves as one thing, the empty chat is put in
  // while it is hidden, and the composer takes focus
  a.put({ out: true, focus: true })
  await a.wait(260)
  await a.snap(empty)
  a.put({ out: false })
  void a.move('rest')
  await a.wait(250)
  a.mark('type')
  await a.type('draft', Q, { interval: 38 })
  await a.wait(300)
  a.mark('send')
  a.put({ sent: true, draft: '', focus: false })
  await a.wait(450)
  a.put({ thinking: true })
  await a.wait(1100)
  a.mark('tool')
  a.put({ thinking: false, tool: true })
  await a.wait(1400)
  a.mark('found')
  a.put({ found: true })
  await a.wait(650)
  a.mark('stream')
  a.put({ answer: true })
  await a.wait(150)
  for (let i = 1; i <= WORDS; i++) {
    a.put({ words: i })
    await a.wait(45)
  }
  await a.wait(320)
  a.mark('sources')
  a.put({ sources: true })
  await a.wait(1400)
}

export function BrainAnswer() {
  return (
    <Stage<S>
      width={720}
      height={340}
      compact={{ below: 600, width: 358, height: 342 }}
      theme="dark"
      initial={done}
      poster={done}
      script={script}
      play="loop"
      cursor={{ at: 'rest' }}
      className="ba"
    >
      {(s) => (
        <>
        <span className="ba-rest" data-target="rest" />
        <Window
          title="kb · ~/notes"
          className="ba-win"
          toolbar={
            <Button variant="ghost" size="medium" icon={<SquarePen size={16} strokeWidth={1.75} />} data-target="new" aria-label="New chat" className="ba-new" />
          }
        >
          <div className="ba-body">
            <div className="ba-thread" data-out={s.out || undefined}>
              <Collapse open={s.sent} reveal="drop" from="below">
                <div className="ba-q">
                  <Text>{Q}</Text>
                </div>
              </Collapse>
              <Collapse open={s.thinking}>
                <Text className="ba-thinking">Thinking</Text>
              </Collapse>
              <Collapse open={s.tool} reveal="drop" from="below">
                <Card pad="small" tone="sunken" gap={0} className="ba-tool">
                  <span className="ba-call">
                    <span className="ba-fn">kb.search</span>
                    <span className="ba-arg">"html dark mode"</span>
                  </span>
                  <span className="ba-result">
                    <span className="ba-count" data-on={s.found || undefined}>3 notes</span>
                    <Check on={s.found} pending={s.tool && !s.found} size={14} />
                  </span>
                </Card>
              </Collapse>
              <Collapse open={s.answer}>
                <div className="ba-a">
                  <Stream className="ba-stream" text={A} count={s.words} />
                  <div className="ba-sources" data-on={s.sources || undefined}>
                    {SOURCES.map((t) => (
                      <span key={t} className="ba-source">{t}</span>
                    ))}
                  </div>
                </div>
              </Collapse>
            </div>
            <Field className="ba-composer" value={s.draft} focused={s.focus} />
          </div>
        </Window>
        </>
      )}
    </Stage>
  )
}
