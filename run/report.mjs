// Turn the saved walks of one run into results/<date>/matrix.md, and say how repeatable the run was.
// usage: npm run report [-- YYYY-MM-DD]     (default: the newest run)
import fs from 'node:fs/promises';
import path from 'node:path';
import { readRuns, buildReport } from 'mweb-talkover/tools';
import { loadOfficialExamples, END_MARKER } from '../catalog/index.mjs';
import { runDir, latestRun } from './phone.mjs';

const date = process.argv[2] ?? await latestRun();
const dir = runDir(date);
const { uswdsVersion } = await loadOfficialExamples();
const { markdown, repeatable } = buildReport(await readRuns(path.join(dir, 'raw')), {
  title: `What phone screen readers say on USWDS ${uswdsVersion} components`,
  intro: `Run of ${date}. Raw walks: [\`raw/\`](raw/). Every walk goes from the top of the page to the "${END_MARKER}" marker. `
    + 'Pages are named as in [`fixtures/`](../../fixtures/): `fixed/` pages have a candidate fix, `variants/` pages isolate a cause.',
});
const out = path.join(dir, 'matrix.md');
await fs.writeFile(out, `${markdown}\n`);
console.log(`wrote ${path.relative(process.cwd(), out)}`);
for (const [reader, n] of Object.entries(repeatable)) console.log(`${reader}: all runs agree on ${n} pages`);
