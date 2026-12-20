// Walk one fixture page and print what the screen reader says.
// usage: npm run walk -- <android|ios> <page>        e.g. npm run walk -- android checkbox
// exit: 0 read to the end marker · 1 the walk failed or stopped early · 2 bad command line
import { parseArgs } from 'node:util';
import { walkPage, stepText } from 'mweb-talkover/tools';
import { END, COMPLETE, deviceOptions, parseCommandLine, usageError, checkPlatform, checkPages, withPhone } from './phone.mjs';

const USAGE = 'usage: npm run walk -- <android|ios> <page> [--serial ID] [--udid ID]   (pages: see fixtures/README.md)';
const { values, positionals: [platformArg, page] } = parseCommandLine(parseArgs, deviceOptions, USAGE);
const platform = checkPlatform(platformArg, USAGE);
if (!page) usageError(USAGE);
checkPages([page]);

await withPhone(platform, values, async ({ connect, url }) => {
  const at = await connect();
  try {
    const caps = await at.newSession();
    console.log(`# ${caps.atName} ${caps.atVersion}, ${caps['talkover:browser']}`);
    const { ended } = await walkPage(at, url(page), {
      end: END,
      onStep: (step, i) => console.log(`${step.action === 'open' ? 'open   ' : `next ${String(i).padStart(2)}`} ${stepText(step)}`),
    });
    console.log(`# ended: ${ended}`);
    if (!COMPLETE.has(ended)) {
      console.error(`walk stopped early (${ended}): the page was not read to its end`);
      process.exitCode = 1;
    }
  } finally {
    await at.close();
  }
});
