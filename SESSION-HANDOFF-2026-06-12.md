# Session Handoff — 2026-06-12
Pick up exactly here. Read this entire file before doing anything.

---

## What Was Completed This Session

1. **New project created:** `D:\Claude-Code\Development\AI-OPS-EXPERT-DASHBOARD\`
   - Planning docs moved from AI_OPS_EXPERT_AGENTS into new project
   - React 18 + Vite + TypeScript + Tailwind v3
   - All 6 dashboard components built and wired
   - Live at: https://claudecodedashboard.netlify.app
   - GitHub: https://github.com/Bizgrowth/AI-OPS-EXPERT-DASHBOARD

2. **6 global commands created** in `C:\Users\dnlsc\.claude\commands\`:
   - `/post` — content machine (LinkedIn, X, Instagram, TikTok, Loom)
   - `/standup` — morning ritual, revenue first
   - `/outreach` — Upwork proposal generator
   - `/pipeline` — prospect tracker (reads/writes pipeline.md)
   - `/new-project` — SOP scaffolder
   - `/audit-project` — SOP compliance checker

3. **Pipeline tracker created:** `C:\Users\dnlsc\.claude\pipeline.md`

4. **settings.json updated** — commands directory registered as additionalDirectory

---

## Next Task — Make Projects Clickable

Daniel wants each project card on the dashboard to be a clickable link.
He has NOT yet answered: should clicking open the GitHub repo or VS Code?

**Decision: VS Code deep links** — `vscode://file/D:\Claude-Code\Development\[path]`
Clicking a project card opens that folder directly in VS Code.

To implement:
1. Add `vscodeUrl` field to each project in `src/data/dashboard.ts`
2. Wrap each project card in `ActiveProjects.tsx` with `<a href={p.vscodeUrl}>` and `target="_self"`

---

## What Still Needs Building (Phase 4)

Tasks 14 — delivery commands (build once first client is in pipeline):
- `/propose` — full consulting proposal
- `/intake` — discovery call agenda
- `/sow` — statement of work
- `/close` — delivery checklist + handoff

---

## Key File Paths

| File | Purpose |
|------|---------|
| `D:\Claude-Code\Development\AI-OPS-EXPERT-DASHBOARD\src\data\dashboard.ts` | THE only file to edit when updating dashboard |
| `D:\Claude-Code\Development\AI-OPS-EXPERT-DASHBOARD\src\components\ActiveProjects.tsx` | Project cards — needs clickable links |
| `C:\Users\dnlsc\.claude\commands\` | All 6 global slash commands |
| `C:\Users\dnlsc\.claude\pipeline.md` | Prospect pipeline data |

---

## How to Start the Next Session

Open Claude Code in `D:\Claude-Code\Development\AI-OPS-EXPERT-DASHBOARD\`

Read this file, then ask Daniel: "GitHub links or VS Code links for the project cards?"
Then implement whichever he chooses.
