# Method and limits

How the results were made, and how far they can be trusted.

## Research question

*What do the phone screen readers TalkBack and VoiceOver say, in order, when a user swipes through USWDS 3.14.0 components in a mobile browser, and where does that differ from plain HTML with the same labels?*

Contribution: repeatable transcripts of the two main phone screen readers on the official USWDS examples, each next to a plain HTML twin, with cause pages for the differences that were not obvious from the source.

## Method

- **Official markup.** Each component page is the example from designsystem.digital.gov, copied unchanged by `npm run fetch`. USWDS 3.14.0's CSS and JavaScript are stored in [`fixtures/vendor/`](../fixtures/vendor/), checked by checksum.
- **A plain HTML twin** with the same labels sits below the USWDS example on most pages (not banner or navigation; the prefilled page's twin is empty).
- **One gesture.** Each walk uses only "next" (swipe right), from the top of the page to the "Fixture end" marker. This is an exhaustive walk, not the typical strategy: most screen reader users move by headings first ([WebAIM survey #10](https://webaim.org/projects/screenreadersurvey10/)). Every element is reached this way, so every stop can be compared.
- **Three repeats.** Every page is walked 3 times in a row on one device. A page is *repeatable* when the 3 transcripts are the same after the page opened. The speech during page load (the `open` step) is saved but not compared, because it depends on timing.
- **Causes.** For findings 4 to 6, a cause page changes one thing per section and is walked like any page. For findings 1 to 3, the cause is the source line quoted.
- **Fixes** are a `<style>` or `<script>` added to a copy of the page, walked the same way. They stand in for a change to USWDS; the findings say which source lines to change.
- **A problem** is a difference from the plain twin that adds stops, drops the label from the name, or gives wrong information. One author judged this; no screen reader users were consulted.

## How speech is captured

```mermaid
flowchart LR
    subgraph Android
      TB["TalkBack 17.0"] -- "text sent to speech<br/>(verbose log)" --> LC["adb logcat"]
    end
    subgraph iOS
      VO["VoiceOver"] -- "last phrase<br/>(XCUITest voiceOverService)" --> UI["UI test bridge"]
    end
    LC --> S["mweb-talkover<br/>AT Driver server"]
    UI --> S
    S -- "capturedOutput events" --> J["raw/*.json"]
```

- **TalkBack:** the text TalkBack hands to the speech engine, read from its verbose log. A following swipe may cut speech short in real life; the log still has the full text.
- **VoiceOver:** Apple's automation API returns only the latest phrase, at most 64 characters (18% of VoiceOver phrases here are cut). Two quick announcements can merge, and an announcement can replace an item's own text. The word "description" in VoiceOver quotes may come from the API.
- **No audio** was recorded. Pronunciation, pauses and earcons are not captured.

## What was tested

| | Android, first run | Android, rerun | iOS |
|---|---|---|---|
| Screen reader | TalkBack 17.0.0.889642762 | same | VoiceOver (part of iOS 27.2; no separate version) |
| Browser | Chrome 145.0.7632.218 (system image) | Chromium 162.0.8229.0 (snapshot 1778593) | Safari (part of iOS 27.2) |
| OS | Android 17 emulator (arm64) | same | iOS 27.2 Simulator |
| Runs | 2026-12-06, 2026-12-10 | 2026-12-19 | 2026-12-06, 2026-12-10 |
| Repeatable | 23 of 24 pages, 2 of 2 | 25 of 25 | 23 of 23, 2 of 2 |
| Tool | mweb-talkover (pre-0.3.0) | mweb-talkover d63afb2 | mweb-talkover (pre-0.3.0) |

The one page that was not repeatable (file input, 2026-12-06): one run started on Chrome's toolbar. Its toolbar steps were set aside. VoiceOver did not walk `variants/checkbox-causes`. Each walk loads a unique URL, and "Visited" never appears in the data.

## Limits

- **Emulator and simulator, not real phones.** No device check yet.
- **Browser versions.** Chrome 145 is older than stable Chrome (159 in December 2026), and Chromium 162 is a development snapshot. Stable Chrome was not tested. Chrome in the system image updates itself, so a new setup may get a different Chrome.
- **One TalkBack and one VoiceOver version.** Locale (English, US), speech rate and verbosity were left at their defaults and are not recorded per walk.
- **Repeats are not independent.** The 3 repeats share one boot and one browser profile. Agreement in 3 of 3 repeats shows the result is stable, not that it is universal.
- **Default state, swipe only.** Components were not opened, typed into or put in an error state. No touch exploration, rotor, keyboard or Switch Access. **Fixes were never activated**, only swiped past; VoiceOver cannot activate with this tool.
- **Two fix pages change more than one thing:** the character count stand-in (counts the value and writes the hidden status) and the file input (removes the label and adds a description). Each finding says so.
- **The browser was not a clean install.** Chrome 145 kept its tabs and state between walks; the walk whose toolbar steps were set aside (above) shows "See 94 tabs" and "Update available". mweb-talkover closes other tabs since 0.3.0.
- **VoiceOver walks have one step fewer.** VoiceOver is already on the "Fixture start" heading when the page opens, so its first swipe goes to the next item. Steps are compared within a reader, never across.
- **Folder dates are local time (US Pacific); timestamps in the JSON are UTC.**

## Related work

- [W3C ARIA-AT](https://aria-at.w3.org/) and its [AT Driver](https://w3c.github.io/at-driver/) protocol: screen reader test plans for desktop readers. This study uses AT Driver through mweb-talkover.
- [uswds/accessibility-harness](https://github.com/uswds/accessibility-harness): USWDS's own tests with NVDA and macOS VoiceOver; no phone screen readers.
- [Guidepup](https://www.guidepup.dev/): drives desktop VoiceOver and NVDA.
- [mweb-talkover](https://github.com/msr2604/mweb-talkover) ([DOI 10.5281/zenodo.25097864](https://doi.org/10.5281/zenodo.25097864)): the tool that drives TalkBack and VoiceOver here; its [how it works](https://github.com/msr2604/mweb-talkover/blob/main/docs/how-it-works.md) explains the capture in detail.

## What this is not

Not a full accessibility audit, and nothing here is a WCAG conformance claim. It answers one narrow question: *what does a phone screen reader say, in order, on this component?*
