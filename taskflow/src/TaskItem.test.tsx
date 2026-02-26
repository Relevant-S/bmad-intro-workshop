import { render, screen, fireEvent } from '@testing-library/react';
import { TaskItem } from './TaskItem';

const openTask = { id: '1', text: 'Buy milk', completed: false };
const completedTask = { id: '2', text: 'Call dentist', completed: true };

describe('TaskItem', () => {
  it('renders the task text', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  it('renders an unchecked checkbox for an open task', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('renders a checked checkbox for a completed task', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('calls onToggle with task id when checkbox is clicked', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} onDelete={vi.fn()} />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('calls onToggle when Enter is pressed on the checkbox', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} onDelete={vi.fn()} />);
    fireEvent.keyDown(screen.getByRole('checkbox'), { key: 'Enter' });
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('applies strikethrough to task text when completed', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const span = screen.getByText('Call dentist');
    expect(span).toHaveStyle('text-decoration: line-through');
  });

  it('does not apply strikethrough to task text when open', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const span = screen.getByText('Buy milk');
    expect(span).toHaveStyle('text-decoration: none');
  });

  it('applies opacity 0.5 to the list item when completed', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const listItem = screen.getByRole('listitem');
    expect(listItem).toHaveStyle('opacity: 0.5');
  });

  it('does not apply reduced opacity when task is open', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const listItem = screen.getByRole('listitem');
    expect(listItem).toHaveStyle('opacity: 1');
  });

  it('calls onToggle when clicking the task text (label hit area)', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={openTask} onToggle={onToggle} onDelete={vi.fn()} />);
    fireEvent.click(screen.getByText('Buy milk'));
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('hides the delete button at rest (no hover, no focus)', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const deleteBtn = screen.getByRole('button', { name: /delete task/i });
    expect(deleteBtn).toHaveStyle('opacity: 0');
  });

  it('reveals the delete button on row hover', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const li = screen.getByRole('listitem');
    fireEvent.mouseEnter(li);
    const deleteBtn = screen.getByRole('button', { name: /delete task/i });
    expect(deleteBtn).toHaveStyle('opacity: 1');
  });

  it('reveals the delete button when row element has focus', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const li = screen.getByRole('listitem');
    const deleteBtn = screen.getByRole('button', { name: /delete task/i });
    expect(deleteBtn).toHaveStyle('opacity: 0');
    fireEvent.focus(li);
    expect(deleteBtn).toHaveStyle('opacity: 1');
  });

  it('hides the delete button when hover ends', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    const li = screen.getByRole('listitem');
    fireEvent.mouseEnter(li);
    fireEvent.mouseLeave(li);
    const deleteBtn = screen.getByRole('button', { name: /delete task/i });
    expect(deleteBtn).toHaveStyle('opacity: 0');
  });

  it('calls onDelete with task id when delete button is clicked', () => {
    const onDelete = vi.fn();
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={onDelete} />);
    const li = screen.getByRole('listitem');
    fireEvent.mouseEnter(li);
    fireEvent.click(screen.getByRole('button', { name: /delete task/i }));
    expect(onDelete).toHaveBeenCalledWith('1');
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it('delete button has correct aria-label', () => {
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Delete task: Buy milk' })).toBeInTheDocument();
  });

  it('clicking checkbox does not call onDelete', () => {
    const onDelete = vi.fn();
    render(<TaskItem task={openTask} onToggle={vi.fn()} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onDelete).not.toHaveBeenCalled();
  });
});
