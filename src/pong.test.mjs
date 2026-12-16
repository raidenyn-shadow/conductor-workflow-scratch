import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pong } from './pong.mjs';

test('pong answers ping', () => assert.equal(pong(), 'ping'));
test('pong declares no parameters', () => assert.equal(pong.length, 0));
