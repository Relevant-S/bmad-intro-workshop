# Story 1.3: Task Persistence via localStorage

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want my tasks to automatically save and reload without any action on my part,
so that I can trust my tasks will be there when I return.

## Acceptance Criteria

1. **Given** I have tasks in the list,
   **When** any task state change occurs (add),
   **Then** `saveTasks()` is called immediately via `useEffect` — no explicit save action required

2. **Given** I have saved tasks and refresh the page,
   **When** the page reloads,
   **Then** all tasks appear instantly with no loading spinner or flash of empty content

3. **Given** I cleared browser data (localStorage is empty),
   **When** I open TaskFlow,
   **Then** the app shows the identical empty state as a first-time visit — no error message, no recovery prompt

4. **Given** `localStorage.getItem("taskflow-tasks")` returns malformed JSON,
   **When** the app loads,
   **Then** it falls back silently to an empty task list (`console.warn` only, no user-facing error)

5. **Given** I have 50+ tasks in the list,
   **When** I scroll and interact,
   **Then** the list remains smooth and responsive with no performance degradation

## Tasks / Subtasks

- [x] Task 1: Update `App.tsx` to initialize state from `loadTasks()` (AC: #2, #3, #4)
  - [x] Import `loadTasks` and `saveTasks` from `./storage`
  - [x] Change `useState<Task[]>([])` to lazy-init form `useState<Task[]>(loadTasks)`
  - [x] Verify no flash/loading state is possible with synchronous localStorage read

- [x] Task 2: Add `useEffect` in `App.tsx` to persist tasks on every change (AC: #1)
  - [x] Add `import { useEffect } from 'react'` to existing React import (change `import { useState }` to `import { useState, useEffect }`)
  - [x] Add `useEffect(() => { saveTasks(tasks); }, [tasks])` after state declaration
  - [x] Confirm this fires on every task array change (add) — no explicit save needed

- [x] Task 3: Add persistence integration tests to `App.test.tsx` (AC: #1, #2, #3, #4)
  - [x] Add `beforeEach` to clear localStorage between tests (to prevent test pollution)
  - [x] Test: tasks persisted to localStorage when added (check `localStorage.getItem('taskflow-tasks')`)
  - [x] Test: app loads persisted tasks from localStorage on mount
  - [x] Test: empty localStorage shows empty state (no error, no crash)
  - [x] Test: malformed JSON in localStorage → falls back to empty task list (no user-facing error)

- [x] Task 4: Smoke-verify 50+ task performance (AC: #5)
  - [x] Add a test: render App with 50 pre-seeded localStorage tasks, verify all 50 `listitem` elements rendered
  - [x] Confirm no performance degradation via test (no timeout errors)

## Dev Notes

### Critical Architecture Rules (MUST FOLLOW — No Exceptions)

- **`storage.ts` is COMPLETE — DO NOT MODIFY IT** — `loadTasks()` and `saveTasks()` are already implemented and tested. The 4 existing tests in `storage.test.ts` must remain passing.
- **`storage.test.ts` is COMPLETE — DO NOT MODIFY IT** — these 4 tests cover all edge cases already.
- **Lazy initialization is required** — use `useState<Task[]>(loadTasks)` (pass function reference, NOT `useState(loadTasks())`). The function form avoids calling `loadTasks()` on every render; the value form calls it once and is fine too — either is acceptable, but function reference `useState(loadTasks)` is the idiomatic React pattern.
- **Single `useEffect` for sync** — one effect, one dependency (`[tasks]`), one call to `saveTasks(tasks)`. Do NOT create a `useLocalStorage` hook — this is a single-use case and does not justify abstraction.
- **`STORAGE_KEY` is in `storage.ts` as a module constant** — never hardcode `"taskflow-tasks"` directly in App.tsx. Use `saveTasks` and `loadTasks` from storage.ts (they already use the constant internally).
- **No loading state** — localStorage reads are synchronous. There is no async, no loading spinner, no skeleton screen. State initializes in the same render as mount.
- **No error UI** — malformed JSON is handled silently in `loadTasks()` (already implemented with `console.warn` + `return []`). App.tsx does not need to handle this — it gets `[]` transparently.
- **Flat `src/` structure** — no new files needed for this story. Only `App.tsx` and `App.test.tsx` are modified.
- **Named function declarations only** — no arrow function components.
- **Package manager is `pnpm`** — use `pnpm` throughout, not `npm`.

### Exact Code Changes Required

**`src/App.tsx` — final state after this story:**

```tsx
import { useState, useEffect } from 'react';
import type { Task } from './types';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';
import { loadTasks, saveTasks } from './storage';

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function handleAdd(text: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="app-container">
      <TaskInput onAdd={handleAdd} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
```

**Changes from Story 1.2 state:**
1. `import { useState }` → `import { useState, useEffect }`
2. Add `import { loadTasks, saveTasks } from './storage'`
3. `useState<Task[]>([])` → `useState<Task[]>(loadTasks)` (lazy init from localStorage)
4. Add `useEffect(() => { saveTasks(tasks); }, [tasks])` block

### Project Structure After This Story Completes

```
taskflow/src/
├── main.tsx                 # unchanged
├── index.css                # unchanged (design tokens added in 1.2)
├── App.tsx                  # MODIFY: lazy init + useEffect for persistence
├── App.test.tsx             # MODIFY: add 4 persistence tests
├── types.ts                 # unchanged
├── storage.ts               # unchanged (complete since Story 1.1)
├── storage.test.ts          # unchanged (4 tests, all passing)
├── setupTests.ts            # unchanged
├── TaskInput.tsx            # unchanged
├── TaskInput.test.tsx       # unchanged
├── TaskList.tsx             # unchanged
├── TaskList.test.tsx        # unchanged
├── TaskItem.tsx             # unchanged
└── TaskItem.test.tsx        # unchanged
```

### Required Test Coverage (New Tests for `App.test.tsx`)

Add these tests to the **existing** `App.test.tsx` — do not replace the existing 5 tests. Import `vi` and `beforeEach` from vitest (they may already be imported, check first).

Add `beforeEach(() => { localStorage.clear(); });` to prevent test pollution between tests.

```tsx
// Add at top of file if not already imported:
import { vi, beforeEach } from 'vitest';  // check if already present

// Add inside the 'App' describe block (or as its own describe block):
describe('App — localStorage persistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('persists tasks to localStorage when a task is added', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Persisted task' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    const stored = localStorage.getItem('taskflow-tasks');
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].text).toBe('Persisted task');
    expect(parsed[0].completed).toBe(false);
  });

  it('loads persisted tasks from localStorage on mount', () => {
    const existingTasks = [
      { id: '1', text: 'Existing task', completed: false },
    ];
    localStorage.setItem('taskflow-tasks', JSON.stringify(existingTasks));
    render(<App />);
    expect(screen.getByText('Existing task')).toBeInTheDocument();
  });

  it('shows empty state when localStorage is empty', () => {
    render(<App />);
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('shows empty state when localStorage contains malformed JSON', () => {
    localStorage.setItem('taskflow-tasks', 'not-valid-json{{{');
    render(<App />);
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders all 50 tasks without errors (performance smoke test)', () => {
    const tasks = Array.from({ length: 50 }, (_, i) => ({
      id: String(i),
      text: `Task ${i + 1}`,
      completed: false,
    }));
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
    render(<App />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(50);
  });
});
```

### Previous Story Intelligence (from Story 1.2)

These are **critical carryover notes** — do not repeat these mistakes:

1. **`vitest/config` import in `vite.config.ts`** — already uses `import { defineConfig } from 'vitest/config'`. DO NOT change this import to `'vite'`.
2. **`globals: true` in test config is REQUIRED** — already set. DO NOT remove it.
3. **Package manager is `pnpm`** — use `pnpm` not `npm`.
4. **No `import React`** — `jsx: react-jsx` means no React import needed.
5. **`vite.config.ts` is correct** — do not modify it for this story.
6. **Current test count is 16** (4 storage + 12 component/App) — this story adds 5 more → expect 21 total after completion.
7. **`storage.ts` has been in the project since Story 1.1 and is complete** — `STORAGE_KEY`, `loadTasks()`, and `saveTasks()` already exist and are correct.

### Git Intelligence Summary

From last 2 commits:
- `74af8a9` — Story 1.2 complete: TaskInput, TaskList, TaskItem components + 10 new tests + code review fixes
- `bc12585` — Story 1.1 complete: scaffold, dependencies, types.ts, storage.ts, setupTests.ts, 4 storage tests

**Pattern established:** co-located tests, named function components, no React import, pnpm, `useEffect`/`useState` from react (named imports).

### Project Context References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.3] — Acceptance criteria (canonical)
- [Source: _bmad-output/planning-artifacts/architecture.md#Frontend Architecture] — `useEffect` localStorage sync pattern, lazy init explanation
- [Source: _bmad-output/planning-artifacts/architecture.md#Format Patterns] — `STORAGE_KEY`, localStorage read/write format, `console.warn` fallback
- [Source: _bmad-output/planning-artifacts/architecture.md#State Management Patterns] — immutable state updates
- [Source: _bmad-output/planning-artifacts/architecture.md#Enforcement Guidelines] — no `useLocalStorage` hook, no inline storage key
- [Source: _bmad-output/implementation-artifacts/1-2-task-capture-interface.md#Dev Agent Record] — pnpm, vitest/config, globals:true, no React import
- [Source: _bmad-output/implementation-artifacts/1-2-task-capture-interface.md#Existing File State] — storage.ts is complete since 1.1

## Dev Agent Record

### Agent Model Used

claude-sonnet-4-6

### Debug Log References

- Pre-existing `App` describe tests failed initially due to localStorage state leaking across tests after enabling persistence. Fixed by adding `beforeEach(() => localStorage.clear())` to both the existing `App` describe block and the new `App — localStorage persistence` describe block.

### Completion Notes List

- Task 1+2: Updated `App.tsx` — added `useEffect`/`loadTasks`/`saveTasks` imports, changed state init to lazy form `useState<Task[]>(loadTasks)`, added `useEffect(() => { saveTasks(tasks); }, [tasks])`.
- Task 3: Added 5 new persistence tests in a new `describe('App — localStorage persistence')` block in `App.test.tsx`. Also added `beforeEach(localStorage.clear)` to existing `App` describe to prevent test pollution.
- Task 4: Performance smoke test (50 tasks) included in the new describe block — all 50 `listitem` elements rendered without errors.
- Final test count: 21 (was 16). All pass. `storage.test.ts` unchanged (4 tests still passing).

**Code Review Fixes (claude-sonnet-4-6):**
- M1: Added `useRef(true)` guard to skip `saveTasks` on initial mount — prevents unnecessary localStorage write every page load; aligns with AC#1 "when task state change occurs". Import updated to `{ useState, useEffect, useRef }`.
- M4: Added `sprint-status.yaml` to File List (was modified but undocumented).
- L3: Removed redundant `import { beforeEach } from 'vitest'` — it is a global via `globals: true`.
- L4: Changed `setTasks([...tasks, newTask])` to functional updater `setTasks(prev => [...prev, newTask])` — safe under concurrent rendering.
- L5: Added `expect(screen.queryByRole('list')).toBeNull()` to persistence empty state test — consistent with existing App describe empty state coverage.
- L1: Added `vi.spyOn(console, 'warn')` to malformed JSON test — now asserts AC#4's `console.warn` requirement and suppresses test stderr noise.
- Unfixable: M2 (`STORAGE_KEY` not exported from `storage.ts`) — story prohibits modifying `storage.ts`. Tests must hardcode `'taskflow-tasks'`. Recommend exporting `STORAGE_KEY` in a future story.
- Unfixable: M3 (story file untracked) — commit required; out of scope for code review automation.

### File List

- taskflow/src/App.tsx
- taskflow/src/App.test.tsx
- _bmad-output/implementation-artifacts/sprint-status.yaml
