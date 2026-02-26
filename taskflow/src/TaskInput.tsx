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
        boxSizing: 'border-box',
        fontSize: 'var(--font-size-input)',
        border: '1px solid var(--color-border)',
        padding: 'var(--space-md)',
      }}
    />
  );
}
