// Saved results must be well formed, belong to pages in the catalog, and match the reports built from them.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { COMPLETE } from 'mweb-talkover/tools';
import { allPages } from '../catalog/index.mjs';
import { RESULTS_DIR, READERS, listRuns, buildMatrix, compareRuns, COMPARE_FILE } from '../run/runs.mjs';

const runs = await listRuns();
const readers = new Set(Object.values(READERS));
const listDir = (dir) => fs.readdir(dir).then((names) => names.filter((n) => !n.startsWith('.')), () => []);

test('every run folder in results/ has a valid name and saved walks', async () => {
  const folders = (await fs.readdir(RESULTS_DIR, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);
  assert.deepEqual(folders.sort(), runs, 'a folder in results/ is not named YYYY-MM-DD[-label]');
  for (const run of runs) assert.ok((await listDir(path.join(RESULTS_DIR, run, 'raw'))).length, `${run}/raw/ is empty`);
});

test('every saved walk is of a catalog page, named after it, and read to its end', async () => {
  const known = new Set(allPages());
  for (const run of runs) {
    const raw = path.join(RESULTS_DIR, run, 'raw');
    for (const reader of await listDir(raw)) {
      assert.ok(readers.has(reader), `${run}/raw/${reader}: not a reader folder (${[...readers].join(', ')})`);
      for (const file of await listDir(path.join(raw, reader))) {
        const where = `${run}/raw/${reader}/${file}`;
        assert.match(file, /\.run\d+\.json$/, `${where}: not <page>.run<n>.json`);
        const walk = JSON.parse(await fs.readFile(path.join(raw, reader, file), 'utf8'));
        assert.ok(known.has(walk.page), `${where}: page "${walk.page}" is not in the catalog`);
        assert.equal(file, `${walk.page.replaceAll('/', '__')}.run${walk.run}.json`, `${where}: file name does not match page "${walk.page}" run ${walk.run}`);
        assert.ok(!walk.error, `${where}: the walk failed (${walk.error})`);
        assert.ok(Array.isArray(walk.steps) && walk.steps.length > 1, `${where}: no steps`);
        assert.ok(COMPLETE.has(walk.ended), `${where}: stopped early (${walk.ended})`);
      }
    }
  }
});

test('every committed matrix.md is exactly what npm run report builds from raw/', async () => {
  for (const run of runs) {
    const committed = await fs.readFile(path.join(RESULTS_DIR, run, 'matrix.md'), 'utf8');
    // Repeats that disagree are a result, not an error: matrix.md reports them. Walks that stop early fail above.
    const { markdown } = await buildMatrix(run);
    assert.equal(committed, markdown, `${run}/matrix.md is stale: run "npm run report -- --date ${run}"`);
  }
});

test('every clip has its video, GIF and captions; focus GIFs exist', async () => {
  for (const run of runs) {
    const dir = path.join(RESULTS_DIR, run, 'clips');
    const files = new Set(await listDir(dir));
    for (const captions of [...files].filter((f) => f.endsWith('.captions.json'))) {
      const base = captions.replace('.captions.json', '');
      for (const ext of ['.mp4', '.gif']) assert.ok(files.has(base + ext), `${run}/clips/${base}${ext} is missing`);
      assert.ok(!files.has(`${base}.raw.mp4`), `${run}/clips/${base}.raw.mp4 should not be committed`);
      const { ended } = JSON.parse(await fs.readFile(path.join(dir, captions), 'utf8'));
      assert.ok(ended === undefined || COMPLETE.has(ended), `${run}/clips/${captions}: the clip stopped early (${ended})`);
    }
    if (!files.has('focus.json')) continue;
    const { clips } = JSON.parse(await fs.readFile(path.join(dir, 'focus.json'), 'utf8'));
    for (const clip of Object.keys(clips)) assert.ok(files.has(`${clip}.focus.gif`), `${run}/clips/${clip}.focus.gif is missing (npm run focus)`);
  }
});

test('every committed comparison is exactly what npm run compare builds from raw/', async () => {
  for (const run of runs) {
    const saved = await fs.readFile(path.join(RESULTS_DIR, run, COMPARE_FILE), 'utf8').catch(() => null);
    if (saved !== null) assert.equal(saved, await compareRuns(run), `${run}/${COMPARE_FILE} is stale: run "npm run compare -- ${run} --write"`);
  }
});
