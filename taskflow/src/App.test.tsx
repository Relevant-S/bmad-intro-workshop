import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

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
    expect(document.activeElement).toBe(input);
  });

  it('does not add an empty task on Enter', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.queryByRole('listitem')).toBeNull();
  });

  it('adds multiple tasks in creation order', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'First task' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    fireEvent.change(input, { target: { value: 'Second task' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    fireEvent.change(input, { target: { value: 'Third task' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('First task');
    expect(items[1]).toHaveTextContent('Second task');
    expect(items[2]).toHaveTextContent('Third task');
  });

  it('shows only input when no tasks exist', () => {
    render(<App />);
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });
});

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
    const existingTasks = [{ id: '1', text: 'Existing task', completed: false }];
    localStorage.setItem('taskflow-tasks', JSON.stringify(existingTasks));
    render(<App />);
    expect(screen.getByText('Existing task')).toBeInTheDocument();
  });

  it('shows empty state when localStorage is empty', () => {
    render(<App />);
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('shows empty state when localStorage contains malformed JSON', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    localStorage.setItem('taskflow-tasks', 'not-valid-json{{{');
    render(<App />);
    expect(warnSpy).toHaveBeenCalled();
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    warnSpy.mockRestore();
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

  it('restores completed state from localStorage on mount (simulates page refresh)', () => {
    const tasks = [
      { id: '1', text: 'Already done', completed: true },
      { id: '2', text: 'Still open', completed: false },
    ];
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
    render(<App />);
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();
  });

  it('completed task remains in original position after toggle (AC #4)', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    ['First task', 'Second task', 'Third task'].forEach(text => {
      fireEvent.change(input, { target: { value: text } });
      fireEvent.keyDown(input, { key: 'Enter' });
    });
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('First task');
    expect(items[1]).toHaveTextContent('Second task');
    expect(items[2]).toHaveTextContent('Third task');
    expect(checkboxes[1]).toBeChecked();
  });
});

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
    const deleteBtn = screen.getByRole('button', { name: /delete task/i });
    expect(deleteBtn).toHaveStyle('opacity: 0');
    fireEvent.mouseEnter(li);
    expect(deleteBtn).toHaveStyle('opacity: 1');
    fireEvent.click(deleteBtn);
    expect(screen.queryByText('Task to delete')).toBeNull();
    expect(screen.queryByRole('listitem')).toBeNull();
  });

  it('deleting one task preserves order of remaining tasks', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    ['First', 'Second', 'Third'].forEach(text => {
      fireEvent.change(input, { target: { value: text } });
      fireEvent.keyDown(input, { key: 'Enter' });
    });
    const items = screen.getAllByRole('listitem');
    const secondDeleteBtn = screen.getByRole('button', { name: 'Delete task: Second' });
    expect(secondDeleteBtn).toHaveStyle('opacity: 0');
    fireEvent.mouseEnter(items[1]); // hover second task
    expect(secondDeleteBtn).toHaveStyle('opacity: 1');
    fireEvent.click(secondDeleteBtn);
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
    const deleteBtn = screen.getByRole('button', { name: /delete task/i });
    expect(deleteBtn).toHaveStyle('opacity: 0');
    fireEvent.mouseEnter(li);
    expect(deleteBtn).toHaveStyle('opacity: 1');
    fireEvent.click(deleteBtn);
    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('persists the deletion to localStorage', () => {
    render(<App />);
    const input = screen.getByRole('textbox');
    ['Keep me', 'Delete me'].forEach(text => {
      fireEvent.change(input, { target: { value: text } });
      fireEvent.keyDown(input, { key: 'Enter' });
    });
    const items = screen.getAllByRole('listitem');
    const deleteBtn = screen.getByRole('button', { name: 'Delete task: Delete me' });
    expect(deleteBtn).toHaveStyle('opacity: 0');
    fireEvent.mouseEnter(items[1]);
    expect(deleteBtn).toHaveStyle('opacity: 1');
    fireEvent.click(deleteBtn);
    const stored = JSON.parse(localStorage.getItem('taskflow-tasks')!);
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toBe('Keep me');
  });
});

describe('App — theme toggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('applies dark class when taskflow-theme is "dark" on load', () => {
    localStorage.setItem('taskflow-theme', 'dark');
    render(<App />);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('does not apply dark class when taskflow-theme is "light" on load', () => {
    localStorage.setItem('taskflow-theme', 'light');
    render(<App />);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('follows system preference when no stored theme', () => {
    const noop = () => {};
    const originalMatchMedia = window.matchMedia;
    try {
      window.matchMedia = (query: string) =>
        ({
          matches: query === '(prefers-color-scheme: dark)',
          addListener: noop,
          removeListener: noop,
          addEventListener: noop,
          removeEventListener: noop,
          dispatchEvent: noop,
          media: query,
        }) as unknown as MediaQueryList;
      render(<App />);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('switches to dark and persists when toggle is clicked in light mode', () => {
    localStorage.setItem('taskflow-theme', 'light');
    render(<App />);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    const toggle = screen.getByRole('button', { name: /toggle dark mode/i });
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('taskflow-theme')).toBe('dark');
  });

  it('switches to light and persists when toggle is clicked in dark mode', () => {
    localStorage.setItem('taskflow-theme', 'dark');
    render(<App />);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    const toggle = screen.getByRole('button', { name: /toggle dark mode/i });
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('taskflow-theme')).toBe('light');
  });
});
