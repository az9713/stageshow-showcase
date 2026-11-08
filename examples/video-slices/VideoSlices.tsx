import type { CSSProperties } from 'react'
import { Stage, Window, Bar, Badge, Button, Icon, Check, Stream, Row, type Act, type Layout } from '../../kit'
import './VideoSlices.css'

// A long talk is cut into 40-minute slices; each slice gets a chapter title.
// The track spans 0 to 2:20:00; the media itself ends at 2:14:08.
const SPAN = 140
const MEDIA = 134 + 8 / 60
const CUTS = [40, 80, 120]
const STARTS = [0, 40, 80, 120]
const TITLES = ['Opening and agenda', 'Benchmarks', 'Live demo', 'Questions']
const TIMES = ['0:00:00', '0:40:00', '1:20:00', '2:00:00']
const SWEEP = 3000

type S = {
  ph: number // playhead, 0 to 1 of the media
  phOn: boolean
  phDur: number
  marks: number
  badge: boolean
  chips: number
  words: number[]
  lit: number
  done: number
  out: boolean
  media: 'in' | 'out'
}

const INITIAL: S = { ph: 0, phOn: true, phDur: 0, marks: 0, badge: false, chips: 0, words: [0, 0, 0, 0], lit: -1, done: 0, out: false, media: 'in' }
const POSTER: S = { ...INITIAL, ph: 1, phOn: false, marks: 3, badge: true, chips: 4, words: [3, 1, 2, 1], done: 4 }

const GEO = {
  wide: { track: 780, frameW: 96, frameH: 54, filmTop: 68, waveTop: 130, waveH: 48, litTop: 28, litBottom: 178, lineBottom: 320 },
  compact: { track: 286, frameW: 56, frameH: 32, filmTop: 28, waveTop: 66, waveH: 56, litTop: 26, litBottom: 140, lineBottom: 140 },
}

// Deterministic noise, so every loop and every frame draws the same strip
const noise = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}
const sliceOf = (min: number) => (min < 40 ? 0 : min < 80 ? 1 : min < 120 ? 2 : 3)

function Thumb({ kind, w, h, i = 0 }: { kind: number; w: number; h: number; i?: number }) {
  return (
    <span className="vs-thumb" data-kind={kind} style={{ width: w, height: h, '--i': i } as CSSProperties}>
      {kind === 0 && (<span className="vs-thumb__title"><Bar w={Math.round(w * 0.5)} h={4} tone={5} /><Bar w={Math.round(w * 0.3)} h={3} tone={4} /></span>)}
      {kind === 1 && (<span className="vs-thumb__chart">{[0.35, 0.55, 0.8].map((f, i) => <span key={i} className="vs-thumb__col" style={{ height: Math.round(h * 0.5 * f) }} />)}</span>)}
      {kind === 2 && (<span className="vs-thumb__win" />)}
      {kind === 3 && (<span className="vs-thumb__people"><Bar w={8} h={8} r={4} tone={5} /><Bar w={8} h={8} r={4} tone={4} /></span>)}
    </span>
  )
}

function Filmstrip({ mediaW, w, h }: { mediaW: number; w: number; h: number }) {
  // whole frames only: the strip ends on a frame edge at the end of the media
  const n = Math.max(1, Math.round((mediaW + 3) / (w + 3)))
  w = (mediaW - (n - 1) * 3) / n
  const step = w + 3
  return (
    <div className="vs-film" style={{ width: mediaW, height: h }}>
      {Array.from({ length: n }, (_, i) => {
        const min = ((i * step + w / 2) / mediaW) * MEDIA
        return <Thumb key={i} i={i} kind={sliceOf(min)} w={w} h={h} />
      })}
    </div>
  )
}

function Wave({ mediaW, h, seed = 0 }: { mediaW: number; h: number; seed?: number }) {
  const n = Math.floor(mediaW / 3)
  return (
    <svg className="vs-wave" width={mediaW} height={h} viewBox={`0 0 ${mediaW} ${h}`} aria-hidden>
      {Array.from({ length: n }, (_, i) => {
        const min = (i / n) * MEDIA
        const base = [0.55, 0.45, 0.7, 0.35][sliceOf(min)]
        const a = Math.max(0.12, Math.min(1, base * (0.45 + noise(i + seed) * 0.9)))
        const bh = Math.max(2, Math.round(a * (h - 6)))
        return <rect key={i} x={i * 3} y={(h - bh) / 2} width={2} height={bh} rx={1} />
      })}
    </svg>
  )
}

function Captions({ mediaW }: { mediaW: number }) {
  const blocks: { x: number; w: number }[] = []
  let x = 4
  let i = 0
  while (x < mediaW - 24) {
    const w = Math.min(28 + Math.round(noise(i + 40) * 52), mediaW - x - 4)
    blocks.push({ x, w })
    x += w + 6 + Math.round(noise(i + 90) * 10)
    i++
  }
  return (
    <div className="vs-caps" style={{ width: mediaW }}>
      {blocks.map((b, k) => <span key={k} className="vs-caps__block" style={{ left: b.x, width: b.w }} />)}
    </div>
  )
}

function Chip({ i, s }: { i: number; s: S }) {
  const active = s.lit === i && s.done <= i
  const done = s.done > i
  return (
    <Badge tone={active ? 'accent' : 'neutral'} className="vs-chip" data-active={active || undefined} icon={<Check on={done} pending={active} size={12} />}>
      <Stream text={TITLES[i]} count={s.words[i]} />
    </Badge>
  )
}

function HeadBadge({ s }: { s: S }) {
  return (
    <span className="vs-hbadge" data-on={s.badge || undefined} data-out={s.out || undefined}>
      <Badge className="vs-hbadge__pill">4 slices · 40 min each</Badge>
    </span>
  )
}

function Scene({ s, layout }: { s: S; layout: Layout }) {
  const g = GEO[layout]
  const px = g.track / SPAN
  const mediaW = Math.round(MEDIA * px)
  const wide = layout === 'wide'
  return (
    <Window title="talk-recording.mp4 · 2:14:08" className="vs-win" body={{ className: 'vs-body' }}
      toolbar={<span className="vs-tools">{wide && <HeadBadge s={s} />}<Button variant="ghost" size="small" className="vs-more" icon={<Icon name="more" size={16} />} /></span>}>
      {!wide && (
        <div className="vs-list">
          <div className="vs-list__head"><HeadBadge s={s} /></div>
          {STARTS.map((_, i) => (
            <Row key={i} pad={6} className="vs-crow" data-lit={(s.lit === i && s.done <= i) || undefined}
              lead={<Thumb kind={i} w={40} h={24} />}
              title={
                <span className="vs-slot">
                  <span className="vs-slot__bar" data-on={!(s.chips > i) || undefined}><Bar w={[96, 72, 84, 64][i]} h={6} tone={3} /></span>
                  <span className="vs-slot__chip" data-on={s.chips > i || undefined} data-out={s.out || undefined} style={{ '--d': `${(3 - i) * 60}ms` } as CSSProperties}><Chip i={i} s={s} /></span>
                </span>
              }
              meta={
                <span className="vs-slot vs-slot--meta">
                  <span className="vs-slot__bar" data-on={!(i === 0 || s.marks >= i) || undefined}><Bar w={44} h={6} tone={2} /></span>
                  <span className="vs-slot__time" data-on={i === 0 || s.marks >= i || undefined} data-out={(s.out && i > 0) || undefined}>{TIMES[i]}</span>
                </span>
              }
            />
          ))}
        </div>
      )}
      <div className="vs-tl" data-media={s.media}>
        <div className="vs-ruler" style={{ width: g.track }}>
          {Array.from({ length: SPAN / 10 + 1 }, (_, k) => (
            <span key={k} className="vs-tick" data-major={k % 3 === 0 || undefined} style={{ left: Math.round(k * 10 * px) }} />
          ))}
        </div>

        {/* the slice being titled, lit */}
        {STARTS.map((m, i) => {
          const end = i < 3 ? STARTS[i + 1] : MEDIA
          return (
            <span key={i} className="vs-lit" data-on={(s.lit === i && s.done <= i) || undefined}
              style={{ left: Math.round(m * px), width: Math.round((end - m) * px), top: g.litTop, height: g.litBottom - g.litTop }} />
          )
        })}

        {wide && <div className="vs-lane vs-lane--chapters" style={{ top: 28, width: g.track }} />}

        <div className="vs-media">
          <div className="vs-lane" style={{ top: g.filmTop }}><Filmstrip mediaW={mediaW} w={g.frameW} h={g.frameH} /></div>
          <div className="vs-lane vs-lane--wave" style={{ top: g.waveTop, height: g.waveH, width: mediaW }}><Wave mediaW={mediaW} h={g.waveH} /></div>
          {wide && <div className="vs-lane vs-lane--caps" style={{ top: 186, width: mediaW }}><Captions mediaW={mediaW} /></div>}
          {wide && <div className="vs-lane vs-lane--wave" style={{ top: 218, height: 96, width: mediaW }}><Wave mediaW={mediaW} h={96} seed={300} /></div>}
        </div>

        {/* slice markers */}
        {CUTS.map((m, i) => (
          <span key={m} className="vs-mark" data-on={s.marks > i || undefined} data-out={s.out || undefined}
            style={{ left: Math.round(m * px), '--d': `${(2 - i) * 60 + 120}ms` } as CSSProperties}>
            {wide && <span className="vs-mark__pill">{TIMES[i + 1]}</span>}
            <span className="vs-mark__line" style={{ height: g.lineBottom - 24 }} />
          </span>
        ))}

        {/* chapter chips, on the track at each slice's start */}
        {wide && STARTS.map((m, i) => (
          <span key={i} className="vs-chipwrap" data-on={s.chips > i || undefined} data-out={s.out || undefined}
            style={{ left: Math.round(m * px) + 6, '--d': `${(3 - i) * 60}ms` } as CSSProperties}>
            <Chip i={i} s={s} />
          </span>
        ))}

        <span className="vs-ph" data-on={s.phOn || undefined}
          style={{ transform: `translateX(${(s.ph * mediaW).toFixed(1)}px)`, transitionDuration: `${s.phDur}ms, 200ms`, height: g.lineBottom } as CSSProperties}>
          <span className="vs-ph__head" />
        </span>
      </div>

    </Window>
  )
}

const script = async (a: Act<S>) => {
  await a.wait(900)
  // 1. the playhead sweeps the recording; a marker drops as it crosses each cut
  a.mark('sweep')
  await a.set({ phDur: SWEEP, ph: 1 })
  let t = 0
  for (let i = 0; i < CUTS.length; i++) {
    const at = (CUTS[i] / MEDIA) * SWEEP
    await a.wait(at - t)
    t = at
    await a.set({ marks: i + 1 })
  }
  await a.wait(SWEEP - t + 150)
  // 2. the cut is done: the header says so, the playhead steps aside
  a.mark('sliced')
  await a.set({ phOn: false, badge: true })
  await a.wait(700)
  // 3. each slice is titled in turn: lit orange, the title streams in, a teal tick
  for (let i = 0; i < 4; i++) {
    await a.set({ lit: i, chips: i + 1 })
    await a.wait(240)
    const n = TITLES[i].split(' ').length
    for (let w = 1; w <= n; w++) {
      await a.set((s) => ({ words: s.words.map((c, k) => (k === i ? w : c)) }))
      await a.wait(200)
    }
    await a.wait(320)
    await a.set({ done: i + 1 })
    await a.wait(260)
  }
  await a.set({ lit: -1 })
  // 4. hold on all four titled
  a.mark('titled')
  await a.wait(2100)
  // reset: a new file loads; the markers and chips lift away with the old strip
  a.mark('reset')
  await a.set({ out: true, media: 'out' })
  await a.wait(800)
  await a.snap({ ...INITIAL, media: 'out', phOn: false })
  await a.set({ media: 'in', phOn: true })
  await a.wait(900)
}

export function VideoSlices() {
  return (
    <Stage<S>
      width={900}
      height={380}
      compact={{ below: 560, width: 358, height: 338 }}
      theme="dark"
      className="vs"
      initial={INITIAL}
      poster={POSTER}
      script={script}
      tokens={{
        '--ss-canvas': '#1e293b',
        '--ss-surface': '#1e293b',
        '--ss-chrome': '#1e293b',
        '--ss-raised': '#334155',
        '--ss-line': '#334155',
        '--ss-text': '#cbd5e1',
        '--ss-text-strong': '#e2e8f0',
        '--ss-text-faint': '#94a3b8',
        '--ss-icon': '#94a3b8',
        '--ss-accent': '#fb923c',
        '--ss-accent-soft': 'rgba(251, 146, 60, 0.16)',
        '--ss-accent-text': '#fb923c',
        '--ss-success': '#2dd4bf',
        '--ss-success-soft': 'rgba(45, 212, 191, 0.16)',
        '--ss-success-text': '#5eead4',
      }}
    >
      {(s, _rect, layout) => <Scene s={s} layout={layout} />}
    </Stage>
  )
}
