# Results

One folder per run. Everything here is made by the scripts, except the step ranges in `clips/focus.json`, each run's own `README.md`, and one documented edit to old walks ([data and terms](../docs/data.md)). Field-by-field description of the files: [data and terms](../docs/data.md).

| In each run folder | What it is | Made by |
|---|---|---|
| `raw/<reader>/<page>.run<n>.json` | One walk: every step and what was said | `npm run matrix` |
| `matrix.md` | All transcripts, and whether the 3 repeats of each page agree | `npm run report` |
| `compare-with-earlier.txt` | Every step that changed since the newest earlier run of each page | `npm run compare` |
| `run.json` | Which tool versions made the run (runs from 2026-12-20 on) | `npm run matrix` |
| `clips/*.mp4` | Screen recordings with the screen reader's words as captions | `npm run clip` |
| `clips/*.gif` | The same walk, one frame per step | `npm run clip` |
| `clips/*.focus.gif` | Only the steps that show a finding (listed in `clips/focus.json`) | `npm run focus` |
| `clips/*.captions.json` | What was said and when, for each video | `npm run clip` |

## Runs

| Run | Readers and browsers | Pages | Walks | Repeatable | Report |
|---|---|---|---|---|---|
| [2026-12-06](2026-12-06/) | TalkBack 17.0 + Chrome 145; VoiceOver + Safari (iOS 27.2) | 24 TalkBack, 23 VoiceOver | 72 + 69 | 23/24, 23/23 | [matrix.md](2026-12-06/matrix.md), clips |
| [2026-12-10](2026-12-10/) | Same | tooltip and its cause page | 6 + 6 | 2/2, 2/2 | [matrix.md](2026-12-10/matrix.md) |
| [2026-12-19-chromium162](2026-12-19-chromium162/) | TalkBack 17.0 + Chromium 162 | 25 | 75 | 25/25 | [README](2026-12-19-chromium162/README.md), [matrix.md](2026-12-19-chromium162/matrix.md) |
| [2026-12-20-chromium159](2026-12-20-chromium159/) | TalkBack 17.0 + Chromium 159 (the stable Chrome branch) | 25 | 75 | 25/25 | [README](2026-12-20-chromium159/README.md), [matrix.md](2026-12-20-chromium159/matrix.md) |
| [2026-12-20-combo-safer-fix](2026-12-20-combo-safer-fix/) | Same | combo box safer fix | 3 | 1/1 | [README](2026-12-20-combo-safer-fix/README.md), [matrix.md](2026-12-20-combo-safer-fix/matrix.md) |
| [2026-12-25-iphone16e](2026-12-25-iphone16e/) | VoiceOver + Safari on a real iPhone 16e (iOS 27.2.1) | 3 | 9 | 3/3 | [README](2026-12-25-iphone16e/README.md), [matrix.md](2026-12-25-iphone16e/matrix.md) |

All 315 walks reached the end marker. USWDS is 3.14.0 throughout.

Folder names are the local date (US Pacific) the run started; timestamps inside the JSON are UTC, so they can show the next day. A run can carry a label after the date (`-chromium162`), set with `--date` on `npm run matrix`.

What the results mean is written up in [findings/](../findings/).

## Reuse

The transcripts, videos and GIFs are under [CC BY 4.0](../LICENSE-DATA): reuse them freely, with credit. Please cite the repository ([CITATION.cff](../CITATION.cff)).
