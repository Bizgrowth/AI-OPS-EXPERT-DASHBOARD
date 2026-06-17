// ============================================================
// DASHBOARD CONFIG — Edit this file to update the dashboard
// Tell Claude what changed and it will update the right section
// ============================================================

export const lastUpdated = '2026-06-12';

export const owner = {
  name: 'Daniel Schley',
  title: 'AI Ops Expert',
  location: 'Jacksonville Beach, FL',
  website: 'aiopsexpert.com',
};

// ---- ACTION ITEMS ----
export const actionItems = [
  { id: 1, text: 'Send 3 Upwork proposals (run /outreach)', done: false, priority: 'high' },
  { id: 2, text: 'Post to LinkedIn (run /post)', done: false, priority: 'high' },
  { id: 3, text: 'Complete AI OPS Agents Milestone 2 Task 4', done: false, priority: 'medium' },
];

// ---- CLIENT PIPELINE ----
// Stages: lead | contacted | discovery | proposal | sow | active | complete
export const clients: { name: string; company: string; stage: string; source: string; lastContact: string }[] = [
  // Add first client here after first Upwork proposal goes out
];

export const PIPELINE_STAGES = ['lead', 'contacted', 'discovery', 'proposal', 'sow', 'active', 'complete'] as const;

// ---- MCP CONNECTIONS ----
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
export const projects = [
  {
    name: 'AI OPS Expert Agents',
    path: 'D:\\Claude-Code\\Development\\AI_OPS_EXPERT_AGENTS',
    vscodeUrl: 'vscode://file/D:\\Claude-Code\\Development\\AI_OPS_EXPERT_AGENTS',
    description: 'Main consulting platform build',
    stack: 'FastAPI · Claude SDK · React',
    milestone: 'Milestone 2 — Layer 1 Skills',
    currentTask: 'Task 4: /standup skill',
    status: 'active',
  },
  {
    name: 'AI OPS Expert Dashboard',
    path: 'D:\\Claude-Code\\Development\\AI-OPS-EXPERT-DASHBOARD',
    vscodeUrl: 'vscode://file/D:\\Claude-Code\\Development\\AI-OPS-EXPERT-DASHBOARD',
    description: 'Command center dashboard — React static app',
    stack: 'React 18 · Vite · TypeScript · Tailwind v3',
    milestone: 'Phase 3 — Dashboard Build',
    currentTask: 'Task 12: Wire final layout',
    status: 'active',
  },
  {
    name: 'Client Engagement App',
    path: 'D:\\Claude-Code\\Development\\Client Engagement App',
    vscodeUrl: 'vscode://file/D:\\Claude-Code\\Development\\Client%20Engagement%20App',
    description: 'Internal ops tool — proposals, SOPs, Notion sync',
    stack: 'React 19 · TypeScript · Anthropic SDK',
    milestone: 'Active',
    currentTask: 'Feature complete',
    status: 'active',
  },
  {
    name: 'GHL-Agent',
    path: 'D:\\Claude-Code\\Development\\GHL-Agent',
    vscodeUrl: 'vscode://file/D:\\Claude-Code\\Development\\GHL-Agent',
    description: 'GoHighLevel setup agent for clients',
    stack: 'Python · Claude SDK · GHL API',
    milestone: 'Active',
    currentTask: 'Client onboarding tool',
    status: 'active',
  },
  {
    name: 'Nootens Presentation',
    path: 'D:\\Claude-Code\\Development\\Nootens Presentation',
    vscodeUrl: 'vscode://file/D:\\Claude-Code\\Development\\Nootens%20Presentation',
    description: 'Client app — Nootens Team',
    stack: 'React · Supabase · ElevenLabs',
    milestone: 'Active',
    currentTask: 'Client delivery',
    status: 'active',
  },
  {
    name: 'Upwork Scraper',
    path: 'D:\\Claude-Code\\Development\\Upwork_Scraper',
    vscodeUrl: 'vscode://file/D:\\Claude-Code\\Development\\Upwork_Scraper',
    description: 'Daily job scraper + Claude scoring',
    stack: 'Python · Streamlit · Claude API',
    milestone: 'Active',
    currentTask: 'Runs daily at 8AM',
    status: 'active',
  },
];

// ---- SKILLS LIBRARY ----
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

// ---- SYSTEM HEALTH ----
export const systemNotes = [
  { label: 'Global CLAUDE.md', status: 'ok', detail: 'C:\\Users\\dnlsc\\.claude\\CLAUDE.md' },
  { label: 'Project CLAUDE.md files', status: 'ok', detail: '6 of 6 active projects' },
  { label: 'Global Commands', status: 'ok', detail: 'C:\\Users\\dnlsc\\.claude\\commands\\ (6 commands)' },
  { label: 'Pipeline Tracker', status: 'ok', detail: 'C:\\Users\\dnlsc\\.claude\\pipeline.md' },
  { label: 'Dashboard', status: 'ok', detail: 'https://claudecodedashboard.netlify.app' },
];
