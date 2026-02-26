# Story 1.1: Project Scaffold & Data Foundation

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a developer,
I want the project properly scaffolded with all required tooling,
so that I can build TaskFlow components on a clean, consistent foundation.

## Acceptance Criteria

1. **Given** I have Node.js installed,
   **When** I run `npm create vite@latest taskflow -- --template react-ts`,
   **Then** a new project is created with React + TypeScript configuration

2. **Given** the project is created,
   **When** I add Tailwind CSS and configure `@tailwindcss/vite` in `vite.config.ts`,
   **Then** Tailwind utility classes are available in all components

3. **Given** the project is set up,
   **When** I add Vitest + RTL + jsdom and configure the `test` block inline in `vite.config.ts`,
   **Then** `npm test` runs without errors

4. **Given** testing dependencies are installed,
   **When** `src/setupTests.ts` contains `import '@testing-library/jest-dom'` and is referenced in `vite.config.ts`,
   **Then** custom matchers like `toBeInTheDocument()` are available in all tests

5. **Given** all dependencies are installed,
   **When** `src/types.ts` defines `interface Task { id: string; text: string; completed: boolean; }`,
   **Then** the Task interface is the single source of truth for the application

6. **Given** `types.ts` exists,
   **When** `src/storage.ts` exports `loadTasks(): Task[]` and `saveTasks(tasks: Task[]): void` using `"taskflow-tasks"` as the storage key,
   **Then** the storage utility handles localStorage read/write with silent error fallback to `[]`

7. **Given** all files are in place,
   **When** I run `npm run dev`,
   **Then** the app starts with no console errors and I can open it in the browser

## Tasks / Subtasks

- [x] Task 1: Initialize project with Vite (AC: #1)
  - [x] Run `npm create vite@latest taskflow -- --template react-ts`
  - [x] `cd taskflow` and verify project structure
  - [x] Run `npm install` to install baseline dependencies

- [x] Task 2: Install and configure Tailwind CSS v4 (AC: #2)
  - [x] Run `npm install tailwindcss @tailwindcss/vite`
  - [x] Add `tailwindcss()` plugin to `vite.config.ts` plugins array
  - [x] Add `@import "tailwindcss"` as first line of `src/index.css`

- [x] Task 3: Install and configure testing toolchain (AC: #3, #4)
  - [x] Run `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`
  - [x] Add inline `test` block to `vite.config.ts` (environment: jsdom, setupFiles: ['./src/setupTests.ts'])
  - [x] Create `src/setupTests.ts` with `import '@testing-library/jest-dom'`
  - [x] Add `"test": "vitest"` script to `package.json`
  - [x] Verify `npm test` runs without errors (may need a placeholder test)

- [x] Task 4: Create Task data model (AC: #5)
  - [x] Create `src/types.ts` with the canonical `Task` interface
  - [x] Ensure it is the only location where `Task` is defined

- [x] Task 5: Create localStorage storage utility (AC: #6)
  - [x] Create `src/storage.ts` exporting only `loadTasks()` and `saveTasks()`
  - [x] Implement `loadTasks()` with try/catch, silent fallback to `[]` on parse error, `console.warn` only
  - [x] Use `"taskflow-tasks"` as the storage key via a `const STORAGE_KEY` constant
  - [x] Write `storage.test.ts` co-located tests covering: happy path read, happy path write, malformed JSON fallback, empty localStorage fallback

- [x] Task 6: Clean up scaffold and verify dev server (AC: #7)
  - [x] Remove Vite's default `App.tsx` content, replace with minimal `<div>TaskFlow</div>` placeholder
  - [x] Remove `App.css` and `assets/react.svg` if not needed
  - [x] Run `npm run dev` and confirm no console errors
  - [x] Run `npm run build` to confirm production build succeeds

## Dev Notes

### Critical Architecture Rules (MUST FOLLOW — No Exceptions)

- **Task interface is the single source of truth** — defined ONLY in `src/types.ts`, imported everywhere. Never redefine it locally.
- **No `components/`, `hooks/`, `utils/` subdirectories** — flat `src/` structure throughout the entire project
- **Named function declarations** — `function ComponentName(props)`, NEVER `const Component: React.FC = ...`
- **Tests co-located** — `storage.test.ts` lives at `src/storage.test.ts` next to `src/storage.ts`. No `__tests__` directory.
- **Vitest config is INLINE in `vite.config.ts`** — NOT in a separate `vitest.config.ts`
- **No uuid library** — use `crypto.randomUUID()` for ID generation (built into browsers, zero dependencies)
- **Tailwind is override of PRD "no CSS framework" constraint** — justified by tree-shaking + utility model. This decision is final, do not reconsider.

### Complete Final Project Structure

After this story completes, the `src/` directory MUST look like:

```
taskflow/
├── index.html
├── package.json
├── vite.config.ts          ← Tailwind plugin + inline test config
├── tsconfig.json
├── tsconfig.app.json       ← strict mode enabled
├── tsconfig.node.json
├── .gitignore
├── public/
│   └── (favicon optional at this stage)
└── src/
    ├── main.tsx            ← entry point, renders <App /> only
    ├── index.css           ← @import "tailwindcss" as FIRST LINE
    ├── App.tsx             ← minimal placeholder for now
    ├── types.ts            ← Task interface ONLY
    ├── storage.ts          ← loadTasks() + saveTasks() ONLY
    └── setupTests.ts       ← import '@testing-library/jest-dom'
```

Files from scaffold to REMOVE or replace:
- `src/App.css` — not needed, styles go via Tailwind + `index.css`
- `src/assets/react.svg` — not needed
- Default `App.tsx` content (Vite counter demo) — replace with minimal placeholder

### Exact Configuration Files

**`vite.config.ts` (complete, final):**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
})
```

**`src/index.css` (first line MUST be):**
```css
@import "tailwindcss";
/* Any global resets or custom properties below */
```

**`src/types.ts` (complete, exact):**
```typescript
export interface Task {
  id: string;
  text: string;
  completed: boolean;
}
```

**`src/storage.ts` (complete, exact pattern):**
```typescript
import type { Task } from './types';

const STORAGE_KEY = "taskflow-tasks";

export function loadTasks(): Task[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Task[]) : [];
  } catch (e) {
    console.warn("Failed to load tasks from localStorage", e);
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
```

**`src/setupTests.ts` (complete, exact):**
```typescript
import '@testing-library/jest-dom';
```

### Storage Utility Test Coverage Required

`src/storage.test.ts` must cover:
1. `loadTasks()` returns `[]` when localStorage is empty
2. `loadTasks()` returns parsed tasks when valid JSON is stored
3. `loadTasks()` returns `[]` and calls `console.warn` when JSON is malformed
4. `saveTasks()` serializes tasks to localStorage under key `"taskflow-tasks"`

Use `vi.spyOn(localStorage, 'getItem')` and `vi.spyOn(localStorage, 'setItem')` for mocking, or use Vitest's built-in jsdom localStorage.

### TypeScript Configuration

`tsconfig.app.json` must have `strict: true`. The Vite `react-ts` template includes this by default — verify it is not changed.

`jsx: "react-jsx"` in `tsconfig.app.json` means **no `import React from 'react'`** needed in component files. Do not add it.

### Technology Versions (Current as of 2026-02)

- **Vite 7.x** — latest stable, used via `npm create vite@latest`
- **React 19.x** — included by react-ts template
- **TypeScript 5.x** — included by react-ts template
- **Tailwind CSS v4** — installed as `tailwindcss @tailwindcss/vite` (NOT v3 — no `tailwind.config.js` needed, no PostCSS config)
- **Vitest** — shares Vite's config and transform pipeline, no separate config file
- **@testing-library/react** — latest, compatible with React 19

**CRITICAL Tailwind v4 difference from v3:**
- v4 uses `@tailwindcss/vite` Vite plugin — NOT PostCSS
- v4 has no `tailwind.config.js` or `tailwind.config.ts`
- v4 uses `@import "tailwindcss"` in CSS — NOT `@tailwind base/components/utilities` directives
- Do NOT install `autoprefixer` or configure PostCSS for Tailwind

### Project Context References

- [Source: _bmad-output/planning-artifacts/architecture.md#Starter Template & Tooling] — Initialization command, post-scaffold dependencies
- [Source: _bmad-output/planning-artifacts/architecture.md#Core Architectural Decisions] — Technology stack table
- [Source: _bmad-output/planning-artifacts/architecture.md#Implementation Patterns & Consistency Rules] — Naming patterns, structure patterns
- [Source: _bmad-output/planning-artifacts/architecture.md#Project Structure & Boundaries] — Complete directory structure
- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.1] — Acceptance criteria (canonical)
- [Source: _bmad-output/planning-artifacts/architecture.md#Architecture Validation] — Gap analysis noting Vitest config in vite.config.ts

## Dev Agent Record

### Agent Model Used

claude-sonnet-4-6

### Debug Log References

- Vitest v4 requires `defineConfig` from `vitest/config` (not `vite`) for `test` block TypeScript support — triple-slash reference directive no longer works
- `globals: true` is REQUIRED in test config: `@testing-library/jest-dom` calls `expect.extend()` at module load time (in setupFiles); without globals, `expect` is not yet in scope → `ReferenceError: expect is not defined`
- Used `pnpm` throughout (user preference) instead of `npm`

### Code Review Fixes (claude-sonnet-4-6)

- Removed duplicate `STORAGE_KEY = 'taskflow-tasks'` constant from `storage.test.ts` — architecture rule: never duplicate constants; tests now use the literal string directly in setup/assertion calls
- Completed File List: added 9 scaffold files missing from Dev Agent Record (tsconfig files, index.html, .gitignore, eslint.config.js, README.md, public/vite.svg, src/main.tsx)
- Confirmed `globals: true` in vite.config.ts is correct and required (attempted removal caused test suite failure)

### Completion Notes List

- ✅ Task 1: Scaffolded with `pnpm create vite taskflow --template react-ts` → React 19 + TS 5.9
- ✅ Task 2: Tailwind v4.2.1 + @tailwindcss/vite installed; `vite.config.ts` updated; `index.css` starts with `@import "tailwindcss"`
- ✅ Task 3: Vitest 4.0.18 + @testing-library/react + jest-dom + jsdom installed; inline test config in `vite.config.ts`; `setupTests.ts` created; `"test": "vitest"` added to package.json
- ✅ Task 4: `src/types.ts` created with canonical `Task` interface — only definition in codebase
- ✅ Task 5: `src/storage.ts` implemented; `src/storage.test.ts` with 4 tests all passing (empty LS, valid JSON, malformed JSON + warn, save)
- ✅ Task 6: `App.tsx` replaced with minimal placeholder; `App.css` and `assets/react.svg` removed; `pnpm build` succeeds

### File List

- taskflow/package.json
- taskflow/pnpm-lock.yaml
- taskflow/vite.config.ts
- taskflow/tsconfig.json
- taskflow/tsconfig.app.json
- taskflow/tsconfig.node.json
- taskflow/index.html
- taskflow/.gitignore
- taskflow/eslint.config.js
- taskflow/README.md
- taskflow/public/vite.svg
- taskflow/src/main.tsx
- taskflow/src/index.css
- taskflow/src/App.tsx
- taskflow/src/types.ts
- taskflow/src/storage.ts
- taskflow/src/storage.test.ts
- taskflow/src/setupTests.ts
