# 6 · Observation: TalkBack hears a tooltip before the button's name

**On a USWDS tooltip button, TalkBack says "Top. Show on top. Button": the tooltip text first, then the name. This is not a USWDS bug: plain buttons with a description do the same.**

| | |
|---|---|
| Component | Tooltip, USWDS 3.14.0, compared with plain buttons |
| Readers | TalkBack 17.0 (Chrome 145, Chromium 159 and 162). VoiceOver reads the name first |
| Evidence | 3 repeats each: tooltip page 2026-12-06, 2026-12-10 and 2026-12-19; cause page 2026-12-10 and 2026-12-19. [Cause page](../fixtures/variants/tooltip-causes.html) |
| Where it comes from | Chrome and TalkBack together: Chrome sends the description as a hint, TalkBack says the hint first (see below) |
| Severity | Low: nothing is missing, only the order |
| Upstream | Already reported to Chromium by someone else: [562276483](https://issues.chromium.org/issues/562276483) (2026-09-16, open). Not a USWDS issue |

| TalkBack | VoiceOver |
|:---:|:---:|
| <img src="../results/2026-12-10/clips/talkback-tooltip-causes.focus.gif" alt="TalkBack reads Top before Show A, on the USWDS tooltip and on a plain button" width="280"> | <img src="../results/2026-12-10/clips/voiceover-tooltip-causes.focus.gif" alt="VoiceOver reads Show A first, then the description Top" width="280"> |
| [video](../results/2026-12-10/clips/talkback-tooltip-causes.mp4) · [whole walk](../results/2026-12-10/clips/talkback-tooltip-causes.gif) | [video](../results/2026-12-10/clips/voiceover-tooltip-causes.mp4) · [whole walk](../results/2026-12-10/clips/voiceover-tooltip-causes.gif) |

*Recorded on Chrome 145, 2026-12-10.*

## What is said

USWDS moves the tooltip text from `title` into a hidden `role="tooltip"` element and points the button at it with `aria-describedby` ([`index.js#L328-L330`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-tooltip/src/index.js#L328-L330)). That is the standard pattern. The cause page attaches "Top" to a button in five ways:

| How "Top" is attached | TalkBack | VoiceOver |
|---|---|---|
| A. USWDS tooltip | "**Top.** Show A. Button" | "Show A description Top Button" |
| B. `aria-describedby` to visible text | "**Top.** Show B. Button" | "Show B description Top Button" |
| C. `aria-describedby` to a hidden `role=tooltip` | "**Top.** Show C. Button" | "Show C description Top Button" |
| D. `aria-description` | "**Top.** Show D. Button" | "Show D description Top Button" |
| E. `title` | "Show E. Button. Top" | "Show E Button Top" |

On buttons, TalkBack reads every description before the name. Only `title` comes last. Same in all runs on all three browser versions.

The word "description" in the VoiceOver column is how Apple's automation API joins the parts. Whether VoiceOver speaks that word was not checked against audio.

## Where the order comes from

Two programs share it:

1. **Chrome picks the slot.** It puts the description in Android's *hint* field, and `title` in the *tooltip* field ([`GetAndroidHint`, `GetAndroidTooltipText`](https://github.com/chromium/chromium/blob/05f04d28545a52c10d5a9a36e29cf39407edf0b9/ui/accessibility/platform/browser_accessibility_android.cc)).
2. **TalkBack picks the order.** It joins error, hint, name and role, then tooltip ([`TreeNodesDescription.java`](https://github.com/google/talkback/blob/229212fdf5842191d0a93fc95d9ca1423b346866/talkback/src/main/java/com/google/android/accessibility/talkback/compositor/roledescription/TreeNodesDescription.java#L228-L229)). So a hint is always said before the name, and a tooltip after it.

That matches every row above. The published TalkBack source is version 16.2 and the walks used 17.0, so the order in 17.0 comes from the walks, not from its code.

The browser's half can change the words on its own. The rerun kept TalkBack the same (17.0) and changed only the browser. On Chromium 162, text fields and the date picker also moved their description ahead of the name:

| | Chrome 145 | Chromium 162 |
|---|---|---|
| Character count field | "Text input You can enter up to 25 characters…. Edit box" | "You can enter up to 25 characters…. Text input. Edit box" |
| Date picker field | "Appointment date mm/dd/yyyy. Edit box" | "mm/dd/yyyy. Appointment date. Edit box" |

Chromium 159, the stable Chrome branch, gives the same words as 162 ([run](../results/2026-12-20-chromium159/README.md)). Neither half is USWDS code.

*Corrected 2026-12-22: this page used to say that the browser alone sets the order.*

## What teams can do today

Write tooltip text that makes sense when heard first, or keep it short. Going back to `title` is not a fix: USWDS removes it on purpose to avoid a second, native tooltip, and touch users never see `title`.

## Try it

```bash
npm run walk -- android tooltip                     # the official tooltip page
npm run walk -- android variants/tooltip-causes     # five ways to attach "Top"
```

## Already reported?

Yes, to Chromium: [562276483](https://issues.chromium.org/issues/562276483), opened 2026-09-16 by another developer from a Samsung phone. This study adds Google's TalkBack, three browser versions and the likely cause. In USWDS, open requests ask USWDS to say the word "tooltip" ([#6220](https://github.com/uswds/uswds/pull/6220), [#5891](https://github.com/uswds/uswds/issues/5891)). See [already reported](already-reported.md).
