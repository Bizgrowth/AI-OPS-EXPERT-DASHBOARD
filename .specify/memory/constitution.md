<!--
Sync Impact Report
- Version change: (template) → 1.0.0
- Modified principles: n/a (initial ratification)
- Added sections: Core Principles (I–V), Stack & Deployment, Development Workflow, Governance
- Removed sections: none
- Derived from: CLAUDE.md (this repo) + SESSION-HANDOFF-2026-06-12.md — no invented content
- Follow-up TODOs: none
-->

# AI OPS Expert — Command Center Dashboard Constitution

## Core Principles

### I. Static-Only, No Live API Calls (NON-NEGOTIABLE)
This dashboard renders from local data only. No runtime network calls to
third-party services or a backend. Rationale: keeps the app trivially
deployable and removes auth/secrets entirely from its surface area — it is
a read-only personal command center, not a service.

### II. Single Source of Data
All dashboard content — projects, pipeline, MCPs, skills, system health —
lives in `src/data/dashboard.ts`. Components read from this file; no
component hardcodes its own data. Rationale: "the one file to update" is
the entire maintenance model. One edit, one push, done.

### III. Tailwind v3 Syntax Only
Do not introduce Tailwind v4 syntax or config. Rationale: explicit stack
pin — no silent breakage from an unplanned major-version migration.

### IV. Verify Before Push
`npm run build` must pass locally before `git push origin main`. Rationale:
push auto-deploys to Netlify in ~30 seconds with no staging step, so the
build check is the only gate a bad change passes through.

### V. Simplicity First
No state management libraries, no backend, no auth. Scope stays a
read-only command center; anything that pushes it toward being a "real
app" is out of bounds unless Daniel explicitly asks for it.

## Stack & Deployment

- **Stack:** React 18, Vite, TypeScript, Tailwind v3
- **Repo:** github.com/Bizgrowth/AI-OPS-EXPERT-DASHBOARD
- **Live:** claudecodedashboard.netlify.app
- **Deploy:** `git push origin main` → Netlify auto-deploy (~30s), no manual step

## Development Workflow

Changes originate as an edit to `src/data/dashboard.ts` and/or the
relevant component. Build is verified locally (`npm run dev` to check,
`npm run build` to confirm no errors) before committing. Because a push
to `main` deploys live automatically, pushes happen only after Daniel
confirms the change — this constitution does not override that
confirmation step.

## Governance

This constitution governs Spec Kit artifacts (specs, plans, tasks)
generated for this project; it does not replace `CLAUDE.md`, which
remains the file for day-to-day session context and the current task.
Amendments: update this file, bump the version per semantic versioning
(MAJOR = principle removed/redefined, MINOR = principle added, PATCH =
wording only), and record the change in a Sync Impact Report at the top
of the file.

**Version**: 1.0.0 | **Ratified**: 2026-07-30 | **Last Amended**: 2026-07-30
