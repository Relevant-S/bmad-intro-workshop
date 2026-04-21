import { useState, useEffect, useRef } from 'react';
import type { Task } from './types';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';
import { loadTasks, saveTasks } from './storage';

const THEME_KEY = 'taskflow-theme';

function getInitialIsDark(): boolean {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === 'dark') return true;
  if (stored === 'light') return false;
  if (typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [isDark, setIsDark] = useState(getInitialIsDark);
  const isInitialMount = useRef(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key !== THEME_KEY || e.newValue == null) return;
      const nextDark = e.newValue === 'dark';
      setIsDark(nextDark);
      document.documentElement.classList.toggle('dark', nextDark);
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveTasks(tasks);
  }, [tasks]);

  function handleThemeToggle() {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    document.documentElement.classList.toggle('dark', newIsDark);
    localStorage.setItem(THEME_KEY, newIsDark ? 'dark' : 'light');
  }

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
      <header className="flex justify-end w-full mb-4">
        <button
          type="button"
          onClick={handleThemeToggle}
          aria-label="Toggle dark mode"
          style={{
            fontSize: 'var(--font-size-secondary)',
            color: 'var(--color-text-muted)',
            background: 'transparent',
            border: '1px solid var(--color-border)',
            padding: 'var(--space-xs) var(--space-sm)',
            borderRadius: 4,
            cursor: 'pointer',
          }}
          className="theme-toggle"
        >
          {isDark ? 'Light' : 'Dark'}
        </button>
      </header>
      <TaskInput onAdd={handleAdd} />
      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}

export default App;
