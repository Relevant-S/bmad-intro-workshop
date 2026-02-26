import { useState } from 'react';
import type { Task } from './types';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  function handleAdd(text: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="app-container">
      <TaskInput onAdd={handleAdd} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
