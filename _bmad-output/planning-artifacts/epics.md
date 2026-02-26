---
stepsCompleted: [step-01-validate-prerequisites, step-02-design-epics, step-03-create-stories, step-04-final-validation]
status: complete
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/architecture.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
---

# TaskFlow - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for TaskFlow, decomposing the requirements from the PRD, UX Design, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: User can create a new task by typing text and pressing Enter
FR2: User can create a task without interacting with any element other than the text input (input is auto-focused on page load)
FR3: User can focus the task input from anywhere on the page using a keyboard hotkey
FR4: User can mark a task as completed with a single click or tap
FR5: User can mark a task as not completed (toggle back to open) with a single click or tap
FR6: User can visually distinguish completed tasks from open tasks
FR7: User can delete a single task with one action and no confirmation prompt
FR8: User can clear all completed tasks with a single action
FR9: User can view all tasks (open and completed) in a single flat list
FR10: System renders the task list without performance degradation up to at least 50 tasks
FR11: System persists all tasks to localStorage automatically on every state change
FR12: System loads all persisted tasks from localStorage on page load
FR13: System treats empty localStorage identically to first-time visit (no error states, no recovery prompts)
FR14: User can navigate the full task lifecycle using only keyboard (Tab, Enter, Space)
FR15: User can add a task using only keyboard (focus input → type → Enter)
FR16: User can toggle task completion using only keyboard (Tab to task → Enter or Space)
FR17: User can access all interactive elements via visible focus indicators
FR18: System displays tasks in creation order (newest at bottom)

### NonFunctional Requirements

NFR1: Initial page load completes in under 1 second on a standard broadband connection (cold cache)
NFR2: Task creation (input → Enter → visible in list) completes with no perceptible delay (under 100ms)
NFR3: Task state changes (complete, delete) reflect visually with no perceptible delay (under 100ms)
NFR4: Page remains responsive with 50+ tasks rendered in the list
NFR5: Total production bundle size remains under 100KB, with application code contributing minimal overhead beyond React's baseline
NFR6: Lighthouse performance score achieves high 90s without specific optimization effort — as a natural consequence of simplicity
NFR7: No runtime JavaScript errors under normal usage conditions
NFR8: All interactive elements are reachable and operable via keyboard alone (Tab, Enter, Space)
NFR9: All interactive elements display visible focus indicators when focused via keyboard
NFR10: All interactive elements use semantic HTML elements appropriate to their function (not div-with-click-handler patterns)
NFR11: All interactive elements that lack sufficient semantic meaning include appropriate ARIA labels
NFR12: Text and interactive elements meet sufficient color contrast ratios for readability
NFR13: Screen readers can navigate and operate the full task lifecycle based on semantic markup and ARIA labels

### Additional Requirements

**From Architecture:**
- Starter template: `npm create vite@latest taskflow -- --template react-ts` — must be Epic 1 Story 1 per architecture guidance
- Post-scaffold dependencies: Tailwind CSS v4 (`npm install tailwindcss @tailwindcss/vite`) and testing tools (`npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`)
- Task data model: `interface Task { id: string; text: string; completed: boolean; }` defined in `types.ts` as single source of truth
- Storage utility: `storage.ts` exports only `loadTasks(): Task[]` and `saveTasks(tasks: Task[]): void`
- Flat `src/` structure — no components/, hooks/, or utils/ subdirectories
- Co-located test files: `TaskItem.test.tsx` lives next to `TaskItem.tsx`
- `setupTests.ts` at `src/setupTests.ts` with `import '@testing-library/jest-dom'`
- Vitest config inline in `vite.config.ts` using `test` property (not separate `vitest.config.ts`)
- All components use named function declarations — `function TaskItem(props)`, never `React.FC`
- ID generation via `crypto.randomUUID()` — no external uuid library
- State mutations use immutable spread patterns exclusively
- Global `keydown` listener for `/` key hotkey registered via `useEffect` in `App.tsx`
- `useEffect` for localStorage sync in `App.tsx` — write on every task array change, read on mount

**From UX:**
- Input auto-focused on page load; focus retained after task submission
- System font stack (`system-ui, -apple-system, sans-serif`) — zero load time, native feel
- CSS custom properties for all design tokens (5 colors, 6 typography tokens, 5 spacing tokens)
- Completed task treatment: `text-decoration: line-through` + `opacity: 0.5` on task row
- Delete affordance: hidden at rest, revealed on hover (mouse) AND on keyboard focus — same action, two discovery paths
- ClearCompletedAction renders only when completed tasks exist; hidden otherwise
- Touch targets: minimum 44×44px for checkbox and delete button on mobile (achieved via padding)
- Single responsive breakpoint: reduce horizontal margins from 48px to 16px at ~480px
- Content max-width ~600px, centered horizontally with flanking whitespace
- Focus management: after task deletion, focus moves to next task (or input if list empty); after clear completed, focus returns to input; hotkey always returns focus to input
- `<label>` wraps checkbox + task text — clicking text also toggles completion, expanding hit area
- `never outline: none` — focus rings styled with `--color-accent` (#2563eb), never removed
- No animations, no transitions, no loading states — static UI by philosophy
- Placeholder text: `"Add a task..."` — describes action, not the system

### FR Coverage Map

FR1:  Epic 1 — Task creation via Enter key
FR2:  Epic 1 — Auto-focused input on page load
FR3:  Epic 3 — Keyboard hotkey (/) to focus input from anywhere
FR4:  Epic 2 — Mark task as completed (single click/tap)
FR5:  Epic 2 — Toggle task back to open (single click/tap)
FR6:  Epic 2 — Visual distinction of completed vs. open tasks
FR7:  Epic 2 — Delete single task (one action, no confirmation)
FR8:  Epic 2 — Clear all completed tasks (single action)
FR9:  Epic 1 — Single flat list view (open + completed)
FR10: Epic 1 — No performance degradation at 50+ tasks
FR11: Epic 1 — Auto-persist to localStorage on every state change
FR12: Epic 1 — Load persisted tasks from localStorage on page load
FR13: Epic 1 — Empty localStorage = first-visit state (no errors)
FR14: Epic 3 — Full keyboard lifecycle (Tab, Enter, Space)
FR15: Epic 1 — Add task via keyboard (type + Enter)
FR16: Epic 2 — Toggle completion via keyboard (Tab to task + Enter/Space)
FR17: Epic 3 — Visible focus indicators on all interactive elements
FR18: Epic 1 — Tasks displayed in creation order (newest at bottom)

## Epic List

### Epic 1: Foundation & Core Task Capture
Users can open the app and instantly capture tasks that persist between sessions — the complete "capture loop" and the product's core value proposition. At the end of this epic, a user can open TaskFlow, type a task, hit Enter, see it in the list, close the browser, and come back to find it still there.
**FRs covered:** FR1, FR2, FR9, FR10, FR11, FR12, FR13, FR15, FR18

### Epic 2: Task Lifecycle Management
Users can mark tasks complete, delete them, and clear the slate — the full daily workflow. After this epic, Priya can do her morning reset, check off tasks throughout the day, and delete anything she no longer needs. The product becomes genuinely useful for its daily-driver personas.
**FRs covered:** FR4, FR5, FR6, FR7, FR8, FR16

### Epic 3: Keyboard Excellence & Accessibility
Developers can use the entire app without ever touching the mouse, and screen reader users get full access. After this epic, Marcus can manage tasks entirely from the keyboard — hotkey, Tab/Enter/Space navigation, visible focus indicators, and proper ARIA semantics.
**FRs covered:** FR3, FR14, FR17
**NFRs addressed:** NFR8, NFR9, NFR10, NFR11, NFR12, NFR13

---

## Epic 1: Foundation & Core Task Capture

Users can open the app and instantly capture tasks that persist between sessions — the complete "capture loop" and the product's core value proposition.

### Story 1.1: Project Scaffold & Data Foundation

As a developer,
I want the project properly scaffolded with all required tooling,
So that I can build TaskFlow components on a clean, consistent foundation.

**Acceptance Criteria:**

**Given** I have Node.js installed,
**When** I run `npm create vite@latest taskflow -- --template react-ts`,
**Then** a new project is created with React + TypeScript configuration

**Given** the project is created,
**When** I add Tailwind CSS and configure `@tailwindcss/vite` in `vite.config.ts`,
**Then** Tailwind utility classes are available in all components

**Given** the project is set up,
**When** I add Vitest + RTL + jsdom and configure the `test` block inline in `vite.config.ts`,
**Then** `npm test` runs without errors

**Given** testing dependencies are installed,
**When** `src/setupTests.ts` contains `import '@testing-library/jest-dom'` and is referenced in `vite.config.ts`,
**Then** custom matchers like `toBeInTheDocument()` are available in all tests

**Given** all dependencies are installed,
**When** `src/types.ts` defines `interface Task { id: string; text: string; completed: boolean; }`,
**Then** the Task interface is the single source of truth for the application

**Given** `types.ts` exists,
**When** `src/storage.ts` exports `loadTasks(): Task[]` and `saveTasks(tasks: Task[]): void` using `"taskflow-tasks"` as the storage key,
**Then** the storage utility handles localStorage read/write with silent error fallback to `[]`

**Given** all files are in place,
**When** I run `npm run dev`,
**Then** the app starts with no console errors and I can open it in the browser

---

### Story 1.2: Task Capture Interface

As a user,
I want to type a task and press Enter to immediately see it in my list,
So that I can capture thoughts with zero friction.

**Acceptance Criteria:**

**Given** I open TaskFlow,
**When** the page loads,
**Then** the task input field is auto-focused with cursor blinking, ready to type

**Given** the input is focused,
**When** I type task text and press Enter,
**Then** the task appears at the bottom of the list instantly with no animation or delay

**Given** a task is submitted,
**When** the task is added to the list,
**Then** the input field clears and retains focus so I can immediately type another task

**Given** the input field is empty,
**When** I press Enter,
**Then** nothing happens — silent no-op with no error message or validation UI

**Given** I have added multiple tasks,
**When** I view the list,
**Then** tasks appear in creation order with the most recently added at the bottom

**Given** there are no tasks,
**When** I view the app,
**Then** only the focused input is shown — no "no tasks yet" message, no placeholder list items

**Given** the layout renders,
**When** I view the page,
**Then** content is centered with ~600px max-width, `--space-xl` (48px) horizontal margins, and the design tokens from the UX spec are applied (`--color-text`, `--font-size-input`, `--font-size-task`, `--color-bg`, `--color-border`)

---

### Story 1.3: Task Persistence via localStorage

As a user,
I want my tasks to automatically save and reload without any action on my part,
So that I can trust my tasks will be there when I return.

**Acceptance Criteria:**

**Given** I have tasks in the list,
**When** any task state change occurs (add),
**Then** `saveTasks()` is called immediately via `useEffect` — no explicit save action required

**Given** I have saved tasks and refresh the page,
**When** the page reloads,
**Then** all tasks appear instantly with no loading spinner or flash of empty content

**Given** I cleared browser data (localStorage is empty),
**When** I open TaskFlow,
**Then** the app shows the identical empty state as a first-time visit — no error message, no recovery prompt

**Given** `localStorage.getItem("taskflow-tasks")` returns malformed JSON,
**When** the app loads,
**Then** it falls back silently to an empty task list (`console.warn` only, no user-facing error)

**Given** I have 50+ tasks in the list,
**When** I scroll and interact,
**Then** the list remains smooth and responsive with no performance degradation

---

## Epic 2: Task Lifecycle Management

Users can mark tasks complete, delete them, and clear the slate — the full daily workflow.

### Story 2.1: Task Completion Toggle

As a user,
I want to mark tasks as complete and toggle them back to open,
So that I can track what I've done and what still needs doing.

**Acceptance Criteria:**

**Given** an open task is displayed,
**When** I click the checkbox,
**Then** the task is immediately marked as completed — strikethrough text + 0.5 opacity applied to the entire row

**Given** a completed task is displayed,
**When** I click the checkbox,
**Then** the task is toggled back to open — strikethrough and opacity removed instantly

**Given** a task item has keyboard focus,
**When** I press Enter or Space,
**Then** the completion state is toggled

**Given** I complete a task,
**When** I view the list,
**Then** the completed task remains in its original position — not hidden, not reordered

**Given** I complete tasks and refresh the page,
**When** the page reloads,
**Then** the completed state of all tasks is restored from localStorage

**Given** a `<label>` wraps both the checkbox and task text,
**When** I click anywhere on the task text,
**Then** the completion state also toggles (expanding the hit area naturally)

---

### Story 2.2: Task Deletion

As a user,
I want to delete individual tasks with a single action,
So that I can remove tasks I no longer need without friction.

**Acceptance Criteria:**

**Given** I hover over a task row (mouse),
**When** the hover state is active,
**Then** a delete affordance (✕ button) becomes visible — hidden at rest

**Given** a task row has keyboard focus,
**When** the row is focused,
**Then** the delete affordance is also visible (same reveal, two discovery paths)

**Given** the delete affordance is visible,
**When** I click it,
**Then** the task is immediately removed from the list with no confirmation dialog

**Given** a task is deleted,
**When** I view the remaining list,
**Then** all other tasks remain unchanged and in their original order

**Given** the list has only one task and I delete it,
**When** the deletion occurs,
**Then** the list is empty and the app shows the same state as first visit

**Given** a task is deleted,
**When** the deletion occurs,
**Then** the updated task list is automatically saved to localStorage

---

### Story 2.3: Clear All Completed

As a user,
I want to remove all completed tasks with a single action,
So that I can reset my list for a fresh start each morning.

**Acceptance Criteria:**

**Given** completed tasks exist in the list,
**When** I view the app,
**Then** a "Clear completed" action is visible — styled as muted text, right-aligned below the task list

**Given** no completed tasks exist,
**When** I view the app,
**Then** the "Clear completed" action is not rendered at all

**Given** completed tasks are present,
**When** I click "Clear completed",
**Then** all completed tasks are immediately removed from the list — no confirmation dialog

**Given** I clear completed tasks and open tasks remain,
**When** the action completes,
**Then** all open tasks are unchanged and remain in their original order

**Given** I clear all completed tasks and no open tasks remain,
**When** the action completes,
**Then** the app shows the empty state — focused input, empty list

**Given** I clear completed tasks,
**When** the action completes,
**Then** the updated task list is automatically saved to localStorage

---

## Epic 3: Keyboard Excellence & Accessibility

Developers can use the entire app without ever touching the mouse, and screen reader users get full access.

### Story 3.1: Keyboard Navigation & Hotkey

As a developer who never uses the mouse,
I want to navigate the entire app via keyboard and use a hotkey to focus the input,
So that I can manage my tasks without interrupting my coding workflow.

**Acceptance Criteria:**

**Given** I am anywhere on the page,
**When** I press the `/` key,
**Then** the task input field is focused — unless the input already has focus or I'm typing in another input field

**Given** I have tasks in the list,
**When** I press Tab from the input field,
**Then** focus moves to the first task row with a visible focus ring (`--color-accent` blue)

**Given** a task row is focused,
**When** I press Tab,
**Then** focus moves to the next task row (or to "Clear completed" if visible and on the last task)

**Given** a task row is focused,
**When** I press Enter or Space,
**Then** the task's completion state is toggled

**Given** a task row has focus and I activate the delete affordance,
**When** the task is deleted,
**Then** focus moves to the next task in the list — or to the input field if no tasks remain

**Given** I press `/` after clearing all tasks,
**When** the hotkey fires,
**Then** focus returns to the input field from anywhere on the page

**Given** I perform the full task lifecycle (add, complete, delete) using only keyboard,
**When** I complete each action,
**Then** no mouse interaction is required at any point

---

### Story 3.2: Accessibility Semantics & Polish

As a user who relies on assistive technology or uses a touch device,
I want the app to work correctly with screen readers and on mobile,
So that TaskFlow is accessible to everyone.

**Acceptance Criteria:**

**Given** I use a screen reader and navigate to the task input,
**When** focus lands on the input,
**Then** the screen reader announces "Add a task" (from `aria-label` on the `<input>`)

**Given** I use a screen reader and navigate the task list,
**When** I enter the list,
**Then** the screen reader announces the number of items and each item's text and completion state

**Given** I use a screen reader and focus the delete button,
**When** focus lands on it,
**Then** the screen reader announces "Delete task: [task text]" (from `aria-label="Delete task: {task.text}"`)

**Given** I use a screen reader and toggle task completion,
**When** the checkbox state changes,
**Then** the screen reader announces the new checked/unchecked state

**Given** I use a touch device,
**When** I interact with the checkbox or delete button,
**Then** the touch target is at least 44×44px (achieved via padding, not visual enlargement)

**Given** I view the app on a screen narrower than 480px,
**When** the page renders,
**Then** horizontal margins reduce from `--space-xl` (48px) to `--space-md` (16px) and the layout remains fully usable

**Given** I run a Lighthouse or axe accessibility audit,
**When** the audit completes,
**Then** no critical or serious accessibility violations are reported

**Given** a completed task uses strikethrough + opacity for its visual state,
**When** viewed with a color-blind profile,
**Then** the completed state is clearly distinguishable — not reliant on color alone
