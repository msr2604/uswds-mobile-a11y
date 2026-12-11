// Record before/after videos of one page: the official page, and the page with its candidate fix (if it has one).
// usage: npm run clip -- <android|ios> <page> [--date YYYY-MM-DD]
//   writes results/<date>/clips/<reader>-<page>-before.{mp4,gif,captions.json} and ...-after.*
//   (a cause page, variants/<name>, gets one clip: <reader>-<name>.*)
import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { recordWalk, captionVideo } from 'mweb-talkover/tools';
import { FIXES, loadOfficialExamples } from '../catalog/index.mjs';
import { END, READERS, deviceOptions, checkPlatform, checkPages, runDir, withPhone } from './phone.mjs';

const USAGE = 'usage: npm run clip -- <android|ios> <page> [--date YYYY-MM-DD]';
const { values, positionals: [platformArg, page] } = parseArgs({ allowPositionals: true, options: deviceOptions });
const platform = checkPlatform(platformArg, USAGE);
if (!page) { console.error(USAGE); process.exit(2); }
checkPages([page]);

const { uswdsVersion } = await loadOfficialExamples();
const reader = READERS[platform];
const readerName = { talkback: 'TalkBack', voiceover: 'VoiceOver' }[reader];
// A cause page gets one clip; a component gets "before", and "after" if it has a fix.
const name = page.replace(/^variants\//, '');
const label = name.replaceAll('-', ' ');
const clips = page.startsWith('variants/')
  ? [{ page, file: `${reader}-${name}`, title: `${readerName} · ${label}` }]
  : [{ page, file: `${reader}-${name}-before`, title: `${readerName} · USWDS ${uswdsVersion} ${label} (before)` }];
if (FIXES[page]) clips.push({ page: `fixed/${page}`, file: `${reader}-${name}-after`, title: `${readerName} · ${label} with fix (after)` });

const dir = path.join(runDir(values.date), 'clips');
await fs.mkdir(dir, { recursive: true });
const recorded = [];
await withPhone(platform, values, async ({ connect, url }) => {
  for (const clip of clips) {
    const out = path.join(dir, clip.file);
    console.log(`# ${clip.title}`);
    recorded.push({ out, ...(await recordWalk({ url: url(clip.page), out, title: clip.title, connect, walk: { end: END, maxSteps: 30 } })) });
  }
});
// The phone is free again; now burn in the captions.
for (const { out, video, captions } of recorded) {
  console.log(await captionVideo({ video, captions, out: `${out}.mp4`, gif: `${out}.gif` }));
  await fs.rm(video);
}
console.log('Check the videos for anything private before you share them.');
