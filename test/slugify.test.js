import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../index.js';

test('slugify makes a URL slug', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world');
  assert.equal(slugify('  Crème brûlée  '), 'creme-brulee');
  assert.equal(slugify('---'), '');
});
