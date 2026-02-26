import { render, screen, fireEvent } from '@testing-library/react';
import { TaskItem } from './TaskItem';

const openTask = { id: '1', text: 'Buy milk', completed: false };
const completedTask = { id: '2', text: 'Call dentist', completed: true };

describe('TaskItem', () => {
  it('renders the task text', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  it('renders an unchecked checkbox for an open task', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('renders a checked checkbox for a completed task', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('calls onToggle with task id when checkbox is clicked', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('calls onToggle when Enter is pressed on the checkbox', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} />);
    fireEvent.keyDown(screen.getByRole('checkbox'), { key: 'Enter' });
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('applies strikethrough to task text when completed', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} />);
    const span = screen.getByText('Call dentist');
    expect(span).toHaveStyle('text-decoration: line-through');
  });

  it('does not apply strikethrough to task text when open', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    const span = screen.getByText('Buy milk');
    expect(span).toHaveStyle('text-decoration: none');
  });

  it('applies opacity 0.5 to the list item when completed', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} />);
    const listItem = screen.getByRole('listitem');
    expect(listItem).toHaveStyle('opacity: 0.5');
  });

  it('does not apply reduced opacity when task is open', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} />);
    const listItem = screen.getByRole('listitem');
    expect(listItem).toHaveStyle('opacity: 1');
  });

  it('calls onToggle when clicking the task text (label hit area)', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} />);
    fireEvent.click(screen.getByText('Buy milk'));
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onToggle).toHaveBeenCalledWith('1');
  });
});
