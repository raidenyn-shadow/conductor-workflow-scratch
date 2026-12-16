import assert from 'node:assert/strict';
import { test } from 'node:test';
import { triple } from './triple.mjs';

test('triples a positive number', () => assert.equal(triple(4), 12));
test('triples zero', () => assert.equal(triple(0), 0));
test('triples a negative number', () => assert.equal(triple(-2), -6));
test('triples a fraction', () => assert.equal(triple(1.5), 4.5));
