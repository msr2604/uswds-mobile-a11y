# 📱🇺🇸 uswds-mobile-a11y

[![CI](https://github.com/msr2604/uswds-mobile-a11y/actions/workflows/ci.yml/badge.svg)](https://github.com/msr2604/uswds-mobile-a11y/actions/workflows/ci.yml)

**What do TalkBack and VoiceOver actually say on [USWDS](https://designsystem.digital.gov/) components on a phone?**

We ran the real screen readers over the official USWDS 3.14.0 examples, wrote down every word, and found 6 things that go wrong. Each one comes with its cause and videos, and 5 come with a tested fix.

| 😖 Before: every checkbox is read twice | 😀 After: a 2-line CSS fix |
|:---:|:---:|
| <img src="results/2026-12-06/clips/talkback-checkbox-before.focus.gif" alt="TalkBack stops twice on each USWDS checkbox" width="300"> | <img src="results/2026-12-06/clips/talkback-checkbox-after.focus.gif" alt="TalkBack stops once on each checkbox with the fix" width="300"> |

*TalkBack on Android. The text under the page is what the screen reader said.*

## 🔍 What we found

| # | Component | What goes wrong | 🤖 TalkBack | 🍎 VoiceOver |
|---|---|---|:---:|:---:|
| [1](findings/01-file-input-name.md) | File input | Called "Choose from folder" instead of its label | ❌ | ❌ |
| [2](findings/02-character-count-prefilled.md) | Character count | A field with saved text says "25 characters allowed" | ❌ | ❌ |
| [3](findings/03-character-count-shared-timer.md) | Character count | Two counters share one timer; one message goes stale | ❌ | ❌ |
| [4](findings/04-checkbox-radio-double-stop.md) | Checkbox | Every option is read twice (new in 3.12.0). Radio buttons too on Chrome 145; newer Chromium fixed those | ❌ | ✅ |
| [5](findings/05-combo-box-silent-stops.md) | Combo box | A silent stop before the toggle button (two on Chrome 145) | ❌ | ✅ |
| [6](findings/06-tooltip-order.md) | Tooltip | The tooltip text is read before the button's name | ❌ | ✅ |

👉 Start with the [findings](findings/). The full transcripts of all 15 components are in the [results](results/).

## 🚀 Try it yourself

You need a Mac with Node 22+, and the Android emulator or Xcode's iOS Simulator ([one-time setup](docs/run-it-yourself.md)).

```bash
npm install
npm run walk -- android checkbox     # or: ios
```

That starts the screen reader, opens the page, swipes through it and prints what was said:

```
next  5 checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
next  6 Sojourner Truth
```

## 🧭 How this repo is organized

```mermaid
flowchart LR
    catalog["📋 catalog/<br/>what to test"] --> build["🏗️ build/<br/>makes the pages"] --> fixtures["🧪 fixtures/<br/>pages the phone opens"]
    fixtures --> run["📱 run/<br/>drives the screen readers"] --> results["📊 results/<br/>every word, every run"] --> findings["🔍 findings/<br/>what it means"]
```

| I want to… | Read |
|---|---|
| see what was found | [findings/](findings/) |
| understand how it works | [docs/how-it-works.md](docs/how-it-works.md) |
| run it on my machine | [docs/run-it-yourself.md](docs/run-it-yourself.md) |
| add a component, a fix or a cause page | [docs/add-a-page.md](docs/add-a-page.md) |
| know how far to trust it | [docs/method.md](docs/method.md) |
| look at the pages | [fixtures/](fixtures/) |

The screen readers are driven by [mweb-talkover](https://github.com/msr2604/mweb-talkover), an open W3C AT Driver server for TalkBack and VoiceOver. This repo only holds the USWDS pages, the results and the write-ups.

## 📄 License

MIT for the code, pages and write-ups. The [U.S. Web Design System](https://github.com/uswds/uswds) files in `fixtures/vendor/` keep their own terms (public domain in the U.S., with openly licensed fonts and parts; see the `LICENSE.md` there).

<sub>Not affiliated with or endorsed by USWDS, GSA, Google or Apple. TalkBack, Android and Chrome are trademarks of Google LLC. VoiceOver, iOS and Safari are trademarks of Apple Inc.</sub>
