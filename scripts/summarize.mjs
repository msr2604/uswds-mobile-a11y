// Turn the raw runs from matrix.mjs into a readable report, and check that repeated runs agree.
// usage: node scripts/summarize.mjs <raw-dir> > report.md
//   raw-dir holds one folder per screen reader (e.g. talkback/, voiceover/), each with <page>.run<n>.json
import fs from 'node:fs/promises';
import path from 'node:path';

const [rawDir] = process.argv.slice(2);
if (!rawDir) {
  console.error('usage: node scripts/summarize.mjs <raw-dir>');
  process.exit(2);
}

// Apple's VoiceOver API returns at most 64 characters per utterance; mark cut lines so nobody reads them as complete.
const IOS_UTTERANCE_LIMIT = 64;
const mark = (data) => (data.length >= IOS_UTTERANCE_LIMIT ? `${data}…` : data);
const line = (step, ios) => step.said.map((s) => (s.hint ? `(hint) ${s.data}` : ios ? mark(s.data) : s.data)).join(' | ') || '(nothing)';
// The "next" steps are the transcript. The "open" step is left out: it includes window titles and timing noise.
const transcript = (run) => run.steps.filter((s) => s.action === 'next').map((s) => line(s, run.caps?.platformName === 'ios'));

const out = [];
const readers = (await fs.readdir(rawDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const totals = {};

for (const reader of readers) {
  const dir = path.join(rawDir, reader);
  const runs = [];
  for (const f of (await fs.readdir(dir)).filter((f) => f.endsWith('.json')).sort()) {
    runs.push(JSON.parse(await fs.readFile(path.join(dir, f), 'utf8')));
  }
  const caps = runs.find((r) => r.caps)?.caps ?? {};
  out.push(`## ${caps.atName ?? reader} ${caps.atVersion ?? ''} · ${caps['talkover:browser'] ?? ''} · ${caps.platformName ?? ''} ${caps['talkover:platformVersion'] ?? ''}`.trim(), '');

  const byPage = Map.groupBy(runs, (r) => r.page);
  const rows = [];
  const details = [];
  let same = 0;
  for (const [page, pageRuns] of [...byPage].sort()) {
    pageRuns.sort((a, b) => a.run - b.run);
    const ok = pageRuns.filter((r) => !r.error);
    const texts = ok.map((r) => transcript(r).join('\n'));
    const counts = Map.groupBy(texts, (t) => t);
    const [majority, majorityRuns] = [...counts].sort((a, b) => b[1].length - a[1].length)[0] ?? ['', []];
    const agree = majorityRuns.length;
    if (agree === pageRuns.length && pageRuns.length > 1) same++;
    const ended = [...new Set(ok.map((r) => r.ended))].join(', ');
    const errors = pageRuns.filter((r) => r.error).map((r) => `run ${r.run}: ${r.error}`);
    rows.push(`| ${page} | ${agree}/${pageRuns.length} | ${ok[0] ? transcript(ok[0]).length : '-'} | ${ended || '-'}${errors.length ? ' ⚠️ ' + errors.join('; ') : ''} |`);

    details.push(`### ${page}`, '', '```', ...majority.split('\n'), '```', '');
    for (const [text, group] of counts) {
      if (text === majority) continue;
      const runIds = group.length;
      const a = majority.split('\n'), b = text.split('\n');
      const diffs = [];
      for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) diffs.push(`step ${i + 1}: "${b[i] ?? '(none)'}" instead of "${a[i] ?? '(none)'}"`);
      details.push(`Differs in ${runIds} run(s): ${diffs.slice(0, 3).join('; ')}${diffs.length > 3 ? ` (+${diffs.length - 3} more)` : ''}`, '');
    }
  }
  totals[reader] = `${same}/${byPage.size}`;
  out.push(`All runs identical on **${same} of ${byPage.size}** pages.`, '', '| Page | Runs that agree | Steps | How the walk ended |', '|---|---|---|---|', ...rows, '', ...details);
}

console.log([`# What phone screen readers say on USWDS components`, '', `Raw runs: \`${rawDir}\`. Each page was walked with "next" (swipe right) from the top until the "Fixture end" marker.`, '',
  `A line ending in "…" was cut by Apple's VoiceOver automation API, which returns at most ${IOS_UTTERANCE_LIMIT} characters per utterance.`, '', ...out].join('\n'));
console.error('repeatability:', JSON.stringify(totals));
