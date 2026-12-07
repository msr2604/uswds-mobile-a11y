// Download the official HTML examples from designsystem.digital.gov and save them with their sources.
// usage: node scripts/fetch-official-examples.mjs   (writes fixtures/source/official-examples.json)
import fs from 'node:fs/promises';

const USWDS_VERSION = '3.14.0'; // the release the site documents; check it before refetching
const SLUGS = [
  'accordion', 'alert', 'banner', 'button', 'character-count', 'checkbox', 'combo-box', 'date-picker',
  'file-input', 'header', 'modal', 'radio-buttons', 'select', 'text-input', 'tooltip',
];

const ENTITIES = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENTITIES[e] ?? m);

const examples = {};
for (const slug of SLUGS) {
  const url = `https://designsystem.digital.gov/components/${slug}/`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const page = await res.text();
  // Each "Code" panel is a highlighted <code class="language-html"> block; strip the highlighting spans.
  const blocks = [...page.matchAll(/<code class="language-html"[^>]*>([\s\S]*?)<\/code>/g)]
    .map((m) => decode(m[1].replace(/<[^>]+>/g, '')));
  if (!blocks.length) throw new Error(`${url}: no HTML examples found`);
  examples[slug] = { url, blocks };
  console.log(`${slug}: ${blocks.length} example block(s)`);
}

await fs.mkdir('fixtures/source', { recursive: true });
await fs.writeFile('fixtures/source/official-examples.json', JSON.stringify({
  uswdsVersion: USWDS_VERSION,
  fetched: new Date().toISOString().slice(0, 10),
  note: 'HTML from the "Code" panels of designsystem.digital.gov component pages, unchanged.',
  examples,
}, null, 2));
