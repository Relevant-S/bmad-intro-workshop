import { useState, useEffect, useRef } from 'react';
import type { Task } from './types';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';
import { loadTasks, saveTasks } from './storage';

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveTasks(tasks);
  }, [tasks]);

  function handleAdd(text: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTasks(prev => [...prev, newTask]);
  }

  return (
    <div className="app-container">
      <TaskInput onAdd={handleAdd} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
