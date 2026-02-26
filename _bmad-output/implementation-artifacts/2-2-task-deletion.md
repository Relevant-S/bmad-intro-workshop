# Story 2.2: Task Deletion

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to delete individual tasks with a single action,
so that I can remove tasks I no longer need without friction.

## Acceptance Criteria

1. **Given** I hover over a task row (mouse),
   **When** the hover state is active,
   **Then** a delete affordance (✕ button) becomes visible — hidden at rest

2. **Given** a task row has keyboard focus (on the checkbox or the delete button),
   **When** any element within the row is focused,
   **Then** the delete affordance is also visible (same reveal, two discovery paths)

3. **Given** the delete affordance is visible,
   **When** I click it,
   **Then** the task is immediately removed from the list with no confirmation dialog

4. **Given** a task is deleted,
   **When** I view the remaining list,
   **Then** all other tasks remain unchanged and in their original order

5. **Given** the list has only one task and I delete it,
   **When** the deletion occurs,
   **Then** the list is empty and the app shows the same state as first visit

6. **Given** a task is deleted,
   **When** the deletion occurs,
   **Then** the updated task list is automatically saved to localStorage

## Tasks / Subtasks

- [x] Task 1: Update `TaskItem.tsx` to add delete affordance (AC: #1, #2, #3)
  - [x] Import `useState` from react
  - [x] Add `onDelete: (id: string) => void` to `TaskItemProps` interface (alongside existing `onToggle`)
  - [x] Add `isHovered` state: `const [isHovered, setIsHovered] = useState(false)`
  - [x] Add `isFocused` state: `const [isFocused, setIsFocused] = useState(false)`
  - [x] Derive `showDelete = isHovered || isFocused`
  - [x] Add `onMouseEnter={() => setIsHovered(true)}` and `onMouseLeave={() => setIsHovered(false)}` to `<li>`
  - [x] Add `onFocus` and `onBlur` handlers to `<li>` using `relatedTarget` guard to avoid flicker when focus moves between child elements (checkbox → delete button)
  - [x] Add ✕ `<button>` with `aria-label={\`Delete task: ${task.text}\`}` and `onClick={() => onDelete(task.id)}`
  - [x] Style delete button with `opacity: showDelete ? 1 : 0` (preserves keyboard tab order)
  - [x] Update `<li>` to use `position: relative` and flex layout that places the button at the row's trailing edge

- [x] Task 2: Update `TaskList.tsx` to accept and pass `onDelete` (AC: #3)
  - [x] Add `onDelete: (id: string) => void` to `TaskListProps` interface
  - [x] Pass `onDelete={onDelete}` to each `<TaskItem>` in the map

- [x] Task 3: Update `App.tsx` to add `handleDelete` and pass to `TaskList` (AC: #4, #5, #6)
  - [x] Add `handleDelete(id: string)` using functional updater: `setTasks(prev => prev.filter(t => t.id !== id))`
  - [x] Pass `onDelete={handleDelete}` to `<TaskList>`
  - [x] Verify existing `useEffect` persistence covers deletions automatically (no new effect needed)

- [x] Task 4: Update `TaskList.test.tsx` to add `onDelete` to existing render calls (AC: #3)
  - [x] Add `onDelete={vi.fn()}` to both existing `TaskList` render calls (TS requires it once prop is added)

- [x] Task 5: Expand `TaskItem.test.tsx` with delete behavior tests (AC: #1, #2, #3)
  - [x] Keep all 10 existing tests unchanged — update render calls to include `onDelete={vi.fn()}`
  - [x] Add: delete button is hidden at rest (opacity 0) with no hover or focus
  - [x] Add: delete button becomes visible on row hover (opacity 1)
  - [x] Add: delete button becomes visible when row element has focus
  - [x] Add: clicking delete button calls `onDelete` with the task id
  - [x] Add: delete button has correct `aria-label` (`"Delete task: Buy milk"`)
  - [x] Add: delete button is NOT called when checkbox is clicked

- [x] Task 6: Add deletion integration tests to `App.test.tsx` (AC: #4, #5, #6)
  - [x] Add new describe block `'App — task deletion'`
  - [x] Add `beforeEach(() => { localStorage.clear(); })` in new block
  - [x] Test: clicking delete button removes that task from the list
  - [x] Test: deleting one task of many preserves order of remaining tasks
  - [x] Test: deleting the last task shows empty state (no listitem, no list, input present)
  - [x] Test: deletion is persisted to localStorage

## Dev Notes

### Critical Architecture Rules (MUST FOLLOW — No Exceptions)

- **Scope boundary**: This story adds ONLY `onDelete` to `TaskItem` and `TaskList`. Do NOT add `ClearCompletedAction` or anything related to Story 2.3. The architecture shows the full picture but implement only what this story requires.
- **Functional updater pattern is REQUIRED**: `setTasks(prev => prev.filter(t => t.id !== id))` — NOT `setTasks(tasks.filter(...))`. Consistent with `handleToggle` and `handleAdd` patterns established in prior stories.
- **Named function declarations only**: `function handleDelete(...)` not arrow function. `function TaskItem(...)` not `const TaskItem: React.FC`.
- **No new CSS files**: Use inline styles consistent with existing `TaskItem.tsx` pattern. State-driven `opacity` is the correct approach for the show/hide affordance.
- **Package manager is `pnpm`**: Never use `npm` commands.
- **No React import needed**: `jsx: react-jsx` transform is configured. Never add `import React from 'react'`.
- **localStorage persistence is free**: The existing `useEffect` in `App.tsx` fires on any `tasks` change — deletion is automatically persisted. Do NOT add a second `useEffect` or explicit save call in `handleDelete`.
- **`isInitialMount` ref guard must remain intact**: Do not remove or modify the `useRef(true)` / `isInitialMount.current` guard in `App.tsx`.
- **Immutable state only**: Use `.filter()` — never mutate the tasks array directly.
- **`vi` and `beforeEach` are globals**: Do not import them from vitest (Vitest `globals: true` is configured).
- **Focus management after deletion is NOT part of this story**: Moving focus to the next task after deletion belongs to Story 3.1 (Keyboard Navigation & Hotkey). Do not implement it here.

### Exact Code Changes Required

**`src/TaskItem.tsx` — complete replacement:**

```tsx
import { useState } from 'react';
import type { Task } from './types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const showDelete = isHovered || isFocused;

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      onToggle(task.id);
    }
  }

  function handleBlur(e: React.FocusEvent<HTMLLIElement>) {
    // Only clear focus state if focus is leaving the row entirely
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsFocused(false);
    }
  }

  return (
    <li
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
      style={{
        fontSize: 'var(--font-size-task)',
        padding: 'var(--space-sm) 0',
        opacity: task.completed ? 0.5 : 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', cursor: 'pointer', flex: 1 }}>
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
      <button
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task: ${task.text}`}
        style={{
          opacity: showDelete ? 1 : 0,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: 'var(--font-size-task)',
          color: 'var(--color-text)',
          padding: '0 var(--space-sm)',
          lineHeight: 1,
        }}
      >
        ✕
      </button>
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
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  if (tasks.length === 0) return null;

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 'var(--space-lg) 0 0 0' }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
```

**`src/App.tsx` — add `handleDelete`, pass to `TaskList`:**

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

  function handleDelete(id: string) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div className="app-container">
      <TaskInput onAdd={handleAdd} />
      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}

export default App;
```

### Required Test Coverage

**`src/TaskList.test.tsx` — update existing render calls (TypeScript will require `onDelete`):**

```tsx
// Both existing render calls need onDelete added:
render(<TaskList tasks={[]} onToggle={vi.fn()} onDelete={vi.fn()} />);
render(<TaskList tasks={tasks} onToggle={vi.fn()} onDelete={vi.fn()} />);
```

**`src/TaskItem.test.tsx` — update all existing render calls + add 6 new tests:**

All existing `render(<TaskItem task={...} onToggle={...} />)` calls must add `onDelete={vi.fn()}`.

New tests to add at the end of the existing `describe('TaskItem')` block:

```tsx
it('hides the delete button at rest (no hover, no focus)', () => {
  render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
  const deleteBtn = screen.getByRole('button', { name: /delete task/i });
  expect(deleteBtn).toHaveStyle('opacity: 0');
});

it('reveals the delete button on row hover', () => {
  render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
  const li = screen.getByRole('listitem');
  fireEvent.mouseEnter(li);
  const deleteBtn = screen.getByRole('button', { name: /delete task/i });
  expect(deleteBtn).toHaveStyle('opacity: 1');
});

it('hides the delete button when hover ends', () => {
  render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
  const li = screen.getByRole('listitem');
  fireEvent.mouseEnter(li);
  fireEvent.mouseLeave(li);
  const deleteBtn = screen.getByRole('button', { name: /delete task/i });
  expect(deleteBtn).toHaveStyle('opacity: 0');
});

it('calls onDelete with task id when delete button is clicked', () => {
  const onDelete = vi.fn();
  render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={onDelete} />);
  const li = screen.getByRole('listitem');
  fireEvent.mouseEnter(li);
  fireEvent.click(screen.getByRole('button', { name: /delete task/i }));
  expect(onDelete).toHaveBeenCalledWith('1');
  expect(onDelete).toHaveBeenCalledTimes(1);
});

it('delete button has correct aria-label', () => {
  render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
  expect(screen.getByRole('button', { name: 'Delete task: Buy milk' })).toBeInTheDocument();
});

it('clicking checkbox does not call onDelete', () => {
  const onDelete = vi.fn();
  render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={onDelete} />);
  fireEvent.click(screen.getByRole('checkbox'));
  expect(onDelete).not.toHaveBeenCalled();
});
```

**`src/App.test.tsx` — add new describe block (do not touch existing tests):**

```tsx
describe('App — task deletion', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('removes the task from the list when the delete button is clicked', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Task to delete' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('Task to delete')).toBeInTheDocument();
    const li = screen.getByRole('listitem');
    fireEvent.mouseEnter(li);
    fireEvent.click(screen.getByRole('button', { name: /delete task/i }));
    expect(screen.queryByText('Task to delete')).toBeNull();
    expect(screen.queryByRole('listitem')).toBeNull();
  });

  it('deleting one task preserves order of remaining tasks', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    ['First', 'Second', 'Third'].forEach((text) => {
      fireEvent.change(input, { target: { value: text } });
      fireEvent.keyDown(input, { key: 'Enter' });
    });
    const items = screen.getAllByRole('listitem');
    fireEvent.mouseEnter(items[1]); // hover second task
    fireEvent.click(screen.getByRole('button', { name: 'Delete task: Second' }));
    const remaining = screen.getAllByRole('listitem');
    expect(remaining).toHaveLength(2);
    expect(remaining[0]).toHaveTextContent('First');
    expect(remaining[1]).toHaveTextContent('Third');
  });

  it('shows empty state when the last task is deleted', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Only task' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    const li = screen.getByRole('listitem');
    fireEvent.mouseEnter(li);
    fireEvent.click(screen.getByRole('button', { name: /delete task/i }));
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('persists the deletion to localStorage', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    ['Keep me', 'Delete me'].forEach((text) => {
      fireEvent.change(input, { target: { value: text } });
      fireEvent.keyDown(input, { key: 'Enter' });
    });
    const items = screen.getAllByRole('listitem');
    fireEvent.mouseEnter(items[1]);
    fireEvent.click(screen.getByRole('button', { name: 'Delete task: Delete me' }));
    const stored = JSON.parse(localStorage.getItem('taskflow-tasks')!);
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toBe('Keep me');
  });
});
```

### Project Structure After This Story Completes

```
taskflow/src/
├── main.tsx                 # unchanged
├── index.css                # unchanged (design tokens from 1.2)
├── App.tsx                  # MODIFY: add handleDelete, pass onDelete to TaskList
├── App.test.tsx             # MODIFY: add 4 deletion integration tests (new describe block)
├── types.ts                 # unchanged
├── storage.ts               # unchanged
├── storage.test.ts          # unchanged
├── setupTests.ts            # unchanged
├── TaskInput.tsx            # unchanged
├── TaskInput.test.tsx       # unchanged
├── TaskList.tsx             # MODIFY: add onDelete prop + pass-through to TaskItem
├── TaskList.test.tsx        # MODIFY: add onDelete={vi.fn()} to both existing render calls
├── TaskItem.tsx             # MODIFY: add onDelete, isHovered/isFocused state, ✕ button
└── TaskItem.test.tsx        # MODIFY: update all existing render calls + add 6 new tests
```

### Previous Story Intelligence (from Story 2.1 Code Review)

These are **critical carryover rules** — do not repeat these mistakes:

1. **Functional updater is mandatory**: `setTasks(prev => ...)` everywhere.
2. **`isInitialMount` ref guard stays**: Do NOT touch the `useRef`/`isInitialMount` pattern in `useEffect`.
3. **`vi` is a global**: Do NOT import it from vitest at file level (`globals: true`).
4. **`beforeEach` is a global**: Do not import it from vitest.
5. **Package manager is `pnpm`**: Never use `npm` or `yarn`.
6. **No `import React`**: `jsx: react-jsx` is configured.
7. **`TaskList.test.tsx` trap**: When adding `onDelete` to `TaskListProps`, the existing tests WILL fail (TypeScript missing prop). Fix both render calls immediately — this was the same pattern as the H1 fix in Story 2.1 code review (`TaskList.test.tsx` missing `onToggle` prop).
8. **Current test count is 35** (4 storage + 4 TaskInput + 2 TaskList + 10 TaskItem + 15 App). This story adds 10 new tests (TaskItem: +6, App: +4) + fixes 2 TaskList render calls + fixes all 10 TaskItem render calls. Expect ~45 total after completion.

### Git Intelligence Summary

- `90964fb` — Story 2.1 complete: TaskItem with checkbox, label, toggle logic, opacity/strikethrough styles. TaskList + App.tsx updated with onToggle plumbing. 13 new tests (10 unit + 3 integration), code review applied (H1: TaskList.test.tsx missing onToggle, M1/M2: ordering and persistence tests, L1: toHaveBeenCalledTimes). Total: 35 tests passing.
- `ebab809` — Story 1.3 complete: App.tsx useEffect + useRef guard + functional updater. 5 new persistence tests.
- `74af8a9` — Story 1.2 complete: TaskInput, TaskList, TaskItem, design tokens, 10 tests.
- `bc12585` — Story 1.1: scaffold, types.ts, storage.ts, setupTests.ts, 4 storage tests.

**Patterns confirmed across 4 stories:**
- Co-located tests (`TaskItem.test.tsx` next to `TaskItem.tsx`)
- Named function components and handlers
- Inline styles using CSS custom properties
- No React import in component files
- `pnpm` throughout
- `globals: true` in vitest — vi, beforeEach, describe, it, expect are all globals
- Functional updater pattern for all `setTasks` calls

### Current Source Code State (Verified by Reading Files)

**`App.tsx` current state** (post-Story 2.1):
- Imports: `useState, useEffect, useRef` from react
- Has `isInitialMount` ref guard in useEffect
- Has `handleAdd` (functional updater) and `handleToggle` (functional updater)
- Renders `<TaskList tasks={tasks} onToggle={handleToggle} />` — NO `onDelete` prop yet (must add)

**`TaskList.tsx` current state** (post-Story 2.1):
- `TaskListProps` has `{ tasks: Task[], onToggle: (id: string) => void }` — NO `onDelete` yet (must add)
- Passes `task={task} onToggle={onToggle}` to TaskItem — NO `onDelete` pass-through yet (must add)

**`TaskItem.tsx` current state** (post-Story 2.1):
- `TaskItemProps` has `{ task: Task, onToggle: (id: string) => void }` — NO `onDelete` yet
- Has checkbox, label, opacity/strikethrough styles — NO delete button, NO hover/focus state
- No `useState` import (must add for `isHovered` / `isFocused`)

**`TaskItem.test.tsx` current state**: 10 tests — all render calls use `onToggle={vi.fn()}` with no `onDelete` (all must be updated when prop is added)

**`TaskList.test.tsx` current state**: 2 tests — render calls use `onToggle={vi.fn()}` with no `onDelete` (both must be updated)

**`App.test.tsx` current state**: 15 tests in 3 describe blocks. Do NOT modify existing tests.

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 2.2] — User story + all 6 ACs (canonical)
- [Source: _bmad-output/planning-artifacts/epics.md#Additional Requirements (From UX)] — Delete affordance: hidden at rest, revealed on hover AND keyboard focus; `aria-label="Delete task: {task.text}"`; focus management after deletion (deferred to Story 3.1)
- [Source: _bmad-output/planning-artifacts/architecture.md#Frontend Architecture] — Component tree: `App → TaskList → TaskItem: task, onToggle, onDelete`
- [Source: _bmad-output/planning-artifacts/architecture.md#State Management Patterns] — Delete pattern: `tasks.filter(t => t.id !== id)` with functional updater
- [Source: _bmad-output/planning-artifacts/architecture.md#Naming Patterns] — `onDelete` callback name, `TaskItemProps` interface, named function declarations
- [Source: _bmad-output/planning-artifacts/architecture.md#Structure Patterns] — Flat src/, co-located tests, inline styles, no new CSS files
- [Source: _bmad-output/planning-artifacts/architecture.md#Enforcement Guidelines] — Anti-patterns to avoid
- [Source: _bmad-output/implementation-artifacts/2-1-task-completion-toggle.md#Dev Agent Record] — Code review H1 fix: TaskList.test.tsx missing prop; M1/M2 pattern for ordering and persistence tests

## Dev Agent Record

### Agent Model Used

claude-sonnet-4-6

### Debug Log References

(none)

### Completion Notes List

- Implemented `onDelete` prop in `TaskItem.tsx` with `isHovered`/`isFocused` state and `showDelete` derived value; ✕ button uses opacity to preserve tab order; `handleBlur` uses `relatedTarget` guard for flicker-free focus detection.
- Updated `TaskList.tsx` to accept and pass `onDelete` through to `TaskItem`.
- Added `handleDelete` to `App.tsx` using functional updater pattern (`prev.filter`); existing `useEffect` automatically persists deletion via `tasks` dependency — no second effect needed.
- Updated 2 render calls in `TaskList.test.tsx` to include `onDelete={vi.fn()}`.
- Updated all 10 existing `TaskItem.test.tsx` render calls + added 6 new tests (hide at rest, reveal on hover, hide on hover-end, onDelete called with id, correct aria-label, checkbox click does not trigger onDelete).
- Added `App — task deletion` describe block in `App.test.tsx` with 4 integration tests (remove task, preserve order, empty state, localStorage persistence).
- 45/45 tests passing, no regressions (was 35, now 45).

### Code Review Fixes Applied

- **H1** [`TaskItem.test.tsx`]: Added missing test `'reveals the delete button when row element has focus'` — fires `fireEvent.focus(li)` and asserts `opacity: 1`. AC#2 keyboard focus reveal now has coverage.
- **M1** [`TaskItem.tsx:59`]: Added `pointerEvents: showDelete ? 'auto' : 'none'` to delete button style — prevents invisible button from being clickable.
- **M2** [`TaskItem.tsx:55`]: Added `type="button"` to delete `<button>` — prevents accidental form submission if ever wrapped in a form.
- **M3** [`App.test.tsx`]: Updated all 4 deletion integration tests to assert `opacity: 0` before hover and `opacity: 1` after `fireEvent.mouseEnter` — hover reveal path is now actively validated in integration tests.
- 46/46 tests passing after review fixes.

### File List

- src/TaskItem.tsx
- src/TaskList.tsx
- src/App.tsx
- src/TaskItem.test.tsx
- src/TaskList.test.tsx
- src/App.test.tsx
- _bmad-output/implementation-artifacts/2-2-task-deletion.md
- _bmad-output/implementation-artifacts/sprint-status.yaml
