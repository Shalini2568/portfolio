import { profile, skills, categories, projects, experience, education } from '../data/profile.js'

export const commandNames = ['help', 'about', 'skills', 'projects', 'experience', 'education', 'contact', 'resume', 'clear']

// Returns an array of lines. A line is a string or { text, href, download }.
export function run(input) {
  const [cmd, ...rest] = input.trim().toLowerCase().split(/\s+/)
  switch (cmd) {
    case 'help':
      return [
        'about        who I am',
        'skills       technical skills by family',
        'projects     all projects',
        'open <id>    details of one project (e.g. open mobilepe)',
        'experience   internships',
        'education    studies',
        'contact      email and profiles',
        'resume       download the PDF',
        'clear        empty the screen',
      ]
    case 'about':
      return [
        `${profile.name}: ${profile.title}, ${profile.degree}.`,
        profile.location,
        'Hands-on with C#, ASP.NET, Python and C++. Builds and tests production software and applies LLM tooling to improve software quality.',
      ]
    case 'skills':
      return categories.map((c) => `${c.label}: ${skills.filter((k) => k.cat === c.id).map((k) => k.name).join(', ')}`)
    case 'projects':
      return [...projects.map((p) => `${p.id.padEnd(10)} ${p.name}: ${p.kicker}`), 'Type: open <id>']
    case 'open': {
      const p = projects.find((x) => x.id === rest[0])
      if (!p) return [`Usage: open <${projects.map((x) => x.id).join(' | ')}>`]
      return [
        p.name,
        `Problem:  ${p.problem}`,
        `Solution: ${p.solution}`,
        `Role:     ${p.contribution}`,
        `Stack:    ${p.stack.join(', ')}`,
        ...p.features.map((f) => `  - ${f}`),
        { text: p.link, href: p.link },
      ]
    }
    case 'experience':
      return experience.flatMap((e) => [`${e.role}, ${e.org} (${e.period})`, ...e.points.map((t) => `  - ${t}`)])
    case 'education':
      return education.map((e) => `${e.role}, ${e.org} (${e.period})${e.note ? `, ${e.note}` : ''}`)
    case 'contact':
      return [
        { text: profile.email, href: `mailto:${profile.email}` },
        { text: profile.linkedin, href: profile.linkedin },
        { text: profile.github, href: profile.github },
      ]
    case 'resume':
      return [{ text: 'Download started. Click here if it did not.', href: profile.resume, download: true }]
    default:
      return [`Command not found: ${cmd}. Type help.`]
  }
}
