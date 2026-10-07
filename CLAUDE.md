# AI OPS Expert — Command Center Dashboard
**Owner:** Daniel Schley (AIOptsExpert.com)
**Started:** June 2026
**Stack:** React 18 · Vite · TypeScript · Tailwind v3

## What This Is
Daniel's personal command center dashboard — shows active projects, pipeline,
MCPs, skills, and system health. Static app hosted on Netlify.

## The ONE File to Update
`src/data/dashboard.ts` — this is the only file that changes with the dashboard.
When Daniel says "update the dashboard", edit this file and push.

## How to Run Locally
npm run dev   → localhost:5173
npm run build → verify no errors before pushing

## How to Deploy
git push origin main → Netlify auto-deploys in ~30 seconds

## Current Task
Add VS Code deep links to project cards in `ActiveProjects.tsx`
1. Add `vscodeUrl: 'vscode://file/D:\\Claude-Code\\Development\\[path]'` to each project in `src/data/dashboard.ts`
2. Wrap project cards in `ActiveProjects.tsx` with `<a href={p.vscodeUrl}>` tags

## Rules
- Never add live API calls — this is intentionally static
- Tailwind v3 only — do NOT use v4 syntax
- All data lives in src/data/dashboard.ts
