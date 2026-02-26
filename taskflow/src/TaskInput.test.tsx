import { render, screen, fireEvent } from '@testing-library/react';
import { TaskInput } from './TaskInput';

describe('TaskInput', () => {
  it('renders a text input with placeholder "Add a task..."', () => {
    render(<TaskInput onAdd={() => {}} />);
    expect(screen.getByPlaceholderText('Add a task...')).toBeInTheDocument();
  });

  it('calls onAdd with trimmed text when Enter is pressed', () => {
    const onAdd = vi.fn();
    render(<TaskInput onAdd={onAdd} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '  Buy milk  ' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onAdd).toHaveBeenCalledWith('Buy milk');
  });

  it('clears the input after submission', () => {
    render(<TaskInput onAdd={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Buy milk' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(input.value).toBe('');
  });

  it('does not call onAdd when Enter is pressed with empty or whitespace-only input', () => {
    const onAdd = vi.fn();
    render(<TaskInput onAdd={onAdd} />);
    const input = screen.getByRole('textbox');
    fireEvent.keyDown(input, { key: 'Enter' });
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onAdd).not.toHaveBeenCalled();
  });
});
