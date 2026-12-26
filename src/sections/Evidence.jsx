import Reveal from '../components/Reveal.jsx'
import { evidence } from '../data/profile.js'
import s from './Evidence.module.css'

export default function Evidence() {
  return (
    <section id="evidence" className={`section ${s.evidence}`}>
      <h2 className="h2">On the <em>record</em></h2>
      <ul className={s.list}>
        {evidence.map((e) => (
          <li key={e.label}>
            <Reveal className={s.row}>
              <span className={s.value}>{e.value}</span>
              <p>{e.label}</p>
              <span className={s.source}>{e.source}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
