// Cut short GIFs of just the steps that show a finding, as listed in results/<run>/clips/focus.json.
// usage: npm run focus [-- --date YYYY-MM-DD[-label]]     (default: the newest run that has clips/focus.json)
//   writes results/<run>/clips/<clip>.focus.gif
import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { makeGif } from 'mweb-talkover/tools';
import { runDir, listRuns } from './runs.mjs';
import { parseCommandLine, checkRun, usageError } from './phone.mjs';

const USAGE = 'usage: npm run focus [-- --date YYYY-MM-DD[-label]]';
const { values, positionals } = parseCommandLine(parseArgs, { date: { type: 'string' } }, USAGE);
const hasFocus = (run) => fs.access(path.join(runDir(run), 'clips', 'focus.json')).then(() => true, () => false);
let run = checkRun(values.date ?? positionals[0], USAGE);
if (!run) {
  const withFocus = [];
  for (const r of await listRuns()) if (await hasFocus(r)) withFocus.push(r);
  run = withFocus.at(-1) ?? usageError(USAGE, 'no run has clips/focus.json');
}
const dir = path.join(runDir(run), 'clips');
const { clips } = JSON.parse(await fs.readFile(path.join(dir, 'focus.json'), 'utf8'));
for (const [clip, steps] of Object.entries(clips)) {
  const base = path.join(dir, clip);
  console.log(await makeGif({ video: `${base}.mp4`, captions: `${base}.captions.json`, out: `${base}.focus.gif`, steps, width: 320 }));
}
