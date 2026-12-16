import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { SCENE_ACTIONS } from '../src/scenes.js';
import {
  OHMHOUR_STARTED_TRIGGER,
  refreshOhmHour,
  resetOhmHourState,
} from '../src/devices/ohmHour.js';
import { normalizeConfig } from '../src/config.js';

const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const config = normalizeConfig({ ohm_id: 'abc' });
const keysOf = (list) => (list ?? []).map((e) => e.key);

const withFetch = async (active, fn) => {
  const original = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(`<ohmhour><active>${active ? 'True' : 'False'}</active></ohmhour>`);
  try {
    return await fn();
  } finally {
    globalThis.fetch = original;
  }
};

test('refresh_ohmhour returns the declared outputs and fires no scene event', async () => {
  resetOhmHourState();
  const gladys = createFakeGladys();
  const outputs = await withFetch(true, () => SCENE_ACTIONS.refresh_ohmhour(gladys, { config }));
  assert.deepEqual(outputs, { active: true });
  const declared = keysOf(manifest.scene_actions.find((a) => a.key === 'refresh_ohmhour').outputs);
  for (const key of Object.keys(outputs)) assert.ok(declared.includes(key));
  assert.equal(gladys.fake.sceneEvents.length, 0);
});

test('trigger data only carries declared keys, device is an external_id', async () => {
  resetOhmHourState();
  const gladys = createFakeGladys();
  await withFetch(false, () => refreshOhmHour(gladys, config));
  await withFetch(true, () => refreshOhmHour(gladys, config));
  const [{ key, data }] = gladys.fake.sceneEvents;
  assert.equal(key, OHMHOUR_STARTED_TRIGGER);
  const trigger = manifest.scene_triggers.find((t) => t.key === key);
  const declared = [...keysOf(trigger.fields), ...keysOf(trigger.variables)];
  for (const k of Object.keys(data)) assert.ok(declared.includes(k), `${k} undeclared`);
  assert.match(data.device, /ohmhour/);
  resetOhmHourState();
});
