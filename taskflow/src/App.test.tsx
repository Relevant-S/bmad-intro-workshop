import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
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
