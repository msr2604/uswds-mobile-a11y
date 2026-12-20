// Docs must not rot: every relative link and image points at a file (and heading) that exists, and no page gets too long.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const MAX_LINES = 120;

async function markdownFiles(dir = ROOT) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'vendor'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await markdownFiles(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const exists = (file) => fs.access(file).then(() => true, () => false);

// GitHub's heading anchors: lower case, punctuation dropped, spaces to hyphens.
const slug = (heading) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
async function anchors(file) {
  const text = (await fs.readFile(file, 'utf8')).replace(/```[\s\S]*?```/g, '');
  return new Set([...text.matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1])));
}

test('relative links and images in the docs work', async () => {
  for (const file of await markdownFiles()) {
    const text = (await fs.readFile(file, 'utf8')).replace(/```[\s\S]*?```/g, '');
    const targets = [...text.matchAll(/\]\(([^)\s]+)\)/g), ...text.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]);
    for (const target of targets) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const resolved = path.resolve(path.dirname(file), decodeURIComponent(target.split('#')[0]));
      assert.ok(await exists(resolved), `${path.relative(ROOT, file)} links to missing ${target}`);
      const fragment = target.split('#')[1];
      if (fragment && resolved.endsWith('.md')) {
        assert.ok((await anchors(resolved)).has(fragment), `${path.relative(ROOT, file)} links to missing heading ${target}`);
      }
    }
  }
});

test('hand-written docs stay short', async () => {
  for (const file of await markdownFiles()) {
    const rel = path.relative(ROOT, file);
    if (rel.startsWith('results/')) continue; // generated reports are as long as the data
    const lines = (await fs.readFile(file, 'utf8')).split('\n').length;
    assert.ok(lines <= MAX_LINES, `${rel} has ${lines} lines; split it (max ${MAX_LINES})`);
  }
});
