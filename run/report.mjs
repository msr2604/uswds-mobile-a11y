// Turn the saved walks of one run into results/<run>/matrix.md, and say how repeatable the run was.
// usage: npm run report [-- --date YYYY-MM-DD[-label]]     (default: the newest run)
// exit: 0 every page read to its end with all repeats agreeing · 1 otherwise · 2 bad command line
import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { runDir, latestRun, buildMatrix } from './runs.mjs';
import { parseCommandLine, checkRun } from './phone.mjs';

const USAGE = 'usage: npm run report [-- --date YYYY-MM-DD[-label]]';
const { values, positionals } = parseCommandLine(parseArgs, { date: { type: 'string' } }, USAGE);
const run = checkRun(values.date ?? positionals[0], USAGE) ?? await latestRun();
const { markdown, repeatable, ok } = await buildMatrix(run);
const out = path.join(runDir(run), 'matrix.md');
await fs.writeFile(out, markdown);
console.log(`wrote ${path.relative(process.cwd(), out)}`);
for (const [reader, n] of Object.entries(repeatable)) console.log(`${reader}: all runs agree on ${n} pages`);
if (!ok) {
  console.error('not every page was read to its end with all repeats agreeing: see matrix.md');
  process.exitCode = 1;
}
