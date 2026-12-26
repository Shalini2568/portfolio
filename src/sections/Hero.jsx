import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail } from 'lucide-react'
import KineticLine from '../components/KineticLine.jsx'
import { profile } from '../data/profile.js'
import s from './Hero.module.css'

export default function Hero() {
  return (
    <section id="top" className={s.hero}>
      <p className={s.meta}>
        <span>{profile.title} / {profile.degree}</span>
        <span>{profile.location}</span>
      </p>

      <h1 className={s.name}>
        <span className="sr-only">{profile.name}</span>
        <KineticLine text={profile.firstName} className={s.line} />
        <KineticLine text={profile.lastName} className={`${s.line} ${s.outline}`} />
        <motion.span
          className={s.orb}
          drag
          dragSnapToOrigin
          whileHover={{ scale: 1.08 }}
          whileDrag={{ scale: 1.2 }}
          aria-hidden="true"
        />
      </h1>

      <div className={s.lower}>
        <p className={s.statement}>
          I build the systems people <em>pay</em> through, <em>check bills</em> on and <em>ask questions</em> of,
          then I smoke test them before they go live.
        </p>
        <div className={s.card}>
          <p>Currently building at <strong>Aamby Valley City</strong> with ASP.NET, C# and SQL Server, and applying LLM tooling to improve software quality.</p>
          <div className={s.actions}>
            <a className="btn btn-solid" href="#projects">See the work <ArrowDownRight size={16} aria-hidden="true" /></a>
            <a className="btn" href={profile.resume} download>Download resume <Download size={16} aria-hidden="true" /></a>
            <a className="btn" href="#contact">Contact <Mail size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
