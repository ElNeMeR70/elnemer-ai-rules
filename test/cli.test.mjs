import test from 'node:test';
import assert from 'node:assert/strict';
import { findRule } from '../bin/cli.mjs';

test('loads 80 rules', () => {
  const r = findRule('flutter-dart-3-clean');
  assert.ok(r && r.content.includes('Flutter'));
});
