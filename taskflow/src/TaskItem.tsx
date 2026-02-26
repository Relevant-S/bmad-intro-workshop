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
