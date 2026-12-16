// -----------------------------------------------------------------------------
// Scene actions, declared in the manifest `scene_actions` and registered by
// index.js with `gladys.onSceneAction(key, ...)`. Scene TRIGGERS are fired by
// the device (src/devices/ohmHour.js).
// A scene action never fires a scene event (it would loop through a scene).
// -----------------------------------------------------------------------------

import { createLogger } from '@gladysassistant/integration-sdk';
import { refreshOhmHour } from './devices/ohmHour.js';

const logger = createLogger({ name: 'scenes' });

export const SCENE_ACTIONS = {
  // Read OhmConnect now and return whether an OhmHour is active, so the scene
  // author can gate the following actions on it.
  async refresh_ohmhour(gladys, { config }) {
    logger.info('Scene action refresh_ohmhour');
    const active = await refreshOhmHour(gladys, config, { emitEvents: false });
    return { active };
  },
};
