import Reveal from '../components/Reveal.jsx'
import s from './About.module.css'

const chapters = [
  {
    when: '2023',
    title: 'The foundation',
    text: 'I began a B.E. in Information Technology at Sinhgad Institute of Technology, Lonavla. Data structures, algorithms and object-oriented C++ are the base everything else sits on.',
  },
  {
    when: '2024 to 2025',
    title: 'Learning to read data',
    text: 'As a remote Data Science Intern at Corizo, I wrote predictive models in Python and automated the preprocessing and feature extraction behind them.',
  },
  {
    when: '2026',
    title: 'Software with real users',
    text: 'At Aamby Valley City I moved into production work: a billing portal, a cashless wallet, live SQL Server data, CI/CD pipelines, and the servers and local network around them.',
  },
  {
    when: 'Now',
    title: 'Where it is heading',
    text: 'Putting LLM tooling such as the OpenAI API and LangChain to work on software quality: answering support queries, summarising invoices and generating hard test cases.',
  },
]

export default function About() {
  return (
    <section id="about" className={`section ${s.about}`}>
      <Reveal>
        <h2 className="h2">Curious about AI.<br /><em>Serious about release day.</em></h2>
      </Reveal>
      <Reveal className={s.intro}>
        <p>
          I am an Information Technology undergraduate who is already shipping. My habit is simple:
          enforce the rule in code, check it against the database, smoke test the release, then let people use it.
        </p>
      </Reveal>
      <ol className={s.chapters}>
        {chapters.map((c, i) => (
          <li key={c.title}>
            <Reveal className={s.chapter}>
              <span className={s.when}>{c.when}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className={s.num} aria-hidden="true">{i + 1}</span>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
