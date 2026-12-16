import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateWidgetContent } from '@gladysassistant/integration-sdk';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { buildDiscoveredDevices } from '../src/devices/index.js';
import { resetOhmHourState } from '../src/devices/ohmHour.js';
import { OHMHOUR_STATUS_WIDGET, WIDGETS, refreshWidgets } from '../src/widgets.js';
import { normalizeConfig } from '../src/config.js';

const gladys = createFakeGladys();
const config = normalizeConfig({ ohm_id: 'abc' });
const widget = WIDGETS[OHMHOUR_STATUS_WIDGET];
const getContent = () =>
  widget.get(gladys, { settings: {}, language: 'en', units: 'metric', config });

test('the content is rendered exactly as sent', async () => {
  assert.deepEqual(validateWidgetContent(await getContent()), []);
});

test('the live tile references a published feature', async () => {
  const featureIds = new Set(
    buildDiscoveredDevices(gladys, config).flatMap((d) => d.features.map((f) => f.external_id)),
  );
  const tiles = (await getContent()).components.filter((c) => c.device_feature);
  assert.ok(tiles.length > 0);
  for (const tile of tiles) assert.ok(featureIds.has(tile.device_feature));
});

test('the refresh button reads OhmConnect and answers a toast', async () => {
  resetOhmHourState();
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response('<ohmhour><active>True</active></ohmhour>');
  try {
    const toast = await widget.action(gladys, { actionKey: 'refresh', params: {}, config });
    assert.ok(toast.en);
  } finally {
    globalThis.fetch = original;
  }
  await assert.rejects(widget.action(gladys, { actionKey: 'nope', params: {}, config }), /Unknown/);
});

test('refreshWidgets nudges every widget', () => {
  refreshWidgets(gladys);
});
