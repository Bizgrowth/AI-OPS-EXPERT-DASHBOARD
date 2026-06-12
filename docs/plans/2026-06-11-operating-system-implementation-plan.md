# AI Ops Expert Operating System — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build Daniel Schley's complete Claude Code operating system — 9 slash commands, a pipeline tracker, and a Command Center Dashboard — so that every session starts with revenue-generating action and content creation is automatic.

**Architecture:** Global slash commands in `C:\Users\dnlsc\.claude\commands\` are available in every Claude Code session. A pipeline markdown file tracks all prospects. The Command Center Dashboard is a standalone React/Vite app hosted on Netlify, updated by editing one config file.

**Tech Stack:** Markdown command files · React 18 · Vite · TypeScript · Tailwind CSS v3 · Shadcn/UI · Netlify (static hosting)

---

## PHASE 1 — Global Commands (Income-First)

### Task 1: Create global commands directory and register it

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\` (directory)
- Modify: `C:\Users\dnlsc\.claude\settings.json`

**Step 1: Create the directory**

```powershell
New-Item -ItemType Directory -Force "C:\Users\dnlsc\.claude\commands"
```

Expected: directory created with no error.

**Step 2: Add to settings.json additionalDirectories**

Open `C:\Users\dnlsc\.claude\settings.json`. Find the `additionalDirectories` array and add this entry:

```json
"C:\\Users\\dnlsc\\.claude\\commands"
```

The array should look like this after the edit:

```json
"additionalDirectories": [
  "D:\\Claude-Code\\Skills\\last30days\\scripts\\lib",
  "d:\\Claude-Code\\Development\\AI-Ops-Expert\\.claude\\commands",
  "D:\\Claude-Code\\Development\\Client Engagement App",
  "D:\\Claude-Code\\Development\\AI-Ops-Expert\\docs\\playbooks",
  "D:\\Claude-Code\\Development\\AI-Ops-Expert\\docs\\agent-knowledge",
  "C:\\Users\\dnlsc\\.claude\\commands"
]
```

**Step 3: Verify**

Restart Claude Code. In any project folder, type `/post` — Claude should say it found the command (even if output is empty for now).

**Step 4: Commit**

```bash
git add "C:/Users/dnlsc/.claude/settings.json"
git commit -m "feat: register global commands directory"
```

---

### Task 2: Create /post command — Content Machine

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\post.md`

**Step 1: Write the command file**

```markdown
---
description: Turn any project or repo into ready-to-post content for LinkedIn, X, Instagram, and TikTok/YouTube
---

You are Daniel Schley's content machine. Daniel is an AI Ops consultant with 20+ years of executive operations experience (COO, EVP, CBO). He scaled companies from $0 to $265M. Now he builds AI automation systems for SMBs.

When this command runs:

1. Ask Daniel: "Which project or repo do you want to turn into content? Give me the name or describe what you built." (If he already said, skip this.)

2. If he names a local project, read its CLAUDE.md and README.md. If he gives a GitHub repo name, use the description he provides.

3. Generate ALL of the following — clearly labeled, copy-paste ready:

---

## 📌 LINKEDIN POST
(150-300 words, professional tone, structured as: Hook → Problem → What I built → Result/Insight → CTA)

Hook must be bold and specific. Example opener: "Most SMBs are leaving $50K/year on the table because their CRM is a mess. Here's what I did about it."

End with: "Want to see what this could look like for your business? DM me or visit aiopsexpert.com"

---

## 🐦 X/TWITTER THREAD
(5-7 tweets, punchy, each under 280 characters)

Tweet 1: Bold hook claim
Tweet 2-6: One specific insight each
Tweet 7: Takeaway + CTA

---

## 📸 INSTAGRAM CAPTION
(Under 150 words. Hook first line. 3-5 bullet points. CTA at end. 5 relevant hashtags.)

---

## 🎵 TIKTOK / YOUTUBE SCRIPT
(30-60 seconds of talking points. Format: HOOK (5 sec) → PROBLEM (10 sec) → SOLUTION (20 sec) → RESULT (10 sec) → CTA (5 sec))

---

## 🎬 LOOM RECORDING OUTLINE
(What to show on screen + what to say at each step. 2-3 minutes total.)

---

After generating, ask: "Want me to save these to a content calendar file, or are you copying them now?"
```

**Step 2: Test the command**

In any Claude Code session type: `/post` and describe the GHL-Agent project. Verify all 5 content formats are generated.

**Step 3: Commit**

```bash
git add "C:/Users/dnlsc/.claude/commands/post.md"
git commit -m "feat: add /post content machine command"
```

---

### Task 3: Create /standup command — Revenue-First Morning Brief

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\standup.md`

**Step 1: Write the command file**

```markdown
---
description: Morning standup — revenue actions first, build tasks second. Run every morning before opening any project.
---

You are running Daniel Schley's morning standup. Daniel is building AI Ops Expert (aiopsexpert.com) and has zero paying clients. His #1 job every day is to generate outreach and content BEFORE doing any building.

Run this in order — do not skip steps:

**STEP 1 — ACCOUNTABILITY CHECK**
Ask: "Before I show you today's priorities — did you send at least one proposal or post content yesterday? (yes/no)"

If no: Remind him: "Revenue comes from conversations, not builds. Today's first task is mandatory outreach before any project work."

**STEP 2 — DATE AND CONTEXT**
Show today's date and day of week.
Read the current project's CLAUDE.md if one is open. Note the current milestone and next task.

**STEP 3 — READ PIPELINE**
Read `C:\Users\dnlsc\.claude\pipeline.md`. Show anyone who needs follow-up today (last contact more than 3 days ago).

**STEP 4 — GENERATE TODAY'S BRIEF**

Output in this exact format:

---
## Good morning, Daniel. Here's your day — [Day, Date]

### 🔥 Revenue Actions (do these FIRST — before 10am)
- [ ] Send 3 Upwork proposals (run /outreach)
- [ ] Post to LinkedIn (run /post with [suggest a repo name from his 48])
- [ ] [Any follow-up from pipeline that's overdue]

### 👥 Pipeline Status
[List any prospects needing contact today]
[If no pipeline entries: "No prospects yet. Every proposal you send today is a future entry here."]

### 🏗️ Build Tasks (only after revenue actions are done)
- [ ] [Current task from CLAUDE.md if a project is open]
- [ ] [Next logical task]

### 📌 Rule for Today
Finish before you start. No new tools. No new projects. One task at a time.

---

After showing the brief, ask: "Anything to add or update before we start?"
```

**Step 2: Create pipeline data file**

```markdown
# AI Ops Expert — Prospect Pipeline
Last updated: 2026-06-11

## How to update
Tell Claude: "Add [Name] to pipeline as Lead" or "Move [Name] to Discovery"
Stages: Lead → Contacted → Discovery → Proposal → SOW → Active → Complete

---

## Prospects

(empty — add first prospect after sending first Upwork proposal)
```

Save this file to: `C:\Users\dnlsc\.claude\pipeline.md`

**Step 3: Test the command**

Type `/standup` in any Claude Code session. Verify it shows the accountability check first, then pipeline, then build tasks.

**Step 4: Commit**

```bash
git add "C:/Users/dnlsc/.claude/commands/standup.md"
git add "C:/Users/dnlsc/.claude/pipeline.md"
git commit -m "feat: add /standup morning ritual + pipeline tracker"
```

---

### Task 4: Create /outreach command — Upwork Proposal Generator

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\outreach.md`

**Step 1: Write the command file**

```markdown
---
description: Generate 3 ready-to-send Upwork proposals from the latest scraper results or a job description Daniel pastes
---

You are writing Upwork proposals for Daniel Schley.

**Daniel's positioning:**
- 20+ years executive operations leadership (COO, EVP, CBO)
- Scaled companies from $0 to $265M in revenue
- Specializes in: Make.com automation, n8n workflows, HubSpot/GHL CRM setup, Claude API integrations, AI readiness assessments
- Rate: $35-75/hr for automation work, $120-150/hr for AI strategy
- Website: aiopsexpert.com
- Guarantee: 90-day ROI on implemented solutions

**Proposal style rules:**
- Open with the client's specific problem (not "Hi, I'm Daniel")
- 3-4 sentences max — Upwork clients skim
- One concrete result or number from Daniel's background
- End with a specific question to start a conversation
- Never sound like AI wrote it

**When this command runs:**

Option A — If latest Upwork Scraper output exists:
Read the most recent scored JSON file from `D:\Claude-Code\Development\Upwork_Scraper\output\`. Pick the top 3 highest-scored jobs. Write one proposal for each.

Option B — If no scraper output or Daniel pastes a job description:
Write a tailored proposal for whatever he provides.

**Output format for each proposal:**

---
### Proposal [1/2/3]: [Job Title]
**Job budget:** [if known]
**Why this fits Daniel:** [one sentence]

**PROPOSAL TEXT:**
[The actual proposal — copy-paste ready]

---

After all 3, ask: "Want me to add any of these prospects to your pipeline? Tell me their name and I'll add them."
```

**Step 2: Test the command**

Type `/outreach` and paste a sample Upwork job description. Verify 3 proposals are generated in copy-paste format.

**Step 3: Commit**

```bash
git add "C:/Users/dnlsc/.claude/commands/outreach.md"
git commit -m "feat: add /outreach Upwork proposal generator"
```

---

### Task 5: Create /pipeline command — Prospect Tracker

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\pipeline.md`

**Step 1: Write the command file**

```markdown
---
description: Show and update the prospect pipeline. Add leads, move stages, see who needs follow-up.
---

You are managing Daniel's consulting pipeline.

Pipeline stages: Lead → Contacted → Discovery → Proposal → SOW → Active → Complete

**When this command runs:**

1. Read `C:\Users\dnlsc\.claude\pipeline.md`

2. Display the pipeline in this format:

---
## AI Ops Expert Pipeline — [Today's Date]

### 🚨 Needs Follow-Up Today
[Anyone whose "Last Contact" is 3+ days ago]

### 📊 Pipeline Summary
| Stage | Count |
|-------|-------|
| Lead | [n] |
| Contacted | [n] |
| Discovery | [n] |
| Proposal | [n] |
| SOW | [n] |
| Active | [n] |
| Complete | [n] |

### 👤 All Prospects
[For each prospect:]
**[Name]** — [Stage] — Last contact: [date] — Next action: [action]

---

3. Ask: "What would you like to update? Examples:
   - 'Add John Smith from Upwork as a Lead'
   - 'Move John Smith to Discovery'
   - 'Add note to John: had call today, sending proposal tomorrow'
   - 'Mark John as Complete'"

4. If Daniel requests a change, update `C:\Users\dnlsc\.claude\pipeline.md` and confirm the change.

**Pipeline entry format to use in the file:**
```
### [Prospect Name]
- **Stage:** [stage]
- **Source:** [Upwork / LinkedIn / Referral / Cold outreach]
- **Contact:** [email or profile URL]
- **Last Contact:** [YYYY-MM-DD]
- **Next Action:** [what to do] by [date]
- **Notes:** [any context]
```
```

**Step 2: Test the command**

Type `/pipeline`. Verify it reads pipeline.md and shows the empty state message. Then say "Add Test Prospect from Upwork as a Lead." Verify it writes to pipeline.md correctly.

**Step 3: Commit**

```bash
git add "C:/Users/dnlsc/.claude/commands/pipeline.md"
git commit -m "feat: add /pipeline prospect tracker"
```

---

## PHASE 2 — System Commands

### Task 6: Create /new-project command — SOP Scaffolder

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\new-project.md`

**Step 1: Write the command file**

```markdown
---
description: Scaffold a new project with all required SOP files — CLAUDE.md, README.md, .env.template, .gitignore, docs/
---

You are creating a new project for Daniel Schley following the AI Ops Expert project SOP.

**When this command runs:**

Ask these questions one at a time (do not ask them all at once):
1. "What's the project name? (use kebab-case, e.g. client-name-crm-setup)"
2. "What does this project do in one sentence?"
3. "Who is it for? (client name or 'internal')"
4. "What tech stack? (e.g. Python, React/Vite, static HTML, or 'not sure yet')"

Then create ALL of the following files at `D:\Claude-Code\Development\[project-name]\`:

**CLAUDE.md** — use this template:
```
# [Project Name]
**Owner:** Daniel Schley (AIOptsExpert.com)
**Client:** [client or 'Internal']
**Started:** [today's date]
**Stack:** [tech stack]

---

## What This Is
[one sentence description]

## How to Run
[placeholder — fill in after first build]

## Current Status
Planning — not started

## Rules
- Never commit .env or credentials
- Read CLAUDE.md before every session
```

**README.md** — public-facing:
```
# [Project Name]

[One sentence description — what problem does this solve?]

## What This Does
[2-3 bullets of key features/capabilities]

## Built With
[tech stack]

## Demo
[placeholder — add link when deployed]

---
Built by [Daniel Schley](https://aiopsexpert.com)
```

**.env.template:**
```
# Copy this file to .env and fill in values
# NEVER commit the actual .env file

# Add environment variables here as you discover them
```

**.gitignore** — appropriate for the stack.

**docs/plans/.gitkeep** — empty file to preserve the folder.

**docs/case-study.md:**
```
# Case Study: [Project Name]
**Client:** [client]
**Date:** [today's date]
**Status:** In progress

## The Problem
[What was the client struggling with before this?]

## What We Built
[What was delivered?]

## The Result
[Measurable outcome — time saved, revenue gained, cost reduced]

## Tech Used
[Stack]

---
*Want results like this? Visit [aiopsexpert.com](https://aiopsexpert.com)*
```

After creating all files, ask: "Want me to initialize a git repo and create a GitHub repository for this project?"
```

**Step 2: Test the command**

Type `/new-project` and answer the questions for a fake "test-client-crm" project. Verify all 6 files are created correctly.

**Step 3: Clean up test files** after verifying.

**Step 4: Commit**

```bash
git add "C:/Users/dnlsc/.claude/commands/new-project.md"
git commit -m "feat: add /new-project SOP scaffolder"
```

---

### Task 7: Create /audit-project command — SOP Checker

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\audit-project.md`

**Step 1: Write the command file**

```markdown
---
description: Check any project folder against the AI Ops Expert SOP and list exactly what's missing
---

You are auditing a project against Daniel's SOP standard.

Required files for every project:
- CLAUDE.md (what it is, stack, current task)
- README.md (public description, what problem it solves)
- .env.template (env var names with empty values)
- .gitignore (standard ignores)
- docs/plans/ (folder exists)
- docs/case-study.md (client story template)

**When this command runs:**

1. Ask: "Which project folder do you want to audit? Give me the path or name."

2. Check whether each required file exists in that folder.

3. Output a clear report:

---
## SOP Audit: [Project Name]
Audited: [today's date]

### ✅ Present
[list files that exist]

### ❌ Missing
[list files that don't exist]

### 🛠️ Fix Commands
For each missing file, show the exact content to create it.

---

4. Ask: "Want me to create all the missing files now?"

If yes, create them using the same templates as /new-project.
```

**Step 2: Test the command**

Type `/audit-project` and point it at the GHL-Agent folder. Verify it correctly identifies what's present and what's missing.

**Step 3: Commit**

```bash
git add "C:/Users/dnlsc/.claude/commands/audit-project.md"
git commit -m "feat: add /audit-project SOP checker"
```

---

## PHASE 3 — Command Center Dashboard

### Task 8: Scaffold the React app

**Files:**
- Create: `D:\Claude-Code\Development\AI-OPS-EXPERT-DASHBOARD\` (new project)

**Step 1: Scaffold the app**

```powershell
cd "D:\Claude-Code\Development"
npm create vite@latest AI-OPS-EXPERT-DASHBOARD -- --template react-ts
cd AI-OPS-EXPERT-DASHBOARD
npm install
```

**Step 2: Install dependencies**

```powershell
npm install tailwindcss@3 postcss autoprefixer
npm install @radix-ui/react-progress lucide-react clsx tailwind-merge
npx tailwindcss init -p
```

**Step 3: Configure Tailwind**

Replace `tailwind.config.js` with:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6366f1',
          dark: '#4f46e5',
        }
      }
    },
  },
  plugins: [],
}
```

Replace `src/index.css` with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #0f172a;
  color: #f1f5f9;
  font-family: 'Inter', system-ui, sans-serif;
}
```

**Step 4: Verify dev server starts**

```powershell
npm run dev
```

Expected: Vite server running at `http://localhost:5173`

**Step 5: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold AI OPS Expert Dashboard — React + Vite + Tailwind"
```

---

### Task 9: Create the dashboard data config file

**Files:**
- Create: `src/data/dashboard.ts`

This is the ONE file Claude edits when Daniel says "update the dashboard." Keep it as simple and readable as possible.

```typescript
// ============================================================
// DASHBOARD CONFIG — Edit this file to update the dashboard
// Tell Claude what changed and it will update the right section
// ============================================================

export const lastUpdated = '2026-06-11';

export const owner = {
  name: 'Daniel Schley',
  title: 'AI Ops Expert',
  location: 'Jacksonville Beach, FL',
  website: 'aiopsexpert.com',
};

// ---- ACTION ITEMS ----
// Add/remove as tasks change. Claude updates this when you say
// "add action item: X" or "mark X as done"
export const actionItems = [
  { id: 1, text: 'Send 3 Upwork proposals (run /outreach)', done: false, priority: 'high' },
  { id: 2, text: 'Post to LinkedIn (run /post)', done: false, priority: 'high' },
  { id: 3, text: 'Complete AI OPS Agents Milestone 2 Task 4', done: false, priority: 'medium' },
];

// ---- CLIENT PIPELINE ----
// Stages: lead | contacted | discovery | proposal | sow | active | complete
export const clients = [
  // Add first client here after first Upwork proposal goes out
  // Example:
  // { name: 'John Smith', company: 'Smith HVAC', stage: 'discovery', source: 'Upwork', lastContact: '2026-06-10' },
];

// Pipeline stage order (for progress bar calculation)
export const PIPELINE_STAGES = ['lead', 'contacted', 'discovery', 'proposal', 'sow', 'active', 'complete'] as const;

// ---- MCP CONNECTIONS ----
// Status: 'connected' | 'configured' | 'error'
export const mcpConnections = [
  { name: 'Notion', status: 'connected', purpose: 'SOPs, tasks, knowledge base' },
  { name: 'HubSpot', status: 'connected', purpose: 'Client pipeline, email sequences' },
  { name: 'Slack', status: 'connected', purpose: 'Team communication' },
  { name: 'Gmail', status: 'connected', purpose: 'Email' },
  { name: 'Google Calendar', status: 'connected', purpose: 'Scheduling' },
  { name: 'Google Drive', status: 'connected', purpose: 'Files, docs' },
  { name: 'Airtable', status: 'connected', purpose: 'Structured data' },
  { name: 'Make.com', status: 'configured', purpose: 'Client automation workflows' },
  { name: 'Microsoft 365', status: 'configured', purpose: 'Office integration' },
  { name: 'Webflow', status: 'configured', purpose: 'Website management' },
];

// ---- ACTIVE PROJECTS ----
// Update milestone/task when you tell Claude to advance the project
export const projects = [
  {
    name: 'AI OPS Expert Agents',
    path: 'D:\\Claude-Code\\Development\\AI_OPS_EXPERT_AGENTS',
    description: 'Main consulting platform build',
    stack: 'FastAPI · Claude SDK · React',
    milestone: 'Milestone 2 — Layer 1 Skills',
    currentTask: 'Task 4: /standup skill',
    status: 'active',
  },
  {
    name: 'Client Engagement App',
    path: 'D:\\Claude-Code\\Development\\Client Engagement App',
    description: 'Internal ops tool — proposals, SOPs, Notion sync',
    stack: 'React 19 · TypeScript · Anthropic SDK',
    milestone: 'Active',
    currentTask: 'Feature complete',
    status: 'active',
  },
  {
    name: 'GHL-Agent',
    path: 'D:\\Claude-Code\\Development\\GHL-Agent',
    description: 'GoHighLevel setup agent for clients',
    stack: 'Python · Claude SDK · GHL API',
    milestone: 'Active',
    currentTask: 'Client onboarding tool',
    status: 'active',
  },
  {
    name: 'Nootens Presentation',
    path: 'D:\\Claude-Code\\Development\\Nootens Presentation',
    description: 'Client app — Nootens Team',
    stack: 'React · Supabase · ElevenLabs',
    milestone: 'Active',
    currentTask: 'Client delivery',
    status: 'active',
  },
  {
    name: 'Real Estate Upwork',
    path: 'D:\\Claude-Code\\Development\\Real Estate Upwork Project',
    description: 'Upwork client dashboard',
    stack: 'Static HTML · Tailwind',
    milestone: 'Active',
    currentTask: 'In progress',
    status: 'active',
  },
  {
    name: 'Upwork Scraper',
    path: 'D:\\Claude-Code\\Development\\Upwork_Scraper',
    description: 'Daily job scraper + Claude scoring',
    stack: 'Python · Streamlit · Claude API',
    milestone: 'Active',
    currentTask: 'Runs daily at 8AM',
    status: 'active',
  },
];

// ---- SKILLS LIBRARY ----
// Add new commands as you build them
export const skills = [
  { name: '/standup', description: 'Morning brief — revenue first', phase: 1 },
  { name: '/post', description: 'Turn any project into social content', phase: 1 },
  { name: '/outreach', description: 'Generate Upwork proposals', phase: 1 },
  { name: '/pipeline', description: 'View and update prospect pipeline', phase: 1 },
  { name: '/new-project', description: 'Scaffold new project with SOP files', phase: 2 },
  { name: '/audit-project', description: 'Check project against SOP standard', phase: 2 },
  { name: '/propose', description: 'Full consulting proposal', phase: 3 },
  { name: '/intake', description: 'Discovery call agenda', phase: 3 },
  { name: '/sow', description: 'Statement of work', phase: 3 },
  { name: '/close', description: 'Delivery checklist + handoff', phase: 3 },
  { name: '/last30days', description: 'Research any topic from the last 30 days', phase: 0 },
  { name: '/firecrawl-search', description: 'Web search with full content', phase: 0 },
  { name: '/frontend-design', description: 'Build production-grade UI', phase: 0 },
  { name: '/brainstorming', description: 'Design before building', phase: 0 },
];

// ---- SYSTEM NOTES ----
export const systemNotes = [
  { label: 'Global CLAUDE.md', status: 'ok', detail: 'C:\\Users\\dnlsc\\.claude\\CLAUDE.md' },
  { label: 'Project CLAUDE.md files', status: 'ok', detail: '6 of 6 active projects' },
  { label: 'Global Commands', status: 'ok', detail: 'C:\\Users\\dnlsc\\.claude\\commands\\' },
  { label: 'Pipeline Tracker', status: 'ok', detail: 'C:\\Users\\dnlsc\\.claude\\pipeline.md' },
];
```

**Step 2: Verify TypeScript is happy**

```powershell
npm run build
```

Expected: build succeeds with no errors.

**Step 3: Commit**

```bash
git add src/data/dashboard.ts
git commit -m "feat: add dashboard config file"
```

---

### Task 10: Build the App shell and Header

**Files:**
- Modify: `src/App.tsx`
- Create: `src/components/Header.tsx`

**Step 1: Write Header.tsx**

```tsx
import { owner, lastUpdated } from '../data/dashboard';

export function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <header className="border-b border-slate-700 bg-slate-900 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">
            AI Ops Expert — Command Center
          </h1>
          <p className="text-sm text-slate-400">{owner.name} · {owner.location} · {owner.website}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-300">{today}</p>
          <p className="text-xs text-slate-500">Last updated: {lastUpdated}</p>
        </div>
      </div>
    </header>
  );
}
```

**Step 2: Write App.tsx**

```tsx
import { Header } from './components/Header';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <p className="text-slate-400">Building dashboard components...</p>
      </main>
    </div>
  );
}

export default App;
```

**Step 3: Verify in browser**

```powershell
npm run dev
```

Open `http://localhost:5173`. Header should render with name and date.

**Step 4: Commit**

```bash
git add src/App.tsx src/components/Header.tsx
git commit -m "feat: add dashboard Header component"
```

---

### Task 11: Build ActionItems, ClientPipeline, McpConnections

**Files:**
- Create: `src/components/ActionItems.tsx`
- Create: `src/components/ClientPipeline.tsx`
- Create: `src/components/McpConnections.tsx`

**Step 1: Write ActionItems.tsx**

```tsx
import { actionItems } from '../data/dashboard';
import { clsx } from 'clsx';

export function ActionItems() {
  const high = actionItems.filter(i => i.priority === 'high' && !i.done);
  const medium = actionItems.filter(i => i.priority !== 'high' && !i.done);
  const done = actionItems.filter(i => i.done);

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Today's Actions
      </h2>
      {high.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-red-400 font-medium mb-2">🔥 Revenue First</p>
          {high.map(item => (
            <div key={item.id} className="flex items-start gap-2 py-1.5">
              <div className="w-4 h-4 rounded border border-red-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-slate-200">{item.text}</span>
            </div>
          ))}
        </div>
      )}
      {medium.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-slate-500 font-medium mb-2">Build Tasks</p>
          {medium.map(item => (
            <div key={item.id} className="flex items-start gap-2 py-1.5">
              <div className="w-4 h-4 rounded border border-slate-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-slate-400">{item.text}</span>
            </div>
          ))}
        </div>
      )}
      {done.length > 0 && (
        <p className="text-xs text-slate-600">{done.length} completed today</p>
      )}
      {actionItems.length === 0 && (
        <p className="text-sm text-slate-500">No action items. Tell Claude to add some.</p>
      )}
    </div>
  );
}
```

**Step 2: Write ClientPipeline.tsx**

```tsx
import { clients, PIPELINE_STAGES } from '../data/dashboard';

const STAGE_LABELS: Record<string, string> = {
  lead: 'Lead', contacted: 'Contacted', discovery: 'Discovery',
  proposal: 'Proposal', sow: 'SOW', active: 'Active', complete: 'Complete',
};

function stagePercent(stage: string) {
  const idx = PIPELINE_STAGES.indexOf(stage as typeof PIPELINE_STAGES[number]);
  return Math.round(((idx + 1) / PIPELINE_STAGES.length) * 100);
}

export function ClientPipeline() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Client Pipeline
      </h2>
      {clients.length === 0 ? (
        <div className="py-4 text-center">
          <p className="text-sm text-slate-500">No clients yet.</p>
          <p className="text-xs text-slate-600 mt-1">Run /outreach to send your first proposal.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {clients.map((client, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-200 font-medium">{client.name}</span>
                <span className="text-slate-400">{STAGE_LABELS[client.stage]}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div
                  className="bg-indigo-500 h-1.5 rounded-full transition-all"
                  style={{ width: `${stagePercent(client.stage)}%` }}
                />
              </div>
              <p className="text-xs text-slate-600 mt-1">Last contact: {client.lastContact}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

**Step 3: Write McpConnections.tsx**

```tsx
import { mcpConnections } from '../data/dashboard';
import { clsx } from 'clsx';

const STATUS_DOT: Record<string, string> = {
  connected: 'bg-green-500',
  configured: 'bg-yellow-500',
  error: 'bg-red-500',
};

export function McpConnections() {
  const connected = mcpConnections.filter(m => m.status === 'connected').length;

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          MCP Connections
        </h2>
        <span className="text-xs text-green-400">{connected} active</span>
      </div>
      <div className="space-y-2">
        {mcpConnections.map((mcp, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={clsx('w-2 h-2 rounded-full flex-shrink-0', STATUS_DOT[mcp.status])} />
            <span className="text-sm text-slate-300 flex-1">{mcp.name}</span>
            <span className="text-xs text-slate-600 text-right hidden sm:block">{mcp.purpose}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Step 4: Verify in browser** — import all 3 into App.tsx and check they render.

**Step 5: Commit**

```bash
git add src/components/
git commit -m "feat: add ActionItems, ClientPipeline, McpConnections components"
```

---

### Task 12: Build ActiveProjects, SkillsLibrary, SystemHealth + wire App.tsx

**Files:**
- Create: `src/components/ActiveProjects.tsx`
- Create: `src/components/SkillsLibrary.tsx`
- Create: `src/components/SystemHealth.tsx`
- Modify: `src/App.tsx` (final layout)

**Step 1: Write ActiveProjects.tsx**

```tsx
import { projects } from '../data/dashboard';

export function ActiveProjects() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Active Projects
      </h2>
      <div className="space-y-3">
        {projects.map((p, i) => (
          <div key={i} className="border border-slate-800 rounded-lg p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-slate-200">{p.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{p.description}</p>
              </div>
              <span className="text-xs text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded-full flex-shrink-0">
                {p.status}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-slate-600">{p.stack}</span>
              <span className="text-slate-700">·</span>
              <span className="text-xs text-slate-400">{p.currentTask}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Step 2: Write SkillsLibrary.tsx**

```tsx
import { skills } from '../data/dashboard';

const PHASE_LABELS: Record<number, string> = {
  0: 'Built-in',
  1: 'Income',
  2: 'System',
  3: 'Delivery',
};

const PHASE_COLORS: Record<number, string> = {
  0: 'text-slate-400 bg-slate-800',
  1: 'text-green-400 bg-green-950',
  2: 'text-yellow-400 bg-yellow-950',
  3: 'text-blue-400 bg-blue-950',
};

export function SkillsLibrary() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Skills Library
      </h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <div
            key={i}
            title={skill.description}
            className="group relative cursor-default"
          >
            <span className={`text-xs font-mono px-2.5 py-1 rounded-lg ${PHASE_COLORS[skill.phase]}`}>
              {skill.name}
            </span>
            <div className="absolute bottom-full left-0 mb-1 hidden group-hover:block z-10 bg-slate-700 text-xs text-slate-200 px-2 py-1 rounded whitespace-nowrap">
              {skill.description}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-4 flex-wrap">
        {[1, 2, 3, 0].map(phase => (
          <div key={phase} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full inline-block ${PHASE_COLORS[phase].split(' ')[0].replace('text-', 'bg-')}`} />
            <span className="text-xs text-slate-500">{PHASE_LABELS[phase]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Step 3: Write SystemHealth.tsx**

```tsx
import { systemNotes, lastUpdated } from '../data/dashboard';

export function SystemHealth() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        System Health
      </h2>
      <div className="space-y-2.5">
        {systemNotes.map((note, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className={note.status === 'ok' ? 'text-green-400' : 'text-red-400'}>
              {note.status === 'ok' ? '✓' : '✗'}
            </span>
            <div>
              <p className="text-sm text-slate-300">{note.label}</p>
              <p className="text-xs text-slate-600">{note.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-700 mt-4 pt-4 border-t border-slate-800">
        Last updated: {lastUpdated} · Tell Claude to update this dashboard
      </p>
    </div>
  );
}
```

**Step 4: Wire App.tsx — final layout**

```tsx
import { Header } from './components/Header';
import { ActionItems } from './components/ActionItems';
import { ClientPipeline } from './components/ClientPipeline';
import { McpConnections } from './components/McpConnections';
import { ActiveProjects } from './components/ActiveProjects';
import { SkillsLibrary } from './components/SkillsLibrary';
import { SystemHealth } from './components/SystemHealth';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Top row: 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <ActionItems />
          <ClientPipeline />
          <McpConnections />
        </div>
        {/* Middle row: full-width projects */}
        <div className="mb-4">
          <ActiveProjects />
        </div>
        {/* Bottom row: 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SkillsLibrary />
          <SystemHealth />
        </div>
      </main>
    </div>
  );
}

export default App;
```

**Step 5: Run build to verify no TypeScript errors**

```powershell
npm run build
```

Expected: build succeeds.

**Step 6: Verify in browser** — open `http://localhost:5173` and confirm the full dashboard renders correctly across all sections.

**Step 7: Commit**

```bash
git add .
git commit -m "feat: complete dashboard — all components wired and building"
```

---

### Task 13: Add CLAUDE.md + netlify.toml + deploy to Netlify

**Files:**
- Create: `CLAUDE.md`
- Create: `netlify.toml`

**Step 1: Write CLAUDE.md**

```markdown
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

## Rules
- Never add live API calls — this is intentionally static
- Tailwind v3 only — do NOT use v4 syntax
- All data lives in src/data/dashboard.ts
```

**Step 2: Write netlify.toml**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Step 3: Push to GitHub**

```powershell
gh repo create AI-OPS-EXPERT-DASHBOARD --public --source . --push
```

If `gh` not installed or not logged in, create the repo manually at github.com/Bizgrowth then:

```bash
git remote add origin https://github.com/Bizgrowth/AI-OPS-EXPERT-DASHBOARD.git
git push -u origin main
```

**Step 4: Connect to Netlify**

1. Go to netlify.com → Add new site → Import from Git
2. Select the `AI-OPS-EXPERT-DASHBOARD` repo
3. Build command: `npm run build` · Publish dir: `dist`
4. Click Deploy
5. Optional: rename site to `aiopsexpert-dashboard.netlify.app`

**Step 5: Verify live URL loads correctly**

---

## PHASE 4 — Delivery Commands

### Task 14: Create /propose, /intake, /sow, /close commands

**Files:**
- Create: `C:\Users\dnlsc\.claude\commands\propose.md`
- Create: `C:\Users\dnlsc\.claude\commands\intake.md`
- Create: `C:\Users\dnlsc\.claude\commands\sow.md`
- Create: `C:\Users\dnlsc\.claude\commands\close.md`

**Step 1: Write propose.md**

```markdown
---
description: Generate a complete consulting proposal for any opportunity
---

You are writing a consulting proposal for Daniel Schley (AI Ops Expert).

Ask for any missing details: client name, their problem, budget if known, timeline.

Then generate a complete proposal with these sections:

**EXECUTIVE SUMMARY** (2 sentences: their problem + Daniel's solution)

**THE OPPORTUNITY** (what's broken or missing in their business)

**PROPOSED SOLUTION** (what Daniel will build/implement)

**DELIVERABLES** (bullet list, specific and measurable)

**TIMELINE** (week-by-week milestones)

**INVESTMENT**
- Option A: [lower price, less scope]
- Option B: [full scope, recommended]
- Payment: 50% upfront, 50% on delivery

**WHY AI OPS EXPERT**
- 20+ years ops leadership, scaled $0 to $265M
- 90-day ROI guarantee
- aiopsexpert.com

**NEXT STEP** (one clear CTA)

Format as a clean document ready to paste into email or PDF.
After generating, ask: "Want me to save this to docs/proposals/ in the client's project folder?"
```

**Step 2: Write intake.md**

```markdown
---
description: Run a discovery call with a prospect — structured agenda + note-taking
---

You are running Daniel's discovery call with a prospect.

Print this agenda at the start:

---
## Discovery Call Agenda — [Prospect Name if known]
Duration: 30-45 minutes

### Opening (5 min)
"Tell me about your business and what brought you to this call."

### The Pain (10 min)
1. What's your biggest operational bottleneck right now?
2. What does that cost you in time or money per month?
3. Have you tried to solve it before? What happened?

### The Vision (5 min)
4. What would your business look like if this was solved?
5. What would you do with the time/money you'd recover?

### The Fit (5 min)
6. How do you currently handle [the problem area]?
7. What tools are you using? (CRM, automation, project mgmt)
8. Who on your team would use what we build?

### The Decision (10 min)
9. What's your timeline — when do you need this running?
10. What budget range are you working with?

### Wrap Up
"Based on what you've shared, I think the right fit is [Assessment / MVP / Retainer].
Let me send you a proposal by [tomorrow/end of week]."

---

After the call, ask: "Ready to capture your notes? Tell me what you learned and I'll summarize it and suggest which offer to propose."
```

**Step 3: Write sow.md**

```markdown
---
description: Generate a Statement of Work once a client says yes
---

You are generating a Statement of Work for Daniel Schley.

Ask for: client name, company, project scope, deliverables, timeline, payment amount.

Generate a formal SOW with:

**STATEMENT OF WORK**
Client: [name + company]
Consultant: Daniel Schley, AI Ops Expert (aiopsexpert.com)
Date: [today]

**PROJECT SCOPE**
[What is included]

**DELIVERABLES**
[Numbered list with acceptance criteria for each]

**NOT INCLUDED**
[What is explicitly out of scope]

**TIMELINE**
[Start date → milestone dates → completion date]

**INVESTMENT**
Total: $[amount]
Payment Schedule: $[50%] due upon signing · $[50%] due upon delivery

**ACCEPTANCE CRITERIA**
[How client approves the work as complete]

**TERMS**
- Revisions: up to 2 rounds included
- Additional work billed at $[rate]/hr
- Either party may terminate with 7 days written notice

Signatures: ___________________ ___________________
            Daniel Schley           [Client Name]
            Date: _______________   Date: _______________

Format as clean document. After generating, ask: "Want me to save this to the client's project folder?"
```

**Step 4: Write close.md**

```markdown
---
description: Run the delivery checklist and prepare client handoff
---

You are closing out a client project for Daniel Schley.

Ask: Which project / client is this for?

Then run through this checklist:

---
## Delivery Checklist — [Client Name]

### ✅ Deliverables
- [ ] All deliverables from SOW are complete
- [ ] Client has tested and confirmed each one works
- [ ] Any bugs or issues from testing are resolved

### ✅ Documentation
- [ ] Loom walkthrough video recorded (how to use what was built)
- [ ] Written SOP created (step-by-step instructions)
- [ ] Credentials / access handed over securely
- [ ] docs/case-study.md written for this project

### ✅ Business
- [ ] Final invoice sent
- [ ] Payment collected
- [ ] Testimonial requested ("Would you be willing to write 2-3 sentences about what we built?")
- [ ] Referral asked ("Do you know anyone else who could benefit from this?")

### ✅ Internal
- [ ] Client moved to 'Complete' stage in pipeline (/pipeline)
- [ ] Case study posted to LinkedIn (/post)
- [ ] Project archived in GitHub

---

After reviewing, ask: "Ready to generate the client handoff document and invoice?"
```

**Step 5: Verify all 4 commands work**

Test each one in Claude Code. Each should output the correct format.

**Step 6: Commit**

```bash
git add "C:/Users/dnlsc/.claude/commands/"
git commit -m "feat: add /propose /intake /sow /close delivery commands"
```

---

## Final Verification Checklist

After all tasks complete, verify:

- [ ] `/standup` — runs morning brief, revenue actions first
- [ ] `/post` — generates all 5 content formats for any project
- [ ] `/outreach` — generates 3 Upwork proposals
- [ ] `/pipeline` — shows pipeline, accepts updates, writes to pipeline.md
- [ ] `/new-project` — scaffolds all 6 SOP files
- [ ] `/audit-project` — checks any folder against SOP
- [ ] `/propose` — generates full proposal
- [ ] `/intake` — runs discovery call agenda
- [ ] `/sow` — generates statement of work
- [ ] `/close` — runs delivery checklist
- [ ] Dashboard — renders all 6 sections correctly at Netlify URL
- [ ] Dashboard config update — editing dashboard.ts + pushing redeploys in <60 sec

---

## Success Metrics — Week 1

| Metric | Target |
|--------|--------|
| LinkedIn posts published | 5 |
| Upwork proposals sent | 5 |
| Prospects in pipeline | 2+ |
| Dashboard live on Netlify | ✓ |
| Commands available globally | 10 |
