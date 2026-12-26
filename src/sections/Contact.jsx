import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Send } from 'lucide-react'
import { profile } from '../data/profile.js'
import s from './Contact.module.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' })
  const [copied, setCopied] = useState('')
  const [sent, setSent] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  // No backend: the form opens a ready-written draft in the visitor's mail app.
  const submit = (e) => {
    e.preventDefault()
    const body = `${form.message}\n\nFrom: ${form.name}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('Email address copied')
    } catch {
      setCopied('Copy is blocked here. Select the address above instead.')
    }
  }

  return (
    <section id="contact" className={`section ${s.contact}`}>
      <h2 className={`h2 ${s.title}`}>Let&rsquo;s build something<br /><em>that holds up.</em></h2>

      <a className={s.email} href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className={s.links}>
        <button className="btn" onClick={copy}>
          {copied === 'Email address copied' ? <Check size={16} /> : <Copy size={16} />} Copy email
        </button>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
        <a className="btn" href={profile.resume} download>Resume <Download size={16} /></a>
      </div>
      <p className={s.status} role="status">{copied}</p>

      <form className={s.form} onSubmit={submit}>
        <label>Your name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
        <label>Subject<input required value={form.subject} onChange={set('subject')} /></label>
        <label className={s.full}>Message<textarea required rows={5} value={form.message} onChange={set('message')} /></label>
        <button className={s.send} type="submit">Open email draft <Send size={16} aria-hidden="true" /></button>
        <p className={s.hint} role="status">
          {sent ? 'If no mail app opened, copy the address above and write from your webmail.' : 'This opens your mail app with the message filled in. Nothing is stored on this site.'}
        </p>
      </form>

      <footer className={s.footer}>
        <span>{profile.name}</span>
        <span>{profile.location}</span>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  )
}
