# Story 1.2: Task Capture Interface

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to type a task and press Enter to immediately see it in my list,
so that I can capture thoughts with zero friction.

## Acceptance Criteria

1. **Given** I open TaskFlow,
   **When** the page loads,
   **Then** the task input field is auto-focused with cursor blinking, ready to type

2. **Given** the input is focused,
   **When** I type task text and press Enter,
   **Then** the task appears at the bottom of the list instantly with no animation or delay

3. **Given** a task is submitted,
   **When** the task is added to the list,
   **Then** the input field clears and retains focus so I can immediately type another task

4. **Given** the input field is empty,
   **When** I press Enter,
   **Then** nothing happens — silent no-op with no error message or validation UI

5. **Given** I have added multiple tasks,
   **When** I view the list,
   **Then** tasks appear in creation order with the most recently added at the bottom

6. **Given** there are no tasks,
   **When** I view the app,
   **Then** only the focused input is shown — no "no tasks yet" message, no placeholder list items

7. **Given** the layout renders,
   **When** I view the page,
   **Then** content is centered with ~600px max-width, `--space-xl` (48px) horizontal margins, and the design tokens from the UX spec are applied (`--color-text`, `--font-size-input`, `--font-size-task`, `--color-bg`, `--color-border`)

## Tasks / Subtasks

- [x] Task 1: Add CSS design tokens to `index.css` (AC: #7)
  - [x] Add all 5 color tokens as CSS custom properties under `:root`
  - [x] Add all 6 typography tokens as CSS custom properties under `:root`
  - [x] Add all 5 spacing tokens as CSS custom properties under `:root`
  - [x] Add base body styles: `font-family: var(--font-family)`, `background-color: var(--color-bg)`, `color: var(--color-text)`

- [x] Task 2: Create `TaskInput.tsx` component (AC: #1, #2, #3, #4)
  - [x] Define `TaskInputProps` interface: `{ onAdd: (text: string) => void }`
  - [x] Use `useState<string>('')` for input value tracking
  - [x] Add `autoFocus` attribute on `<input>` for page-load auto-focus
  - [x] Handle `onKeyDown`: if `key === 'Enter'` and `value.trim() !== ''`, call `onAdd(value.trim())`, then clear value; if empty, silent no-op
  - [x] Add `aria-label="Add a task"` and `placeholder="Add a task..."` to input
  - [x] Style with `--font-size-input` (16px) and `--color-border` for border
  - [x] Write `TaskInput.test.tsx` co-located (4 tests below)

- [x] Task 3: Create minimal `TaskItem.tsx` component (display only, no toggle/delete — Epic 2)
  - [x] Define `TaskItemProps` interface: `{ task: Task }`
  - [x] Render `<li>` with task text styled at `--font-size-task`
  - [x] Write `TaskItem.test.tsx` co-located (1 test: renders task text)

- [x] Task 4: Create `TaskList.tsx` component (AC: #5, #6)
  - [x] Define `TaskListProps` interface: `{ tasks: Task[] }`
  - [x] If `tasks.length === 0`, return `null` (no empty-state UI)
  - [x] Render `<ul>` containing `<TaskItem key={task.id} task={task} />` for each task
  - [x] Write `TaskList.test.tsx` co-located (2 tests: renders list in order, empty list renders nothing)

- [x] Task 5: Update `App.tsx` with full state, layout, and composition (AC: #1–#7)
  - [x] Import `useState` from react
  - [x] Import `Task` from `./types`
  - [x] Import `TaskInput` and `TaskList`
  - [x] Initialize state: `const [tasks, setTasks] = useState<Task[]>([])`
  - [x] Implement `handleAdd`: create `Task { id: crypto.randomUUID(), text, completed: false }`, call `setTasks([...tasks, newTask])`
  - [x] Render layout: centered container with `max-width: 600px`, `padding: 0 var(--space-xl)` (reduces to `--space-md` below 480px)
  - [x] Render `<TaskInput onAdd={handleAdd} />` above `<TaskList tasks={tasks} />`
  - [x] Write `App.test.tsx` co-located (integration: type+Enter adds task to list)

## Dev Notes

### Critical Architecture Rules (MUST FOLLOW — No Exceptions)

- **Flat `src/` structure** — no `components/`, `hooks/`, or `utils/` subdirectories. All new files go directly in `src/`.
- **Named function declarations only** — `function TaskInput(props: TaskInputProps)`, NEVER `const TaskInput: React.FC = ...`
- **Props interfaces inline** — `interface TaskInputProps` defined in the same file, immediately above the component
- **Callback prop naming** — `on` prefix + verb: `onAdd`. Consistent with `onToggle`, `onDelete` that will follow in Epic 2.
- **Immutable state updates** — use spread: `setTasks([...tasks, newTask])`. Never mutate the array.
- **ID generation** — `crypto.randomUUID()` in App.tsx. No external uuid library. No helper function — inline it.
- **No React import needed** — `jsx: react-jsx` in `tsconfig.app.json` means no `import React from 'react'`
- **Co-located tests** — `TaskInput.test.tsx` lives at `src/TaskInput.test.tsx`, next to `src/TaskInput.tsx`
- **No localStorage in this story** — Story 1.3 handles persistence. `useState([])` only in this story.
- **No toggle/delete in this story** — TaskItem renders text ONLY. Checkbox and delete button are Epic 2 scope.
- **`STORAGE_KEY` usage** — Do NOT use `storage.ts` in this story. That belongs to Story 1.3.

### Project Structure After This Story Completes

```
taskflow/src/
├── main.tsx                 # unchanged
├── index.css                # ADD: CSS custom properties / design tokens
├── App.tsx                  # REPLACE: full state management + layout
├── App.test.tsx             # NEW: integration tests
├── types.ts                 # unchanged
├── storage.ts               # unchanged (used in Story 1.3)
├── storage.test.ts          # unchanged
├── setupTests.ts            # unchanged
├── TaskInput.tsx            # NEW: task capture input
├── TaskInput.test.tsx       # NEW
├── TaskList.tsx             # NEW: list container
├── TaskList.test.tsx        # NEW
├── TaskItem.tsx             # NEW: single task row (minimal, display only)
└── TaskItem.test.tsx        # NEW
```

### CSS Design Tokens — Complete Spec

Add these under `:root` in `src/index.css`, AFTER the `@import "tailwindcss";` line:

```css
@import "tailwindcss";

:root {
  /* Colors */
  --color-text: #1a1a1a;
  --color-text-muted: #888888;
  --color-bg: #ffffff;
  --color-border: #e0e0e0;
  --color-accent: #2563eb;

  /* Typography */
  --font-family: system-ui, -apple-system, sans-serif;
  --font-size-input: 16px;
  --font-size-task: 15px;
  --font-size-secondary: 13px;
  --line-height: 1.5;
  --font-weight-normal: 400;

  /* Spacing (base unit: 8px) */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 48px;
}

body {
  font-family: var(--font-family);
  background-color: var(--color-bg);
  color: var(--color-text);
  line-height: var(--line-height);
  font-weight: var(--font-weight-normal);
}
```

### Complete Component Implementations (Reference Patterns)

**`src/App.tsx` (complete pattern):**
```tsx
import { useState } from 'react';
import type { Task } from './types';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  function handleAdd(text: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      padding: '0 var(--space-xl)',
    }}>
      <TaskInput onAdd={handleAdd} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
```

**`src/TaskInput.tsx` (complete pattern):**
```tsx
import { useState } from 'react';

interface TaskInputProps {
  onAdd: (text: string) => void;
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState('');

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && value.trim() !== '') {
      onAdd(value.trim());
      setValue('');
    }
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="Add a task..."
      aria-label="Add a task"
      autoFocus
      style={{
        width: '100%',
        fontSize: 'var(--font-size-input)',
        border: '1px solid var(--color-border)',
        padding: 'var(--space-md)',
      }}
    />
  );
}
```

**`src/TaskList.tsx` (complete pattern):**
```tsx
import type { Task } from './types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) return null;

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 'var(--space-lg) 0 0 0' }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
```

**`src/TaskItem.tsx` (Story 1.2 scope — display only):**
```tsx
import type { Task } from './types';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  return (
    <li style={{
      fontSize: 'var(--font-size-task)',
      padding: 'var(--space-sm) 0',
    }}>
      {task.text}
    </li>
  );
}
```

### Required Test Coverage

**`src/TaskInput.test.tsx`:**
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskInput } from './TaskInput';

describe('TaskInput', () => {
  it('renders a text input with placeholder "Add a task..."', () => {
    render(<TaskInput onAdd={() => {}} />);
    expect(screen.getByPlaceholderText('Add a task...')).toBeInTheDocument();
  });

  it('calls onAdd with trimmed text when Enter is pressed', () => {
    const onAdd = vi.fn();
    render(<TaskInput onAdd={onAdd} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '  Buy milk  ' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onAdd).toHaveBeenCalledWith('Buy milk');
  });

  it('clears the input after submission', () => {
    render(<TaskInput onAdd={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Buy milk' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(input.value).toBe('');
  });

  it('does not call onAdd when Enter is pressed with empty or whitespace-only input', () => {
    const onAdd = vi.fn();
    render(<TaskInput onAdd={onAdd} />);
    const input = screen.getByRole('textbox');
    fireEvent.keyDown(input, { key: 'Enter' });
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onAdd).not.toHaveBeenCalled();
  });
});
```

**`src/TaskList.test.tsx`:**
```tsx
import { render, screen } from '@testing-library/react';
import { TaskList } from './TaskList';
import type { Task } from './types';

describe('TaskList', () => {
  it('renders nothing when tasks array is empty', () => {
    const { container } = render(<TaskList tasks={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders tasks in creation order (first added at top, newest at bottom)', () => {
    const tasks: Task[] = [
      { id: '1', text: 'First task', completed: false },
      { id: '2', text: 'Second task', completed: false },
      { id: '3', text: 'Third task', completed: false },
    ];
    render(<TaskList tasks={tasks} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('First task');
    expect(items[1]).toHaveTextContent('Second task');
    expect(items[2]).toHaveTextContent('Third task');
  });
});
```

**`src/TaskItem.test.tsx`:**
```tsx
import { render, screen } from '@testing-library/react';
import { TaskItem } from './TaskItem';

describe('TaskItem', () => {
  it('renders the task text', () => {
    render(<TaskItem task={{ id: '1', text: 'Buy milk', completed: false }} />);
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });
});
```

**`src/App.test.tsx`:**
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('adds a task to the list when Enter is pressed in the input', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Buy milk' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  it('clears and retains focus on input after task is added', () => {
    render(<App />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Buy milk' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(input.value).toBe('');
  });

  it('does not add an empty task on Enter', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.queryByRole('listitem')).toBeNull();
  });
});
```

### Previous Story Intelligence (from Story 1.1)

These debug notes from Story 1.1 are **CRITICAL** for this story — do not repeat these mistakes:

1. **`import { defineConfig } from 'vitest/config'`** — vite.config.ts already uses this (NOT from `'vite'`). Do NOT change this import. The Vitest v4 `test` block TypeScript support requires `vitest/config`.

2. **`globals: true` in test config is REQUIRED** — `@testing-library/jest-dom` calls `expect.extend()` at module load time in setupFiles. Without `globals: true`, `expect` is not in scope → `ReferenceError: expect is not defined`. The current `vite.config.ts` already has this. Do NOT remove it.

3. **Package manager is `pnpm`** — use `pnpm` throughout, not `npm`.

4. **No `import React`** — `tsx: react-jsx` means no React import needed in any component file.

5. **`vite.config.ts` is already correct** — do not modify it for this story.

### Existing File State (Story 1.1 Output)

```
src/App.tsx         → minimal placeholder: function App() { return <div>TaskFlow</div>; }
src/index.css       → @import "tailwindcss"; // empty otherwise
src/types.ts        → Task interface (id, text, completed) — do not modify
src/storage.ts      → loadTasks() + saveTasks() — do not use in this story
src/storage.test.ts → 4 tests, all passing — do not modify
src/setupTests.ts   → import '@testing-library/jest-dom' — do not modify
```

### Layout Responsive Behavior

The `--space-xl` (48px) horizontal margins should reduce to `--space-md` (16px) below 480px.
This can be done in index.css with a media query:

```css
@media (max-width: 480px) {
  /* Applied via class or custom property override on the container */
}
```

Or inline on the App container div:
```tsx
// The simplest approach — add a CSS class and handle in index.css
<div className="app-container">
```

Either approach is acceptable for this story. Use whichever is cleaner. The architecture does not mandate a specific responsive implementation approach.

### Focus: `autoFocus` vs `useRef`

The `autoFocus` HTML attribute on `<input>` is sufficient for the page-load auto-focus requirement (AC #1). No `useRef` + `useEffect` needed — that's an over-engineering anti-pattern for this simple case. If `autoFocus` causes issues with test rendering (it won't in jsdom), use `ref.current?.focus()` in a `useEffect` — but only if needed.

### Project Context References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.2] — Acceptance criteria (canonical)
- [Source: _bmad-output/planning-artifacts/architecture.md#Frontend Architecture] — Component boundaries, state ownership, data flow
- [Source: _bmad-output/planning-artifacts/architecture.md#Implementation Patterns] — Naming, structure, format, and anti-patterns
- [Source: _bmad-output/planning-artifacts/architecture.md#Project Structure & Boundaries] — File names, locations, test co-location
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md#Design System Foundation] — Color, typography, spacing tokens
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md#Component Strategy] — TaskInput, TaskList, TaskItem specs
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md#UX Consistency Patterns] — Focus management rules
- [Source: _bmad-output/implementation-artifacts/1-1-project-scaffold-and-data-foundation.md#Debug Log References] — vitest/config import + globals:true requirement

## Dev Agent Record

### Agent Model Used

claude-sonnet-4-6

### Debug Log References

No issues encountered. All tests passed on first run (14/14).

### Completion Notes List

- Task 1: Added all CSS design tokens (5 color, 6 typography, 5 spacing) and base body styles to `src/index.css` under `:root`
- Task 2: Created `src/TaskInput.tsx` with `autoFocus`, `onKeyDown` Enter handler (trim + no-op on empty), `useState` for value, aria-label, placeholder, design token styles. 4 tests all passing.
- Task 3: Created `src/TaskItem.tsx` — display-only `<li>` with `--font-size-task`. 1 test passing.
- Task 4: Created `src/TaskList.tsx` — returns `null` when empty, renders `<ul>` of `<TaskItem>` in order. 2 tests passing.
- Task 5: Updated `src/App.tsx` — `useState<Task[]>`, `handleAdd` with `crypto.randomUUID()`, centered layout with `max-width: 600px` and `--space-xl` padding, composes `TaskInput` + `TaskList`. 3 integration tests passing.
- Total: 14 tests (4 existing + 10 new), 0 regressions.

### Code Review Record (claude-sonnet-4-6)

**Issues Fixed (5):**
- H1: Added `boxSizing: 'border-box'` to `TaskInput.tsx` input style — prevents overflow with `width: 100%` + padding
- H2: Added `expect(document.activeElement).toBe(input)` to AC3 focus-retention test in `App.test.tsx`
- M1: Moved layout styles to `.app-container` CSS class in `index.css` with `@media (max-width: 480px)` reducing padding from `--space-xl` to `--space-md`; updated `App.tsx` to use `className="app-container"`
- M2: Added integration test for AC5 — multiple tasks added in creation order
- M3: Added integration test for AC6 — empty state shows only input, no list

**Total after review:** 16 tests (4 existing storage + 12 new), 0 regressions.

### File List

- taskflow/src/index.css (modified)
- taskflow/src/App.tsx (modified)
- taskflow/src/App.test.tsx (new)
- taskflow/src/TaskInput.tsx (new)
- taskflow/src/TaskInput.test.tsx (new)
- taskflow/src/TaskItem.tsx (new)
- taskflow/src/TaskItem.test.tsx (new)
- taskflow/src/TaskList.tsx (new)
- taskflow/src/TaskList.test.tsx (new)
- _bmad-output/implementation-artifacts/sprint-status.yaml (modified)
