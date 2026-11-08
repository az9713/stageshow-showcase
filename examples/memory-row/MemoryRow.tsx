import type { ReactNode } from 'react'
import { Bar, Caret, Card, Stage, Window } from '../../kit'
import './row.css'

// MMS, a portable memory: three coding agents side by side, each
// recalling the same memory. A still. The middle session (claude) is the
// story and the only one with a question in words; the two neighbors run off
// the stage, and the only real words they carry are the same recall row and
// the same result card. That repetition is the point: one memory, any agent.
//
// Built on the window-row gold: one height, one top, one gap, focus by depth
// (a lighter surface, the hero shadow and z-order, never by dimming the
// neighbors), and the stage cuts only filler. A terminal is left-aligned, so
// the two neighbors differ: grok (right) is cut through its empty right side;
// codex (left) draws a gutter column of filler before every line, and the
// stage cuts through that gutter, so its words stay whole.
//
// Real strings: the three titles, the prompt, the recall row, the three card
// lines. Everything else is Bar.

const CARD = ['Dark mode by default', 'bg #0f172a · accents #fb923c #2dd4bf', 'set 2026-08-13 · ~/mms']

type Tone = 1 | 2 | 3 | 4 | 5

function Recall() {
  return (
    <div className="mr-recall">
      <span className="mr-mark ok">✓</span>
      <span className="mr-call">mms.recall</span>
      <span className="mr-arg">"html style"</span>
    </div>
  )
}

function Memory() {
  return (
    <Card pad="small" gap={0} className="mr-card">
      <div className="mr-card__title">{CARD[0]}</div>
      <div className="mr-card__line">{CARD[1]}</div>
      <div className="mr-card__meta">{CARD[2]}</div>
    </Card>
  )
}

// One terminal line of filler, at the line's own pitch
function Line({ w, tone = 2, indent }: { w: number; tone?: Tone; indent?: boolean }) {
  return (
    <div className="mr-line" data-indent={indent || undefined}>
      <Bar w={w} h={6} r={3} tone={tone} />
    </div>
  )
}

// A prompt whose words are filler: the sigil, then a bar
function AskFiller({ w }: { w: number }) {
  return (
    <div className="mr-ask">
      <span className="mr-sigil">&gt;</span>
      <Bar w={w} h={6} r={3} tone={3} />
    </div>
  )
}

// codex: every line has a gutter cell of filler (a timestamp) before it
function Gut({ children, stamp = true, ask }: { children: ReactNode; stamp?: boolean; ask?: boolean }) {
  return (
    <div className="mr-gline" data-ask={ask || undefined}>
      <span className="mr-stamp">{stamp && <Bar w={34} h={6} r={3} tone={1} />}</span>
      {children}
    </div>
  )
}

export default function MemoryRow() {
  return (
    <Stage width={1000} height={380} compact={{ below: 850, width: 358, height: 330 }} theme="dark" initial={{}} className="mr">
      {() => (
        <>
          <Window chrome="terminal" lights="grey" title="codex" className="mr-win mr-win--left">
            <Gut><Line w={150} indent /></Gut>
            <Gut><Line w={110} indent /></Gut>
            <Gut ask><AskFiller w={140} /></Gut>
            <Gut><Line w={170} indent /></Gut>
            <Gut ask><AskFiller w={120} /></Gut>
            <Gut><Recall /></Gut>
            <Gut stamp={false}><Memory /></Gut>
            <Gut><Line w={160} indent /></Gut>
            <Gut><Line w={100} indent /></Gut>
          </Window>

          <Window chrome="terminal" lights="grey" title="claude" className="mr-win mr-win--hero">
            {/* The earlier exchange; the compact design drops it to fit its shorter stage */}
            <div className="mr-earlier">
              <AskFiller w={130} />
              <Line w={200} indent />
              <Line w={150} indent />
            </div>
            <AskFiller w={170} />
            <Line w={120} indent />
            <div className="mr-ask">
              <span className="mr-sigil">&gt;</span>
              <span className="mr-q">what is my HTML style?</span>
            </div>
            <Recall />
            <Memory />
            <div className="mr-ask">
              <span className="mr-sigil">&gt;</span>
              <Caret />
            </div>
          </Window>

          <Window chrome="terminal" lights="grey" title="grok" className="mr-win mr-win--right">
            <AskFiller w={110} />
            <Line w={180} indent />
            <Line w={130} indent />
            <AskFiller w={150} />
            <Line w={90} indent />
            <AskFiller w={130} />
            <Recall />
            <Memory />
            <Line w={170} indent />
            <Line w={120} indent />
          </Window>
        </>
      )}
    </Stage>
  )
}
