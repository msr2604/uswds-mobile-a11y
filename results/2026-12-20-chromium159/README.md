# Rerun on the Chrome 159 branch (2026-12-20)

The same 25 pages as the [Chromium 162 rerun](../2026-12-19-chromium162/), read by the same TalkBack (17.0) on a Chromium build from the 159 branch, the version stable Chrome was on in December 2026. VoiceOver was not rerun.

| | Chromium 162 rerun (2026-12-19) | This run |
|---|---|---|
| Browser | Chromium 162.0.8229.0 | Chromium 159.0.8154.0 (build 1739815, from Google's Chromium snapshots) |
| Android | 17, emulator | 17, emulator |
| Walks | 3 per page, 75 read to the end, 25/25 agree | 3 per page, 75 read to the end, 25/25 agree |

Build 1739815 is 54 commits before the point where Chrome 159 branched (1739869). Stable Chrome 159 (159.0.8154.112) is built from that branch with later fixes added, so this is close to stable Chrome but not the same build.

## Result

**24 of 25 pages say exactly the same words as on Chromium 162.** Every change seen between Chrome 145 and Chromium 162 was already in the 159 branch:

| Finding | On Chromium 159 |
|---|---|
| 4 · Checkboxes and radio buttons read twice | Checkboxes: still two stops. Radio buttons: one stop, as on 162 |
| 5 · Combo box silent stops | One silent stop, as on 162 |
| 6 · Tooltip read before the name | Same order as on 162 |
| 1, 2 | Same as on 162 |

So the changes reached people on stable Chrome, not only a development build.

The one difference is on [`variants/combo-box-controls`](../../fixtures/variants/combo-box-controls.html): at step 9, TalkBack adds `Detected: Text, "<"`. That comes from TalkBack's on-screen text detection, not from the page or the browser's accessibility tree. It happened in all 3 repeats. Every difference: [`compare-with-earlier.txt`](compare-with-earlier.txt). Full tables: [`matrix.md`](matrix.md).

## How this run was set up

As in [run it yourself](../../docs/run-it-yourself.md#3-rerun-on-a-chromium-build), with one extra step: Chromium 159 shows a "Chrome notifications make things easier" prompt on first use, which stops the walk. It was answered "No thanks" once, with TalkBack off, before the run. No terms were accepted and nothing was signed in.

mweb-talkover 0.3.0 was used with the browser-package change from commit d63afb2 (after 0.3.0) applied, so `run.json` shows 0.3.0.
