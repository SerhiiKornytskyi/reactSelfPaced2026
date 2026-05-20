import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'node:util';

Object.assign(globalThis, { TextDecoder, TextEncoder });

if (!globalThis.fetch) {
  globalThis.fetch = jest.fn();
}

afterEach(() => {
  jest.restoreAllMocks();
});
