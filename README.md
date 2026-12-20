# Yogesh Kasliwal — Portfolio

A Next.js (App Router) + TypeScript + Tailwind CSS portfolio, pre-filled with
your resume content.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## What's already filled in

- Hero, stats, experience (Accenture / Capgemini / TCS), skills, education,
  and contact — all pulled from your resume.
- Projects include Make My Marriage and LLM File Assistant. Edit the project
  descriptions and technology lists in `components/Projects.tsx`.

## Where everything lives

```
app/
  layout.tsx     → fonts, page metadata (title/description for SEO)
  page.tsx       → assembles the sections in order
  globals.css    → color tokens, focus states, background pattern
components/
  Nav.tsx        → sticky nav bar
  Hero.tsx       → headline + code-card signature element
  Stats.tsx      → key metrics strip
  Expertise.tsx  → engineering expertise cards
  Decisions.tsx  → expandable decisions and design proposals
  Experience.tsx → work history timeline
  Projects.tsx   → project cards
  Skills.tsx     → grouped skill chips
  Education.tsx  → degree
  Contact.tsx    → email / LinkedIn / GitHub + footer
```

## Customizing

- **Colors**: edit the palette in `tailwind.config.ts` (`coral`, `indigo`,
  `amber`, `mint`, `ink`, `bg`).
- **Fonts**: swapped in `app/layout.tsx` (currently Space Grotesk / Inter /
  JetBrains Mono via `next/font/google`).
- **Metadata/SEO**: update the `title`/`description` in `app/layout.tsx`.
- **Resume PDF**: to add a "Download résumé" button, drop a PDF into
  `public/resume.pdf` and link to `/resume.pdf` from `components/Contact.tsx`.

## Deploying to Vercel (recommended, matches the Next.js choice)

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Leave the default settings (Vercel auto-detects Next.js) and click Deploy.
4. Your site will be live at `your-project.vercel.app` — you can attach a
   custom domain afterward from the Vercel project settings.

No environment variables or extra config are needed for this project.
