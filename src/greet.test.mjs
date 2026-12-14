import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from './greet.mjs';

test('greets by name', () => assert.equal(greet('Ada'), 'Hello, Ada!'));
test('greets the world without a name', () => {
  assert.equal(greet(''), 'Hello, world!');
  assert.equal(greet(), 'Hello, world!');
  assert.equal(greet(null), 'Hello, world!');
});
test('keeps a blank name', () => assert.equal(greet('  '), 'Hello,   !'));
