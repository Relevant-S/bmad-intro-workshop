import { render, screen } from '@testing-library/react';
import { TaskList } from './TaskList';
import type { Task } from './types';

describe('TaskList', () => {
  it('renders nothing when tasks array is empty', () => {
    const { container } = render(<TaskList tasks={[]} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders tasks in creation order (first added at top, newest at bottom)', () => {
    const tasks: Task[] = [
      { id: '1', text: 'First task', completed: false },
      { id: '2', text: 'Second task', completed: false },
      { id: '3', text: 'Third task', completed: false },
    ];
    render(<TaskList tasks={tasks} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('First task');
    expect(items[1]).toHaveTextContent('Second task');
    expect(items[2]).toHaveTextContent('Third task');
  });
});
