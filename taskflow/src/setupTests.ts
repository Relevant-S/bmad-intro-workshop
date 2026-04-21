import '@testing-library/jest-dom';
import { vi } from 'vitest';

const noop = () => {};
const matchMediaStub = vi.fn((query: string) => ({
  matches: false,
  addListener: noop,
  removeListener: noop,
  addEventListener: noop,
  removeEventListener: noop,
  dispatchEvent: noop,
  media: query,
}));
Object.defineProperty(window, 'matchMedia', { value: matchMediaStub, writable: true });
