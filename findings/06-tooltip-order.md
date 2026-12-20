# 6 · Observation: TalkBack hears a tooltip before the button's name

**On a USWDS tooltip button, TalkBack says "Top. Show on top. Button": the tooltip text first, then the name. This is not a USWDS bug: plain buttons with a description do the same.**

| | |
|---|---|
| Component | Tooltip, USWDS 3.14.0, compared with plain buttons |
| Readers | TalkBack 17.0 (Chrome 145 and Chromium 162). VoiceOver reads the name first |
| Evidence | 3 repeats each: tooltip page 2026-12-06, 2026-12-10 and 2026-12-19; cause page 2026-12-10 and 2026-12-19. [Cause page](../fixtures/variants/tooltip-causes.html) |
| Where it comes from | Chrome's Android accessibility code, most likely (see below) |
| Severity | Low: nothing is missing, only the order |
| Upstream | Not reported. If reported, it belongs with Chromium, not USWDS |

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

On buttons, TalkBack reads every description before the name. Only `title` comes last. Same in all runs on both browsers.

The word "description" in the VoiceOver column is how Apple's automation API joins the parts. Whether VoiceOver speaks that word was not checked against audio.

## Where the order comes from

The rerun kept TalkBack the same (17.0) and changed only the browser. On Chromium 162, text fields and the date picker also moved their description ahead of the name:

| | Chrome 145 | Chromium 162 |
|---|---|---|
| Character count field | "Text input You can enter up to 25 characters…. Edit box" | "You can enter up to 25 characters…. Text input. Edit box" |
| Date picker field | "Appointment date mm/dd/yyyy. Edit box" | "mm/dd/yyyy. Appointment date. Edit box" |

So the browser builds this text, not TalkBack and not USWDS. The next step is to report it to Chromium (Internals > Accessibility > Android), now that Chromium 159, the stable Chrome branch, shows the same order ([run](../results/2026-12-20-chromium159/README.md)).

## What teams can do today

Write tooltip text that makes sense when heard first, or keep it short. Going back to `title` is not a fix: USWDS removes it on purpose to avoid a second, native tooltip, and touch users never see `title`.

## Try it

```bash
npm run walk -- android tooltip                     # the official tooltip page
npm run walk -- android variants/tooltip-causes     # five ways to attach "Top"
```

## Already reported?

Not this. Open requests ask USWDS to say the word "tooltip" ([#6220](https://github.com/uswds/uswds/pull/6220), [#5891](https://github.com/uswds/uswds/issues/5891)). See [already reported](already-reported.md).
