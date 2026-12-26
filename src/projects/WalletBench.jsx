import { useState } from 'react'
import s from './Bench.module.css'

// Browser-only illustration of MobilePe's two published business rules.
export default function WalletBench() {
  const [phones, setPhones] = useState([])
  const [phone, setPhone] = useState('')
  const [amount, setAmount] = useState('200')
  const [balance, setBalance] = useState(0)
  const [log, setLog] = useState([])
  const [msg, setMsg] = useState({ ok: true, text: 'Step 1: register a 10-digit demo number.' })
  const registered = phones.length > 0

  const say = (ok, text) => setMsg({ ok, text })

  const register = (e) => {
    e.preventDefault()
    if (!/^\d{10}$/.test(phone)) return say(false, 'Enter exactly 10 digits.')
    if (phones.includes(phone)) return say(false, 'Rejected: this phone number is already registered.')
    setPhones([...phones, phone])
    say(true, 'Registered. Top up, pay, or try the same number again.')
  }

  const move = (type) => {
    const value = Math.floor(Number(amount))
    if (!(value > 0)) return say(false, 'Enter an amount above zero.')
    if (type === 'Payment' && value > balance) return say(false, 'Blocked: insufficient balance. A wallet never goes negative.')
    setBalance(balance + (type === 'Payment' ? -value : value))
    setLog([{ id: log.length, type, value, at: new Date().toLocaleTimeString() }, ...log])
    say(true, `${type} logged.`)
  }

  const reset = () => {
    setPhones([]); setPhone(''); setBalance(0); setLog([])
    say(true, 'Step 1: register a 10-digit demo number.')
  }

  return (
    <div className={s.bench}>
      <p className={s.label}>Rule simulator. Runs only in your browser; this is not the MobilePe interface.</p>
      <form onSubmit={register} className={s.row}>
        <input aria-label="Demo phone number" inputMode="numeric" maxLength={10} placeholder="10-digit number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
        <button type="submit">Register</button>
      </form>
      <p className={s.big}><span>Balance</span>₹{balance}</p>
      <div className={s.row}>
        <input aria-label="Amount in rupees" type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button onClick={() => move('Top-up')} disabled={!registered}>Top up</button>
        <button onClick={() => move('Payment')} disabled={!registered}>Pay</button>
      </div>
      <p className={msg.ok ? s.ok : s.bad} role="status">{msg.text}</p>
      <ul className={s.log}>
        {log.slice(0, 4).map((l) => <li key={l.id}><span>{l.at}</span><span>{l.type}</span><span>₹{l.value}</span></li>)}
      </ul>
      <button className={s.reset} onClick={reset}>Reset simulator</button>
    </div>
  )
}
