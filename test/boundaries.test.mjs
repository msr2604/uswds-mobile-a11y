// The folders have strict borders (docs/how-it-works.md). This test keeps them.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
// folder -> what its files may import (besides node: built-ins and their own folder)
const MAY_IMPORT = {
  catalog: [],
  build: ['../catalog/'],
  run: ['../catalog/', 'mweb-talkover/client', 'mweb-talkover/tools'],
};

for (const [folder, allowed] of Object.entries(MAY_IMPORT)) {
  test(`${folder}/ only imports what it is allowed to`, async () => {
    for (const file of (await fs.readdir(path.join(ROOT, folder))).filter((f) => f.endsWith('.mjs'))) {
      const code = await fs.readFile(path.join(ROOT, folder, file), 'utf8');
      const imports = [...code.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
      for (const spec of imports) {
        const ok = spec.startsWith('node:') || spec.startsWith('./') || allowed.some((a) => spec === a || (a.endsWith('/') && spec.startsWith(a)));
        assert.ok(ok, `${folder}/${file} imports "${spec}"`);
      }
    }
  });
}

test('only run/phone.mjs starts servers', async () => {
  for (const file of (await fs.readdir(path.join(ROOT, 'run'))).filter((f) => f.endsWith('.mjs') && f !== 'phone.mjs')) {
    const code = await fs.readFile(path.join(ROOT, 'run', file), 'utf8');
    assert.ok(!/startServer|servePages/.test(code), `run/${file} should use withPhone() from phone.mjs`);
  }
});
