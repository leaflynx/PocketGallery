import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getArtwork, PAGE_SIZE, searchArtworks } from '../src/api/museum.ts';

test('search always sends bounded CC0 image query and maps absent facts', async () => {
  const original = globalThis.fetch;
  let requested;
  globalThis.fetch = async (url) => {
    requested = new URL(url);
    return { ok: true, json: async () => ({ info: { total: 1 }, data: [
      { id: 8, title: 'Untitled', creators: [], images: null },
    ] }) };
  };
  try {
    const result = await searchArtworks(' blue cat ', 12);
    assert.equal(requested.searchParams.get('q'), ' blue cat ');
    assert.equal(requested.searchParams.get('limit'), String(PAGE_SIZE));
    assert.equal(requested.searchParams.get('skip'), '12');
    assert.equal(requested.searchParams.get('cc0'), '1');
    assert.equal(requested.searchParams.get('has_image'), '1');
    assert.equal(result.items[0].creator, null);
    assert.equal(result.items[0].imageUrl, null);
    assert.equal(result.items[0].aspectRatio, null);
  } finally { globalThis.fetch = original; }
});

test('detail maps web image ratio and signal is passed to fetch', async () => {
  const original = globalThis.fetch;
  const controller = new AbortController();
  let signal;
  globalThis.fetch = async (_url, options) => {
    signal = options.signal;
    return { ok: true, json: async () => ({ data: { id: 9, title: 'Work',
      creators: [{ description: 'Artist' }], images: { web: { url: 'https://example.com/a.jpg', width: '900', height: '450' } } } }) };
  };
  try {
    const art = await getArtwork(9, controller.signal);
    assert.equal(signal, controller.signal);
    assert.equal(art.aspectRatio, 2);
    assert.equal(art.creator, 'Artist');
  } finally { globalThis.fetch = original; }
});

test('museum failure is handled by the API layer', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: false, status: 503 });
  try { await assert.rejects(() => searchArtworks('cat', 0), /Museum unavailable/); }
  finally { globalThis.fetch = original; }
});

test('live museum search, second page and detail', async () => {
  const first = await searchArtworks('cat', 0);
  assert.ok(first.total > PAGE_SIZE);
  assert.equal(first.items.length, PAGE_SIZE);
  const second = await searchArtworks('cat', PAGE_SIZE);
  assert.ok(second.items.length > 0);
  assert.notEqual(first.items[0].id, second.items[0].id);
  const detail = await getArtwork(first.items[0].id);
  assert.equal(detail.id, first.items[0].id);
  assert.ok(detail.imageUrl?.startsWith('https://'));
});
