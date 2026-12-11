# 1 · File input loses its name 📎

**Both screen readers call the field "Choose from folder" instead of its label.**

A form with two file inputs ("Upload your ID", "Upload your proof of address") sounds like two identical "Choose from folder" buttons.

| 🤖 TalkBack: before | 🤖 TalkBack: after |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-file-input-before.focus.gif" alt="🤖 TalkBack on the official page" width="300"> | <img src="../results/2026-12-06/clips/talkback-file-input-after.focus.gif" alt="🤖 TalkBack on the page with the fix" width="300"> |
| [▶ full video](../results/2026-12-06/clips/talkback-file-input-before.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-file-input-before.gif) | [▶ full video](../results/2026-12-06/clips/talkback-file-input-after.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-file-input-after.gif) |

| 🍎 VoiceOver: before | 🍎 VoiceOver: after |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/voiceover-file-input-before.focus.gif" alt="🍎 VoiceOver on the official page" width="300"> | <img src="../results/2026-12-06/clips/voiceover-file-input-after.focus.gif" alt="🍎 VoiceOver on the page with the fix" width="300"> |
| [▶ full video](../results/2026-12-06/clips/voiceover-file-input-before.mp4) · [whole walk as GIF](../results/2026-12-06/clips/voiceover-file-input-before.gif) | [▶ full video](../results/2026-12-06/clips/voiceover-file-input-after.mp4) · [whole walk as GIF](../results/2026-12-06/clips/voiceover-file-input-after.gif) |


## What is said

| | Official page | With the fix |
|---|---|---|
| 🤖 TalkBack | "Choose from folder: No file chosen. Button" | "Input accepts a single file: No file chosen Choose from folder. No file chosen. Button" |
| 🍎 VoiceOver | "Choose from folder no file selected Button" | "Input accepts a single file description Choose from folder no fi…" (cut at 64 characters by Apple's API) |
| Plain `<input type="file">` | "Input accepts a single file: No file chosen. Button" | |

## Why

USWDS's script puts an `aria-label` on the input (`packages/usa-file-input/src/index.js`, line 221 in 3.14.0):

```js
fileInputEl.setAttribute("aria-label", DEFAULT_ARIA_LABEL_TEXT);   // "Choose from folder" on a phone
```

An `aria-label` replaces the `<label>`. So the real label is never read.

## Candidate fix

Keep the `<label>` as the name. Give the instructions as a **description** instead:

```js
input.removeAttribute('aria-label');
input.setAttribute('aria-describedby', instructions.id);
```

Checked on both screen readers: the label is read first, then the instructions.

## Try it

```bash
npm run walk -- android file-input          # before
npm run walk -- android fixed/file-input    # after
```

## Already reported?

Partly. An open USWDS test PR ([#7059](https://github.com/uswds/uswds/issues/7059)) lists it as a known defect (`FI-LABEL-RELATION-MISSING`, WCAG 2.5.3 Label in Name). There is no issue or fix yet. See [already reported](already-reported.md).
