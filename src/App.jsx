import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import TechDNA from './sections/TechDNA.jsx'
import Projects from './sections/Projects.jsx'
import Timeline from './sections/Timeline.jsx'
import Evidence from './sections/Evidence.jsx'
import Terminal from './sections/Terminal.jsx'
import Contact from './sections/Contact.jsx'

const seenIntro = () => {
  try { return sessionStorage.getItem('lab-entered') === '1' } catch { return false }
}

export default function App() {
  const [intro, setIntro] = useState(() => !seenIntro() && !window.location.hash)

  const enter = () => {
    try { sessionStorage.setItem('lab-entered', '1') } catch { /* private mode */ }
    setIntro(false)
  }

  return (
    <MotionConfig reducedMotion="user">
      <Intro open={intro} onEnter={enter} />
      <div inert={intro}>
        <a className="sr-only" href="#main">Skip to content</a>
        <Header />
        <main id="main">
          <Hero />
          <About />
          <TechDNA />
          <Projects />
          <Timeline />
          <Evidence />
          <Terminal />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  )
}
