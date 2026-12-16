import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchOhmHour, parseOhmHour } from '../src/ohmconnect.js';

const answer =
  (body, status = 200) =>
  async () =>
    new Response(body, { status });

test('parseOhmHour reads the active flag', () => {
  assert.equal(parseOhmHour('<ohmhour><active>True</active></ohmhour>'), true);
  assert.equal(parseOhmHour('<ohmhour><active>False</active></ohmhour>'), false);
});

test('parseOhmHour refuses an answer without the flag', () => {
  assert.throws(() => parseOhmHour('<html>oops</html>'), /no <active>/);
});

test('fetchOhmHour calls the endpoint with the escaped ID', async () => {
  let url;
  const fetchImpl = async (u) => {
    url = u;
    return new Response('<ohmhour><active>True</active></ohmhour>');
  };
  assert.equal(await fetchOhmHour('a b', fetchImpl), true);
  assert.equal(url, 'https://login.ohmconnect.com/verify-ohm-hour/a%20b');
});

test('fetchOhmHour fails on an HTTP error or a missing ID', async () => {
  await assert.rejects(fetchOhmHour('x', answer('', 500)), /HTTP 500/);
  await assert.rejects(fetchOhmHour(''), /not configured/);
});
