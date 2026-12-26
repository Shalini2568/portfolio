import { useState } from 'react'
import s from './Bench.module.css'

const steps = [
  { name: 'Resident', text: 'A resident opens the secure web portal.' },
  { name: 'CPID', text: 'They use their CPID to reach their own billing records.' },
  { name: 'Invoices', text: 'Maintenance and water invoices are available to access and download.' },
  { name: 'AI assist', text: 'Generative AI APIs help with support queries and summarise invoice data on the dashboard.' },
  { name: 'Release', text: 'Git and a CI/CD pipeline build and deploy; payment and NDC flows are smoke tested first.' },
]

export default function PortalFlow() {
  const [i, setI] = useState(0)
  return (
    <div className={s.flow}>
      <p className={s.label}>Walk through the flow</p>
      <ol>
        {steps.map((st, n) => (
          <li key={st.name} className={n <= i ? s.lit : undefined}>
            <button onClick={() => setI(n)} aria-current={n === i ? 'step' : undefined}>
              <b>{n + 1}</b>{st.name}
            </button>
          </li>
        ))}
      </ol>
      <p className={s.flowText} aria-live="polite">{steps[i].text}</p>
      <button className={s.next} onClick={() => setI((i + 1) % steps.length)}>
        {i === steps.length - 1 ? 'Start again' : 'Next step'}
      </button>
    </div>
  )
}
