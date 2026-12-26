import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import WalletBench from '../projects/WalletBench.jsx'
import PortalFlow from '../projects/PortalFlow.jsx'
import RagBench from '../projects/RagBench.jsx'
import SpamBench from '../projects/SpamBench.jsx'
import { projects } from '../data/profile.js'
import s from './Projects.module.css'

const benches = { mobilepe: WalletBench, ecportal: PortalFlow, rag: RagBench, spam: SpamBench }

function Facts({ p }) {
  return (
    <div className={s.facts}>
      <dl>
        <dt>Problem</dt><dd>{p.problem}</dd>
        <dt>Solution</dt><dd>{p.solution}</dd>
        <dt>My contribution</dt><dd>{p.contribution}</dd>
      </dl>
      <h4>Important features</h4>
      <ul className={s.features}>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <h4>Built with</h4>
      <ul className={s.stack}>{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
      <a className="btn" href={p.link} target="_blank" rel="noreferrer">
        {p.name} on GitHub <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className={s.projects}>
      <div className={`section ${s.head}`}>
        <h2 className="h2">Project <em>Universe</em></h2>
        <p className="lede">Four experiments, each with something you can poke. The panels are illustrations made for this site, not screenshots of the products.</p>
        <nav className={s.index} aria-label="Projects">
          {projects.map((p, i) => <a key={p.id} href={`#project-${p.id}`}><span>0{i + 1}</span>{p.name}</a>)}
        </nav>
      </div>

      {projects.map((p, i) => {
        const Bench = benches[p.id]
        return (
          <article key={p.id} id={`project-${p.id}`} className={`section ${s.project} ${s[p.id]}`}>
            <Reveal className={s.title}>
              <span className="mono">Experiment 0{i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.kicker}</p>
            </Reveal>
            <div className={s.body}>
              <Facts p={p} />
              <div className={s.bench}><Bench /></div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
