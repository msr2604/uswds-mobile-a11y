# uswds-mobile-a11y

[![CI](https://github.com/msr2604/uswds-mobile-a11y/actions/workflows/ci.yml/badge.svg)](https://github.com/msr2604/uswds-mobile-a11y/actions/workflows/ci.yml)
![USWDS 3.14.0](https://img.shields.io/badge/USWDS-3.14.0-1a4480)
![TalkBack 17.0](https://img.shields.io/badge/TalkBack-17.0-3ddc84)
![VoiceOver iOS 27.2](https://img.shields.io/badge/VoiceOver-iOS%2027.2-555)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25444708.svg)](https://doi.org/10.5281/zenodo.25444708)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)
[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)](LICENSE-DATA)

**What do the phone screen readers TalkBack and VoiceOver say on [USWDS](https://designsystem.digital.gov/) components?**

The official USWDS 3.14.0 examples were walked, swipe by swipe, with the real TalkBack (Android emulator, Chrome) and VoiceOver (iOS Simulator, Safari). Each example sits next to plain HTML with the same labels, and every walk was repeated 3 times. 228 walks are saved word for word. Where USWDS sounded different from plain HTML, the cause was traced to a source line or isolated on a test page.

| Before: the official file input | After: with its label as the name |
|:---:|:---:|
| <img src="results/2026-12-06/clips/talkback-file-input-before.focus.gif" alt="TalkBack on the official file input says: Choose from folder: No file chosen. Button" width="300"> | <img src="results/2026-12-06/clips/talkback-file-input-after.focus.gif" alt="TalkBack on the fixed file input says: Input accepts a single file, then Choose from folder" width="300"> |

*TalkBack on Chrome 145. The captions are what the screen reader said ([finding 1](findings/01-file-input-name.md)).*

## Findings

Five show in the transcripts; one (3) was found by reading the source. "Walked" means the fix was tried on a test page with the screen reader.

| # | Component | What goes wrong | TalkBack | VoiceOver | Fix | Upstream |
|---|---|---|:---:|:---:|---|---|
| [1](findings/01-file-input-name.md) | File input | Named "Choose from folder" instead of its label | ❌ affected | ❌ affected | Walked, start state only | USWDS already knew |
| [2](findings/02-character-count-prefilled.md) | Character count | A prefilled field says "25 characters allowed" | ❌ affected | ❌ affected | Stand-in walked | USWDS already knew |
| [3](findings/03-character-count-shared-timer.md) | Character count | Two fields share one screen-reader timer | not walked | not walked | Proposed | USWDS already knew |
| [4](findings/04-checkbox-radio-double-stop.md) | Checkbox | Each default option takes two stops | ❌ affected | ✅ not affected | Cause proven, no fix yet | New |
| [5](findings/05-combo-box-silent-stops.md) | Combo box | A silent stop before the toggle | ❌ affected | ✅ not affected | Walked | Reported [#7113](https://github.com/uswds/uswds/issues/7113), fix open [#7116](https://github.com/uswds/uswds/pull/7116) |
| [6](findings/06-tooltip-order.md) | Tooltip | Tooltip heard before the name (Chrome and TalkBack's order) | observation | ✅ not affected | None needed | Not a USWDS bug |

A rerun on Chromium 162 (2026-12-19) changed two results without any change to USWDS: radio buttons stopped doubling and the combo box lost one of its two silent stops. See [the rerun](results/2026-12-19-chromium162/README.md). A build from the stable Chrome 159 branch (2026-12-20) says the same words on 24 of 25 pages, so these changes reached stable Chrome ([run](results/2026-12-20-chromium159/README.md)). On a real iPhone 16e (2026-12-25), VoiceOver said the same words as the simulator on the three pages checked, for findings 1, 2 and 5 ([run](results/2026-12-25-iphone16e/README.md)). Details and charts: [findings/](findings/).

## What this adds

- **Phone evidence.** USWDS's own [accessibility harness](https://github.com/uswds/accessibility-harness) tests desktop NVDA and macOS VoiceOver. These are TalkBack and iOS VoiceOver transcripts of the same components.
- **Repeatable transcripts** of every stop, with the plain HTML twin as a yardstick, so a difference is visible without listening.
- **Cause pages** that change one thing at a time, and candidate fixes walked the same way.

## Try it

You need a Mac with Node 22+, and the Android emulator or Xcode's iOS Simulator ([setup](docs/run-it-yourself.md)).

```bash
npm ci
npm run walk -- android checkbox     # or: ios
```

It turns the screen reader on, opens the page, swipes through it and prints what was said:

```
next  5 checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
next  6 Sojourner Truth
```

## Documentation

| I want to… | Read |
|---|---|
| see what was found | [findings/](findings/) |
| know how far to trust it | [method and limits](docs/method.md) |
| see how it fits with past research | [related work](docs/related-work.md) |
| understand how it works | [how it works](docs/how-it-works.md) |
| use the data | [results/](results/) and [data and terms](docs/data.md) |
| run it on my machine | [run it yourself](docs/run-it-yourself.md) |
| add a component, a fix or a cause page | [add a page](docs/add-a-page.md) and [contributing](CONTRIBUTING.md) |
| see what changed | [changelog](CHANGELOG.md) |

The screen readers are driven by [mweb-talkover](https://github.com/msr2604/mweb-talkover), an open W3C AT Driver server for TalkBack and VoiceOver. This repo holds only the USWDS pages, the results and the write-ups.

## Cite

Raut, M. (2026). *uswds-mobile-a11y: TalkBack and VoiceOver transcripts of USWDS 3.14.0 components* (Version 1.1.0) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.25444708

That DOI always points to the latest version; version 1.1.0 is [10.5281/zenodo.25458732](https://doi.org/10.5281/zenodo.25458732) and 1.0.0 is [10.5281/zenodo.25444709](https://doi.org/10.5281/zenodo.25444709). See [CITATION.cff](CITATION.cff); GitHub's "Cite this repository" button uses it.

## License

Code and test pages: [MIT](LICENSE). Results, findings and docs: [CC BY 4.0](LICENSE-DATA), so please credit the repository when you reuse them. The [U.S. Web Design System](https://github.com/uswds/uswds) files in `fixtures/vendor/` keep their own terms: public domain in the U.S., with openly licensed fonts and parts ([details](fixtures/vendor/README.md)).

<sub>Not affiliated with or endorsed by USWDS, GSA, Google or Apple. TalkBack, Android and Chrome are trademarks of Google LLC. VoiceOver, iOS and Safari are trademarks of Apple Inc.</sub>
