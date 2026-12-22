# Rerun on a newer browser (2026-12-19)

The 24 pages of the [2026-12-06 run](../2026-12-06/) plus the tooltip cause page, read by the same TalkBack (17.0) on a newer browser. VoiceOver was not rerun.

| | First run (2026-12-06) | This run |
|---|---|---|
| Browser | Chrome 145 | Chromium 162.0.8229.0 (build 1778593, from Google's Chromium snapshots) |
| Android | 17, emulator | 17, emulator |
| Walks | 3 per page | 3 per page, all 75 read to the end, all 3 repeats agree on 25/25 pages |

Chromium is the open-source base of Chrome and shares its accessibility code. This is a development build, newer than the stable Chrome 159 most people have.

## What changed for the findings

| Finding | On Chromium 162 |
|---|---|
| 1 · File input loses its name | **Still there** ("Choose from folder"). The description now comes before the name, and "No file chosen" is said twice. |
| 2 · Character count ignores prefilled text | **Still there**. |
| 3 · Two counters share one timer | Not tested by ear in either run (found from the source). |
| 4 · Checkboxes and radio buttons read twice | **Checkboxes: still there.** **Radio buttons: fixed by the browser** (24 swipes per walk → 19). |
| 5 · Combo box silent stops | **One of the two silent stops is gone.** One is still there. |
| 6 · Tooltip read before the name | **Still there**, but its order changed on two pages, so the browser has a part in it ([finding 6](../../findings/06-tooltip-order.md)). |

## Other changes on most pages

- The value or state now comes before the name: "collapsed. Select a fruit" (was "Select a fruit. collapsed").
- Prefilled fields now say their name: "Washington. Text input. Edit box" (was "Washington. Edit box").
- Groups announce entering and leaving: "In Select any historical figure", "Out of …".

11 of 25 pages say exactly the same words as before. Every difference: [`compare-with-earlier.txt`](compare-with-earlier.txt) (made by `npm run compare`). Full tables: [`matrix.md`](matrix.md).

## How this run was set up

Step by step: [run it yourself](../../docs/run-it-yourself.md#3-rerun-on-a-chromium-build).

- Chromium needs Android's "local network" permission to open pages served from the computer. Without it, every page fails with `ERR_LOCAL_NETWORK_PERMISSION_MISSING`.
- Its welcome screens were skipped with `--disable-fre`. No terms were accepted and nothing was signed in.
- mweb-talkover was pointed at Chromium with `TALKOVER_BROWSER_PACKAGE=org.chromium.chrome` (mweb-talkover commit d63afb2, after 0.3.0).
