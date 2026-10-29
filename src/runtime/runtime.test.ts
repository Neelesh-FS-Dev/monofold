import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getPageRuntime } from './runtime.ts';

test('unknown URLs use the 404 page runtime', () => {
  assert.equal(getPageRuntime('/no-such-page'), getPageRuntime('/404'));
});

test('known URLs use their own runtime, with or without a trailing slash', () => {
  assert.equal(getPageRuntime('/pricing/'), getPageRuntime('/pricing'));
  assert.notEqual(getPageRuntime('/pricing'), getPageRuntime('/404'));
});
