// Record before/after videos of one page: the official page, and the page with its candidate fix (if it has one).
// usage: npm run clip -- <android|ios> <page> [--date YYYY-MM-DD[-label]]
//   <page> is a component (gets before + after if it has a fix) or variants/<name> (one clip)
//   writes results/<run>/clips/<reader>-<page>-before.{mp4,gif,captions.json} and ...-after.*
//   (a cause page, variants/<name>, gets one clip: <reader>-<name>.*)
import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { recordWalk, captionVideo } from 'mweb-talkover/tools';
import { FIXES, loadOfficialExamples } from '../catalog/index.mjs';
import { READERS, READER_NAMES, runDir, today } from './runs.mjs';
import { END, COMPLETE, deviceOptions, parseCommandLine, usageError, checkPlatform, checkPages, checkRun, withPhone } from './phone.mjs';

const USAGE = 'usage: npm run clip -- <android|ios> <page|variants/name> [--date YYYY-MM-DD[-label]] [--serial ID] [--udid ID]';
const { values, positionals: [platformArg, page] } = parseCommandLine(parseArgs, deviceOptions, USAGE);
const platform = checkPlatform(platformArg, USAGE);
const run = checkRun(values.date, USAGE) ?? today();
if (!page) usageError(USAGE);
if (page.startsWith('fixed/')) usageError(USAGE, `clip the component ("${page.slice(6)}"): its fixed page is recorded as the "after" clip`);
checkPages([page]);
// Long enough for the longest page (alert: 27 steps), so a clip is never cut before the end marker.
const MAX_STEPS = 45;

const { uswdsVersion } = await loadOfficialExamples();
const reader = READERS[platform];
const readerName = READER_NAMES[reader];
// A cause page gets one clip; a component gets "before", and "after" if it has a fix.
const name = page.replace(/^variants\//, '');
const label = name.replaceAll('-', ' ');
const clips = page.startsWith('variants/')
  ? [{ page, file: `${reader}-${name}`, title: `${readerName} · ${label}` }]
  : [{ page, file: `${reader}-${name}-before`, title: `${readerName} · USWDS ${uswdsVersion} ${label} (before)` }];
if (FIXES[page]) clips.push({ page: `fixed/${page}`, file: `${reader}-${name}-after`, title: `${readerName} · ${label} with fix (after)` });

const dir = path.join(runDir(run), 'clips');
await fs.mkdir(dir, { recursive: true });
const recorded = [];
await withPhone(platform, values, async ({ connect, url }) => {
  for (const clip of clips) {
    const out = path.join(dir, clip.file);
    console.log(`# ${clip.title}`);
    recorded.push({ out, ...(await recordWalk({ url: url(clip.page), out, title: clip.title, connect, walk: { end: END, maxSteps: MAX_STEPS } })) });
  }
});
// The phone is free again; now burn in the captions. A clip that stopped early is kept but flagged.
let early = 0;
for (const { out, video, captions, ended } of recorded) {
  if (!COMPLETE.has(ended)) { early += 1; console.error(`WARNING ${path.basename(out)} stopped early (${ended}): do not publish it as a full walk`); }
  console.log(await captionVideo({ video, captions, out: `${out}.mp4`, gif: `${out}.gif` }));
  await fs.rm(video);
}
console.log('Check the videos for anything private before you share them.');
if (early) process.exitCode = 1;
