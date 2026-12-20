// The safer route: wrappers not focusable, and the buttons keep focus in the input (mousedown -> preventDefault).
// Same steps as checks 1-3, run with and without Safari's click rule.
// usage: node 4-keep-focus.mjs <baseUrl>
import { webkit, chromium } from 'playwright';
const base = process.argv[2];
for (const [name, type, opts] of [['webkit', webkit, {}], ['chrome', chromium, { channel: 'chrome' }]]) {
  const browser = await type.launch({ headless: true, ...opts });
  for (const rule of [false, true]) {
    const page = await browser.newPage();
    await page.goto(`${base}/variants/combo-box-controls.html`); await page.waitForTimeout(400);
    const box = page.locator('.usa-combo-box:has(#c)');
    await page.evaluate((rule) => {
      const b = document.querySelector('#c').closest('.usa-combo-box');
      for (const btn of b.querySelectorAll('button')) btn.addEventListener('mousedown', (e) => e.preventDefault()); // the fix
      window.safariRule = rule;
      document.addEventListener('mousedown', (e) => { // Safari / Firefox-on-Mac click rule, unless the page already prevented the focus change
        const btn = e.target.closest('button'); if (!btn || !window.safariRule) return;
        if (e.defaultPrevented) return;
        let a = btn.parentElement; while (a && !a.hasAttribute('tabindex')) a = a.parentElement;
        if (a) a.focus(); else document.activeElement.blur();
      }, false);
    }, rule);
    const input = box.locator('input.usa-combo-box__input'), list = box.locator('.usa-combo-box__list');
    const out = [];
    await input.click(); await page.keyboard.type('Ap'); await page.waitForTimeout(200);
    await box.locator('.usa-combo-box__toggle-list').click(); await page.waitForTimeout(300);
    out.push(`typed "Ap" then toggle: list open ${await list.isVisible()}, value "${await input.inputValue()}"`);
    await box.locator('.usa-combo-box__toggle-list').click(); await page.waitForTimeout(300);
    const opened = await list.isVisible();
    if (opened) { await box.locator('.usa-combo-box__list-option', { hasText: 'Apple' }).click(); await page.waitForTimeout(300); }
    out.push(`toggle again: list open ${opened}; pick Apple: value "${await input.inputValue()}"`);
    await box.locator('.usa-combo-box__clear-input').click(); await page.waitForTimeout(300);
    out.push(`clear: value "${await input.inputValue()}", focus ${await page.evaluate(() => document.activeElement.className.toString().slice(0, 30))}`);
    await input.focus(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
    out.push(`keyboard pick: value "${await input.inputValue()}"`);
    console.log(`${name}, Safari rule ${rule ? 'on' : 'off'}: ${out.join(' | ')}`);
    await page.close();
  }
  await browser.close();
}
