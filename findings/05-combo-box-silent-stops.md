# 5 · Combo box has a silent stop 🔇

**Between the text field and its "Toggle the dropdown list" button, TalkBack stops and says nothing.**

A screen reader user swipes and hears silence. It sounds like the page is broken.

> 🔄 **Update (2026-12-19):** on Chrome 145 there were **two** silent stops. On a newer browser (Chromium 162) there is **one**: the browser fixed half of it. The fix below still removes the last one. Details: [rerun](../results/2026-12-19-chromium162/README.md).

| 🤖 TalkBack: before | 🤖 TalkBack: after |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-combo-box-before.focus.gif" alt="🤖 TalkBack on the official page" width="300"> | <img src="../results/2026-12-06/clips/talkback-combo-box-after.focus.gif" alt="🤖 TalkBack on the page with the fix" width="300"> |
| [▶ full video](../results/2026-12-06/clips/talkback-combo-box-before.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-combo-box-before.gif) | [▶ full video](../results/2026-12-06/clips/talkback-combo-box-after.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-combo-box-after.gif) |


## What is said (TalkBack)

| Official page, Chrome 145 | Official page, Chromium 162 | With the fix (both) |
|---|---|---|
| "Select a fruit. collapsed. Edit box" | "collapsed. Select a fruit. Edit box" | "Select a fruit. collapsed. Edit box" |
| *(nothing)* | *(nothing)* | "Toggle the dropdown list. Button" |
| *(nothing)* | "Toggle the dropdown list. Button" | |
| "Toggle the dropdown list. Button" | | |

VoiceOver is not affected.

## Why

USWDS wraps the two small buttons in `<span>`s that have `tabindex="-1"` (`packages/usa-combo-box/src/index.js`, lines 246 and 250 in 3.14.0):

```html
<span class="usa-combo-box__clear-input__wrapper" tabindex="-1">…</span>
<span class="usa-combo-box__toggle-list__wrapper" tabindex="-1">…</span>
```

`tabindex` makes them focusable, so TalkBack stops on them. They have no text, so it says nothing.

A [cause page](../fixtures/variants/combo-box-controls.html) tested the two suspects:

| Change | Silent stops, Chrome 145 | Silent stops, Chromium 162 |
|---|:---:|:---:|
| Nothing (as shipped) | 2 ❌ | 1 ❌ |
| Hide the separator between the buttons | 2 ❌ | 1 ❌ |
| **Remove `tabindex` from the wrappers** | **0 ✅** | **0 ✅** |

## Candidate fix

Remove `tabindex="-1"` from the two wrapper `<span>`s. The buttons inside them keep working.

## Try it

```bash
npm run walk -- android combo-box                      # before
npm run walk -- android fixed/combo-box                # after
npm run walk -- android variants/combo-box-controls    # the suspects, one by one
```

## Already reported?

No. See [already reported](already-reported.md).
