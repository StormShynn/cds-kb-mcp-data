import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchViewDDL, fetchViewList } from '../src/fetcher.mjs';

const item = (name) => ({ name, path: `src/${name}`, html_url: `https://example/${name}`, repository: { full_name: 'o/r' } });

function mockSearch(t, names) {
  t.mock.method(globalThis, 'fetch', async (url) =>
    String(url).includes('/search/code')
      ? Response.json({ total_count: names.length, items: names.map(item).slice(...pageRange(url)) })
      : new Response(`from ${url}`));
}

function pageRange(url) {
  const params = new URL(url).searchParams;
  const size = Number(params.get('per_page'));
  const page = Number(params.get('page') || 1);
  return [(page - 1) * size, page * size];
}

test('GitHub discovery skips Z/Y custom views and strips .ddls.asddls', async (t) => {
  mockSearch(t, ['i_regionvh.ddls.asddls', 'I_Plain.asddls', 'zr_order.ddls.asddls', 'YTEST.asddls']);
  const { views } = await fetchViewList({ source: 'github' });
  assert.deepEqual(views.map(v => v.name), ['I_REGIONVH', 'I_PLAIN']);
});

test('GitHub DDL lookup prefers the exact view over a longer name', async (t) => {
  mockSearch(t, ['i_regionvh_2.ddls.asddls', 'i_regionvh.ddls.asddls']);
  const { ddl } = await fetchViewDDL('I_RegionVH', { source: 'github' });
  assert.match(ddl, /\/i_regionvh\.ddls\.asddls$/);
});

test('GitHub discovery reads every page, drops repeats and uses the default branch', async (t) => {
  const names = Array.from({ length: 150 }, (_, i) => `i_view${i}.ddls.asddls`);
  mockSearch(t, [...names, 'I_VIEW0.asddls']);
  const { views, totalCount } = await fetchViewList({ source: 'github' });
  assert.equal(totalCount, 151);
  assert.equal(views.length, 150);
  assert.equal(views[0].filePath, 'src/i_view0.ddls.asddls');
  assert.equal(views[0].defaultBranch, 'HEAD');
});

test('GitHub discovery stops at the 1,000-result cap', async (t) => {
  mockSearch(t, Array.from({ length: 1500 }, (_, i) => `i_view${i}.asddls`));
  const { views } = await fetchViewList({ source: 'github' });
  assert.equal(views.length, 1000);
  assert.equal(globalThis.fetch.mock.callCount(), 10);
});
