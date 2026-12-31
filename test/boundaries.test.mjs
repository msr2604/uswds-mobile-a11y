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

// CI has no phone, so the run scripts never execute there. These two checks catch what would break them anyway.
const runFiles = async () => (await fs.readdir(path.join(ROOT, 'run'))).filter((f) => f.endsWith('.mjs'));

test('every run/ script parses', async () => {
  const { execFileSync } = await import('node:child_process');
  for (const file of await runFiles()) execFileSync(process.execPath, ['--check', path.join(ROOT, 'run', file)]);
});

test('every name run/ imports from mweb-talkover or a sibling exists', async () => {
  for (const file of await runFiles()) {
    const code = await fs.readFile(path.join(ROOT, 'run', file), 'utf8');
    for (const [, names, spec] of code.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]/g)) {
      if (spec.startsWith('node:')) continue;
      const target = spec.startsWith('.') ? new URL(spec, new URL(`../run/${file}`, import.meta.url)).href : spec;
      const mod = await import(target);
      for (const name of names.split(',').map((n) => n.trim().split(/\s+as\s+/)[0]).filter(Boolean)) {
        assert.ok(name in mod, `run/${file} imports "${name}" from "${spec}", which does not export it`);
      }
    }
  }
});

test('the installed mweb-talkover knows the setting the Chromium rerun uses', async () => {
  // An older version ignores it without a word: Chrome is walked and saved as Chromium.
  const backend = await fs.readFile(path.join(ROOT, 'node_modules/mweb-talkover/src/android/backend.js'), 'utf8');
  assert.match(backend, /process\.env\.TALKOVER_BROWSER_PACKAGE/);
});
