# 5 · Combo box has two silent stops 🔇

**Between the text field and its "Toggle the dropdown list" button, TalkBack stops twice and says nothing.**

A screen reader user swipes, hears silence, swipes again, hears silence again. It sounds like the page is broken.

| 🤖 TalkBack: before | 🤖 TalkBack: after |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-combo-box-before.focus.gif" alt="🤖 TalkBack on the official page" width="300"> | <img src="../results/2026-12-06/clips/talkback-combo-box-after.focus.gif" alt="🤖 TalkBack on the page with the fix" width="300"> |
| [▶ full video](../results/2026-12-06/clips/talkback-combo-box-before.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-combo-box-before.gif) | [▶ full video](../results/2026-12-06/clips/talkback-combo-box-after.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-combo-box-after.gif) |


## What is said (TalkBack)

| Official page | With the fix |
|---|---|
| "Select a fruit. collapsed. Edit box" | "Select a fruit. collapsed. Edit box" |
| *(nothing)* | "Toggle the dropdown list. Button" |
| *(nothing)* | |
| "Toggle the dropdown list. Button" | |

VoiceOver is not affected.

## Why

USWDS wraps the two small buttons in `<span>`s that have `tabindex="-1"` (`packages/usa-combo-box/src/index.js`, lines 246 and 250 in 3.14.0):

```html
<span class="usa-combo-box__clear-input__wrapper" tabindex="-1">…</span>
<span class="usa-combo-box__toggle-list__wrapper" tabindex="-1">…</span>
```

`tabindex` makes them focusable, so TalkBack stops on them. They have no text, so it says nothing.

A [cause page](../fixtures/variants/combo-box-controls.html) tested the two suspects:

| Change | Silent stops |
|---|:---:|
| Nothing (as shipped) | 2 ❌ |
| Hide the separator between the buttons | 2 ❌ |
| **Remove `tabindex` from the wrappers** | **0 ✅** |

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
