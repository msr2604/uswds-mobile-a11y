// Where results live and how a run folder is named. No phone, no server: tests import this file.
//   results/<run>/raw/<reader>/<page>.run<n>.json   one saved walk (written by mweb-talkover's repeatWalks)
//   results/<run>/run.json                          what made the run (tool and catalog versions)
//   results/<run>/matrix.md                         the report built from raw/ (npm run report)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRuns, buildReport } from 'mweb-talkover/tools';
import { loadOfficialExamples, END_MARKER } from '../catalog/index.mjs';

export const FIXTURES_DIR = fileURLToPath(new URL('../fixtures/', import.meta.url));
export const RESULTS_DIR = fileURLToPath(new URL('../results/', import.meta.url));

/** platform -> reader folder name, and reader -> display name. */
export const READERS = { android: 'talkback', ios: 'voiceover' };
export const READER_NAMES = { talkback: 'TalkBack', voiceover: 'VoiceOver' };

/**
 * A run folder is a date, optionally followed by a short label: 2026-12-10, 2026-12-19-chromium162.
 * The label keeps a rerun on another browser or device apart from the main run of that day.
 */
export const RUN_NAME = /^\d{4}-\d{2}-\d{2}(-[a-z0-9]+)*$/;

/** Today's date as YYYY-MM-DD in local time. */
export const today = () => new Date().toLocaleDateString('sv');

/**
 * The folder of one run. Throws on a name that is not a run name, so nothing is written outside results/.
 * @param {string} [run] e.g. "2026-12-10" or "2026-12-19-chromium162"; default today
 */
export function runDir(run = today()) {
  if (!RUN_NAME.test(run)) throw new Error(`"${run}" is not a run name (YYYY-MM-DD, optionally -label)`);
  return path.join(RESULTS_DIR, run);
}

/** Every run folder in results/, oldest first. */
export async function listRuns() {
  const entries = await fs.readdir(RESULTS_DIR, { withFileTypes: true });
  return entries.filter((e) => e.isDirectory() && RUN_NAME.test(e.name)).map((e) => e.name).sort();
}

/** The newest run folder. */
export async function latestRun() {
  const runs = await listRuns();
  if (!runs.length) throw new Error('no results yet: run "npm run matrix -- android" first');
  return runs.at(-1);
}

/**
 * Build the markdown report of one run from its saved walks. Pure apart from reading raw/.
 * @param {string} run
 * @returns {Promise<{ markdown: string, repeatable: Record<string, string>, ok: boolean }>}
 *   ok: every page was read to its end marker and all its repeats agree
 */
export async function buildMatrix(run) {
  const dir = runDir(run);
  const { uswdsVersion } = await loadOfficialExamples();
  const report = buildReport(await readRuns(path.join(dir, 'raw')), {
    title: `What phone screen readers say on USWDS ${uswdsVersion} components`,
    intro: `Run of ${run}. Raw walks: [\`raw/\`](raw/). Every walk goes from the top of the page to the "${END_MARKER}" marker. `
      + 'Pages are named as in [`fixtures/`](../../fixtures/): `fixed/` pages have a candidate fix, `variants/` pages isolate a cause.',
  });
  return { ...report, markdown: `${report.markdown}\n` };
}
