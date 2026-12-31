# Findings

What TalkBack (Android, Chrome) and VoiceOver (iOS, Safari) say on USWDS 3.14.0 components, where it differs from plain HTML, and why.

| # | Component | What goes wrong | TalkBack | VoiceOver | Candidate fix | Upstream |
|---|---|---|:---:|:---:|---|---|
| [1](01-file-input-name.md) | File input | Named "Choose from folder" instead of its label | ❌ affected | ❌ affected | Tried on start; 3 more places to change | Known (harness) |
| [2](02-character-count-prefilled.md) | Character count | A prefilled field says "25 characters allowed" | ❌ affected | ❌ affected | Stand-in tried; source fix proposed, not built | Known (harness notes) |
| [3](03-character-count-shared-timer.md) | Character count | Two fields share one screen-reader timer | not walked | not walked | Proposed, not built | Known (harness notes) |
| [4](04-checkbox-radio-double-stop.md) | Checkbox | Each default option takes two stops | ❌ affected | ✅ not affected | Cause proven; the CSS hides the focus outline | New |
| [5](05-combo-box-silent-stops.md) | Combo box | A silent stop before the toggle (two on Chrome 145) | ❌ affected | ✅ not affected | Walked on both browsers; needs a desktop Safari check | Reported [#7113](https://github.com/uswds/uswds/issues/7113), fix open [#7116](https://github.com/uswds/uswds/pull/7116) |
| [6](06-tooltip-order.md) | Tooltip | Tooltip heard before the name: Chrome and TalkBack's order, not USWDS | observation | ✅ not affected | None needed in USWDS | Not a USWDS bug |

Findings 4 and 5 shrank on the newer browser. Extra TalkBack stops per page, counted from the [saved walks](../results/):

```mermaid
xychart-beta
    title "Extra TalkBack stops per page: Chrome 145 vs Chromium 162"
    x-axis ["Checkbox 145", "Checkbox 162", "Radio 145", "Radio 162", "Combo box 145", "Combo box 162"]
    y-axis "Extra stops" 0 --> 6
    bar [5, 5, 5, 0, 2, 1]
```

*Checkbox: 4 default options and the description tile. Radio: the same. Combo box: silent stops. Table version: [rerun](../results/2026-12-19-chromium162/README.md).*

Also: [was it already reported?](already-reported.md)

## How each finding is written

Every page has the same parts, so they are easy to compare:

1. **Summary table:** readers, evidence (runs, browsers, raw files), related WCAG criteria ([not a conformance claim](../docs/method.md#what-this-is-not)), severity, upstream status.
2. **Clips** of before and after, with the browser they were recorded on.
3. **What is said**, word for word from the saved walks.
4. **Why:** the USWDS source line, linked at v3.14.0. Where the cause was not obvious, a *cause page* changes one thing at a time to test it.
5. **Candidate fix:** what was tried on the test page, and what was not.
6. **Try it** and **Already reported?**

The captions in the clips are the screen reader's own words, recorded by the tool. The recordings have no sound. Severity is the author's judgment: *medium* means wrong or missing information, *low* means extra or empty stops.

## Also seen, not written up

- **Tile with a description.** TalkBack stops twice, VoiceOver three times; the label and description run together ("Sojourner TruthThis is optional text…"). Related to [#6525](https://github.com/uswds/uswds/issues/6525).
- **File input talks on page load.** TalkBack says "No file selected. No files selected." when the page opens, on both browsers.
- **VoiceOver reads some labels twice**: on the character count and date picker, once alone and once with the description.
- **One odd repeat.** In 1 of 3 TalkBack repeats of the file input page on Chrome 145, focus started on Chrome's toolbar. Its toolbar steps were set aside; none happened on Chromium 162.

## Limits

Emulator and simulator, plus [three pages on a real iPhone](../results/2026-12-25-iphone16e/README.md), one TalkBack version, VoiceOver on iOS 27.2 (27.2.1 on the iPhone), default state of each component, swipe only, one author. Details: [method and limits](../docs/method.md).
