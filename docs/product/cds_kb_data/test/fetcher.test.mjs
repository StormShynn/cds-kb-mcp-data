import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchRawGitHubFile, fetchViewDDL, fetchViewList } from '../src/fetcher.mjs';

const item = (name) => ({ name, path: `src/${name}`, html_url: `https://example/${name}`, repository: { full_name: 'o/r' } });

function mockSearch(t, names) {
  t.mock.method(globalThis, 'fetch', async (url) =>
    String(url).includes('/search/code')
      ? Response.json({ total_count: names.length, items: names.map(item) })
      : new Response(`from ${url}`));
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

test('GitHub downloads use the source repo default branch, not a fixed main', async (t) => {
  mockSearch(t, ['i_regionvh.ddls.asddls']);
  const { views: [view] } = await fetchViewList({ source: 'github' });
  const direct = await fetchRawGitHubFile(view.repository, view.filePath, { defaultBranch: view.defaultBranch });
  assert.match(direct.ddl, /\/o\/r\/HEAD\/src\//);
  assert.match((await fetchRawGitHubFile('o/r', 'src/x.asddls')).ddl, /\/o\/r\/HEAD\//);
  assert.match((await fetchViewDDL('I_REGIONVH')).ddl, /\/o\/r\/HEAD\//);
  assert.match((await fetchRawGitHubFile('o/r', 'src/x.asddls', { defaultBranch: 'dev' })).ddl, /\/o\/r\/dev\//);
});
