---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
lastStep: 8
status: complete
completedAt: '2026-02-26'
inputDocuments:
  - product-brief-bmad-intro-workshop-2026-02-26.md
  - prd.md
  - ux-design-specification.md
workflowType: 'architecture'
project_name: 'bmad-intro-workshop'
user_name: 'Workshop'
date: '2026-02-26'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
18 functional requirements across 5 categories: Task Capture (FR1-3), Task State Management (FR4-7), Task List Management (FR8-10, FR18), Data Persistence (FR11-13), and Keyboard Navigation (FR14-17). All requirements describe a single-view, single-user task list with localStorage persistence. No requirement involves network communication, authentication, or multi-user coordination.

**Non-Functional Requirements:**
13 NFRs across Performance (NFR1-7) and Accessibility (NFR8-13). Performance targets (<1s load, <100ms interactions, <100KB bundle, zero runtime errors, high-90s Lighthouse) are achievable as natural consequences of the app's simplicity rather than optimization targets. Accessibility requirements mandate keyboard-only operation, semantic HTML, ARIA labels, sufficient contrast, and screen reader support — these are core features, not compliance add-ons.

**UX Architecture Implications:**
4 components total (TaskInput, TaskItem, TaskList, ClearCompletedAction). All built on semantic HTML foundations. No animations, no transitions, no loading states. Single design serves all contexts (first visit, active use, data loss). Focus management is a first-class concern with defined behavior for every interaction context.

**Scale & Complexity:**

- Primary domain: Frontend web (Single Page Application)
- Complexity level: Low
- Estimated architectural components: 4 UI components + 1 persistence utility

### Technical Constraints & Dependencies

- **Framework:** React (hard constraint from PRD)
- **Persistence:** localStorage only — no backend, no API, no network requests post-load
- **Bundle size:** <100KB total production bundle (React ~40KB min+gzip, ~60KB budget for app + tooling)
- **Browser support:** Latest 2 versions of Chrome, Firefox, Safari, Edge. No polyfills, no legacy transpilation.
- **No routing:** Single view, no URL navigation
- **No state management library:** React built-in state only
- **No CSS framework:** Plain CSS with custom properties
- **No build complexity:** Codebase should be understandable without a build step

### Cross-Cutting Concerns Identified

- **Accessibility:** Keyboard navigation, focus management, semantic HTML, and ARIA labels span all components
- **Performance discipline:** Bundle budget requires restraint in dependency choices and build tooling
- **Data persistence pattern:** localStorage sync on every state change affects state management approach across all task operations
- **Constraint enforcement:** The primary architectural risk is accidental complexity — every decision must be evaluated against "does this add unnecessary abstraction?" The architecture document's main job is keeping AI agents from over-engineering this project.

## Starter Template & Tooling

### Primary Technology Domain

Frontend web SPA — React + TypeScript + Vite

### Starter Options Considered

| Option | Verdict | Rationale |
|---|---|---|
| `create vite` with `react-ts` template | **Selected** | Minimal, official, includes exactly what's needed — nothing more |
| T3 App / create-next-app | Rejected | Includes routing, backend, ORM — all permanently excluded by PRD |
| Community Vite templates | Rejected | Add opinions and dependencies that conflict with constraint philosophy |
| Manual setup (no template) | Rejected | Unnecessary friction for no architectural benefit |

### Selected Starter: Vite `react-ts` template

**Rationale:** The lightest official path to a React + TypeScript SPA. Produces a clean project with sensible defaults and zero unwanted dependencies. Aligns with the "boring technology" principle — well-documented, widely used, no surprises.

**Initialization Command:**

```bash
npm create vite@latest taskflow -- --template react-ts
```

**Post-scaffold additions:**

```bash
# Tailwind CSS (v4 Vite plugin)
npm install tailwindcss @tailwindcss/vite

# Testing
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### Architectural Decisions Provided by Starter

**Language & Runtime:**
TypeScript with strict mode enabled. Target ES2020, JSX transform via `react-jsx` (no manual React imports needed).

**Styling Solution:**
Tailwind CSS v4 via `@tailwindcss/vite` plugin. No PostCSS config needed — Tailwind's Vite plugin handles everything. UX spec design tokens (colors, spacing, typography) will be defined as Tailwind theme extensions or CSS custom properties. Tree-shaking ensures only used utilities ship. This is a conscious override of the PRD's "no CSS framework" statement — Tailwind's utility model and aggressive tree-shaking make it a net simplicity gain for this project.

**Build Tooling:**
Vite 7.x — Rollup for production builds, native ESM for dev server. Sub-second dev startup, instant HMR. Production output is minified, tree-shaken, code-split automatically.

**Testing Framework:**
Vitest for unit tests (shares Vite's config and transform pipeline). React Testing Library for component tests. jsdom as the test environment. No E2E framework — proportional to the app's complexity.

**Code Organization:**
Vite's default flat `src/` structure. For 4 components and 1 utility, no deeper organization is needed.

**Development Experience:**
Hot Module Replacement via Vite dev server. TypeScript type checking via `tsc`. ESLint for linting (included in template).

**Note:** Project initialization using this command should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
All critical decisions are resolved. The combination of PRD constraints + starter template + the decisions below covers everything needed to begin implementation.

**Deferred Decisions (Post-MVP):**
- Deployment/hosting strategy — intentionally deferred, not needed for MVP
- PWA support — the only post-MVP consideration per PRD

### Decisions Already Established

These decisions were made by the PRD constraints and starter template selection. They are documented here to prevent AI agents from re-deciding or second-guessing them.

| Decision | Choice | Source |
|---|---|---|
| Framework | React + TypeScript | PRD hard constraint + Step 3 |
| Build tooling | Vite 7.x | Step 3 |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` | Step 3 (overrides PRD "no CSS framework" — justified by tree-shaking and utility model) |
| State management | React built-in state (useState) | PRD constraint |
| Routing | None | PRD constraint — single view |
| Database | None — localStorage only | PRD constraint |
| Authentication | None | PRD constraint |
| Backend/API | None | PRD constraint |
| Testing | Vitest + React Testing Library + jsdom | Step 3 |

### Frontend Architecture

**Component Architecture:**
Single `App` component owns all state and passes props to 4 child components (TaskInput, TaskItem, TaskList, ClearCompletedAction). One level of prop drilling. No context, no state library, no custom hooks for state management. The component tree is flat by design — 4 components do not need architectural patterns designed for 40.

**localStorage Sync Pattern:**
`useEffect` that writes the task array to localStorage whenever it changes. Persistence is a side effect, not coupled to individual operations. On mount, read from localStorage to initialize state (with fallback to empty array if missing or malformed). One effect, one read, done.

**Task Data Model:**

```typescript
interface Task {
  id: string;         // crypto.randomUUID() — browser-native, zero dependencies
  text: string;       // User-entered task text, any non-empty string
  completed: boolean; // Toggle state, default false
}
```

Storage key: `"taskflow-tasks"`. Stored as `JSON.stringify(tasks)`, parsed with `JSON.parse()` on load. No schema versioning — the model is too simple to migrate.

**Keyboard Hotkey:**
Global `keydown` listener for `/` key to focus the task input (matches GitHub, Slack, YouTube convention). Guarded to no-op when the input already has focus or when the user is typing in another input. Single `useEffect` in `App` to register/cleanup the listener.

### Decision Impact Analysis

**Implementation Sequence:**
1. Scaffold project (Vite `react-ts` template)
2. Add Tailwind CSS + Vitest + RTL dependencies
3. Implement Task data model and localStorage utility
4. Build components top-down: App → TaskInput → TaskList → TaskItem → ClearCompletedAction
5. Add keyboard navigation and hotkey
6. Verify accessibility and performance targets

**Cross-Component Dependencies:**
- All components depend on the Task interface and App's state
- TaskItem depends on completion toggle and delete callbacks from App
- ClearCompletedAction depends on filtered completed tasks count from App
- localStorage sync depends on the task array in App state
- No circular dependencies possible — the dependency graph is a simple tree

## Implementation Patterns & Consistency Rules

### Critical Conflict Points Identified

8 areas where AI agents could make different choices without explicit guidance. All are resolved below.

### Naming Patterns

**File Naming:**
- Components: PascalCase — `TaskItem.tsx`, `TaskList.tsx`, `TaskInput.tsx`, `ClearCompletedAction.tsx`
- Utilities: camelCase — `storage.ts`, `types.ts`
- Test files: same name + `.test.tsx` suffix, co-located — `TaskItem.test.tsx` sits next to `TaskItem.tsx`

**Component Declaration Style:**
Named function declarations — not `React.FC`. Modern idiomatic React.
```typescript
// ✅ Correct
function TaskItem(props: TaskItemProps) { ... }

// ❌ Avoid
const TaskItem: React.FC<TaskItemProps> = (props) => { ... }
```

**Props Interface Naming:**
Named `[ComponentName]Props`, defined in the same file, immediately above the component.
```typescript
interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) { ... }
```

**Callback Prop Naming:**
`on` prefix + verb — `onAdd`, `onToggle`, `onDelete`, `onClearCompleted`. Applied consistently across all components.

### Structure Patterns

**Project Organization:**
```
src/
  App.tsx              # Root component, owns all state
  main.tsx             # Entry point only — renders App
  types.ts             # Task interface and any shared types
  storage.ts           # localStorage read/write utility
  TaskInput.tsx        # + TaskInput.test.tsx
  TaskList.tsx         # + TaskList.test.tsx
  TaskItem.tsx         # + TaskItem.test.tsx
  ClearCompletedAction.tsx  # + ClearCompletedAction.test.tsx
  index.css            # Tailwind import + any global styles
```

No `components/` subfolder — 4 components do not need a directory. No `hooks/`, `utils/`, or `context/` folders — nothing in this project justifies them.

**Test Co-location:**
Tests live next to the file they test. No `__tests__` directory.

### Format Patterns

**Task Data Model (canonical):**
```typescript
interface Task {
  id: string;
  text: string;
  completed: boolean;
}
```
This is the single source of truth. Defined in `types.ts`, imported by all files that need it.

**localStorage Format:**
```typescript
// Key
const STORAGE_KEY = "taskflow-tasks";

// Write
localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

// Read
try {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? (JSON.parse(stored) as Task[]) : [];
} catch (e) {
  console.warn("Failed to load tasks from localStorage", e);
  return [];
}
```

### State Management Patterns

**Immutable State Updates:**
Spread syntax for all state mutations — never mutate the array directly.
```typescript
// Add
setTasks([...tasks, newTask]);

// Toggle
setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

// Delete
setTasks(tasks.filter(t => t.id !== id));

// Clear completed
setTasks(tasks.filter(t => !t.completed));
```

**ID Generation:**
```typescript
id: crypto.randomUUID()
```
Browser-native, zero dependencies, no helper function needed.

### Process Patterns

**Error Handling:**
localStorage parse errors: catch silently, warn to console, return empty array. No user-facing error states — per PRD Journey 5 design.

No other error states exist in this application. Empty submissions are ignored silently (no error message, no validation UI).

**Loading States:**
None. All operations are synchronous. localStorage reads on mount are instantaneous. No loading spinners, no skeleton screens, no async state.

### Enforcement Guidelines

**All AI agents MUST:**
- Use the `Task` interface from `types.ts` — never redefine it locally
- Use `STORAGE_KEY` constant — never hardcode `"taskflow-tasks"` inline
- Use named function declarations, not arrow function components
- Co-locate tests with components — no `__tests__` directory
- Use `on` prefix for all callback props
- Never add a dependency without clear justification against the bundle budget
- Never add a component, hook, or utility that serves only one use — inline it instead

**Anti-Patterns:**
```typescript
// ❌ Redefining the Task type locally
interface MyTask { id: string; name: string; done: boolean; }

// ❌ Arrow function component
const TaskItem: React.FC = () => { ... }

// ❌ Creating a useLocalStorage hook (over-abstraction for one use case)
function useLocalStorage<T>(key: string) { ... }

// ❌ Adding a uuid library
import { v4 as uuidv4 } from 'uuid'; // crypto.randomUUID() is native

// ❌ Separating tests into a __tests__ folder
src/__tests__/TaskItem.test.tsx
```

## Project Structure & Boundaries

### Complete Project Directory Structure

```
taskflow/
├── index.html                    # Vite entry HTML — single page
├── package.json
├── vite.config.ts                # Vite + Tailwind plugin config
├── tsconfig.json                 # Root TypeScript config
├── tsconfig.app.json             # App source TS config (strict mode)
├── tsconfig.node.json            # Vite config TS config
├── .gitignore
├── public/
│   └── favicon.svg               # Minimal favicon for pinned tab identity
└── src/
    ├── main.tsx                  # Entry point — renders <App /> only
    ├── index.css                 # @import "tailwindcss" + any global resets
    ├── types.ts                  # Task interface — single source of truth
    ├── storage.ts                # localStorage read/write utility
    ├── App.tsx                   # Root component — owns all state
    ├── App.test.tsx              # Integration tests for App state logic
    ├── TaskInput.tsx             # FR1, FR2, FR3 — task capture input
    ├── TaskInput.test.tsx
    ├── TaskList.tsx              # FR9, FR10, FR18 — task list container
    ├── TaskList.test.tsx
    ├── TaskItem.tsx              # FR4, FR5, FR6, FR7 — single task row
    ├── TaskItem.test.tsx
    ├── ClearCompletedAction.tsx  # FR8 — clear all completed button
    └── ClearCompletedAction.test.tsx
```

### Requirements to Structure Mapping

| Requirement | Location |
|---|---|
| FR1-3: Task capture (input + Enter, auto-focus, hotkey) | `TaskInput.tsx`, hotkey listener in `App.tsx` |
| FR4-7: Task state (complete toggle, visual distinction, delete) | `TaskItem.tsx` |
| FR8: Clear all completed | `ClearCompletedAction.tsx` |
| FR9, FR10, FR18: Task list view, 50+ tasks, creation order | `TaskList.tsx` |
| FR11-13: localStorage persistence (read, write, empty state) | `storage.ts`, `useEffect` in `App.tsx` |
| FR14-17: Keyboard navigation (Tab/Enter/Space, focus indicators) | `TaskItem.tsx`, `TaskInput.tsx`, `App.tsx` |
| Task data model | `types.ts` |
| All state (task array) | `App.tsx` — single owner |

### Component Boundaries

```
App.tsx
├── owns: Task[] state
├── owns: localStorage sync (useEffect)
├── owns: / hotkey listener (useEffect)
├── passes to TaskInput: onAdd(text: string)
├── passes to TaskList: tasks, onToggle, onDelete
│   └── TaskList passes to TaskItem: task, onToggle, onDelete
└── passes to ClearCompletedAction: onClearCompleted (conditional render)
```

Data flows in one direction: App state → props → components → callbacks → App state. No component manages its own persistent state. No component communicates with another directly.

### Data Flow

```
User types + Enter
  → TaskInput calls onAdd(text)
    → App creates Task { id: crypto.randomUUID(), text, completed: false }
      → App setTasks([...tasks, newTask])
        → useEffect fires → localStorage.setItem(...)
          → React re-renders TaskList with updated tasks

Page load
  → storage.ts reads localStorage
    → App initializes state with stored tasks (or [] on failure)
      → TaskList renders from initial state
```

### Configuration Boundaries

**`vite.config.ts`** — build tooling only. Tailwind plugin registration. No app logic.

**`tsconfig.app.json`** — strict TypeScript. `target: ES2020`. `jsx: react-jsx`. No `React` import needed in component files.

**`index.css`** — `@import "tailwindcss"` as first line. Any global resets below. No component styles here.

**`types.ts`** — exports `Task` interface only. No utility functions in this file.

**`storage.ts`** — exports two functions: `loadTasks(): Task[]` and `saveTasks(tasks: Task[]): void`. No other exports. No React imports.

## Architecture Validation

### Coherence Validation

**Decision Compatibility:** All technology choices are compatible. React + Vite 7 + TypeScript + Tailwind v4 (`@tailwindcss/vite`) + Vitest + RTL form a coherent, conflict-free stack. Vitest shares Vite's config and transform pipeline — no duplication.

**Pattern Consistency:** All naming, structural, and process patterns align with the technology choices and each other. No contradictions.

**Structure Alignment:** The flat `src/` structure directly expresses the architectural constraint. Every file has a purpose mapped to a functional requirement.

### Requirements Coverage

**Functional (18/18):** All FR categories covered — Task Capture (FR1-3), State Management (FR4-7), List Management (FR8-10, FR18), Persistence (FR11-13), Keyboard Navigation (FR14-17).

**Non-Functional (13/13):** All NFRs addressed architecturally — performance through simplicity (NFR1-7), accessibility through semantic HTML + ARIA mandates (NFR8-13).

### Gap Analysis

No critical or important gaps identified. One minor addition to patterns:

**Vitest configuration location:** Vitest config lives inline in `vite.config.ts` using the `test` property — not in a separate `vitest.config.ts` file.

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
})
```

Add `src/setupTests.ts` to the project structure:
```typescript
import '@testing-library/jest-dom'
```

### Architecture Completeness Checklist

- [x] Project context and constraints documented
- [x] Scale and complexity assessed
- [x] Technology stack specified with versions
- [x] All 18 FRs mapped to architectural components
- [x] All 13 NFRs addressed
- [x] Component architecture defined (flat, App-owned state)
- [x] Data model specified (`Task` interface)
- [x] Persistence pattern defined (useEffect + storage.ts)
- [x] Keyboard hotkey specified (`/` key)
- [x] Naming conventions established
- [x] File structure complete and specific
- [x] Test strategy defined and proportional
- [x] Anti-patterns documented
- [x] Enforcement guidelines clear

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High

**Key Strengths:**
- Every decision traces back to a PRD constraint or user requirement — no speculative architecture
- Anti-patterns are as explicit as patterns — agents know what NOT to build
- The guiding principle is embedded throughout: keep AI agents from over-engineering

**First Implementation Step:**
```bash
npm create vite@latest taskflow -- --template react-ts
```
