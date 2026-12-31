// test_input_safety.mjs — caller-supplied values that reach URLs, paths and metrics.
import assert from 'node:assert/strict';
import { safeViewName } from './src/datasource.mjs';
import { escapeLabel } from './src/metrics.mjs';
import { issuerOf } from './src/oauth.mjs';

assert.equal(safeViewName('i_salesorder'), 'I_SALESORDER');
assert.equal(safeViewName('ZR_APG_POINT.DDLS.md'), 'ZR_APG_POINT.DDLS');
assert.equal(safeViewName('../../I_SALESORDER'), 'I_SALESORDER');
for (const bad of ['', 'X?ref=other', 'X#', '..%2F..%2Fpackage', 'X Y', 'X&Y']) {
  assert.throws(() => safeViewName(bad), /Invalid view name/, bad);
}

assert.equal(escapeLabel('a\\b"c\nd'), 'a\\\\b\\"c\\nd');

delete process.env.CDS_KB_PUBLIC_URL;
const req = (host) => ({ headers: {}, protocol: 'https', get: () => host });
assert.equal(issuerOf(req('example.com///')), 'https://example.com');
const t = Date.now();
issuerOf(req('/'.repeat(200000) + 'x'));
assert.ok(Date.now() - t < 1000, 'issuerOf must stay linear');

console.log('✅ input safety tests passed');
