// Type "Ap" in the combo box, then click the toggle button, with Safari's click rule added.
// usage: node 3-typed-then-toggle.mjs <baseUrl>
import { webkit, firefox, chromium } from 'playwright';
const base = process.argv[2];
const engines = { webkit: [webkit, {}], firefox: [firefox, {}], chrome: [chromium, { channel: 'chrome' }] };
for (const name of (process.env.ENGINES || 'webkit,chrome').split(',')) {
  const [type, opts] = engines[name];
  let browser; try { browser = await type.launch({ headless: true, ...opts }); } catch (e) { console.log(name, 'launch failed:', e.message.split('\n')[0]); continue; }
  for (const target of ['toggle-list']) for (const id of ['#a', '#c']) {
    const page = await browser.newPage();
    await page.goto(`${base}/variants/combo-box-controls.html`); await page.waitForTimeout(400);
    const box = page.locator(`.usa-combo-box:has(${id})`);
    if (target === 'clear-input') { await box.locator('input.usa-combo-box__input').fill('Apple'); await page.keyboard.press('Enter'); await page.waitForTimeout(200); }
    await box.locator('input.usa-combo-box__input').focus(); await page.keyboard.type('Ap'); await page.waitForTimeout(200); console.log(name, id, 'before click: list open', await box.locator('.usa-combo-box__list').isVisible(), 'value', await box.locator('input.usa-combo-box__input').inputValue());
    await page.evaluate(() => { window.trace = []; const d = (e) => (e.className || e.tagName || '').toString().replace('usa-combo-box__', '').slice(0, 30);
      for (const t of ['focusin', 'focusout']) document.addEventListener(t, (e) => trace.push(`${t}:${d(e.target)}`), true);
      document.addEventListener('mousedown', (e) => { trace.push(`mousedown→active:${d(document.activeElement)}`);
        // Safari / Firefox-on-Mac rule: a clicked <button> is not focused; focus goes to the nearest focusable ancestor, else the page.
        const btn = e.target.closest('button'); if (!btn || !window.safariRule) return;
        e.preventDefault(); let a = btn.parentElement; while (a && !a.hasAttribute('tabindex')) a = a.parentElement;
        if (a) a.focus(); else document.activeElement.blur(); }, true); });
    await page.evaluate(() => { window.safariRule = true; });
    const bb = await box.locator(`.usa-combo-box__${target}`).boundingBox();
    await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.mouse.down(); await page.waitForTimeout(100);
    const mid = await page.evaluate(() => (document.activeElement.className || document.activeElement.tagName).toString().slice(0, 40));
    await page.mouse.up(); await page.waitForTimeout(300);
    const open = await box.locator('.usa-combo-box__list').isVisible(); const val = await box.locator('input.usa-combo-box__input').inputValue();
    console.log(name, target, id, 'focus while pressed:', mid, '| list open:', open, '| value:', JSON.stringify(val), '|', (await page.evaluate(() => trace)).join(' '));
    await page.close();
  }
  await browser.close();
}
