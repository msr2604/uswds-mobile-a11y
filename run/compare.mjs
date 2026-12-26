// Compare what a screen reader said in one run with what it said before, page by page. No phone needed.
// usage: npm run compare -- <new run> [--reader talkback|voiceover] [--write]
// Without --reader: TalkBack, or VoiceOver if the run has no TalkBack walks.
// Each page is compared with the newest earlier run that has it. Prints the comparison; --write saves it as
// results/<new run>/compare-with-earlier.txt. Exit codes: 0 done, 2 bad command line.
import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { parseCommandLine, checkRun, usageError } from './phone.mjs';
import { READER_NAMES, runDir, compareRuns, COMPARE_FILE } from './runs.mjs';

const USAGE = 'usage: npm run compare -- <new run> [--reader talkback|voiceover] [--write]';
const { values, positionals } = parseCommandLine(parseArgs, { reader: { type: 'string' }, write: { type: 'boolean' } }, USAGE);
const run = checkRun(positionals[0], USAGE);
if (!run) usageError(USAGE, 'name the run to compare, e.g. 2026-12-19-chromium162');
if (values.reader !== undefined && !(values.reader in READER_NAMES)) usageError(USAGE, `--reader must be one of ${Object.keys(READER_NAMES).join(', ')}`);
const text = await compareRuns(run, values.reader);
if (values.write) {
  const file = path.join(runDir(run), COMPARE_FILE);
  await fs.writeFile(file, text);
  console.log(`wrote ${path.relative(process.cwd(), file)}`);
} else process.stdout.write(text);
