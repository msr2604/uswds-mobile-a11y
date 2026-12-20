// The pages on disk must be exactly what the catalog says, so results always belong to known pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import * as catalog from '../catalog/index.mjs';
import { renderFixtures } from '../build/render.mjs';
import { FIXTURES_DIR } from '../build/build-fixtures.mjs';

const { PAGES, SCENARIOS, FIXES, VARIANTS, END_MARKER, allPages } = catalog;
const read = (file) => fs.readFile(path.join(FIXTURES_DIR, file), 'utf8');
const htmlFiles = async (dir) => (await fs.readdir(path.join(FIXTURES_DIR, dir))).filter((f) => f.endsWith('.html')).map((f) => path.join(dir, f));

test('generated pages are up to date (run "npm run build" if this fails)', async () => {
  const files = renderFixtures(catalog, await catalog.loadOfficialExamples());
  for (const [file, html] of Object.entries(files)) assert.equal(await read(file), html, `${file} differs from the catalog`);
});

test('no page on disk is missing from the catalog', async () => {
  const onDisk = [...await htmlFiles('.'), ...await htmlFiles('fixed'), ...await htmlFiles('variants')]
    .map((f) => f.replace(/\.html$/, '')).filter((f) => f !== 'index').sort();
  assert.deepEqual(onDisk, allPages());
});

test('every scenario and fix belongs to a known page', () => {
  for (const [name, s] of Object.entries(SCENARIOS)) assert.ok(PAGES[s.from], `scenario ${name}: unknown page ${s.from}`);
  for (const name of Object.keys(FIXES)) assert.ok(PAGES[name] || SCENARIOS[name], `fix ${name}: no such page`);
  for (const [name, fix] of Object.entries(FIXES)) assert.ok(fix.what && (fix.style || fix.script), `fix ${name} needs "what" and a style or script`);
  for (const [name, what] of Object.entries(VARIANTS)) assert.ok(what.length > 20, `cause page ${name} needs a description`);
});

test('every page starts and ends with the markers a walk relies on', async () => {
  for (const page of allPages()) {
    const html = await read(`${page}.html`);
    assert.match(html, /<h1>Fixture start: [^<]+<\/h1>/, `${page}: no "Fixture start" heading`);
    assert.ok(html.includes(`<p id="end">${END_MARKER}</p>`), `${page}: no end marker`);
    assert.ok(!/https?:\/\/(unpkg|cdn)/.test(html.replace(/<!--[\s\S]*?-->/g, '')), `${page}: loads from the network`);
  }
});

test('a fixed page differs from its original only by the fix', async () => {
  for (const [name, fix] of Object.entries(FIXES)) {
    const strip = (html) => html
      .replace(/<!--[\s\S]*?-->\n/g, '')            // the notes at the top
      .replace(/\n<style>[\s\S]*?<\/style>/, '')     // the fix
      .replace(/\n<script>[\s\S]*?<\/script>/, '')
      .replaceAll('../vendor/', 'vendor/');
    assert.equal(strip(await read(`fixed/${name}.html`)), strip(await read(`${name}.html`)), `fixed/${name}`);
    assert.ok(fix.style || fix.script);
  }
});

test('vendored USWDS files are unchanged (fixtures/vendor/SHA256SUMS)', async () => {
  const { createHash } = await import('node:crypto');
  const vendor = path.join(FIXTURES_DIR, 'vendor');
  const lines = (await fs.readFile(path.join(vendor, 'SHA256SUMS'), 'utf8')).trim().split('\n');
  assert.ok(lines.length > 0);
  for (const line of lines) {
    const [sum, file] = line.split(/\s+/);
    const actual = createHash('sha256').update(await fs.readFile(path.join(vendor, file))).digest('hex');
    assert.equal(actual, sum, `fixtures/vendor/${file} differs from SHA256SUMS`);
  }
});
