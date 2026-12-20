// Desktop check of the USWDS combo box with and without focusable button wrappers.
// usage: node 1-basic.mjs <baseUrl>
import { webkit, firefox, chromium } from 'playwright';
const base = process.argv[2];
const engines = [['webkit', webkit, {}], ['firefox', firefox, {}], ['chrome', chromium, { channel: 'chrome' }]];
const variants = [['A as shipped', '#a'], ['C wrappers not focusable', '#c']];
const results = [];
const only = (process.env.ENGINES || 'webkit,firefox,chrome').split(',');
for (const [name, type, opts] of engines.filter(([n]) => only.includes(n))) {
  let browser;
  try { browser = await type.launch({ headless: true, ...opts }); } catch (e) { results.push({ engine: name, error: e.message.split('\n')[0] }); continue; }
  for (const [vname, id] of variants) {
    const page = await browser.newPage();
    await page.goto(`${base}/variants/combo-box-controls.html`);
    await page.waitForTimeout(500);
    const box = page.locator(`.usa-combo-box:has(${id})`);
    const input = box.locator('input.usa-combo-box__input');
    const list = box.locator('.usa-combo-box__list');
    const toggle = box.locator('.usa-combo-box__toggle-list');
    const clear = box.locator('.usa-combo-box__clear-input');
    const r = { engine: name, variant: vname };
    const wrapperTab = await box.evaluate((b) => [...b.querySelectorAll('[class$="__wrapper"]')].map((w) => w.getAttribute('tabindex')));
    r.wrapperTabindex = wrapperTab.join(',');
    // 1. mouse: click toggle -> list opens and stays open
    await toggle.click();
    await page.waitForTimeout(300);
    r.focusAfterToggleClick = await page.evaluate(() => { const a = document.activeElement; return a ? (a.className || a.tagName).toString().slice(0, 50) : 'none'; });
    r.listOpenAfterToggle = await list.isVisible();
    // 2. mouse: click an option -> value set, list closed
    if (r.listOpenAfterToggle) {
      await box.locator('.usa-combo-box__list-option', { hasText: 'Apple' }).click();
      await page.waitForTimeout(300);
    }
    r.valueAfterOptionClick = await input.inputValue();
    r.listClosedAfterPick = !(await list.isVisible());
    // 3. mouse: clear button empties the field
    r.clearVisible = await clear.isVisible();
    if (r.clearVisible) { await clear.click(); await page.waitForTimeout(300); }
    r.valueAfterClear = await input.inputValue();
    // 4. keyboard: focus input, ArrowDown opens, Enter picks, Escape closes
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(200);
    r.kbListOpen = await list.isVisible();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
    r.kbValue = await input.inputValue();
    // 5. keyboard: Tab from the input leaves the component (no stop on wrappers)
    await input.focus();
    await page.keyboard.press('Tab');
    r.tabFromInputGoesTo = await page.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.className || a.tagName).toString().slice(0, 50) : 'none'; });
    results.push(r);
    await page.close();
  }
  await browser.close();
}
console.log(JSON.stringify(results, null, 1));
