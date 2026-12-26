import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { profile } from '../data/profile.js'
import s from './Intro.module.css'

// Particles assemble into "SM" and scatter away from the pointer.
function ParticleMark() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -999, y: -999 }
    let dots = []
    let frame = 0
    let w = 0
    let h = 0

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      if (!w || !h) return
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = w
      off.height = h
      const o = off.getContext('2d', { willReadFrequently: true })
      o.textAlign = 'center'
      o.textBaseline = 'middle'
      o.font = `800 ${Math.min(w * 0.5, h * 0.85)}px "Bricolage Grotesque Variable", sans-serif`
      o.fillText('SM', w / 2, h / 2)
      const data = o.getImageData(0, 0, w, h).data
      const step = w < 600 ? 6 : 8
      dots = []
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] > 128) {
            dots.push({
              hx: x, hy: y,
              x: still ? x : Math.random() * w,
              y: still ? y : Math.random() * h,
              vx: 0, vy: 0,
              hot: Math.random() < 0.08,
            })
          }
        }
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const dx = d.x - pointer.x
        const dy = d.y - pointer.y
        const dist = Math.hypot(dx, dy)
        if (dist < 90 && dist > 0) {
          d.vx += (dx / dist) * (90 - dist) * 0.03
          d.vy += (dy / dist) * (90 - dist) * 0.03
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.02) * 0.86
        d.vy = (d.vy + (d.hy - d.y) * 0.02) * 0.86
        d.x += d.vx
        d.y += d.vy
        ctx.fillStyle = d.hot ? '#ff4b1f' : '#e6e8e3'
        ctx.fillRect(d.x - 1.6, d.y - 1.6, 3.2, 3.2)
      }
      frame = requestAnimationFrame(draw)
    }

    const move = (e) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    const leave = () => { pointer.x = -999; pointer.y = -999 }

    let alive = true
    document.fonts.load('800 100px "Bricolage Grotesque Variable"').finally(() => {
      if (!alive) return
      build()
      draw()
    })
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', leave)
    window.addEventListener('resize', build)
    return () => {
      alive = false
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', leave)
      window.removeEventListener('resize', build)
    }
  }, [])

  return <canvas ref={ref} className={s.canvas} aria-hidden="true" />
}

export default function Intro({ open, onEnter }) {
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    button.current?.focus({ preventScroll: true })
    const key = (e) => e.key === 'Escape' && onEnter()
    window.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
    }
  }, [open, onEnter])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={s.intro}
          role="dialog"
          aria-modal="true"
          aria-label="Introduction"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className={s.top}>Digital Identity Lab. Move across the specimen to disturb it.</p>
          <ParticleMark />
          <div className={s.bottom}>
            <div>
              <p className={s.name}>{profile.name}</p>
              <p className={s.role}>{profile.title} and IT undergraduate</p>
            </div>
            <button ref={button} className={s.enter} onClick={onEnter}>
              Enter the lab <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
