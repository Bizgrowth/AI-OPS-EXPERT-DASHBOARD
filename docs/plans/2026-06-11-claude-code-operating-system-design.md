# AI Ops Expert — Claude Code Operating System Design
**Date:** 2026-06-11
**Owner:** Daniel Schley (AIOptsExpert.com)
**Status:** Approved — ready for implementation

---

## Problem Statement

Daniel has 48 GitHub repositories and 20+ years of executive ops experience but zero
paying clients. The root cause is not capability — it is inconsistency: inconsistent
outreach, inconsistent content, inconsistent follow-through. He has been building tools
instead of selling them.

The system must enforce revenue-first behavior, make content automatic, and standardize
every project so nothing gets orphaned again.

---

## Goals

1. **Generate income** — first client within 30 days
2. **Dominate social media** — daily content on LinkedIn, X, Instagram, TikTok/YouTube
3. **Connect with clients** — consistent Upwork proposals + direct outreach
4. **Become a Claude Code expert** — non-coder model: direct with outcomes, never write code

---

## System Architecture — 5 Layers

### Layer 1: Revenue-First Daily Ritual (Skills)

Every morning starts with `/standup`. It enforces outreach BEFORE build tasks.

| Skill | Purpose | Priority |
|-------|---------|----------|
| `/standup` | Morning brief — outreach task first, build tasks second | Day 1 |
| `/post` | Turns any repo/build into content for all 4 platforms | Day 1 |
| `/outreach` | Writes 3 Upwork proposals from scraper results | Day 1 |
| `/pipeline` | Shows all prospects, last contact, next action | Day 2 |
| `/propose` | Full proposal for any inbound opportunity | Day 2 |
| `/intake` | Discovery call agenda for new prospects | Day 3 |
| `/sow` | Statement of work once prospect says yes | Day 3 |
| `/close` | Delivery checklist + handoff | Day 3 |

### Layer 2: Project SOP

Standard file/folder structure for every project (new and existing):

```
project-name/
├── CLAUDE.md              ← what it is, stack, current task, never commit secrets
├── README.md              ← public GitHub description + demo link + what problem it solves
├── .env.template          ← env var names with empty values (safe to commit)
├── .gitignore             ← standard ignores for stack
└── docs/
    ├── plans/             ← design docs written BEFORE building (brainstorming output)
    └── case-study.md      ← client-facing story: problem → solution → result
```

A `/new-project` skill scaffolds all of this instantly for any new project.

A `/audit-project` skill checks any existing project against the SOP and lists what's missing.

### Layer 3: Content Machine

48 existing repos = 48 days of content. No new builds needed.

`/post <repo-name>` reads the repo's README + CLAUDE.md and outputs:
- **LinkedIn post** — professional, results-focused, 150-300 words
- **X/Twitter thread** — 5-7 tweets, technical and punchy
- **Instagram caption** — hook + value + CTA, under 150 words
- **TikTok/YouTube script** — 30-60 second talking points
- **Loom recording outline** — what to show, what to say

One run = one full week of cross-platform content per repo.

### Layer 4: Client Acquisition Pipeline

Tracked in Notion. Updated by telling Claude ("move Nootens to Stage 3").

Stages: `Lead → Contacted → Discovery → Proposal → SOW → Active → Complete`

Skills map to stages:
- Lead discovered → `/outreach` or `/propose`
- Discovery call → `/intake`
- Ready to close → `/sow`
- Delivered → `/close`

### Layer 5: Command Center Dashboard

A standalone React app hosted on Netlify. Updated on demand — Daniel tells Claude
what changed, Claude updates the config file and pushes. Netlify redeploys in ~30 sec.

Sections:
- Today's open action items (manually maintained)
- Client pipeline with stage progress bars
- MCP connections status
- Active projects with current milestone
- Skills library (clickable reference)
- System health + last updated timestamp

---

## Non-Coder Claude Code Model

Daniel never writes code. His operating model:

1. **Context is automatic** — open project folder, Claude reads CLAUDE.md
2. **Speak in outcomes** — "write a proposal for a $1,500 Make.com job" → Claude does it
3. **Skills are the shortcuts** — replace every paid vibe-coding subscription
4. **Approve before build** — every design reviewed before implementation starts
5. **One task at a time** — finish before starting anything new (logged to ClickUp)

---

## 24-Hour Execution Plan

| Window | Action |
|--------|--------|
| Hour 1-2 | Build `/standup`, `/post`, `/pipeline` |
| Hour 3-4 | Audit top 10 repos → write `case-study.md` for each |
| Hour 5-6 | Run `/post` on 5 repos → queue first 5 days of LinkedIn content |
| Hour 7-8 | Build `/outreach` → send first 3 Upwork proposals |
| Hour 9-24 | Post daily, propose daily — NO new builds until client #1 |

**Rule:** No new project is started until the prior task is logged as done.

---

## Implementation Order (Skills to Build)

### Phase 1 — Income (build these first)
1. `/post` — content machine, leverages 48 existing repos immediately
2. `/standup` — morning ritual that enforces revenue-first
3. `/outreach` — Upwork proposal generator from scraper results
4. `/pipeline` — prospect tracker

### Phase 2 — Delivery (build once first client is in)
5. `/propose` — full proposal generator
6. `/intake` — discovery agenda
7. `/sow` — statement of work
8. `/close` — delivery + handoff

### Phase 3 — System (build in parallel with Phase 1)
9. `/new-project` — project SOP scaffolder
10. `/audit-project` — SOP compliance checker
11. Command Center Dashboard

---

## Success Criteria

- **Week 1:** 5 LinkedIn posts live, 5 Upwork proposals sent, pipeline visible in Notion
- **Week 2:** 10+ posts, 15+ proposals, at least 2 discovery conversations
- **Month 1:** First paying client. Minimum $250 AI Readiness Assessment.

---

## What Not to Build

- No new apps until client #1 is signed
- No new tools that duplicate existing capabilities
- No Lovable, Bolt, v0, or other vibe-coding subscriptions
- Dashboard is read-only static — no live API integrations

---

## Files This Design Creates or Modifies

| File | Action |
|------|--------|
| `.claude/skills/post.md` | Create — content machine skill |
| `.claude/skills/standup.md` | Create — morning ritual skill |
| `.claude/skills/outreach.md` | Create — Upwork proposal skill |
| `.claude/skills/pipeline.md` | Create — prospect tracker skill |
| `.claude/skills/new-project.md` | Create — SOP scaffolder skill |
| `.claude/skills/propose.md` | Create — proposal generator skill |
| `.claude/skills/intake.md` | Create — discovery agenda skill |
| `.claude/skills/sow.md` | Create — SOW generator skill |
| `D:\Claude-Code\Development\AI-OPS-EXPERT-DASHBOARD\` | Create — new standalone React app |
| Each of 48 repos | Audit + add missing SOP files |
