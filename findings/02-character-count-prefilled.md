# 2 · Character count ignores text that is already in the field

**A field that starts with "Washington" in it says "25 characters allowed". It should say "15 characters left".**

| | |
|---|---|
| Component | Character count, USWDS 3.14.0 |
| Readers | TalkBack 17.0 (Chrome 145 and Chromium 162), VoiceOver (iOS 27.2, Safari) |
| Evidence | 3 repeats each. Page: the official example with one change, the fields have a `value` ([scenario](../catalog/scenarios.mjs)) |
| Related WCAG criteria | 1.3.1 Info and Relationships, 3.3.2 Labels or Instructions |
| Severity | Medium: wrong information, and the visible text is wrong too, so it affects everyone |
| Upstream | Noted in USWDS's harness ([README line 79](https://github.com/uswds/accessibility-harness/blob/main/testing/components/usa-character-count/README.md)); [#5963](https://github.com/uswds/uswds/issues/5963) closed as not planned |

It happens whenever a field already has a value when the page loads: a reopened saved form, a server-side validation error, an edit page.

| TalkBack, official page | TalkBack, with the candidate fix |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-character-count-before.focus.gif" alt="TalkBack on the prefilled field says 25 characters allowed" width="280"> | <img src="../results/2026-12-06/clips/talkback-character-count-after.focus.gif" alt="TalkBack on the fixed field says 15 characters left" width="280"> |
| [video](../results/2026-12-06/clips/talkback-character-count-before.mp4) · [whole walk](../results/2026-12-06/clips/talkback-character-count-before.gif) | [video](../results/2026-12-06/clips/talkback-character-count-after.mp4) · [whole walk](../results/2026-12-06/clips/talkback-character-count-after.gif) |

*Recorded on Chrome 145, 2026-12-06. VoiceOver clips: [before](../results/2026-12-06/clips/voiceover-character-count-before.gif), [after](../results/2026-12-06/clips/voiceover-character-count-after.gif).*

## What is said

The field holds "Washington" (10 characters). The limit is 25.

| | Official page | With the candidate fix |
|---|---|---|
| TalkBack | "25 characters allowed" | "15 characters left" |
| VoiceOver | "25 characters allowed" | "15 characters left" |

Same on Chromium 162.

## Why

When the component starts, [`createStatusMessages`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-character-count/src/index.js#L85-L112) writes the full allowance to both status messages and never looks at the value already in the field. Counting only happens on the `input` event, which typing fires and a `value` attribute does not.

## Candidate fix

Compute the starting message where the status messages are made, before `aria-live` is switched on:

```js
// in createStatusMessages, instead of `${maxLength} ${DEFAULT_STATUS_LABEL}`
const input = characterCountEl.querySelector(INPUT);
const startMessage = getCountMessage(input.value.length, maxLength);
statusMessage.textContent = startMessage;
srStatusMessage.textContent = startMessage;
```

Why there, and not a call to `updateCountMessage()` at the end of `enhanceCharacterCount`:

- `updateCountMessage` goes through one debounce shared by every field ([finding 3](03-character-count-shared-timer.md)), so with two prefilled fields only the last one would be updated.
- It would change the live region about 1.2 s after load, when `aria-live` is already on, so VoiceOver would announce it on page load. USWDS defers `aria-live` precisely to avoid that ([`#L105-L111`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-character-count/src/index.js#L105-L111)).
- A value over the limit should also get the error state at start. `enhanceCharacterCount` already reads the starting length for that ([`#L262-L265`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-character-count/src/index.js#L262-L265)).

**What the test page checked:** a [stand-in](../catalog/fixes.mjs) after USWDS loads. It sends one `input` event to each field and copies the visible count into the screen-reader status. That shows the right words are heard, but it is not the code above, and it makes TalkBack say "24 characters left" on page load. The source change above was not built or walked.

## Try it

```bash
npm run walk -- ios character-count-prefilled          # official, with values
npm run walk -- ios fixed/character-count-prefilled    # with the stand-in
```

## Already reported?

Partly. USWDS's harness notes it ("Initialization writes the full allowance to both statuses without counting a prefilled value"). [#5963](https://github.com/uswds/uswds/issues/5963) (React) and [#4399](https://github.com/uswds/uswds/issues/4399) were closed as not planned. New here: plain-HTML transcripts on phones and a source-level fix. See [already reported](already-reported.md).
