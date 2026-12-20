# 🔍 Findings

What TalkBack (Android, Chrome) and VoiceOver (iOS, Safari) say on USWDS 3.14.0 components, where it goes wrong, why, and a fix for each.

| # | Component | What goes wrong | 🤖 TalkBack | 🍎 VoiceOver | Fix checked |
|---|---|---|:---:|:---:|:---:|
| [1](01-file-input-name.md) | File input | Called "Choose from folder" instead of its label | ❌ | ❌ | ✅ both |
| [2](02-character-count-prefilled.md) | Character count | A field with saved text says "25 characters allowed" | ❌ | ❌ | ✅ both |
| [3](03-character-count-shared-timer.md) | Character count | Two counters share one timer; the first one's message goes stale | ❌ | ❌ | in the browser |
| [4](04-checkbox-radio-double-stop.md) | Checkbox | Every option is read twice (new in 3.12.0). Radio buttons too on Chrome 145; newer Chromium fixed those | ❌ | ✅ fine | ✅ both |
| [5](05-combo-box-silent-stops.md) | Combo box | A silent stop before the toggle button (two on Chrome 145) | ❌ | ✅ fine | ✅ both |
| [6](06-tooltip-order.md) | Tooltip | The tooltip text is read before the button's name | ❌ | ✅ fine | none yet: TalkBack's order |

Also: [was it already reported?](already-reported.md)

## 📖 How to read a finding

Every page has the same parts:

1. **What goes wrong**, in one sentence, with a short GIF of before and after.
2. **What is said**, word for word.
3. **Why**: the line in USWDS that causes it. Where the cause wasn't obvious, a *cause page* changes one thing at a time to prove it.
4. **Candidate fix**, tested the same way as the problem.
5. **Try it**: the commands to see it yourself.

The captions in the GIFs and videos are the screen reader's own words, recorded by the tool. The recordings have no sound.

## 👀 Also seen

Not full findings yet:

- **Tile checkbox or radio with a description.** TalkBack stops twice, VoiceOver three times (name with description, name, description). Related to the open report [#6525](https://github.com/uswds/uswds/issues/6525), which so far covers desktop screen readers.
- **One odd run.** In 1 of 3 TalkBack runs of the file input page, focus started on Chrome's toolbar instead of the page. That is a test start problem, not a page problem.

## ⚠️ Limits

Emulator and simulator, one version of each screen reader, default state of each component. Details: [method and limits](../docs/method.md).
