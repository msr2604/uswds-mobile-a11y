// Walk one fixture page and print what the screen reader says.
// usage: npm run walk -- <android|ios> <page>        e.g. npm run walk -- android checkbox
import { parseArgs } from 'node:util';
import { walkPage, stepText } from 'mweb-talkover/tools';
import { END, deviceOptions, checkPlatform, checkPages, withPhone } from './phone.mjs';

const USAGE = 'usage: npm run walk -- <android|ios> <page>   (pages: see fixtures/README.md)';
const { values, positionals: [platformArg, page] } = parseArgs({ allowPositionals: true, options: deviceOptions });
const platform = checkPlatform(platformArg, USAGE);
if (!page) { console.error(USAGE); process.exit(2); }
checkPages([page]);

await withPhone(platform, values, async ({ connect, url }) => {
  const at = await connect();
  const caps = await at.newSession();
  console.log(`# ${caps.atName} ${caps.atVersion}, ${caps['talkover:browser']}`);
  const { ended } = await walkPage(at, url(page), {
    end: END,
    onStep: (step, i) => console.log(`${step.action === 'open' ? 'open   ' : `next ${String(i).padStart(2)}`} ${stepText(step)}`),
  });
  console.log(`# ended: ${ended}`);
  at.close();
});
