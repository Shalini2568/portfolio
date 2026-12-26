import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { nav, profile } from '../data/profile.js'
import s from './Header.module.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 981px)')
    const close = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', key)
    wide.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', key)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className={s.header}>
      <a href="#top" className={s.brand} onClick={() => setOpen(false)}>
        <span className={s.dot} /> Srishalini M.
      </a>
      <nav className={s.nav} aria-label="Primary">
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>{n.label}</a>
        ))}
      </nav>
      <a className={s.resume} href={profile.resume} download>
        <Download size={15} aria-hidden="true" /> Resume
      </a>
      <button className={s.toggle} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
        {open ? <X /> : <Menu />}
      </button>
      <motion.div className={s.progress} style={{ scaleX: scrollYProgress }} />
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className={s.sheet}
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {nav.map((n, i) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
                <span>{String(i + 1).padStart(2, '0')}</span>{n.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
