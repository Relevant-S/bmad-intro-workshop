# Story 2.1: Task Completion Toggle

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to mark tasks as complete and toggle them back to open,
so that I can track what I've done and what still needs doing.

## Acceptance Criteria

1. **Given** an open task is displayed,
   **When** I click the checkbox,
   **Then** the task is immediately marked as completed — strikethrough text + 0.5 opacity applied to the entire row

2. **Given** a completed task is displayed,
   **When** I click the checkbox,
   **Then** the task is toggled back to open — strikethrough and opacity removed instantly

3. **Given** a task item has keyboard focus (checkbox focused),
   **When** I press Enter or Space,
   **Then** the completion state is toggled

4. **Given** I complete a task,
   **When** I view the list,
   **Then** the completed task remains in its original position — not hidden, not reordered

5. **Given** I complete tasks and refresh the page,
   **When** the page reloads,
   **Then** the completed state of all tasks is restored from localStorage

6. **Given** a `<label>` wraps both the checkbox and task text,
   **When** I click anywhere on the task text,
   **Then** the completion state also toggles (expanding the hit area naturally)

## Tasks / Subtasks

- [x] Task 1: Update `TaskItem.tsx` to support toggle interaction (AC: #1, #2, #3, #6)
  - [x] Add `onToggle: (id: string) => void` to `TaskItemProps` interface
  - [x] Replace plain `<li>` content with a `<label>` wrapping `<input type="checkbox">` and `<span>` for task text
  - [x] Bind checkbox `checked={task.completed}` and `onChange={() => onToggle(task.id)}`
  - [x] Add `onKeyDown` handler on checkbox to call `onToggle` when Enter is pressed (Space is default browser behavior for checkbox)
  - [x] Apply `opacity: task.completed ? 0.5 : 1` to the `<li>` element (entire row)
  - [x] Apply `textDecoration: task.completed ? 'line-through' : 'none'` to the `<span>` (task text)

- [x] Task 2: Update `TaskList.tsx` to accept and pass `onToggle` (AC: #1, #2, #3, #6)
  - [x] Add `onToggle: (id: string) => void` to `TaskListProps` interface
  - [x] Pass `onToggle={onToggle}` to each `<TaskItem>` in the map

- [x] Task 3: Update `App.tsx` to add `handleToggle` and pass to `TaskList` (AC: #4, #5)
  - [x] Add `handleToggle(id: string)` function using functional updater: `setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))`
  - [x] Pass `onToggle={handleToggle}` to `<TaskList>`
  - [x] Verify existing `useEffect` persistence covers toggled state automatically (no new effect needed)

- [x] Task 4: Expand `TaskItem.test.tsx` with toggle behavior tests (AC: #1, #2, #3, #6)
  - [x] Keep existing "renders the task text" test unchanged
  - [x] Add: renders unchecked checkbox for open task
  - [x] Add: renders checked checkbox for completed task
  - [x] Add: calls `onToggle` with task id when checkbox is clicked
  - [x] Add: calls `onToggle` when Enter key is pressed on checkbox
  - [x] Add: applies strikethrough to task text when completed
  - [x] Add: applies opacity 0.5 to `<li>` when completed
  - [x] Add: does NOT apply strikethrough/opacity when task is open
  - [x] Add: clicking task text (label) calls `onToggle`

- [x] Task 5: Add toggle integration tests to `App.test.tsx` (AC: #4, #5)
  - [x] Add new describe block `'App — task completion toggle'`
  - [x] Add `beforeEach(() => { localStorage.clear(); })` in new block
  - [x] Test: clicking checkbox on a task toggles it to completed (checkbox becomes checked)
  - [x] Test: clicking checkbox again on completed task toggles it back to open
  - [x] Test: toggled state is persisted to localStorage

## Dev Notes

### Critical Architecture Rules (MUST FOLLOW — No Exceptions)

- **Scope boundary**: This story adds ONLY `onToggle`. Do NOT add `onDelete` or `ClearCompletedAction` — those belong to Stories 2.2 and 2.3. The architecture shows the full TaskItem interface with both callbacks, but implement only what this story requires.
- **Functional updater pattern is REQUIRED**: `setTasks(prev => prev.map(...))` — NOT `setTasks(tasks.map(...))`. This was established in Story 1.3 code review (M1 fix) and must be carried forward.
- **Named function declarations only**: `function handleToggle(...)` not arrow function. `function TaskItem(...)` not `const TaskItem: React.FC`.
- **No new CSS classes or files**: Use inline styles consistent with existing `TaskItem.tsx` pattern (it already uses inline styles). No new `.css` files.
- **Package manager is `pnpm`**: Never use `npm` commands.
- **No React import needed**: `jsx: react-jsx` transform is configured. Never add `import React from 'react'`.
- **localStorage persistence is free**: The existing `useEffect` in `App.tsx` fires on any `tasks` change — toggle state is automatically persisted. Do NOT add a second `useEffect` or explicit save call in `handleToggle`.
- **`isInitialMount` ref guard must remain intact**: Do not remove or modify the `useRef(true)` / `isInitialMount.current` guard added in Story 1.3 code review. It skips the save on initial mount to avoid redundant writes.
- **Immutable state only**: Use `.map()` with spread — never mutate the task object directly.
- **`types.ts` is unchanged**: `Task.completed: boolean` is already defined correctly in the Task interface. No modifications needed.

### Exact Code Changes Required

**`src/TaskItem.tsx` — complete replacement:**

```tsx
import type { Task } from './types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      onToggle(task.id);
    }
  }

  return (
    <li
      style={{
        fontSize: 'var(--font-size-task)',
        padding: 'var(--space-sm) 0',
        opacity: task.completed ? 0.5 : 1,
      }}
    >
      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          onKeyDown={handleKeyDown}
        />
        <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
          {task.text}
        </span>
      </label>
    </li>
  );
}
```

**`src/TaskList.tsx` — complete replacement:**

```tsx
import type { Task } from './types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

export function TaskList({ tasks, onToggle }: TaskListProps) {
  if (tasks.length === 0) return null;

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 'var(--space-lg) 0 0 0' }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} />
      ))}
    </ul>
  );
}
```

**`src/App.tsx` — changes from Story 1.3 state:**

Add `handleToggle` function and pass `onToggle` to `TaskList`. Imports and useEffect/useRef are unchanged.

```tsx
import { useState, useEffect, useRef } from 'react';
import type { Task } from './types';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';
import { loadTasks, saveTasks } from './storage';

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveTasks(tasks);
  }, [tasks]);

  function handleAdd(text: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTasks(prev => [...prev, newTask]);
  }

  function handleToggle(id: string) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  return (
    <div className="app-container">
      <TaskInput onAdd={handleAdd} />
      <TaskList tasks={tasks} onToggle={handleToggle} />
    </div>
  );
}

export default App;
```

### Required Test Coverage

**`src/TaskItem.test.tsx` — expanded (keep existing test, add these):**

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { TaskItem } from './TaskItem';

const openTask = { id: '1', text: 'Buy milk', completed: false };
const completedTask = { id: '2', text: 'Call dentist', completed: true };

describe('TaskItem', () => {
  it('renders the task text', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  it('renders an unchecked checkbox for an open task', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('renders a checked checkbox for a completed task', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('calls onToggle with task id when checkbox is clicked', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('calls onToggle when Enter is pressed on the checkbox', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} />);
    fireEvent.keyDown(screen.getByRole('checkbox'), { key: 'Enter' });
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('applies strikethrough to task text when completed', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} />);
    const span = screen.getByText('Call dentist');
    expect(span).toHaveStyle('text-decoration: line-through');
  });

  it('does not apply strikethrough to task text when open', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    const span = screen.getByText('Buy milk');
    expect(span).toHaveStyle('text-decoration: none');
  });

  it('applies opacity 0.5 to the list item when completed', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} />);
    const listItem = screen.getByRole('listitem');
    expect(listItem).toHaveStyle('opacity: 0.5');
  });

  it('does not apply reduced opacity when task is open', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    const listItem = screen.getByRole('listitem');
    expect(listItem).toHaveStyle('opacity: 1');
  });

  it('calls onToggle when clicking the task text (label hit area)', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} />);
    fireEvent.click(screen.getByText('Buy milk'));
    expect(onToggle).toHaveBeenCalledWith('1');
  });
});
```

**`src/App.test.tsx` — add new describe block (do not touch existing tests):**

```tsx
describe('App — task completion toggle', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('marks a task as completed when its checkbox is clicked', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Write tests' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('toggles a completed task back to open when checkbox is clicked again', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Write tests' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('persists the completed state to localStorage when a task is toggled', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Toggled task' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    fireEvent.click(screen.getByRole('checkbox'));
    const stored = localStorage.getItem('taskflow-tasks');
    const parsed = JSON.parse(stored!);
    expect(parsed[0].completed).toBe(true);
  });
});
```

### Project Structure After This Story Completes

```
taskflow/src/
├── main.tsx                 # unchanged
├── index.css                # unchanged (design tokens from 1.2)
├── App.tsx                  # MODIFY: add handleToggle, pass onToggle to TaskList
├── App.test.tsx             # MODIFY: add 3 toggle integration tests (new describe block)
├── types.ts                 # unchanged (Task.completed: boolean already defined)
├── storage.ts               # unchanged (complete since 1.1)
├── storage.test.ts          # unchanged
├── setupTests.ts            # unchanged
├── TaskInput.tsx            # unchanged
├── TaskInput.test.tsx       # unchanged
├── TaskList.tsx             # MODIFY: add onToggle prop + pass-through
├── TaskList.test.tsx        # unchanged (existing tests for rendering only)
├── TaskItem.tsx             # MODIFY: add checkbox, label, toggle logic, completed styles
└── TaskItem.test.tsx        # MODIFY: expand from 1 test to 11 tests
```

### Previous Story Intelligence (from Story 1.3 Code Review)

These are **critical carryover rules** — do not repeat these mistakes:

1. **Functional updater is mandatory**: Use `setTasks(prev => ...)` everywhere — established in 1.3 code review (L4 fix). Applied to `handleAdd` (already updated in 1.3) and MUST be applied to `handleToggle`.
2. **`isInitialMount` ref guard stays**: Do NOT touch the `useRef`/`isInitialMount` pattern in `useEffect`. Added in 1.3 code review (M1 fix). It prevents unnecessary localStorage write on initial mount.
3. **`vi` is a global**: Do NOT `import { vi } from 'vitest'` at the top level if `globals: true` is configured in vitest. However, `vi.fn()` usage in tests imports `vi` from vitest — check if it's already available as global or import as needed. Check existing `App.test.tsx` which uses `vi.spyOn` without import (suggesting it IS a global).
4. **`beforeEach` is a global**: Do not import it from vitest (removed in 1.3 code review L3 fix).
5. **Package manager is `pnpm`**: Never use `npm` or `yarn`.
6. **No `import React`**: `jsx: react-jsx` is configured.
7. **Current test count is 21** (4 storage + 5 TaskInput + 5 TaskList + 1 TaskItem + 5 App + 1 App-persistence ... actually check exact count before committing). This story adds 10 new tests (TaskItem: +9, App: +3) → expect ~31 total after completion. Run `pnpm test` to confirm exact baseline count before starting.

### Git Intelligence Summary

- `ebab809` — Story 1.3 complete: App.tsx persistence (useEffect + useRef guard + functional updater), 5 new persistence tests. Code review applied (useRef guard, functional updater, vi.spyOn for warn, L5 empty state assertion).
- `74af8a9` — Story 1.2 complete: TaskInput, TaskList, TaskItem components, design tokens in index.css, 10 new tests.
- `bc12585` — Story 1.1 complete: scaffold, types.ts, storage.ts, setupTests.ts, 4 storage tests.

**Patterns established across all 3 stories:**
- Co-located tests (`TaskItem.test.tsx` next to `TaskItem.tsx`)
- Named function components: `function TaskItem(...)`, `function TaskList(...)`
- Inline styles using CSS custom properties (`var(--space-sm)`, `var(--color-border)`)
- No React import in component files
- pnpm throughout
- `vitest/config` import in `vite.config.ts` — do NOT change to `vite`
- `globals: true` in test config — vi, beforeEach, describe, it, expect are globals

### Current Source Code State (Verified by Reading Files)

**`App.tsx` current state** (post-Story 1.3 code review):
- Imports: `useState, useEffect, useRef` from react
- Has `isInitialMount` ref guard in useEffect
- Has `handleAdd` using functional updater `setTasks(prev => [...prev, newTask])`
- Renders `<TaskList tasks={tasks} />` — NO `onToggle` prop yet (must add)

**`TaskList.tsx` current state** (post-Story 1.2):
- `TaskListProps` only has `tasks: Task[]` — NO `onToggle` yet (must add)
- Passes only `task={task}` to `TaskItem` — NO `onToggle` pass-through yet (must add)

**`TaskItem.tsx` current state** (post-Story 1.2):
- Bare minimum: `{ task: Task }` prop, renders `<li>` with inline styles and `{task.text}` only
- NO checkbox, NO toggle, NO completed styling
- Needs complete content replacement (keep same file structure/exports)

**`TaskItem.test.tsx` current state**: 1 test only — "renders the task text"

**`App.test.tsx` current state**: 10 tests in 2 describe blocks. Do NOT modify existing tests.

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 2.1] — User story + all 6 ACs (canonical)
- [Source: _bmad-output/planning-artifacts/architecture.md#Frontend Architecture] — Component tree, data flow, localStorage sync pattern
- [Source: _bmad-output/planning-artifacts/architecture.md#State Management Patterns] — Toggle pattern: `tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t)`
- [Source: _bmad-output/planning-artifacts/architecture.md#Naming Patterns] — Named function declarations, `on` prefix for callbacks, `TaskItemProps`
- [Source: _bmad-output/planning-artifacts/architecture.md#Structure Patterns] — Flat src/, co-located tests, no new directories
- [Source: _bmad-output/planning-artifacts/architecture.md#Enforcement Guidelines] — Anti-patterns to avoid
- [Source: _bmad-output/planning-artifacts/epics.md#Additional Requirements (From UX)] — `<label>` wrapping checkbox + text, strikethrough + opacity for completed, `never outline: none`
- [Source: _bmad-output/implementation-artifacts/1-3-task-persistence-via-localstorage.md#Dev Agent Record] — Code review fixes: useRef guard, functional updater, vi.spyOn, L3 beforeEach global

## Dev Agent Record

### Agent Model Used

claude-sonnet-4-6

### Debug Log References

None — implementation followed story spec exactly, all tests passed on first run.

### Completion Notes List

- Replaced `TaskItem.tsx` completely: added `onToggle` prop, `<label>` wrapper, checkbox with `checked`/`onChange`/`onKeyDown`, inline `opacity` on `<li>`, inline `textDecoration` on `<span>`.
- Updated `TaskList.tsx`: added `onToggle` to `TaskListProps`, passed through to `<TaskItem>`.
- Updated `App.tsx`: added `handleToggle` named function using functional updater pattern; passed `onToggle={handleToggle}` to `<TaskList>`; `isInitialMount` ref guard and existing `useEffect` left intact.
- Expanded `TaskItem.test.tsx` from 1 test to 10 tests covering all toggle behaviors.
- Added new `describe('App — task completion toggle')` block in `App.test.tsx` with 3 integration tests.
- All 35 tests pass (4 storage + 4 TaskInput + 2 TaskList + 10 TaskItem + 15 App).

### File List

- `taskflow/src/TaskItem.tsx` — modified
- `taskflow/src/TaskList.tsx` — modified
- `taskflow/src/App.tsx` — modified
- `taskflow/src/TaskItem.test.tsx` — modified
- `taskflow/src/App.test.tsx` — modified
- `taskflow/src/TaskList.test.tsx` — modified (H1 fix: added required onToggle prop to render calls)
- `_bmad-output/implementation-artifacts/sprint-status.yaml` — modified (status: done)
- `_bmad-output/implementation-artifacts/2-1-task-completion-toggle.md` — modified

## Change Log

- 2026-02-26: Story 2.1 implemented — task completion toggle with checkbox UI, keyboard support (Enter), strikethrough + opacity styles, localStorage persistence via existing useEffect. 13 new tests added (10 unit + 3 integration). Total: 33 tests passing.
- 2026-02-26: Code review fixes — H1: TaskList.test.tsx missing onToggle prop (TS2741); M1: added AC #4 ordering test (3-task toggle preserves position); M2: added AC #5 restore test (completed state rehydrated from localStorage); L1: added toHaveBeenCalledTimes(1) to label click test. Total: 35 tests passing.
