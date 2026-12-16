import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { buildDiscoveredDevices, createPoller } from '../src/devices/index.js';
import {
  OHMHOUR_ENDED_TRIGGER,
  OHMHOUR_STARTED_TRIGGER,
  ohmHour,
  refreshOhmHour,
  resetOhmHourState,
} from '../src/devices/ohmHour.js';
import { normalizeConfig } from '../src/config.js';

const config = normalizeConfig({ ohm_id: 'abc' });
const reply = (active) => async () =>
  new Response(`<ohmhour><active>${active ? 'True' : 'False'}</active></ohmhour>`);

test('every feature carries name, min, max, read_only and has_feedback', async () => {
  const gladys = createFakeGladys();
  await gladys.publishDiscoveredDevices(buildDiscoveredDevices(gladys, config));
  for (const device of buildDiscoveredDevices(gladys, config)) {
    for (const f of device.features) {
      for (const key of ['name', 'min', 'max', 'read_only', 'has_feedback']) {
        assert.notEqual(f[key], undefined, `${f.external_id} lacks ${key}`);
      }
    }
  }
});

test('transitions fire one event, steady states none', async () => {
  resetOhmHourState();
  const gladys = createFakeGladys();
  await refreshOhmHour(gladys, config, { fetchImpl: reply(false) });
  assert.equal(gladys.fake.sceneEvents.length, 0, 'first read is no transition');
  await refreshOhmHour(gladys, config, { fetchImpl: reply(true) });
  await refreshOhmHour(gladys, config, { fetchImpl: reply(true) });
  await refreshOhmHour(gladys, config, { fetchImpl: reply(false) });
  assert.deepEqual(
    gladys.fake.sceneEvents.map((e) => e.key),
    [OHMHOUR_STARTED_TRIGGER, OHMHOUR_ENDED_TRIGGER],
  );
  assert.equal(gladys.fake.states.at(-1).state, 0);
  resetOhmHourState();
});

test('emitEvents: false publishes the state but fires nothing', async () => {
  resetOhmHourState();
  const gladys = createFakeGladys();
  await refreshOhmHour(gladys, config, { fetchImpl: reply(false) });
  await refreshOhmHour(gladys, config, { emitEvents: false, fetchImpl: reply(true) });
  assert.equal(gladys.fake.states.at(-1).state, 1);
  assert.equal(gladys.fake.sceneEvents.length, 0);
  resetOhmHourState();
});

test('onPoll skips when no ID is configured', async () => {
  const gladys = createFakeGladys();
  await ohmHour.onPoll(gladys, normalizeConfig());
  assert.equal(gladys.fake.states.length, 0);
});

test('the poller routes to the device and skips polls before the interval', async () => {
  const gladys = createFakeGladys();
  const device = { external_id: ohmHour.deviceExternalId(gladys) };
  const poll = createPoller();
  const cfg = normalizeConfig({ poll_frequency: 300 });
  const original = ohmHour.onPoll;
  let reads = 0;
  ohmHour.onPoll = async () => {
    reads += 1;
  };
  try {
    assert.equal(await poll(gladys, device, cfg), true);
    assert.equal(await poll(gladys, device, cfg), false);
    assert.equal(reads, 1);
  } finally {
    ohmHour.onPoll = original;
  }
});
