// -----------------------------------------------------------------------------
// Device type: OHMHOUR indicator.
// One binary sensor: 1 while an OhmHour (demand response event) is active.
// Polled; every transition fires a scene trigger.
// -----------------------------------------------------------------------------

import {
  createLogger,
  DEVICE_FEATURE_CATEGORIES,
  DEVICE_FEATURE_TYPES,
  DEVICE_POLL_FREQUENCIES,
} from '@gladysassistant/integration-sdk';
import { fetchOhmHour } from '../ohmconnect.js';

const DEVICE_TYPE = 'ohmhour';
const logger = createLogger({ name: DEVICE_TYPE });

// One OhmConnect account per integration: the platform has no per-device id,
// so the id is a constant. Never change it: Gladys keys history on it.
const PLATFORM_DEVICE_ID = 'ohmhour';
const FEATURE = { ACTIVE: 'active' };

// Scene trigger keys, as declared in the manifest. Keys are forever.
export const OHMHOUR_STARTED_TRIGGER = 'ohmhour_started';
export const OHMHOUR_ENDED_TRIGGER = 'ohmhour_ended';

// Last state seen by the poller (null = unknown, e.g. just after a start).
let lastActive = null;

/** Forget the last seen state (tests, and a changed OhmConnect ID). */
export function resetOhmHourState() {
  lastActive = null;
}

/**
 * Read OhmConnect and publish the state.
 * `emitEvents: false` is for scene actions and manifest buttons: a scene action
 * must never fire a scene event, and leaving `lastActive` untouched lets the
 * next poll still announce the transition.
 */
export async function refreshOhmHour(gladys, config, { emitEvents = true, fetchImpl } = {}) {
  const ids = gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID);
  const active = await fetchOhmHour(config.ohm_id, fetchImpl);
  await gladys.publishState(ids.feature(FEATURE.ACTIVE), active ? 1 : 0);
  if (emitEvents) {
    const changed = lastActive !== null && lastActive !== active;
    lastActive = active;
    if (changed) {
      logger.info(`OhmHour ${active ? 'started' : 'ended'}`);
      // `device` is the filter of the trigger, `time` a variable for the scene.
      await gladys.publishSceneEvent(active ? OHMHOUR_STARTED_TRIGGER : OHMHOUR_ENDED_TRIGGER, {
        device: ids.device,
        time: new Date().toISOString(),
      });
    }
  }
  return active;
}

export const ohmHour = {
  key: DEVICE_TYPE,
  sceneTriggers: [OHMHOUR_STARTED_TRIGGER, OHMHOUR_ENDED_TRIGGER],

  deviceExternalId(gladys) {
    return gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID).device;
  },

  buildDevice(gladys) {
    const ids = gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID);
    return {
      name: 'OhmHour',
      external_id: ids.device,
      should_poll: true,
      // Read once a minute at most; the user's interval is applied by the poller.
      poll_frequency: DEVICE_POLL_FREQUENCIES.EVERY_MINUTES,
      features: [
        {
          name: 'OhmHour active',
          external_id: ids.feature(FEATURE.ACTIVE),
          category: DEVICE_FEATURE_CATEGORIES.SWITCH,
          type: DEVICE_FEATURE_TYPES.SWITCH.BINARY,
          min: 0,
          max: 1,
          read_only: true,
          has_feedback: false,
          keep_history: true,
        },
      ],
    };
  },

  // Manifest button: check the connection and the OhmConnect ID.
  actions: {
    async test_connection(gladys, { config }) {
      logger.info('Action test_connection');
      const active = await refreshOhmHour(gladys, config, { emitEvents: false });
      return active
        ? {
            en: 'Connection OK: an OhmHour is active right now.',
            fr: 'Connexion OK : une OhmHour est active en ce moment.',
            de: 'Verbindung OK: Gerade ist eine OhmHour aktiv.',
            es: 'Conexión correcta: hay una OhmHour activa ahora.',
          }
        : {
            en: 'Connection OK: no OhmHour right now.',
            fr: 'Connexion OK : pas d’OhmHour en ce moment.',
            de: 'Verbindung OK: Gerade keine OhmHour.',
            es: 'Conexión correcta: no hay OhmHour ahora.',
          };
    },
  },

  async onPoll(gladys, config) {
    if (!config.ohm_id) {
      logger.warn('OhmConnect ID not configured, skipping the poll');
      return;
    }
    await refreshOhmHour(gladys, config);
  },
};
