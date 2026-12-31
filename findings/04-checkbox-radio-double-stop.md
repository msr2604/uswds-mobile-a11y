# 4 · Default checkboxes take two TalkBack stops

**On TalkBack every default checkbox takes two swipes: "Sojourner Truth. Check box", then "Sojourner Truth" again. A plain HTML checkbox takes one.**

| | |
|---|---|
| Component | Checkbox (and radio buttons on Chrome 145), USWDS 3.14.0 |
| Readers | TalkBack 17.0: affected. VoiceOver (iOS 27.2): not affected |
| Evidence | 3 repeats each on Chrome 145 (2026-12-06), Chromium 162 (2026-12-19) and Chromium 159 (2026-12-20). [Cause page](../fixtures/variants/checkbox-causes.html): TalkBack only |
| Related WCAG criteria | None failed directly. It doubles the swipes and the extra stop has no role or state |
| Severity | Low to medium: nothing is wrong, but a list of 4 options needs 8 swipes |
| Upstream | Not reported |

> [!NOTE]
> **Rerun on Chromium 162 (2026-12-19):** checkboxes still take two stops. Radio buttons now take one, with no change to USWDS, so the radio half came from Chrome 145. It likely changed with Chromium commit [d26f2ef59a](https://github.com/chromium/chromium/commit/d26f2ef59a) (July 2026). See the [rerun](../results/2026-12-19-chromium162/README.md). Chromium 159, the stable Chrome branch, gives the same result ([run](../results/2026-12-20-chromium159/README.md)).

| TalkBack, official page | TalkBack, with the cause-proof CSS |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-checkbox-before.focus.gif" alt="TalkBack stops on Sojourner Truth Check box, then again on Sojourner Truth alone" width="280"> | <img src="../results/2026-12-06/clips/talkback-checkbox-after.focus.gif" alt="TalkBack stops once per checkbox, but no focus outline is visible" width="280"> |
| [video](../results/2026-12-06/clips/talkback-checkbox-before.mp4) · [whole walk](../results/2026-12-06/clips/talkback-checkbox-before.gif) | [video](../results/2026-12-06/clips/talkback-checkbox-after.mp4) · [whole walk](../results/2026-12-06/clips/talkback-checkbox-after.gif) |

*Recorded on Chrome 145, 2026-12-06.*

## What is said (TalkBack, both browsers)

| Official page | With the CSS change | Plain HTML |
|---|---|---|
| "checked. Sojourner Truth. Check box" | "checked. Sojourner Truth. Check box" | "checked. Sojourner Truth. Check box" |
| "Sojourner Truth" ← extra stop | "Frederick Douglass. Check box" | "Frederick Douglass. Check box" |
| "Frederick Douglass. Check box" | | |
| "Frederick Douglass" ← extra stop | | |

All 4 default checkboxes stop twice. Of the tiles, the 3 plain ones stop once; the tile with a description stops twice, with and without the change (that one is [#6525](https://github.com/uswds/uswds/issues/6525)). The page goes from 24 steps to 20 with the change.

## Why

The label is `display: inline-block` ([`_usa-checkbox.scss#L57`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-checkbox/src/styles/_usa-checkbox.scss#L57)). Chrome on Android then exposes the label's text as its own stop, besides the input it names.

It has been `inline-block` since USWDS 3.12.0, through [#6192](https://github.com/uswds/uswds/pull/6192), which fixed [#6111](https://github.com/uswds/uswds/issues/6111): before, the label was a full-width block, so clicking the empty space beside an option toggled it. 3.11 was not walked, so "since 3.12.0" comes from the code history, not a recording.

The [cause page](../fixtures/variants/checkbox-causes.html) changes one CSS property of the label per section:

| Change to the label | TalkBack stops per option |
|---|:---:|
| None (as shipped) | 2 |
| No drawn box (`::before` removed) | 2 |
| No top margin | 2 |
| Not positioned | 2 |
| No left padding | 2 |
| **`display: block`** | **1** |

Of the five properties changed, only `display` mattered. The off-screen `<input>` is not the cause. This shows what Chrome does with an inline-block label; it may be a Chromium behaviour, like the radio half was.

## Candidate direction (not ready to ship)

This CSS removes the extra stop and keeps the label only as wide as its text, so #6111 stays fixed:

```css
.usa-checkbox__label { display: block; width: fit-content; }
.usa-checkbox__input--tile + .usa-checkbox__label { width: auto; }
```

A separate test page, `fixed/radio-buttons`, applies the same rules to `.usa-radio__label` ([fixes](../catalog/fixes.mjs)).

> [!WARNING]
> With this change the one remaining TalkBack stop is the off-screen `<input>`, so **no focus outline is visible** (see the GIF on the right). That is worse for sighted TalkBack users. It proves the cause; it is not a fix.

Also open:

- In headless desktop Chrome the layout did not move on a white page. On a coloured background it may: a block label's top margin collapses out of `.usa-checkbox`'s own background. Not checked.
- A real fix probably needs the focus to land on something visible, for example making the label the single stop. Not designed yet.

## Try it

```bash
npm run walk -- android checkbox                   # official
npm run walk -- android fixed/checkbox             # with the CSS change
npm run walk -- android variants/checkbox-causes   # one CSS change per section
```

## Already reported?

No. Related reports point to the off-screen input ([#6068](https://github.com/uswds/uswds/issues/6068), [#4082](https://github.com/uswds/uswds/issues/4082)), which the cause page rules out for this problem. See [already reported](already-reported.md).
