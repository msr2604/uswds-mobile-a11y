// Write the fixture pages (fixtures/*.html, fixtures/fixed/*.html, fixtures/index.html) from the catalog.
// usage: npm run build
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as catalog from '../catalog/index.mjs';
import { renderFixtures } from './render.mjs';

export const FIXTURES_DIR = fileURLToPath(new URL('../fixtures/', import.meta.url));

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = renderFixtures(catalog, await catalog.loadOfficialExamples());
  for (const [file, html] of Object.entries(files)) {
    const target = path.join(FIXTURES_DIR, file);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, html);
  }
  console.log(`wrote ${Object.keys(files).length} pages to fixtures/`);
}
