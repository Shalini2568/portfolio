import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { categories, skills, projects } from '../data/profile.js'
import s from './TechDNA.module.css'

const Helix = lazy(() => import('../components/Helix.jsx')) // three.js loads only when needed

const aliases = {
  'C# (.NET)': ['C#'],
  'CI/CD Pipelines': ['CI/CD'],
  'OpenAI API': ['OpenAI API', 'GPT-4o mini', 'text-embedding-3-small'],
}
const usedIn = (name) =>
  projects.filter((p) => (aliases[name] || [name]).some((n) => p.stack.includes(n)))

export default function TechDNA() {
  const [cat, setCat] = useState(null)
  const [selected, setSelected] = useState(null)
  const stage = useRef(null)
  const near = useInView(stage, { once: true, margin: '400px' })
  const [ready, setReady] = useState(false)
  useEffect(() => { if (near) setReady(true) }, [near])

  const pick = (name) => setSelected((cur) => (cur === name ? null : name))
  const skill = skills.find((k) => k.name === selected)
  const found = selected ? usedIn(selected) : []

  return (
    <section id="dna" className={`section ${s.dna}`}>
      <h2 className="h2">Technical <em>DNA</em></h2>
      <p className="lede">Each rung of the strand is one skill. Drag to turn it, filter by family, or select a skill to see which projects use it.</p>

      <div className={s.filters} role="group" aria-label="Filter skills by category">
        <button aria-pressed={!cat} onClick={() => { setCat(null); setSelected(null) }}>All {skills.length}</button>
        {categories.map((c) => (
          <button key={c.id} style={{ '--c': c.color }} aria-pressed={cat === c.id} onClick={() => { setCat(cat === c.id ? null : c.id); setSelected(null) }}>
            <i /> {c.label}
          </button>
        ))}
      </div>

      <div className={s.layout}>
        <div ref={stage} className={s.stage}>
          {ready && (
            <Suspense fallback={<p className="mono">Sequencing…</p>}>
              <Helix cat={cat} selected={selected} onSelect={pick} />
            </Suspense>
          )}
          <div className={s.readout} aria-live="polite">
            {skill ? (
              <>
                <strong>{skill.name}</strong>
                <span>{categories.find((c) => c.id === skill.cat).label}</span>
                {found.length > 0
                  ? <span>Used in: {found.map((p, i) => <span key={p.id}>{i > 0 && ', '}<a href={`#project-${p.id}`}>{p.name}</a></span>)}</span>
                  : <span>Listed in my technical skills</span>}
              </>
            ) : <span>Select a skill to read its sequence.</span>}
          </div>
        </div>

        <div className={s.groups}>
          {categories.filter((c) => !cat || c.id === cat).map((c) => (
            <div key={c.id} className={s.group} style={{ '--c': c.color }}>
              <h3>{c.label}</h3>
              <ul>
                {skills.filter((k) => k.cat === c.id).map((k) => (
                  <li key={k.name}>
                    <button aria-pressed={selected === k.name} onClick={() => pick(k.name)}>{k.name}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
