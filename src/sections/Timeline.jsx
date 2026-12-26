import { motion } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import { experience, education, spans } from '../data/profile.js'
import s from './Timeline.module.css'

const FROM = 2020
const TO = 2028
const now = new Date()
const today = Math.min(TO, now.getFullYear() + now.getMonth() / 12 + now.getDate() / 365)
const pct = (y) => ((y - FROM) / (TO - FROM)) * 100
const years = Array.from({ length: TO - FROM }, (_, i) => FROM + i)

function Entry({ item }) {
  return (
    <Reveal className={s.entry}>
      <p className={s.period}>{item.period}</p>
      <h4>{item.role}</h4>
      <p className={s.org}>{item.org}{item.place && `, ${item.place}`}</p>
      {item.note && <p className={s.note}>{item.note}</p>}
      {item.points && <ul>{item.points.map((p) => <li key={p}>{p}</li>)}</ul>}
    </Reveal>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className={`section ${s.timeline}`}>
      <h2 className="h2">The <em>progression</em></h2>

      <div className={s.chart} role="img" aria-label="Overview from 2020 to 2027: 10th, 12th, B.E. in IT from 2023, Corizo internship 2024 to 2025, Aamby Valley City internship from 2026.">
        <div className={s.years}>{years.map((y) => <span key={y}>&rsquo;{String(y).slice(2)}</span>)}</div>
        {spans.map((sp) => (
          <div key={sp.label} className={s.lane}>
            <motion.div
              className={`${s.bar} ${s[sp.kind]}`}
              style={{ left: `${pct(sp.start)}%`, width: `${pct(sp.end ?? today) - pct(sp.start)}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
            <span style={pct(sp.end ?? today) > 72 ? { right: `${100 - pct(sp.start)}%` } : { left: `${pct(sp.end ?? today)}%` }}>{sp.label}</span>
          </div>
        ))}
      </div>

      <div className={s.cols}>
        <div>
          <h3>Work</h3>
          {experience.map((e) => <Entry key={e.org} item={e} />)}
        </div>
        <div>
          <h3>Education</h3>
          {education.map((e) => <Entry key={e.org} item={e} />)}
        </div>
      </div>
    </section>
  )
}
