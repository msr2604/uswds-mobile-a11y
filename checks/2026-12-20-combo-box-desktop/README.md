# Combo box on desktop, without the wrapper `tabindex` (2026-12-20)

[Finding 5](../../findings/05-combo-box-silent-stops.md) removes TalkBack's silent stops by taking `tabindex="-1"` off the two button wrappers. This check asks whether that breaks the combo box for mouse and keyboard users on desktop.

**Result: it does, in one case.** With Safari's click rule, typing "Ap" and then clicking the toggle button wipes the text and opens the full list. As shipped, the list closes and "Ap" stays. Everything else worked the same with and without the wrapper `tabindex`.

**A safer version works.** Drop the wrapper `tabindex` and also keep focus in the input when a button is pressed (`mousedown` → `preventDefault()`). Then every step behaves as shipped, with and without Safari's click rule (check 4).

## Setup

| | |
|---|---|
| Page | [`fixtures/variants/combo-box-controls.html`](../../fixtures/variants/combo-box-controls.html): A (as shipped) and C (wrappers not focusable), USWDS 3.14.0 |
| Browsers | Playwright 1.66.1 with its WebKit build, and Google Chrome, headless, on macOS |
| Not tested | Real Safari (automation is off on this Mac), Firefox (Playwright's Firefox did not start), screen readers on desktop |

Real Safari, and Firefox on Mac, do not focus a `<button>` when it is clicked: focus moves to the nearest focusable parent, or to the page. Playwright's WebKit focuses the button like Chrome does, so checks 2 and 3 add that rule to the page themselves (a `mousedown` handler). This is a stand-in for Safari, not Safari.

## What was checked

| Check | A: as shipped | C: wrappers not focusable |
|---|---|---|
| 1. Click toggle, click "Apple", click clear | works | works |
| 1. Keyboard: Down opens, Enter picks | works | works |
| 1. Tab from the input | WebKit: leaves the box. Chrome: clear button | same |
| 2. Safari rule: where focus goes while a button is pressed | the button's wrapper | the page |
| 2. Safari rule: toggle opens the list, clear empties the field | yes | yes |
| 3. Safari rule: type "Ap", then click toggle | list closes, "Ap" stays | **"Ap" erased, full list opens** |
| 4. C plus `mousedown` → `preventDefault()` on the buttons: checks 1–3 again | | as shipped, rule on or off |

In C, focus leaves the component on `mousedown`, so its `focusout` handler resets the field before the click is handled ([source](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-combo-box/src/index.js#L845-L851)). The wrapper `tabindex` is what keeps focus inside in Safari. Check 4 keeps it inside without a focusable wrapper. TalkBack's silent stops depend only on the wrapper `tabindex`, which C already removes with no silent stops, but check 4's version was not walked with TalkBack.

## Run it

Serve `fixtures/` (for example `python3 -m http.server 8731` inside it), copy the scripts into a scratch folder, install Playwright there (`npm i playwright && npx playwright install webkit`), and run each script with the page address: `node 1-basic.mjs http://localhost:8731`. The `.json` and `.txt` files are this run's output.
