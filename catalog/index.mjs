// The catalog says WHAT is tested. It is data only: nothing here touches the disk layout of results or a phone.
//   build/ turns it into pages (fixtures/).   run/ walks those pages with screen readers (results/).
import fs from 'node:fs/promises';
import { PAGES } from './pages.mjs';
import { SCENARIOS } from './scenarios.mjs';
import { FIXES } from './fixes.mjs';
import { VARIANTS } from './variants.mjs';

export { PAGES, SCENARIOS, FIXES, VARIANTS };

/**
 * The shapes of the catalog. build/render.mjs turns these into fixtures/; run/ only uses the page names.
 *
 * @typedef {object} Page          One USWDS component: fixtures/<name>.html
 * @property {string} slug          its page on designsystem.digital.gov/components/<slug>/
 * @property {string[]} [variants]  which official examples to include, by heading (default: all)
 * @property {number} [block]       which "Code" panel of an example (default: the first)
 * @property {string} [native]      plain HTML with the same labels, shown below for comparison
 *
 * @typedef {object} Scenario      The official example plus one change real sites make: fixtures/<name>.html
 * @property {string} from          the Page it starts from
 * @property {string} what          the change, in one sentence
 * @property {(html: string) => string} change
 *
 * @typedef {object} Fix           A candidate fix: fixtures/fixed/<name>.html, the same page plus this
 * @property {string} what          what the fix changes and why
 * @property {string} [style]       CSS added to the page
 * @property {string} [script]      JavaScript added to the page, run after USWDS
 *
 * @typedef {object} OfficialExamples   catalog/official-examples.json, written by `npm run fetch`
 * @property {string} uswdsVersion  e.g. "3.14.0"; must match fixtures/vendor/uswds-<version>/
 * @property {string} fetched       ISO date of the download
 * @property {string} note
 * @property {Record<string, { url: string, blocks: string[] }>} examples  slug -> its page URL and its "Code" panels (HTML), unchanged
 *
 * VARIANTS maps a hand-written cause page (fixtures/variants/<name>.html) to a one-line description.
 */

/** The official examples as downloaded by build/fetch-official-examples.mjs. @returns {Promise<OfficialExamples>} */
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
