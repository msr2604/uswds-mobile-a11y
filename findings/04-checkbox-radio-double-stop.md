# 4 · Checkboxes are read twice ☑️☑️

**On TalkBack every option takes two swipes: "Sojourner Truth, check box", then "Sojourner Truth" again.**

> 🔄 **Update (2026-12-19):** rerun on a newer browser (Chromium 162). **Checkboxes are still read twice. Radio buttons are now read once**: the browser fixed them, with no change to USWDS. Details: [rerun](../results/2026-12-19-chromium162/README.md).

A list of 4 options needs 8 swipes. And on the first of each pair, no focus box is visible at all (the real input is off screen), so a sighted TalkBack user can't see where they are. A plain HTML checkbox takes one swipe.

| 🤖 TalkBack: before | 🤖 TalkBack: after |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-checkbox-before.focus.gif" alt="🤖 TalkBack on the official page" width="300"> | <img src="../results/2026-12-06/clips/talkback-checkbox-after.focus.gif" alt="🤖 TalkBack on the page with the fix" width="300"> |
| [▶ full video](../results/2026-12-06/clips/talkback-checkbox-before.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-checkbox-before.gif) | [▶ full video](../results/2026-12-06/clips/talkback-checkbox-after.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-checkbox-after.gif) |


## What is said (TalkBack)

| Official page | With the fix | Plain HTML |
|---|---|---|
| "checked. Sojourner Truth. Check box" | "checked. Sojourner Truth. Check box" | "checked. Sojourner Truth. Check box" |
| "Sojourner Truth" ← extra stop | "Frederick Douglass. Check box" | "Frederick Douglass. Check box" |
| "Frederick Douglass. Check box" | | |
| "Frederick Douglass" ← extra stop | | |

VoiceOver is not affected: it stops once.

Radio buttons were read twice too on Chrome 145. On Chromium 162 they stop once per option, without the fix. So the radio part was a browser bug, fixed in newer Chromium. The checkbox part is not.

## Why

The label is `display: inline-block` (`.usa-checkbox__label` in `packages/usa-checkbox/src/styles/_usa-checkbox.scss`, and the same in `usa-radio`).

This arrived in **USWDS 3.12.0** with PR [#6192](https://github.com/uswds/uswds/issues/6192). That change fixed [#6111](https://github.com/uswds/uswds/issues/6111): before it, the label was a full-width block, so clicking the empty space next to an option toggled it.

To be sure, we built a [cause page](../fixtures/variants/checkbox-causes.html) that changes one CSS property at a time:

| Change to the label | TalkBack stops |
|---|:---:|
| Nothing (as shipped) | 2 ❌ |
| No drawn box (`::before` removed) | 2 ❌ |
| No top margin | 2 ❌ |
| Not positioned | 2 ❌ |
| No left padding | 2 ❌ |
| **`display: block`** | **1 ✅** |

Only `display` matters. The off-screen `<input>` is not the cause.

## Candidate fix

A block that is only as wide as its text:

```css
.usa-checkbox__label,
.usa-radio__label {
  display: block;
  width: fit-content;
}
.usa-checkbox__input--tile + .usa-checkbox__label,
.usa-radio__input--tile + .usa-radio__label {
  width: auto;
}
```

- TalkBack stops once per option (checked on both screen readers, 3 runs each, and again on Chromium 162).
- The layout is the same to the pixel, so the empty space is still not clickable and **[#6111](https://github.com/uswds/uswds/issues/6111) stays fixed**.

## Try it

```bash
npm run walk -- android checkbox                   # before
npm run walk -- android fixed/checkbox             # after
npm run walk -- android variants/checkbox-causes   # one CSS change per section
```

## Already reported?

No. Related reports blame the off-screen input ([#6068](https://github.com/uswds/uswds/issues/6068), [#4082](https://github.com/uswds/uswds/issues/4082)), which the cause page rules out for this problem. See [already reported](already-reported.md).
