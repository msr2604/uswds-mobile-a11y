# 2 · Character count ignores text that is already there 🔢

**A field that already has text says "25 characters allowed". It should say "15 characters left".**

This happens whenever a form is reopened with saved answers. It is wrong for everyone, not only for screen reader users: the visible text is wrong too.

| 🤖 TalkBack: before | 🤖 TalkBack: after |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-character-count-before.focus.gif" alt="🤖 TalkBack on the official page" width="300"> | <img src="../results/2026-12-06/clips/talkback-character-count-after.focus.gif" alt="🤖 TalkBack on the page with the fix" width="300"> |
| [▶ full video](../results/2026-12-06/clips/talkback-character-count-before.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-character-count-before.gif) | [▶ full video](../results/2026-12-06/clips/talkback-character-count-after.mp4) · [whole walk as GIF](../results/2026-12-06/clips/talkback-character-count-after.gif) |

| 🍎 VoiceOver: before | 🍎 VoiceOver: after |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/voiceover-character-count-before.focus.gif" alt="🍎 VoiceOver on the official page" width="300"> | <img src="../results/2026-12-06/clips/voiceover-character-count-after.focus.gif" alt="🍎 VoiceOver on the page with the fix" width="300"> |
| [▶ full video](../results/2026-12-06/clips/voiceover-character-count-before.mp4) · [whole walk as GIF](../results/2026-12-06/clips/voiceover-character-count-before.gif) | [▶ full video](../results/2026-12-06/clips/voiceover-character-count-after.mp4) · [whole walk as GIF](../results/2026-12-06/clips/voiceover-character-count-after.gif) |


## What is said

The field holds "Washington" (10 characters). The limit is 25.

| | Official page | With the fix |
|---|---|---|
| 🤖 TalkBack | "25 characters allowed" | "15 characters left" |
| 🍎 VoiceOver | "25 characters allowed" | "15 characters left" |

## Why

USWDS only counts when the user types (the `input` event). When the component starts, it writes the default message and never looks at the value that is already in the field (`enhanceCharacterCount` in `packages/usa-character-count/src/index.js`).

## Candidate fix

Count once when the component starts:

```js
const enhanceCharacterCount = (inputEl) => {
  // …existing setup…
  updateCountMessage(inputEl);   // new: count the starting value
};
```

On our test page the fix is a stand-in: a script sends one `input` event to each field after USWDS loads. That showed a second problem, which is [finding 3](03-character-count-shared-timer.md).

## Try it

```bash
npm run walk -- ios character-count-prefilled          # before
npm run walk -- ios fixed/character-count-prefilled    # after
```

The test page is the official example with one change: the fields have a `value`.

## Already reported?

Partly. [#5963](https://github.com/uswds/uswds/issues/5963) described it for React and was closed as not planned. [#7053](https://github.com/uswds/uswds/issues/7053) notes that no test covers it. A plain-HTML case and a fix are new. See [already reported](already-reported.md).
