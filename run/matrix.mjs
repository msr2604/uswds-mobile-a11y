// Walk the fixture pages several times with one screen reader and save every walk.
// usage: npm run matrix -- <android|ios> [page ...] [--repeats 3] [--date YYYY-MM-DD]
//   no pages = every page in the catalog. Writes results/<date>/raw/<reader>/<page>.run<n>.json
//   then:  npm run report
import path from 'node:path';
import { parseArgs } from 'node:util';
import { repeatWalks } from 'mweb-talkover/tools';
import { allPages } from '../catalog/index.mjs';
import { END, READERS, deviceOptions, checkPlatform, checkPages, runDir, withPhone } from './phone.mjs';

const USAGE = 'usage: npm run matrix -- <android|ios> [page ...] [--repeats 3] [--date YYYY-MM-DD]';
const { values, positionals: [platformArg, ...only] } = parseArgs({
  allowPositionals: true, options: { ...deviceOptions, repeats: { type: 'string', default: '3' } },
});
const platform = checkPlatform(platformArg, USAGE);
const pages = only.length ? checkPages(only) : allPages();
const outDir = path.join(runDir(values.date), 'raw', READERS[platform]);

await withPhone(platform, values, async ({ connect, url }) => {
  const done = await repeatWalks({
    urls: pages.map(url), outDir, repeats: Number(values.repeats), connect,
    warmup: url('index'), walk: { end: END },
  });
  const failed = done.filter((d) => d.error).length;
  console.log(`${done.length - failed} walks saved to ${path.relative(process.cwd(), outDir)}${failed ? `, ${failed} FAILED` : ''}`);
  console.log('next: npm run report');
  if (failed) process.exitCode = 1;
});
