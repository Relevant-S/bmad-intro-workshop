import { render, screen } from '@testing-library/react';
import { TaskItem } from './TaskItem';

describe('TaskItem', () => {
  it('renders the task text', () => {
    render(<TaskItem task={{ id: '1', text: 'Buy milk', completed: false }} />);
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });
});
