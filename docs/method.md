# 📏 Method and limits

How the results were made, and how far you can trust them.

## The method

- **Official markup.** Every component page is the example from designsystem.digital.gov, copied unchanged by a script. USWDS 3.14.0's own CSS and JavaScript are stored in the repo, so every run uses the same files.
- **A yardstick on every page.** Next to each USWDS example is a plain HTML control with the same labels.
- **One gesture.** Each walk uses only "next" (swipe right), from the top of the page to the end marker. That is a common way to read a page you do not know.
- **Three runs.** Every page is walked 3 times. A result counts only if all 3 runs said the same thing.
- **One change at a time.** A cause is named only after a cause page showed that changing that one thing, and nothing else, removes the problem.
- **Fixes get the same test.** A fixed page is walked 3 times on both screen readers, like the original.

## What was tested

| | Android | iOS |
|---|---|---|
| Screen reader | TalkBack 17.0 | VoiceOver (iOS 27.2) |
| Browser | Chrome 145 | Safari |
| Device | Android 17 emulator | iOS 27.2 Simulator |

Run of 2026-12-06: TalkBack agreed with itself on 23 of 24 pages, VoiceOver on 23 of 23. The one page that differed had a single run where focus started on Chrome's toolbar.

## ⚠️ Limits

- **Emulator and simulator, not real phones.** A check on real devices is still to do.
- **One version of each screen reader and browser.** Other versions may behave differently.
- **Default state only.** Components were not opened, typed into or put in an error state. Only "next" was used; no touch exploration, no rotor.
- **VoiceOver lines can be cut.** Apple's automation API returns at most 64 characters per phrase. Cut lines end in "…".
- **No audio.** The transcript is what the screen reader reports it said. Pronunciation and pauses are not captured.
- **Fixes are stand-ins.** A fix here is a style or script on the test page, not a change to USWDS's source. The findings name the source line to change.

## What this is not

This is not a full accessibility audit, and it says nothing about WCAG conformance as a whole. It answers one narrow question well: *what does a phone screen reader say, in order, on this component?*
