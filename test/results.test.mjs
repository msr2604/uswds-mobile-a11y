// Results must belong to pages in the catalog, and every clip a finding shows must exist.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPages } from '../catalog/index.mjs';

const RESULTS = fileURLToPath(new URL('../results/', import.meta.url));
const runs = (await fs.readdir(RESULTS)).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));

test('every saved walk is of a page in the catalog and is well formed', async () => {
  const known = new Set(allPages());
  for (const run of runs) {
    const raw = path.join(RESULTS, run, 'raw');
    for (const reader of await fs.readdir(raw)) {
      for (const file of (await fs.readdir(path.join(raw, reader))).filter((f) => f.endsWith('.json'))) {
        const walk = JSON.parse(await fs.readFile(path.join(raw, reader, file), 'utf8'));
        assert.ok(known.has(walk.page), `${run}/${reader}/${file}: page "${walk.page}" is not in the catalog`);
        assert.ok(walk.error || (Array.isArray(walk.steps) && walk.ended), `${run}/${reader}/${file}: no steps`);
      }
    }
  }
});

test('every clip has its video, GIF and captions; focus GIFs exist', async () => {
  for (const run of runs) {
    const dir = path.join(RESULTS, run, 'clips');
    const files = new Set(await fs.readdir(dir).catch(() => []));
    for (const captions of [...files].filter((f) => f.endsWith('.captions.json'))) {
      const base = captions.replace('.captions.json', '');
      for (const ext of ['.mp4', '.gif']) assert.ok(files.has(base + ext), `${run}/clips/${base}${ext} is missing`);
      assert.ok(!files.has(`${base}.raw.mp4`), `${run}/clips/${base}.raw.mp4 should not be committed`);
    }
    if (!files.has('focus.json')) continue;
    const { clips } = JSON.parse(await fs.readFile(path.join(dir, 'focus.json'), 'utf8'));
    for (const clip of Object.keys(clips)) assert.ok(files.has(`${clip}.focus.gif`), `${run}/clips/${clip}.focus.gif is missing (npm run focus)`);
  }
});
