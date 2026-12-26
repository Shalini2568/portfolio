# Digital Identity Lab: Srishalini Muthukumar

A React + Vite portfolio. No backend, no API keys, no paid services. Fonts are bundled, so it works offline.

## Run it (VS Code)

Install Node.js 22 or newer, open this folder in VS Code, open a terminal and run:

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Build for hosting

```bash
npm run build     # output goes to dist/
npm run preview   # check the built site locally
```

Upload `dist/` to any static host (Netlify, Vercel, GitHub Pages).

## Editing

| What | Where |
| --- | --- |
| Text, skills, projects, experience, links | `src/data/profile.js` |
| Colours and type | `src/styles/global.css` |
| About chapters | `src/sections/About.jsx` |
| Hero statement | `src/sections/Hero.jsx` |
| Project illustrations | `src/projects/` |
| Resume download | replace `public/Srishalini_Muthukumar_Resume.pdf` |

## Structure

```
src/
  data/        resume content
  styles/      design tokens
  components/  intro, header, kinetic type, 3D helix
  sections/    page sections and terminal commands
  projects/    interactive project panels
```

## Notes

- The downloadable resume PDF includes your phone number. The website pages do not show it.
- The project panels are illustrations with demo data, not screenshots of the real products.
- The contact form opens the visitor's mail app; it does not send mail by itself.
