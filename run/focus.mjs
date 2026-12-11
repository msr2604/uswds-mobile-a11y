// Cut short GIFs of just the steps that show a finding, as listed in results/<date>/clips/focus.json.
// usage: npm run focus [-- YYYY-MM-DD]     (default: the newest run)   writes <clip>.focus.gif
import fs from 'node:fs/promises';
import path from 'node:path';
import { makeGif } from 'mweb-talkover/tools';
import { runDir, latestRun } from './phone.mjs';

const dir = path.join(runDir(process.argv[2] ?? await latestRun()), 'clips');
const { clips } = JSON.parse(await fs.readFile(path.join(dir, 'focus.json'), 'utf8'));
for (const [clip, steps] of Object.entries(clips)) {
  const base = path.join(dir, clip);
  console.log(await makeGif({ video: `${base}.mp4`, captions: `${base}.captions.json`, out: `${base}.focus.gif`, steps, width: 320 }));
}
