import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CONFIG, normalizeConfig } from '../src/config.js';

test('normalizeConfig falls back to the defaults', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('normalizeConfig trims the ID and coerces the interval', () => {
  const config = normalizeConfig({ ohm_id: '  abc ', poll_frequency: '120' });
  assert.equal(config.ohm_id, 'abc');
  assert.equal(config.poll_frequency, 120);
});
