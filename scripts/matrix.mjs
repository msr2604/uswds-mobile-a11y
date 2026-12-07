// Walk every fixture page with the screen reader, several times, and save what it said.
// Start a talkover server first. Then:
// usage: node scripts/matrix.mjs <base-url> <out-dir> [repeats=3] [page ...]
//   base-url: http://10.0.2.2:8771 (Android emulator) or http://127.0.0.1:8771 (iOS Simulator)
import fs from 'node:fs/promises';
import path from 'node:path';
import { ATDriverClient } from 'mweb-talkover/client';

const ALL_PAGES = [
  'accordion', 'alert', 'banner', 'button', 'character-count', 'checkbox', 'combo-box', 'date-picker',
  'file-input', 'modal', 'navigation', 'radio-buttons', 'select', 'text-input', 'tooltip',
];
const MAX_STEPS = 60;
const END = /\b(Fixture|Pilot) end\b|^No next focusable item$/m;
const STUCK_AFTER = 3; // same speech this many times in a row means focus can't move on

const [base, outDir, repeatsArg = '3', ...only] = process.argv.slice(2);
if (!base || !outDir) {
  console.error('usage: node scripts/matrix.mjs <base-url> <out-dir> [repeats] [page ...]');
  process.exit(2);
}
const pages = only.length ? only : ALL_PAGES;
const repeats = Number(repeatsArg);
await fs.mkdir(outDir, { recursive: true });

async function walk(at, url) {
  let heard = [];
  const listener = ({ data, hint }) => heard.push({ data, ...(hint && { hint: true }) });
  at.on('output', listener);
  const take = () => { const said = heard; heard = []; return said; };
  const text = (said) => said.map((s) => s.data).join('\n');
  try {
    await at.navigate(url);
    const steps = [{ action: 'open', said: take() }];
    let same = 0;
    let ended = 'max-steps';
    for (let i = 1; i <= MAX_STEPS; i++) {
      await at.next();
      const said = take();
      steps.push({ action: 'next', said });
      same = text(said) === text(steps.at(-2).said) ? same + 1 : 0;
      if (END.test(text(said))) { ended = 'end-marker'; break; }
      if (same >= STUCK_AFTER - 1) { ended = 'stuck'; break; }
    }
    return { steps, ended };
  } finally {
    at.off('output', listener);
  }
}

let at = null;
let caps = null;
for (let run = 1; run <= repeats; run++) {
  for (const page of pages) {
    // A fresh query string stops Chrome and Safari from showing a cached copy.
    const url = `${base}/${page}.html?run=${run}-${Date.now()}`;
    const file = path.join(outDir, `${page.replaceAll('/', '__')}.run${run}.json`);
    const started = new Date().toISOString();
    try {
      if (!at) {
        at = await ATDriverClient.connect();
        caps = await at.newSession();
        // Warm-up: the first open after boot also reads out leftover notifications.
        await at.navigate(`${base}/index.html?warmup=${Date.now()}`);
      }
      const { steps, ended } = await walk(at, url);
      await fs.writeFile(file, JSON.stringify({ page, run, url, started, caps, ended, steps }, null, 2));
      console.log(`${page} run ${run}: ${steps.length - 1} steps, ${ended}`);
    } catch (err) {
      console.log(`${page} run ${run}: ERROR ${err.message}`);
      await fs.writeFile(file, JSON.stringify({ page, run, url, started, caps, error: err.message }, null, 2));
      try { at?.close(); } catch {}
      at = null; // start a fresh session for the next page
    }
  }
}
at?.close();
