import { useEffect, useRef } from 'react'

// Letters thin and narrow as the pointer approaches. Shrinking only, so the line never overflows.
export default function KineticLine({ text, className }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const letters = [...ref.current.children]
    let frame = 0
    const move = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        for (const el of letters) {
          const r = el.getBoundingClientRect()
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
          const near = Math.max(0, 1 - d / 320)
          el.style.fontWeight = String(Math.round(750 - near * 500))
          el.style.fontStretch = `${Math.round(96 - near * 21)}%`
        }
      })
    }
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <span ref={ref} className={className} aria-hidden="true">
      {[...text].map((c, i) => <span key={i}>{c}</span>)}
    </span>
  )
}
