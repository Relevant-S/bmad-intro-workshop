import { describe, it, expect, vi, beforeEach } from 'vitest';
import { loadTasks, saveTasks } from './storage';
import type { Task } from './types';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('loadTasks', () => {
  it('returns [] when localStorage is empty', () => {
    expect(loadTasks()).toEqual([]);
  });

  it('returns parsed tasks when valid JSON is stored', () => {
    const tasks: Task[] = [
      { id: '1', text: 'Buy milk', completed: false },
      { id: '2', text: 'Walk dog', completed: true },
    ];
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
    expect(loadTasks()).toEqual(tasks);
  });

  it('returns [] and calls console.warn when JSON is malformed', () => {
    localStorage.setItem('taskflow-tasks', 'not-valid-json{{{');
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const result = loadTasks();
    expect(result).toEqual([]);
    expect(warnSpy).toHaveBeenCalledOnce();
  });
});

describe('saveTasks', () => {
  it('serializes tasks to localStorage under the correct key', () => {
    const tasks: Task[] = [{ id: '1', text: 'Test task', completed: false }];
    saveTasks(tasks);
    expect(localStorage.getItem('taskflow-tasks')).toBe(JSON.stringify(tasks));
  });
});
