import { useState } from 'react'
import s from './Bench.module.css'

// Toy 2D points that explain KNN. Not the project's dataset or results.
const points = [
  [14, 72, 0], [22, 58, 0], [30, 80, 0], [18, 40, 0], [36, 66, 0], [44, 84, 0], [28, 30, 0], [48, 60, 0],
  [62, 26, 1], [74, 40, 1], [82, 18, 1], [66, 52, 1], [88, 46, 1], [54, 16, 1], [78, 66, 1], [52, 40, 1],
]

export default function SpamBench() {
  const [q, setQ] = useState([50, 50])
  const [k, setK] = useState(3)
  const near = points
    .map((p) => ({ p, d: Math.hypot(p[0] - q[0], p[1] - q[1]) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, k)
  const spam = near.filter((n) => n.p[2]).length
  const isSpam = spam > k / 2

  const place = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setQ([((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100])
  }
  const keys = (e) => {
    const step = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key]
    if (!step) return
    e.preventDefault()
    setQ(q.map((v, i) => Math.max(0, Math.min(100, v + step[i]))))
  }

  return (
    <div className={s.bench}>
      <p className={s.label}>KNN explainer on toy points. Tap the plot, or focus it and use arrow keys.</p>
      <svg className={s.plot} viewBox="0 0 100 100" preserveAspectRatio="none" onPointerDown={place} onKeyDown={keys} tabIndex={0} role="application" aria-label="Move the unknown email">
        {near.map((n, i) => <line key={i} x1={q[0]} y1={q[1]} x2={n.p[0]} y2={n.p[1]} />)}
        {points.map(([x, y, c], i) => (
          c ? <path key={i} d={`M${x - 1.8} ${y - 1.8}l3.6 3.6m0-3.6l-3.6 3.6`} className={s.spam} />
            : <path key={i} d={`M${x} ${y}h0`} className={s.ham} />
        ))}
        <path d={`M${q[0]} ${q[1]}h0`} className={s.queryRing} />
        <path d={`M${q[0]} ${q[1]}h0`} className={s.query} />
      </svg>
      <div className={s.chips}>
        {[1, 3, 5, 7].map((n) => <button key={n} aria-pressed={k === n} onClick={() => setK(n)}>k = {n}</button>)}
      </div>
      <p className={isSpam ? s.bad : s.ok} role="status">
        {spam} of {k} neighbours are spam (crosses), so this email is classed as <b>{isSpam ? 'spam' : 'not spam'}</b>.
      </p>
    </div>
  )
}
