import assert from 'node:assert/strict';
import { test } from 'node:test';
import { farewell } from './farewell.mjs';

test('says goodbye by name', () => assert.equal(farewell('Ada'), 'Goodbye, Ada!'));
test('says goodbye to the world without a name', () => {
  assert.equal(farewell(''), 'Goodbye, world!');
  assert.equal(farewell(), 'Goodbye, world!');
  assert.equal(farewell(null), 'Goodbye, world!');
});
test('keeps a blank name', () => assert.equal(farewell('  '), 'Goodbye,   !'));
