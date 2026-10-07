# Feature Specification: VS Code Deep Links on Project Cards

**Feature Branch**: `001-vscode-deep-links`

**Created**: 2026-07-30

**Status**: Draft

**Input**: User description: "Make each project card on the dashboard clickable so clicking it opens that project's folder directly in VS Code, via a vscode://file/ deep link, in the same tab."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Open a project directly in VS Code (Priority: P1)

Daniel is looking at his command center dashboard and wants to start working on a project. Right now the project cards are static — he has to switch over and navigate to the folder in VS Code himself. He wants to click a card and land straight in that project's folder in his editor.

**Why this priority**: This is the entire feature. There is no P2 or P3 — it's a single, self-contained interaction across all project cards.

**Independent Test**: Click any project card on the dashboard; VS Code opens (or comes to focus) with that project's folder loaded as the workspace.

**Acceptance Scenarios**:

1. **Given** the dashboard is loaded with project cards, **When** Daniel clicks a project card, **Then** VS Code opens with that project's folder as the workspace root.
2. **Given** VS Code is already open, **When** Daniel clicks a project card, **Then** VS Code is focused and opens the project's folder without launching a duplicate window.

---

### Edge Cases

- What happens when VS Code is not installed on the machine? — The browser shows its own "no application registered for this link" prompt; this is standard OS/browser behavior for protocol links and is out of scope to handle in-app.
- What happens if a project's folder path contains a space? — The link must still resolve correctly (several existing project folders have spaces, e.g. "Develop Build Template Job").

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Each project entry in the dashboard's data source MUST include a VS Code deep-link URL pointing at that project's local folder path.
- **FR-002**: Each project card MUST be wrapped in a link that navigates to that project's VS Code deep-link URL when clicked.
- **FR-003**: Clicking a project card MUST open the link in the same browser tab, not a new tab (decision already recorded in `SESSION-HANDOFF-2026-06-12.md`).
- **FR-004**: This feature MUST NOT introduce any runtime network call — the dashboard remains fully static (Constitution Principle I).

### Key Entities

- **Project** (existing entity in `src/data/dashboard.ts`): gains one new field, `vscodeUrl`, holding the `vscode://file/...` deep link for that project's folder.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Every project card currently listed on the dashboard is clickable and opens VS Code to the correct folder — zero cards left unlinked.
- **SC-002**: Clicking a card takes Daniel from "looking at the dashboard" to "editing that project's code" in one click, with no intermediate navigation step.
- **SC-003**: The change ships with `npm run build` passing and no visual regression to the existing card layout.

## Assumptions

- VS Code is installed on Daniel's machine and registered as the handler for the `vscode://` protocol (already implied by the decision recorded in `SESSION-HANDOFF-2026-06-12.md`).
- The set of projects and their folder paths already exists in `src/data/dashboard.ts`; this feature adds a field to each entry, it does not change how projects get added.
- No authentication or access control is needed — this is a personal, local-only convenience link.
