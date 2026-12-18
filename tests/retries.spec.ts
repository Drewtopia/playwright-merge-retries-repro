import { expect, test } from '@playwright/test';

test('assertion failure: no rule retries it', () => {
  expect(1).toBe(2);
});

test('crash-like failure: retried twice', () => {
  throw new Error('Target crashed');
});
