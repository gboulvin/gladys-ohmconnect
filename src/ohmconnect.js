// -----------------------------------------------------------------------------
// OhmConnect client: reads the "OhmHour" indicator of an account.
//
// The public endpoint `verify-ohm-hour/<ohm id>` answers a tiny XML document
// such as `<ohmhour><active>False</active>...</ohmhour>`, the same one the
// Home Assistant integration reads. No credential is involved: the OhmConnect
// ID is the only parameter, and it is not logged.
// -----------------------------------------------------------------------------

const ENDPOINT = 'https://login.ohmconnect.com/verify-ohm-hour/';
const TIMEOUT_MS = 10_000;

/**
 * Extract the `active` flag from the XML answer.
 * @param {string} xml body of the response
 * @returns {boolean}
 */
export function parseOhmHour(xml) {
  const match = /<active>\s*([^<]*?)\s*<\/active>/i.exec(String(xml));
  if (!match) {
    throw new Error('Unexpected OhmConnect answer: no <active> element');
  }
  return match[1].toLowerCase() === 'true';
}

/**
 * Ask OhmConnect whether an OhmHour is active right now.
 * @param {string} ohmId the OhmConnect ID of the account
 * @param {typeof fetch} [fetchImpl] injected by the tests (they never touch the network)
 * @returns {Promise<boolean>}
 */
export async function fetchOhmHour(ohmId, fetchImpl = fetch) {
  if (!ohmId) {
    throw new Error('The OhmConnect ID is not configured');
  }
  const response = await fetchImpl(`${ENDPOINT}${encodeURIComponent(ohmId)}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`OhmConnect answered HTTP ${response.status}`);
  }
  return parseOhmHour(await response.text());
}
