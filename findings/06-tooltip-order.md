# 6 · TalkBack reads the tooltip before the button's name 🔁

**On a USWDS tooltip button, TalkBack says "Top. Show on top. Button". The tooltip text comes first, then the name.**

A user who swipes through a page hears the hint before they know what the button is. With longer tooltip text, the button's name gets lost.

| 🤖 TalkBack | 🍎 VoiceOver |
|:---:|:---:|
| <img src="../results/2026-12-10/clips/talkback-tooltip-causes.focus.gif" alt="🤖 TalkBack reads Top before Show A, on the USWDS tooltip and on a plain button" width="300"> | <img src="../results/2026-12-10/clips/voiceover-tooltip-causes.focus.gif" alt="🍎 VoiceOver reads Show A first, then the description Top" width="300"> |
| [▶ full video](../results/2026-12-10/clips/talkback-tooltip-causes.mp4) · [whole walk as GIF](../results/2026-12-10/clips/talkback-tooltip-causes.gif) | [▶ full video](../results/2026-12-10/clips/voiceover-tooltip-causes.mp4) · [whole walk as GIF](../results/2026-12-10/clips/voiceover-tooltip-causes.gif) |

## What is said

On the [tooltip page](../fixtures/tooltip.html):

| Button | 🤖 TalkBack | 🍎 VoiceOver |
|---|---|---|
| USWDS tooltip | "**Top.** Show on top. Button" | "Show on top description Top Button" |
| Native `title` | "Show on top. Button. Top" | "Show on top Button Top" |

Same in all 3 runs on both. Full transcripts: [2026-12-10 run](../results/2026-12-10/matrix.md).

## Why

USWDS moves the tooltip text from `title` into a hidden `role="tooltip"` span, and points the button at it with `aria-describedby` (`packages/usa-tooltip/src/index.js`, lines 328–330 in 3.14.0):

```js
tooltipTrigger.setAttribute("aria-describedby", tooltipID);
tooltipTrigger.removeAttribute("title");
```

That is the standard way to attach a tooltip. The order comes from TalkBack, not USWDS. A [cause page](../fixtures/variants/tooltip-causes.html) tried five ways to attach "Top" to a button:

| How "Top" is attached | 🤖 TalkBack | 🍎 VoiceOver |
|---|---|---|
| A. USWDS tooltip | "**Top.** Show A. Button" | "Show A description Top Button" |
| B. `aria-describedby` to visible text | "**Top.** Show B. Button" | "Show B description Top Button" |
| C. `aria-describedby` to a hidden `role=tooltip` | "**Top.** Show C. Button" | "Show C description Top Button" |
| D. `aria-description` | "**Top.** Show D. Button" | "Show D description Top Button" |
| E. `title` | "Show E. Button. Top" | "Show E Button Top" |

TalkBack reads **every** accessible description before the name, even on plain buttons without USWDS. Only `title` comes last.

## Candidate fix

None in USWDS yet. The obvious change, going back to `title`, is not a real fix:

- USWDS removes `title` on purpose, so the browser doesn't show a second, native tooltip.
- `title` is not shown to touch users at all.

What helps today:

- 📝 **For teams using USWDS:** write tooltip text that makes sense when heard first, or keep it very short.
- 🔎 **Next step for this project:** find out whether Chrome or TalkBack picks the order, and report it there.

This is a low-priority finding: nothing is missing, only the order is odd.

## Try it

```bash
npm run walk -- android tooltip                     # the official tooltip page
npm run walk -- android variants/tooltip-causes     # five ways to attach "Top"
```

## Already reported?

Not this. Open reports ask USWDS to say the word "tooltip" ([#6220](https://github.com/uswds/uswds/issues/6220), [#5891](https://github.com/uswds/uswds/issues/5891)). See [already reported](already-reported.md).
