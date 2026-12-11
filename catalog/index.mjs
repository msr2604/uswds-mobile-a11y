// The catalog says WHAT is tested. It is data only: nothing here touches the disk layout of results or a phone.
//   build/ turns it into pages (fixtures/).   run/ walks those pages with screen readers (results/).
import fs from 'node:fs/promises';
import { PAGES } from './pages.mjs';
import { SCENARIOS } from './scenarios.mjs';
import { FIXES } from './fixes.mjs';
import { VARIANTS } from './variants.mjs';

export { PAGES, SCENARIOS, FIXES, VARIANTS };

/** The official examples as downloaded by build/fetch-official-examples.mjs. */
export async function loadOfficialExamples() {
  return JSON.parse(await fs.readFile(new URL('./official-examples.json', import.meta.url), 'utf8'));
}

/** Every page a screen reader can walk, as paths under fixtures/ without ".html". */
export function allPages() {
  return [
    ...Object.keys(PAGES),
    ...Object.keys(SCENARIOS),
    ...Object.keys(FIXES).map((name) => `fixed/${name}`),
    ...Object.keys(VARIANTS).map((name) => `variants/${name}`),
  ].sort();
}

/** Every page ends with this text, so a walk knows where to stop. */
export const END_MARKER = 'Fixture end';
