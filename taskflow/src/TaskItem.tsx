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
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task: ${task.text}`}
        style={{
          opacity: showDelete ? 1 : 0,
          pointerEvents: showDelete ? 'auto' : 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: 'var(--font-size-task)',
          color: 'var(--color-delete)',
          padding: '0 var(--space-sm)',
          lineHeight: 1,
        }}
      >
        ✕
      </button>
    </li>
  );
}
