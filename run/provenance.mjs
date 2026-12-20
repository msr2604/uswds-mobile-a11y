// What made a run: results/<run>/run.json. Written by `npm run matrix`, one entry per reader.
// The screen reader, browser and device versions are in every saved walk (`caps`); this file adds the
// tool and catalog versions that the walks themselves cannot know.
import fs from 'node:fs/promises';
import path from 'node:path';
import { loadOfficialExamples } from '../catalog/index.mjs';
import { runDir } from './runs.mjs';

const ROOT = new URL('../', import.meta.url);
const readJson = async (url) => JSON.parse(await fs.readFile(url, 'utf8'));

/**
 * The mweb-talkover that is installed: its version and the git commit the lockfile pins.
 * @returns {Promise<{ name: string, version: string, commit: string | null }>}
 */
export async function toolVersion() {
  const pkg = await readJson(new URL('node_modules/mweb-talkover/package.json', ROOT));
  const lock = await readJson(new URL('package-lock.json', ROOT)).catch(() => ({}));
  const resolved = lock.packages?.['node_modules/mweb-talkover']?.resolved ?? '';
  return { name: pkg.name, version: pkg.version, commit: resolved.match(/#([0-9a-f]{7,40})$/)?.[1] ?? null };
}

/**
 * Add one reader's entry to results/<run>/run.json.
 * @param {string} run
 * @param {'talkback' | 'voiceover'} reader
 * @param {{ pages: number, repeats: number, walks: number, failed: number, stoppedEarly: number }} counts
 */
export async function describeRun(run, reader, counts) {
  const file = path.join(runDir(run), 'run.json');
  const current = await readJson(file).catch(() => ({ run, readers: {} }));
  current.readers[reader] = {
    finished: new Date().toISOString(),
    tool: await toolVersion(),
    uswds: (await loadOfficialExamples()).uswdsVersion,
    node: process.version,
    ...counts,
  };
  await fs.writeFile(file, `${JSON.stringify(current, null, 2)}\n`);
}
