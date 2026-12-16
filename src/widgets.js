// -----------------------------------------------------------------------------
// Dashboard widgets: declarative contents pulled by Gladys (SDK v0.14+).
// -----------------------------------------------------------------------------

import { createLogger } from '@gladysassistant/integration-sdk';
import { ohmHour, refreshOhmHour } from './devices/ohmHour.js';

const logger = createLogger({ name: 'widgets' });

export const OHMHOUR_STATUS_WIDGET = 'ohmhour_status';
const ACTIONS = { REFRESH: 'refresh' };

export const WIDGETS = {
  [OHMHOUR_STATUS_WIDGET]: {
    async get(gladys, { config }) {
      logger.debug(`onWidgetGet <- ${OHMHOUR_STATUS_WIDGET}`);
      const device = ohmHour.buildDevice(gladys, config);
      return {
        ttl_seconds: 300,
        components: [
          // Live tile: follows the published states, no TTL involved.
          {
            type: 'value',
            label: { en: 'OhmHour', fr: 'OhmHour', de: 'OhmHour', es: 'OhmHour' },
            icon: 'zap',
            device_feature: device.features[0].external_id,
          },
          {
            type: 'button',
            label: {
              en: 'Refresh now',
              fr: 'Rafraîchir',
              de: 'Jetzt aktualisieren',
              es: 'Actualizar ahora',
            },
            icon: 'refresh-cw',
            style: 'secondary',
            action: { key: ACTIONS.REFRESH, params: {} },
          },
        ],
      };
    },

    async action(gladys, { actionKey, config }) {
      logger.info(`onWidgetAction <- ${OHMHOUR_STATUS_WIDGET}.${actionKey}`);
      if (actionKey === ACTIONS.REFRESH) {
        const active = await refreshOhmHour(gladys, config, { emitEvents: false });
        return active
          ? {
              en: 'An OhmHour is active.',
              fr: 'Une OhmHour est active.',
              de: 'Eine OhmHour ist aktiv.',
              es: 'Hay una OhmHour activa.',
            }
          : {
              en: 'No OhmHour right now.',
              fr: 'Pas d’OhmHour en ce moment.',
              de: 'Gerade keine OhmHour.',
              es: 'No hay OhmHour ahora.',
            };
      }
      throw new Error(`Unknown widget action: ${actionKey}`);
    },
  },
};

/** Ask the core to re-pull every widget now (fire-and-forget). */
export function refreshWidgets(gladys) {
  for (const key of Object.keys(WIDGETS)) {
    gladys.requestWidgetRefresh(key);
  }
}
