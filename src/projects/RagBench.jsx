import { useState } from 'react'
import { motion } from 'framer-motion'
import s from './Bench.module.css'

// The "document" is this project's own description. Scores are hand-set for illustration.
const passages = [
  'Users upload their own documents and ask questions about them.',
  'Document text is converted into embeddings with text-embedding-3-small.',
  'Embeddings are stored in a FAISS index for fast similarity search.',
  'The most relevant passages are passed to GPT-4o mini.',
  'The backend is a REST API written in Python with FastAPI.',
]
const questions = [
  { q: 'How is search made fast?', rank: [2, 1] },
  { q: 'What writes the answer?', rank: [3, 0] },
  { q: 'What runs the backend?', rank: [4, 3] },
]

export default function RagBench() {
  const [k, setK] = useState(0)
  const { rank } = questions[k]

  return (
    <div className={s.bench}>
      <p className={s.label}>Retrieval, illustrated. No model or API call runs here.</p>
      <div className={s.chips}>
        {questions.map((item, i) => (
          <button key={item.q} aria-pressed={i === k} onClick={() => setK(i)}>{item.q}</button>
        ))}
      </div>
      <ul className={s.passages}>
        {passages.map((p, i) => {
          const place = rank.indexOf(i)
          return (
            <motion.li layout key={p} className={place >= 0 ? s.hit : undefined} style={{ order: place >= 0 ? place : 2 + i }}>
              {place >= 0 && <b>Retrieved {place + 1}</b>}
              {p}
            </motion.li>
          )
        })}
      </ul>
      <p className={s.ok}>The retrieved passages go to GPT-4o mini, so the answer stays grounded in the document.</p>
    </div>
  )
}
