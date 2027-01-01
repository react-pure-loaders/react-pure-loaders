import { expect, test } from 'vitest';
import delay from '../src/utilities';

test.each([
  ['0.1s', 5, 1, '-0.40s'],
  ['.33s', 3, 0, '-0.99s'],
  ['0.12s', 3, 3, '0.00s'],
])('delay(%s, %i, %i) is %s', (interval, count, index, expected) => {
  expect(delay(interval, count, index)).toBe(expected);
});
