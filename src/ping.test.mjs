import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ping } from './ping.mjs';

test('answers pong', () => assert.equal(ping(), 'pong'));
test('declares no parameters', () => assert.equal(ping.length, 0));
