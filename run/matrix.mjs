// Walk the fixture pages several times with one screen reader and save every walk.
// usage: npm run matrix -- <android|ios> [page ...] [--repeats 3] [--date YYYY-MM-DD[-label]]
//   no pages = every page in the catalog. Writes results/<run>/raw/<reader>/<page>.run<n>.json and results/<run>/run.json
//   then:  npm run report -- --date <run>
// exit: 0 every walk read to its end · 1 a walk failed or stopped early · 2 bad command line
import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { repeatWalks } from 'mweb-talkover/tools';
import { allPages } from '../catalog/index.mjs';
import { READERS, runDir, today } from './runs.mjs';
import {
  END, COMPLETE, deviceOptions, parseCommandLine, checkPlatform, checkPages, checkRun, checkCount, withPhone,
} from './phone.mjs';
import { describeRun } from './provenance.mjs';

const USAGE = 'usage: npm run matrix -- <android|ios> [page ...] [--repeats 3] [--date YYYY-MM-DD[-label]] [--serial ID] [--udid ID]';
const { values, positionals: [platformArg, ...only] } = parseCommandLine(parseArgs, { ...deviceOptions, repeats: { type: 'string', default: '3' } }, USAGE);
const platform = checkPlatform(platformArg, USAGE);
const run = checkRun(values.date, USAGE) ?? today();
const repeats = checkCount(values.repeats, 'repeats', USAGE);
const pages = only.length ? checkPages(only) : allPages();
const reader = READERS[platform];
const outDir = path.join(runDir(run), 'raw', reader);

// A run folder holds one set of walks per reader. Mixing a new set into an old one would make the report lie.
const existing = await fs.readdir(outDir).catch(() => []);
if (existing.some((f) => f.endsWith('.json'))) {
  console.error(`${path.relative(process.cwd(), outDir)} already has walks. Use another --date label (e.g. --date ${run}-b), or delete that folder first.`);
  process.exit(2);
}

await withPhone(platform, values, async ({ connect, url }) => {
  const done = await repeatWalks({
    urls: pages.map(url), outDir, repeats, connect,
    warmup: url('index'), walk: { end: END },
  });
  const failed = done.filter((d) => d.error).length;
  const early = done.filter((d) => !d.error && !COMPLETE.has(d.ended)).length;
  await describeRun(run, reader, { pages: pages.length, repeats, walks: done.length, failed, stoppedEarly: early });
  console.log(`${done.length - failed - early} complete walks saved to ${path.relative(process.cwd(), outDir)}`
    + `${failed ? `, ${failed} FAILED` : ''}${early ? `, ${early} STOPPED EARLY` : ''}`);
  console.log(`next: npm run report -- --date ${run}`);
  if (failed || early) process.exitCode = 1;
});
