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
