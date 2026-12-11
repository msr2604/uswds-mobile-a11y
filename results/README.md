# 📊 Results

One folder per run, named by date. Everything here is made by the scripts, except the step ranges in `clips/focus.json`.

| In each run folder | What it is | Made by |
|---|---|---|
| `raw/<reader>/<page>.run<n>.json` | One walk: every step and what was said | `npm run matrix` |
| `matrix.md` | All transcripts, and whether the 3 runs of each page agree | `npm run report` |
| `clips/*.mp4` | Screen recordings with the screen reader's words under the video | `npm run clip` |
| `clips/*.gif` | The same walk, one frame per step | `npm run clip` |
| `clips/*.focus.gif` | Only the steps that show a finding (listed in `clips/focus.json`) | `npm run focus` |
| `clips/*.captions.json` | What was said and when, for each video | `npm run clip` |

## Runs

| Run | USWDS | Screen readers | Report |
|---|---|---|---|
| [2026-12-06](2026-12-06/) | 3.14.0 | TalkBack 17.0 (Chrome 145), VoiceOver (iOS 27.2, Safari) | [matrix.md](2026-12-06/matrix.md) |
| [2026-12-10](2026-12-10/) | 3.14.0 | Same | [matrix.md](2026-12-10/matrix.md): tooltip and its cause page |

Page names with a `__` in a file name are folders: `fixed__checkbox.run1.json` is the page `fixed/checkbox`.

The 2026-12-06 VoiceOver walks were made before the tool flagged cut-short speech. The `truncated` flag was added afterwards to every phrase of 64 or more characters, the same rule the tool uses now.

What the results mean is written up in [findings/](../findings/).
