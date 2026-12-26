import { useEffect, useRef, useState } from 'react'
import { CornerDownLeft } from 'lucide-react'
import { commandNames, run } from './terminalCommands.js'
import { profile } from '../data/profile.js'
import s from './Terminal.module.css'

const welcome = [{ cmd: null, out: ['Identity Lab console. Type help, or tap a command below.'] }]

const downloadResume = () => {
  const a = document.createElement('a')
  a.href = profile.resume
  a.download = profile.resume
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export default function Terminal() {
  const [entries, setEntries] = useState(welcome)
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const [cursor, setCursor] = useState(-1)
  const screen = useRef(null)

  // Scroll the console only, never the page, so each answer starts at its command.
  useEffect(() => {
    const el = screen.current
    const last = el.lastElementChild
    if (entries.length > 1 && last) el.scrollTop = last.offsetTop - 12
    else el.scrollTop = 0
  }, [entries])

  const exec = (raw) => {
    const cmd = raw.trim()
    if (!cmd) return
    setHistory([cmd, ...history])
    setCursor(-1)
    setValue('')
    const name = cmd.toLowerCase()
    if (name === 'clear') return setEntries([])
    if (name === 'resume') downloadResume()
    setEntries((prev) => [...prev, { cmd, out: run(cmd) }])
  }

  const keys = (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const next = Math.max(-1, Math.min(history.length - 1, cursor + (e.key === 'ArrowUp' ? 1 : -1)))
      setCursor(next)
      setValue(next < 0 ? '' : history[next])
    }
    if (e.key === 'Tab' && !e.shiftKey && value) {
      const match = commandNames.find((c) => c.startsWith(value.toLowerCase()))
      if (match && match !== value) {
        e.preventDefault()
        setValue(match)
      }
    }
  }

  return (
    <section id="terminal" className={`section ${s.wrap}`}>
      <h2 className="h2">Ask the <em>console</em></h2>
      <div className={s.terminal}>
        <div ref={screen} className={s.screen} role="log" aria-label="Terminal output" tabIndex={0}>
          {entries.map((en, i) => (
            <div key={i} className={s.entry}>
              {en.cmd && <p className={s.cmd}>&gt; {en.cmd}</p>}
              {en.out.map((line, n) =>
                typeof line === 'string' ? <p key={n}>{line}</p> : (
                  <p key={n}>
                    <a href={line.href} download={line.download || undefined} target={line.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{line.text}</a>
                  </p>
                ),
              )}
            </div>
          ))}
        </div>
        <form className={s.input} onSubmit={(e) => { e.preventDefault(); exec(value) }}>
          <label htmlFor="cmd">&gt;</label>
          <input id="cmd" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={keys} placeholder="help" autoComplete="off" autoCapitalize="off" spellCheck="false" />
          <button type="submit" aria-label="Run command"><CornerDownLeft size={18} /></button>
        </form>
        <div className={s.chips}>
          {commandNames.map((c) => <button key={c} onClick={() => exec(c)}>{c}</button>)}
        </div>
      </div>
    </section>
  )
}
