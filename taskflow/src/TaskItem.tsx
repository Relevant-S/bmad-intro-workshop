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
