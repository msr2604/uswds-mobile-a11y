# 1 · File input: the label is not the input's name

**Both phone screen readers call the file input "Choose from folder" instead of its `<label>`.**

| | |
|---|---|
| Component | File input, USWDS 3.14.0 |
| Readers | TalkBack 17.0 (Chrome 145 and Chromium 162), VoiceOver (iOS 27.2, Safari) |
| Evidence | 3 repeats each, 2026-12-06 and 2026-12-19. Raw: [`file-input`](../results/2026-12-06/raw/talkback/), [rerun](../results/2026-12-19-chromium162/raw/talkback/) |
| Related WCAG criteria | 2.5.3 Label in Name, 4.1.2 Name, Role, Value |
| Severity | Medium: the label is still read, but as separate text, and voice-control users cannot say it |
| Upstream | Already known to USWDS ([harness `FI-LABEL-RELATION-MISSING`](https://github.com/uswds/accessibility-harness/blob/main/testing/components/usa-file-input/known-issues.mjs)). This adds phone transcripts |

| TalkBack, official page | TalkBack, with the candidate fix |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-file-input-before.focus.gif" alt="TalkBack on the official file input says: Choose from folder: No file chosen. Button" width="280"> | <img src="../results/2026-12-06/clips/talkback-file-input-after.focus.gif" alt="TalkBack on the fixed file input says: Input accepts a single file, then Choose from folder" width="280"> |
| [video](../results/2026-12-06/clips/talkback-file-input-before.mp4) · [whole walk](../results/2026-12-06/clips/talkback-file-input-before.gif) | [video](../results/2026-12-06/clips/talkback-file-input-after.mp4) · [whole walk](../results/2026-12-06/clips/talkback-file-input-after.gif) |

*Recorded on Chrome 145, 2026-12-06. VoiceOver clips: [before](../results/2026-12-06/clips/voiceover-file-input-before.gif), [after](../results/2026-12-06/clips/voiceover-file-input-after.gif).*

## What is said

The label of the first input is "Input accepts a single file".

| | Official page | With the candidate fix |
|---|---|---|
| TalkBack, Chrome 145 | "Choose from folder: No file chosen. Button" | "Input accepts a single file: No file chosen Choose from folder. No file chosen. Button" |
| TalkBack, Chromium 162 | "Choose from folder: No file chosen. Button" | "Choose from folder. No file chosen. Input accepts a single file: No file chosen. Button" |
| VoiceOver | "Choose from folder no file selected Button" | "Input accepts a single file description Choose from folder no fi…" (cut at 64 characters) |
| Plain `<input type="file">`, Chrome 145 | "Input accepts a single file: No file chosen. No file chosen. Button" | |

The label is still read, two swipes earlier, as plain text. It is just not the input's name. Both file inputs on the page are named "Choose from folder"; the second one only adds its hint, "Select PDF or TXT files".

## Why

USWDS's script sets an `aria-label` on the input, and an `aria-label` replaces the `<label>` as the name. It does so in four places in 3.14.0:

- [`index.js#L221`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-file-input/src/index.js#L221) on start ("Choose from folder" on touch screens, also re-run when the screen size changes)
- [`#L410`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-file-input/src/index.js#L410) after a file is picked ("Change file")
- [`#L505`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-file-input/src/index.js#L505) on reset, and [`#L584`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-file-input/src/index.js#L584) for an invalid file

This predates the touch-screen wording added in [#6660](https://github.com/uswds/uswds/pull/6660), which only changed the text.

## Candidate fix

Keep the `<label>` as the name. Put the instructions in a description, added to any hint that is already there:

```js
input.removeAttribute('aria-label');
const ids = (input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
input.setAttribute('aria-describedby', [...ids, instructions.id].join(' '));
```

What the test page checked, and what it did not:

- **Checked:** on start, the name becomes the label on both readers (3 repeats each). This is the [stand-in](../catalog/fixes.mjs) on the test page.
- **Not covered:** the other three places above. The same change is needed there, or the name breaks again after a file is picked.
- **Order:** on Chromium 162, TalkBack reads the description first, so "Choose from folder" is still heard first. The name is right; the order is the browser's (see the [tooltip observation](06-tooltip-order.md)).
- "No file chosen" is read twice with the fix. Dropping it from the instructions text would help.

## Try it

```bash
npm run walk -- android file-input          # official
npm run walk -- android fixed/file-input    # with the candidate fix
```

## Already reported?

Yes, as a known issue in USWDS's accessibility harness, which has no TalkBack or iOS VoiceOver lane. No issue or fix yet. See [already reported](already-reported.md).
